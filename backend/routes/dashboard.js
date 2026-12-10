const express = require("express");
const db = require("../db");
const requireAuth = require("../middleware/requireAuth");
const content = require("../lib/contentData");
const activity = require("../lib/activity");
const { flattenLevel, chapterOrder } = require("../../data/content-helpers");

const router = express.Router();

const CONTINUE_TYPES = [
    { type: "grammar", data: content.grammarData, label: "Grammar" },
    { type: "kanji", data: content.kanjiData, label: "Kanji" },
    { type: "vocabulary", data: content.vocabularyData, label: "Vocabulary" }
];

// First not-fully-completed chapter for a content type/level, so the
// dashboard's "Continue Learning" card links somewhere real instead of
// showing hardcoded lesson titles that don't reflect this user's progress.
function findContinueChapter(userId, contentType, rawData, level) {
    const flat = flattenLevel(rawData[level]);
    if (!flat.chapters.length) return null;

    const completedRows = db
        .prepare(`SELECT item_index FROM progress_items WHERE user_id = ? AND content_type = ? AND level = ?`)
        .all(userId, contentType, level);
    const completedSet = new Set(completedRows.map((r) => r.item_index));

    // Walk chapters in teaching order; chapterNumber stays the data
    // position (used in ?chapter= links), shownNumber is what students see.
    const order = chapterOrder(rawData[level]);
    for (let pos = 0; pos < order.length; pos++) {
        const i = order[pos];
        const chapter = flat.chapters[i];
        let allDone = true;
        for (let idx = chapter.startIndex; idx <= chapter.endIndex; idx++) {
            if (!completedSet.has(idx)) { allDone = false; break; }
        }
        if (!allDone) {
            return { type: contentType, level, chapterNumber: i + 1, shownNumber: pos + 1, title: chapter.title };
        }
    }
    return null;
}

