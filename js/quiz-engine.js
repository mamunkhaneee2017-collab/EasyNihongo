/* ==========================================
   QUIZ ENGINE (shared)
   One engine behind every practice quiz on the
   site — the quiz under each vocabulary /
   grammar / kanji chapter and topic, the
   "Practice Quiz" builder on the Test page and
   the "My Mistakes" review. JLPT mock tests use
   the same storage + explanation helpers but
   their own exam-style runner (js/pages/
   mock-test.js).

   Questions are GENERATED from the existing
   lesson data (word, reading, meanings, example
   sentences) — nothing is hand-authored here —
   so every chapter of every level gets a quiz
   automatically, and every new chapter added to
   data/*.js gets one for free.

   Every question carries its own stem/option/
   explanation renderers that take a language
   code, so the review screen can switch the
   explanation between EN / বাংলা / 日本語 /
   नेपाली without regenerating anything. Word
   meanings come from the data (en + bn); the
   explanation sentences around them come from
   locales/*.js ("qz.*" keys).

   Storage (localStorage, so results survive the
   free host wiping its database — see
   backend/db): history, mistakes, the "seen"
   rotation that makes every attempt pick new
   words, and the last timer choice. Results
   are ALSO posted to /api/quiz/attempts for XP/
   streak when the student is logged in.
========================================== */

