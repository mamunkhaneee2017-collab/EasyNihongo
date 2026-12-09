/* ==========================================
   RELATED CONTENT INDEX
   "Click a kanji → see every word and sentence
   in the course that uses it." Built once, in
   memory, from the same data/*.js files the site
   already ships (vocabulary, topics, kanji
   examples, grammar examples, conversations,
   stories), so it can never drift from the
   content and needs no build step.

   Used by backend/routes/related.js.
========================================== */

const path = require("path");

const DATA_DIR = path.join(__dirname, "..", "..", "data");
const LEVELS = ["n5", "n4", "n3", "n2", "n1"];
const LEVEL_RANK = { n5: 0, n4: 1, n3: 2, n2: 3, n1: 4 };

const load = (rel) => require(path.join(DATA_DIR, rel));
const isKanji = (ch) => /[㐀-鿿豈-﫿]/.test(ch);

/* ---------- reading helpers (which reading of the kanji a word uses) ---------- */

const k2h = (s) => s.replace(/[ァ-ヶ]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0x60));
const DAKUTEN = { か: "が", き: "ぎ", く: "ぐ", け: "げ", こ: "ご", さ: "ざ", し: "じ", す: "ず", せ: "ぜ", そ: "ぞ", た: "だ", ち: "ぢ", つ: "づ", て: "で", と: "ど", は: "ばぱ", ひ: "びぴ", ふ: "ぶぷ", へ: "べぺ", ほ: "ぼぽ" };
function readingVariants(r) {
    const out = new Set([r]);
    if (DAKUTEN[r[0]]) for (const v of DAKUTEN[r[0]]) out.add(v + r.slice(1));
    for (const x of [...out]) if (r.length > 1 && /[くちつき]$/.test(x)) out.add(x.slice(0, -1) + "っ");
    return [...out];
}
const MASU_STEM = { う: "い", く: "き", ぐ: "ぎ", す: "し", つ: "ち", ぬ: "に", ぶ: "び", む: "み", る: "り" };
const splitReadings =(s) => String(s || "").split(/[,、]\s*/).map((x) => x.trim()).filter(Boolean);

