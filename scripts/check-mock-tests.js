/* ==========================================
   Checks every JLPT mock test set before it
   ships:
   - index.js lists it with the right number of
     questions, and its id/level/set match
   - its 問題 layout (order, types, question and
     passage counts) is the same as set 1 of its
     level — i.e. the official format
   - every question: 3–4 distinct options, an
     answer in range, an explanation in all four
     languages (en/bn/ja/ne), passage/audio refs
     that resolve, ★ / ___ / {q} markup that
     adds up, listening speakers N/M/F/S
   - nothing is reused between sets of the same
     level: question sentences, passages and
     listening scripts must all be new (and an
     essay title used in another level is flagged)

   Usage:
     node scripts/check-mock-tests.js          (every set)
     node scripts/check-mock-tests.js n5-6     (one set; still
                                                compared with all
                                                the others)
   Exit code 1 if anything is wrong.
========================================== */

const path = require("path");

const ROOT = path.join(__dirname, "..");
const DIR = path.join(ROOT, "data", "quiz", "mock-tests");
const index = require(path.join(DIR, "index.js"));
const LANGS = ["en", "bn", "ja", "ne"];
const SPEAKERS = new Set(["N", "M", "F", "S"]);
const LISTENING = new Set(["task", "point", "summary", "utterance", "response", "integrated"]);

const only = process.argv.slice(2).filter((a) => !a.startsWith("--"));
const errors = [];
const warnings = [];
const err = (id, where, msg) => errors.push(`${id} ${where}: ${msg}`);
const warn = (id, where, msg) => warnings.push(`${id} ${where}: ${msg}`);

const tests = {};
index.forEach((m) => {
    try {
        tests[m.id] = require(path.join(DIR, `${m.id}.js`));
    } catch (e) {
        err(m.id, "file", `cannot load: ${e.message}`);
    }
});

const layout = (t) => t.sections.map((s) => `${s.id}[${s.mondai.map((md) =>
    `${md.no}:${md.type}=${md.questions.length}${md.passages ? `/p${md.passages.length}` : ""}`).join(" ")}]`).join(" ");

const norm = (s) => String(s || "")
    .replace(/<\/?u>/g, "")
    .replace(/\{q\}/g, "")
    .replace(/[\s　、。，．,.!?！？「」『』（）()・…〜~ー―-]/g, "")
    .toLowerCase();

// Duplicate tracking within each level: key -> first place seen.
const seen = {};
// Passage titles across all levels: title -> first set using it.
const titles = {};
function track(level, kind, text, id, where) {
    const key = norm(text);
    // Very short strings (e.g. "これは何ですか") naturally recur; only
    // flag reuse of real content.
    if (key.length < (kind === "question" ? 12 : 20)) return;
    const bucket = (seen[level] = seen[level] || {});
    const k = `${kind}:${key}`;
    if (bucket[k] && bucket[k].id !== id) {
        if (!only.length || only.includes(id) || only.includes(bucket[k].id)) {
            err(id, where, `same ${kind} as ${bucket[k].id} ${bucket[k].where}`);
        }
    } else if (!bucket[k]) {
        bucket[k] = { id, where };
    }
}

function checkQuestion(t, md, q, qi) {
    const id = t.id;
    const where = `問題${md.no}(${md.type}) #${qi + 1}`;
    const isListening = LISTENING.has(md.type);

    if (!Array.isArray(q.options) || q.options.length < 3 || q.options.length > 4) {
        err(id, where, `needs 3–4 options, has ${q.options ? q.options.length : 0}`);
    } else {
        if (new Set(q.options.map((o) => String(o).trim())).size !== q.options.length) err(id, where, "duplicate options");
        if (q.options.some((o) => !String(o).trim())) err(id, where, "empty option");
        if (!Number.isInteger(q.answer) || q.answer < 0 || q.answer >= q.options.length) err(id, where, `answer ${q.answer} out of range`);
    }

    if (!q.exp) err(id, where, "no explanation");
    else LANGS.forEach((l) => { if (!String(q.exp[l] || "").trim()) err(id, where, `explanation missing "${l}"`); });

    if (q.words) {
        if (!Array.isArray(q.words)) err(id, where, "words must be a list");
        else q.words.forEach((w, wi) => { if (!Array.isArray(w) || w.length !== 4 || [0, 2, 3].some((x) => !String(w[x]).trim())) err(id, where, `words[${wi}] must be [word, reading (may be empty), en, bn]`); });
    }

    if (md.passages) {
        if (!Number.isInteger(q.p) || !md.passages[q.p]) err(id, where, `passage ref p=${q.p} doesn't exist`);
    }

    if (md.type === "sentence-order") {
        const slots = (q.q.match(/___/g) || []).length;
        const stars = (q.q.match(/★/g) || []).length;
        if (slots + stars !== 4 || stars !== 1) err(id, where, `needs 3 ___ and 1 ★, has ${slots} and ${stars}`);
        if (q.options && q.options.length !== 4) err(id, where, "needs 4 pieces");
    }

    if (["kanji-reading", "orthography"].includes(md.type) && !/<u>.+?<\/u>/.test(q.q)) err(id, where, "no <u>…</u> target");

    if (isListening) {
        const expect = `${id}/${md.no}-${qi + 1}`;
        if (q.audio !== expect) err(id, where, `audio should be "${expect}", is "${q.audio}"`);
        if (!Array.isArray(q.script) || !q.script.length) err(id, where, "no listening script");
        else q.script.forEach((line, li) => {
            if (!Array.isArray(line) || line.length !== 2 || !SPEAKERS.has(line[0]) || !String(line[1]).trim()) err(id, where, `script line ${li + 1} must be [N|M|F|S, text]`);
        });
        if (q.spoken && !SPEAKERS.has(q.spoken)) err(id, where, `spoken must be N/M/F/S, is ${q.spoken}`);
        if (Array.isArray(q.script)) track(t.level, "listening script", q.script.map((l) => l[1]).join(""), id, where);
    } else if (q.q && !md.passages) {
        // Passage questions reuse standard stems (筆者の考えに合うのはどれか);
        // their passages are what's checked for reuse.
        // sentence-order frames (この料理は ___ ___ ★ ___) recur; the pieces make it unique.
        track(t.level, "question", md.type === "sentence-order" ? q.q + (q.options || []).slice().sort().join("") : q.q, id, where);
    }
}

