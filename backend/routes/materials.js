const express = require("express");
const path = require("path");
const db = require("../db");
const { currentUser } = require("../middleware/requireAuth");
const { UPLOADS_DIR: BASE_UPLOADS_DIR } = require("../config/paths");

const router = express.Router();
const UPLOADS_DIR = path.join(BASE_UPLOADS_DIR, "materials");

router.get("/", (req, res) => {
    const { level, category } = req.query;

    let query = `SELECT id, original_name, title, description, level, category, mime_type, size_bytes, created_at
                 FROM materials WHERE status = 'published'`;
    const params = [];

    if (level) {
        query += ` AND level = ?`;
        params.push(level);
    }
    if (category) {
        query += ` AND category = ?`;
        params.push(category);
    }
    query += ` ORDER BY created_at DESC`;

    const rows = db.prepare(query).all(...params);
    res.set("Cache-Control", "no-store");
    res.json({ materials: rows });
});

// Admins may open drafts (preview before publishing); everyone else only
// published files.
function findMaterial(req) {
    const viewer = currentUser(req);
    const isAdmin = !!viewer && viewer.role === "admin";
    return db
        .prepare(`SELECT * FROM materials WHERE id = ?${isAdmin ? "" : " AND status = 'published'"}`)
        .get(req.params.id);
}

function sendMissing(res) {
    res.status(404).json({ error: "File not found. It may have been removed — please ask the admin to upload it again." });
}

router.get("/:id/download", (req, res) => {
    const material = findMaterial(req);
    if (!material) return sendMissing(res);

    res.download(path.join(UPLOADS_DIR, material.filename), material.original_name, (err) => {
        if (err && !res.headersSent) sendMissing(res);
    });
});

// Opens the file in the browser tab (PDF viewer, image, audio/video player)
// instead of saving it. Types a browser can't display still download.
const INLINE_TYPES = /^(application\/pdf|text\/plain|image\/|audio\/|video\/)/;

router.get("/:id/view", (req, res) => {
    const material = findMaterial(req);
    if (!material) return sendMissing(res);

    const file = path.join(UPLOADS_DIR, material.filename);
    if (!INLINE_TYPES.test(material.mime_type)) {
        return res.download(file, material.original_name, (err) => {
            if (err && !res.headersSent) sendMissing(res);
        });
    }
    res.type(material.mime_type === "text/plain" ? "text/plain; charset=utf-8" : material.mime_type);
    res.setHeader("Content-Disposition", `inline; filename*=UTF-8''${encodeURIComponent(material.original_name)}`);
    res.setHeader("X-Content-Type-Options", "nosniff");
    res.sendFile(file, (err) => {
        if (err && !res.headersSent) sendMissing(res);
    });
});

module.exports = router;
