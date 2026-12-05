const express = require("express");
const path = require("path");
const fs = require("fs");
const crypto = require("crypto");
const multer = require("multer");
const bcrypt = require("bcryptjs");
const db = require("../db");
const requireAuth = require("../middleware/requireAuth");
const { UPLOADS_DIR } = require("../config/paths");

const router = express.Router();

const AVATAR_DIR = path.join(UPLOADS_DIR, "avatars");
fs.mkdirSync(AVATAR_DIR, { recursive: true });

const storage = multer.diskStorage({
    destination: (req, file, cb) => cb(null, AVATAR_DIR),
    filename: (req, file, cb) => {
        const ext = path.extname(file.originalname).toLowerCase();
        cb(null, `${crypto.randomUUID()}${ext}`);
    }
});

const upload = multer({
    storage,
    limits: { fileSize: 3 * 1024 * 1024 },
    fileFilter: (req, file, cb) => {
        if (!/^image\/(png|jpe?g|webp)$/.test(file.mimetype)) {
            return cb(new Error("Avatar must be a PNG, JPG or WEBP image."));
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
    const user = db.prepare("SELECT * FROM users WHERE id = ?").get(req.session.user.id);
    if (!user) return res.status(404).json({ error: "User not found." });

    const { fullName, currentLevel, targetLevel, dailyGoalMinutes, currentPassword, newPassword, country, dateOfBirth } = req.body || {};

    let dob = user.date_of_birth;
    if (dateOfBirth !== undefined) {
        dob = dateOfBirth ? validDateOfBirth(dateOfBirth) : null;
        if (dob === false) {
            return res.status(400).json({ error: "Please enter a real date of birth (YYYY-MM-DD)." });
        }
    }

    const updates = {
        full_name: fullName !== undefined && fullName !== "" ? fullName : user.full_name,
        current_level: currentLevel !== undefined ? (currentLevel || null) : user.current_level,
        target_level: targetLevel !== undefined ? (targetLevel || null) : user.target_level,
        daily_goal_minutes:
            dailyGoalMinutes !== undefined && dailyGoalMinutes !== ""
                ? Math.max(10, parseInt(dailyGoalMinutes, 10) || user.daily_goal_minutes)
                : user.daily_goal_minutes,
        password_hash: user.password_hash,
        avatar_path: user.avatar_path,
        country: country !== undefined ? (String(country).trim().slice(0, 60) || null) : user.country,
        date_of_birth: dob
    };

    if (req.file) {
        updates.avatar_path = `/uploads/avatars/${req.file.filename}`;
    }

    if (newPassword) {
        if (!currentPassword || !bcrypt.compareSync(currentPassword, user.password_hash)) {
            return res.status(400).json({ error: "Current password is incorrect." });
        }
        if (String(newPassword).length < 8) {
            return res.status(400).json({ error: "New password must be at least 8 characters." });
        }
        updates.password_hash = bcrypt.hashSync(newPassword, 10);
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

    const updated = db.prepare("SELECT * FROM users WHERE id = ?").get(user.id);
    res.json({ user: toPublicUser(updated) });
});

module.exports = router;