function checkTest(m) {
    const t = tests[m.id];
    if (!t) return;
    const id = m.id;
    if (t.id !== id || t.level !== m.level || t.set !== m.set) err(id, "header", `id/level/set (${t.id}/${t.level}/${t.set}) don't match index.js`);
    ["en", "bn", "ja", "ne"].forEach((l) => { if (!t.title || !t.title[l]) err(id, "title", `missing "${l}"`); });

    const ref = tests[`${m.level}-1`];
    if (ref && ref !== t && layout(ref) !== layout(t)) err(id, "layout", `differs from ${m.level}-1\n    ${m.level}-1: ${layout(ref)}\n    ${id}: ${layout(t)}`);

    let count = 0;
    t.sections.forEach((sec) => sec.mondai.forEach((md) => {
        LANGS.forEach((l) => { if (!md.instruction || !md.instruction[l]) err(id, `問題${md.no}`, `instruction missing "${l}"`); });
        (md.passages || []).forEach((p, pi) => {
            if (!String(p.text || "").trim()) err(id, `問題${md.no} passage ${pi + 1}`, "empty");
            track(t.level, "passage", p.text, id, `問題${md.no} passage ${pi + 1}`);
            // Same essay title in another level reads as the same essay.
            // (Titles end at the first space: the author's name follows.)
            const title = String(p.title || "").replace(/[\s　].*$/, "");
            if (title.length > 4 && !/^[（(]/.test(title)) {
                const prev = titles[title];
                if (prev && prev.level !== t.level && (!only.length || only.includes(id))) warn(id, `問題${md.no}`, `passage title "${title}" is also used in ${prev.id}`);
                else if (!prev) titles[title] = { id, level: t.level };
            }
            if (md.type === "text-grammar") {
                const blanks = (p.text.match(/\{q\}/g) || []).length;
                const qs = md.questions.filter((q) => q.p === pi).length;
                if (blanks !== qs) err(id, `問題${md.no} passage ${pi + 1}`, `${blanks} {q} blanks but ${qs} questions`);
            }
        });
        if (md.passages) md.passages.forEach((p, pi) => {
            if (!md.questions.some((q) => q.p === pi)) err(id, `問題${md.no} passage ${pi + 1}`, "no question uses it");
        });
        md.questions.forEach((q, qi) => {
            checkQuestion(t, md, q, qi);
            count++;
        });
    }));
    if (count !== m.questions) err(id, "index.js", `says ${m.questions} questions, file has ${count}`);

    // No check on which option number is right: js/pages/mock-test.js shows
    // every non-spoken question's options in a seeded shuffled order.
}

// Track every set (so new sets are compared with all old ones), but only
// report on the sets asked for.
index.forEach((m) => {
    const before = errors.length;
    const wBefore = warnings.length;
    checkTest(m);
    if (only.length && !only.includes(m.id)) {
        errors.splice(before);
        warnings.splice(wBefore);
    }
});
// Cross-set duplicate errors are added while tracking, filtered above by
// `only`; keep them in place.

const checked = only.length ? only : index.map((m) => m.id);
warnings.forEach((w) => console.log(`warn  ${w}`));
errors.forEach((e) => console.log(`ERROR ${e}`));
console.log(`\n${checked.length} set(s) checked: ${errors.length} error(s), ${warnings.length} warning(s).`);
process.exit(errors.length ? 1 : 0);
