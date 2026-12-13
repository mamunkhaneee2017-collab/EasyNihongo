/* ==========================================
   Loads the same data/*.js files the browser
   uses (each now also does `module.exports =`
   at the bottom — see data/ comments) so the
   server has a single source of truth for
   "how many items exist per level" without
   duplicating any content or needing a build step.
========================================== */

const path = require("path");
const fs = require("fs");
const vm = require("vm");

const DATA_DIR = path.join(__dirname, "..", "..", "data");

const { flattenLevel } = require(path.join(DATA_DIR, "content-helpers.js"));
const kanjiData = require(path.join(DATA_DIR, "kanji", "kanji-data.js"));
const grammarData = require(path.join(DATA_DIR, "grammar", "grammar-data.js"));
const mockTestIndex = require(path.join(DATA_DIR, "quiz", "mock-tests", "index.js"));
// Each mock test set's questions, keyed by id (data/quiz/mock-tests/<id>.js).
const mockTests = {};
mockTestIndex.forEach((m) => {
    mockTests[m.id] = require(path.join(DATA_DIR, "quiz", "mock-tests", `${m.id}.js`));
});
mockTestIndex.forEach((m) => {
    const n = mockTestQuestionCount(m.id);
    if (n !== m.questions) {
        console.warn(`[mock tests] data/quiz/mock-tests/index.js says ${m.id} has ${m.questions} questions, the file has ${n}.`);
    }
});
const vocabularyData = require(path.join(DATA_DIR, "vocabulary", "vocabulary-data.js"));
const vocabularyTopicsData = require(path.join(DATA_DIR, "vocabulary", "vocabulary-topics-data.js"));
const coursesData = require(path.join(DATA_DIR, "courses", "courses-data.js"));
const hiraganaData = require(path.join(DATA_DIR, "hiragana-data.js"));
const katakanaData = require(path.join(DATA_DIR, "katakana-data.js"));
const kanaRows = require(path.join(DATA_DIR, "kana-rows.js"));
const kanaStrokesData = require(path.join(DATA_DIR, "kana-strokes-data.js"));
const kanaDetailData = require(path.join(DATA_DIR, "kana-detail-data.js"));

// kanji/grammar/vocabulary are now { chapters: [...] } per level — flatten
// once here into { chapters: [...with startIndex/endIndex], items: [...] }
// so the flat, global item_index used by progress_items keeps working
// exactly as before. The frontend chapter pages call this same
// flattenLevel() on the raw data so index math never drifts between
// server and browser.
function flattenAllLevels(rawData) {
    const result = {};
    Object.keys(rawData).forEach((level) => {
        result[level] = flattenLevel(rawData[level]);
    });
    return result;
}

const LEVEL_KEYED = {
    kanji: flattenAllLevels(kanjiData),
    grammar: flattenAllLevels(grammarData),
    vocabulary: flattenAllLevels(vocabularyData)
};
const FLAT = { hiragana: hiraganaData, katakana: katakanaData };

// Topic-based vocabulary ("Vocabulary by Subject") is a flat array of
// {id, items:[...]} objects, structurally different from the level-keyed
// {chapters:[...]} shape above — kept in its own lookup rather than forced
// through flattenLevel/LEVEL_KEYED.
const TOPIC_KEYED = {};
vocabularyTopicsData.forEach((topic) => { TOPIC_KEYED[topic.id] = topic; });

// Onomatopoeia (pages/onomatopoeia.html): browser-only files that set
// window.onomatopoeiaCore / window.onomatopoeiaMore, run in a sandbox.
// Words are addressed by their order number n (1–1352), not array index.
const ONO = new Map();
(function loadOnomatopoeia() {
    const ctx = { window: {} };
    vm.createContext(ctx);
    ["onomatopoeia-data.js", "onomatopoeia-more-data.js"].forEach((f) => {
        const file = path.join(DATA_DIR, "vocabulary", f);
        vm.runInContext(fs.readFileSync(file, "utf8"), ctx, { filename: file });
    });
    (ctx.window.onomatopoeiaCore || []).concat(ctx.window.onomatopoeiaMore || []).forEach((w) => ONO.set(w.n, w));
})();

function onoItemExists(n) {
    return Number.isInteger(n) && ONO.has(n);
}

function resolveOnoItem(n) {
    const w = ONO.get(n);
    if (!w) return null;
    return { word: w.w, meaning: w.m ? w.m.en : "", number: w.n };
}

function levelItemCount(contentType, level) {
    const source = LEVEL_KEYED[contentType];
    if (!source || !source[level]) return 0;
    return source[level].items.length;
}

function levelItemExists(contentType, level, itemIndex) {
    const source = LEVEL_KEYED[contentType];
    if (!source || !source[level]) return false;
    return Number.isInteger(itemIndex) && itemIndex >= 0 && itemIndex < source[level].items.length;
}

