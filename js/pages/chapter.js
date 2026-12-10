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

    const badge = document.getElementById("chapterBadge");
    const title = document.getElementById("chapterTitle");
    const grid = document.getElementById("lessonItemsGrid");
    const backLink = document.getElementById("backToChaptersLink");

    if (badge) badge.textContent = `${level.toUpperCase()} · ${label}`;
    if (backLink) backLink.href = `chapters.html?level=${level}&type=${type}`;

    if (!chapter) {
        if (title) title.textContent = "Chapter not found";
        if (grid) grid.innerHTML = `<p class="no-results">This chapter doesn't exist yet — check back soon.</p>`;
        document.getElementById("prevChapterBtn")?.setAttribute("hidden", "");
        document.getElementById("nextChapterBtn")?.setAttribute("hidden", "");
        return;
    }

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
        title.querySelector(".chapter-num-pill").textContent = template.split("{n}").join(chapterNum);
        title.querySelector(".chapter-title-text").textContent = chapter.title;
    }
    paintTitle();
    document.addEventListener("i18n:change", paintTitle);
    document.title = `${chapter.title} | Easy Japanese`;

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
    // example #1. Grammar patterns contain 〜 placeholders that read
    // oddly aloud, so those are stripped before speaking.
    function speakTextFor(item) {
        if (type === "vocabulary") return item.word;
        if (type === "kanji") return item.char;
        if (type === "grammar") return item.pattern.replace(/〜/g, "");
        return "";
    }

    function escapeAttr(str) {
        return String(str || "").replace(/"/g, "&quot;");
    }

    /* ---------------- RENDER CARDS ---------------- */

    const renderItem = RENDERERS[type] || (() => "");

    if (grid) {
        grid.innerHTML = flat.items
            .slice(chapter.startIndex, chapter.endIndex + 1)
            .map((item, i) => {
                const globalIndex = chapter.startIndex + i;
                return `
                    <div class="lesson-item-card">
                        <button class="favorite-btn" data-index="${globalIndex}" title="Favorite" data-i18n-title="learn.favorite">
                            <i class="fa-regular fa-star"></i>
                        </button>
                        ${renderItem(item)}
                        <div class="card-actions">
                            <button class="learned-btn" data-index="${globalIndex}">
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
    }

    /* ---------------- REFERENCE CHARTS ---------------- */

    // Textbook-style charts (data/grammar/grammar-charts-n*.js) keyed by
    // chapter id. Shown above the cards on grammar and vocabulary pages.
    // Translated bits carry data-i18n-* and are swapped by applyContentLang.
    function renderCharts() {
        const charts = type !== "kanji" && window.grammarCharts && window.grammarCharts[level] && window.grammarCharts[level][chapter.id];
        if (!grid || !Array.isArray(charts) || !charts.length) return;

        const esc = (s) => String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
        // {漢字|かな} → ruby, [[x]] → highlight
        const jpHtml = (s) => esc(s)
            .replace(/\{([^{}|]+)\|([^{}]+)\}/g, "<ruby>$1<rt>$2</rt></ruby>")
            .replace(/\[\[(.+?)\]\]/g, '<mark class="gc-hl">$1</mark>');
        const tr = (o, tag = "span", cls = "") => o
            ? `<${tag} class="gc-tr ${cls}" data-i18n-en="${esc(o.en)}" data-i18n-bn="${esc(o.bn || "")}" data-i18n-ne="${esc(o.ne || "")}">${esc(o.en)}</${tag}>`
            : "";
        const cell = (c) => {
            if (c == null || c === "") return "";
            if (typeof c === "string") return `<span class="gc-jp" lang="ja">${jpHtml(c)}</span>`;
            if (c.jp) return `<span class="gc-jp" lang="ja">${jpHtml(c.jp)}</span>${tr(c, "small", "gc-sub")}`;
            return tr(c);
        };
        const plainJp = (s) => String(s || "").replace(/\{([^{}|]+)\|[^{}]+\}/g, "$1").replace(/\[\[|\]\]/g, "");

        const table = (t) => {
            const width = t.cols.length;
            const head = t.cols.map((c) => `<th scope="col">${cell(c)}</th>`).join("");
            const body = t.rows.map((r) => Array.isArray(r)
                ? `<tr>${r.map((c, i) => i === 0 && r[0] !== "" && typeof c === "object" && !Array.isArray(c) ? `<th scope="row">${cell(c)}</th>` : `<td>${cell(c)}</td>`).join("")}</tr>`
                : `<tr class="gc-section"><th colspan="${width}" scope="rowgroup">${cell(r.section)}</th></tr>`).join("");
            return `
                <figure class="gc-table-wrap">
                    ${t.caption ? `<figcaption>${tr(t.caption)}</figcaption>` : ""}
                    <div class="gc-scroll" tabindex="0"><table class="gc-table"><thead><tr>${head}</tr></thead><tbody>${body}</tbody></table></div>
                </figure>`;
        };

        const chartHtml = (c, i) => `
            <details class="gc-chart"${i === 0 ? " open" : ""}>
                <summary>
                    <span class="gc-icon"><i class="fa-solid ${esc(c.icon || "fa-table")}"></i></span>
                    <span class="gc-heading">
                        <span class="gc-jp-title" lang="ja">${jpHtml(c.jp)}</span>
                        ${tr(c.title, "span", "gc-title")}
                    </span>
                    <i class="fa-solid fa-chevron-down gc-chevron" aria-hidden="true"></i>
                </summary>
                <div class="gc-body">
                    ${c.def ? `<div class="gc-box gc-def"><h4><i class="fa-solid fa-book-open"></i> <span data-i18n="charts.definition">Definition</span></h4>${tr(c.def, "p")}</div>` : ""}
                    ${c.points && c.points.length ? `<div class="gc-box gc-points"><h4><i class="fa-solid fa-list-check"></i> <span data-i18n="charts.howItWorks">How it works</span></h4><ul>${c.points.map((p) => tr(p, "li")).join("")}</ul></div>` : ""}
                    ${c.usage && c.usage.length ? `<div class="gc-box gc-usage"><h4><i class="fa-solid fa-user-group"></i> <span data-i18n="charts.usage">When &amp; with whom</span></h4><ul>${c.usage.map((p) => tr(p, "li")).join("")}</ul></div>` : ""}
                    ${(c.tables || []).map(table).join("")}
                    ${c.examples && c.examples.length ? `
                        <div class="gc-box gc-examples"><h4><i class="fa-solid fa-comment-dots"></i> <span data-i18n="charts.examples">Examples</span></h4>
                        <ul>${c.examples.map((ex) => `
                            <li>
                                <div class="gc-ex-line">
                                    <span class="gc-ex-jp" lang="ja">${jpHtml(ex.jp)}</span>
                                    <button class="audio-btn gc-audio" data-speak="${escapeAttr(plainJp(ex.jp))}" title="Listen" data-i18n-title="learn.listen"><i class="fa-solid fa-volume-high"></i></button>
                                </div>
                                ${ex.reading ? `<div class="gc-ex-reading" lang="ja">${esc(ex.reading)}</div>` : ""}
                                ${tr(ex, "div", "gc-ex-tr")}
                            </li>`).join("")}</ul></div>` : ""}
                    ${c.tip ? `<div class="gc-box gc-tip"><i class="fa-solid fa-lightbulb"></i> ${tr(c.tip, "p")}</div>` : ""}
                </div>
            </details>`;

        const section = document.createElement("section");
        section.className = "grammar-charts";
        section.innerHTML = `
            <h2 class="gc-section-title"><i class="fa-solid fa-chart-simple"></i> <span data-i18n="charts.heading">Reference charts</span></h2>
            ${charts.map(chartHtml).join("")}`;
        grid.parentNode.insertBefore(section, grid);
    }
    renderCharts();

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
        if (!section || (type !== "vocabulary" && type !== "grammar")) return;

        const convChapter = (typeof conversationsData !== "undefined" && conversationsData[level])
            ? conversationsData[level].chapters.find((c) => c.id === chapter.id) : null;
        const storyChapter = (typeof storiesData !== "undefined" && storiesData[level])
            ? storiesData[level].chapters.find((c) => c.id === chapter.id) : null;

        if (!convChapter && !storyChapter) return;

        const conversationHtml = convChapter ? `
            <div class="conversation-block">
                <h3 class="conversation-title">${convChapter.conversation.title}</h3>
                <div class="conversation-lines">
                    ${convChapter.conversation.lines.map((line) => `
                        <div class="conversation-line">
                            <span class="conversation-speaker">${line.speaker}</span>
                            <p class="conversation-jp">${line.jp}</p>
                            ${line.reading ? `<p class="conversation-reading">${line.reading}</p>` : ""}
                            <p class="conversation-translation" data-i18n-en="${escapeAttr(line.en)}" data-i18n-bn="${escapeAttr(line.bn)}" data-i18n-ne="${escapeAttr(line.ne || line.en)}">${line.en}</p>
                        </div>`).join("")}
                </div>
            </div>` : "";

        const storiesHtml = storyChapter ? storyChapter.stories.map((story) => `
            <div class="story-block">
                <h3 class="story-title">${story.title}</h3>
                ${story.paragraphs.map((p) => `
                    <div class="story-paragraph">
                        <p class="story-jp">${p.jp}</p>
                        ${p.reading ? `<p class="story-reading">${p.reading}</p>` : ""}
                        <p class="story-translation" data-i18n-en="${escapeAttr(p.en)}" data-i18n-bn="${escapeAttr(p.bn)}" data-i18n-ne="${escapeAttr(p.ne || p.en)}">${p.en}</p>
                    </div>`).join("")}
            </div>`).join("") : "";

        section.innerHTML = `
            <h2 class="section-title">Conversation &amp; Short Stories</h2>
            ${conversationHtml}
            ${storiesHtml}`;
        section.hidden = false;
    }

    renderConversationAndStories();

    /* ---------------- CHAPTER QUIZ (js/quiz-engine.js) ---------------- */

    // 10 random 4-option questions generated from this chapter's own
    // items, optional timer — a new set every time it's opened.
    if (window.EasyNihongoQuiz && chapter.itemCount > 0) {
        const quiz = window.EasyNihongoQuiz;
        const repaint = quiz.renderCta(document.getElementById("chapterQuizSection"), {
            key: `chapter:${type}:${level}:${chapterNum}`,
            onStart: () => quiz.openChapterQuiz(type, level, chapterNum, chapter.title, () => repaint && repaint())
        });
    }

    /* ---------------- FLASHCARD REVIEW (js/srs.js) ---------------- */

    // Same call-to-action box as the quiz above; links into the review
    // page preset to this chapter. Counts come from the browser-stored
    // schedule (localStorage), so they show for guests too.
    const reviewSection = document.getElementById("chapterReviewSection");
    if (reviewSection && window.EasyNihongoSRS && chapter.itemCount > 0) {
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
                })
                .catch((err) => {
                    window.EasyNihongoSaveFailed ? window.EasyNihongoSaveFailed(err, "learn.loginLearned") : alert(err.message);
                });
        });
    });

    fetch(`/api/progress/completed?contentType=${type}&level=${level}`, { credentials: "same-origin" })
        .then((res) => (res.ok ? res.json() : null))
        .then((data) => {
            if (!data) return;
            data.itemIndexes.forEach((index) => {
                const button = document.querySelector(`.learned-btn[data-index="${index}"]`);
                if (button) setLearnedButtonState(button, true);
            });
        })
        .catch(() => {});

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

    if (prevBtn) {
        if (chapterNum > 1) {
            prevBtn.href = `chapter.html?level=${level}&type=${type}&chapter=${chapterNum - 1}`;
        } else {
            prevBtn.classList.add("disabled");
            prevBtn.setAttribute("aria-disabled", "true");
            prevBtn.addEventListener("click", (e) => e.preventDefault());
        }
    }

    if (nextBtn) {
        if (chapterNum < flat.chapters.length) {
            nextBtn.href = `chapter.html?level=${level}&type=${type}&chapter=${chapterNum + 1}`;
        } else {
            nextBtn.classList.add("disabled");
            nextBtn.setAttribute("aria-disabled", "true");
            nextBtn.addEventListener("click", (e) => e.preventDefault());
        }
    }

})();
