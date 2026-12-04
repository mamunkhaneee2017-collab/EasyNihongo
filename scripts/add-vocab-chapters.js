/* ==========================================
   Appends new themed chapters to one level of
   data/vocabulary/vocabulary-data.js, in the
   same one-line-per-word layout as the rest of
   the file.

   New chapters go AFTER the level's last
   chapter, so the flat item_index of every word
   already on the site (progress_items, see
   data/content-helpers.js) stays the same.

   Source file (CommonJS):
     module.exports = { level: "n1", chapters: [
       { id: "courts-crime-investigation",
         title: "Courts, Crime & Investigation",
         items: [
           [word, reading, en, bn,
            exampleJp, exampleReading, exampleEn, exampleBn],
           ...
         ] } ] };
   `reading` / `exampleReading` are hiragana
   furigana (katakana kept as katakana, e.g.
   でんしレンジ); give "" when the word / sentence
   is all kana — the site leaves `reading` out
   there (see the file header).

   Refuses (writes nothing) if any word is
   already on the site at any level, appears
   twice in the source, a chapter id already
   exists, a reading contains kanji, a kanji
   word/sentence has no reading, or a field is
   empty.

   Usage:
     node scripts/add-vocab-chapters.js <source.js> [--dry]
   then: npm run generate:site-stats
========================================== */

const fs = require("fs");
const path = require("path");

const FILE = path.join(__dirname, "..", "data", "vocabulary", "vocabulary-data.js");
const [srcPath, flag] = process.argv.slice(2);
if (!srcPath) {
    console.error("Usage: node scripts/add-vocab-chapters.js <source.js> [--dry]");
    process.exit(1);
}
const src = require(path.resolve(srcPath));
const data = require(FILE);
const level = src.level;
if (!data[level]) {
    console.error(`Unknown level "${level}"`);
    process.exit(1);
}

const HAS_KANJI = /[㐀-鿿々〆〇]/;
const errors = [];

const onSite = new Map();
const ids = new Set();
Object.keys(data).forEach((lv) => data[lv].chapters.forEach((ch) => {
    ids.add(`${lv}:${ch.id}`);
    ch.items.forEach((it) => onSite.set(it.word, `${lv}/${ch.id}`));
}));

const seen = new Set();
src.chapters.forEach((ch) => {
    if (!/^[a-z0-9-]+$/.test(ch.id)) errors.push(`chapter id "${ch.id}" must be lowercase-with-dashes`);
    if (ids.has(`${level}:${ch.id}`)) errors.push(`chapter id "${ch.id}" already exists in ${level}`);
    if (!ch.title) errors.push(`chapter ${ch.id} has no title`);
    ch.items.forEach((row, i) => {
        const where = `${ch.id} #${i + 1} ${row[0]}`;
        if (row.length !== 8) { errors.push(`${where}: needs 8 fields, has ${row.length}`); return; }
        const [word, reading, en, bn, jp, jpReading, exEn, exBn] = row.map((x) => String(x).trim());
        if (onSite.has(word)) errors.push(`${where}: already on the site (${onSite.get(word)})`);
        if (seen.has(word)) errors.push(`${where}: listed twice in this source`);
        seen.add(word);
        [["en", en], ["bn", bn], ["example", jp], ["example en", exEn], ["example bn", exBn]].forEach(([k, v]) => { if (!v) errors.push(`${where}: empty ${k}`); });
        if (HAS_KANJI.test(word) && !reading) errors.push(`${where}: kanji word needs a reading`);
        if (!HAS_KANJI.test(word) && reading) errors.push(`${where}: all-kana word must not have a reading`);
        if (HAS_KANJI.test(reading)) errors.push(`${where}: reading contains kanji`);
        if (HAS_KANJI.test(jp) && !jpReading) errors.push(`${where}: example needs a reading`);
        if (!HAS_KANJI.test(jp) && jpReading) errors.push(`${where}: all-kana example must not have a reading`);
        if (HAS_KANJI.test(jpReading)) errors.push(`${where}: example reading contains kanji`);
        if (/[ऀ-ॣ०-ॿ]/.test(bn + exBn)) errors.push(`${where}: Devanagari in the Bengali text`);
    });
});

if (errors.length) {
    errors.forEach((e) => console.log(`ERROR ${e}`));
    console.log(`\n${errors.length} error(s) — nothing written.`);
    process.exit(1);
}

const q = (s) => JSON.stringify(String(s).trim());
const item = ([word, reading, en, bn, jp, jpReading, exEn, exBn]) =>
    `{ word: ${q(word)}${reading ? `, reading: ${q(reading)}` : ""}, meanings: { en: ${q(en)}, bn: ${q(bn)} }, ` +
    `example: { jp: ${q(jp)}${jpReading ? `, reading: ${q(jpReading)}` : ""}, meanings: { en: ${q(exEn)}, bn: ${q(exBn)} } } }`;
const chapterText = (ch) => [
    "            {",
    `                id: ${q(ch.id)},`,
    `                title: ${q(ch.title)},`,
    "                items: [",
    ch.items.map((row) => `                    ${item(row)}`).join(",\n"),
    "                ]",
    "            }"
].join("\n");

const raw = fs.readFileSync(FILE, "utf8");
const eol = raw.includes("\r\n") ? "\r\n" : "\n";
const lines = raw.split(/\r?\n/);
const start = lines.findIndex((l) => l === `    ${level}: {`);
if (start < 0) { console.error(`Can't find "    ${level}: {"`); process.exit(1); }
// The level's chapters array closes with "        ]" right after its last chapter.
let end = start + 1;
while (end < lines.length && lines[end] !== "        ]") end++;
const last = end - 1;
if (lines[last] !== "            }") { console.error(`Unexpected layout before line ${end + 1}`); process.exit(1); }

const added = src.chapters.map(chapterText).join(",\n").split("\n");
lines[last] = "            },";
lines.splice(end, 0, ...added);

const words = src.chapters.reduce((a, c) => a + c.items.length, 0);
if (flag === "--dry") {
    console.log(`OK (dry run): ${src.chapters.length} chapter(s), ${words} word(s) would be added to ${level}.`);
    process.exit(0);
}
fs.writeFileSync(FILE, lines.join(eol));
delete require.cache[require.resolve(FILE)];
const after = require(FILE);
const total = after[level].chapters.reduce((a, c) => a + c.items.length, 0);
console.log(`Added ${src.chapters.length} chapter(s), ${words} word(s) to ${level}: now ${after[level].chapters.length} chapters, ${total} words.`);
