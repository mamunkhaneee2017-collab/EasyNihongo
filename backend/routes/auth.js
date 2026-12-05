const express = require("express");
const crypto = require("crypto");
const bcrypt = require("bcryptjs");
const { rateLimit, ipKeyGenerator } = require("express-rate-limit");
const db = require("../db");
const { currentUser } = require("../middleware/requireAuth");
const { normalizeEmail, passwordProblem, cleanName, cleanLevel } = require("../lib/validate");
const { startSession } = require("../lib/session");
const { isUserEmailConfigured, sendPasswordResetEmail } = require("../lib/notify");

const router = express.Router();

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const APP_BASE_URL = process.env.APP_BASE_URL || "";

// Brute-force guards (trust proxy is set in server.js, so req.ip is the
// real client IP behind Render's proxy).
//
// Login is limited per IP *and* email, and only failed attempts count:
// a whole classroom on one Wi-Fi can log in at once, while guessing one
// account's password is still capped at 10 tries per 15 minutes.
const loginLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 10,
    skipSuccessfulRequests: true,
    keyGenerator: (req) => `${ipKeyGenerator(req.ip)}|${normalizeEmail(req.body && req.body.email)}`,
    standardHeaders: true,
    legacyHeaders: false,
    message: { error: "Too many login attempts. Please try again in a few minutes.", code: "rate_limited" }
});

// Enough for a class signing up together on one network, still stops
// mass account creation.
const registerLimiter = rateLimit({
    windowMs: 60 * 60 * 1000,
    limit: 40,
    skipFailedRequests: true,
    standardHeaders: true,
    legacyHeaders: false,
    message: { error: "Too many accounts created from this network. Please try again later.", code: "rate_limited" }
});

const resetLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 5,
    standardHeaders: true,
    legacyHeaders: false,
    message: { error: "Too many requests. Please try again in a few minutes.", code: "rate_limited" }
});

function toPublicUser(user) {
    return {
        id: user.id,
        fullName: user.full_name,
        email: user.email,
        role: user.role,
        country: user.country,
        dateOfBirth: user.date_of_birth || null,
        currentLevel: user.current_level,
        targetLevel: user.target_level,
        dailyGoalMinutes: user.daily_goal_minutes,
        avatar: user.avatar_path,
        xp: user.xp
    };
}

const findByEmail = (email) => db.prepare("SELECT * FROM users WHERE lower(email) = ?").get(normalizeEmail(email));

router.post("/register", registerLimiter, (req, res) => {
    const { fullName, email, password, country, currentLevel, goalLevel } = req.body || {};
    const name = cleanName(fullName);
    const mail = normalizeEmail(email);

    if (!name || !mail || !password) {
        return res.status(400).json({ error: "Full name, email and password are required." });
    }
    if (!EMAIL_RE.test(mail) || mail.length > 200) {
        return res.status(400).json({ error: "Please enter a valid email address." });
    }
    const problem = passwordProblem(password);
    if (problem) return res.status(400).json({ error: problem, code: "weak_password" });
    const cur = cleanLevel(currentLevel);
    const goal = cleanLevel(goalLevel);
    if (!cur.ok || !goal.ok) return res.status(400).json({ error: "JLPT level must be N5, N4, N3, N2 or N1." });

    if (findByEmail(mail)) {
        return res.status(409).json({ error: "An account with this email already exists.", code: "email_taken" });
    }

    const passwordHash = bcrypt.hashSync(String(password), 10);
    const result = db
        .prepare(
            `INSERT INTO users (full_name, email, password_hash, role, country, current_level, target_level)
             VALUES (?, ?, ?, 'student', ?, ?, ?)`
        )
        .run(name, mail, passwordHash, country ? String(country).trim().slice(0, 60) : null, cur.value, goal.value);

    const user = db.prepare("SELECT * FROM users WHERE id = ?").get(result.lastInsertRowid);
    res.status(201).json({ user: toPublicUser(user) });
});

router.post("/login", loginLimiter, (req, res, next) => {
    const { email, password } = req.body || {};

    if (typeof email !== "string" || typeof password !== "string" || !email || !password) {
        return res.status(400).json({ error: "Email and password are required.", code: "missing" });
    }

    const user = findByEmail(email);
    if (!user || !bcrypt.compareSync(password, user.password_hash)) {
        return res.status(401).json({ error: "Incorrect email or password.", code: "bad_credentials" });
    }
    if (!user.is_active) {
        return res.status(403).json({ error: "This account has been suspended.", code: "suspended" });
    }

    startSession(req, user, (err) => {
        if (err) return next(err);
        res.json({ user: toPublicUser(user) });
    });
});

router.post("/logout", (req, res) => {
    req.session.destroy(() => {
        res.clearCookie("connect.sid");
        res.json({ ok: true });
    });
});

router.get("/me", (req, res) => {
    const active = currentUser(req);
    if (!active) return res.status(401).json({ error: "Not logged in." });
    const user = db.prepare("SELECT * FROM users WHERE id = ?").get(active.id);
    res.json({ user: toPublicUser(user) });
});

/* ---------------- FORGOT / RESET PASSWORD ----------------
   POST /forgot { email }  → emails a one-time link (valid 1 hour) when
   student email is configured (see lib/notify.js). The answer never says
   whether the email has an account. `emailEnabled: false` tells the page
   to point the user to the admin instead (admin panel → Students →
   Reset password).
   POST /reset { token, password } → sets the new password and signs the
   account out everywhere. */

const hashToken = (token) => crypto.createHash("sha256").update(String(token)).digest("hex");

router.post("/forgot", resetLimiter, (req, res) => {
    const mail = normalizeEmail(req.body && req.body.email);
    if (!EMAIL_RE.test(mail)) return res.status(400).json({ error: "Please enter a valid email address." });

    if (!isUserEmailConfigured()) return res.json({ ok: true, emailEnabled: false });

    const user = findByEmail(mail);
    if (user && user.is_active) {
        const token = crypto.randomBytes(32).toString("hex");
        db.prepare("DELETE FROM password_resets WHERE user_id = ? OR expires_at < datetime('now')").run(user.id);
        db.prepare("INSERT INTO password_resets (user_id, token_hash, expires_at) VALUES (?, ?, datetime('now', '+1 hour'))")
            .run(user.id, hashToken(token));
        const base = APP_BASE_URL || `${req.protocol}://${req.get("host")}`;
        // Not awaited: the reply takes the same time whether or not the account exists.
        Promise.resolve(sendPasswordResetEmail(user.email, user.full_name, `${base}/pages/reset-password.html?token=${token}`)).catch(() => {});
    }
    res.json({ ok: true, emailEnabled: true });
});

router.post("/reset", resetLimiter, (req, res) => {
    const { token, password } = req.body || {};
    if (!token || typeof token !== "string") return res.status(400).json({ error: "This reset link is invalid.", code: "invalid_token" });

    const row = db.prepare(
        "SELECT * FROM password_resets WHERE token_hash = ? AND used_at IS NULL AND expires_at > datetime('now')"
    ).get(hashToken(token));
    if (!row) return res.status(400).json({ error: "This reset link is invalid or has expired. Please ask for a new one.", code: "invalid_token" });

    const problem = passwordProblem(password);
    if (problem) return res.status(400).json({ error: problem, code: "weak_password" });

    db.prepare("UPDATE users SET password_hash = ?, session_version = session_version + 1 WHERE id = ?")
        .run(bcrypt.hashSync(String(password), 10), row.user_id);
    db.prepare("UPDATE password_resets SET used_at = datetime('now') WHERE user_id = ?").run(row.user_id);
    res.json({ ok: true });
});

module.exports = router;
