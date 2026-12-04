/* ==========================================
   Builds a JLPT mock test set file
   (data/quiz/mock-tests/<id>.js) from a compact
   question source, and adds it to index.js.

   Everything that's the same in every set of a
   level — header comment, sections, 問題 order,
   types, groups, refs and the 4-language
   instructions — is taken from that level's
   set 1, so a new set only has to supply its
   questions. The output is written in the same
   layout as the hand-written sets.

   Source file (CommonJS) exports one entry per
   問題, in test order across all sections:
     { ins: [ja, en, bn, ne]?,         // instruction, if not set 1's
       passages: [{ title, text }]?,   // passage 問題 only
       qs: [ {
         q,             // question text (passage/listening: may be "")
         o: [...],      // options
         a,             // index of the right option
         e: [en, bn, ja, ne],          // explanation
         w: [[word, reading, en, bn]]?, // glossary
         p,             // passage index (passage 問題)
         s: [[spk, text], ...],        // listening script
         r,             // narrator repeats the question
         sc,            // utterance scene line
         sp             // speaker of spoken options (M/F/S/N)
       } ] }
   Listening `audio` ids are filled in
   (<id>/<問題 no>-<n>).

   Usage:
     node scripts/build-mock-test.js n5-6 path/to/n5-6.src.js
   then: node scripts/check-mock-tests.js n5-6
========================================== */

const fs = require("fs");
const path = require("path");

const DIR = path.join(__dirname, "..", "data", "quiz", "mock-tests");
const INDEX_FILE = path.join(DIR, "index.js");

const [id, srcPath] = process.argv.slice(2);
if (!/^n[1-5]-\d+$/.test(id || "") || !srcPath) {
    console.error("Usage: node scripts/build-mock-test.js <n5-6> <source.js>");
    process.exit(1);
}
const level = id.split("-")[0];
const set = Number(id.split("-")[1]);
const tmplPath = path.join(DIR, `${level}-1.js`);
const tmpl = require(tmplPath);
const src = require(path.resolve(srcPath));

const BN = "০১২৩৪৫৬৭৮৯";
const NE = "०१२३४५६७८९";
const digits = (n, d) => String(n).replace(/\d/g, (c) => d[Number(c)]);
const LV = level.toUpperCase();

/* ---------- assemble ---------- */

const flat = tmpl.sections.flatMap((s) => s.mondai);
if (src.length !== flat.length) {
    console.error(`${id}: source has ${src.length} 問題, ${level} has ${flat.length}`);
    process.exit(1);
}

let si = 0;
const sections = tmpl.sections.map((sec) => ({
    id: sec.id,
    mondai: sec.mondai.map((md) => {
        const s = src[si++];
        const want = md.questions.length;
        if (s.qs.length !== want) {
            console.error(`${id} ${sec.id} 問題${md.no} (${md.type}): ${s.qs.length} questions, needs ${want}`);
            process.exit(1);
        }
        if (md.passages && (!s.passages || s.passages.length !== md.passages.length)) {
            console.error(`${id} ${sec.id} 問題${md.no} (${md.type}): needs ${md.passages.length} passage(s)`);
            process.exit(1);
        }
        const out = { no: md.no, type: md.type, group: md.group };
        if (md.ref) out.ref = md.ref;
        // Set-specific instruction (e.g. info-retrieval names its notice).
        out.instruction = s.ins ? { ja: s.ins[0], en: s.ins[1], bn: s.ins[2], ne: s.ins[3] } : md.instruction;
        if (md.passages) out.passages = s.passages.map((p) => ({ title: p.title, text: p.text }));
        const listening = sec.id === "choukai";
        out.questions = s.qs.map((x, qi) => {
            const q = {};
            if (md.passages) q.p = x.p || 0;
            if (listening) q.audio = `${id}/${md.no}-${qi + 1}`;
            if (x.sc) q.scene = x.sc;
            if (!listening) q.q = x.q || "";
            if (listening) q.script = x.s;
            if (x.r) q.repeat = x.r;
            if (x.sp) q.spoken = x.sp;
            q.options = x.o;
            q.answer = x.a;
            q.exp = { en: x.e[0], bn: x.e[1], ja: x.e[2], ne: x.e[3] };
            if (x.w && x.w.length) q.words = x.w;
            return q;
        });
        return out;
    })
}));

const test = {
    id, level, set,
    title: {
        en: `JLPT ${LV} Mock Test ${set}`,
        bn: `JLPT ${LV} মক টেস্ট ${digits(set, BN)}`,
        ja: `JLPT ${LV} 模擬試験 第${set}回`,
        ne: `JLPT ${LV} नमुना परीक्षा ${digits(set, NE)}`
    },
    sections
};

/* ---------- serialize in the hand-written layout ---------- */

const INLINE = new Set(["options", "script", "words"]);
const str = (v) => JSON.stringify(v);

function ser(v, ind, key) {
    const pad = " ".repeat(ind);
    const pad2 = " ".repeat(ind + 4);
    if (Array.isArray(v)) {
        if (INLINE.has(key) || v.every((x) => typeof x !== "object")) return `[${v.map((x) => (Array.isArray(x) ? `[${x.map(str).join(", ")}]` : str(x))).join(", ")}]`;
        return `[\n${v.map((x) => pad2 + ser(x, ind + 4)).join(",\n")}\n${pad}]`;
    }
    if (v && typeof v === "object") {
        const ks = Object.keys(v);
        return `{\n${ks.map((k) => `${pad2}${k}: ${ser(v[k], ind + 4, k)}`).join(",\n")}\n${pad}}`;
    }
    return str(v);
}

// LF only, like the committed files (a Windows checkout may hand us CRLF).
const tmplText = fs.readFileSync(tmplPath, "utf8").replace(/\r\n/g, "\n");
const header = tmplText.slice(0, tmplText.indexOf("(function (test)"))
    .replace(/MOCK TEST \d+/, `MOCK TEST ${set}`);
const wrapper = "(function (test) {\n    if (typeof module !== \"undefined\" && module.exports) module.exports = test;\n    else (window.MOCK_TESTS = window.MOCK_TESTS || {})[test.id] = test;\n})(";
const body = ser(test, 0);
fs.writeFileSync(path.join(DIR, `${id}.js`), `${header}${wrapper}${body});\n`);

/* ---------- index.js ---------- */

const count = sections.reduce((a, s) => a + s.mondai.reduce((b, m) => b + m.questions.length, 0), 0);
let idx = fs.readFileSync(INDEX_FILE, "utf8");
const line = `    { id: "${id}", level: "${level}", set: ${set}, questions: ${count} }`;
const existing = new RegExp(`^    \\{ id: "${id}",.*$`, "m");
if (existing.test(idx)) {
    idx = idx.replace(existing, (m) => (m.endsWith(",") ? `${line},` : line));
} else {
    // After the last set of this level (or before the first of the next).
    const lines = idx.split(/\r?\n/);
    const levelLines = lines.map((l, i) => (l.includes(`level: "${level}"`) ? i : -1)).filter((i) => i >= 0);
    const at = levelLines[levelLines.length - 1];
    if (!lines[at].trim().endsWith(",")) lines[at] += ",";
    lines.splice(at + 1, 0, line + (lines[at + 1].trim().startsWith("{") ? "," : ""));
    idx = lines.join(idx.includes("\r\n") ? "\r\n" : "\n");
}
fs.writeFileSync(INDEX_FILE, idx);
console.log(`Wrote data/quiz/mock-tests/${id}.js (${count} questions) and its index.js line.`);
