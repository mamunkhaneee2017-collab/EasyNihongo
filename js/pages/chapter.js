/* ==========================================
   CHAPTER (LESSON) PAGE
   ?level=n5&type=vocabulary&chapter=1

   One consolidated page for all three content
   types instead of three near-duplicates — a
   type -> renderer map handles the per-type
   card markup, while progress-bar / mark-as-
   learned / locked-state / prev-next-chapter
   chrome is written once and shared.
========================================== */

(function () {

    const params = new URLSearchParams(window.location.search);
    const level = (params.get("level") || "n5").toLowerCase();
    const type = (params.get("type") || "vocabulary").toLowerCase();
    const chapterNum = parseInt(params.get("chapter"), 10) || 1;

    const TYPE_LABELS = { vocabulary: "Vocabulary", grammar: "Grammar", kanji: "Kanji" };
    const TYPE_DATA = {
        vocabulary: typeof vocabularyData !== "undefined" ? vocabularyData : null,
        grammar: typeof grammarData !== "undefined" ? grammarData : null,
        kanji: typeof kanjiData !== "undefined" ? kanjiData : null
    };

    const label = TYPE_LABELS[type] || type;
    const dataSource = TYPE_DATA[type];
    const flat = dataSource && dataSource[level] ? flattenLevel(dataSource[level]) : { chapters: [], items: [] };
    const chapter = flat.chapters[chapterNum - 1];
    // ?chapter=N is the DATA position; the number shown and prev/next follow
    // the teaching order (data/content-helpers.js chapterOrder).
    const order = typeof chapterOrder === "function" && dataSource ? chapterOrder(dataSource[level]) : flat.chapters.map((_, n) => n);
    const shownPos = order.indexOf(chapterNum - 1);
    const chapterUrl = (pos) => `chapter.html?level=${level}&type=${type}&chapter=${order[pos] + 1}`;

    const badge = document.getElementById("chapterBadge");
    const title = document.getElementById("chapterTitle");
    const grid = document.getElementById("lessonItemsGrid");
    const backLink = document.getElementById("backToChaptersLink");

    // "N5 · শব্দভাণ্ডার": the type name follows the site language (nav.* keys).
    if (badge) {
        badge.textContent = `${level.toUpperCase()} · `;
        const typeSpan = document.createElement("span");
        typeSpan.textContent = label;
        if (["vocabulary", "grammar", "kanji"].includes(type)) typeSpan.dataset.i18n = "nav." + type;
        badge.appendChild(typeSpan);
    }
    if (backLink) backLink.href = `chapters.html?level=${level}&type=${type}`;

    if (!chapter) {
        if (title) title.textContent = "Chapter not found";
        if (grid) grid.innerHTML = `<p class="no-results">This chapter doesn't exist yet — check back soon.</p>`;
        document.getElementById("prevChapterBtn")?.setAttribute("hidden", "");
        document.getElementById("nextChapterBtn")?.setAttribute("hidden", "");
        return;
    }

    // Chapter title in the site language (data/chapter-titles-i18n.js).
    const localTitle = (lang) => (window.chapterTitle ? window.chapterTitle(chapter.title, lang) : chapter.title);

    // Chapter number shown as a pill beside the title ("Chapter 3",
    // "অধ্যায় ৩"…), following the site language (locales "chapter.numberLabel").
    function paintTitle(event) {
        if (!title) return;
        let lang = event && event.detail && event.detail.lang;
        if (!lang) {
            try { lang = localStorage.getItem("lang") || "en"; } catch (e) { lang = "en"; }
        }
        const dict = window[lang.toUpperCase() + "_STRINGS"] || {};
        const template = dict["chapter.numberLabel"] || (window.EN_STRINGS || {})["chapter.numberLabel"] || "Chapter {n}";
        title.innerHTML = `<span class="chapter-num-pill"></span><span class="chapter-title-text"></span>`;
        title.querySelector(".chapter-num-pill").textContent = template.split("{n}").join(window.localDigits ? window.localDigits(shownPos + 1, lang) : shownPos + 1);
        title.querySelector(".chapter-title-text").textContent = localTitle(lang);
    }
    paintTitle();
    document.addEventListener("i18n:change", paintTitle);
    document.title = `${chapter.title} | Easy Japanese`;

    /* ---------------- PARTS (long chapters) ----------------
       A beginner shouldn't face 85 words or 60 kanji at once, so a long
       vocabulary/kanji chapter is SHOWN in parts of ~20 words / ~12 kanji
       (?part=2). Display only: the data, chapter ids and the flat
       item_index used for saved progress are untouched. Short chapters
       (and grammar, max ~8 points) stay one page. The chapter quiz,
       flashcards and conversation/story sit on the last part, after the
       student has seen every item. */

    const PART_SIZE = { vocabulary: 20, kanji: 12 }[type] || 0;
    const SPLIT_OVER = { vocabulary: 30, kanji: 15 }[type] || Infinity;
    const partCount = PART_SIZE && chapter.itemCount > SPLIT_OVER ? Math.ceil(chapter.itemCount / PART_SIZE) : 1;
    const perPart = Math.ceil(chapter.itemCount / partCount);
    // ?item=<flat index> (e.g. coming back from a kanji's stroke-order page)
    // opens the part that holds that item.
    const itemParam = parseInt(params.get("item"), 10);
    let partNum = parseInt(params.get("part"), 10);
    if (!partNum && itemParam >= chapter.startIndex && itemParam <= chapter.endIndex) {
        partNum = Math.floor((itemParam - chapter.startIndex) / perPart) + 1;
    }
    partNum = Math.min(Math.max(partNum || 1, 1), partCount);
    const partStart = chapter.startIndex + (partNum - 1) * perPart;
    const partEnd = Math.min(chapter.endIndex, partStart + perPart - 1);
    const isLastPart = partNum === partCount;
    const partUrl = (n) => `chapter.html?level=${level}&type=${type}&chapter=${chapterNum}&part=${n}`;

    // Remember the last lesson opened, for the homepage's "Continue where
    // you left off" bar (js/continue-banner.js). Browser-only, so it also
    // works for guests.
    try {
        localStorage.setItem("enLastLesson", JSON.stringify({
            level, type, chapter: chapterNum, part: partNum, shown: shownPos + 1, title: chapter.title, at: Date.now()
        }));
    } catch (e) { /* storage blocked */ }

    // Registered before the painters below, so they see the new language.
    let uiLang = null;
    document.addEventListener("i18n:change", (e) => { uiLang = (e.detail && e.detail.lang) || uiLang; });

    function uiText(key, fallback, vars) {
        let lang = uiLang || "en";
        if (!uiLang) { try { lang = localStorage.getItem("lang") || "en"; } catch (e) { /* storage blocked */ } }
        const dict = window[lang.toUpperCase() + "_STRINGS"] || {};
        let s = dict[key] || (window.EN_STRINGS || {})[key] || fallback;
        Object.keys(vars || {}).forEach((k) => { s = s.split(`{${k}}`).join(window.localDigits ? window.localDigits(vars[k], lang) : vars[k]); });
        return s;
    }

    if (partCount > 1 && title) {
        const partsNav = document.createElement("nav");
        partsNav.className = "chapter-parts";
        title.insertAdjacentElement("afterend", partsNav);
        const paintParts = () => {
            const chips = Array.from({ length: partCount }, (_, i) => {
                const n = i + 1;
                const shownN = window.localDigits ? window.localDigits(n) : n;
                return n === partNum
                    ? `<span class="chapter-part-chip is-current" aria-current="page">${shownN}</span>`
                    : `<a class="chapter-part-chip" href="${partUrl(n)}">${shownN}</a>`;
            }).join("");
            partsNav.setAttribute("aria-label", uiText("chapter.partsAria", "Parts of this chapter"));
            partsNav.innerHTML = `<span class="chapter-part-label">${uiText("chapter.partLabel", "Part {n} of {total}", { n: partNum, total: partCount })}</span>${chips}`;
        };
        paintParts();
        document.addEventListener("i18n:change", paintParts);
    }

    /* ---------------- "IN THIS LESSON" SUMMARY ----------------
       A short box on part 1: how many words / grammar points / kanji and
       what they are, plus links to the other parts of the same lesson
       (vocabulary, grammar and kanji chapters share ids). Built from the
       data, so it stays right when content changes. */

    function summaryHtml() {
        const esc = (s) => String(s || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
        const items = flat.items.slice(chapter.startIndex, chapter.endIndex + 1);
        const n = chapter.itemCount;
        let lead = "";
        let chips = [];
        if (type === "vocabulary") {
            lead = uiText("chapter.summaryWords", "{n} new words, for example:", { n });
            chips = items.slice(0, 6).map((it) => it.word);
        } else if (type === "grammar") {
            lead = uiText("chapter.summaryGrammar", "{n} grammar points:", { n });
            chips = items.map((it) => it.pattern);
        } else if (type === "kanji") {
            lead = uiText("chapter.summaryKanji", "{n} kanji:", { n });
            chips = items.slice(0, 15).map((it) => it.char);
        }
        const more = chips.length < n && type !== "grammar" ? " …" : "";
        let html = `<h2 class="lesson-summary-title"><i class="fa-solid fa-list-check"></i> ${esc(uiText("chapter.summaryTitle", "In this lesson you will learn"))}</h2>`;
        // Teacher-written can-do goals (data/lesson-goals.js), N5 only for now.
        const goalSet = window.lessonGoals && window.lessonGoals[level] && window.lessonGoals[level][chapter.id];
        if (goalSet) {
            const goalLang = uiLang || (() => { try { return localStorage.getItem("lang") || "en"; } catch (e) { return "en"; } })();
            const goals = goalSet[goalLang] || goalSet.en;
            html += `<p class="lesson-goals-lead">${esc(uiText("chapter.goalsLead", "By the end of this lesson you can:"))}</p>
            <ul class="lesson-goals">${goals.map((g) => `<li><i class="fa-solid fa-check"></i> ${esc(g)}</li>`).join("")}</ul>`;
        }
        html += `
            <p class="lesson-summary-lead">${esc(lead)}</p>
            <div class="lesson-summary-chips" lang="ja">${chips.map((c) => `<span class="lesson-summary-chip">${esc(c)}</span>`).join("")}${more}</div>`;
        if (partCount > 1) {
            html += `<p class="lesson-summary-note">${esc(uiText("chapter.summaryParts", "Shown in {n} short parts — take them one at a time.", { n: partCount }))}</p>`;
        }
        const links = Object.keys(TYPE_DATA).filter((t) => t !== type && TYPE_DATA[t] && TYPE_DATA[t][level]).map((t) => {
            const other = flattenLevel(TYPE_DATA[t][level]);
            const pos = other.chapters.findIndex((c) => c.id === chapter.id);
            if (pos < 0) return "";
            const key = "chapter.summaryLink" + t.charAt(0).toUpperCase() + t.slice(1);
            return `<a class="lesson-summary-link" href="chapter.html?level=${level}&type=${t}&chapter=${pos + 1}">${esc(uiText(key, t + " ({n})", { n: other.chapters[pos].itemCount }))} <i class="fa-solid fa-arrow-right"></i></a>`;
        }).filter(Boolean);
        if (links.length) {
            html += `<p class="lesson-summary-also">${esc(uiText("chapter.summaryAlso", "Same lesson:"))} ${links.join(" ")}</p>`;
        }
        // Lesson 1 is written in hiragana/katakana only: point a student who
        // can't read kana yet to the kana lessons first.
        if (level === "n5" && shownPos === 0) {
            html += `<div class="kana-first-note"><i class="fa-solid fa-circle-info"></i>
                <div><p>${esc(uiText("chapter.kanaFirst", "Lessons 1–14 are written in hiragana and katakana. Can't read them yet? Learn them first — it takes about a week."))}</p>
                <a href="hiragana.html">${esc(uiText("nav.hiragana", "Hiragana"))} <i class="fa-solid fa-arrow-right"></i></a>
                <a href="katakana.html">${esc(uiText("nav.katakana", "Katakana"))} <i class="fa-solid fa-arrow-right"></i></a></div></div>`;
        }
        return html;
    }

    const lessonGrid = document.getElementById("lessonItemsGrid");
    if (partNum === 1 && lessonGrid) {
        const box = document.createElement("section");
        box.className = "lesson-summary";
        lessonGrid.insertAdjacentElement("beforebegin", box);
        const paintSummary = () => { box.innerHTML = summaryHtml(); };
        paintSummary();
        document.addEventListener("i18n:change", paintSummary);
    }

    /* ---------------- RENDERERS ---------------- */

    // Furigana convention: "reading" fields hold HIRAGANA, not romaji.
    // Words/patterns/examples that are already pure kana (hiragana or
    // katakana) carry no `reading` at all — a furigana gloss over kana
    // is redundant, exactly as real textbooks never gloss kana with
    // kana. Renderers below only print a reading span when one exists.

    function readingSpan(reading, className) {
        return reading ? `<span class="${className}">${reading}</span>` : "";
    }

    // Shared with the "Vocabulary by Subject" topic pages (js/vocab-card.js).
    const renderVocabularyItem = window.EasyNihongoVocabCard.renderVocabularyItem;

    function renderGrammarItem(item) {
        const connectionHtml = (item.connection || []).length
            ? `
            <div class="grammar-connection">
                <span class="section-label">接続 &middot; Connection</span>
                <ul>${item.connection.map((rule) => `<li>${rule}</li>`).join("")}</ul>
            </div>` : "";

        // Teacher's notes: usage nuance, common mistakes and comparisons
        // with similar patterns — each one bilingual like `meanings`.
        const notesHtml = (item.notes || []).length
            ? `
            <div class="grammar-notes">
                <span class="section-label">ポイント &middot; Notes</span>
                <ul>${item.notes.map((n) => `<li class="grammar-note" data-i18n-en="${escapeAttr(n.en)}" data-i18n-bn="${escapeAttr(n.bn)}" data-i18n-ne="${escapeAttr(n.ne || n.en)}">${n.en}</li>`).join("")}</ul>
            </div>` : "";

        const examplesHtml = (item.examples || []).map((ex) => `
            <div class="lesson-example">
                <div class="lesson-example-text">
                    <p class="example-jp">${ex.jp}</p>
                    ${ex.reading ? `<p class="example-reading">${ex.reading}</p>` : ""}
                    <p class="example-translation" data-i18n-en="${escapeAttr(ex.en)}" data-i18n-bn="${escapeAttr(ex.bn || ex.en)}" data-i18n-ne="${escapeAttr(ex.ne || ex.en)}">${ex.en}</p>
                </div>
                <button class="audio-btn" data-speak="${escapeAttr(ex.jp)}" title="Listen" data-i18n-title="learn.listen"><i class="fa-solid fa-volume-high"></i></button>
            </div>`).join("");

        return `
            <div class="lesson-item-main">
                <span class="lesson-word">${item.pattern}</span>
                ${readingSpan(item.reading, "lesson-reading")}
            </div>
            <p class="meaning" data-i18n-en="${escapeAttr(item.meanings.en)}" data-i18n-bn="${escapeAttr(item.meanings.bn)}" data-i18n-ne="${escapeAttr(item.meanings.ne || item.meanings.en)}">${item.meanings.en}</p>
            ${connectionHtml}
            ${notesHtml}
            ${examplesHtml}
            ${renderPractice(item.exercises)}`;
    }

    /* ---------------- GRAMMAR PRACTICE ----------------
       Each grammar point carries hand-written exercises with NEW
       sentences (not the examples above):
         { type: "fill",  jp (with ＿＿), reading?, choices[], answer, en, bn }
         { type: "order", parts[] (correct order), reading?, en, bn }
       The same data feeds the printed textbook, so the choice order
       is fixed in the data; only the order pieces are scrambled here. */

    function scramble(parts) {
        // Deterministic, and never the correct order: rotate by one,
        // then swap the first two. Pieces keep their correct index.
        const idx = parts.map((_, i) => i);
        const rotated = idx.slice(1).concat(idx[0]);
        if (rotated.length > 2) [rotated[0], rotated[1]] = [rotated[1], rotated[0]];
        return rotated;
    }

    function practiceAnswerHtml(ex, fullJp) {
        return `
            <div class="gp-answer" hidden>
                <p class="example-jp">${fullJp}</p>
                ${ex.reading ? `<p class="example-reading">${ex.reading.replace("＿＿", ex.type === "fill" ? ex.choices[ex.answer] : "")}</p>` : ""}
                <p class="example-translation" data-i18n-en="${escapeAttr(ex.en)}" data-i18n-bn="${escapeAttr(ex.bn || ex.en)}" data-i18n-ne="${escapeAttr(ex.ne || ex.en)}">${ex.en}</p>
            </div>`;
    }

    function renderPractice(exercises) {
        if (!(exercises || []).length) return "";
        const body = exercises.map((ex, n) => {
            if (ex.type === "fill") {
                const fullJp = ex.jp.replace("＿＿", ex.choices[ex.answer]);
                return `
                <div class="gp-ex" data-kind="fill">
                    <p class="gp-instr"><span class="gp-num">${n + 1}</span> <span data-i18n="practice.fill">Choose the correct answer.</span></p>
                    <p class="gp-q">${ex.jp.replace("＿＿", '<span class="gp-blank">＿＿</span>')}</p>
                    <div class="gp-choices">${ex.choices.map((c, i) => `<button type="button" class="gp-choice" data-ok="${i === ex.answer ? 1 : 0}">${c}</button>`).join("")}</div>
                    <p class="gp-feedback" aria-live="polite"></p>
                    ${practiceAnswerHtml(ex, fullJp)}
                </div>`;
            }
            if (ex.type === "order") {
                const fullJp = ex.parts.join("") + "。";
                return `
                <div class="gp-ex" data-kind="order" data-count="${ex.parts.length}" data-answers="${escapeAttr([ex.parts.join("")].concat(ex.alts || []).join("|"))}">
                    <p class="gp-instr"><span class="gp-num">${n + 1}</span> <span data-i18n="practice.order">Put the words in the correct order.</span></p>
                    <div class="gp-line" aria-live="polite"></div>
                    <div class="gp-pieces">${scramble(ex.parts).map((i) => `<button type="button" class="gp-piece" data-pos="${i}">${ex.parts[i]}</button>`).join("")}</div>
                    <button type="button" class="gp-reset" hidden><i class="fa-solid fa-rotate-left"></i> <span data-i18n="practice.reset">Try again</span></button>
                    <p class="gp-feedback" aria-live="polite"></p>
                    ${practiceAnswerHtml(ex, fullJp)}
                </div>`;
            }
            return "";
        }).join("");
        return `
            <details class="grammar-practice">
                <summary><i class="fa-solid fa-pen-to-square"></i> <span data-i18n="practice.title">練習 · Practice</span> <span class="gp-count">(${exercises.length})</span></summary>
                ${body}
            </details>`;
    }

    function practiceT(key, fallback) {
        const s = window.EasyNihongoI18n ? window.EasyNihongoI18n.t(key) : "";
        return s && s !== key ? s : fallback;
    }

    function revealPractice(box, ok) {
        const fb = box.querySelector(".gp-feedback");
        fb.textContent = ok ? practiceT("practice.correct", "Correct!") : practiceT("practice.wrong", "Not quite — here is the answer.");
        fb.className = "gp-feedback " + (ok ? "is-ok" : "is-wrong");
        box.querySelector(".gp-answer").hidden = false;
    }

    function initPractice(root) {
        if (!root) return;
        root.addEventListener("click", (e) => {
            const choice = e.target.closest(".gp-choice");
            if (choice) {
                const box = choice.closest(".gp-ex");
                if (box.dataset.done) return;
                box.dataset.done = "1";
                box.querySelectorAll(".gp-choice").forEach((b) => {
                    b.disabled = true;
                    if (b.dataset.ok === "1") b.classList.add("is-ok");
                });
                if (choice.dataset.ok !== "1") choice.classList.add("is-wrong");
                revealPractice(box, choice.dataset.ok === "1");
                return;
            }
            const piece = e.target.closest(".gp-piece");
            if (piece && !piece.disabled) {
                const box = piece.closest(".gp-ex");
                const line = box.querySelector(".gp-line");
                piece.disabled = true;
                const chip = document.createElement("span");
                chip.className = "gp-chip";
                chip.dataset.pos = piece.dataset.pos;
                chip.textContent = piece.textContent;
                line.appendChild(chip);
                box.querySelector(".gp-reset").hidden = false;
                const chips = [...line.querySelectorAll(".gp-chip")];
                if (chips.length === Number(box.dataset.count)) {
                    // Japanese word order is flexible: accept the main answer or any listed alternative.
                    const built = chips.map((c) => c.textContent).join("");
                    const ok = box.dataset.answers.split("|").includes(built);
                    line.classList.add(ok ? "is-ok" : "is-wrong");
                    revealPractice(box, ok);
                }
                return;
            }
            const reset = e.target.closest(".gp-reset");
            if (reset) {
                const box = reset.closest(".gp-ex");
                const line = box.querySelector(".gp-line");
                line.innerHTML = "";
                line.className = "gp-line";
                box.querySelectorAll(".gp-piece").forEach((b) => { b.disabled = false; });
                box.querySelector(".gp-answer").hidden = true;
                const fb = box.querySelector(".gp-feedback");
                fb.textContent = "";
                fb.className = "gp-feedback";
                reset.hidden = true;
            }
        });
    }

    function renderKanjiItem(item) {
        const examplesHtml = (item.examples || [])
            .map((ex) => `<li><span class="kanji-example-word">${ex.word}</span> ${ex.reading ? `<span class="kanji-example-reading">(${ex.reading})</span>` : ""} — <span class="kanji-example-meaning" data-i18n-en="${escapeAttr(ex.meanings.en)}" data-i18n-bn="${escapeAttr(ex.meanings.bn)}" data-i18n-ne="${escapeAttr(ex.meanings.ne || ex.meanings.en)}">${ex.meanings.en}</span></li>`)
            .join("");

        const sentence = item.exampleSentence;
        const sentenceHtml = sentence ? `
            <div class="lesson-example">
                <div class="lesson-example-text">
                    <p class="example-jp">${sentence.jp}</p>
                    ${sentence.reading ? `<p class="example-reading">${sentence.reading}</p>` : ""}
                    <p class="example-translation" data-i18n-en="${escapeAttr(sentence.meanings.en)}" data-i18n-bn="${escapeAttr(sentence.meanings.bn)}" data-i18n-ne="${escapeAttr(sentence.meanings.ne || sentence.meanings.en)}">${sentence.meanings.en}</p>
                </div>
                <button class="audio-btn" data-speak="${escapeAttr(sentence.jp)}" title="Listen" data-i18n-title="learn.listen"><i class="fa-solid fa-volume-high"></i></button>
            </div>` : "";

        return `
            <div class="lesson-item-main">
                <span class="lesson-word kanji-char-lg">${item.char}</span>
            </div>
            <div class="kanji-readings"><strong>On:</strong> ${item.on} &nbsp;&nbsp; <strong>Kun:</strong> ${item.kun}</div>
            <p class="meaning" data-i18n-en="${escapeAttr(item.meanings.en)}" data-i18n-bn="${escapeAttr(item.meanings.bn)}" data-i18n-ne="${escapeAttr(item.meanings.ne || item.meanings.en)}">${item.meanings.en}</p>
            <p class="kanji-stroke-count">${item.strokes} strokes</p>
            <a class="btn btn-outline kanji-stroke-link" href="character.html?type=kanji&level=${level}&char=${encodeURIComponent(item.char)}&chapter=${chapterNum}">
                <i class="fa-solid fa-pen-fancy"></i> View Stroke Order
            </a>
            ${examplesHtml ? `<ul class="kanji-examples">${examplesHtml}</ul>` : ""}
            ${sentenceHtml}`;
    }

    const RENDERERS = { vocabulary: renderVocabularyItem, grammar: renderGrammarItem, kanji: renderKanjiItem };

    // What each card's bottom-right audio button speaks (Web Speech API,
    // js/speech.js). Every example sentence now has its own audio button
    // too (added directly to each .lesson-example), so this card-level
    // button deliberately speaks something DIFFERENT from those — the
    // word/character/pattern itself in isolation, not a duplicate of
    // example #1. Grammar patterns go through patternSpeech (js/speech.js):
    // placeholders are dropped and a particle は is read as わ.
    function speakTextFor(item) {
        if (type === "vocabulary") return item.word;
        if (type === "kanji") return item.char;
        if (type === "grammar") {
            const sp = window.EasyNihongoSpeech;
            return sp && sp.patternSpeech ? sp.patternSpeech(item.pattern) : item.pattern.replace(/〜/g, "");
        }
        return "";
    }

    function escapeAttr(str) {
        return String(str || "").replace(/"/g, "&quot;");
    }

    /* ---------------- RENDER CARDS ---------------- */

    const renderItem = RENDERERS[type] || (() => "");

    if (grid) {
        grid.innerHTML = flat.items
            .slice(partStart, partEnd + 1)
            .map((item, i) => {
                const globalIndex = partStart + i;
                return `
                    <div class="lesson-item-card">
                        <button class="favorite-btn" data-index="${globalIndex}" title="Favorite" data-i18n-title="learn.favorite">
                            <i class="fa-regular fa-star"></i>
                        </button>
                        ${renderItem(item)}
                        <div class="card-actions">
                            <button class="learned-btn" data-index="${globalIndex}" title="Mark as Learned" data-i18n-title="learn.markLearned" data-i18n-aria="learn.markLearned">
                                <i class="fa-regular fa-circle-check"></i> <span data-i18n="learn.markLearned">Mark as Learned</span>
                            </button>
                            <button class="audio-btn" data-speak="${escapeAttr(speakTextFor(item))}" title="Listen" data-i18n-title="learn.listen">
                                <i class="fa-solid fa-volume-high"></i>
                            </button>
                        </div>
                    </div>`;
            })
            .join("");
        if (type === "grammar") initPractice(grid);
        markReviewItems();

        // Icon key for the phone list view, where the buttons show icons only
        // (shown by CSS only while the grid is in .compact-list).
        const legend = document.createElement("p");
        legend.className = "card-legend";
        legend.innerHTML = `<span><i class="fa-regular fa-circle-check"></i> <span data-i18n="learn.learned">Learned</span></span>
            <span><i class="fa-solid fa-volume-high"></i> <span data-i18n="learn.listen">Listen</span></span>
            <span><i class="fa-regular fa-star"></i> <span data-i18n="learn.favorite">Favorite</span></span>`;
        grid.insertAdjacentElement("beforebegin", legend);
    }

    // ?item=<flat index> (from the grammar contents page or a kanji's
    // stroke page): bring that card into view and mark it briefly.
    if (grid && itemParam >= partStart && itemParam <= partEnd) {
        const target = grid.querySelector(`.learned-btn[data-index="${itemParam}"]`);
        const card = target && target.closest(".lesson-item-card");
        if (card) {
            card.classList.add("is-target");
            setTimeout(() => card.scrollIntoView({ behavior: "smooth", block: "start" }), 300);
            setTimeout(() => card.classList.remove("is-target"), 3500);
        }
    }

    /* ---------------- REVIEW BADGE ----------------
       A word or grammar point already taught at a LOWER level gets a small
       "Review · first taught in N5" badge, so the student knows it's a
       refresher, not new material. Found at render time (no data field),
       so it stays right when content is added. Grammar patterns compare
       without 〜 and bracketed notes: 〜まま (N4) = 〜まま (N3). */

    function markReviewItems() {
        if (type !== "vocabulary" && type !== "grammar") return;
        const order = ["n5", "n4", "n3", "n2", "n1"];
        const lower = order.slice(0, order.indexOf(level));
        if (!lower.length) return;
        const keyOf = type === "vocabulary"
            ? (it) => `${it.word}|${it.reading || ""}`
            : (it) => it.pattern.replace(/（[^）]*）|\([^)]*\)/g, "").replace(/[〜～\s]/g, "");
        const firstLevel = new Map();
        lower.forEach((lv) => {
            ((dataSource[lv] || {}).chapters || []).forEach((ch) => (ch.items || []).forEach((it) => {
                const k = keyOf(it);
                if (!firstLevel.has(k)) firstLevel.set(k, lv);
            }));
        });
        const cards = grid.querySelectorAll(".lesson-item-card");
        flat.items.slice(partStart, partEnd + 1).forEach((item, i) => {
            const lv = firstLevel.get(keyOf(item));
            const main = lv && cards[i] && cards[i].querySelector(".lesson-item-main");
            if (!main) return;
            const badge = document.createElement("span");
            badge.className = "review-badge";
            badge.dataset.level = lv.toUpperCase();
            main.appendChild(badge);
        });
        const paintBadges = () => grid.querySelectorAll(".review-badge").forEach((b) => {
            b.textContent = uiText("chapter.reviewBadge", "Review · first taught in {level}", { level: b.dataset.level });
        });
        paintBadges();
        document.addEventListener("i18n:change", paintBadges);
    }

    /* ---------------- REFERENCE CHARTS ---------------- */

    // Textbook-style charts (data/grammar/grammar-charts-n*.js) keyed by
    // chapter id, drawn by js/grammar-charts.js above the cards on grammar
    // and vocabulary pages, each chart on the page its `page` field names.
    // Translated bits (.gc-tr) are swapped by
    // applyContentLang.
    (function renderCharts() {
        if (partNum !== 1) return; // reference charts open the chapter, once
        const charts = type !== "kanji" && window.grammarCharts && window.grammarCharts[level] && window.grammarCharts[level][chapter.id];
        if (!grid || !window.EasyNihongoCharts || !Array.isArray(charts)) return;
        // Each chart names its page ("vocabulary" or "grammar"); one without
        // a page shows on both.
        const shown = charts.filter((c) => !c.page || c.page === type);
        if (!shown.length) return;
        const section = document.createElement("section");
        section.className = "grammar-charts";
        section.innerHTML = `
            <h2 class="gc-section-title"><i class="fa-solid fa-chart-simple"></i> <span data-i18n="charts.heading">Reference charts</span></h2>
            ${window.EasyNihongoCharts.render(shown)}`;
        grid.parentNode.insertBefore(section, grid);
    })();

    /* ---------------- RELATED ONOMATOPOEIA (js/onomatopoeia-related.js) ---------------- */

    if (type !== "kanji" && isLastPart && window.EasyNihongoOnoRelated) {
        window.EasyNihongoOnoRelated.mount("chapter", level + ":" + chapter.id, document.getElementById("conversationStorySection"));
    }

    /* ---------------- AUDIO (Web Speech API) ---------------- */

    const speechSupported = window.EasyNihongoSpeech && window.EasyNihongoSpeech.isSupported();
    document.querySelectorAll(".audio-btn").forEach((button) => {
        if (!speechSupported) {
            button.disabled = true;
            button.title = "Audio not supported in this browser";
            return;
        }
        button.addEventListener("click", () => {
            window.EasyNihongoSpeech.speak(button.dataset.speak);
        });
    });

    /* ---------------- FAVORITE (STAR) ---------------- */

    document.querySelectorAll(".favorite-btn").forEach((button) => {
        button.addEventListener("click", () => {
            fetch("/api/progress/favorite", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                credentials: "same-origin",
                body: JSON.stringify({ contentType: type, level, itemIndex: button.dataset.index })
            })
                .then(async (res) => {
                    if (!res.ok) throw Object.assign(new Error("request failed"), { status: res.status });
                    const data = await res.json();
                    button.classList.toggle("active", data.favorited);
                })
                .catch((err) => {
                    window.EasyNihongoSaveFailed ? window.EasyNihongoSaveFailed(err, "learn.loginFavorites") : alert(err.message);
                });
        });
    });

    fetch(`/api/progress/favorites?contentType=${type}&level=${level}`, { credentials: "same-origin" })
        .then((res) => (res.ok ? res.json() : null))
        .then((data) => {
            if (!data) return;
            data.itemIndexes.forEach((index) => {
                const button = document.querySelector(`.favorite-btn[data-index="${index}"]`);
                if (button) button.classList.add("active");
            });
        })
        .catch(() => {});

    /* ---------------- CONVERSATION & SHORT STORIES ---------------- */

    // Shown on both the vocabulary and grammar page for a chapter (not
    // kanji) — same underlying data, looked up by the stable chapter
    // `id` slug (shared across vocabulary-data.js, grammar-data.js,
    // conversations-data.js and stories-data.js) rather than position,
    // so it keeps working if chapters are ever reordered.
    function renderConversationAndStories() {
        const section = document.getElementById("conversationStorySection");
        if (!section || !isLastPart || (type !== "vocabulary" && type !== "grammar")) return;

        const convChapter = (typeof conversationsData !== "undefined" && conversationsData[level])
            ? conversationsData[level].chapters.find((c) => c.id === chapter.id) : null;
        const storyChapter = (typeof storiesData !== "undefined" && storiesData[level])
            ? storiesData[level].chapters.find((c) => c.id === chapter.id) : null;

        if (!convChapter && !storyChapter) return;

        // Kana-only lessons are written with spaces between phrases; wrap
        // those lines only at spaces / sentence ends (.jp-spaced).
        const convSpaced = !!convChapter && convChapter.conversation.lines.some((l) => l.jp.includes(" "));
        const conversationHtml = convChapter ? `
            <div class="conversation-block">
                <h3 class="conversation-title">${convChapter.conversation.title}</h3>
                ${listenBar(true)}
                <div class="conversation-lines">
                    ${convChapter.conversation.lines.map((line) => `
                        <div class="conversation-line listen-unit" data-say="${escapeAttr(line.jp)}">
                            <span class="conversation-speaker">${line.speaker} ${lineAudioBtn()}</span>
                            <p class="conversation-jp${convSpaced ? " jp-spaced" : ""}">${line.jp}</p>
                            ${line.reading ? `<p class="conversation-reading">${line.reading}</p>` : ""}
                            <p class="conversation-translation" data-i18n-en="${escapeAttr(line.en)}" data-i18n-bn="${escapeAttr(line.bn)}" data-i18n-ne="${escapeAttr(line.ne || line.en)}">${line.en}</p>
                        </div>`).join("")}
                </div>
            </div>` : "";

        const storiesHtml = storyChapter ? storyChapter.stories.map((story) => `
            <div class="story-block">
                <h3 class="story-title">${story.title}</h3>
                ${listenBar(false)}
                ${story.paragraphs.map((p) => `
                    <div class="story-paragraph listen-unit" data-say="${escapeAttr(p.jp)}">
                        ${lineAudioBtn()}
                        <p class="story-jp${story.paragraphs.some((x) => x.jp.includes(" ")) ? " jp-spaced" : ""}">${p.jp}</p>
                        ${p.reading ? `<p class="story-reading">${p.reading}</p>` : ""}
                        <p class="story-translation" data-i18n-en="${escapeAttr(p.en)}" data-i18n-bn="${escapeAttr(p.bn)}" data-i18n-ne="${escapeAttr(p.ne || p.en)}">${p.en}</p>
                    </div>`).join("")}
            </div>`).join("") : "";

        section.innerHTML = `
            <h2 class="section-title" data-i18n="chapter.convStoriesTitle">${uiText("chapter.convStoriesTitle", "Conversation &amp; Short Stories")}</h2>
            ${conversationHtml}
            ${storiesHtml}`;
        section.hidden = false;
        initListening(section);
    }

    /* ---------------- LISTEN / SHADOWING (conversation & stories) ----------------
       "Listen to all" reads every line in turn and highlights it. "Shadowing"
       does the same but pauses after each line for about as long as the line
       took, so the student can say it aloud (a speaking drill). Each line also
       has its own small speaker button. Uses js/speech.js. */

    function listenBar(withShadow) {
        if (!window.EasyNihongoSpeech || !window.EasyNihongoSpeech.isSupported()) return "";
        return `<div class="listen-bar">
            <button type="button" class="listen-btn" data-mode="play"><i class="fa-solid fa-play"></i> <span data-i18n="listen.playAll">${uiText("listen.playAll", "Listen to all")}</span></button>
            ${withShadow ? `<button type="button" class="listen-btn" data-mode="shadow"><i class="fa-solid fa-microphone"></i> <span data-i18n="listen.shadow">${uiText("listen.shadow", "Shadowing")}</span></button>` : ""}
            <button type="button" class="listen-stop" hidden><i class="fa-solid fa-stop"></i> <span data-i18n="listen.stop">${uiText("listen.stop", "Stop")}</span></button>
            <p class="listen-hint" hidden data-i18n="listen.shadowHint">${uiText("listen.shadowHint", "After each line, say it aloud in the pause — copy the speed and the tone.")}</p>
        </div>`;
    }

    function lineAudioBtn() {
        if (!window.EasyNihongoSpeech || !window.EasyNihongoSpeech.isSupported()) return "";
        return `<button type="button" class="line-audio-btn" title="Listen" data-i18n-title="learn.listen" data-i18n-aria="learn.listen"><i class="fa-solid fa-volume-high"></i></button>`;
    }

    function initListening(section) {
        const speech = window.EasyNihongoSpeech;
        if (!speech || !speech.isSupported()) return;
        let run = 0;            // bumped on every start/stop, so old callbacks give up
        let activeBar = null;
        // Spaces stay: js/speech.js uses them to read は/へ particles right.
        const sayText = (unit) => unit.dataset.say || "";

        function clearState() {
            section.querySelectorAll(".listen-unit.is-speaking").forEach((u) => u.classList.remove("is-speaking"));
            if (activeBar) {
                activeBar.querySelectorAll(".listen-btn").forEach((b) => { b.hidden = false; });
                activeBar.querySelector(".listen-stop").hidden = true;
                activeBar.querySelector(".listen-hint").hidden = true;
            }
            activeBar = null;
        }

        function stopAll() {
            run++;
            speech.stop();
            clearState();
        }

        function playUnits(units, mode, bar) {
            stopAll();
            const myRun = run;
            activeBar = bar;
            bar.querySelectorAll(".listen-btn").forEach((b) => { b.hidden = true; });
            bar.querySelector(".listen-stop").hidden = false;
            bar.querySelector(".listen-hint").hidden = mode !== "shadow";
            let i = 0;
            const next = () => {
                if (myRun !== run) return;
                section.querySelectorAll(".listen-unit.is-speaking").forEach((u) => u.classList.remove("is-speaking"));
                if (i >= units.length) { clearState(); return; }
                const unit = units[i++];
                unit.classList.add("is-speaking");
                unit.scrollIntoView({ block: "nearest", behavior: "smooth" });
                const started = Date.now();
                speech.speak(sayText(unit), {
                    onEnd: () => {
                        if (myRun !== run) return;
                        const took = Date.now() - started;
                        const gap = mode === "shadow" ? Math.max(1500, Math.round(took * 1.2) + 500) : 500;
                        setTimeout(next, gap);
                    }
                });
            };
            next();
        }

        section.querySelectorAll(".listen-bar").forEach((bar) => {
            const block = bar.closest(".conversation-block, .story-block");
            const units = Array.from(block.querySelectorAll(".listen-unit"));
            bar.querySelectorAll(".listen-btn").forEach((b) => b.addEventListener("click", () => playUnits(units, b.dataset.mode, bar)));
            bar.querySelector(".listen-stop").addEventListener("click", stopAll);
        });

        section.querySelectorAll(".line-audio-btn").forEach((b) => b.addEventListener("click", (e) => {
            e.stopPropagation();
            stopAll();
            speech.speak(sayText(b.closest(".listen-unit")));
        }));
    }

    renderConversationAndStories();

    /* ---------------- CHAPTER QUIZ (js/quiz-engine.js) ---------------- */

    // 10 random 4-option questions generated from this chapter's own
    // items, optional timer — a new set every time it's opened.
    // On an earlier part, say where the quiz is instead.
    if (!isLastPart) {
        const quizSection = document.getElementById("chapterQuizSection");
        if (quizSection) {
            const paintHint = () => {
                quizSection.innerHTML = `<p class="chapter-part-hint"><i class="fa-solid fa-circle-info"></i> ${uiText("chapter.quizOnLastPart", "The chapter quiz and flashcards are on the last part ({total}).", { total: partCount })}</p>`;
            };
            paintHint();
            quizSection.hidden = false;
            document.addEventListener("i18n:change", paintHint);
        }
    }

    // "Complete chapter" box (painted further down, once progress loads).
    const completedSet = new Set();
    let signedIn = null;
    let completeBox = null;
    if (isLastPart && chapter.itemCount > 0) {
        const quizSection = document.getElementById("chapterQuizSection");
        if (quizSection) {
            completeBox = document.createElement("div");
            completeBox.className = "chapter-complete-box";
            completeBox.hidden = true;
            quizSection.insertAdjacentElement("afterend", completeBox);
        }
    }

    if (isLastPart && window.EasyNihongoQuiz && chapter.itemCount > 0) {
        const quiz = window.EasyNihongoQuiz;
        const repaint = quiz.renderCta(document.getElementById("chapterQuizSection"), {
            key: `chapter:${type}:${level}:${chapterNum}`,
            // After the quiz closes, the complete box may unlock.
            onStart: () => quiz.openChapterQuiz(type, level, chapterNum, localTitle(), () => { if (repaint) repaint(); paintComplete(); })
        });
    }

    /* ---------------- FLASHCARD REVIEW (js/srs.js) ---------------- */

    // Same call-to-action box as the quiz above; links into the review
    // page preset to this chapter. Counts come from the browser-stored
    // schedule (localStorage), so they show for guests too.
    const reviewSection = document.getElementById("chapterReviewSection");
    if (reviewSection && isLastPart && window.EasyNihongoSRS && chapter.itemCount > 0) {
        const SRS = window.EasyNihongoSRS;
        const ids = flat.items.slice(chapter.startIndex, chapter.endIndex + 1).map((item) => SRS.cardId(type, level, item));
        const tr = (key, vars) => (window.EasyNihongoQuiz ? window.EasyNihongoQuiz.t(key, vars) : key);
        const paintReview = () => {
            const st = SRS.stats(ids);
            reviewSection.innerHTML = `
                <div class="qz-cta">
                    <div class="qz-cta-icon"><i class="fa-solid fa-layer-group"></i></div>
                    <div class="qz-cta-text">
                        <h2>${tr("srs.cta.title")}</h2>
                        <p>${tr("srs.cta.desc")}</p>
                        <p class="qz-cta-best"><i class="fa-solid fa-chart-simple"></i> ${tr("srs.cta.stats", { seen: st.seen, total: st.total, due: st.due })}</p>
                    </div>
                    <a class="btn btn-primary qz-cta-btn" href="review.html?level=${level}&type=${type}&chapter=${chapterNum}"><i class="fa-solid fa-layer-group"></i> ${tr("srs.cta.button")}</a>
                </div>`;
        };
        paintReview();
        reviewSection.hidden = false;
        document.addEventListener("i18n:change", paintReview);
    }

    /* ---------------- CARDS / LIST VIEW (vocabulary only) ---------------- */

    if (type === "vocabulary" && window.EasyNihongoVocabView) {
        window.EasyNihongoVocabView.init(grid, document.querySelector(".chapter-hero-top"));
    }

    /* ---------------- MARK AS LEARNED ---------------- */

    function setLearnedButtonState(button, learned) {
        button.classList.toggle("active", learned);
        const key = learned ? "learn.learned" : "learn.markLearned";
        const text = window.EasyNihongoI18n ? window.EasyNihongoI18n.t(key) : (learned ? "Learned" : "Mark as Learned");
        button.innerHTML = `<i class="${learned ? "fa-solid" : "fa-regular"} fa-circle-check"></i> <span data-i18n="${key}"></span>`;
        button.querySelector("span").textContent = text;
        // The phone list view hides the label, so the tooltip/aria keep the meaning.
        button.title = text;
        button.setAttribute("aria-label", text);
        button.dataset.i18nTitle = key;
        button.dataset.i18nAria = key;
    }

    document.querySelectorAll(".learned-btn").forEach((button) => {
        button.addEventListener("click", () => {
            fetch("/api/progress/complete", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                credentials: "same-origin",
                body: JSON.stringify({ contentType: type, level, itemIndex: button.dataset.index })
            })
                .then(async (res) => {
                    if (!res.ok) throw Object.assign(new Error("request failed"), { status: res.status });
                    const data = await res.json();
                    setLearnedButtonState(button, data.completed);
                    const idx = Number(button.dataset.index);
                    if (data.completed) completedSet.add(idx); else completedSet.delete(idx);
                    paintComplete();
                })
                .catch((err) => {
                    window.EasyNihongoSaveFailed ? window.EasyNihongoSaveFailed(err, "learn.loginLearned") : alert(err.message);
                });
        });
    });

    // Lessons are open to everyone; a guest (401 here) gets one quiet line
    // under the title saying an account saves progress.
    function showGuestHint() {
        const top = document.querySelector(".chapter-hero .back-to-chapters");
        if (!top || document.querySelector(".guest-save-hint")) return;
        const hint = document.createElement("p");
        hint.className = "guest-save-hint";
        const paint = () => {
            hint.innerHTML = `<i class="fa-regular fa-bookmark"></i> <a href="login.html?redirect=${encodeURIComponent(location.pathname.split("/").pop() + location.search)}"></a>`;
            hint.querySelector("a").textContent = uiText("learn.loginLearned", "Log in to save your learning progress.");
        };
        paint();
        document.addEventListener("i18n:change", paint);
        top.parentNode.appendChild(hint);
    }

    fetch(`/api/progress/completed?contentType=${type}&level=${level}`, { credentials: "same-origin" })
        .then((res) => {
            if (res.status === 401) { showGuestHint(); signedIn = false; paintComplete(); }
            return res.ok ? res.json() : null;
        })
        .then((data) => {
            if (!data) return;
            signedIn = true;
            data.itemIndexes.forEach((index) => {
                completedSet.add(index);
                const button = document.querySelector(`.learned-btn[data-index="${index}"]`);
                if (button) setLearnedButtonState(button, true);
            });
            paintComplete();
        })
        .catch(() => {});

    /* ---------------- COMPLETE THE WHOLE CHAPTER ----------------
       On the last part, under the quiz: one button marks every item of the
       chapter as learned (POST /api/progress/complete-chapter). It unlocks
       only after the student scores PASS_PERCENT (80%) or more on this
       chapter's quiz, so "complete" means the chapter was really learned.
       Guests see a line asking them to log in. */

    function paintComplete() {
        const box = completeBox;
        if (!box || signedIn === null) return;
        const Q = window.EasyNihongoQuiz;
        const pass = Q ? Q.PASS_PERCENT : 80;
        const best = Q ? Q.bestFor(`chapter:${type}:${level}:${chapterNum}`) : -1;
        let done = 0;
        for (let i = chapter.startIndex; i <= chapter.endIndex; i++) if (completedSet.has(i)) done++;
        const allDone = done === chapter.itemCount;
        const n = (v) => (window.localDigits ? window.localDigits(v) : v);
        let body;
        if (!signedIn) {
            body = `<p>${uiText("complete.guest", "Log in to mark this chapter as complete and save your progress.")}</p>
                <a class="btn btn-primary complete-btn" href="login.html?redirect=${encodeURIComponent(location.pathname.split("/").pop() + location.search)}"><i class="fa-solid fa-right-to-bracket"></i> ${uiText("nav.login", "Log in")}</a>`;
        } else if (allDone) {
            body = `<p class="complete-done"><i class="fa-solid fa-circle-check"></i> ${uiText("complete.done", "Chapter complete — every item is marked as learned.")}</p>`;
        } else if (best >= pass) {
            body = `<p>${uiText("complete.ready", "You passed the quiz ({best}%). Mark all {total} items of this chapter as learned?", { best: n(best), total: n(chapter.itemCount), unit: type === "vocabulary" ? uiText("lv.words", "words").toLowerCase() : type === "kanji" ? uiText("lv.kanji", "kanji") : uiText("grammarPage.stat.points", "grammar points").toLowerCase() })}</p>
                <button type="button" class="btn btn-primary complete-btn"><i class="fa-solid fa-flag-checkered"></i> ${uiText("complete.button", "Complete chapter")}</button>`;
        } else {
            body = `<p>${uiText("complete.locked", "Score {pass}% or more on the chapter quiz above to complete this chapter.", { pass: n(pass) })}${best >= 0 ? " " + uiText("complete.best", "Your best: {best}%.", { best: n(best) }) : ""}</p>
                <button type="button" class="btn complete-btn" disabled><i class="fa-solid fa-lock"></i> ${uiText("complete.button", "Complete chapter")}</button>`;
        }
        box.className = "chapter-complete-box" + (allDone && signedIn ? " is-done" : "");
        box.innerHTML = `<div class="chapter-complete-icon"><i class="fa-solid ${allDone && signedIn ? "fa-trophy" : "fa-flag-checkered"}"></i></div>
            <div class="chapter-complete-text"><h3>${allDone && signedIn ? uiText("complete.doneTitle", "Well done!") : uiText("complete.title", "Finish this chapter")}</h3>${body}</div>`;
        box.hidden = false;
        const btn = box.querySelector("button.complete-btn:not([disabled])");
        if (btn) btn.addEventListener("click", completeChapter);
    }

    function completeChapter() {
        const btn = completeBox.querySelector("button.complete-btn");
        if (btn) btn.disabled = true;
        fetch("/api/progress/complete-chapter", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            credentials: "same-origin",
            body: JSON.stringify({ contentType: type, level, chapter: chapterNum })
        })
            .then(async (res) => {
                if (!res.ok) throw Object.assign(new Error("request failed"), { status: res.status });
                for (let i = chapter.startIndex; i <= chapter.endIndex; i++) {
                    completedSet.add(i);
                    const b = document.querySelector(`.learned-btn[data-index="${i}"]`);
                    if (b) setLearnedButtonState(b, true);
                }
                paintComplete();
            })
            .catch((err) => {
                if (btn) btn.disabled = false;
                window.EasyNihongoSaveFailed ? window.EasyNihongoSaveFailed(err, "learn.loginLearned") : alert(err.message);
            });
    }

    if (completeBox) document.addEventListener("i18n:change", paintComplete);

    /* ---------------- CONTENT LANGUAGE ---------------- */

    // Content language follows the navbar language only (the in-page
    // EN/বাং toggle was removed): bn → Bangla; ne → Nepali (English where a
    // level has no Nepali yet); en and ja → English.
    const contentLangFor = (lang) => (lang === "bn" || lang === "ne" ? lang : "en");
    function applyContentLang(event) {
        let lang = event && event.detail && event.detail.lang;
        if (!lang) { try { lang = localStorage.getItem("lang") || "en"; } catch (e) { lang = "en"; } }
        const cl = contentLangFor(lang);
        document.querySelectorAll(".meaning[data-i18n-en], .grammar-note[data-i18n-en], .example-translation[data-i18n-en], .conversation-translation[data-i18n-en], .story-translation[data-i18n-en], .kanji-example-meaning[data-i18n-en], .gc-tr[data-i18n-en]").forEach((el) => {
            el.textContent = (cl === "bn" && el.dataset.i18nBn) || (cl === "ne" && el.dataset.i18nNe) || el.dataset.i18nEn;
        });
    }
    try { localStorage.removeItem("contentLang"); } catch (e) { /* storage blocked */ }
    document.getElementById("langToggleBtn")?.remove();
    applyContentLang();
    document.addEventListener("i18n:change", applyContentLang);

    /* ---------------- PREV / NEXT CHAPTER ---------------- */

    const prevBtn = document.getElementById("prevChapterBtn");
    const nextBtn = document.getElementById("nextChapterBtn");

    // Inside a split chapter the buttons step through its parts first.
    const relabel = (btn, key, text) => {
        const span = btn.querySelector("span");
        if (span) { span.dataset.i18n = key; span.textContent = text; }
    };

    if (prevBtn && partNum > 1) {
        prevBtn.href = partUrl(partNum - 1);
        relabel(prevBtn, "chapter.prevPart", "Previous Part");
    } else if (prevBtn) {
        if (shownPos > 0) {
            prevBtn.href = chapterUrl(shownPos - 1);
        } else {
            prevBtn.classList.add("disabled");
            prevBtn.setAttribute("aria-disabled", "true");
            prevBtn.addEventListener("click", (e) => e.preventDefault());
        }
    }

    if (nextBtn && !isLastPart) {
        nextBtn.href = partUrl(partNum + 1);
        relabel(nextBtn, "chapter.nextPart", "Next Part");
    } else if (nextBtn) {
        if (shownPos < order.length - 1) {
            nextBtn.href = chapterUrl(shownPos + 1);
        } else {
            // Last chapter of the level: point to the JLPT mock tests.
            nextBtn.href = "quiz.html#mock";
            relabel(nextBtn, "chapter.nextMock", "Now take the mock test");
        }
    }

})();
