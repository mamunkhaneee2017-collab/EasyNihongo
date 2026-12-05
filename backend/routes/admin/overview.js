const express = require("express");
const bcrypt = require("bcryptjs");
const db = require("../../db");
const requireAdmin = require("../../middleware/requireAdmin");
const { isEmailBackupConfigured } = require("../../lib/notify");

// When this server process started. On a host without a persistent disk
// (Render free) the database is fresh from this moment, so the admin panel
// shows it next to the inbox. Set PERSISTENT_STORAGE=true once the
// database lives on a real disk/volume to hide that warning.
const SERVER_STARTED_AT = new Date().toISOString();

const router = express.Router();

router.use(requireAdmin);

// Remember the answer per password hash so bcrypt runs once, not on every load.
const defaultPasswordCache = new Map();
function usesDefaultPassword(userId) {
    const row = db.prepare("SELECT password_hash FROM users WHERE id = ?").get(userId);
    if (!row || !row.password_hash) return false;
    if (!defaultPasswordCache.has(row.password_hash)) {
        defaultPasswordCache.clear();
        defaultPasswordCache.set(row.password_hash, bcrypt.compareSync("admin123", row.password_hash));
    }
    return defaultPasswordCache.get(row.password_hash);
}

router.get("/", (req, res) => {
    const studentCount = db.prepare(`SELECT COUNT(*) as c FROM users WHERE role = 'student'`).get().c;
    const materialCount = db.prepare(`SELECT COUNT(*) as c FROM materials`).get().c;
    const unreadMessages = db.prepare(`SELECT COUNT(*) as c FROM messages WHERE status = 'new'`).get().c;
    const visitorsToday = db
        .prepare(`SELECT COUNT(*) as c FROM page_views WHERE date(created_at) = date('now')`)
        .get().c;

    const rows = db
        .prepare(
            `SELECT date(created_at) as day, COUNT(*) as c FROM page_views
             WHERE created_at >= datetime('now', '-6 days') GROUP BY day`
        )
        .all();
    const countsByDay = {};
    rows.forEach((r) => { countsByDay[r.day] = r.c; });

    const dayLabels = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
    const maxCount = Math.max(1, ...Object.values(countsByDay));
    const weeklyVisits = [];
    for (let i = 6; i >= 0; i--) {
        const d = new Date();
        d.setDate(d.getDate() - i);
        const key = d.toISOString().slice(0, 10);
        const count = countsByDay[key] || 0;
        weeklyVisits.push({
            day: dayLabels[d.getUTCDay()],
            percent: Math.round((count / maxCount) * 100)
        });
    }

    res.json({
        studentCount,
        materialCount,
        unreadMessages,
        visitorsToday,
        weeklyVisits,
        server: {
            startedAt: SERVER_STARTED_AT,
            persistentStorage: process.env.PERSISTENT_STORAGE === "true",
            emailBackup: isEmailBackupConfigured()
        },
        usingDefaultPassword: usesDefaultPassword(req.session.user.id)
    });
});

module.exports = router;
