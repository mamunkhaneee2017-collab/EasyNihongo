/* ==========================================
   TEST PAGE (quiz.html)
   Four tabs, all driven by the shared engine
   in js/quiz-engine.js:

     #practice  Practice Quiz builder — level,
                content type, chapters, number
                of questions, timer — plus the
                "My Mistakes" review
     #chapters  every chapter/topic quiz in one
                list, with best scores
     #mock      JLPT mock tests in the official
                format (js/pages/mock-test.js)
     #history   every result saved on this
                device

   Dark mode, mobile menu, language switcher,
   scroll reveal, ripple, counters -> js/utils.js
========================================== */

(function () {

    const Q = window.EasyNihongoQuiz;
    const FMT = typeof jlptFormat !== "undefined" ? jlptFormat : null;
    const MOCKS = typeof mockTestIndex !== "undefined" ? mockTestIndex : [];
    const { t, esc, LEVELS } = Q;
    const chTitle = (s) => (window.chapterTitle ? window.chapterTitle(s) : s);
    const dg = (n) => (window.localDigits ? window.localDigits(n) : n);

    const TYPES = ["vocabulary", "kanji", "grammar"];
    const PREFS_KEY = "enTestPagePrefs";
    const prefs = Object.assign({
        tab: "practice",
        level: "n5",
        type: "vocabulary",
        chapters: [],
        count: 10,
        timer: "none",
        chLevel: "n5",
        chType: "vocabulary",
        mockLevel: "n5"
    }, Q.store.get(PREFS_KEY, {}));

    function savePrefs() { Q.store.set(PREFS_KEY, prefs); }

    const tabs = document.querySelectorAll(".tp-tab");
    const panels = {
        practice: document.getElementById("panelPractice"),
        chapters: document.getElementById("panelChapters"),
        mock: document.getElementById("panelMock"),
        history: document.getElementById("panelHistory")
    };

    const L = (obj) => {
        const lang = Q.uiLang();
        return obj ? (obj[lang] || obj.en || "") : "";
    };

    const typeLabel = (type) => t(type === "topics" ? "tp.topics" : `qz.type.${type}`);

    function chips(name, items, current, attrs) {
        return `<div class="tp-chips" role="group" data-chips="${name}">
            ${items.map((it) => `<button type="button" class="tp-chip ${String(it.value) === String(current) ? "active" : ""}" data-value="${esc(it.value)}" ${attrs || ""}>${it.label}</button>`).join("")}
        </div>`;
    }

    const levelItems = () => LEVELS.map((l) => ({ value: l, label: l.toUpperCase() }));

    /* ---------------- tabs ---------------- */

    function selectTab(name, push) {
        if (!panels[name]) name = "practice";
        prefs.tab = name;
        savePrefs();
        tabs.forEach((b) => {
            const on = b.dataset.tab === name;
            b.classList.toggle("active", on);
            b.setAttribute("aria-selected", on ? "true" : "false");
        });
        Object.keys(panels).forEach((k) => { panels[k].hidden = k !== name; });
        render(name);
        if (push) history.replaceState(null, "", `#${name}`);
    }

    tabs.forEach((b) => b.addEventListener("click", () => selectTab(b.dataset.tab, true)));

    function render(name) {
        if (name === "practice") renderPractice();
        else if (name === "chapters") renderChapters();
        else if (name === "mock") renderMock();
        else if (name === "history") renderHistory();
    }

    function rerenderCurrent() { render(prefs.tab); }

    /* ==========================================
       PRACTICE QUIZ BUILDER
    ========================================== */

    function renderPractice() {
        const p = panels.practice;
        const flat = prefs.type === "mixed" ? null : Q.levelFlat(prefs.type, prefs.level);
        const chapters = flat ? flat.chapters : [];
        const selected = prefs.chapters.filter((n) => n >= 1 && n <= chapters.length);
        const mistakes = Q.mistakeEntries().length;
        const totalMin = Math.round((prefs.count * Q.PER_QUESTION_SECONDS) / 60);

        p.innerHTML = `
            <div class="tp-grid">
                <div class="tp-card">
                    <h3 class="tp-card-title"><i class="fa-solid fa-sliders"></i> ${esc(t("tp.build"))}</h3>

                    <p class="tp-label">${esc(t("tp.level"))}</p>
                    ${chips("level", levelItems(), prefs.level)}

                    <p class="tp-label">${esc(t("tp.content"))}</p>
                    ${chips("type", TYPES.concat("mixed").map((v) => ({ value: v, label: esc(typeLabel(v)) })), prefs.type)}

                    ${prefs.type !== "mixed" ? `
                    <p class="tp-label">${esc(t("tp.chapters"))} <small>${esc(selected.length ? t("tp.chaptersPicked", { n: selected.length }) : t("tp.allChapters"))}</small></p>
                    <div class="tp-chapter-box">
                        <button type="button" class="tp-chip ${selected.length ? "" : "active"}" data-ch="all">${esc(t("tp.allChapters"))}</button>
                        ${chapters.map((c, i) => `<button type="button" class="tp-chip ${selected.includes(i + 1) ? "active" : ""}" data-ch="${i + 1}" title="${esc(chTitle(c.title))}"><b>${dg(i + 1)}</b> ${esc(chTitle(c.title))}</button>`).join("")}
                    </div>` : `<p class="tp-hint"><i class="fa-solid fa-shuffle"></i> ${esc(t("tp.mixedHint"))}</p>`}

                    <p class="tp-label">${esc(t("tp.count"))}</p>
                    ${chips("count", [10, 20, 30, 50].map((n) => ({ value: n, label: String(n) })), prefs.count)}

                    <p class="tp-label">${esc(t("qz.setup.timer"))}</p>
                    ${chips("timer", [
                        { value: "none", label: `<i class="fa-solid fa-infinity"></i> ${esc(t("qz.timer.none"))}` },
                        { value: "total", label: `<i class="fa-regular fa-hourglass-half"></i> ${esc(t("qz.timer.total", { min: totalMin }))}` },
                        { value: "per", label: `<i class="fa-solid fa-stopwatch"></i> ${esc(t("qz.timer.per", { sec: Q.PER_QUESTION_SECONDS }))}` }
                    ], prefs.timer)}

                    <div class="tp-start-row">
                        <button type="button" class="btn btn-primary tp-start" id="tpStartPractice"><i class="fa-solid fa-play"></i> ${esc(t("qz.start"))}</button>
                    </div>
                </div>

                <div class="tp-side">
                    <div class="tp-card tp-mistakes">
                        <h3 class="tp-card-title"><i class="fa-solid fa-rotate-left"></i> ${esc(t("tp.mistakes"))}</h3>
                        <p class="tp-big">${mistakes}</p>
                        <p class="tp-muted">${esc(t("tp.mistakesDesc"))}</p>
                        <button type="button" class="btn btn-primary" id="tpMistakes" ${mistakes ? "" : "disabled"}><i class="fa-solid fa-play"></i> ${esc(t("tp.mistakesStart"))}</button>
                        ${mistakes ? `<button type="button" class="tp-text-btn" id="tpClearMistakes">${esc(t("tp.clearMistakes"))}</button>` : ""}
                    </div>
                    ${statsCard()}
                </div>
            </div>`;

        p.querySelectorAll("[data-chips] .tp-chip").forEach((b) => b.addEventListener("click", () => {
            const group = b.parentElement.dataset.chips;
            const v = b.dataset.value;
            if (group === "level") { prefs.level = v; prefs.chapters = []; }
            if (group === "type") { prefs.type = v; prefs.chapters = []; }
            if (group === "count") prefs.count = parseInt(v, 10);
            if (group === "timer") prefs.timer = v;
            savePrefs();
            renderPractice();
        }));
        p.querySelectorAll("[data-ch]").forEach((b) => b.addEventListener("click", () => {
            if (b.dataset.ch === "all") prefs.chapters = [];
            else {
                const n = parseInt(b.dataset.ch, 10);
                prefs.chapters = prefs.chapters.includes(n) ? prefs.chapters.filter((x) => x !== n) : prefs.chapters.concat(n);
            }
            savePrefs();
            renderPractice();
        }));
        document.getElementById("tpStartPractice").addEventListener("click", startPractice);
        document.getElementById("tpMistakes").addEventListener("click", startMistakes);
        const clear = document.getElementById("tpClearMistakes");
        if (clear) clear.addEventListener("click", () => {
            if (!confirm(t("tp.confirmClearMistakes"))) return;
            Q.store.set(Q.KEYS.mistakes, {});
            renderPractice();
        });
    }

    function statsCard() {
        const h = Q.getHistory();
        if (!h.length) return "";
        const practice = h.filter((x) => x.kind !== "mock");
        const avg = practice.length ? Math.round(practice.reduce((s, x) => s + x.percent, 0) / practice.length) : 0;
        const passed = practice.filter((x) => x.percent >= Q.PASS_PERCENT).length;
        return `<div class="tp-card">
            <h3 class="tp-card-title"><i class="fa-solid fa-chart-simple"></i> ${esc(t("tp.yourStats"))}</h3>
            <div class="tp-stats">
                <div><strong>${h.length}</strong><span>${esc(t("tp.statTaken"))}</span></div>
                <div><strong>${avg}%</strong><span>${esc(t("tp.statAvg"))}</span></div>
                <div><strong>${passed}</strong><span>${esc(t("tp.statPassed"))}</span></div>
            </div>
        </div>`;
    }

    function startPractice() {
        const level = prefs.level;
        const type = prefs.type;
        const count = prefs.count;
        const key = `practice:${level}:${type}`;
        const chaptersSel = prefs.chapters.slice();
        Q.open({
            key,
            kind: "practice",
            badge: `${level.toUpperCase()} · ${typeLabel(type)}`,
            title: t("tp.practiceTitle", { level: level.toUpperCase(), type: typeLabel(type) }),
            href: "quiz.html#practice",
            count,
            timer: prefs.timer,
            onClose: rerenderCurrent,
            build: () => {
                let entries;
                if (type === "mixed") {
                    entries = TYPES.reduce((all, ty) => all.concat(Q.levelEntries(ty, level)), []);
                } else {
                    entries = Q.levelEntries(type, level, chaptersSel);
                }
                return Q.buildQuestions(entries, count, key + (chaptersSel.length ? ":" + chaptersSel.join(",") : ""));
            }
        });
    }

    function startMistakes() {
        const entries = Q.mistakeEntries();
        const count = Math.min(20, entries.length);
        Q.open({
            key: "mistakes",
            kind: "mistakes",
            badge: t("tp.mistakes"),
            title: t("tp.mistakesTitle"),
            href: "quiz.html#practice",
            count,
            onClose: rerenderCurrent,
            build: () => Q.buildQuestions(Q.mistakeEntries(), count, null)
        });
    }

    /* ==========================================
       CHAPTER & TOPIC QUIZZES
    ========================================== */

    function renderChapters() {
        const p = panels.chapters;
        const isTopics = prefs.chType === "topics";
        let rows;
        if (isTopics) {
            const topics = typeof vocabularyTopicsData !== "undefined" ? vocabularyTopicsData : [];
            rows = topics.map((tp, i) => ({
                n: i + 1, title: tp.title, key: `topic:${tp.id}`, count: tp.items.length,
                href: `vocabulary-topic.html?topic=${encodeURIComponent(tp.id)}`,
                open: () => Q.openTopicQuiz(tp.id, tp.title, rerenderCurrent)
            }));
        } else {
            const flat = Q.levelFlat(prefs.chType, prefs.chLevel);
            const raw = Q.levelRaw ? Q.levelRaw(prefs.chType, prefs.chLevel) : null;
            const order = raw && typeof chapterOrder === "function" ? chapterOrder(raw) : flat.chapters.map((_, n) => n);
            rows = order.map((i, shown) => ({ c: flat.chapters[i], i, shown })).map(({ c, i, shown }) => ({
                n: shown + 1, title: chTitle(c.title), key: `chapter:${prefs.chType}:${prefs.chLevel}:${i + 1}`, count: c.itemCount,
                href: `chapter.html?level=${prefs.chLevel}&type=${prefs.chType}&chapter=${i + 1}`,
                open: () => Q.openChapterQuiz(prefs.chType, prefs.chLevel, i + 1, chTitle(c.title), rerenderCurrent)
            }));
        }
        const passedCount = rows.filter((r) => Q.bestFor(r.key) >= Q.PASS_PERCENT).length;

        p.innerHTML = `
            <div class="tp-card">
                <div class="tp-filter-row">
                    ${isTopics ? "" : `<div><p class="tp-label">${esc(t("tp.level"))}</p>${chips("chLevel", levelItems(), prefs.chLevel)}</div>`}
                    <div><p class="tp-label">${esc(t("tp.content"))}</p>${chips("chType", TYPES.concat("topics").map((v) => ({ value: v, label: esc(typeLabel(v)) })), prefs.chType)}</div>
                </div>
                <p class="tp-progress-line"><i class="fa-solid fa-circle-check"></i> ${esc(t("tp.chaptersPassed", { n: passedCount, total: rows.length }))}</p>
                <div class="tp-progress"><div style="width:${rows.length ? (passedCount / rows.length) * 100 : 0}%"></div></div>
                <ul class="tp-chapter-list">
                    ${rows.map((r, i) => {
                        const best = Q.bestFor(r.key);
                        const tries = Q.attemptsFor(r.key);
                        return `<li class="${best >= Q.PASS_PERCENT ? "passed" : ""}">
                            <span class="tp-ch-num">${dg(r.n)}</span>
                            <div class="tp-ch-text">
                                <a href="${r.href}">${esc(r.title)}</a>
                                <small>${esc(t("tp.items", { n: r.count }))}${tries ? ` · ${esc(t("qz.setup.best", { best, tries }))}` : ""}</small>
                            </div>
                            ${best >= Q.PASS_PERCENT ? `<span class="tp-pass-badge"><i class="fa-solid fa-circle-check"></i> ${esc(t("qz.passedBadge"))}</span>` : ""}
                            <button type="button" class="btn btn-primary tp-ch-btn" data-row="${i}"><i class="fa-solid fa-play"></i> <span>${esc(t("tp.quiz"))}</span></button>
                        </li>`;
                    }).join("")}
                </ul>
            </div>`;

        p.querySelectorAll("[data-chips] .tp-chip").forEach((b) => b.addEventListener("click", () => {
            const group = b.parentElement.dataset.chips;
            prefs[group] = b.dataset.value;
            savePrefs();
            renderChapters();
        }));
        p.querySelectorAll(".tp-ch-btn").forEach((b) => b.addEventListener("click", () => rows[parseInt(b.dataset.row, 10)].open()));
    }

    /* ==========================================
       JLPT MOCK TESTS
    ========================================== */

    // Five mock sets per level is the full set — no "more coming" card then.
    const FULL_SETS = 5;

    function mockAttempts(id) {
        return Q.store.get("enMockAttempts", []).filter((a) => a.test === id);
    }

    function renderMock() {
        const p = panels.mock;
        const level = prefs.mockLevel;
        const f = FMT ? FMT.LEVELS[level] : null;
        const sets = MOCKS.filter((m) => m.level === level);
        const lang = Q.uiLang();
        const totalMin = f ? f.sections.reduce((s, x) => s + x.minutes, 0) : 0;

        p.innerHTML = `
            <div class="tp-card">
                <p class="tp-label">${esc(t("tp.level"))}</p>
                ${chips("mockLevel", levelItems(), level)}
                ${f ? `<div class="tp-format">
                    <h3 class="tp-card-title"><i class="fa-solid fa-clipboard-list"></i> ${esc(t("tp.formatTitle", { level: level.toUpperCase() }))}</h3>
                    <div class="tp-format-sections">
                        ${f.sections.map((s, i) => `<div class="tp-format-sec">
                            <span class="tp-format-n">${i + 1}</span>
                            <div><strong lang="ja">${esc(s.name.ja)}</strong>${lang !== "ja" ? `<small>${esc(L(s.name))}</small>` : ""}</div>
                            <span class="tp-format-min"><i class="fa-regular fa-clock"></i> ${esc(t("mk.minutes", { n: s.minutes }))}</span>
                        </div>`).join("")}
                    </div>
                    <p class="tp-muted"><i class="fa-solid fa-flag-checkered"></i> ${esc(t("tp.formatPass", { pass: f.passTotal, max: f.maxTotal, min: totalMin }))}
                        ${f.groups.map((g) => `${esc(L(g.name))} ≥ ${g.min}/${g.max}`).join(" · ")}</p>
                </div>` : ""}
            </div>

            <div class="tp-mock-grid">
                ${sets.map((m) => {
                    // Best/last score and pass badge describe full tests only;
                    // part-practice attempts are scored out of a smaller max.
                    const atts = mockAttempts(m.id).filter((a) => !a.part);
                    const last = atts[0];
                    const best = atts.reduce((b, a) => Math.max(b, a.result.total), -1);
                    return `<div class="tp-card tp-mock-card">
                        <div class="tp-mock-top">
                            <span class="badge-lvl ${level}">JLPT ${level.toUpperCase()}</span>
                            ${last ? `<span class="mk-pill ${last.result.passed ? "pass" : "fail"}">${esc(last.result.passed ? t("mk.passed") : t("mk.failed"))}</span>` : `<span class="tp-new">${esc(t("tp.new"))}</span>`}
                        </div>
                        <h3>${esc(t("tp.mockN", { n: m.set }))}</h3>
                        <ul class="tp-mock-facts">
                            <li><i class="fa-solid fa-list-check"></i> ${esc(t("tp.nQuestions", { n: m.questions }))}</li>
                            <li><i class="fa-regular fa-clock"></i> ${esc(t("mk.minutes", { n: totalMin }))}</li>
                            <li><i class="fa-solid fa-headphones"></i> ${esc(t("tp.withAudio"))}</li>
                        </ul>
                        ${atts.length ? `<p class="tp-muted">${esc(t("tp.mockBest", { best, max: f.maxTotal, tries: atts.length }))}</p>` : ""}
                        <div class="tp-mock-actions">
                            <a class="btn btn-primary" href="mock-test.html?id=${m.id}"><i class="fa-solid fa-play"></i> ${esc(atts.length ? t("mk.retake") : t("mk.start"))}</a>
                            ${last ? `<a class="btn btn-outline" href="mock-test.html?id=${m.id}&attempt=${last.aid}">${esc(t("mk.viewResult"))}</a>` : ""}
                        </div>
                        <div class="tp-mock-parts">
                            <span>${esc(t("mk.parts.short"))}</span>
                            <div>
                                <a href="mock-test.html?id=${m.id}&part=vocab"><i class="fa-solid fa-font"></i> ${esc(t("mk.part.vocab"))}</a>
                                <a href="mock-test.html?id=${m.id}&part=grammar"><i class="fa-solid fa-book-open"></i> ${esc(t("mk.part.grammar"))}</a>
                                <a href="mock-test.html?id=${m.id}&part=listening"><i class="fa-solid fa-headphones"></i> ${esc(t("mk.part.listening"))}</a>
                            </div>
                        </div>
                    </div>`;
                }).join("")}
                ${sets.length < FULL_SETS ? `<div class="tp-card tp-mock-card tp-soon">
                    <i class="fa-solid fa-hourglass-half"></i>
                    <h3>${esc(sets.length ? t("tp.moreSoon") : t("tp.mockSoon", { level: level.toUpperCase() }))}</h3>
                    <p class="tp-muted">${esc(t("tp.mockSoonDesc"))}</p>
                    <button type="button" class="btn btn-outline" id="tpGoPractice">${esc(t("tp.practiceInstead"))}</button>
                </div>` : ""}
            </div>
            <p class="mk-disclaimer"><i class="fa-solid fa-circle-info"></i> ${esc(t("mk.disclaimer"))}</p>`;

        p.querySelectorAll("[data-chips] .tp-chip").forEach((b) => b.addEventListener("click", () => {
            prefs.mockLevel = b.dataset.value;
            savePrefs();
            renderMock();
        }));
        document.getElementById("tpGoPractice")?.addEventListener("click", () => {
            prefs.level = level;
            prefs.type = "mixed";
            selectTab("practice", true);
        });
    }

    /* ==========================================
       HISTORY
    ========================================== */

    function renderHistory() {
        const p = panels.history;
        const h = Q.getHistory();
        const kindLabel = (k) => t(`tp.kind.${k}`);
        p.innerHTML = `
            <div class="tp-card">
                <div class="tp-history-head">
                    <h3 class="tp-card-title"><i class="fa-solid fa-clock-rotate-left"></i> ${esc(t("tp.historyTitle"))}</h3>
                    ${h.length ? `<button type="button" class="tp-text-btn" id="tpClearHistory">${esc(t("tp.clearHistory"))}</button>` : ""}
                </div>
                <p class="tp-muted">${esc(t("tp.historyNote"))}</p>
                ${h.length ? `<div class="tp-table-wrap"><table class="mk-table">
                    <thead><tr><th>${esc(t("mk.date"))}</th><th>${esc(t("tp.quizCol"))}</th><th>${esc(t("mk.score"))}</th><th>${esc(t("mk.result"))}</th></tr></thead>
                    <tbody>${h.slice(0, 100).map((x) => {
                        const passed = x.kind === "mock" ? x.passed : x.percent >= Q.PASS_PERCENT;
                        const title = x.titles ? L(x.titles) : x.title;
                        return `<tr>
                            <td><small>${esc(new Date(x.at).toLocaleString())}</small></td>
                            <td><span class="tp-kind">${esc(kindLabel(x.kind))}</span> ${x.badge ? `<small class="tp-muted">${esc(x.badge)}</small><br>` : ""}
                                ${x.href ? `<a href="${esc(x.href)}">${esc(title)}</a>` : esc(title)}</td>
                            <td><strong>${x.kind === "mock" ? `${x.score}/${x.maxScore}` : `${x.percent}%`}</strong><br><small class="tp-muted">${x.correct}/${x.total}</small></td>
                            <td><span class="mk-pill ${passed ? "pass" : "fail"}">${esc(passed ? t("mk.passed") : t("tp.notYet"))}</span></td>
                        </tr>`;
                    }).join("")}</tbody></table></div>`
                    : `<p class="qz-empty">${esc(t("tp.noHistory"))}</p>`}
            </div>`;
        const clear = document.getElementById("tpClearHistory");
        if (clear) clear.addEventListener("click", () => {
            if (!confirm(t("tp.confirmClearHistory"))) return;
            Q.store.set(Q.KEYS.history, []);
            renderHistory();
        });
    }

    /* ---------------- boot ---------------- */

    document.addEventListener("i18n:change", rerenderCurrent);

    const hashTab = (window.location.hash || "").replace("#", "");
    selectTab(panels[hashTab] ? hashTab : prefs.tab, false);

    window.addEventListener("hashchange", () => {
        const name = window.location.hash.replace("#", "");
        if (panels[name] && name !== prefs.tab) selectTab(name, false);
    });

})();