// { startIndex, endIndex } of chapter N (1-based data position, as in
// chapter.html?chapter=N), or null when there is no such chapter.
function levelChapterRange(contentType, level, chapterNum) {
    const source = LEVEL_KEYED[contentType];
    if (!source || !source[level] || !Number.isInteger(chapterNum)) return null;
    const chapter = source[level].chapters[chapterNum - 1];
    return chapter ? { startIndex: chapter.startIndex, endIndex: chapter.endIndex } : null;
}

function totalItemCount(contentType) {
    const source = LEVEL_KEYED[contentType];
    if (!source) return 0;
    return Object.keys(source).reduce((sum, level) => sum + source[level].items.length, 0);
}

function flatItemExists(contentType, itemIndex) {
    const source = FLAT[contentType];
    if (!source) return false;
    return Number.isInteger(itemIndex) && itemIndex >= 0 && itemIndex < source.length;
}

function mockTestQuestionCount(id) {
    const test = mockTests[id];
    if (!test) return 0;
    return test.sections.reduce((s, sec) => s + sec.mondai.reduce((m, md) => m + md.questions.length, 0), 0);
}

// "Quiz levels" for the dashboard's lessons total = the JLPT mock tests
// (chapter/topic/practice quizzes are generated from lesson items, which
// the dashboard already counts as lessons).
function quizLevelsWithContent() {
    return mockTestIndex.map((m) => m.id);
}

// Keys a quiz attempt can be saved under (see js/quiz-engine.js):
//   chapter:<type>:<level>:<n>   quiz under a vocabulary/grammar/kanji chapter
//   topic:<topicId>              quiz under a Vocabulary-by-Topic page
//   practice:<level>:<type>      Test page practice builder
//   mistakes                     "My Mistakes" review
//   mock:<id>                    JLPT mock test
const QUIZ_TYPES = ["vocabulary", "grammar", "kanji"];
function isValidQuizKey(key) {
    const parts = String(key || "").split(":");
    if (parts[0] === "mistakes") return parts.length === 1;
    if (parts[0] === "mock") return parts.length === 2 && !!mockTests[parts[1]];
    if (parts[0] === "topic") return parts.length === 2 && !!TOPIC_KEYED[parts[1]];
    if (parts[0] === "practice") {
        return parts.length === 3 && !!LEVEL_KEYED.vocabulary[parts[1]] && (QUIZ_TYPES.includes(parts[2]) || parts[2] === "mixed");
    }
    if (parts[0] === "chapter") {
        if (parts.length !== 4 || !QUIZ_TYPES.includes(parts[1])) return false;
        const lvl = LEVEL_KEYED[parts[1]][parts[2]];
        const n = parseInt(parts[3], 10);
        return !!lvl && String(n) === parts[3] && n >= 1 && n <= lvl.chapters.length;
    }
    return false;
}

function topicItemExists(topicId, itemIndex) {
    const topic = TOPIC_KEYED[topicId];
    if (!topic) return false;
    return Number.isInteger(itemIndex) && itemIndex >= 0 && itemIndex < topic.items.length;
}

// Small display-data lookups used by the "My Favorites" aggregate route —
// each returns a plain object safe to send to the client, or null.

function resolveFlatItem(contentType, index) {
    const source = FLAT[contentType];
    if (!source || !source[index]) return null;
    const item = source[index];
    return { character: item.character, romaji: item.romaji, meaning: item.meaning };
}

function resolveLevelItem(contentType, level, index) {
    const source = LEVEL_KEYED[contentType];
    if (!source || !source[level] || !source[level].items[index]) return null;
    const item = source[level].items[index];
    // 1-based chapter number this item lives in, so favorites can link
    // straight into chapter.html instead of just the chapters list.
    const chapterIndex = source[level].chapters.findIndex((c) => index >= c.startIndex && index <= c.endIndex);
    const chapterNumber = chapterIndex === -1 ? 1 : chapterIndex + 1;
    if (contentType === "kanji") {
        return { char: item.char, meaning: item.meanings ? item.meanings.en : item.meaning, chapterNumber };
    }
    if (contentType === "grammar") {
        return { pattern: item.pattern, meaning: item.meanings ? item.meanings.en : item.meaning, chapterNumber };
    }
    return { word: item.word, reading: item.reading, meaning: item.meanings ? item.meanings.en : "", chapterNumber };
}

function resolveTopicItem(topicId, index) {
    const topic = TOPIC_KEYED[topicId];
    if (!topic || !topic.items[index]) return null;
    const item = topic.items[index];
    return { word: item.word, reading: item.reading, meaning: item.meanings ? item.meanings.en : "", topicTitle: topic.title };
}

module.exports = {
    kanjiData,
    grammarData,
    mockTestIndex,
    mockTests,
    mockTestQuestionCount,
    isValidQuizKey,
    vocabularyData,
    vocabularyTopicsData,
    coursesData,
    hiraganaData,
    katakanaData,
    kanaRows,
    kanaStrokesData,
    kanaDetailData,
    levelItemCount,
    levelItemExists,
    levelChapterRange,
    totalItemCount,
    flatItemExists,
    quizLevelsWithContent,
    topicItemExists,
    resolveFlatItem,
    resolveLevelItem,
    resolveTopicItem,
    onoItemExists,
    resolveOnoItem
};
