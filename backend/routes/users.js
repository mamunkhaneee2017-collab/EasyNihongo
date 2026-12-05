const express = require("express");
const path = require("path");
const fs = require("fs");
const multer = require("multer");
const { safeFilename, clientError } = require("../lib/uploads");
const bcrypt = require("bcryptjs");
const db = require("../db");
const requireAuth = require("../middleware/requireAuth");
const { UPLOADS_DIR } = require("../config/paths");
const { cleanName, cleanLevel, passwordProblem } = require("../lib/validate");

const router = express.Router();

const AVATAR_DIR = path.join(UPLOADS_DIR, "avatars");
fs.mkdirSync(AVATAR_DIR, { recursive: true });

const storage = multer.diskStorage({
    destination: (req, file, cb) => cb(null, AVATAR_DIR),
    filename: safeFilename
});

const upload = multer({
    storage,
    limits: { fileSize: 3 * 1024 * 1024 },
    fileFilter: (req, file, cb) => {
        if (!/^image\/(png|jpe?g|webp)$/.test(file.mimetype)) {
            return cb(clientError("Avatar must be a PNG, JPG or WEBP image."));
        }
        cb(null, true);
    }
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

// "YYYY-MM-DD" of a real calendar day between 1900 and 3 years ago, else false.
function validDateOfBirth(value) {
    const s = String(value).trim();
    if (!/^\d{4}-\d{2}-\d{2}$/.test(s)) return false;
    const d = new Date(s + "T00:00:00Z");
    if (isNaN(d) || d.toISOString().slice(0, 10) !== s) return false;
    const latest = new Date();
    latest.setUTCFullYear(latest.getUTCFullYear() - 3);
    if (d.getUTCFullYear() < 1900 || d > latest) return false;
    return s;
}

router.get("/me", requireAuth, (req, res) => {
    const user = db.prepare("SELECT * FROM users WHERE id = ?").get(req.session.user.id);
    res.json({ user: toPublicUser(user) });
});

router.patch("/me", requireAuth, upload.single("avatar"), (req, res) => {
    // Any rejection below must not leave the just-uploaded avatar on disk.
    const reject = (status, error) => {
        if (req.file) fs.unlink(req.file.path, () => {});
        return res.status(status).json({ error });
    };

    const user = db.prepare("SELECT * FROM users WHERE id = ?").get(req.session.user.id);
    if (!user) return reject(404, "User not found.");

    const { fullName, currentLevel, targetLevel, dailyGoalMinutes, currentPassword, newPassword, country, dateOfBirth } = req.body || {};

    let dob = user.date_of_birth;
    if (dateOfBirth !== undefined) {
        dob = dateOfBirth ? validDateOfBirth(dateOfBirth) : null;
        if (dob === false) return reject(400, "Please enter a real date of birth (YYYY-MM-DD).");
    }

    let name = user.full_name;
    if (fullName !== undefined) {
        name = cleanName(fullName);
        if (!name) return reject(400, "Please enter your name (up to 80 characters).");
    }

    const cur = currentLevel !== undefined ? cleanLevel(currentLevel) : { ok: true, value: user.current_level };
    const target = targetLevel !== undefined ? cleanLevel(targetLevel) : { ok: true, value: user.target_level };
    if (!cur.ok || !target.ok) return reject(400, "JLPT level must be N5, N4, N3, N2 or N1.");

    let goal = user.daily_goal_minutes;
    if (dailyGoalMinutes !== undefined && dailyGoalMinutes !== "") {
        const g = parseInt(dailyGoalMinutes, 10);
        if (!Number.isInteger(g) || g < 10 || g > 600) return reject(400, "Daily goal must be between 10 and 600 minutes.");
        goal = g;
    }

    const updates = {
        full_name: name,
        current_level: cur.value,
        target_level: target.value,
        daily_goal_minutes: goal,
        password_hash: user.password_hash,
        avatar_path: user.avatar_path,
        country: country !== undefined ? (String(country).trim().slice(0, 60) || null) : user.country,
        date_of_birth: dob
    };

    if (newPassword) {
        if (!currentPassword || !bcrypt.compareSync(String(currentPassword), user.password_hash)) {
            return reject(400, "Current password is incorrect.");
        }
        const problem = passwordProblem(newPassword);
        if (problem) return reject(400, problem);
        updates.password_hash = bcrypt.hashSync(String(newPassword), 10);
        updates.passwordChanged = true;
    }

    if (req.file) {
        updates.avatar_path = `/uploads/avatars/${req.file.filename}`;
        // Remove the previous avatar file (only our own uploads, never a
        // site asset or an OAuth provider URL).
        if (user.avatar_path && user.avatar_path.startsWith("/uploads/avatars/")) {
            fs.unlink(path.join(AVATAR_DIR, path.basename(user.avatar_path)), () => {});
        }
    }

    db.prepare(
        `UPDATE users SET full_name = ?, current_level = ?, target_level = ?, daily_goal_minutes = ?, password_hash = ?, avatar_path = ?,
                country = ?, date_of_birth = ?
         WHERE id = ?`
    ).run(
        updates.full_name,
        updates.current_level,
        updates.target_level,
        updates.daily_goal_minutes,
        updates.password_hash,
        updates.avatar_path,
        updates.country,
        updates.date_of_birth,
        user.id
    );

    if (updates.passwordChanged) {
        // Sign out every other device; keep this session valid.
        db.prepare("UPDATE users SET session_version = session_version + 1 WHERE id = ?").run(user.id);
    }

    const updated = db.prepare("SELECT * FROM users WHERE id = ?").get(user.id);
    if (updates.passwordChanged) req.session.user.ver = updated.session_version;
    res.json({ user: toPublicUser(updated) });
});

module.exports = router;