window.EasyNihongoQuiz = (function () {

    const LANGS = ["en", "bn", "ja", "ne"];
    const LANG_LABELS = { en: "EN", bn: "বাংলা", ja: "日本語", ne: "नेपाली" };
    const LEVELS = ["n5", "n4", "n3", "n2", "n1"];
    const PASS_PERCENT = 80;
    const PER_QUESTION_SECONDS = 30;

    /* ==========================================
       STRINGS / LANGUAGE
    ========================================== */

    function uiLang() {
        const l = localStorage.getItem("lang");
        return LANGS.includes(l) ? l : "en";
    }

    function dict(lang) {
        return window[lang.toUpperCase() + "_STRINGS"] || {};
    }

    // Bangla/Nepali digits for numbers filled into text (js/i18n.js localDigits).
    function num(v, lang) {
        return window.localDigits ? window.localDigits(v, lang || uiLang()) : v;
    }

    function t(key, vars, lang) {
        lang = lang || uiLang();
        let s = dict(lang)[key];
        if (s === undefined) s = dict("en")[key];
        if (s === undefined) s = key;
        if (vars) s = s.replace(/\{(\w+)\}/g, (m, k) => (vars[k] !== undefined ? num(vars[k], lang) : m));
        return s;
    }

    function esc(s) {
        return String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
    }

    // Data meanings exist in en + bn. Japanese/Nepali UI falls back to
    // English meanings (the explanation sentence around them is still
    // in the chosen language).
    function meaning(m, lang) {
        if (!m) return "";
        if (typeof m === "string") return m;
        if (m[lang]) return m[lang];
        return m.en || m.bn || "";
    }

    function shuffle(arr) {
        const a = arr.slice();
        for (let i = a.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [a[i], a[j]] = [a[j], a[i]];
        }
        return a;
    }

    function fmtTime(sec) {
        sec = Math.max(0, Math.ceil(sec));
        const m = Math.floor(sec / 60);
        const s = sec % 60;
        return `${m}:${String(s).padStart(2, "0")}`;
    }

    /* ==========================================
       STORAGE
    ========================================== */

    const KEYS = {
        history: "enQuizHistory",
        mistakes: "enQuizMistakes",
        seen: "enQuizSeen:",
        prefs: "enQuizPrefs"
    };

    const store = {
        get(k, d) {
            try {
                const v = JSON.parse(localStorage.getItem(k));
                return v == null ? d : v;
            } catch (e) { return d; }
        },
        set(k, v) {
            try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* storage full / private mode */ }
        }
    };

    function getHistory() { return store.get(KEYS.history, []); }

    function addHistory(entry) {
        const h = getHistory();
        h.unshift(entry);
        store.set(KEYS.history, h.slice(0, 300));
    }

    function bestFor(key) {
        return getHistory().filter((h) => h.key === key).reduce((b, h) => Math.max(b, h.percent), -1);
    }

    function attemptsFor(key) {
        return getHistory().filter((h) => h.key === key).length;
    }

    function getMistakes() { return store.get(KEYS.mistakes, {}); }

    function updateMistakes(questions, answers) {
        const m = getMistakes();
        questions.forEach((q, i) => {
            if (!q.ref) return;
            if (answers[i] === q.answer) {
                delete m[q.ref];
            } else {
                const prev = m[q.ref] || { count: 0 };
                m[q.ref] = { count: prev.count + 1, at: Date.now() };
            }
        });
        store.set(KEYS.mistakes, m);
    }

    function getPrefs() { return store.get(KEYS.prefs, { timer: "none" }); }
    function setPrefs(p) { store.set(KEYS.prefs, Object.assign(getPrefs(), p)); }

    function postAttempt(key, correct, total) {
        return fetch("/api/quiz/attempts", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            credentials: "same-origin",
            body: JSON.stringify({ level: key, correct, total })
        }).then((res) => {
            if (!res.ok) throw new Error("not saved");
            return true;
        });
    }

    /* ==========================================
       DATA ACCESS
       vocabularyData / grammarData / kanjiData /
       vocabularyTopicsData are top-level `const`s
       of classic scripts — reachable by name from
       here, but NOT as window properties.
    ========================================== */

    function rawData(type) {
        if (type === "vocabulary") return typeof vocabularyData !== "undefined" ? vocabularyData : null;
        if (type === "grammar") return typeof grammarData !== "undefined" ? grammarData : null;
        if (type === "kanji") return typeof kanjiData !== "undefined" ? kanjiData : null;
        return null;
    }

    function topicsData() {
        return typeof vocabularyTopicsData !== "undefined" ? vocabularyTopicsData : [];
    }

    const flatCache = {};
    function levelFlat(type, level) {
        const k = type + ":" + level;
        if (!flatCache[k]) {
            const raw = rawData(type);
            flatCache[k] = raw && raw[level] && typeof flattenLevel === "function"
                ? flattenLevel(raw[level])
                : { chapters: [], items: [] };
        }
        return flatCache[k];
    }

    function levelRaw(type, level) {
        const raw = rawData(type);
        return (raw && raw[level]) || null;
    }

    // Entries: { type, item, ref, tiers } — `ref` is a stable id used by
    // the rotation and the mistakes list; `tiers` are distractor pools
    // in preference order (same chapter first, then the whole level).
    function chapterEntries(type, level, chapterNum) {
        const flat = levelFlat(type, level);
        const ch = flat.chapters[chapterNum - 1];
        if (!ch) return [];
        return entriesFor(type, level, flat, [chapterNum - 1]);
    }

    function entriesFor(type, level, flat, chapterIdxs) {
        const levelTier = flat.items.map((item, i) => ({ type, item, ref: `${type}|${level}|${i}` }));
        const out = [];
        chapterIdxs.forEach((ci) => {
            const ch = flat.chapters[ci];
            if (!ch || ch.itemCount === 0) return;
            const chTier = levelTier.slice(ch.startIndex, ch.endIndex + 1);
            chTier.forEach((e) => out.push(Object.assign({}, e, { tiers: [chTier, levelTier], chapter: ci + 1, level })));
        });
        return out;
    }

    function levelEntries(type, level, chapterNums) {
        const flat = levelFlat(type, level);
        const idxs = chapterNums && chapterNums.length
            ? chapterNums.map((n) => n - 1)
            : flat.chapters.map((c, i) => i);
        return entriesFor(type, level, flat, idxs);
    }

    function topicEntries(topicId) {
        const topics = topicsData();
        const topic = topics.find((tp) => tp.id === topicId);
        if (!topic) return [];
        const tier = topic.items.map((item, i) => ({ type: "vocabulary", item, ref: `topic|${topic.id}|${i}` }));
        // Second tier: every other topic's words, for topics too small
        // to fill four distinct options on their own.
        const all = [];
        topics.forEach((tp) => tp.items.forEach((item, i) => all.push({ type: "vocabulary", item, ref: `topic|${tp.id}|${i}` })));
        return tier.map((e) => Object.assign({}, e, { tiers: [tier, all], topic: topic.id }));
    }

    /* ---------- onomatopoeia (pages/onomatopoeia.html) ---------- */

    // Onomatopoeia words ({n, w, m, ex, ex2}) as vocabulary-shaped items, so
    // the vocabulary question builders work on them unchanged. Words are
    // kana, so the questions are meaning / word / fill-in-the-blank.
    // A word has up to two examples (ex, ex2): use one at random, preferring
    // one that contains the word itself so the fill-in-the-blank mode works.
    function onoExample(o) {
        const exs = [o.ex, o.ex2].filter((e) => e && e.jp);
        if (!exs.length) return null;
        const fit = exs.filter((e) => e.jp.includes(o.w));
        const pool = fit.length ? fit : exs;
        const e = pool[Math.floor(Math.random() * pool.length)];
        return { jp: e.jp, reading: e.r || "", meanings: { en: e.en, bn: e.bn, ne: e.ne } };
    }
    const onoItemCache = new Map();
    function onoItem(o) {
        if (!onoItemCache.has(o.n)) {
            onoItemCache.set(o.n, {
                word: o.w,
                meanings: o.m,
                example: onoExample(o)
            });
        }
        return onoItemCache.get(o.n);
    }
    function onoAll() {
        return (window.onomatopoeiaCore || []).concat(window.onomatopoeiaMore || []);
    }
    function onoEntries(words) {
        const pool = onoAll().map((o) => ({ type: "vocabulary", item: onoItem(o), ref: `ono|w|${o.n}` }));
        const own = words.map((o) => ({ type: "vocabulary", item: onoItem(o), ref: `ono|w|${o.n}` }));
        return own.map((e) => Object.assign({}, e, { tiers: [own, pool] }));
    }

    function resolveRef(ref) {
        const [kind, scope, idxStr] = String(ref).split("|");
        const idx = parseInt(idxStr, 10);
        if (kind === "ono") {
            const o = onoAll().find((x) => x.n === idx);
            return o ? onoEntries([o])[0] : null;
        }
        if (kind === "topic") {
            const all = topicEntries(scope);
            return all[idx] || null;
        }
        if (!rawData(kind)) return null;
        const flat = levelFlat(kind, scope);
        if (!flat.items[idx]) return null;
        const ci = flat.chapters.findIndex((c) => idx >= c.startIndex && idx <= c.endIndex);
        const entries = entriesFor(kind, scope, flat, [ci]);
        return entries.find((e) => e.ref === ref) || null;
    }

    function mistakeEntries() {
        return Object.keys(getMistakes()).map(resolveRef).filter(Boolean);
    }

    /* ==========================================
       QUESTION GENERATION
    ========================================== */

    const KANJI_RE = /[㐀-䶿一-鿿々]/;

    function wordClass(item) {
        const en = ((item.meanings && item.meanings.en) || "").toLowerCase().trim();
        if (/^to /.test(en)) return "verb";
        const w = item.word || "";
        const r = item.reading || w;
        if (/い$/.test(w) && /い$/.test(r) && !/[ァ-ヶー]/.test(w)) return "iadj";
        return "noun";
    }

    function normMeaning(m) {
        return String(m || "").toLowerCase()
            .replace(/\(.*?\)|（.*?）/g, "")
            .split(/[\/;,]| or /)[0]
            .replace(/^(to|a|an|the)\s+/, "")
            .replace(/[.!?"“”]/g, "")
            .trim();
    }

    // Two items whose (first) English meanings overlap can't both sit in
    // one question's options — that would make two answers "right".
    function meaningsClash(a, b) {
        const x = normMeaning(a.meanings && a.meanings.en);
        const y = normMeaning(b.meanings && b.meanings.en);
        if (!x || !y) return false;
        if (x === y) return true;
        const short = x.length < y.length ? x : y;
        const long = x.length < y.length ? y : x;
        return short.length >= 3 && new RegExp(`(^|\\W)${short.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}(\\W|$)`).test(long);
    }

    function pickDistractors(correctItem, tiers, opts, n) {
        const used = new Set([opts.key(correctItem)]);
        const out = [];
        const pass = (preferOnly) => {
            for (const tier of tiers) {
                for (const e of shuffle(tier)) {
                    if (out.length >= n) return;
                    if (e.item === correctItem) continue;
                    const k = opts.key(e.item);
                    if (!k || used.has(k)) continue;
                    if (opts.clash && (opts.clash(correctItem, e.item) || out.some((o) => opts.clash(o.item, e.item)))) continue;
                    if (preferOnly && opts.prefer && !opts.prefer(e.item)) continue;
                    used.add(k);
                    out.push(e);
                }
            }
        };
        pass(true);
        if (out.length < n) pass(false);
        return out.length >= n ? out : null;
    }

    function assemble(correctEntry, distractors) {
        const choices = shuffle([correctEntry].concat(distractors));
        return { choices, answer: choices.indexOf(correctEntry) };
    }

    /* ---------- shared explanation pieces ---------- */

    function glossItem(item, type, lang) {
        if (type === "kanji") {
            return `<li><span class="qz-gloss-jp" lang="ja">${esc(item.char)}</span> <span class="qz-gloss-r">${esc([item.on, item.kun].filter(Boolean).join(" / "))}</span> — ${esc(meaning(item.meanings, lang))}</li>`;
        }
        if (type === "grammar") {
            return `<li><span class="qz-gloss-jp" lang="ja">${esc(item.pattern)}</span> — ${esc(meaning(item.meanings, lang))}</li>`;
        }
        const word = item.word;
        return `<li><span class="qz-gloss-jp" lang="ja">${esc(word)}</span>${item.reading ? ` <span class="qz-gloss-r">（${esc(item.reading)}）</span>` : ""} — ${esc(meaning(item.meanings, lang))}</li>`;
    }

    function othersBlock(q, lang, glossFn) {
        const others = q.choices.filter((c, i) => i !== q.answer);
        if (!others.length) return "";
        return `<p class="qz-exp-sub">${esc(t("qz.exp.others", null, lang))}</p>
            <ul class="qz-gloss">${others.map((c) => glossFn(c, lang)).join("")}</ul>`;
    }

    function exampleBlock(jp, reading, translation) {
        if (!jp) return "";
        return `<div class="qz-exp-example">
            <p class="qz-exp-jp" lang="ja">${esc(jp)}</p>
            ${reading ? `<p class="qz-exp-reading" lang="ja">${esc(reading)}</p>` : ""}
            ${translation ? `<p class="qz-exp-tr">${esc(translation)}</p>` : ""}
        </div>`;
    }

    function blankSentence(jp, target) {
        const i = jp.indexOf(target);
        return `${esc(jp.slice(0, i))}<span class="qz-blank">（　　）</span>${esc(jp.slice(i + target.length))}`;
    }

    function wordWithReading(item) {
        return `<span lang="ja">${esc(item.word)}</span>${item.reading ? `<small class="qz-opt-reading" lang="ja">${esc(item.reading)}</small>` : ""}`;
    }

    /* ---------- typing answers: romaji → hiragana ----------
       Most students have no Japanese keyboard on their phone, so a typed
       answer may be kana or romaji ("taberu", "gakkou", "ko-hi-"). Both
       sides are turned into hiragana, and a long-vowel mark ー into the
       vowel it stretches, before comparing. */

    const ROMAJI = (() => {
        const m = {};
        const rows = { "": "あいうえお", k: "かきくけこ", g: "がぎぐげご", s: "さしすせそ", z: "ざじずぜぞ", t: "たちつてと", d: "だぢづでど", n: "なにぬねの", h: "はひふへほ", b: "ばびぶべぼ", p: "ぱぴぷぺぽ", m: "まみむめも", r: "らりるれろ" };
        Object.keys(rows).forEach((c) => "aiueo".split("").forEach((v, i) => { m[c + v] = rows[c][i]; }));
        Object.assign(m, { ya: "や", yu: "ゆ", yo: "よ", wa: "わ", wo: "を", shi: "し", chi: "ち", tsu: "つ", fu: "ふ", ji: "じ", si: "し", ti: "ち", tu: "つ", hu: "ふ", zi: "じ", dzu: "づ", la: "ぁ", li: "ぃ", lu: "ぅ", le: "ぇ", lo: "ぉ", xa: "ぁ", xi: "ぃ", xu: "ぅ", xe: "ぇ", xo: "ぉ", xtsu: "っ", ltsu: "っ", fa: "ふぁ", fi: "ふぃ", fe: "ふぇ", fo: "ふぉ", je: "じぇ", che: "ちぇ", she: "しぇ", wi: "うぃ", we: "うぇ", va: "ゔぁ", vi: "ゔぃ", vu: "ゔ", ve: "ゔぇ", vo: "ゔぉ" });
        const yoon = { ky: "き", gy: "ぎ", sh: "し", sy: "し", j: "じ", jy: "じ", zy: "じ", ch: "ち", ty: "ち", cy: "ち", dy: "ぢ", ny: "に", hy: "ひ", by: "び", py: "ぴ", my: "み", ry: "り" };
        Object.keys(yoon).forEach((c) => { m[c + "a"] = yoon[c] + "ゃ"; m[c + "u"] = yoon[c] + "ゅ"; m[c + "o"] = yoon[c] + "ょ"; });
        return m;
    })();

    function romajiToHira(input) {
        const s = String(input || "").toLowerCase().replace(/[āâ]/g, "aa").replace(/[īî]/g, "ii").replace(/[ūû]/g, "uu").replace(/[ēê]/g, "ee").replace(/[ōô]/g, "ou");
        let out = "";
        let i = 0;
        while (i < s.length) {
            const c = s[i];
            if (c === "-") { out += "ー"; i++; continue; }
            if (c === "n" && (s[i + 1] === "'" )) { out += "ん"; i += 2; continue; }
            if (c === "n" && (i + 1 >= s.length || !/[aiueoyn]/.test(s[i + 1]))) { out += "ん"; i++; continue; }
            if (c === "n" && s[i + 1] === "n") { out += "ん"; i += (/[aiueoy]/.test(s[i + 2] || "") ? 1 : 2); continue; }
            if (/[bcdfghjkmpqrstvwxyz]/.test(c) && s[i + 1] === c) { out += "っ"; i++; continue; }
            if (c === "t" && s[i + 1] === "c" && s[i + 2] === "h") { out += "っ"; i++; continue; }
            let hit = false;
            for (const len of [4, 3, 2, 1]) {
                const part = s.substr(i, len);
                if (ROMAJI[part]) { out += ROMAJI[part]; i += len; hit = true; break; }
            }
            if (!hit) { out += c; i++; }
        }
        return out;
    }

    const VOWEL_OF = (() => {
        const m = {};
        ["あかがさざただなはばぱまやらわゃぁ", "いきぎしじちぢにひびぴみりぃ", "うくぐすずつづぬふぶぷむゆるゅぅゔ", "えけげせぜてでねへべぺめれぇ", "おこごそぞとどのほぼぽもよろをょぉ"]
            .forEach((row, v) => row.split("").forEach((ch) => { m[ch] = "あいうえお"[v]; }));
        return m;
    })();

    // Kana or romaji → plain hiragana for comparing typed answers.
    function kanaKey(text) {
        let s = String(text || "").trim().replace(/[\s　・、。]/g, "");
        if (/[a-zA-Zāīūēō]/.test(s)) s = romajiToHira(s);
        s = s.replace(/[ァ-ヶ]/g, (ch) => String.fromCharCode(ch.charCodeAt(0) - 0x60));
        let out = "";
        for (const ch of s) out += ch === "ー" ? (VOWEL_OF[out.slice(-1)] || "") : ch;
        return out;
    }

    // The kana a student should type for a word: its reading, or the word
    // itself when it's already kana. Null for words with other characters.
    function typeTarget(item) {
        const kana = item.reading || item.word || "";
        return /^[ぁ-ゖァ-ヺー]+$/.test(kana) && kana.length <= 10 ? kana : null;
    }

    const canSpeakQuiz = () => !!(window.EasyNihongoSpeech && window.EasyNihongoSpeech.isSupported());

    /* ---------- vocabulary ---------- */

    function vocabModes(item) {
        const modes = ["meaning", "word"];
        // Production and listening, not only recognition: type the word,
        // or hear it and pick the meaning.
        if (typeTarget(item)) modes.push("type");
        if (canSpeakQuiz()) modes.push("listen");
        if (item.reading && KANJI_RE.test(item.word)) modes.push("reading");
        if (item.example && item.example.jp && item.word && item.example.jp.includes(item.word)) modes.push("blank");
        return modes;
    }

    function buildVocab(entry, mode) {
        const it = entry.item;
        const cls = wordClass(it);
        const sameClass = (i) => wordClass(i) === cls;
        const ex = it.example || {};
        const gloss = (c, lang) => glossItem(c.item, "vocabulary", lang);
        let d;

        if (mode === "meaning" || mode === "word") {
            d = pickDistractors(it, entry.tiers, { key: (i) => normMeaning(i.meanings && i.meanings.en) || null, clash: meaningsClash, prefer: sameClass }, 3);
            if (!d) return null;
            const { choices, answer } = assemble(entry, d);
            const q = { type: "vocabulary", mode, entry, choices, answer };
            if (mode === "meaning") {
                q.speak = it.word;
                q.stem = (lang) => `<p class="qz-prompt">${esc(t("qz.q.meaning", null, lang))}</p>
                    <div class="qz-jp-big" lang="ja">${esc(it.word)}</div>
                    ${it.reading ? `<div class="qz-jp-sub" lang="ja">${esc(it.reading)}</div>` : ""}`;
                q.option = (c, lang) => esc(meaning(c.item.meanings, lang));
            } else {
                q.stem = (lang) => `<p class="qz-prompt">${esc(t("qz.q.word", null, lang))}</p>
                    <div class="qz-meaning-big">${esc(meaning(it.meanings, lang))}</div>`;
                q.option = (c) => wordWithReading(c.item);
            }
            q.why = (lang) => t("qz.exp.means", { word: esc(it.word) + (it.reading ? `（${esc(it.reading)}）` : ""), meaning: esc(meaning(it.meanings, lang)) }, lang);
            q.explain = (lang) => `<p class="qz-why">${q.why(lang)}</p>
                ${exampleBlock(ex.jp, ex.reading, meaning(ex.meanings, lang))}
                ${othersBlock(q, lang, gloss)}`;
            return q;
        }

        if (mode === "listen") {
            d = pickDistractors(it, entry.tiers, { key: (i) => normMeaning(i.meanings && i.meanings.en) || null, clash: meaningsClash, prefer: sameClass }, 3);
            if (!d) return null;
            const { choices, answer } = assemble(entry, d);
            const q = { type: "vocabulary", mode, entry, choices, answer };
            q.speak = it.word;
            q.autoSpeak = true;
            q.stem = (lang) => `<p class="qz-prompt">${esc(t("qz.q.listen", null, lang))}</p>
                <div class="qz-listen-icon"><i class="fa-solid fa-headphones"></i></div>`;
            // After answering (review screen) the word itself is shown.
            q.reviewStem = (lang) => `<p class="qz-prompt">${esc(t("qz.q.listen", null, lang))}</p>
                <div class="qz-jp-big" lang="ja">${esc(it.word)}</div>
                ${it.reading ? `<div class="qz-jp-sub" lang="ja">${esc(it.reading)}</div>` : ""}`;
            q.option = (c, lang) => esc(meaning(c.item.meanings, lang));
            q.why = (lang) => t("qz.exp.means", { word: esc(it.word) + (it.reading ? `（${esc(it.reading)}）` : ""), meaning: esc(meaning(it.meanings, lang)) }, lang);
            q.explain = (lang) => `<p class="qz-why">${q.why(lang)}</p>
                ${exampleBlock(ex.jp, ex.reading, meaning(ex.meanings, lang))}`;
            return q;
        }

        if (mode === "type") {
            const target = typeTarget(it);
            if (!target) return null;
            const q = { type: "vocabulary", mode, entry, choices: [entry], answer: 0, input: true, target };
            q.stem = (lang) => `<p class="qz-prompt">${esc(t("qz.q.type", null, lang))}</p>
                <div class="qz-meaning-big">${esc(meaning(it.meanings, lang))}</div>`;
            q.option = (c) => wordWithReading(c.item);
            // こんにちは / こんばんは are said with わ, so accept that spelling too.
            q.check = (typed) => {
                const k = kanaKey(typed);
                const want = kanaKey(target);
                return k === want || (want.endsWith("は") && k === want.slice(0, -1) + "わ");
            };
            q.why = (lang) => t("qz.exp.means", { word: esc(it.word) + (it.reading ? `（${esc(it.reading)}）` : ""), meaning: esc(meaning(it.meanings, lang)) }, lang);
            q.explain = (lang) => `<p class="qz-why">${q.why(lang)}</p>
                ${exampleBlock(ex.jp, ex.reading, meaning(ex.meanings, lang))}`;
            return q;
        }

        if (mode === "reading") {
            const len = it.reading.length;
            d = pickDistractors(it, entry.tiers, {
                key: (i) => (i.reading && KANJI_RE.test(i.word) ? i.reading : null),
                prefer: (i) => Math.abs(i.reading.length - len) <= 1
            }, 3);
            if (!d) return null;
            const { choices, answer } = assemble(entry, d);
            const q = { type: "vocabulary", mode, entry, choices, answer };
            q.stem = (lang) => `<p class="qz-prompt">${esc(t("qz.q.reading", null, lang))}</p>
                <div class="qz-jp-big" lang="ja">${esc(it.word)}</div>`;
            q.option = (c) => `<span lang="ja">${esc(c.item.reading)}</span>`;
            q.why = (lang) => t("qz.exp.reads", { word: esc(it.word), reading: esc(it.reading), meaning: esc(meaning(it.meanings, lang)) }, lang);
            q.explain = (lang) => `<p class="qz-why">${q.why(lang)}</p>
                ${exampleBlock(ex.jp, ex.reading, meaning(ex.meanings, lang))}
                ${othersBlock(q, lang, gloss)}`;
            return q;
        }

        if (mode === "blank") {
            d = pickDistractors(it, entry.tiers, { key: (i) => i.word || null, clash: meaningsClash, prefer: sameClass }, 3);
            if (!d) return null;
            const { choices, answer } = assemble(entry, d);
            const q = { type: "vocabulary", mode, entry, choices, answer };
            q.stem = (lang) => `<p class="qz-prompt">${esc(t("qz.q.blank", null, lang))}</p>
                <div class="qz-sentence" lang="ja">${blankSentence(ex.jp, it.word)}</div>`;
            q.option = (c) => wordWithReading(c.item);
            q.why = (lang) => t("qz.exp.blank", { word: esc(it.word), meaning: esc(meaning(it.meanings, lang)) }, lang);
            q.explain = (lang) => `<p class="qz-why">${q.why(lang)}</p>
                ${exampleBlock(ex.jp, ex.reading, meaning(ex.meanings, lang))}
                ${othersBlock(q, lang, gloss)}`;
            return q;
        }
        return null;
    }

    /* ---------- kanji ---------- */

    function kanjiModes(item) {
        const modes = ["meaning", "char"];
        (item.examples || []).forEach((e, i) => { if (e.reading && e.word) modes.push("word-reading:" + i); });
        return modes;
    }

    function buildKanji(entry, mode) {
        const it = entry.item;
        const gloss = (c, lang) => glossItem(c.item, "kanji", lang);
        const readings = [it.on, it.kun].filter(Boolean).join(" / ");
        const sentence = it.exampleSentence || {};

        if (mode === "meaning" || mode === "char") {
            const d = pickDistractors(it, entry.tiers, { key: (i) => i.char || null, clash: meaningsClash }, 3);
            if (!d) return null;
            const { choices, answer } = assemble(entry, d);
            const q = { type: "kanji", mode, entry, choices, answer };
            if (mode === "meaning") {
                q.stem = (lang) => `<p class="qz-prompt">${esc(t("qz.q.kanjiMeaning", null, lang))}</p>
                    <div class="qz-jp-big qz-kanji" lang="ja">${esc(it.char)}</div>`;
                q.option = (c, lang) => esc(meaning(c.item.meanings, lang));
            } else {
                q.stem = (lang) => `<p class="qz-prompt">${esc(t("qz.q.kanjiChar", null, lang))}</p>
                    <div class="qz-meaning-big">${esc(meaning(it.meanings, lang))}</div>`;
                q.option = (c) => `<span class="qz-opt-kanji" lang="ja">${esc(c.item.char)}</span>`;
            }
            q.why = (lang) => t("qz.exp.kanji", { char: esc(it.char), meaning: esc(meaning(it.meanings, lang)), readings: esc(readings) }, lang);
            q.explain = (lang) => `<p class="qz-why">${q.why(lang)}</p>
                ${exampleBlock(sentence.jp, sentence.reading, meaning(sentence.meanings, lang))}
                ${othersBlock(q, lang, gloss)}`;
            return q;
        }

        if (mode.startsWith("word-reading")) {
            const ex = (it.examples || [])[parseInt(mode.split(":")[1], 10) || 0];
            if (!ex || !ex.reading || !ex.word) return null;
            // Distractor pool: example words of the other kanji in the tiers.
            const exTiers = entry.tiers.map((tier) => {
                const list = [];
                tier.forEach((e) => (e.item.examples || []).forEach((w) => { if (w.reading && w.word) list.push({ item: w, parent: e.item }); }));
                return list;
            });
            const len = ex.reading.length;
            const d = pickDistractors(ex, exTiers, { key: (w) => w.reading || null, prefer: (w) => Math.abs(w.reading.length - len) <= 1 }, 3);
            if (!d) return null;
            const correct = { item: ex, parent: it };
            const { choices, answer } = assemble(correct, d);
            const q = { type: "kanji", mode, entry, choices, answer };
            q.stem = (lang) => `<p class="qz-prompt">${esc(t("qz.q.reading", null, lang))}</p>
                <div class="qz-jp-big" lang="ja">${esc(ex.word)}</div>`;
            q.option = (c) => `<span lang="ja">${esc(c.item.reading)}</span>`;
            q.why = (lang) => t("qz.exp.reads", { word: esc(ex.word), reading: esc(ex.reading), meaning: esc(meaning(ex.meanings, lang)) }, lang);
            q.explain = (lang) => `<p class="qz-why">${q.why(lang)}</p>
                <p class="qz-exp-note">${t("qz.exp.kanji", { char: esc(it.char), meaning: esc(meaning(it.meanings, lang)), readings: esc(readings) }, lang)}</p>
                ${othersBlock(q, lang, (c, l) => glossItem(c.item, "vocabulary", l))}`;
            return q;
        }
        return null;
    }

    /* ---------- grammar ---------- */

    // The piece of a pattern that actually appears in an example sentence:
    // "〜てもいいです" -> "てもいいです", "〜は〜です" -> "です"/"は".
    function grammarFragments(pattern) {
        return String(pattern || "")
            .replace(/[（(][^）)]*[）)]/g, "")
            .replace(/[A-Za-z]+/g, "〜")
            .split(/[〜～・\/／、,\s]+/)
            .filter((f) => f && f.length >= 1);
    }

    function grammarCore(item, sentence) {
        const frags = grammarFragments(item.pattern)
            .filter((f) => sentence.includes(f))
            .sort((a, b) => b.length - a.length);
        const f = frags[0];
        if (!f) return null;
        // Single-kana fragments are only safe when they occur once.
        if (f.length === 1 && sentence.split(f).length !== 2) return null;
        return f;
    }

    function longestFragment(item) {
        return grammarFragments(item.pattern).sort((a, b) => b.length - a.length)[0] || null;
    }

    function grammarModes(item) {
        const modes = ["meaning", "pattern"];
        (item.examples || []).forEach((ex, i) => {
            if (!ex.jp) return;
            if (grammarCore(item, ex.jp)) modes.push("blank:" + i);
            modes.push("identify:" + i);
        });
        return modes;
    }

    function buildGrammar(entry, mode) {
        const it = entry.item;
        const gloss = (c, lang) => glossItem(c.item, "grammar", lang);
        const firstEx = (it.examples || [])[0] || {};

        if (mode === "meaning" || mode === "pattern") {
            const d = pickDistractors(it, entry.tiers, {
                key: (i) => (mode === "meaning" ? normMeaning(i.meanings && i.meanings.en) : i.pattern) || null,
                clash: (a, b) => a.pattern === b.pattern || normMeaning(a.meanings && a.meanings.en) === normMeaning(b.meanings && b.meanings.en)
            }, 3);
            if (!d) return null;
            const { choices, answer } = assemble(entry, d);
            const q = { type: "grammar", mode, entry, choices, answer };
            if (mode === "meaning") {
                q.stem = (lang) => `<p class="qz-prompt">${esc(t("qz.q.grammarMeaning", null, lang))}</p>
                    <div class="qz-jp-big qz-pattern" lang="ja">${esc(it.pattern)}</div>`;
                q.option = (c, lang) => esc(meaning(c.item.meanings, lang));
            } else {
                q.stem = (lang) => `<p class="qz-prompt">${esc(t("qz.q.grammarPattern", null, lang))}</p>
                    <div class="qz-meaning-big">${esc(meaning(it.meanings, lang))}</div>`;
                q.option = (c) => `<span lang="ja">${esc(c.item.pattern)}</span>`;
            }
            q.why = (lang) => t("qz.exp.grammar", { pattern: esc(it.pattern), meaning: esc(meaning(it.meanings, lang)) }, lang);
            q.explain = (lang) => `<p class="qz-why">${q.why(lang)}</p>
                ${exampleBlock(firstEx.jp, firstEx.reading, firstEx.en)}
                ${othersBlock(q, lang, gloss)}`;
            return q;
        }

        if (mode.startsWith("blank")) {
            const ex = (it.examples || [])[parseInt(mode.split(":")[1], 10) || 0];
            if (!ex || !ex.jp || !grammarCore(it, ex.jp)) return null;
            const core = grammarCore(it, ex.jp);
            const coreLen = core.length;
            const d = pickDistractors(it, entry.tiers, {
                key: (i) => {
                    if (i === it) return core;
                    const f = longestFragment(i);
                    // A distractor that is itself inside the sentence (or
                    // contains the answer) would be confusing — skip it.
                    if (!f || f === core || ex.jp.includes(f) || f.includes(core) || core.includes(f)) return null;
                    return f;
                },
                prefer: (i) => {
                    const f = longestFragment(i);
                    return f && Math.abs(f.length - coreLen) <= Math.max(1, Math.ceil(coreLen / 2));
                }
            }, 3);
            if (!d) return null;
            const correct = { item: it, frag: core };
            const dd = d.map((e) => ({ item: e.item, frag: longestFragment(e.item) }));
            const { choices, answer } = assemble(correct, dd);
            const q = { type: "grammar", mode, entry, choices, answer };
            q.stem = (lang) => `<p class="qz-prompt">${esc(t("qz.q.blank", null, lang))}</p>
                <div class="qz-sentence" lang="ja">${blankSentence(ex.jp, core)}</div>
                ${ex.en ? `<p class="qz-hint">${esc(ex.en)}</p>` : ""}`;
            q.option = (c) => `<span lang="ja">${esc(c.frag)}</span>`;
            q.why = (lang) => t("qz.exp.gblank", { pattern: esc(it.pattern), meaning: esc(meaning(it.meanings, lang)) }, lang);
            q.explain = (lang) => `<p class="qz-why">${q.why(lang)}</p>
                ${exampleBlock(ex.jp, ex.reading, ex.en)}
                ${othersBlock(q, lang, gloss)}`;
            return q;
        }

        // "Which grammar pattern does this sentence use?" — works for every
        // example, including whole-sentence patterns (丁寧体, 可能形 ...)
        // that have no single blank-able fragment.
        if (mode.startsWith("identify")) {
            const ex = (it.examples || [])[parseInt(mode.split(":")[1], 10) || 0];
            if (!ex || !ex.jp) return null;
            const d = pickDistractors(it, entry.tiers, {
                key: (i) => {
                    if (i === it) return i.pattern;
                    const f = longestFragment(i);
                    // Skip patterns that also appear in this sentence.
                    if (!i.pattern || (f && ex.jp.includes(f))) return null;
                    return i.pattern;
                },
                clash: (a, b) => normMeaning(a.meanings && a.meanings.en) === normMeaning(b.meanings && b.meanings.en)
            }, 3);
            if (!d) return null;
            const { choices, answer } = assemble(entry, d);
            const q = { type: "grammar", mode, entry, choices, answer };
            q.stem = (lang) => `<p class="qz-prompt">${esc(t("qz.q.grammarIdentify", null, lang))}</p>
                <div class="qz-sentence" lang="ja">${esc(ex.jp)}</div>
                ${ex.en ? `<p class="qz-hint">${esc(ex.en)}</p>` : ""}`;
            q.option = (c) => `<span lang="ja">${esc(c.item.pattern)}</span>`;
            q.why = (lang) => t("qz.exp.gblank", { pattern: esc(it.pattern), meaning: esc(meaning(it.meanings, lang)) }, lang);
            q.explain = (lang) => `<p class="qz-why">${q.why(lang)}</p>
                ${exampleBlock(ex.jp, ex.reading, ex.en)}
                ${othersBlock(q, lang, gloss)}`;
            return q;
        }
        return null;
    }

    const BUILDERS = {
        vocabulary: { modes: vocabModes, build: buildVocab },
        kanji: { modes: kanjiModes, build: buildKanji },
        grammar: { modes: grammarModes, build: buildGrammar }
    };

    /* ---------- rotation: every attempt picks new items ---------- */

    function rotatePick(key, entries, n) {
        if (!key) return shuffle(entries).slice(0, n);
        const storeKey = KEYS.seen + key;
        const seen = new Set(store.get(storeKey, []));
        const fresh = shuffle(entries.filter((e) => !seen.has(e.ref)));
        let out;
        let nextSeen;
        if (fresh.length >= n) {
            out = fresh.slice(0, n);
            out.forEach((e) => seen.add(e.ref));
            nextSeen = seen;
        } else {
            // Every item has had its turn: finish the cycle with what's
            // left and start the next cycle with the top-up items.
            const topUp = shuffle(entries.filter((e) => seen.has(e.ref))).slice(0, n - fresh.length);
            out = fresh.concat(topUp);
            nextSeen = new Set(topUp.map((e) => e.ref));
        }
        store.set(storeKey, Array.from(nextSeen));
        return shuffle(out);
    }

    // Build `count` questions from `entries`, varying the question type.
    function buildQuestions(entries, count, rotationKey) {
        if (!entries.length) return [];
        const modeCount = {};
        const usedPairs = new Set();
        const questions = [];

        function tryBuild(entry) {
            const b = BUILDERS[entry.type];
            if (!b) return null;
            const modes = shuffle(b.modes(entry.item))
                .filter((m) => !usedPairs.has(entry.ref + "#" + m))
                .sort((a, c) => (modeCount[entry.type + a.split(":")[0]] || 0) - (modeCount[entry.type + c.split(":")[0]] || 0));
            for (const m of modes) {
                const q = b.build(entry, m);
                if (q) {
                    usedPairs.add(entry.ref + "#" + m);
                    modeCount[entry.type + m.split(":")[0]] = (modeCount[entry.type + m.split(":")[0]] || 0) + 1;
                    q.ref = entry.ref;
                    return q;
                }
            }
            return null;
        }

        rotatePick(rotationKey, entries, count).forEach((e) => {
            const q = tryBuild(e);
            if (q) questions.push(q);
        });

        // Small chapters: reuse items with a different question type.
        let guard = 0;
        while (questions.length < count && guard < count * 6) {
            const q = tryBuild(entries[Math.floor(Math.random() * entries.length)]);
            if (q) questions.push(q);
            guard++;
        }
        return shuffle(questions).slice(0, count);
    }

    /* ==========================================
       RUNNER (modal)
    ========================================== */

    let active = null;

    function open(config) {
        close(true);
        const overlay = document.createElement("div");
        overlay.className = "qz-overlay";
        overlay.setAttribute("role", "dialog");
        overlay.setAttribute("aria-modal", "true");
        overlay.innerHTML = `<div class="qz-modal">
                <button type="button" class="qz-close" aria-label="Close"><i class="fa-solid fa-xmark"></i></button>
                <div class="qz-body"></div>
            </div>`;
        document.body.appendChild(overlay);
        document.body.classList.add("qz-open");

        const s = {
            config,
            overlay,
            body: overlay.querySelector(".qz-body"),
            screen: "setup",
            lang: uiLang(),
            reviewLang: uiLang(),
            reviewFilter: "all",
            timerMode: config.timer || getPrefs().timer || "none",
            questions: [],
            answers: [],
            idx: 0
        };
        active = s;

        overlay.querySelector(".qz-close").addEventListener("click", () => requestClose());
        overlay.addEventListener("click", (e) => { if (e.target === overlay) requestClose(); });

        if (config.timer) start(); else renderSetup();
    }

    function requestClose() {
        if (!active) return;
        if (active.screen === "question" && !confirm(t("qz.confirmQuit"))) return;
        close();
    }

    function close(silent) {
        if (!active) return;
        stopTimer();
        active.overlay.remove();
        document.body.classList.remove("qz-open");
        const cb = active.config.onClose;
        active = null;
        if (!silent && cb) cb();
    }

    document.addEventListener("keydown", (e) => {
        if (!active) return;
        if (e.key === "Escape") { requestClose(); return; }
        if (active.screen !== "question") return;
        if (/^[1-4]$/.test(e.key) && !(e.target && e.target.closest && e.target.closest(".qz-type"))) {
            const btn = active.body.querySelectorAll(".qz-option")[parseInt(e.key, 10) - 1];
            if (btn && !btn.disabled) btn.click();
        } else if (e.key === "Enter") {
            const next = active.body.querySelector(".qz-next");
            if (next && !next.disabled) { e.preventDefault(); next.click(); }
        }
    });

    // Re-render text when the site language changes mid-quiz.
    document.addEventListener("i18n:change", (e) => {
        if (!active) return;
        active.lang = e.detail.lang;
        if (active.screen === "setup") renderSetup();
        else if (active.screen === "question") renderQuestion(true);
        else if (active.screen === "result") renderResult();
    });

    function headerHtml(s) {
        return `<div class="qz-title-row">
            <span class="qz-badge">${esc(s.config.badge || "")}</span>
            <h2 class="qz-title">${esc(s.config.title)}</h2>
        </div>`;
    }

    function renderSetup() {
        const s = active;
        s.screen = "setup";
        const count = s.config.count || 10;
        const totalMin = Math.round((count * PER_QUESTION_SECONDS) / 60);
        const best = bestFor(s.config.key);
        const tries = attemptsFor(s.config.key);
        const opt = (val, icon, label, sub) => `
            <label class="qz-timer-opt">
                <input type="radio" name="qzTimer" value="${val}" ${s.timerMode === val ? "checked" : ""}>
                <span class="qz-timer-card"><i class="${icon}"></i><strong>${esc(label)}</strong><small>${esc(sub)}</small></span>
            </label>`;
        s.body.innerHTML = `
            ${headerHtml(s)}
            <ul class="qz-facts">
                <li><i class="fa-solid fa-list-check"></i> ${esc(t("qz.setup.questions", { n: count }))}</li>
                <li><i class="fa-solid fa-shuffle"></i> ${esc(t("qz.setup.random"))}</li>
                ${tries ? `<li><i class="fa-solid fa-trophy"></i> ${esc(t("qz.setup.best", { best: Math.max(0, best), tries }))}</li>` : ""}
            </ul>
            <p class="qz-setup-label">${esc(t("qz.setup.timer"))}</p>
            <div class="qz-timer-opts">
                ${opt("none", "fa-solid fa-infinity", t("qz.timer.none"), t("qz.timer.noneSub"))}
                ${opt("total", "fa-regular fa-hourglass-half", t("qz.timer.total", { min: totalMin }), t("qz.timer.totalSub"))}
                ${opt("per", "fa-solid fa-stopwatch", t("qz.timer.per", { sec: PER_QUESTION_SECONDS }), t("qz.timer.perSub"))}
            </div>
            <div class="qz-actions qz-actions-center">
                <button type="button" class="btn btn-primary qz-start"><i class="fa-solid fa-play"></i> ${esc(t("qz.start"))}</button>
            </div>`;
        s.body.querySelectorAll('input[name="qzTimer"]').forEach((r) => r.addEventListener("change", () => {
            s.timerMode = r.value;
            setPrefs({ timer: r.value });
        }));
        s.body.querySelector(".qz-start").addEventListener("click", start);
    }

    function start() {
        const s = active;
        const qs = s.config.build();
        if (!qs.length) {
            s.body.innerHTML = `${headerHtml(s)}<p class="qz-empty">${esc(t("qz.empty"))}</p>`;
            s.screen = "empty";
            return;
        }
        s.questions = qs;
        s.answers = new Array(qs.length);
        s.typed = [];
        s.idx = 0;
        s.startedAt = Date.now();
        s.deadline = s.timerMode === "total" ? Date.now() + qs.length * PER_QUESTION_SECONDS * 1000 : null;
        renderQuestion();
        startTimer();
    }

    function stopTimer() {
        if (active && active.tick) { clearInterval(active.tick); active.tick = null; }
    }

    function startTimer() {
        const s = active;
        stopTimer();
        if (s.timerMode === "none") return;
        s.tick = setInterval(updateTimer, 250);
        updateTimer();
    }

    function updateTimer() {
        const s = active;
        if (!s || s.screen !== "question") return;
        const el = s.body.querySelector(".qz-timer");
        let left;
        if (s.timerMode === "total") left = (s.deadline - Date.now()) / 1000;
        else if (s.timerMode === "per") left = s.qDeadline ? (s.qDeadline - Date.now()) / 1000 : PER_QUESTION_SECONDS;
        else return;
        if (el) {
            el.querySelector("span").textContent = fmtTime(left);
            el.classList.toggle("warn", left <= (s.timerMode === "total" ? 30 : 10));
        }
        if (left <= 0) {
            if (s.timerMode === "total") {
                finish(true);
            } else if (s.answers[s.idx] === undefined) {
                answer(-1);
            }
        }
    }

    function renderQuestion(keepState) {
        const s = active;
        s.screen = "question";
        const q = s.questions[s.idx];
        const total = s.questions.length;
        const answered = s.answers[s.idx] !== undefined;
        if (!keepState && s.timerMode === "per") s.qDeadline = Date.now() + PER_QUESTION_SECONDS * 1000;
        const canSpeak = q.speak && window.EasyNihongoSpeech && window.EasyNihongoSpeech.isSupported();
        s.body.innerHTML = `
            <div class="qz-head">
                <span class="qz-badge">${esc(s.config.badge || "")}</span>
                <span class="qz-count">${esc(t("qz.qOf", { n: s.idx + 1, total }))}</span>
                ${s.timerMode !== "none" ? `<span class="qz-timer"><i class="fa-regular fa-clock"></i> <span>--:--</span></span>` : ""}
            </div>
            <div class="qz-bar"><div class="qz-bar-fill" style="width:${(s.idx / total) * 100}%"></div></div>
            <div class="qz-stem">${q.stem(s.lang)}
                ${canSpeak ? `<button type="button" class="audio-btn qz-speak" title="Listen"><i class="fa-solid fa-volume-high"></i></button>` : ""}
            </div>
            ${q.input ? `
            <form class="qz-type" autocomplete="off">
                <input type="text" class="qz-type-input" lang="ja" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="${esc(t("qz.type.placeholder"))}" aria-label="${esc(t("qz.q.type"))}">
                <button type="submit" class="btn btn-primary qz-type-check">${esc(t("qz.type.check"))}</button>
                <p class="qz-type-preview" lang="ja" aria-live="polite"></p>
            </form>` : `
            <div class="qz-options">
                ${q.choices.map((c, i) => `<button type="button" class="qz-option" data-i="${i}"><span class="qz-opt-num">${i + 1}</span><span class="qz-opt-text">${q.option(c, s.lang)}</span></button>`).join("")}
            </div>`}
            <div class="qz-feedback" hidden></div>
            <div class="qz-actions">
                <button type="button" class="qz-quit"><i class="fa-solid fa-arrow-left"></i> ${esc(t("qz.quit"))}</button>
                <button type="button" class="btn btn-primary qz-next" disabled>${esc(s.idx === total - 1 ? t("qz.finish") : t("qz.next"))} <i class="fa-solid ${s.idx === total - 1 ? "fa-flag-checkered" : "fa-arrow-right"}"></i></button>
            </div>`;
        s.body.querySelectorAll(".qz-option").forEach((btn) => btn.addEventListener("click", () => answer(parseInt(btn.dataset.i, 10))));
        s.body.querySelector(".qz-next").addEventListener("click", next);
        s.body.querySelector(".qz-quit").addEventListener("click", requestClose);
        const speakBtn = s.body.querySelector(".qz-speak");
        if (speakBtn) speakBtn.addEventListener("click", () => window.EasyNihongoSpeech.speak(q.speak));
        // Listening questions play the word as soon as they appear.
        if (q.autoSpeak && canSpeak && !answered) window.EasyNihongoSpeech.speak(q.speak);
        const typeForm = s.body.querySelector(".qz-type");
        if (typeForm) {
            const input = typeForm.querySelector(".qz-type-input");
            const preview = typeForm.querySelector(".qz-type-preview");
            // Romaji shows as kana while typing, so the student sees what is checked.
            input.addEventListener("input", () => {
                preview.textContent = /[a-zA-Z]/.test(input.value) ? romajiToHira(input.value) : "";
            });
            typeForm.addEventListener("submit", (e) => {
                e.preventDefault();
                const typed = input.value.trim();
                if (!typed || s.answers[s.idx] !== undefined) return;
                s.typed = s.typed || [];
                s.typed[s.idx] = typed;
                answer(q.check(typed) ? q.answer : -2);
            });
            if (!answered) setTimeout(() => input.focus(), 50);
        }
        if (answered) showFeedback();
        updateTimer();
    }

    function answer(i) {
        const s = active;
        if (s.answers[s.idx] !== undefined) return;
        s.answers[s.idx] = i;
        showFeedback();
    }

    function showFeedback() {
        const s = active;
        const q = s.questions[s.idx];
        const a = s.answers[s.idx];
        const buttons = s.body.querySelectorAll(".qz-option");
        buttons.forEach((b, i) => {
            b.disabled = true;
            if (i === q.answer) b.classList.add("correct");
            else if (i === a) b.classList.add("incorrect");
        });
        const typeForm = s.body.querySelector(".qz-type");
        if (typeForm) {
            const input = typeForm.querySelector(".qz-type-input");
            input.value = (s.typed && s.typed[s.idx]) || "";
            input.disabled = true;
            typeForm.querySelector(".qz-type-check").disabled = true;
            typeForm.classList.add(a === q.answer ? "correct" : "incorrect");
            typeForm.querySelector(".qz-type-preview").innerHTML = `${esc(t("qz.type.answer"))} <strong lang="ja">${q.option(q.choices[0], s.lang)}</strong>`;
        }
        const fb = s.body.querySelector(".qz-feedback");
        const ok = a === q.answer;
        const head = a === -1
            ? `<i class="fa-regular fa-clock"></i> ${esc(t("qz.timeUp"))}`
            : ok ? `<i class="fa-solid fa-circle-check"></i> ${esc(t("qz.correct"))}`
                : `<i class="fa-solid fa-circle-xmark"></i> ${esc(t("qz.incorrect"))}`;
        fb.className = `qz-feedback ${ok ? "ok" : "bad"}`;
        fb.innerHTML = `<strong>${head}</strong><p>${q.why(s.lang)}</p>`;
        fb.hidden = false;
        s.body.querySelector(".qz-next").disabled = false;
    }

    function next() {
        const s = active;
        if (s.idx < s.questions.length - 1) {
            s.idx++;
            renderQuestion();
        } else {
            finish(false);
        }
    }

    function finish(timedOut) {
        const s = active;
        stopTimer();
        const total = s.questions.length;
        const correct = s.questions.filter((q, i) => s.answers[i] === q.answer).length;
        const unanswered = s.answers.filter((a) => a === undefined || a === -1).length;
        const percent = Math.round((correct / total) * 100);
        s.result = { correct, total, unanswered, percent, timedOut, seconds: Math.round((Date.now() - s.startedAt) / 1000) };

        if (s.config.key) {
            addHistory({
                key: s.config.key,
                kind: s.config.kind || "practice",
                title: s.config.title,
                badge: s.config.badge || "",
                href: s.config.href || "",
                correct, total, percent,
                seconds: s.result.seconds,
                at: Date.now()
            });
        }
        updateMistakes(s.questions, s.answers);
        s.saveState = "pending";
        if (s.config.key) {
            postAttempt(s.config.key, correct, total)
                .then(() => { s.saveState = "saved"; })
                .catch(() => { s.saveState = "local"; })
                .then(() => { if (active === s && s.screen === "result") renderResult(); });
        }
        renderResult();
        if (s.config.onFinish) s.config.onFinish(s.result);
    }

    function renderResult() {
        const s = active;
        s.screen = "result";
        const r = s.result;
        const passed = r.percent >= PASS_PERCENT;
        const save = s.saveState === "saved" ? `<i class="fa-solid fa-cloud"></i> ${esc(t("qz.saved"))}`
            : s.saveState === "local" ? `<i class="fa-solid fa-floppy-disk"></i> ${esc(t("qz.savedLocal"))}` : "";
        s.body.innerHTML = `
            ${headerHtml(s)}
            <div class="qz-result">
                <div class="qz-ring ${passed ? "pass" : ""}" style="--score:${r.percent}"><span>${r.percent}%</span></div>
                <h3>${esc(passed ? t("qz.result.pass") : t("qz.result.keep"))}</h3>
                <p class="qz-result-msg">${esc(t("qz.result.msg", { correct: r.correct, total: r.total }))}${r.timedOut ? ` · ${esc(t("qz.timeUp"))}` : ""}</p>
                <div class="qz-stats">
                    <div><strong class="ok">${r.correct}</strong><span>${esc(t("qz.correct"))}</span></div>
                    <div><strong class="bad">${r.total - r.correct - r.unanswered}</strong><span>${esc(t("qz.incorrect"))}</span></div>
                    <div><strong>${r.unanswered}</strong><span>${esc(t("qz.unanswered"))}</span></div>
                    <div><strong>${fmtTime(r.seconds)}</strong><span>${esc(t("qz.time"))}</span></div>
                </div>
                ${save ? `<p class="qz-save">${save}</p>` : ""}
                <div class="qz-actions qz-actions-center">
                    <button type="button" class="btn btn-outline qz-review"><i class="fa-solid fa-magnifying-glass"></i> ${esc(t("qz.review"))}</button>
                    <button type="button" class="btn btn-primary qz-retry"><i class="fa-solid fa-rotate-right"></i> ${esc(t("qz.retry"))}</button>
                    ${printButtonHtml(s.lang, "qz-print-btn")}
                    <button type="button" class="btn btn-outline qz-done">${esc(t("qz.close"))}</button>
                </div>
                <p class="qz-print-tip">${esc(t("qz.printTip"))}</p>
            </div>`;
        s.body.querySelector(".qz-review").addEventListener("click", () => { s.reviewLang = s.lang; renderReview(); });
        s.body.querySelector(".qz-retry").addEventListener("click", () => { if (s.config.timer) start(); else renderSetup(); });
        s.body.querySelector(".qz-done").addEventListener("click", () => close());
        s.body.querySelector(".qz-print-btn").addEventListener("click", () => { s.reviewLang = s.lang; quizPrintReport(s); });
    }

    function langSwitchHtml(current) {
        return `<div class="qz-lang-switch" role="group" aria-label="Explanation language">
            <span><i class="fa-solid fa-language"></i></span>
            ${LANGS.map((l) => `<button type="button" data-lang="${l}" class="${l === current ? "active" : ""}">${LANG_LABELS[l]}</button>`).join("")}
        </div>`;
    }

    function renderReview() {
        const s = active;
        s.screen = "review";
        const lang = s.reviewLang;
        const items = s.questions.map((q, i) => {
            const a = s.answers[i];
            const ok = a === q.answer;
            if (s.reviewFilter === "wrong" && ok) return "";
            const status = ok ? "ok" : (a === -1 || a === undefined ? "skip" : "bad");
            const tag = ok ? `<i class="fa-solid fa-check"></i> ${esc(t("qz.correct", null, lang))}`
                : status === "skip" ? `<i class="fa-regular fa-clock"></i> ${esc(t("qz.unanswered", null, lang))}`
                    : `<i class="fa-solid fa-xmark"></i> ${esc(t("qz.incorrect", null, lang))}`;
            return `<article class="qz-rev-item ${status}">
                <div class="qz-rev-head"><span>${esc(t("qz.qNum", { n: i + 1 }, lang))}</span><span class="qz-rev-tag ${status}">${tag}</span></div>
                <div class="qz-stem qz-stem-sm">${(q.reviewStem || q.stem)(lang)}</div>
                <ul class="qz-rev-options">
                    ${q.choices.map((c, ci) => `<li class="${ci === q.answer ? "correct" : ci === a ? "incorrect" : ""}">
                        <span class="qz-opt-num">${ci + 1}</span><span>${q.option(c, lang)}</span>
                        ${ci === a ? `<em>${esc(t("qz.yourAnswer", null, lang))}</em>` : ""}
                    </li>`).join("")}
                    ${q.input && a === -2 ? `<li class="incorrect"><span class="qz-opt-num">✎</span><span lang="ja">${esc((s.typed && s.typed[i]) || "")}</span><em>${esc(t("qz.yourAnswer", null, lang))}</em></li>` : ""}
                </ul>
                <div class="qz-exp">${q.explain(lang)}</div>
            </article>`;
        }).join("");
        s.body.innerHTML = `
            ${headerHtml(s)}
            <div class="qz-review-bar">
                ${langSwitchHtml(lang)}
                <div class="qz-filter" role="group">
                    <button type="button" data-f="all" class="${s.reviewFilter === "all" ? "active" : ""}">${esc(t("qz.filter.all", null, lang))}</button>
                    <button type="button" data-f="wrong" class="${s.reviewFilter === "wrong" ? "active" : ""}">${esc(t("qz.filter.wrong", null, lang))}</button>
                </div>
            </div>
            <div class="qz-review-list">${items || `<p class="qz-empty">${esc(t("qz.allCorrect", null, lang))}</p>`}</div>
            <div class="qz-actions qz-actions-center">
                <button type="button" class="btn btn-outline qz-back"><i class="fa-solid fa-arrow-left"></i> ${esc(t("qz.backToResult", null, lang))}</button>
                ${printButtonHtml(lang, "qz-print-btn")}
                <button type="button" class="btn btn-primary qz-retry"><i class="fa-solid fa-rotate-right"></i> ${esc(t("qz.retry", null, lang))}</button>
            </div>`;
        s.body.querySelectorAll(".qz-lang-switch button").forEach((b) => b.addEventListener("click", () => { s.reviewLang = b.dataset.lang; renderReview(); }));
        s.body.querySelectorAll(".qz-filter button").forEach((b) => b.addEventListener("click", () => { s.reviewFilter = b.dataset.f; renderReview(); }));
        s.body.querySelector(".qz-back").addEventListener("click", renderResult);
        s.body.querySelector(".qz-print-btn").addEventListener("click", () => quizPrintReport(s));
        s.body.querySelector(".qz-retry").addEventListener("click", () => { if (s.config.timer) start(); else renderSetup(); });
        s.overlay.querySelector(".qz-modal").scrollTop = 0;
    }

    /* ==========================================
       PRINT / SAVE AS PDF
       One report layout for chapter quizzes and
       mock tests: result summary + every question
       with its answer and explanation. Rendered
       into #qzPrintRoot and printed with the
       browser's own dialog, whose "Save as PDF"
       is the download — it keeps Japanese, Bangla
       and Nepali text intact without bundling
       fonts into a JS PDF library.
    ========================================== */

    function printButtonHtml(lang, cls) {
        return `<button type="button" class="btn btn-outline ${cls || ""}" title="${esc(t("qz.printTip", null, lang))}"><i class="fa-solid fa-print"></i> ${esc(t("qz.print", null, lang))}</button>`;
    }

    // report = { lang, fileName, title, subtitle, summaryHtml, blocks }
    // blocks: { heading } | { head, status, pre, options:[{num, html, correct, mine}], post, exp }
    // head/pre/post/exp/html are trusted HTML built by the caller.
    function printReport(report) {
        const lang = report.lang || uiLang();
        const T = (k, v) => esc(t(k, v, lang));
        const tagText = { ok: t("qz.correct", null, lang), bad: t("qz.incorrect", null, lang), skip: t("qz.unanswered", null, lang) };
        const blocks = report.blocks.map((b) => {
            if (b.heading) return `<h3 class="qp-section">${esc(b.heading)}</h3>`;
            return `<article class="qp-item ${b.status}">
                <div class="qp-item-head"><span>${b.head}</span><span class="qp-tag ${b.status}">${esc(tagText[b.status])}</span></div>
                ${b.pre || ""}
                <ul class="qp-options">${b.options.map((o) => `<li class="${o.correct ? "correct" : o.mine ? "incorrect" : ""}">
                    <span class="qp-num">${o.num}</span><span class="qp-opt">${o.html}</span>
                    ${o.correct ? `<em class="qp-note ok">✓ ${T("qz.print.correctAnswer")}</em>` : ""}${o.mine && !o.correct ? `<em class="qp-note bad">✗ ${T("qz.yourAnswer")}</em>` : ""}${o.mine && o.correct ? `<em class="qp-note ok">${T("qz.yourAnswer")}</em>` : ""}
                </li>`).join("")}</ul>
                ${b.post || ""}
                ${b.exp ? `<div class="qp-exp"><p class="qp-exp-label">${T("qz.print.explanation")}</p>${b.exp}</div>` : ""}
            </article>`;
        }).join("");

        const old = document.getElementById("qzPrintRoot");
        if (old) old.remove();
        const root = document.createElement("div");
        root.id = "qzPrintRoot";
        root.className = "qz-print";
        root.lang = lang;
        root.innerHTML = `
            <header class="qp-head">
                <div class="qp-brand"><span class="qp-easy">Easy</span><span class="qp-jp">Japanese</span></div>
                <div class="qp-meta">${esc(location.host || "")}<br>${T("qz.print.printed", { date: new Date().toLocaleString() })}</div>
            </header>
            <h1 class="qp-title">${esc(report.title)}</h1>
            ${report.subtitle ? `<p class="qp-sub">${report.subtitle}</p>` : ""}
            ${report.summaryHtml || ""}
            <h2 class="qp-h2">${T("qz.print.answers")}</h2>
            ${blocks || `<p>${T("qz.allCorrect")}</p>`}`;
        document.body.appendChild(root);
        document.body.classList.add("qz-printing");

        // The page title becomes the suggested PDF file name.
        const prevTitle = document.title;
        document.title = report.fileName || report.title;
        let cleaned = false;
        const cleanup = () => {
            if (cleaned) return;
            cleaned = true;
            document.body.classList.remove("qz-printing");
            root.remove();
            document.title = prevTitle;
            window.removeEventListener("afterprint", cleanup);
        };
        window.addEventListener("afterprint", cleanup);
        // Let fonts/layout settle before the dialog snapshots the page.
        // No timed cleanup: print() doesn't block on mobile Chrome, and the
        // report is display:none on screen anyway, so it waits for afterprint
        // (a later printReport replaces it if that event never comes).
        setTimeout(() => window.print(), 60);
    }

    function quizPrintReport(s) {
        const lang = s.reviewLang || s.lang;
        const r = s.result;
        const passed = r.percent >= PASS_PERCENT;
        const blocks = s.questions.map((q, i) => {
            const a = s.answers[i];
            const ok = a === q.answer;
            if (s.screen === "review" && s.reviewFilter === "wrong" && ok) return null;
            return {
                head: esc(t("qz.qNum", { n: i + 1 }, lang)),
                status: ok ? "ok" : (a === -1 || a === undefined ? "skip" : "bad"),
                pre: `<div class="qp-stem">${q.stem(lang)}</div>`,
                options: q.choices.map((c, ci) => ({ num: ci + 1, html: q.option(c, lang), correct: ci === q.answer, mine: ci === a })),
                exp: q.explain(lang)
            };
        }).filter(Boolean);
        printReport({
            lang,
            fileName: `EasyJapanese - ${s.config.title}`,
            title: s.config.title,
            subtitle: esc(s.config.badge || ""),
            summaryHtml: `<div class="qp-summary ${passed ? "pass" : "fail"}">
                <div class="qp-big"><strong>${r.percent}%</strong><span>${esc(passed ? t("qz.result.pass", null, lang) : t("qz.result.keep", null, lang))}</span></div>
                <table class="qp-table"><tbody>
                    <tr><th>${esc(t("qz.correct", null, lang))}</th><td>${r.correct} / ${r.total}</td></tr>
                    <tr><th>${esc(t("qz.incorrect", null, lang))}</th><td>${r.total - r.correct - r.unanswered}</td></tr>
                    <tr><th>${esc(t("qz.unanswered", null, lang))}</th><td>${r.unanswered}</td></tr>
                    <tr><th>${esc(t("qz.time", null, lang))}</th><td>${fmtTime(r.seconds)}</td></tr>
                </tbody></table>
            </div>`,
            blocks
        });
    }

    /* ==========================================
       PUBLIC HELPERS
    ========================================== */

    const TYPE_KEYS = { vocabulary: "qz.type.vocabulary", grammar: "qz.type.grammar", kanji: "qz.type.kanji" };

    function openChapterQuiz(type, level, chapterNum, chapterTitle, onClose) {
        const key = `chapter:${type}:${level}:${chapterNum}`;
        open({
            key,
            kind: "chapter",
            badge: `${level.toUpperCase()} · ${t(TYPE_KEYS[type])}`,
            title: chapterTitle || t("qz.chapterN", { n: chapterNum }),
            href: `chapter.html?level=${level}&type=${type}&chapter=${chapterNum}`,
            count: 10,
            onClose,
            build: () => buildQuestions(chapterEntries(type, level, chapterNum), 10, key)
        });
    }

    function openTopicQuiz(topicId, topicTitle, onClose) {
        const key = `topic:${topicId}`;
        open({
            key,
            kind: "topic",
            badge: t("qz.topic"),
            title: topicTitle || topicId,
            href: `vocabulary-topic.html?topic=${encodeURIComponent(topicId)}`,
            count: 10,
            onClose,
            build: () => buildQuestions(topicEntries(topicId), 10, key)
        });
    }

    // Quiz on a list of onomatopoeia words (the current filter on the
    // onomatopoeia page). opts: { key, title, badge, onClose }.
    function openOnoQuiz(words, opts) {
        opts = opts || {};
        const key = opts.key || "ono:all";
        open({
            key,
            kind: "topic",
            badge: opts.badge || t("ono.quizBadge"),
            title: opts.title || t("ono.title"),
            href: "onomatopoeia.html",
            count: 10,
            onClose: opts.onClose,
            build: () => buildQuestions(onoEntries(words), 10, key)
        });
    }

    // The call-to-action card shown under a chapter / topic.
    function renderCta(container, opts) {
        if (!container) return;
        const paint = () => {
            const best = bestFor(opts.key);
            const tries = attemptsFor(opts.key);
            container.innerHTML = `
                <div class="qz-cta">
                    <div class="qz-cta-icon"><i class="fa-solid fa-clipboard-question"></i></div>
                    <div class="qz-cta-text">
                        <h2>${esc(t(opts.titleKey || "qz.cta.title"))}</h2>
                        <p>${esc(t(opts.descKey || "qz.cta.desc"))}</p>
                        ${tries ? `<p class="qz-cta-best ${best >= PASS_PERCENT ? "pass" : ""}"><i class="fa-solid fa-trophy"></i> ${esc(t("qz.setup.best", { best, tries }))}${best >= PASS_PERCENT ? ` · <i class="fa-solid fa-circle-check"></i> ${esc(t("qz.passedBadge"))}` : ""}</p>` : ""}
                    </div>
                    <button type="button" class="btn btn-primary qz-cta-btn"><i class="fa-solid fa-play"></i> ${esc(t("qz.cta.button"))}</button>
                </div>`;
            container.querySelector(".qz-cta-btn").addEventListener("click", opts.onStart);
        };
        paint();
        container.hidden = false;
        document.addEventListener("i18n:change", paint);
        return paint;
    }

    return {
        LANGS, LANG_LABELS, LEVELS, PASS_PERCENT, PER_QUESTION_SECONDS,
        t, esc, uiLang, meaning, shuffle, fmtTime,
        store, KEYS, getHistory, addHistory, bestFor, attemptsFor, getMistakes, postAttempt,
        levelFlat, levelRaw, chapterEntries, levelEntries, topicEntries, mistakeEntries,
        buildQuestions,
        open, close,
        openChapterQuiz, openTopicQuiz, openOnoQuiz, renderCta, langSwitchHtml,
        printButtonHtml, printReport
    };

})();