// The kanji's displayed readings, in display order: on first, then kun.
// key = what to look for inside a word's hiragana reading.
function readingGroups(kanjiItem) {
    const groups = [];
    for (const r of splitReadings(kanjiItem.on)) groups.push({ label: r, type: "on", keys: readingVariants(k2h(r)) });
    for (const r of splitReadings(kanjiItem.kun)) {
        const m = r.match(/^([^(]+)(?:\((.))?/);
        if (!m) continue;
        const stem = m[1];
        // a one-kana stem alone (e.g. あ in あ(げる)) matches almost anything — require its first okurigana kana too
        const keys = [];
        if (stem.length === 1 && m[2]) {
            keys.push(stem + m[2]);
            // godan verbs also appear in their stem form: 行く → 行き(いき), 生う → 生い(おい)
            if (MASU_STEM[m[2]]) keys.push(stem + MASU_STEM[m[2]]);
        } else keys.push(stem);
        groups.push({ label: r, type: "kun", keys: keys.flatMap(readingVariants) });
    }
    return groups;
}

// Pick the reading group a word most likely uses. For a word that starts
// with the kanji the reading must be at the start; otherwise anywhere.
// Longest matching key wins (avoids ニ beating ニチ). Returns index or -1.
function guessGroup(groups, word, reading, char) {
    if (!reading) return -1;
    const startsWith = word[0] === char;
    const endsWith = word[word.length - 1] === char;
    let best = -1;
    let bestLen = 0;
    groups.forEach((g, gi) => {
        for (const k of g.keys) {
            let ok;
            if (word === char) ok = reading === k || reading.startsWith(k);
            else if (startsWith) ok = reading.startsWith(k);
            else if (endsWith && g.type === "on") ok = reading.endsWith(k) || reading.includes(k);
            else ok = reading.includes(k);
            if (ok && k.length > bestLen) { best = gi; bestLen = k.length; }
        }
    });
    return best;
}

/* ---------- build ---------- */

let INDEX = null;

function build() {
    const { flattenLevel } = load("content-helpers.js");
    const kanjiData = load("kanji/kanji-data.js");
    const vocabularyData = load("vocabulary/vocabulary-data.js");
    const topicsData = load("vocabulary/vocabulary-topics-data.js");
    const grammarData = load("grammar/grammar-data.js");
    let conversationsData = {};
    let storiesData = {};
    try { conversationsData = load("conversations/conversations-data.js"); } catch { /* optional */ }
    try { storiesData = load("stories/stories-data.js"); } catch { /* optional */ }

    const kanjiInfo = new Map(); // char -> { level, item }
    for (const level of LEVELS) {
        if (!kanjiData[level]) continue;
        for (const item of flattenLevel(kanjiData[level]).items) kanjiInfo.set(item.char, { level, item });
    }

    const words = [];     // { word, reading, meanings, level, source, link, sortKey }
    const sentences = []; // { jp, reading, meanings, level, source, link }
    const wordSeen = new Map();
    const sentenceSeen = new Set();

    const addWord = (w) => {
        if (!w.word || !w.word.split("").some(isKanji)) return;
        const key = w.word + "|" + (w.reading || "");
        if (wordSeen.has(key)) return; // first source wins: vocabulary → topics → kanji examples
        wordSeen.set(key, words.length);
        words.push(w);
    };
    const addSentence = (s) => {
        if (!s.jp || !s.jp.split("").some(isKanji)) return;
        const key = s.jp.trim();
        if (sentenceSeen.has(key)) return;
        sentenceSeen.add(key);
        sentences.push(s);
    };
    const enBn = (m) => ({ en: (m && m.en) || "", bn: (m && m.bn) || "" });

    // 1. Level vocabulary (words + their example sentences)
    for (const level of LEVELS) {
        const lv = vocabularyData[level];
        if (!lv) continue;
        lv.chapters.forEach((ch, ci) => {
            const link = `chapter.html?level=${level}&type=vocabulary&chapter=${ci + 1}`;
            for (const it of ch.items || []) {
                addWord({ word: it.word, reading: it.reading || "", meanings: enBn(it.meanings), level, source: "vocabulary", link });
                if (it.example) addSentence({ jp: it.example.jp, reading: it.example.reading || "", meanings: enBn(it.example.meanings), level, source: "vocabulary", link });
            }
        });
    }
    // 2. Vocabulary by topic
    for (const topic of topicsData) {
        const link = `vocabulary-topic.html?topic=${encodeURIComponent(topic.id)}`;
        for (const it of topic.items || []) {
            addWord({ word: it.word, reading: it.reading || "", meanings: enBn(it.meanings), level: "", source: "topic", link });
            if (it.example) addSentence({ jp: it.example.jp, reading: it.example.reading || "", meanings: enBn(it.example.meanings), level: "", source: "topic", link });
        }
    }
    // 3. Kanji example words + sentences (linked to that kanji's page)
    for (const [char, { level, item }] of kanjiInfo) {
        const link = `character.html?type=kanji&level=${level}&char=${encodeURIComponent(char)}`;
        for (const ex of item.examples || []) addWord({ word: ex.word, reading: ex.reading || "", meanings: enBn(ex.meanings), level, source: "kanji", link, fromChar: char });
        if (item.exampleSentence) addSentence({ jp: item.exampleSentence.jp, reading: item.exampleSentence.reading || "", meanings: enBn(item.exampleSentence.meanings), level, source: "kanji", link });
    }
    // 4. Grammar examples
    for (const level of LEVELS) {
        const lv = grammarData[level];
        if (!lv) continue;
        lv.chapters.forEach((ch, ci) => {
            const link = `chapter.html?level=${level}&type=grammar&chapter=${ci + 1}`;
            for (const it of ch.items || []) for (const ex of it.examples || []) {
                addSentence({ jp: ex.jp, reading: ex.reading || "", meanings: { en: ex.en || (ex.meanings && ex.meanings.en) || "", bn: ex.bn || (ex.meanings && ex.meanings.bn) || "" }, level, source: "grammar", link });
            }
        });
    }
    // 5. Conversations + stories (shown on the grammar chapter with the same id)
    for (const level of LEVELS) {
        const g = grammarData[level];
        const chapterLink = (id) => {
            const i = g ? g.chapters.findIndex((c) => c.id === id) : -1;
            return i > -1 ? `chapter.html?level=${level}&type=grammar&chapter=${i + 1}` : "";
        };
        for (const ch of (conversationsData[level] && conversationsData[level].chapters) || []) {
            const link = chapterLink(ch.id);
            for (const line of (ch.conversation && ch.conversation.lines) || []) addSentence({ jp: line.jp, reading: "", meanings: { en: line.en || "", bn: line.bn || "" }, level, source: "conversation", link });
        }
        for (const ch of (storiesData[level] && storiesData[level].chapters) || []) {
            const link = chapterLink(ch.id);
            for (const st of ch.stories || []) for (const p of st.paragraphs || []) addSentence({ jp: p.jp, reading: "", meanings: { en: p.en || "", bn: p.bn || "" }, level, source: "story", link });
        }
    }

    // char -> ids
    const wordsByChar = new Map();
    const sentencesByChar = new Map();
    const push = (map, ch, id) => { if (!map.has(ch)) map.set(ch, []); map.get(ch).push(id); };
    words.forEach((w, id) => { for (const ch of new Set(w.word)) if (isKanji(ch)) push(wordsByChar, ch, id); });
    sentences.forEach((s, id) => { for (const ch of new Set(s.jp)) if (isKanji(ch)) push(sentencesByChar, ch, id); });

    INDEX = { kanjiInfo, words, sentences, wordsByChar, sentencesByChar, cache: new Map() };
    return INDEX;
}

function index() { return INDEX || build(); }

/* ---------- query ---------- */

const levelRank = (l) => (l in LEVEL_RANK ? LEVEL_RANK[l] : 5);

// Everything related to one kanji, sorted and grouped. Cached per char.
function relatedForKanji(char) {
    const idx = index();
    if (idx.cache.has(char)) return idx.cache.get(char);
    const info = idx.kanjiInfo.get(char);
    if (!info) return null;
    const groups = readingGroups(info.item);
    const own = new Set((info.item.examples || []).map((e) => e.word + "|" + (e.reading || "")));

    const wordList = (idx.wordsByChar.get(char) || [])
        .map((id) => idx.words[id])
        .filter((w) => !own.has(w.word + "|" + w.reading)) // already shown in "Example Words"
        .map((w) => ({ ...w, group: guessGroup(groups, w.word, w.reading, char) }))
        .sort((a, b) =>
            (a.group === -1 ? 999 : a.group) - (b.group === -1 ? 999 : b.group) ||
            levelRank(a.level) - levelRank(b.level) ||
            a.word.length - b.word.length ||
            a.word.localeCompare(b.word, "ja"));

    const groupCounts = groups.map(() => 0);
    let otherCount = 0;
    for (const w of wordList) (w.group === -1 ? otherCount++ : groupCounts[w.group]++);

    const ownSentence = info.item.exampleSentence ? info.item.exampleSentence.jp : "";
    const sentenceList = (idx.sentencesByChar.get(char) || [])
        .map((id) => idx.sentences[id])
        .filter((s) => s.jp !== ownSentence)
        .sort((a, b) => levelRank(a.level) - levelRank(b.level) || a.jp.length - b.jp.length);

    const result = {
        char,
        level: info.level,
        groups: groups.map((g, i) => ({ label: g.label, type: g.type, count: groupCounts[i] })).concat(otherCount ? [{ label: "", type: "other", count: otherCount }] : []),
        words: wordList.map(({ fromChar, ...w }) => ({ ...w, group: w.group === -1 ? groups.length : w.group })),
        sentences: sentenceList
    };
    idx.cache.set(char, result);
    return result;
}

module.exports = { relatedForKanji, build, _internals: { readingGroups, guessGroup } };
