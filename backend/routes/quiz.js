const express = require("express");
const db = require("../db");
const requireAuth = require("../middleware/requireAuth");
const content = require("../lib/contentData");
const activity = require("../lib/activity");

const router = express.Router();

// Hiragana/Katakana quiz "levels" are synthetic strings like
// "kana:hiragana:ka" (one gojuon row) or "kana:hiragana:final" (cumulative
// review) — generated client-side per module, not authored in
// data/quiz/. Validated against data/kana-rows.js instead.
function isValidKanaQuizLevel(level) {
    const parts = String(level).split(":");
    if (parts.length !== 3 || parts[0] !== "kana") return false;
    const [, kanaType, rowId] = parts;
    if (kanaType !== "hiragana" && kanaType !== "katakana") return false;
    if (rowId === "final") return true;
    return content.kanaRows.some((r) => r.id === rowId);
}

// Largest quiz the site can build (practice: 50, kana review stays below).
// A mock test can never have more questions than the test itself
// (a single-section attempt has fewer).
const MAX_QUIZ_QUESTIONS = 100;
// Quiz XP earned per day is capped so a scripted client cannot farm the
// leaderboard (10 XP per correct answer -> about 30 full practice quizzes).
const DAILY_QUIZ_XP_CAP = 3000;

function maxQuestionsFor(level) {
    const parts = String(level).split(":");
    if (parts[0] === "mock") return content.mockTestQuestionCount(parts[1]);
    return MAX_QUIZ_QUESTIONS;
}

router.post("/attempts", requireAuth, (req, res) => {
    const { level, correct, total } = req.body || {};
    const correctNum = parseInt(correct, 10);
    const totalNum = parseInt(total, 10);

    if (!level || (!content.isValidQuizKey(level) && !isValidKanaQuizLevel(level))) {
        return res.status(400).json({ error: "Unknown quiz level." });
    }
    if (
        typeof correct === "boolean" || typeof total === "boolean" ||
        !/^\d+$/.test(String(correct)) || !/^\d+$/.test(String(total)) ||
        !Number.isInteger(correctNum) || !Number.isInteger(totalNum) ||
        totalNum <= 0 || correctNum < 0 || correctNum > totalNum ||
        totalNum > maxQuestionsFor(level)
    ) {
        return res.status(400).json({ error: "Invalid score." });
    }

    const percent = Math.round((correctNum / totalNum) * 100);
    const userId = req.session.user.id;

    db.prepare(
        `INSERT INTO quiz_attempts (user_id, level, correct, total, percent) VALUES (?, ?, ?, ?, ?)`
    ).run(userId, level, correctNum, totalNum, percent);

    // Study time comes from the page heartbeat (POST /api/progress/ping);
    // this entry only marks the day as active for the streak.
    activity.logActivity(userId, 0);

    const earnedToday = db
        .prepare(
            `SELECT COALESCE(SUM(correct), 0) * 10 AS xp FROM quiz_attempts
             WHERE user_id = ? AND date(taken_at) = date('now')`
        )
        .get(userId).xp - correctNum * 10;
    const xpAwarded = Math.max(0, Math.min(correctNum * 10, DAILY_QUIZ_XP_CAP - earnedToday));
    if (xpAwarded > 0) activity.addXp(userId, xpAwarded);

    res.status(201).json({ percent, passed: percent >= 60, xpAwarded });
});

router.get("/attempts", requireAuth, (req, res) => {
    const rows = db
        .prepare(
            `SELECT level, correct, total, percent, taken_at FROM quiz_attempts
             WHERE user_id = ? ORDER BY taken_at DESC LIMIT 20`
        )
        .all(req.session.user.id);
    res.json({ attempts: rows });
});

module.exports = router;
