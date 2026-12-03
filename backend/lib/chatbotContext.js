/* ==========================================
   CHATBOT GROUNDING CONTEXT
   Builds a compact, factual summary of what
   content actually exists on the site (from the
   same data files the rest of the backend uses —
   see contentData.js) so the chatbot's system
   prompt never drifts from reality or invents
   chapters/features that don't exist. Computed
   once at server startup and cached, since the
   underlying data files only change on deploy.
========================================== */

const content = require("./contentData");

const LEVELS = ["n5", "n4", "n3", "n2", "n1"];

function summarizeLevelSet(rawData) {
    return LEVELS.map((level) => {
        const chapters = rawData[level].chapters;
        const itemCount = chapters.reduce((sum, c) => sum + c.items.length, 0);
        if (!chapters.length) return `${level.toUpperCase()}: not available yet`;
        const titles = chapters.map((c) => c.title).join("; ");
        return `${level.toUpperCase()}: ${chapters.length} chapters, ${itemCount} items — ${titles}`;
    }).join("\n");
}

function summarizeQuiz() {
    const mocks = LEVELS.map((level) => {
        const sets = content.mockTestIndex.filter((m) => m.level === level);
        return `${level.toUpperCase()}: ${sets.length ? `${sets.length} full JLPT mock test(s)` : "mock test coming soon"}`;
    }).join("\n");
    return `Every vocabulary, grammar and kanji chapter (and every vocabulary topic) has its own quiz at the bottom of the page: 10 random 4-option questions, new words each time, optional timer (none / total / per question), and a review with explanations in English, Bangla, Japanese or Nepali.
The Test page also has a Practice Quiz builder (choose level, type, chapters, number of questions, timer), a "My Mistakes" review, and JLPT mock tests in the official format (timed sections in the official order, listening audio played once, sectional pass marks, A/B/C reference grades, full review with explanations):
${mocks}`;
}

let cached = null;

function buildContext() {
    if (cached) return cached;

    cached = `
SITE: Easy Japanese (easyjapanese.com) — a free Japanese-learning site covering
JLPT N5 through N1: hiragana, katakana, kanji, vocabulary, grammar, and JLPT
practice quizzes. Registration is free; a logged-in student gets a dashboard
with XP, streak, favorites, and progress tracking.

HIRAGANA & KATAKANA: All ${content.hiraganaData.length} hiragana and ${content.katakanaData.length} katakana
characters (including dakuten/handakuten and yōon combinations), each with
stroke-order animation, audio pronunciation, and practice quizzes.

VOCABULARY BY JLPT LEVEL (chapters go in order, chapter 1 first):
${summarizeLevelSet(content.vocabularyData)}

GRAMMAR BY JLPT LEVEL:
${summarizeLevelSet(content.grammarData)}

KANJI BY JLPT LEVEL:
${summarizeLevelSet(content.kanjiData)}

VOCABULARY BY TOPIC (not tied to a JLPT level — everyday situational words):
${content.vocabularyTopicsData.map((t) => t.title).join(", ")}

QUIZZES & JLPT MOCK TESTS:
${summarizeQuiz()}

IMPORTANT: All five levels (N5, N4, N3, N2, N1) have vocabulary, grammar,
and kanji chapters, as listed above. JLPT practice quizzes currently exist
only for N5 and N4. Recommend beginners start with hiragana/katakana and then
N5; point other learners to the level that matches their goal. Only describe
content that appears in the lists above.
`.trim();

    return cached;
}

module.exports = { buildContext };
