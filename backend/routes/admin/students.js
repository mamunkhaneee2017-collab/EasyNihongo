const express = require("express");
const crypto = require("crypto");
const bcrypt = require("bcryptjs");
const db = require("../../db");
const requireAdmin = require("../../middleware/requireAdmin");

const router = express.Router();

router.use(requireAdmin);

router.get("/", (req, res) => {
    const rows = db
        .prepare(
            `SELECT id, full_name, email, country, current_level, target_level, is_active, created_at
             FROM users WHERE role = 'student' ORDER BY created_at DESC`
        )
        .all();

    res.json({
        students: rows.map((u) => ({
            id: u.id,
            name: u.full_name,
            email: u.email,
            country: u.country,
            level: u.target_level || u.current_level || "N5",
            joined: u.created_at,
            status: u.is_active ? "active" : "inactive"
        }))
    });
});

router.patch("/:id", (req, res) => {
    const student = db
        .prepare(`SELECT * FROM users WHERE id = ? AND role = 'student'`)
        .get(req.params.id);
    if (!student) return res.status(404).json({ error: "Student not found." });

    const { isActive } = req.body || {};
    const newActive = isActive !== undefined ? (isActive ? 1 : 0) : student.is_active;

    // Suspending also ends every session the student has open.
    db.prepare(
        `UPDATE users SET is_active = ?, session_version = session_version + (CASE WHEN ? = 0 THEN 1 ELSE 0 END) WHERE id = ?`
    ).run(newActive, newActive, student.id);

    res.json({ status: newActive ? "active" : "inactive" });
});

// Admin-issued temporary password, for students who can no longer log in
// (password reset by email needs a verified sending domain).
function temporaryPassword() {
    const pick = (set, n) => Array.from(crypto.randomBytes(n), (b) => set[b % set.length]).join("");
    return pick("ABCDEFGHJKLMNPQRSTUVWXYZ", 3) + pick("abcdefghijkmnpqrstuvwxyz", 4) + pick("23456789", 3) + "#";
}

router.post("/:id/reset-password", (req, res) => {
    const student = db.prepare(`SELECT id FROM users WHERE id = ? AND role = 'student'`).get(req.params.id);
    if (!student) return res.status(404).json({ error: "Student not found." });

    const password = temporaryPassword();
    db.prepare(
        `UPDATE users SET password_hash = ?, session_version = session_version + 1 WHERE id = ?`
    ).run(bcrypt.hashSync(password, 10), student.id);

    res.json({ password });
});

module.exports = router;
