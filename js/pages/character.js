/* ==========================================
   CHARACTER DETAIL PAGE (?type=hiragana&char=あ,
   or ?type=kanji&level=n5&char=一)
   Stroke-order animation, audio (Web Speech API),
   example words/sentence, practice-writing canvas
   with handwriting-accuracy scoring, favorite sync,
   and per-character learning-progress tracking —
   one consolidated page for Hiragana, Katakana AND
   Kanji (same pattern as chapter.js's single page
   for vocabulary/grammar/kanji).

   Kana stroke data is inlined via <script> (only
   208 characters total — data/kana-strokes-data.js)
   and resolved synchronously. Kanji stroke data is
   one JSON file per character, fetched on demand via
   js/kanji-strokes.js since there can be thousands —
   so stroke-dependent setup (animation, ghost guide,
   practice canvas) runs inside initStrokeFeatures(),
   called either immediately (kana) or after an
   awaited fetch (kanji), while everything else on the
   page (display, audio, favorite) doesn't need to wait.
========================================== */

(async function () {

    const params = new URLSearchParams(window.location.search);
    const typeParam = (params.get("type") || "hiragana").toLowerCase();
    const type = ["hiragana", "katakana", "kanji"].includes(typeParam) ? typeParam : "hiragana";
    const level = (params.get("level") || "n5").toLowerCase();
    const chapterParam = params.get("chapter");
    const requestedChar = params.get("char") || "";

    // Kana items key their character under `.character`, kanji items under
    // `.char` — one accessor so the rest of the file doesn't need to branch
    // on `type` for every field lookup.
    function charOf(x) { return x.character || x.char; }

    let list;
    if (type === "kanji") {
        const levelData = typeof kanjiData !== "undefined" ? kanjiData[level] : null;
        list = typeof flattenLevel === "function" ? flattenLevel(levelData).items : [];
    } else {
        list = type === "hiragana"
            ? (typeof hiraganaData !== "undefined" ? hiraganaData : [])
            : (typeof katakanaData !== "undefined" ? katakanaData : []);
    }

    let index = list.findIndex((x) => charOf(x) === requestedChar);
    if (index === -1) index = 0;
    const item = list[index];

    const strokesData = typeof kanaStrokesData !== "undefined" ? kanaStrokesData : {};
    const detailData = typeof kanaDetailData !== "undefined" ? kanaDetailData : {};

    const backLink = document.getElementById("backToListLink");
    const backLabel = document.getElementById("backToListLabel");
    if (backLink) {
        backLink.href = type === "kanji"
            ? (chapterParam
                ? `chapter.html?level=${level}&type=kanji&chapter=${chapterParam}&item=${index}`
                : `chapters.html?level=${level}&type=kanji`)
            : `${type}.html`;
    }
    if (backLabel) {
        const backKey = type === "kanji" ? "character.backToKanji" : (type === "hiragana" ? "character.backToHiragana" : "character.backToKatakana");
        backLabel.dataset.i18n = backKey;
        backLabel.textContent = type === "kanji" ? "Back to Kanji" : `Back to ${type === "hiragana" ? "Hiragana" : "Katakana"}`;
    }
    document.title = item
        ? (type === "kanji" ? `${charOf(item)} | Easy Japanese` : `${item.character} (${item.romaji}) | Easy Japanese`)
        : "Character | Easy Japanese";

    if (!item) {
        const mainContent = document.getElementById("main-content");
        if (mainContent) mainContent.innerHTML = `<p class="no-results" style="padding:80px 20px;text-align:center;" data-i18n="character.notFound">Character not found.</p>`;
        return;
    }

    // Kanji items already carry examples/exampleSentence directly (same
    // shape as data/kana-detail-data.js entries) — no separate detail
    // lookup needed for them.
    const detail = type === "kanji" ? item : (detailData[charOf(item)] || null);

    /* ---------------- CHARACTER DISPLAY ---------------- */

    document.getElementById("characterBig").textContent = charOf(item);

    const romajiEl = document.getElementById("characterRomaji");
    if (romajiEl) {
        if (type === "kanji") {
            const readingParts = [];
            if (item.on) readingParts.push(`On: ${item.on}`);
            if (item.kun) readingParts.push(`Kun: ${item.kun}`);
            romajiEl.textContent = readingParts.join(" ・ ");
            romajiEl.classList.add("readings");
        } else {
            romajiEl.textContent = item.romaji;
        }
    }
    document.getElementById("characterBn").textContent =
        type === "kanji" ? ((item.meanings && item.meanings.en) || "") : (detail ? detail.nameBn : "");

    const posLabel = document.getElementById("charPositionLabel");
    if (posLabel) posLabel.textContent = `${index + 1} / ${list.length}`;

    const prevBtn = document.getElementById("prevCharBtn");
    const nextBtn = document.getElementById("nextCharBtn");

    function goToIndex(newIndex) {
        if (newIndex < 0 || newIndex >= list.length) return;
        const target = encodeURIComponent(charOf(list[newIndex]));
        const qs = type === "kanji"
            ? `type=kanji&level=${level}&char=${target}${chapterParam ? `&chapter=${chapterParam}` : ""}`
            : `type=${type}&char=${target}`;
        window.location.href = `character.html?${qs}`;
    }

    if (prevBtn) {
        prevBtn.disabled = index === 0;
        prevBtn.addEventListener("click", () => goToIndex(index - 1));
    }
    if (nextBtn) {
        nextBtn.disabled = index === list.length - 1;
        nextBtn.addEventListener("click", () => goToIndex(index + 1));
    }

    /* ---------------- AUDIO (Web Speech API) ---------------- */

    const speechSupported = window.EasyNihongoSpeech && window.EasyNihongoSpeech.isSupported();
    const playNormalBtn = document.getElementById("playNormalBtn");
    const playSlowBtn = document.getElementById("playSlowBtn");

    [playNormalBtn, playSlowBtn].forEach((btn) => {
        if (!btn) return;
        if (!speechSupported) {
            btn.disabled = true;
            btn.title = "Audio not supported in this browser";
        }
    });

    if (playNormalBtn && speechSupported) {
        playNormalBtn.addEventListener("click", () => window.EasyNihongoSpeech.speak(charOf(item)));
    }
    if (playSlowBtn && speechSupported) {
        playSlowBtn.addEventListener("click", () => window.EasyNihongoSpeech.speakSlow(charOf(item)));
    }

    function wireAudioBtn(btn, text) {
        if (!btn) return;
        if (!speechSupported) { btn.disabled = true; btn.title = "Audio not supported in this browser"; return; }
        btn.addEventListener("click", () => window.EasyNihongoSpeech.speak(text));
    }

    /* ---------------- RELATED WORDS + SENTENCES ----------------
       Every other word / sentence in the course that uses this kanji,
       from GET /api/related/kanji/:char (backend/lib/relatedIndex.js).
       Words arrive sorted by reading group, so a group header is drawn
       whenever the group changes; "See more" fetches the next page. */

    const RELATED_WORDS_PAGE = 24;
    const RELATED_SENTENCES_PAGE = 8;
    const escapeHtml = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "'": "&#39;" }[c]));
    const SOURCE_KEYS = { vocabulary: "character.srcVocabulary", topic: "character.srcTopic", kanji: "character.srcKanji", grammar: "character.srcGrammar", conversation: "character.srcConversation", story: "character.srcStory" };
    const SOURCE_EN = { vocabulary: "Vocabulary", topic: "Topic words", kanji: "Kanji", grammar: "Grammar", conversation: "Conversation", story: "Story" };

    function relatedSourceHtml(x) {
        const lvl = x.level ? `<span class="related-level">${escapeHtml(x.level)}</span>` : "";
        const label = `<span data-i18n="${SOURCE_KEYS[x.source] || ""}">${SOURCE_EN[x.source] || ""}</span>`;
        return x.link
            ? `<a class="related-source" href="${escapeHtml(x.link)}">${lvl}${label} <i class="fa-solid fa-arrow-right"></i></a>`
            : `<span class="related-source">${lvl}${label}</span>`;
    }

    function renderRelated(char) {
        const section = document.getElementById("relatedSection");
        if (!section || !char) return;
        const wordsList = document.getElementById("relatedWordsList");
        const sentencesList = document.getElementById("relatedSentencesList");
        const wordsMore = document.getElementById("relatedWordsMore");
        const sentencesMore = document.getElementById("relatedSentencesMore");
        let groups = [];
        let lastGroup = -1;
        let currentGrid = null;
        let audioSeq = 0;

        const fetchPage = (q) =>
            fetch(`/api/related/kanji/${encodeURIComponent(char)}?${q}`, { credentials: "same-origin" })
                .then((r) => (r.ok ? r.json() : Promise.reject(r.status)));

        function groupHeadHtml(g) {
            if (g.type === "other") {
                return `<div class="related-group-head"><span class="related-group-reading kun" data-i18n="character.readingOther">Other / special readings</span><span class="related-group-count">(${g.count})</span></div>`;
            }
            const typeKey = g.type === "on" ? "character.readingOn" : "character.readingKun";
            const typeEn = g.type === "on" ? "On reading" : "Kun reading";
            return `<div class="related-group-head"><span class="related-group-reading ${g.type}">${escapeHtml(g.label)}</span><span class="related-group-type" data-i18n="${typeKey}">${typeEn}</span><span class="related-group-count">(${g.count})</span></div>`;
        }

        function appendWords(items) {
            for (const w of items) {
                if (w.group !== lastGroup) {
                    lastGroup = w.group;
                    wordsList.insertAdjacentHTML("beforeend", groupHeadHtml(groups[w.group] || { type: "other", count: 0 }));
                    currentGrid = document.createElement("div");
                    currentGrid.className = "example-words-grid";
                    wordsList.appendChild(currentGrid);
                }
                const id = `relatedAudio${audioSeq++}`;
                currentGrid.insertAdjacentHTML("beforeend", `
                    <div class="example-word-card">
                        <div class="example-word-jp">${escapeHtml(w.word)}</div>
                        ${w.reading ? `<div class="example-word-reading">${escapeHtml(w.reading)}</div>` : ""}
                        <div class="example-word-meaning-en">${escapeHtml(w.meanings.en)}</div>
                        <div class="example-word-meaning-bn">${escapeHtml(w.meanings.bn)}</div>
                        ${relatedSourceHtml(w)}
                        <button class="audio-btn" id="${id}" title="Listen" data-i18n-title="learn.listen"><i class="fa-solid fa-volume-high"></i></button>
                    </div>`);
                wireAudioBtn(document.getElementById(id), w.word);
            }
        }

        function appendSentences(items) {
            for (const s of items) {
                const id = `relatedAudio${audioSeq++}`;
                const tr = [s.meanings.en, s.meanings.bn].filter(Boolean).map(escapeHtml).join(" — ");
                sentencesList.insertAdjacentHTML("beforeend", `
                    <div class="example-sentence-card">
                        <p class="example-jp">${escapeHtml(s.jp)}</p>
                        ${s.reading ? `<p class="example-reading">${escapeHtml(s.reading)}</p>` : ""}
                        <p class="example-translation">${tr}</p>
                        ${relatedSourceHtml(s)}
                        <button class="audio-btn" id="${id}" title="Listen" data-i18n-title="learn.listen"><i class="fa-solid fa-volume-high"></i></button>
                    </div>`);
                wireAudioBtn(document.getElementById(id), s.jp);
            }
        }

        function updateMore(btn, list) {
            const left = list.total - (list.offset + list.items.length);
            btn.hidden = left <= 0;
            btn.dataset.next = String(list.offset + list.items.length);
            btn.querySelector(".related-more-count").textContent = left > 0 ? `(${left})` : "";
        }

        const refreshI18n = () => { if (window.EasyNihongoI18n) window.EasyNihongoI18n.refresh(); };

        fetchPage(`wordsLimit=${RELATED_WORDS_PAGE}&sentencesLimit=${RELATED_SENTENCES_PAGE}`)
            .then((data) => {
                groups = data.groups || [];
                document.getElementById("relatedWordsTotal").textContent = data.words.total ? `(${data.words.total})` : "";
                document.getElementById("relatedSentencesTotal").textContent = data.sentences.total ? `(${data.sentences.total})` : "";
                document.getElementById("relatedWordsEmpty").hidden = data.words.total > 0;
                document.getElementById("relatedSentencesEmpty").hidden = data.sentences.total > 0;
                appendWords(data.words.items);
                appendSentences(data.sentences.items);
                updateMore(wordsMore, data.words);
                updateMore(sentencesMore, data.sentences);
                section.hidden = false;
                refreshI18n();
            })
            .catch(() => { section.hidden = true; }); // offline / server down: just leave it out

        wordsMore.addEventListener("click", () => {
            wordsMore.disabled = true;
            fetchPage(`wordsOffset=${wordsMore.dataset.next}&wordsLimit=${RELATED_WORDS_PAGE}&sentencesLimit=0`)
                .then((data) => { appendWords(data.words.items); updateMore(wordsMore, data.words); refreshI18n(); })
                .catch(() => {})
                .finally(() => { wordsMore.disabled = false; });
        });
        sentencesMore.addEventListener("click", () => {
            sentencesMore.disabled = true;
            fetchPage(`wordsLimit=0&sentencesOffset=${sentencesMore.dataset.next}&sentencesLimit=${RELATED_SENTENCES_PAGE}`)
                .then((data) => { appendSentences(data.sentences.items); updateMore(sentencesMore, data.sentences); refreshI18n(); })
                .catch(() => {})
                .finally(() => { sentencesMore.disabled = false; });
        });
    }

    /* ---------------- FAVORITE (STAR) ---------------- */

    const favoriteBtn = document.getElementById("favoriteBtn");
    if (favoriteBtn) {
        favoriteBtn.addEventListener("click", () => {
            const body = { contentType: type, itemIndex: index };
            if (type === "kanji") body.level = level;

            fetch("/api/progress/favorite", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                credentials: "same-origin",
                body: JSON.stringify(body)
            })
                .then(async (res) => {
                    if (!res.ok) throw Object.assign(new Error("request failed"), { status: res.status });
                    const data = await res.json();
                    favoriteBtn.classList.toggle("active", data.favorited);
                })
                .catch((err) => {
                    window.EasyNihongoSaveFailed ? window.EasyNihongoSaveFailed(err, "learn.loginFavorites") : alert(err.message);
                });
        });

        const favoritesQuery = type === "kanji" ? `contentType=kanji&level=${level}` : `contentType=${type}`;
        fetch(`/api/progress/favorites?${favoritesQuery}`, { credentials: "same-origin" })
            .then((res) => (res.ok ? res.json() : null))
            .then((data) => {
                if (data && data.itemIndexes.includes(index)) favoriteBtn.classList.add("active");
            })
            .catch(() => {});
    }

    function tr(key, vars) {
        return window.EasyNihongoI18n ? window.EasyNihongoI18n.t(key, vars) : key;
    }

    /* ---------------- LEARNING PROGRESS BADGE (hiragana/katakana only) ----------------
       character_progress has no `level` column and is CHECK-constrained to
       hiragana/katakana — kanji item_index repeats per level, so it can't
       safely reuse this table. Kanji instead marks itself learned via the
       existing /api/progress/complete endpoint on a good practice score —
       see the PRACTICE WRITING section below. */

    const STATUS_LABELS = {
        "not-started": "Not Started",
        learning: "Learning",
        practicing: "Practicing",
        completed: "Completed",
        mastered: "Mastered"
    };
    const STATUS_KEYS = {
        "not-started": "character.status.notStarted",
        learning: "character.status.learning",
        practicing: "character.status.practicing",
        completed: "character.status.completed",
        mastered: "character.status.mastered"
    };

    const progressBadge = document.getElementById("progressBadge");

    function setProgressBadge(status) {
        if (!progressBadge) return;
        const known = STATUS_LABELS[status] ? status : "not-started";
        progressBadge.dataset.i18n = STATUS_KEYS[known];
        progressBadge.textContent = window.EasyNihongoI18n
            ? window.EasyNihongoI18n.t(STATUS_KEYS[known])
            : STATUS_LABELS[known];
        progressBadge.className = "char-progress-badge" + (status !== "not-started" ? ` status-${status}` : "");
    }

    let kanjiAlreadyCompleted = false;

    if (type === "kanji") {
        if (progressBadge) progressBadge.hidden = true;

        fetch(`/api/progress/completed?contentType=kanji&level=${level}`, { credentials: "same-origin" })
            .then((res) => (res.ok ? res.json() : null))
            .then((data) => {
                if (data && data.itemIndexes.includes(index)) kanjiAlreadyCompleted = true;
            })
            .catch(() => {});
    } else {
        setProgressBadge("not-started");

        fetch(`/api/progress/character-status?contentType=${type}`, { credentials: "same-origin" })
            .then((res) => (res.ok ? res.json() : null))
            .then((data) => {
                if (!data) return;
                const mine = data.statuses.find((s) => s.itemIndex === index);
                if (mine) {
                    setProgressBadge(mine.status);
                } else {
                    // First time viewing this character while logged in — mark it "learning".
                    fetch("/api/progress/character-status", {
                        method: "POST",
                        headers: { "Content-Type": "application/json" },
                        credentials: "same-origin",
                        body: JSON.stringify({ contentType: type, itemIndex: index, status: "learning" })
                    })
                        .then((res) => (res.ok ? res.json() : null))
                        .then((res) => { if (res) setProgressBadge(res.status); })
                        .catch(() => {});
                }
            })
            .catch(() => {});
    }

    /* ---------------- STROKE ORDER ANIMATION + EXAMPLES + PRACTICE ---------------- */

    const svg = document.getElementById("strokeSvg");
    const strokeNumberBadge = document.getElementById("strokeNumberBadge");

    let strokeInfo;
    if (type === "kanji") {
        if (strokeNumberBadge) strokeNumberBadge.textContent = "…";
        strokeInfo = await window.EasyNihongoKanjiStrokes.fetchStrokes(charOf(item));
    } else {
        strokeInfo = strokesData[charOf(item)] || null;
    }

    initStrokeFeatures(strokeInfo);

    function initStrokeFeatures(strokeInfo) {

        const playBtn = document.getElementById("strokePlayBtn");
        const pauseBtn = document.getElementById("strokePauseBtn");
        const replayBtn = document.getElementById("strokeReplayBtn");
        const prevStepBtn = document.getElementById("strokePrevStepBtn");
        const nextStepBtn = document.getElementById("strokeNextStepBtn");
        const speedSelect = document.getElementById("strokeSpeedSelect");
        const autoPlayToggle = document.getElementById("autoPlayToggle");

        const strokeDs = strokeInfo ? strokeInfo.strokes : [];
        const pathEls = [];
        const BASE_DURATION_MS = 650;

        const strokeState = { revealed: 0, playing: false, pausedOffset: null };
        const markerEls = [];

        /* Stroke-number markers. On a dense kanji (15+ strokes) big
           numbers sitting on each stroke's start point used to bury the
           character, so: (1) they're about one stroke-width wide,
           (2) each sits just BEHIND its stroke's start, along the
           stroke's opening direction, instead of on top of the ink,
           (3) markers that still crowd each other are pushed apart, and
           (4) only numbers for strokes drawn so far are shown — the
           current one solid, earlier ones as light outlines. */
        const MARKER_R = 3.2;           // viewBox is 100×100, strokes are 6 wide
        const MARKER_OFFSET = 5.5;      // distance back from the stroke start
        const MARKER_MIN_GAP = MARKER_R * 2 + 0.6;

        function markerPositions() {
            const pts = pathEls.map((path) => {
                const len = path.getTotalLength();
                const p0 = path.getPointAtLength(0);
                const p1 = path.getPointAtLength(Math.min(5, len));
                let dx = p0.x - p1.x;
                let dy = p0.y - p1.y;
                const m = Math.hypot(dx, dy) || 1;
                dx /= m; dy /= m;
                return { x: p0.x + dx * MARKER_OFFSET, y: p0.y + dy * MARKER_OFFSET };
            });

            // Pairwise relaxation: nudge overlapping markers apart.
            for (let pass = 0; pass < 30; pass++) {
                let moved = false;
                for (let a = 0; a < pts.length; a++) {
                    for (let b = a + 1; b < pts.length; b++) {
                        let dx = pts[b].x - pts[a].x;
                        let dy = pts[b].y - pts[a].y;
                        let d = Math.hypot(dx, dy);
                        if (d >= MARKER_MIN_GAP) continue;
                        if (d < 0.01) { dx = 1; dy = 0; d = 1; }
                        const push = (MARKER_MIN_GAP - d) / 2;
                        pts[a].x -= (dx / d) * push; pts[a].y -= (dy / d) * push;
                        pts[b].x += (dx / d) * push; pts[b].y += (dy / d) * push;
                        moved = true;
                    }
                }
                if (!moved) break;
            }

            const lo = MARKER_R + 0.5;
            const hi = 100 - MARKER_R - 0.5;
            return pts.map((p) => ({
                x: Math.min(hi, Math.max(lo, p.x)),
                y: Math.min(hi, Math.max(lo, p.y))
            }));
        }

        function buildStrokeSvg() {
            strokeDs.forEach((d) => {
                const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
                path.setAttribute("d", d);
                path.setAttribute("class", "stroke-path");
                svg.appendChild(path);
                pathEls.push(path);

                const length = path.getTotalLength();
                path.style.strokeDasharray = String(length);
                path.style.strokeDashoffset = String(length);
            });

            // Markers go in after every path so no stroke is painted over them.
            markerPositions().forEach((pt, i) => {
                const group = document.createElementNS("http://www.w3.org/2000/svg", "g");
                group.setAttribute("class", "stroke-number");

                const marker = document.createElementNS("http://www.w3.org/2000/svg", "circle");
                marker.setAttribute("cx", pt.x.toFixed(2));
                marker.setAttribute("cy", pt.y.toFixed(2));
                marker.setAttribute("r", String(MARKER_R));
                marker.setAttribute("class", "stroke-number-marker");
                group.appendChild(marker);

                const text = document.createElementNS("http://www.w3.org/2000/svg", "text");
                text.setAttribute("x", pt.x.toFixed(2));
                text.setAttribute("y", pt.y.toFixed(2));
                text.setAttribute("class", "stroke-number-text");
                text.textContent = String(i + 1);
                group.appendChild(text);

                svg.appendChild(group);
                markerEls.push(group);
            });
            updateStrokeBadge();
        }

        // `current` = index of the stroke being drawn (or last drawn).
        function updateMarkers(current) {
            markerEls.forEach((g, i) => {
                g.classList.toggle("is-hidden", i > current);
                g.classList.toggle("is-active", i === current);
            });
        }

        function updateStrokeBadge() {
            if (strokeNumberBadge) strokeNumberBadge.textContent = `${Math.min(strokeState.revealed, pathEls.length)} / ${pathEls.length}`;
            updateMarkers(strokeState.revealed - 1);
        }

        function currentSpeed() {
            return parseFloat(speedSelect && speedSelect.value ? speedSelect.value : "1") || 1;
        }

        function showInstantUpTo(revealed) {
            pathEls.forEach((el, i) => {
                const length = el.getTotalLength();
                el.style.transition = "none";
                el.style.strokeDasharray = String(length);
                el.style.strokeDashoffset = i < revealed ? "0" : String(length);
            });
            strokeState.revealed = Math.max(0, Math.min(revealed, pathEls.length));
            updateStrokeBadge();
        }

        function setControlsPlaying(playing) {
            strokeState.playing = playing;
            if (playBtn) playBtn.hidden = playing;
            if (pauseBtn) pauseBtn.hidden = !playing;
        }

        function animateStrokeAt(i, onDone) {
            const path = pathEls[i];
            if (!path) { onDone(); return; }
            const length = path.getTotalLength();
            const duration = BASE_DURATION_MS / currentSpeed();
            updateMarkers(i);
            path.style.transition = `stroke-dashoffset ${duration}ms linear`;
            requestAnimationFrame(() => { path.style.strokeDashoffset = "0"; });
            clearTimeout(path._doneTimer);
            path._doneTimer = setTimeout(() => {
                strokeState.revealed = i + 1;
                updateStrokeBadge();
                onDone();
            }, duration);
        }

        function playSequence() {
            if (!pathEls.length || strokeState.revealed >= pathEls.length) {
                setControlsPlaying(false);
                return;
            }
            setControlsPlaying(true);
            const step = (i) => {
                if (!strokeState.playing) return;
                if (i >= pathEls.length) { setControlsPlaying(false); return; }
                animateStrokeAt(i, () => step(i + 1));
            };
            step(strokeState.revealed);
        }

        function pauseSequence() {
            setControlsPlaying(false);
            const path = pathEls[strokeState.revealed];
            if (path) {
                const computed = getComputedStyle(path).strokeDashoffset;
                clearTimeout(path._doneTimer);
                path.style.transition = "none";
                path.style.strokeDashoffset = computed;
            }
        }

        function replaySequence() {
            showInstantUpTo(0);
            playSequence();
        }

        if (playBtn) playBtn.addEventListener("click", playSequence);
        if (pauseBtn) pauseBtn.addEventListener("click", pauseSequence);
        if (replayBtn) replayBtn.addEventListener("click", replaySequence);
        if (prevStepBtn) prevStepBtn.addEventListener("click", () => { pauseSequence(); showInstantUpTo(strokeState.revealed - 1); });
        if (nextStepBtn) nextStepBtn.addEventListener("click", () => { pauseSequence(); showInstantUpTo(strokeState.revealed + 1); });

        if (autoPlayToggle) {
            autoPlayToggle.checked = localStorage.getItem("kanaAutoPlay") === "1";
            autoPlayToggle.addEventListener("change", () => {
                localStorage.setItem("kanaAutoPlay", autoPlayToggle.checked ? "1" : "0");
            });
        }

        const numbersToggle = document.getElementById("strokeNumbersToggle");
        if (numbersToggle && svg) {
            let showNumbers = true;
            try { showNumbers = localStorage.getItem("strokeNumbers") !== "0"; } catch { /* storage blocked */ }
            numbersToggle.checked = showNumbers;
            svg.classList.toggle("hide-numbers", !showNumbers);
            numbersToggle.addEventListener("change", () => {
                svg.classList.toggle("hide-numbers", !numbersToggle.checked);
                try { localStorage.setItem("strokeNumbers", numbersToggle.checked ? "1" : "0"); } catch { /* storage blocked */ }
            });
        }

        if (strokeDs.length && svg) {
            buildStrokeSvg();
            if (autoPlayToggle && autoPlayToggle.checked) {
                playSequence();
            }
        } else if (strokeNumberBadge) {
            strokeNumberBadge.textContent = "0 / 0";
            if (playBtn) playBtn.disabled = true;
        }

        /* ---------------- EXAMPLE WORDS + SENTENCE ---------------- */

        const exampleGrid = document.getElementById("exampleWordsGrid");
        const examples = detail && Array.isArray(detail.examples) ? detail.examples : [];

        if (exampleGrid) {
            if (examples.length) {
                exampleGrid.innerHTML = examples
                    .map(
                        (ex, i) => `
                        <div class="example-word-card">
                            <div class="example-word-jp">${ex.word}</div>
                            ${ex.reading ? `<div class="example-word-reading">${ex.reading}</div>` : ""}
                            <div class="example-word-meaning-en">${ex.meanings.en}</div>
                            <div class="example-word-meaning-bn">${ex.meanings.bn}</div>
                            <button class="audio-btn" id="exampleAudioBtn${i}" title="Listen" data-i18n-title="learn.listen"><i class="fa-solid fa-volume-high"></i></button>
                        </div>`
                    )
                    .join("");
                examples.forEach((ex, i) => wireAudioBtn(document.getElementById(`exampleAudioBtn${i}`), ex.word));
            } else {
                exampleGrid.innerHTML = `<p class="no-results" data-i18n="character.noExamples">No example words yet.</p>`;
            }
        }

        const sentenceCard = document.getElementById("exampleSentenceCard");
        if (detail && detail.exampleSentence && sentenceCard) {
            document.getElementById("exampleSentenceJp").textContent = detail.exampleSentence.jp;
            document.getElementById("exampleSentenceReading").textContent = detail.exampleSentence.reading || "";
            document.getElementById("exampleSentenceTranslation").textContent =
                `${detail.exampleSentence.meanings.en} — ${detail.exampleSentence.meanings.bn}`;
            wireAudioBtn(document.getElementById("exampleSentenceAudioBtn"), detail.exampleSentence.jp);
            sentenceCard.hidden = false;
        }

        /* ---------------- RELATED WORDS + SENTENCES (kanji only) ---------------- */

        if (type === "kanji") renderRelated(charOf(item));

        /* ---------------- PRACTICE WRITING + HANDWRITING CHECK ---------------- */

        const ghostCanvas = document.getElementById("ghostCanvas");
        const practiceCanvas = document.getElementById("practiceCanvas");
        const compareCanvas = document.getElementById("compareCanvas");
        const clearBtn = document.getElementById("clearBtn");
        const resetBtn = document.getElementById("resetBtn");
        const checkBtn = document.getElementById("checkBtn");
        const resultBox = document.getElementById("practiceResult");
        const practiceLegend = document.getElementById("practiceLegend");

        let userStrokes = [];
        let currentStroke = null;
        let drawing = false;

        // Ghost-guide stroke color follows the --ink token (near-black in
        // light mode, white in dark mode) so it stays visible against
        // .practice-canvas-wrap's theme-aware background — redrawn on
        // theme toggle since canvas pixels don't update via CSS alone.
        function drawGhostGuide() {
            if (!ghostCanvas || !strokeDs.length) return;
            const gctx = ghostCanvas.getContext("2d");
            gctx.clearRect(0, 0, ghostCanvas.width, ghostCanvas.height);
            const scaleX = ghostCanvas.width / 100;
            const scaleY = ghostCanvas.height / 100;
            gctx.lineCap = "round";
            gctx.lineJoin = "round";
            gctx.strokeStyle = getComputedStyle(document.body).getPropertyValue("--ink").trim() || "#111827";
            strokeDs.forEach((d) => {
                const path2d = new Path2D(d);
                gctx.save();
                gctx.setTransform(scaleX, 0, 0, scaleY, 0, 0);
                gctx.lineWidth = 10 / scaleX;
                gctx.stroke(path2d);
                gctx.restore();
            });
        }
        drawGhostGuide();
        document.addEventListener("easynihongo:theme", drawGhostGuide);

        function clearPracticeCanvas() {
            if (!practiceCanvas) return;
            const ctx = practiceCanvas.getContext("2d");
            ctx.clearRect(0, 0, practiceCanvas.width, practiceCanvas.height);
            if (compareCanvas) compareCanvas.getContext("2d").clearRect(0, 0, compareCanvas.width, compareCanvas.height);
            userStrokes = [];
            currentStroke = null;
            if (resultBox) resultBox.hidden = true;
            if (practiceLegend) practiceLegend.hidden = true;
        }

        // Draws the canonical stroke paths (same data as the ghost guide and
        // the stroke-order animation — one source of truth) in green on top of
        // the user's red drawing, so "compare" means an actual visual overlay,
        // not just a percentage number.
        function drawCorrectOverlay() {
            if (!compareCanvas || !strokeDs.length) return;
            const ctx = compareCanvas.getContext("2d");
            ctx.clearRect(0, 0, compareCanvas.width, compareCanvas.height);
            const scaleX = compareCanvas.width / 100;
            const scaleY = compareCanvas.height / 100;
            ctx.save();
            ctx.setTransform(scaleX, 0, 0, scaleY, 0, 0);
            ctx.lineWidth = 3 / scaleX;
            ctx.lineCap = "round";
            ctx.lineJoin = "round";
            ctx.strokeStyle = "#10b981";
            strokeDs.forEach((d) => ctx.stroke(new Path2D(d)));
            ctx.restore();
        }

        function canvasPointFromEvent(e) {
            const rect = practiceCanvas.getBoundingClientRect();
            const scaleX = practiceCanvas.width / rect.width;
            const scaleY = practiceCanvas.height / rect.height;
            return { x: (e.clientX - rect.left) * scaleX, y: (e.clientY - rect.top) * scaleY };
        }

        if (practiceCanvas) {
            const ctx = practiceCanvas.getContext("2d");
            ctx.lineWidth = 10;
            ctx.lineCap = "round";
            ctx.lineJoin = "round";
            ctx.strokeStyle = "#ef4444";

            practiceCanvas.addEventListener("pointerdown", (e) => {
                drawing = true;
                try { practiceCanvas.setPointerCapture(e.pointerId); } catch (err) { /* some browsers reject capture for synthetic/edge-case pointers — drawing still works without it */ }
                const p = canvasPointFromEvent(e);
                currentStroke = [p];
                ctx.beginPath();
                ctx.moveTo(p.x, p.y);
            });

            practiceCanvas.addEventListener("pointermove", (e) => {
                if (!drawing || !currentStroke) return;
                const p = canvasPointFromEvent(e);
                currentStroke.push(p);
                ctx.lineTo(p.x, p.y);
                ctx.stroke();
            });

            function endStroke() {
                if (!drawing) return;
                drawing = false;
                if (currentStroke && currentStroke.length > 1) userStrokes.push(currentStroke);
                currentStroke = null;
            }

            practiceCanvas.addEventListener("pointerup", endStroke);
            practiceCanvas.addEventListener("pointercancel", endStroke);
            practiceCanvas.addEventListener("pointerleave", endStroke);
        }

        if (clearBtn) clearBtn.addEventListener("click", clearPracticeCanvas);
        if (resetBtn) resetBtn.addEventListener("click", clearPracticeCanvas);

        if (checkBtn) {
            checkBtn.addEventListener("click", () => {
                if (!window.EasyNihongoHandwriting || !strokeDs.length) return;

                if (!userStrokes.length) {
                    if (resultBox) {
                        resultBox.hidden = false;
                        resultBox.innerHTML = "";
                        const msg = document.createElement("p");
                        msg.className = "accuracy-label";
                        msg.dataset.i18n = "character.drawFirst";
                        msg.textContent = tr("character.drawFirst");
                        resultBox.appendChild(msg);
                    }
                    return;
                }

                const result = window.EasyNihongoHandwriting.scoreCharacter(
                    userStrokes,
                    strokeDs,
                    { width: practiceCanvas.width, height: practiceCanvas.height }
                );

                drawCorrectOverlay();
                if (practiceLegend) practiceLegend.hidden = false;

                if (resultBox) {
                    resultBox.hidden = false;
                    resultBox.innerHTML = `
                        <div class="accuracy-score">${result.overall}%</div>
                        <p class="accuracy-label">${result.strokeCountMatch ? tr("character.strokeMatch") : tr("character.strokeMismatch", { expected: strokeDs.length, drawn: userStrokes.length })}</p>
                        <div class="stroke-score-list">
                            ${result.strokeScores.map((s, i) => `<span class="stroke-score-chip">#${i + 1}: ${s}%</span>`).join("")}
                        </div>`;
                }

                if (type === "kanji") {
                    if (result.overall >= 80 && !kanjiAlreadyCompleted) {
                        fetch("/api/progress/complete", {
                            method: "POST",
                            headers: { "Content-Type": "application/json" },
                            credentials: "same-origin",
                            body: JSON.stringify({ contentType: "kanji", level, itemIndex: index })
                        })
                            .then((res) => (res.ok ? res.json() : null))
                            .then((data) => { if (data && data.completed) kanjiAlreadyCompleted = true; })
                            .catch(() => {});
                    }
                } else {
                    fetch("/api/progress/practice-attempt", {
                        method: "POST",
                        headers: { "Content-Type": "application/json" },
                        credentials: "same-origin",
                        body: JSON.stringify({ contentType: type, itemIndex: index, accuracy: result.overall })
                    })
                        .then((res) => (res.ok ? res.json() : null))
                        .then((data) => { if (data) setProgressBadge(data.status); })
                        .catch(() => {});
                }
            });
        }

    }

})();
