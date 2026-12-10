/* ==========================================
   SINGLE TOPIC VOCABULARY PAGE (?topic=kitchen)
   Built the same way as a level's vocabulary
   chapter (js/pages/chapter.js): identical word
   cards (js/vocab-card.js) with example sentence,
   favorite star, Mark as Learned and audio, the
   EN/BN content toggle, and previous/next topic.

   Favorites and learned progress use contentType
   "vocabulary-topic", the topic id as `level`,
   and the item's index within this topic (see
   backend/routes/progress.js).
========================================== */

(function () {

    const params = new URLSearchParams(window.location.search);
    const topicId = params.get("topic") || "";

    const topics = typeof vocabularyTopicsData !== "undefined" ? vocabularyTopicsData : [];
    const topicIndex = topics.findIndex((t) => t.id === topicId);
    const topic = topics[topicIndex];

    const badge = document.getElementById("topicBadge");
    const title = document.getElementById("topicTitle");
    const grid = document.getElementById("topicItemsGrid");
    const prevBtn = document.getElementById("prevTopicBtn");
    const nextBtn = document.getElementById("nextTopicBtn");

    const { renderVocabularyItem, escapeAttr } = window.EasyNihongoVocabCard;

    if (!topic) {
        if (title) title.textContent = "Topic not found";
        if (grid) grid.innerHTML = `<p class="no-results">That topic doesn't exist.</p>`;
        prevBtn?.setAttribute("hidden", "");
        nextBtn?.setAttribute("hidden", "");
        return;
    }

    if (badge) badge.textContent = `Topic ${topicIndex + 1} · Vocabulary`;
    if (title) title.textContent = topic.title;
    document.title = `${topic.title} Vocabulary | Easy Japanese`;

    // Side note pointing at the N5 chapter (and its conversation/story)
    // that reinforces this topic's words — curated per-topic via the
    // `chapterRef` field, not auto-detected. Silently omitted if the
    // topic has no chapterRef or vocabulary-data.js isn't loaded.
    // The sentence follows the site language (locales/*.js,
    // "topics.chapterRef"), re-rendered on every language switch.
    const refNote = document.getElementById("topicChapterRef");
    if (refNote && topic.chapterRef && typeof vocabularyData !== "undefined") {
        const n5Chapters = (vocabularyData.n5 && vocabularyData.n5.chapters) || [];
        const chapterIndex = n5Chapters.findIndex((c) => c.id === topic.chapterRef);
        if (chapterIndex !== -1) {
            const refChapter = n5Chapters[chapterIndex];
            refNote.href = `chapter.html?level=n5&type=vocabulary&chapter=${chapterIndex + 1}`;

            // On a switch, the i18n:change event carries the new language
            // (it fires before the choice is saved to localStorage).
            const renderRefNote = (event) => {
                let lang = event && event.detail && event.detail.lang;
                if (!lang) {
                    try { lang = localStorage.getItem("lang") || "en"; } catch { lang = "en"; }
                }
                const dict = window[lang.toUpperCase() + "_STRINGS"] || {};
                const template = dict["topics.chapterRef"]
                    || (window.EN_STRINGS || {})["topics.chapterRef"]
                    || "These words also appear in the conversation and stories of Chapter {n}: {title}";
                const text = template.split("{n}").join(chapterIndex + 1).split("{title}").join(refChapter.title);
                refNote.innerHTML = `<i class="fa-solid fa-diagram-project"></i> `;
                refNote.appendChild(document.createTextNode(text));
            };

            renderRefNote();
            document.addEventListener("i18n:change", renderRefNote);
            refNote.hidden = false;
        }
    }

    /* ---------------- RENDER CARDS (same markup as chapter.js) ---------------- */

    // Optional `groups` ([{ jp, en, bn, size }], in item order) split a
    // long topic into sections, like a level's chapters. Items stay one
    // flat list so progress/favorite indexes are unchanged.
    const groupStarts = new Map();
    let groupOffset = 0;
    (topic.groups || []).forEach((group) => {
        groupStarts.set(groupOffset, group);
        groupOffset += group.size;
    });

    const groupHeading = (group) => `
                <h2 class="topic-group-title">
                    <span lang="ja">${group.jp}</span>
                    <span class="topic-group-label" data-i18n-en="${escapeAttr(group.en)}" data-i18n-bn="${escapeAttr(group.bn)}" data-i18n-ne="${escapeAttr(group.ne || group.en)}">${group.en}</span>
                    <span class="topic-group-count">${group.size}</span>
                </h2>`;

    if (grid) {
        grid.innerHTML = topic.items
            .map((item, index) => `${groupStarts.has(index) ? groupHeading(groupStarts.get(index)) : ""}
                <div class="lesson-item-card">
                    <button class="favorite-btn" data-index="${index}" title="Favorite" data-i18n-title="learn.favorite">
                        <i class="fa-regular fa-star"></i>
                    </button>
                    ${renderVocabularyItem(item)}
                    <div class="card-actions">
                        <button class="learned-btn" data-index="${index}">
                            <i class="fa-regular fa-circle-check"></i> <span data-i18n="learn.markLearned">Mark as Learned</span>
                        </button>
                        <button class="audio-btn" data-speak="${escapeAttr(item.word)}" title="Listen" data-i18n-title="learn.listen">
                            <i class="fa-solid fa-volume-high"></i>
                        </button>
                    </div>
                </div>`)
            .join("");
    }

    /* ---------------- CARDS / LIST VIEW (js/vocab-view.js) ---------------- */

    if (window.EasyNihongoVocabView) {
        window.EasyNihongoVocabView.init(grid, document.querySelector(".chapter-hero-top"));
    }

    /* ---------------- RELATED ONOMATOPOEIA (js/onomatopoeia-related.js) ---------------- */

    if (window.EasyNihongoOnoRelated) {
        window.EasyNihongoOnoRelated.mount("topic", topic.id, document.getElementById("topicQuizSection"));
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
                body: JSON.stringify({ contentType: "vocabulary-topic", level: topicId, itemIndex: button.dataset.index })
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

    fetch(`/api/progress/favorites?contentType=vocabulary-topic&level=${encodeURIComponent(topicId)}`, { credentials: "same-origin" })
        .then((res) => (res.ok ? res.json() : null))
        .then((data) => {
            if (!data) return;
            data.itemIndexes.forEach((index) => {
                const button = document.querySelector(`.favorite-btn[data-index="${index}"]`);
                if (button) button.classList.add("active");
            });
        })
        .catch(() => {});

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
                body: JSON.stringify({ contentType: "vocabulary-topic", level: topicId, itemIndex: button.dataset.index })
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

    fetch(`/api/progress/completed?contentType=vocabulary-topic&level=${encodeURIComponent(topicId)}`, { credentials: "same-origin" })
        .then((res) => (res.ok ? res.json() : null))
        .then((data) => {
            if (!data || !Array.isArray(data.itemIndexes)) return;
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
        document.querySelectorAll(".meaning[data-i18n-en], .example-translation[data-i18n-en], .topic-group-label[data-i18n-en]").forEach((el) => {
            el.textContent = (cl === "bn" && el.dataset.i18nBn) || (cl === "ne" && el.dataset.i18nNe) || el.dataset.i18nEn;
        });
    }
    try { localStorage.removeItem("contentLang"); } catch (e) { /* storage blocked */ }
    document.getElementById("langToggleBtn")?.remove();
    applyContentLang();
    document.addEventListener("i18n:change", applyContentLang);

    /* ---------------- TOPIC QUIZ (js/quiz-engine.js) ---------------- */

    // 10 random questions from this topic's words — a new set each time
    // (the engine rotates through every word before repeating any).
    if (window.EasyNihongoQuiz) {
        const quiz = window.EasyNihongoQuiz;
        const repaint = quiz.renderCta(document.getElementById("topicQuizSection"), {
            key: `topic:${topic.id}`,
            titleKey: "qz.cta.topicTitle",
            onStart: () => quiz.openTopicQuiz(topic.id, topic.title, () => repaint && repaint())
        });
    }

    /* ---------------- PREV / NEXT TOPIC ---------------- */

    function setNav(button, target) {
        if (!button) return;
        if (target) {
            button.href = `vocabulary-topic.html?topic=${target.id}`;
        } else {
            button.classList.add("disabled");
            button.setAttribute("aria-disabled", "true");
            button.addEventListener("click", (e) => e.preventDefault());
        }
    }

    setNav(prevBtn, topics[topicIndex - 1]);
    setNav(nextBtn, topics[topicIndex + 1]);

})();
