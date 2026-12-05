const express = require("express");
const path = require("path");
const crypto = require("crypto");
const rateLimit = require("express-rate-limit");
const db = require("../db");
const requireAuth = require("../middleware/requireAuth");
const content = require("../lib/contentData");

/* ==========================================
   RESULT CERTIFICATES (full JLPT mock tests)
   POST /api/certificates        (logged in)
       { testId, answers, attemptAt } → certificate
       The server re-scores the answers itself
       against the test data, so the score on a
       verifiable certificate can't be typed in.
   GET  /api/certificates/verify/:certNo (public)
       What pages/verify.html shows.
   Guests (not logged in) print an unverified
   certificate in the browser; nothing is stored.
========================================== */

const router = express.Router();

const FMT = require(path.join(__dirname, "..", "..", "data", "quiz", "jlpt-format.js"));

// No 0/O/1/I/L — easy to read aloud and type.
const ALPHABET = "23456789ABCDEFGHJKMNPQRSTUVWXYZ";

function newCertNo(level) {
    for (let tries = 0; tries < 5; tries++) {
        const bytes = crypto.randomBytes(8);
        let code = "";
        for (let i = 0; i < 8; i++) code += ALPHABET[bytes[i] % ALPHABET.length];
        const no = `EJ-${String(level).toUpperCase()}-${code.slice(0, 4)}-${code.slice(4)}`;
        if (!db.prepare("SELECT 1 FROM certificates WHERE cert_no = ?").get(no)) return no;
    }
    throw new Error("Could not allocate a certificate number.");
}

// Same scoring as js/pages/mock-test.js computeResult() for a full test.
function scoreFullTest(test, answers) {
    const fmt = FMT.LEVELS[test.level];
    const groups = {};
    fmt.groups.forEach((g) => { groups[g.id] = { correct: 0, total: 0 }; });
    test.sections.forEach((sec, si) => {
        sec.mondai.forEach((m, mi) => {
            m.questions.forEach((q, qi) => {
                const g = groups[m.group];
                if (!g) return;
                g.total++;
                if (answers[`${si}-${mi}-${qi}`] === q.answer) g.correct++;
            });
        });
    });
    let total = 0;
    let allMin = true;
    const sections = fmt.groups.map((g) => {
        const r = groups[g.id];
        const score = r.total ? Math.round((r.correct / r.total) * g.max) : 0;
        total += score;
        if (score < g.min) allMin = false;
        return { id: g.id, name: FMT.GROUP_NAMES[g.id] ? FMT.GROUP_NAMES[g.id].en : g.id, nameJa: FMT.GROUP_NAMES[g.id] ? FMT.GROUP_NAMES[g.id].ja : "", score, max: g.max, min: g.min };
    });
    return { total, max: fmt.maxTotal, passMark: fmt.passTotal, passed: total >= fmt.passTotal && allMin, sections };
}

function toPublic(row) {
    return {
        certNo: row.cert_no,
        testKey: row.test_key,
        testTitle: row.test_title,
        level: row.level,
        score: row.score,
        maxScore: row.max_score,
        passMark: row.pass_mark,
        passed: !!row.passed,
        sections: row.sections_json ? JSON.parse(row.sections_json) : [],
        fullName: row.full_name,
        country: row.country,
        dateOfBirth: row.date_of_birth,
        testDate: row.attempt_at,
        // SQLite datetime('now') is UTC without a zone marker
        issuedAt: String(row.issued_at).replace(" ", "T") + "Z"
    };
}

router.post("/", requireAuth, (req, res) => {
    const { testId, answers, attemptAt } = req.body || {};
    const test = content.mockTests[testId];
    if (!test) return res.status(400).json({ error: "Unknown mock test." });
    if (!answers || typeof answers !== "object" || Array.isArray(answers)) {
        return res.status(400).json({ error: "Answers are missing." });
    }
    const at = parseInt(attemptAt, 10);
    if (!Number.isInteger(at) || at <= 0 || at > Date.now() + 60 * 1000) {
        return res.status(400).json({ error: "Invalid attempt time." });
    }

    const user = db.prepare("SELECT * FROM users WHERE id = ?").get(req.session.user.id);
    if (!user) return res.status(401).json({ error: "Not logged in." });

    const key = `mock:${test.id}`;
    // One certificate per attempt: printing again returns the same number.
    const existing = db.prepare("SELECT * FROM certificates WHERE user_id = ? AND test_key = ? AND attempt_at = ?").get(user.id, key, at);
    if (existing) return res.json({ certificate: toPublic(existing) });

    const clean = {};
    Object.keys(answers).forEach((k) => {
        if (/^\d+-\d+-\d+$/.test(k) && Number.isInteger(answers[k])) clean[k] = answers[k];
    });
    const result = scoreFullTest(test, clean);
    const title = (test.title && (test.title.en || test.title)) || `JLPT ${test.level.toUpperCase()} Mock Test`;

    const row = db.prepare(
        `INSERT INTO certificates (cert_no, user_id, test_key, test_title, level, score, max_score, pass_mark, passed,
                                   sections_json, attempt_at, full_name, country, date_of_birth)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
    ).run(
        newCertNo(test.level), user.id, key, String(title), test.level.toUpperCase(),
        result.total, result.max, result.passMark, result.passed ? 1 : 0,
        JSON.stringify(result.sections), at,
        user.full_name, user.country || null, user.date_of_birth || null
    );

    const saved = db.prepare("SELECT * FROM certificates WHERE id = ?").get(row.lastInsertRowid);
    res.status(201).json({ certificate: toPublic(saved) });
});

const verifyLimiter = rateLimit({ windowMs: 15 * 60 * 1000, limit: 60, standardHeaders: true, legacyHeaders: false });

router.get("/verify/:certNo", verifyLimiter, (req, res) => {
    const no = String(req.params.certNo || "").trim().toUpperCase();
    if (!/^EJ-N[1-5]-[0-9A-Z]{4}-[0-9A-Z]{4}$/.test(no)) {
        return res.status(404).json({ error: "not_found" });
    }
    const row = db.prepare("SELECT * FROM certificates WHERE cert_no = ?").get(no);
    if (!row) return res.status(404).json({ error: "not_found" });
    res.json({ certificate: toPublic(row) });
});

module.exports = router;
