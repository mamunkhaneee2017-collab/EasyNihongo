const express = require("express");
const path = require("path");
const fs = require("fs");
const crypto = require("crypto");
const multer = require("multer");
const db = require("../../db");
const requireAdmin = require("../../middleware/requireAdmin");
const { UPLOADS_DIR: BASE_UPLOADS_DIR } = require("../../config/paths");

const router = express.Router();

const UPLOADS_DIR = path.join(BASE_UPLOADS_DIR, "materials");
fs.mkdirSync(UPLOADS_DIR, { recursive: true });

const ALLOWED_MIME = new Set([
    "application/pdf",
    "application/msword",
    "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    "application/vnd.ms-powerpoint",
    "application/vnd.openxmlformats-officedocument.presentationml.presentation",
    "text/plain",
    "audio/mpeg",
    "audio/wav",
    "video/mp4",
    "image/jpeg",
    "image/png",
    "image/webp",
    "application/zip",
    "application/x-zip-compressed",
    "application/epub+zip"
]);

const clean = (v, max) => String(v == null ? "" : v).trim().slice(0, max);
const stripExt = (name) => String(name).replace(/\.[^.]+$/, "");
// Files multer already wrote to disk for a request that is then rejected.
const discard = (files) => (files || []).forEach((f) => fs.unlink(f.path, () => {}));

const storage = multer.diskStorage({
    destination: (req, file, cb) => cb(null, UPLOADS_DIR),
    filename: (req, file, cb) => {
        const ext = path.extname(file.originalname);
        cb(null, `${crypto.randomUUID()}${ext}`);
    }
});

const upload = multer({
    storage,
    limits: { fileSize: 50 * 1024 * 1024, files: 10 },
    fileFilter: (req, file, cb) => {
        if (!ALLOWED_MIME.has(file.mimetype)) {
            return cb(new Error("Unsupported file type."));
        }
        cb(null, true);
    }
});

router.use(requireAdmin);

router.get("/", (req, res) => {
    const rows = db
        .prepare(`SELECT * FROM materials ORDER BY created_at DESC`)
        .all();
    res.json({ materials: rows });
});

router.post("/", upload.array("files", 10), (req, res) => {
    const { level, category } = req.body || {};
    const description = clean(req.body && req.body.description, 500);
    const status = req.body && req.body.publish === "true" ? "published" : "draft";
    // titles: JSON array in the same order as the files (optional per file)
    let titles = [];
    try { titles = JSON.parse((req.body && req.body.titles) || "[]"); } catch (e) { titles = []; }
    if (!level || !category) {
        discard(req.files);
        return res.status(400).json({ error: "Level and category are required." });
    }
    if (!req.files || !req.files.length) {
        return res.status(400).json({ error: "At least one file is required." });
    }

    const insert = db.prepare(
        `INSERT INTO materials (filename, original_name, title, description, level, category, mime_type, size_bytes, status, uploaded_by)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
    );

    const inserted = req.files.map((file, i) => {
        // Multer decodes multipart filename headers as latin1, but browsers send UTF-8 —
        // re-decode so non-ASCII original names (e.g. Japanese) don't come out as mojibake.
        const originalName = Buffer.from(file.originalname, "latin1").toString("utf8");
        const title = clean(titles[i], 200) || stripExt(originalName);
        const result = insert.run(
            file.filename,
            originalName,
            title,
            description || null,
            clean(level, 40),
            clean(category, 60),
            file.mimetype,
            file.size,
            status,
            req.session.user.id
        );
        return db.prepare(`SELECT * FROM materials WHERE id = ?`).get(result.lastInsertRowid);
    });

    res.status(201).json({ materials: inserted });
});

router.patch("/:id", (req, res) => {
    const material = db.prepare(`SELECT * FROM materials WHERE id = ?`).get(req.params.id);
    if (!material) return res.status(404).json({ error: "File not found." });

    const body = req.body || {};
    const { status } = body;
    if (status && !["draft", "published"].includes(status)) {
        return res.status(400).json({ error: "Invalid status." });
    }
    const pick = (key, max) => (body[key] === undefined ? material[key] : clean(body[key], max));
    const title = pick("title", 200) || stripExt(material.original_name);
    const level = pick("level", 40) || material.level;
    const category = pick("category", 60) || material.category;
    const description = pick("description", 500) || null;

    db.prepare(`UPDATE materials SET status = ?, title = ?, description = ?, level = ?, category = ? WHERE id = ?`).run(
        status || material.status,
        title,
        description,
        level,
        category,
        material.id
    );

    res.json({ material: db.prepare(`SELECT * FROM materials WHERE id = ?`).get(material.id) });
});

router.delete("/:id", (req, res) => {
    const material = db.prepare(`SELECT * FROM materials WHERE id = ?`).get(req.params.id);
    if (!material) return res.status(404).json({ error: "File not found." });

    db.prepare(`DELETE FROM materials WHERE id = ?`).run(material.id);

    fs.unlink(path.join(UPLOADS_DIR, material.filename), () => {});

    res.json({ ok: true });
});

module.exports = router;
