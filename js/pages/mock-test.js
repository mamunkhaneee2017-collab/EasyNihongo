/* ==========================================
   JLPT MOCK TEST PAGE (?id=n5-1[&attempt=…])
   Exam-style runner for the sets in
   data/quiz/mock-tests/. Follows the real test:
   timed sections in the official order (data/
   quiz/jlpt-format.js), no going back to a
   finished section, listening audio plays ONCE,
   answers marked on an answer sheet, sections
   auto-submit when time runs out.

   Results: scoring sections with sectional pass
   marks + overall pass mark, A/B/C reference
   grades, per-問題 accuracy, then a full review
   with explanations switchable between EN /
   বাংলা / 日本語 / नेपाली.

   Attempts are kept in localStorage (history
   survives the free host wiping its database)
   and posted to /api/quiz/attempts for XP.
   An exam in progress is saved too, so a page
   refresh can resume it.

   Part practice (?id=…&part=vocab|grammar|
   listening): one part on its own, timed like
   the real section. N1/N2 have one combined
   言語知識・読解 section, which is split into
   its 文字・語彙 and 文法・読解 questions with
   the time shared out by question count. A part
   is scored only on the scoring sections it
   touches; it passes if each meets its minimum.
========================================== */

(function () {

    const Q = window.EasyNihongoQuiz;
    const FMT = typeof jlptFormat !== "undefined" ? jlptFormat : null;
    const INDEX = typeof mockTestIndex !== "undefined" ? mockTestIndex : [];
    const { t, esc } = Q;

    const ATTEMPTS_KEY = "enMockAttempts";
    const PROGRESS_KEY = "enMockProgress:";
    // Listening MP3s live in Cloudflare R2 (mockAudioBase, set in
    // data/quiz/mock-tests/index.js) so they don't bloat the repo; the
    // site's own copy is tried next, then the browser's voice.
    const LOCAL_AUDIO_BASE = "../assets/audio/mock/";
    const AUDIO_BASES = (typeof mockAudioBase !== "undefined" && mockAudioBase)
        ? [mockAudioBase.replace(/\/?$/, "/"), LOCAL_AUDIO_BASE]
        : [LOCAL_AUDIO_BASE];

    const root = document.getElementById("mockRoot");
    const params = new URLSearchParams(window.location.search);
    const testId = params.get("id") || "";
    const attemptParam = params.get("attempt");
    const partParam = params.get("part");
    const PART_ICONS = { vocab: "fa-font", grammar: "fa-book-open", listening: "fa-headphones" };
    const meta = INDEX.find((m) => m.id === testId);

    let test = null;         // raw data
    let fmt = null;          // jlptFormat.LEVELS[level]
    let fullSections = [];   // normalized, official order
    let parts = [];          // [{ key, sec }] for part practice
    let mode = null;         // null = full test, else a part key
    let sections = [];       // what is being taken now: fullSections or one part
    let state = null;        // exam in progress
    let view = { lang: Q.uiLang(), reviewLang: Q.uiLang(), filter: "all", reviewSection: 0 };
    let currentAudio = null;

    const L = (obj, lang) => {
        if (!obj) return "";
        if (typeof obj === "string") return obj;
        lang = lang || view.lang;
        return obj[lang] || obj.en || "";
    };

    /* ---------------- boot ---------------- */

    // Opened without a test (a bare link, bookmark or menu): go straight to
    // the list of mock tests instead of showing "not found".
    if (!testId) {
        window.location.replace("quiz.html#mock");
        return;
    }

    if (!meta || !/^n[1-5]-\d+$/.test(testId) || !FMT) {
        root.innerHTML = `<div class="mk-card mk-center"><h2>${esc(t("mk.notFound"))}</h2>
            <a class="btn btn-primary" href="quiz.html#mock">${esc(t("mk.backToTests"))}</a></div>`;
        return;
    }

    const script = document.createElement("script");
    script.src = `../data/quiz/mock-tests/${testId}.js`;
    script.onload = () => {
        test = window.MOCK_TESTS && window.MOCK_TESTS[testId];
        if (!test) return;
        init();
    };
    script.onerror = () => {
        root.innerHTML = `<div class="mk-card mk-center"><h2>${esc(t("mk.notFound"))}</h2>
            <a class="btn btn-primary" href="quiz.html#mock">${esc(t("mk.backToTests"))}</a></div>`;
    };
    document.body.appendChild(script);

    /* ---------------- helpers ---------------- */

    function hash(str) {
        let h = 2166136261;
        for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); }
        return h >>> 0;
    }

    // Deterministic option order per question: balanced answer positions
    // without having to hand-shuffle the data, identical on every attempt
    // and in the review.
    function seededPerm(n, seed) {
        const a = Array.from({ length: n }, (_, i) => i);
        let s = seed || 1;
        for (let i = n - 1; i > 0; i--) {
            s = (Math.imul(s, 1103515245) + 12345) >>> 0;
            const j = s % (i + 1);
            [a[i], a[j]] = [a[j], a[i]];
        }
        return a;
    }

    function init() {
        fmt = FMT.LEVELS[test.level];
        fullSections = test.sections.map((sec, si) => {
            const fmtSec = fmt.sections.find((s) => s.id === sec.id) || { name: { en: sec.id }, minutes: 30 };
            const items = [];
            sec.mondai.forEach((m, mi) => {
                m.questions.forEach((q, qi) => {
                    const qid = `${si}-${mi}-${qi}`;
                    const fixed = q.spoken || /^[①-⑩]/.test(q.options[0]);
                    items.push({
                        qid, q, mondai: m, mi,
                        num: items.length + 1,
                        perm: fixed ? q.options.map((_, i) => i) : seededPerm(q.options.length, hash(test.id + qid))
                    });
                });
            });
            // First/last question numbers of each 問題 (for instructions).
            sec.mondai.forEach((m, mi) => {
                const its = items.filter((it) => it.mi === mi);
                m._first = its[0] ? its[0].num : 0;
                m._last = its.length ? its[its.length - 1].num : 0;
            });
            return { id: sec.id, name: fmtSec.name, minutes: fmtSec.minutes, items, isListening: sec.id === "choukai" };
        });

        sections = fullSections;
        parts = buildParts();

        document.title = `${L(test.title, "en")} | Easy Japanese`;

        document.addEventListener("i18n:change", (e) => {
            view.lang = e.detail.lang;
            rerender();
        });

        if (attemptParam) {
            const a = getAttempts().find((x) => x.aid === attemptParam);
            if (a) { showResult(a); return; }
        }
        if (partParam && parts.some((p) => p.key === partParam)) { showPartIntro(partParam); return; }
        showIntro();
    }

    function buildParts() {
        const byId = (id) => fullSections.find((s) => s.id === id);
        const listening = byId("choukai");
        let list;
        if (byId("moji")) {
            list = [{ key: "vocab", sec: byId("moji") }, { key: "grammar", sec: byId("bunpouDokkai") }, { key: "listening", sec: listening }];
        } else {
            const gd = byId("gengoDokkai");
            const v = gd ? gd.items.filter((it) => it.mondai.ref === "vocab") : [];
            const g = gd ? gd.items.filter((it) => it.mondai.ref !== "vocab") : [];
            const mins = (n) => Math.max(5, Math.round((gd.minutes * n) / gd.items.length / 5) * 5);
            const part = (items, name) => ({ id: gd.id, name, minutes: mins(items.length), items, isListening: false });
            list = [
                { key: "vocab", sec: v.length ? part(v, FMT.SECTION_NAMES.moji) : null },
                { key: "grammar", sec: g.length ? part(g, FMT.SECTION_NAMES.bunpouDokkai) : null },
                { key: "listening", sec: listening }
            ];
        }
        return list.filter((p) => p.sec && p.sec.items.length);
    }

    function setMode(key) {
        const p = key && parts.find((x) => x.key === key);
        mode = p ? p.key : null;
        sections = p ? [p.sec] : fullSections;
    }

    function partLabel(key, lang) {
        return key ? t("mk.part." + key, null, lang) : t("mk.parts.full", null, lang);
    }

    // Scoring sections (fmt.groups) a set of sections draws questions from.
    function groupsIn(secs) {
        const ids = new Set();
        secs.forEach((s) => s.items.forEach((it) => ids.add(it.mondai.group)));
        return fmt.groups.filter((g) => ids.has(g.id));
    }

    function progressKey() {
        return PROGRESS_KEY + test.id + (mode ? ":" + mode : "");
    }

    let rerender = () => {};

    function getAttempts() { return Q.store.get(ATTEMPTS_KEY, []); }
    function attemptsForTest() { return getAttempts().filter((a) => a.test === test.id); }

    function saveProgress() {
        if (!state) return;
        Q.store.set(progressKey(), {
            answers: state.answers, flags: state.flags, played: state.played,
            section: state.section, deadline: state.deadline, idx: state.idx,
            startedAt: state.startedAt, phase: state.phase
        });
    }

    function clearProgress() {
        try { localStorage.removeItem(progressKey()); } catch (e) { /* ignore */ }
    }

    function totalQuestions() {
        return sections.reduce((s, sec) => s + sec.items.length, 0);
    }

    function fmtStem(text) {
        return esc(text)
            .replace(/&lt;u&gt;/g, "<u>").replace(/&lt;\/u&gt;/g, "</u>")
            .replace(/___/g, '<span class="mk-slot"></span>')
            .replace(/★/g, '<span class="mk-slot mk-star">★</span>')
            .replace(/\n/g, "<br>");
    }

    function passageHtml(item) {
        const m = item.mondai;
        if (!m.passages || item.q.p === undefined) return "";
        const p = m.passages[item.q.p];
        // Number the passage's {q} blanks with this 問題's question numbers.
        const sec = sections.find((s) => s.items.includes(item));
        const nums = sec.items.filter((it) => it.mi === item.mi && it.q.p === item.q.p).map((it) => it.num);
        let k = 0;
        const body = esc(p.text)
            .replace(/\{q\}/g, () => `<span class="mk-pnum ${nums[k] === item.num ? "current" : ""}">${nums[k++] || ""}</span>`)
            .replace(/\n/g, "<br>");
        return `<div class="mk-passage" lang="ja">${p.title ? `<p class="mk-passage-title">${esc(p.title)}</p>` : ""}<div>${body}</div></div>`;
    }

    function instructionHtml(m, lang) {
        const fill = (s) => String(s || "").replace("{first}", m._first).replace("{last}", m._last);
        const tr = lang === "ja" ? "" : fill(L(m.instruction, lang));
        return `<div class="mk-instruction">
            <p class="mk-mondai-label">${esc(t("mk.mondai", { n: m.no }, lang))} · ${esc(L(FMT.MONDAI_TYPES[m.type], lang))}</p>
            <p class="mk-instr-ja" lang="ja">${esc(fill(m.instruction.ja))}</p>
            ${tr ? `<p class="mk-instr-tr">${esc(tr)}</p>` : ""}
        </div>`;
    }

    function stemHtml(item, lang) {
        const q = item.q;
        if (q.audio) {
            if (q.scene) return `<div class="mk-scene" lang="ja">${esc(q.scene)}</div>`;
            return "";
        }
        if (!q.q) return `<p class="mk-stem">${esc(t("mk.blankQ", { n: item.num }, lang))}</p>`;
        return `<p class="mk-stem" lang="ja">${fmtStem(q.q)}</p>`;
    }

    function optionLabel(item, oi, revealSpoken) {
        const q = item.q;
        if (q.spoken && !revealSpoken) return "";
        return `<span lang="ja">${fmtStem(q.options[oi])}</span>`;
    }

    function scriptLines(q) {
        const lines = q.script.slice();
        if (q.repeat) lines.push(["N", q.repeat]);
        if (q.spoken) q.options.forEach((o, i) => lines.push([q.spoken, `${i + 1}　${o}`]));
        return lines;
    }

    /* ---------------- audio ---------------- */

    const Speech = () => window.EasyNihongoSpeech;

    function stopAudio() {
        if (currentAudio) { try { currentAudio.pause(); } catch (e) { /* ignore */ } currentAudio = null; }
        if (Speech()) Speech().stop();
        else if (window.speechSynthesis) window.speechSynthesis.cancel();
    }

    // Best quality first. When the device has natural male AND female
    // Japanese voices (e.g. Edge's Nanami + Keita), they read the script —
    // they sound better than the pre-made MP3s. Otherwise the MP3 from each
    // of AUDIO_BASES is tried in turn, and the device's best voice reads the
    // script only if no MP3 loads.
    function playItemAudio(q, onEnd) {
        stopAudio();
        const s = Speech();
        if (s && s.hasNaturalDialogueVoices()) {
            s.speakLines(scriptLines(q), onEnd, () => playMp3(q, onEnd, 0));
            return;
        }
        playMp3(q, onEnd, 0);
    }

    function playMp3(q, onEnd, bi) {
        if (bi >= AUDIO_BASES.length) { speakLines(scriptLines(q), onEnd); return; }
        const src = AUDIO_BASES[bi] + q.audio + ".mp3";
        let failed = false;
        let audio = null;
        const mine = () => !failed && currentAudio === audio;
        const next = () => {
            if (!mine()) return;
            failed = true;
            currentAudio = null;
            playMp3(q, onEnd, bi + 1);
        };
        const handlers = {
            ended: () => { if (!mine()) return; currentAudio = null; onEnd && onEnd(); },
            error: next,
            reject: (err) => {
                if (!mine()) return;
                // Autoplay refusal isn't a missing file: go straight to the voice.
                if (err && err.name === "NotAllowedError") { failed = true; currentAudio = null; speakLines(scriptLines(q), onEnd); }
                else if (!err || err.name !== "AbortError") next();
            }
        };
        // Phones only allow sound that starts inside a tap. The shared player
        // in js/speech.js was unlocked by the first tap, so later questions
        // (started after the previous one ends) still play.
        const s = Speech();
        if (s && s.playUrl) {
            audio = s.playUrl(src, handlers);
            currentAudio = audio;
        } else {
            audio = new Audio(src);
            currentAudio = audio;
            audio.onended = handlers.ended;
            audio.onerror = handlers.error;
            const p = audio.play();
            if (p && p.catch) p.catch(handlers.reject);
        }
    }

    // Last resort: the device's own voices (ranked, male/female told apart
    // by voice or pitch — see js/speech.js).
    function speakLines(lines, onEnd) {
        const s = Speech();
        if (s) s.speakLines(lines, onEnd, () => onEnd && onEnd());
        else if (onEnd) onEnd();
    }

    /* ==========================================
       INTRO
    ========================================== */

    function showIntro() {
        setMode(null);
        rerender = showIntro;
        stopAudio();
        if (partParam || attemptParam) history.replaceState(null, "", `?id=${test.id}`);
        const lang = view.lang;
        const progress = Q.store.get(progressKey(), null);
        const attempts = attemptsForTest();
        const totalMin = sections.reduce((s, sec) => s + sec.minutes, 0);
        root.innerHTML = `
            <div class="mk-card">
                <span class="qz-badge">JLPT ${test.level.toUpperCase()}</span>
                <h1 class="mk-h1">${esc(L(test.title))}</h1>
                <p class="mk-sub">${esc(t("mk.intro.sub", { q: totalQuestions(), min: totalMin }))}</p>

                <table class="mk-table">
                    <thead><tr><th>${esc(t("mk.section"))}</th><th>${esc(t("mk.time"))}</th><th>${esc(t("mk.questions"))}</th></tr></thead>
                    <tbody>${sections.map((s, i) => `<tr>
                        <td><strong>${i + 1}.</strong> <span lang="ja">${esc(s.name.ja)}</span>${lang !== "ja" ? `<br><small>${esc(L(s.name))}</small>` : ""}</td>
                        <td>${esc(t("mk.minutes", { n: s.minutes }))}</td>
                        <td>${s.items.length}</td></tr>`).join("")}</tbody>
                </table>

                <div class="mk-pass-info">
                    <i class="fa-solid fa-flag-checkered"></i>
                    <span>${esc(t("mk.passInfo", { pass: fmt.passTotal, max: fmt.maxTotal }))}
                    ${fmt.groups.map((g) => `${esc(L(g.name))}: ${g.min}/${g.max}`).join(" · ")}</span>
                </div>

                <h3 class="mk-h3">${esc(t("mk.parts.title"))}</h3>
                <p class="mk-small mk-parts-sub">${esc(t("mk.parts.sub"))}</p>
                <div class="mk-parts">${parts.map((p) => {
                    const inProgress = !!Q.store.get(PROGRESS_KEY + test.id + ":" + p.key, null);
                    return `<button type="button" class="mk-part" data-part="${p.key}">
                        <i class="fa-solid ${PART_ICONS[p.key]} mk-part-icon"></i>
                        <span class="mk-part-name"><strong>${esc(partLabel(p.key))}</strong><small lang="ja">${esc(p.sec.name.ja)}</small></span>
                        <span class="mk-part-meta">${esc(t("mk.parts.meta", { q: p.sec.items.length, min: p.sec.minutes }))}</span>
                        <span class="mk-part-go">${esc(inProgress ? t("mk.resume") : t("mk.parts.start"))} <i class="fa-solid fa-arrow-right"></i></span>
                    </button>`;
                }).join("")}</div>

                <h3 class="mk-h3">${esc(t("mk.rules.title"))}</h3>
                <ul class="mk-rules">
                    <li><i class="fa-regular fa-clock"></i> ${esc(t("mk.rules.timer"))}</li>
                    <li><i class="fa-solid fa-lock"></i> ${esc(t("mk.rules.noBack"))}</li>
                    <li><i class="fa-solid fa-headphones"></i> ${esc(t("mk.rules.audio"))}</li>
                    <li><i class="fa-solid fa-flag"></i> ${esc(t("mk.rules.flag"))}</li>
                    <li><i class="fa-solid fa-language"></i> ${esc(t("mk.rules.review"))}</li>
                </ul>
                <p class="mk-disclaimer"><i class="fa-solid fa-circle-info"></i> ${esc(t("mk.disclaimer"))}</p>

                <div class="qz-actions qz-actions-center">
                    ${progress ? `<button type="button" class="btn btn-primary" id="mkResume"><i class="fa-solid fa-play"></i> ${esc(t("mk.resume"))}</button>
                        <button type="button" class="btn btn-outline" id="mkRestart"><i class="fa-solid fa-rotate-right"></i> ${esc(t("mk.restart"))}</button>`
                        : `<button type="button" class="btn btn-primary" id="mkStart"><i class="fa-solid fa-play"></i> ${esc(t("mk.start"))}</button>`}
                    <a class="btn btn-outline" href="quiz.html#mock"><i class="fa-solid fa-arrow-left"></i> ${esc(t("mk.backToTests"))}</a>
                </div>
            </div>
            ${attempts.length ? `<div class="mk-card">
                <h3 class="mk-h3">${esc(t("mk.pastAttempts"))}</h3>
                ${attemptsTable(attempts)}
            </div>` : ""}`;

        bindStartButtons(progress);
        root.querySelectorAll(".mk-part").forEach((b) => b.addEventListener("click", () => {
            showPartIntro(b.dataset.part);
            window.scrollTo({ top: 0, behavior: "smooth" });
        }));
        bindAttemptLinks();
    }

    function bindStartButtons(progress) {
        const start = document.getElementById("mkStart");
        if (start) start.addEventListener("click", () => startExam());
        const resume = document.getElementById("mkResume");
        if (resume) resume.addEventListener("click", () => resumeExam(progress));
        const restart = document.getElementById("mkRestart");
        if (restart) restart.addEventListener("click", () => {
            if (!confirm(t("mk.confirmRestart"))) return;
            clearProgress();
            startExam();
        });
    }

    // Intro for a single part (?part=…): its time, questions, pass rule.
    function showPartIntro(key) {
        setMode(key);
        if (!mode) { showIntro(); return; }
        rerender = () => showPartIntro(key);
        stopAudio();
        history.replaceState(null, "", `?id=${test.id}&part=${mode}`);
        const lang = view.lang;
        const sec = sections[0];
        const progress = Q.store.get(progressKey(), null);
        const attempts = attemptsForTest().filter((a) => a.part === mode);
        root.innerHTML = `
            <div class="mk-card">
                <span class="qz-badge">JLPT ${test.level.toUpperCase()} · ${esc(t("mk.parts.badge"))}</span>
                <h1 class="mk-h1"><i class="fa-solid ${PART_ICONS[mode]} mk-part-h-icon"></i> ${esc(partLabel(mode))}</h1>
                <p class="mk-sub">${esc(L(test.title))} · <span lang="ja">${esc(sec.name.ja)}</span>${lang !== "ja" ? ` — ${esc(L(sec.name))}` : ""}</p>
                <p class="mk-note"><i class="fa-regular fa-clock"></i> ${esc(t("mk.parts.meta", { q: sec.items.length, min: sec.minutes }))}</p>

                <div class="mk-pass-info">
                    <i class="fa-solid fa-flag-checkered"></i>
                    <span>${esc(t("mk.parts.passInfo"))}
                    ${groupsIn(sections).map((g) => `${esc(L(g.name))}: ${g.min}/${g.max}`).join(" · ")}</span>
                </div>

                <h3 class="mk-h3">${esc(t("mk.rules.title"))}</h3>
                <ul class="mk-rules">
                    <li><i class="fa-solid fa-circle-info"></i> ${esc(t("mk.parts.rule"))}</li>
                    <li><i class="fa-regular fa-clock"></i> ${esc(t("mk.rules.timer"))}</li>
                    ${sec.isListening ? `<li><i class="fa-solid fa-headphones"></i> ${esc(t("mk.rules.audio"))}</li>` : ""}
                    <li><i class="fa-solid fa-flag"></i> ${esc(t("mk.rules.flag"))}</li>
                    <li><i class="fa-solid fa-language"></i> ${esc(t("mk.rules.review"))}</li>
                </ul>

                <div class="qz-actions qz-actions-center">
                    ${progress ? `<button type="button" class="btn btn-primary" id="mkResume"><i class="fa-solid fa-play"></i> ${esc(t("mk.resume"))}</button>
                        <button type="button" class="btn btn-outline" id="mkRestart"><i class="fa-solid fa-rotate-right"></i> ${esc(t("mk.restart"))}</button>`
                        : `<button type="button" class="btn btn-primary" id="mkStart"><i class="fa-solid fa-play"></i> ${esc(t("mk.parts.start"))}</button>`}
                    <button type="button" class="btn btn-outline" id="mkFull"><i class="fa-solid fa-layer-group"></i> ${esc(t("mk.parts.fullBtn"))}</button>
                    <a class="btn btn-outline" href="quiz.html#mock"><i class="fa-solid fa-arrow-left"></i> ${esc(t("mk.backToTests"))}</a>
                </div>
            </div>
            ${attempts.length ? `<div class="mk-card">
                <h3 class="mk-h3">${esc(t("mk.pastAttempts"))}</h3>
                ${attemptsTable(attempts)}
            </div>` : ""}`;
        bindStartButtons(progress);
        document.getElementById("mkFull").addEventListener("click", () => showIntro());
        bindAttemptLinks();
    }

    function attemptsTable(attempts) {
        return `<table class="mk-table mk-attempts">
            <thead><tr><th>${esc(t("mk.date"))}</th><th>${esc(t("mk.score"))}</th><th>${esc(t("mk.result"))}</th><th></th></tr></thead>
            <tbody>${attempts.map((a) => `<tr>
                <td>${esc(new Date(a.at).toLocaleString())}<br><small>${esc(partLabel(a.part))}</small></td>
                <td><strong>${a.result.total}</strong> / ${a.result.max || fmt.maxTotal}</td>
                <td><span class="mk-pill ${a.result.passed ? "pass" : "fail"}">${esc(a.result.passed ? t("mk.passed") : t("mk.failed"))}</span></td>
                <td><button type="button" class="mk-link" data-aid="${esc(a.aid)}">${esc(t("mk.viewResult"))} <i class="fa-solid fa-arrow-right"></i></button></td>
            </tr>`).join("")}</tbody></table>`;
    }

    function bindAttemptLinks() {
        root.querySelectorAll("[data-aid]").forEach((b) => b.addEventListener("click", () => {
            const a = getAttempts().find((x) => x.aid === b.dataset.aid);
            if (a) {
                history.replaceState(null, "", `?id=${test.id}&attempt=${a.aid}`);
                showResult(a);
            }
        }));
    }

    /* ==========================================
       EXAM
    ========================================== */

    function startExam() {
        state = {
            answers: {}, flags: {}, played: {},
            section: 0, idx: 0, phase: "exam",
            startedAt: Date.now(),
            deadline: Date.now() + sections[0].minutes * 60000
        };
        saveProgress();
        window.addEventListener("beforeunload", onBeforeUnload);
        showSectionStart();
    }

    function resumeExam(p) {
        state = Object.assign({ answers: {}, flags: {}, played: {}, idx: 0 }, p);
        window.addEventListener("beforeunload", onBeforeUnload);
        if (state.phase === "break") showBreak();
        else if (Date.now() >= state.deadline) finishSection(true);
        else showQuestion();
    }

    function onBeforeUnload(e) {
        if (state && state.phase === "exam") { e.preventDefault(); e.returnValue = ""; }
    }

    // Short screen before each section (sound check before listening).
    function showSectionStart() {
        const sec = sections[state.section];
        if (!sec.isListening) {
            state.phase = "exam";
            state.deadline = Date.now() + sec.minutes * 60000;
            saveProgress();
            showQuestion();
            return;
        }
        // Listening: the clock starts only after the sound check.
        state.phase = "break";
        saveProgress();
        rerender = showSectionStart;
        root.innerHTML = `<div class="mk-card mk-center">
            <span class="qz-badge">${esc(mode ? partLabel(mode) : t("mk.sectionN", { n: state.section + 1, total: sections.length }))}</span>
            <h2 class="mk-h1" lang="ja">${esc(sec.name.ja)}</h2>
            <p class="mk-sub">${esc(L(sec.name))} · ${esc(t("mk.minutes", { n: sec.minutes }))} · ${sec.items.length} ${esc(t("mk.questions"))}</p>
            <p class="mk-note"><i class="fa-solid fa-headphones"></i> ${esc(t("mk.soundCheck"))}</p>
            <div class="qz-actions qz-actions-center">
                <button type="button" class="btn btn-outline" id="mkCheck"><i class="fa-solid fa-volume-high"></i> ${esc(t("mk.testSound"))}</button>
                <button type="button" class="btn btn-primary" id="mkGo"><i class="fa-solid fa-play"></i> ${esc(t("mk.startSection"))}</button>
            </div>
        </div>`;
        document.getElementById("mkCheck").addEventListener("click", () => {
            playItemAudio({ audio: `${test.id}/check`, script: [["N", "これから 聴解の テストを はじめます。"]] });
        });
        document.getElementById("mkGo").addEventListener("click", () => {
            stopAudio();
            state.phase = "exam";
            state.deadline = Date.now() + sec.minutes * 60000;
            saveProgress();
            showQuestion();
        });
    }

    let tick = null;

    function startTick() {
        clearInterval(tick);
        const update = () => {
            if (!state || state.phase !== "exam") { clearInterval(tick); return; }
            const left = (state.deadline - Date.now()) / 1000;
            const el = document.getElementById("mkTimer");
            if (el) {
                el.querySelector("span").textContent = Q.fmtTime(left);
                el.classList.toggle("warn", left <= 300);
            }
            if (left <= 0) {
                clearInterval(tick);
                finishSection(true);
            }
        };
        tick = setInterval(update, 500);
        update();
    }

    function showQuestion() {
        rerender = () => showQuestion();
        const lang = view.lang;
        const sec = sections[state.section];
        const item = sec.items[state.idx];
        const q = item.q;
        const answered = sec.items.filter((it) => state.answers[it.qid] !== undefined).length;
        const chosen = state.answers[item.qid];
        const played = state.played[item.qid];

        root.innerHTML = `
            <div class="mk-exam">
                <div class="mk-topbar">
                    <div class="mk-top-title">
                        <span class="qz-badge">JLPT ${test.level.toUpperCase()} · ${esc(mode ? partLabel(mode) : t("mk.sectionN", { n: state.section + 1, total: sections.length }))}</span>
                        <strong lang="ja">${esc(sec.name.ja)}</strong>
                    </div>
                    <span class="mk-answered">${esc(t("mk.answered", { n: answered, total: sec.items.length }))}</span>
                    <span class="qz-timer" id="mkTimer"><i class="fa-regular fa-clock"></i> <span>--:--</span></span>
                    <button type="button" class="btn btn-primary mk-finish" id="mkFinish">${esc(t("mk.finishSection"))}</button>
                </div>
                <div class="mk-layout">
                    <div class="mk-paper">
                        ${instructionHtml(item.mondai, lang)}
                        ${passageHtml(item)}
                        <div class="mk-question">
                            <div class="mk-qhead">
                                <span class="mk-qnum">${item.num}</span>
                                <button type="button" class="mk-flag ${state.flags[item.qid] ? "on" : ""}" id="mkFlag"><i class="fa-solid fa-flag"></i> ${esc(t("mk.flag"))}</button>
                            </div>
                            ${q.audio ? `<div class="mk-audio">
                                <button type="button" class="btn ${played ? "btn-outline" : "btn-primary"}" id="mkPlay" ${played ? "disabled" : ""}>
                                    <i class="fa-solid ${played ? "fa-check" : "fa-play"}"></i> ${esc(played ? t("mk.played") : t("mk.play"))}
                                </button>
                                <small>${esc(t("mk.playOnce"))}</small>
                            </div>` : ""}
                            ${stemHtml(item, lang)}
                            <div class="mk-options ${q.spoken ? "spoken" : ""}">
                                ${item.perm.map((oi, pos) => `<button type="button" class="mk-option ${chosen === oi ? "chosen" : ""}" data-oi="${oi}">
                                    <span class="qz-opt-num">${pos + 1}</span>${optionLabel(item, oi, false)}
                                </button>`).join("")}
                            </div>
                        </div>
                        <div class="mk-nav">
                            <button type="button" class="btn btn-outline" id="mkPrev" ${state.idx === 0 ? "disabled" : ""}><i class="fa-solid fa-arrow-left"></i> ${esc(t("mk.prev"))}</button>
                            <button type="button" class="btn btn-outline" id="mkNext" ${state.idx === sec.items.length - 1 ? "disabled" : ""}>${esc(t("mk.next"))} <i class="fa-solid fa-arrow-right"></i></button>
                        </div>
                    </div>
                    <aside class="mk-sheet">
                        <p class="mk-sheet-title"><i class="fa-solid fa-table-cells"></i> ${esc(t("mk.answerSheet"))}</p>
                        ${sheetHtml(sec)}
                        <div class="mk-legend">
                            <span><i class="mk-dot answered"></i> ${esc(t("mk.legend.answered"))}</span>
                            <span><i class="mk-dot flagged"></i> ${esc(t("mk.legend.flagged"))}</span>
                        </div>
                    </aside>
                </div>
            </div>`;

        root.querySelectorAll(".mk-option").forEach((b) => b.addEventListener("click", () => {
            state.answers[item.qid] = parseInt(b.dataset.oi, 10);
            saveProgress();
            showQuestion();
        }));
        document.getElementById("mkPrev").addEventListener("click", () => go(state.idx - 1));
        document.getElementById("mkNext").addEventListener("click", () => go(state.idx + 1));
        document.getElementById("mkFlag").addEventListener("click", () => {
            state.flags[item.qid] = !state.flags[item.qid];
            saveProgress();
            showQuestion();
        });
        document.getElementById("mkFinish").addEventListener("click", () => {
            const left = sec.items.length - answered;
            const msg = left > 0 ? t("mk.confirmFinishLeft", { n: left }) : t("mk.confirmFinish");
            if (confirm(msg)) finishSection(false);
        });
        root.querySelectorAll(".mk-cell").forEach((c) => c.addEventListener("click", () => go(parseInt(c.dataset.idx, 10))));
        const playBtn = document.getElementById("mkPlay");
        if (playBtn) playBtn.addEventListener("click", () => {
            state.played[item.qid] = true;
            saveProgress();
            playBtn.disabled = true;
            playBtn.innerHTML = `<i class="fa-solid fa-volume-high"></i> ${esc(t("mk.playing"))}`;
            playItemAudio(q, () => {
                if (playBtn.isConnected) {
                    playBtn.className = "btn btn-outline";
                    playBtn.innerHTML = `<i class="fa-solid fa-check"></i> ${esc(t("mk.played"))}`;
                }
            });
        });
        startTick();
    }

    function go(idx) {
        const sec = sections[state.section];
        if (idx < 0 || idx >= sec.items.length) return;
        stopAudio();
        state.idx = idx;
        saveProgress();
        showQuestion();
        window.scrollTo({ top: root.offsetTop - 80, behavior: "smooth" });
    }

    function sheetHtml(sec) {
        const groups = [];
        sec.items.forEach((it, i) => {
            let g = groups[groups.length - 1];
            if (!g || g.mi !== it.mi) { g = { mi: it.mi, no: it.mondai.no, cells: [] }; groups.push(g); }
            const cls = [
                state.answers[it.qid] !== undefined ? "answered" : "",
                state.flags[it.qid] ? "flagged" : "",
                i === state.idx ? "current" : ""
            ].join(" ");
            g.cells.push(`<button type="button" class="mk-cell ${cls}" data-idx="${i}">${it.num}</button>`);
        });
        return groups.map((g) => `<div class="mk-sheet-group"><span>${esc(t("mk.mondai", { n: g.no }))}</span><div>${g.cells.join("")}</div></div>`).join("");
    }

    function finishSection(timeUp) {
        clearInterval(tick);
        stopAudio();
        if (timeUp) alert(t("mk.timeUp"));
        if (state.section < sections.length - 1) {
            state.section++;
            state.idx = 0;
            state.phase = "break";
            saveProgress();
            showBreak();
        } else {
            finishExam();
        }
    }

    function showBreak() {
        rerender = showBreak;
        const done = sections[state.section - 1];
        const next = sections[state.section];
        const answered = done.items.filter((it) => state.answers[it.qid] !== undefined).length;
        root.innerHTML = `<div class="mk-card mk-center">
            <i class="fa-solid fa-circle-check mk-big-icon"></i>
            <h2 class="mk-h1">${esc(t("mk.sectionDone"))}</h2>
            <p class="mk-sub" lang="ja">${esc(done.name.ja)} — ${esc(t("mk.answered", { n: answered, total: done.items.length }))}</p>
            <p class="mk-note">${esc(t("mk.nextSection"))} <strong lang="ja">${esc(next.name.ja)}</strong> (${esc(t("mk.minutes", { n: next.minutes }))}, ${next.items.length} ${esc(t("mk.questions"))})</p>
            <div class="qz-actions qz-actions-center">
                <button type="button" class="btn btn-primary" id="mkNextSection"><i class="fa-solid fa-play"></i> ${esc(t("mk.continue"))}</button>
            </div>
        </div>`;
        document.getElementById("mkNextSection").addEventListener("click", () => showSectionStart());
    }

    /* ==========================================
       SCORING
    ========================================== */

    function computeResult(answers) {
        const groups = {};
        fmt.groups.forEach((g) => { groups[g.id] = { correct: 0, total: 0 }; });
        const refs = {};
        const mondai = [];
        let correct = 0;
        let total = 0;
        sections.forEach((sec, si) => {
            const perMondai = {};
            sec.items.forEach((it) => {
                const ok = answers[it.qid] === it.q.answer;
                total++;
                if (ok) correct++;
                const g = groups[it.mondai.group];
                if (g) { g.total++; if (ok) g.correct++; }
                if (it.mondai.ref) {
                    refs[it.mondai.ref] = refs[it.mondai.ref] || { correct: 0, total: 0 };
                    refs[it.mondai.ref].total++;
                    if (ok) refs[it.mondai.ref].correct++;
                }
                const key = it.mi;
                perMondai[key] = perMondai[key] || { section: si, no: it.mondai.no, type: it.mondai.type, correct: 0, total: 0 };
                perMondai[key].total++;
                if (ok) perMondai[key].correct++;
            });
            Object.keys(perMondai).forEach((k) => mondai.push(perMondai[k]));
        });
        let sum = 0;
        let max = 0;
        let allMin = true;
        // A part is scored only on the scoring sections it has questions in.
        const used = mode ? fmt.groups.filter((g) => groups[g.id].total > 0) : fmt.groups;
        const groupScores = used.map((g) => {
            const r = groups[g.id];
            const score = r.total ? Math.round((r.correct / r.total) * g.max) : 0;
            sum += score;
            max += g.max;
            if (score < g.min) allMin = false;
            return { id: g.id, score, correct: r.correct, total: r.total };
        });
        return {
            correct, total: sum, questions: total, max,
            part: mode,
            passed: mode ? allMin : sum >= fmt.passTotal && allMin,
            groups: groupScores,
            refs: Object.keys(refs).map((id) => ({ id, grade: FMT.refGrade(refs[id].correct / refs[id].total), correct: refs[id].correct, total: refs[id].total })),
            mondai
        };
    }

    function finishExam() {
        window.removeEventListener("beforeunload", onBeforeUnload);
        const result = computeResult(state.answers);
        const attempt = {
            aid: "a" + Date.now().toString(36),
            test: test.id,
            part: mode,
            at: Date.now(),
            seconds: Math.round((Date.now() - state.startedAt) / 1000),
            answers: state.answers,
            result
        };
        const all = getAttempts();
        all.unshift(attempt);
        Q.store.set(ATTEMPTS_KEY, all.slice(0, 40));
        const titles = {};
        Object.keys(test.title || {}).forEach((lg) => {
            titles[lg] = mode ? `${L(test.title, lg)} — ${partLabel(mode, lg)}` : L(test.title, lg);
        });
        Q.addHistory({
            key: `mock:${test.id}${mode ? ":" + mode : ""}`,
            kind: "mock",
            title: titles.en || L(test.title, "en"),
            titles,
            badge: `JLPT ${test.level.toUpperCase()}`,
            href: `mock-test.html?id=${test.id}&attempt=${attempt.aid}`,
            correct: result.correct,
            total: result.questions,
            percent: Math.round((result.total / result.max) * 100),
            score: result.total,
            maxScore: result.max,
            passed: result.passed,
            seconds: attempt.seconds,
            at: attempt.at
        });
        clearProgress();
        state = null;
        attempt.saveState = "pending";
        // The server knows mock tests only as mock:<id>; parts count there too.
        Q.postAttempt(`mock:${test.id}`, result.correct, result.questions)
            .then(() => { attempt.saveState = "saved"; })
            .catch(() => { attempt.saveState = "local"; })
            .then(() => { if (rerender === resultRerender) resultRerender(); });
        history.replaceState(null, "", `?id=${test.id}&attempt=${attempt.aid}`);
        showResult(attempt);
    }

    /* ==========================================
       RESULT
    ========================================== */

    let resultRerender = null;

    function showResult(attempt) {
        setMode(attempt.part || null);
        resultRerender = () => showResult(attempt);
        rerender = resultRerender;
        stopAudio();
        const r = attempt.result;
        const rMax = r.max || fmt.maxTotal;
        const lang = view.lang;
        const save = attempt.saveState === "saved" ? `<i class="fa-solid fa-cloud"></i> ${esc(t("qz.saved"))}`
            : attempt.saveState === "local" ? `<i class="fa-solid fa-floppy-disk"></i> ${esc(t("qz.savedLocal"))}` : "";
        root.innerHTML = `
            <div class="mk-card">
                <div class="mk-result-head ${r.passed ? "pass" : "fail"}">
                    <div>
                        <span class="qz-badge">${esc(L(test.title))}${attempt.part ? ` · ${esc(partLabel(attempt.part))}` : ""}</span>
                        <h1 class="mk-h1">${esc(r.passed ? t("mk.passed") : t("mk.failed"))} <span lang="ja">${r.passed ? "合格" : "不合格"}</span></h1>
                        <p class="mk-sub">${esc(new Date(attempt.at).toLocaleString())} · ${esc(t("mk.duration", { time: Q.fmtTime(attempt.seconds) }))}</p>
                    </div>
                    <div class="mk-total">
                        <strong>${r.total}</strong><span>/ ${rMax}</span>
                        <small>${esc(attempt.part ? t("mk.parts.passRule") : t("mk.passMark", { n: fmt.passTotal }))}</small>
                    </div>
                </div>

                <h3 class="mk-h3">${esc(t("mk.sectionScores"))}</h3>
                <div class="mk-groups">
                    ${r.groups.map((g) => {
                        const def = fmt.groups.find((x) => x.id === g.id);
                        const ok = g.score >= def.min;
                        return `<div class="mk-group">
                            <div class="mk-group-top"><span>${esc(L(def.name))}</span><strong>${g.score} <small>/ ${def.max}</small></strong></div>
                            <div class="mk-meter"><div style="width:${(g.score / def.max) * 100}%"></div><i style="left:${(def.min / def.max) * 100}%"></i></div>
                            <div class="mk-group-bottom"><span>${esc(t("mk.correctOf", { c: g.correct, t: g.total }))}</span>
                                <span class="${ok ? "ok" : "bad"}"><i class="fa-solid ${ok ? "fa-check" : "fa-xmark"}"></i> ${esc(t("mk.minNeeded", { n: def.min }))}</span></div>
                        </div>`;
                    }).join("")}
                </div>

                ${r.refs.length ? `<h3 class="mk-h3">${esc(t("mk.reference"))}</h3>
                <div class="mk-refs">
                    ${r.refs.map((ref) => `<div class="mk-ref"><span class="mk-grade g${ref.grade}">${ref.grade}</span>
                        <span>${esc(L(FMT.REF_NAMES[ref.id]))}<br><small>${esc(t("mk.correctOf", { c: ref.correct, t: ref.total }))}</small></span></div>`).join("")}
                </div>
                <p class="mk-small">${esc(t("mk.refExplain"))}</p>` : ""}

                <h3 class="mk-h3">${esc(t("mk.byMondai"))}</h3>
                <table class="mk-table">
                    <thead><tr><th>${esc(t("mk.section"))}</th><th>${esc(t("mk.type"))}</th><th>${esc(t("mk.score"))}</th></tr></thead>
                    <tbody>${r.mondai.map((m) => `<tr>
                        <td>${m.section + 1}. ${esc(t("mk.mondai", { n: m.no }))}</td>
                        <td><span lang="ja">${esc(FMT.MONDAI_TYPES[m.type].ja)}</span>${lang !== "ja" ? `<br><small>${esc(L(FMT.MONDAI_TYPES[m.type]))}</small>` : ""}</td>
                        <td><div class="mk-mini"><div style="width:${(m.correct / m.total) * 100}%"></div></div> ${m.correct}/${m.total}</td>
                    </tr>`).join("")}</tbody>
                </table>

                <p class="mk-disclaimer"><i class="fa-solid fa-circle-info"></i> ${esc(t("mk.disclaimer"))}</p>
                ${save ? `<p class="qz-save">${save}</p>` : ""}

                <div class="qz-actions qz-actions-center">
                    <button type="button" class="btn btn-primary" id="mkReview"><i class="fa-solid fa-magnifying-glass"></i> ${esc(t("qz.review"))}</button>
                    <button type="button" class="btn btn-outline" id="mkRetake"><i class="fa-solid fa-rotate-right"></i> ${esc(t("mk.retake"))}</button>
                    ${Q.printButtonHtml(lang, "mk-print")}
                    ${!attempt.part && window.EasyNihongoCertificate ? `<button type="button" class="btn btn-outline mk-cert"><i class="fa-solid fa-award"></i> ${esc(t(r.passed ? "cert.button.pass" : "cert.button.report"))}</button>` : ""}
                    <a class="btn btn-outline" href="quiz.html#mock"><i class="fa-solid fa-arrow-left"></i> ${esc(t("mk.backToTests"))}</a>
                </div>
                <p class="qz-print-tip">${esc(t("qz.printTip"))}</p>
            </div>`;
        document.getElementById("mkReview").addEventListener("click", () => { view.reviewLang = view.lang; view.reviewSection = 0; showReview(attempt); });
        root.querySelector(".mk-print").addEventListener("click", () => printAttempt(attempt, lang, "all"));
        const certBtn = root.querySelector(".mk-cert");
        if (certBtn) certBtn.addEventListener("click", () => {
            window.EasyNihongoCertificate.openForAttempt({
                testId: test.id,
                testTitle: L(test.title, "en"),
                level: test.level.toUpperCase(),
                attempt,
                result: { total: r.total, max: rMax, passed: r.passed },
                passMark: fmt.passTotal,
                sections: r.groups.map((g) => {
                    const def = fmt.groups.find((x) => x.id === g.id);
                    return { name: L(def.name, "en"), nameJa: L(def.name, "ja"), score: g.score, max: def.max, min: def.min };
                })
            });
        });
        document.getElementById("mkRetake").addEventListener("click", () => {
            if (attempt.part) { showPartIntro(attempt.part); return; }
            history.replaceState(null, "", `?id=${test.id}`);
            showIntro();
        });
        window.scrollTo({ top: 0, behavior: "smooth" });
    }

    /* ==========================================
       PRINT / SAVE AS PDF
       The whole attempt — every section, not just
       the review tab on screen — in the chosen
       explanation language, via Q.printReport.
    ========================================== */

    function printAttempt(attempt, lang, filter) {
        const r = attempt.result;
        const rMax = r.max || fmt.maxTotal;
        const T = (k, v) => esc(t(k, v, lang));
        const glossMeaning = (w) => (lang === "bn" && w[3] ? w[3] : w[2]);
        const blocks = [];
        sections.forEach((sec) => {
            const seenPassage = new Set();
            const items = [];
            sec.items.forEach((it) => {
                const q = it.q;
                const a = attempt.answers[it.qid];
                const ok = a === q.answer;
                if (filter === "wrong" && ok) return;
                const pKey = it.mi + ":" + q.p;
                let pre = "";
                if (it.mondai.passages && q.p !== undefined && !seenPassage.has(pKey)) {
                    seenPassage.add(pKey);
                    pre += passageHtml(it);
                }
                pre += stemHtml(it, lang);
                const post = q.audio ? `<div class="qp-transcript"><p class="qp-exp-label">${T("mk.transcript")}</p>
                    <div lang="ja">${scriptLines(q).map(([sp, txt]) => `<p><b>${sp === "N" ? "🎙" : sp === "S" ? "📢" : sp === "M" ? "👨" : "👩"}</b> ${esc(txt)}</p>`).join("")}</div></div>` : "";
                const words = q.words && q.words.length ? `<p class="qp-exp-label">${T("mk.words")}</p>
                    <ul class="qp-gloss">${q.words.map((w) => `<li><span lang="ja">${esc(w[0])}</span>${w[1] ? ` （${esc(w[1])}）` : ""} — ${esc(glossMeaning(w))}</li>`).join("")}</ul>` : "";
                items.push({
                    head: `${it.num} · ${T("mk.mondai", { n: it.mondai.no })} <span lang="ja">${esc(FMT.MONDAI_TYPES[it.mondai.type].ja)}</span>`,
                    status: ok ? "ok" : a === undefined ? "skip" : "bad",
                    pre,
                    options: it.perm.map((oi, pos) => ({ num: pos + 1, html: optionLabel(it, oi, true), correct: oi === q.answer, mine: oi === a })),
                    post,
                    exp: `<p>${esc(L(q.exp, lang))}</p>${words}`
                });
            });
            if (items.length) blocks.push({ heading: sec.name.ja + (lang !== "ja" && sec.name[lang] ? ` · ${sec.name[lang]}` : "") }, ...items);
        });

        const groups = r.groups.map((g) => {
            const def = fmt.groups.find((x) => x.id === g.id);
            const ok = g.score >= def.min;
            return `<tr><td>${esc(L(def.name, lang))}</td><td><strong>${g.score}</strong> / ${def.max}</td><td>${T("mk.correctOf", { c: g.correct, t: g.total })}</td>
                <td class="${ok ? "ok" : "bad"}">${ok ? "✓" : "✗"} ${T("mk.minNeeded", { n: def.min })}</td></tr>`;
        }).join("");
        const refs = r.refs.length ? `<h3 class="qp-h3">${T("mk.reference")}</h3><table class="qp-table"><tbody>
            ${r.refs.map((ref) => `<tr><td>${esc(L(FMT.REF_NAMES[ref.id], lang))}</td><td><strong>${ref.grade}</strong></td><td>${T("mk.correctOf", { c: ref.correct, t: ref.total })}</td></tr>`).join("")}
            </tbody></table>` : "";
        const mondai = r.mondai.map((m) => `<tr><td>${m.section + 1}. ${T("mk.mondai", { n: m.no })}</td>
            <td><span lang="ja">${esc(FMT.MONDAI_TYPES[m.type].ja)}</span>${lang !== "ja" ? ` · ${esc(L(FMT.MONDAI_TYPES[m.type], lang))}` : ""}</td><td>${m.correct} / ${m.total}</td></tr>`).join("");

        const title = L(test.title, lang) + (attempt.part ? ` · ${partLabel(attempt.part, lang)}` : "");
        Q.printReport({
            lang,
            fileName: `EasyJapanese - ${title}`,
            title,
            subtitle: `${esc(new Date(attempt.at).toLocaleString())} · ${T("mk.duration", { time: Q.fmtTime(attempt.seconds) })}`,
            summaryHtml: `<div class="qp-summary ${r.passed ? "pass" : "fail"}">
                    <div class="qp-big"><strong>${r.total} <small>/ ${rMax}</small></strong>
                        <span>${T(r.passed ? "mk.passed" : "mk.failed")} <span lang="ja">${r.passed ? "合格" : "不合格"}</span> · ${esc(attempt.part ? t("mk.parts.passRule", null, lang) : t("mk.passMark", { n: fmt.passTotal }, lang))}</span></div>
                </div>
                <h3 class="qp-h3">${T("mk.sectionScores")}</h3>
                <table class="qp-table"><tbody>${groups}</tbody></table>
                ${refs}
                <h3 class="qp-h3">${T("mk.byMondai")}</h3>
                <table class="qp-table"><tbody>${mondai}</tbody></table>
                <p class="qp-note-small">${T("mk.disclaimer")}</p>`,
            blocks
        });
    }

    /* ==========================================
       REVIEW
    ========================================== */

    function showReview(attempt) {
        rerender = () => showReview(attempt);
        stopAudio();
        const lang = view.reviewLang;
        const sec = sections[view.reviewSection];
        const glossMeaning = (w) => (lang === "bn" && w[3] ? w[3] : w[2]);
        const seenPassage = new Set();

        const cards = sec.items.map((it) => {
            const a = attempt.answers[it.qid];
            const ok = a === it.q.answer;
            if (view.filter === "wrong" && ok) return "";
            const status = ok ? "ok" : a === undefined ? "skip" : "bad";
            const q = it.q;
            const pKey = it.mi + ":" + q.p;
            let passage = "";
            if (it.mondai.passages && q.p !== undefined) {
                passage = `<details class="mk-rev-passage" ${seenPassage.has(pKey) ? "" : "open"}><summary>${esc(t("mk.showPassage", null, lang))}</summary>${passageHtml(it)}</details>`;
                seenPassage.add(pKey);
            }
            const transcript = q.audio ? `<details class="mk-transcript"><summary><i class="fa-solid fa-file-lines"></i> ${esc(t("mk.transcript", null, lang))}</summary>
                <div lang="ja">${scriptLines(q).map(([s, txt]) => `<p><b>${s === "N" ? "🎙" : s === "S" ? "📢" : s === "M" ? "👨" : "👩"}</b> ${esc(txt)}</p>`).join("")}</div></details>` : "";
            return `<article class="qz-rev-item ${status}">
                <div class="qz-rev-head">
                    <span>${it.num} · ${esc(t("mk.mondai", { n: it.mondai.no }, lang))} <span lang="ja">${esc(FMT.MONDAI_TYPES[it.mondai.type].ja)}</span></span>
                    <span class="qz-rev-tag ${status}">${ok ? `<i class="fa-solid fa-check"></i> ${esc(t("qz.correct", null, lang))}` : status === "skip" ? esc(t("qz.unanswered", null, lang)) : `<i class="fa-solid fa-xmark"></i> ${esc(t("qz.incorrect", null, lang))}`}</span>
                </div>
                ${passage}
                ${q.audio ? `<div class="mk-audio"><button type="button" class="btn btn-outline mk-replay" data-qid="${it.qid}"><i class="fa-solid fa-play"></i> ${esc(t("mk.listenAgain", null, lang))}</button></div>` : ""}
                ${stemHtml(it, lang)}
                <ul class="qz-rev-options">
                    ${it.perm.map((oi, pos) => `<li class="${oi === q.answer ? "correct" : oi === a ? "incorrect" : ""}">
                        <span class="qz-opt-num">${pos + 1}</span>${optionLabel(it, oi, true)}
                        ${oi === a ? `<em>${esc(t("qz.yourAnswer", null, lang))}</em>` : ""}
                    </li>`).join("")}
                </ul>
                ${transcript}
                <div class="qz-exp">
                    <p class="qz-why">${esc(L(q.exp, lang))}</p>
                    ${q.words && q.words.length ? `<p class="qz-exp-sub">${esc(t("mk.words", null, lang))}</p>
                        <ul class="qz-gloss">${q.words.map((w) => `<li><span class="qz-gloss-jp" lang="ja">${esc(w[0])}</span>${w[1] ? ` <span class="qz-gloss-r">（${esc(w[1])}）</span>` : ""} — ${esc(glossMeaning(w))}</li>`).join("")}</ul>` : ""}
                </div>
            </article>`;
        }).join("");

        root.innerHTML = `
            <div class="mk-card">
                <div class="mk-review-top">
                    <div>
                        <span class="qz-badge">${esc(L(test.title))}</span>
                        <h1 class="mk-h1">${esc(t("mk.reviewTitle", null, lang))}</h1>
                    </div>
                    <div class="mk-review-actions">
                        ${Q.printButtonHtml(lang, "mk-print")}
                        <button type="button" class="btn btn-outline" id="mkBackResult"><i class="fa-solid fa-arrow-left"></i> ${esc(t("qz.backToResult", null, lang))}</button>
                    </div>
                </div>
                <div class="mk-tabs" role="tablist">
                    ${sections.map((s, i) => `<button type="button" role="tab" class="${i === view.reviewSection ? "active" : ""}" data-sec="${i}"><span lang="ja">${esc(s.name.ja)}</span></button>`).join("")}
                </div>
                <div class="qz-review-bar">
                    ${Q.langSwitchHtml(lang)}
                    <div class="qz-filter" role="group">
                        <button type="button" data-f="all" class="${view.filter === "all" ? "active" : ""}">${esc(t("qz.filter.all", null, lang))}</button>
                        <button type="button" data-f="wrong" class="${view.filter === "wrong" ? "active" : ""}">${esc(t("qz.filter.wrong", null, lang))}</button>
                    </div>
                </div>
                <div class="qz-review-list">${cards || `<p class="qz-empty">${esc(t("qz.allCorrect", null, lang))}</p>`}</div>
                <div class="qz-actions qz-actions-center">
                    ${view.reviewSection < sections.length - 1 ? `<button type="button" class="btn btn-primary" id="mkNextSec">${esc(t("mk.nextSectionBtn", null, lang))} <i class="fa-solid fa-arrow-right"></i></button>` : ""}
                </div>
            </div>`;

        root.querySelectorAll(".qz-lang-switch button").forEach((b) => b.addEventListener("click", () => { view.reviewLang = b.dataset.lang; showReview(attempt); }));
        root.querySelectorAll(".qz-filter button").forEach((b) => b.addEventListener("click", () => { view.filter = b.dataset.f; showReview(attempt); }));
        root.querySelectorAll(".mk-tabs button").forEach((b) => b.addEventListener("click", () => { view.reviewSection = parseInt(b.dataset.sec, 10); showReview(attempt); }));
        document.getElementById("mkBackResult").addEventListener("click", () => showResult(attempt));
        root.querySelector(".mk-print").addEventListener("click", () => printAttempt(attempt, lang, view.filter));
        const nextSec = document.getElementById("mkNextSec");
        if (nextSec) nextSec.addEventListener("click", () => { view.reviewSection++; showReview(attempt); window.scrollTo({ top: 0, behavior: "smooth" }); });
        root.querySelectorAll(".mk-replay").forEach((b) => b.addEventListener("click", () => {
            const it = sec.items.find((x) => x.qid === b.dataset.qid);
            if (it) playItemAudio(it.q);
        }));
    }

})();