router.get("/", requireAuth, (req, res) => {
    const userId = req.session.user.id;
    const user = db.prepare("SELECT * FROM users WHERE id = ?").get(userId);
    if (!user) return res.status(404).json({ error: "User not found." });

    // Falls back to N5 if the stored value isn't an actual content level —
    // e.g. accounts registered before the "Beginner" dropdown option was
    // fixed to submit "N5" instead of the literal word "Beginner".
    const VALID_LEVELS = ["N5", "N4", "N3", "N2", "N1"];
    const storedLevel = (user.current_level || user.target_level || "N5").toUpperCase();
    const level = VALID_LEVELS.includes(storedLevel) ? storedLevel : "N5";

    // ---- Per-category completed/total ----
    const kanjiCompleted = db
        .prepare(`SELECT COUNT(*) as c FROM progress_items WHERE user_id = ? AND content_type = 'kanji'`)
        .get(userId).c;
    const kanjiTotal = content.totalItemCount("kanji");

    const grammarCompleted = db
        .prepare(`SELECT COUNT(*) as c FROM progress_items WHERE user_id = ? AND content_type = 'grammar'`)
        .get(userId).c;
    const grammarTotal = content.totalItemCount("grammar");

    const vocabCompleted = db
        .prepare(`SELECT COUNT(*) as c FROM progress_items WHERE user_id = ? AND content_type = 'vocabulary'`)
        .get(userId).c;
    const vocabTotal = content.totalItemCount("vocabulary");

    const quizAttemptCount = db
        .prepare(`SELECT COUNT(*) as c FROM quiz_attempts WHERE user_id = ?`)
        .get(userId).c;
    const quizLevelsTotal = content.quizLevelsWithContent().length;

    const lessonsCompleted = kanjiCompleted + grammarCompleted + vocabCompleted + quizAttemptCount;
    const lessonsTotal = kanjiTotal + grammarTotal + vocabTotal + quizLevelsTotal;

    // ---- Hiragana / Katakana learning progress ----
    // "Completed" here means status is completed or mastered — matches the
    // Not Started -> Learning -> Practicing -> Completed -> Mastered scale
    // shown on each character's detail page (character_progress table).
    function kanaStats(contentType) {
        const row = db
            .prepare(
                `SELECT COUNT(*) as completed, AVG(best_accuracy) as avgAccuracy
                 FROM character_progress
                 WHERE user_id = ? AND content_type = ? AND status IN ('completed', 'mastered')`
            )
            .get(userId, contentType);
        return { completed: row.completed || 0, total: content.hiraganaData.length, avgAccuracy: row.avgAccuracy };
    }

    const hiraganaStats = kanaStats("hiragana");
    const katakanaStats = kanaStats("katakana");
    const kanaAccuracyRow = db
        .prepare(
            `SELECT AVG(best_accuracy) as avgAccuracy FROM character_progress
             WHERE user_id = ? AND content_type IN ('hiragana', 'katakana') AND practice_count > 0`
        )
        .get(userId);
    const kanaAccuracy = kanaAccuracyRow.avgAccuracy ? Math.round(kanaAccuracyRow.avgAccuracy) : 0;

    const kanaTotal = hiraganaStats.total + katakanaStats.total;
    const kanaCompleted = hiraganaStats.completed + katakanaStats.completed;
    const kanaCompletionPercent = kanaTotal ? Math.round((kanaCompleted / kanaTotal) * 100) : 0;

    // ---- XP / streak / activity ----
    const xp = user.xp;
    const targetXP = (Math.floor(xp / 500) + 1) * 500;
    const streak = activity.computeStreak(userId);
    const weeklyActivity = activity.computeWeeklyActivity(userId, user.daily_goal_minutes);
    const monthlyActivity = activity.computeMonthlyActivity(userId, user.daily_goal_minutes);
    const studiedMinutesToday = activity.todaysMinutes(userId);
    const todayGoalPercent = Math.min(
        100,
        Math.round((studiedMinutesToday / Math.max(1, user.daily_goal_minutes)) * 100)
    );
    const studyHours = Math.round(activity.totalMinutes(userId) / 60);

    const overallCategories = [
        { completed: kanjiCompleted, total: kanjiTotal },
        { completed: grammarCompleted, total: grammarTotal },
        { completed: vocabCompleted, total: vocabTotal }
    ].filter((c) => c.total > 0);
    const overallProgress = overallCategories.length
        ? Math.round(
              overallCategories.reduce((sum, c) => sum + c.completed / c.total, 0) / overallCategories.length * 100
          )
        : 0;

    // ---- Per-level progress (drives the Courses page's course cards,
    // which used to show hardcoded 60%/30% for every visitor regardless
    // of who they were or whether they were even logged in) ----
    const LEVEL_KEYS = ["n5", "n4", "n3", "n2", "n1"];
    const levelProgress = {};
    LEVEL_KEYS.forEach((lvl) => {
        const categories = ["vocabulary", "grammar", "kanji"]
            .map((type) => {
                const total = content.levelItemCount(type, lvl);
                if (!total) return null;
                const completed = db
                    .prepare(`SELECT COUNT(*) as c FROM progress_items WHERE user_id = ? AND content_type = ? AND level = ?`)
                    .get(userId, type, lvl).c;
                return { completed, total };
            })
            .filter(Boolean);
        if (categories.length) {
            levelProgress[lvl] = Math.round(
                (categories.reduce((sum, c) => sum + c.completed / c.total, 0) / categories.length) * 100
            );
        }
    });

    // ---- Continue Learning (real next-chapter-per-type, not fixed titles) ----
    const levelKey = level.toLowerCase();
    const continueLearning = CONTINUE_TYPES.map((t) => {
        const next = findContinueChapter(userId, t.type, t.data, levelKey);
        return next ? { ...next, label: t.label } : null;
    }).filter(Boolean);

    // ---- Daily Mission (today's real activity, not manually-clickable fake checkboxes) ----
    const dailyMission = {
        vocabulary: !!db.prepare(`SELECT 1 FROM progress_items WHERE user_id = ? AND content_type = 'vocabulary' AND date(completed_at) = date('now') LIMIT 1`).get(userId),
        grammar: !!db.prepare(`SELECT 1 FROM progress_items WHERE user_id = ? AND content_type = 'grammar' AND date(completed_at) = date('now') LIMIT 1`).get(userId),
        kanaPractice: !!db.prepare(`SELECT 1 FROM character_progress WHERE user_id = ? AND date(last_practiced_at) = date('now') LIMIT 1`).get(userId),
        quiz: !!db.prepare(`SELECT 1 FROM quiz_attempts WHERE user_id = ? AND date(taken_at) = date('now') LIMIT 1`).get(userId)
    };

    // ---- Study Calendar (real dates with activity + minutes studied per day, current calendar month) ----
    const activeDatesThisMonth = db
        .prepare(
            `SELECT activity_date, SUM(minutes) as minutes FROM activity_log
             WHERE user_id = ? AND activity_date >= date('now', 'start of month')
             GROUP BY activity_date`
        )
        .all(userId)
        .map((r) => ({ date: r.activity_date, minutes: r.minutes || 0 }));

    // ---- Notifications (derived from real state, not invented strings) ----
    // Sent as { type, n } so the page can translate them and hide the
    // kinds the student switched off in Settings → Notifications:
    //   reminder      -> "Daily study reminder"
    //   achievement   -> "Achievement & streak alerts"
    //   announcement  -> "New course announcements"
    const newResources = db
        .prepare(`SELECT COUNT(*) AS c FROM materials WHERE status = 'published' AND created_at >= datetime('now', '-7 days')`)
        .get().c;
    const notifications = [];
    if (streak > 0) notifications.push({ type: "streak", group: "achievement", n: streak });
    if (todayGoalPercent < 100) notifications.push({ type: "goal", group: "reminder", n: Math.max(0, user.daily_goal_minutes - studiedMinutesToday) });
    if (quizAttemptCount > 0) notifications.push({ type: "quizzes", group: "achievement", n: quizAttemptCount });
    if (newResources > 0) notifications.push({ type: "resources", group: "announcement", n: newResources });

    res.json({
        user: {
            name: user.full_name,
            // null → the page shows the student's initials, not a stock photo
            avatar: user.avatar_path || null,
            jlptLevel: `${level} Student`,
            jlpt: level,
            xp,
            targetXP,
            studyTime: `${studyHours} Hours`,
            studyMinutesTotal: activity.totalMinutes(userId),
            overallProgress,
            streak,
            todayGoal: todayGoalPercent,
            studiedMinutesToday,
            dailyGoalMinutes: user.daily_goal_minutes,
            targetLevel: user.target_level || null
        },
        statistics: {
            lessons: { completed: lessonsCompleted, total: lessonsTotal },
            vocabulary: { completed: vocabCompleted, total: vocabTotal },
            kanji: { completed: kanjiCompleted, total: kanjiTotal },
            grammar: { completed: grammarCompleted, total: grammarTotal }
        },
        kana: {
            hiragana: { completed: hiraganaStats.completed, total: hiraganaStats.total },
            katakana: { completed: katakanaStats.completed, total: katakanaStats.total },
            completed: kanaCompleted,
            total: kanaTotal,
            completionPercent: kanaCompletionPercent,
            accuracyPercent: kanaAccuracy
        },
        notifications,
        weeklyActivity,
        monthlyActivity,
        levelProgress,
        continueLearning,
        dailyMission,
        activeDatesThisMonth,
        achievements: {
            trophy: overallProgress >= 50,
            streak: streak >= 3,
            xp: xp >= 500,
            quiz: quizAttemptCount >= 1
        }
    });
});

module.exports = router;
