/* ==========================================
   FLASHCARD REVIEW PAGE (pages/review.html)
   ?level=n5&type=vocabulary&chapter=3 preselects
   a deck (chapter is optional; omitted = the
   whole level, new cards in course order).

   Three screens, all rendered into #reviewApp:
     setup   — pick level / type / chapter, see
               due + new counts, start
     card    — front, "Show answer", back, then
               Again / Hard / Good / Easy
     summary — what was done, what's due next

   Scheduling + storage: js/srs.js (localStorage).
   Card content comes straight from data/*.js, so
   every chapter of every level is reviewable
   with no extra authoring. Like the chapter
   pages, N4–N1 need a session (N5 is open).
   Keys: Space/Enter = show answer, 1–4 = rate.
========================================== */

(function () {

    const SRS = window.EasyNihongoSRS;
    const app = document.getElementById("reviewApp");
    if (!SRS || !app) return;

    const LEVELS = ["n5", "n4", "n3", "n2", "n1"];
    const TYPES = ["vocabulary", "kanji", "grammar"];
    const TYPE_ICONS = { vocabulary: "fa-book-open", kanji: "fa-language", grammar: "fa-diagram-project" };
    const TYPE_DATA = {
        vocabulary: typeof vocabularyData !== "undefined" ? vocabularyData : null,
        kanji: typeof kanjiData !== "undefined" ? kanjiData : null,
        grammar: typeof grammarData !== "undefined" ? grammarData : null
    };
    const NEW_CHOICES = [5, 10, 20, 0]; // 0 = no limit
    const PREFIX = { vocabulary: "v", kanji: "k", grammar: "g" };

    /* ---------------- strings ---------------- */

    let uiLang = "en";
    try { uiLang = localStorage.getItem("lang") || "en"; } catch (e) { /* storage blocked */ }

    function t(key, vars) {
        const dict = window[uiLang.toUpperCase() + "_STRINGS"] || {};
        let s = dict[key];
        if (s === undefined) s = (window.EN_STRINGS || {})[key];
        if (s === undefined) s = key;
        if (vars) s = s.replace(/\{(\w+)\}/g, (m, k) => (vars[k] !== undefined ? vars[k] : m));
        return s;
    }

    function esc(s) {
        return String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
    }

    // Word meanings / example translations follow the EN / বাং content
    // toggle (same "contentLang" key as the chapter pages).
    let contentLang = "en";
    try {
        contentLang = localStorage.getItem("contentLang") || (localStorage.getItem("lang") === "bn" ? "bn" : "en");
    } catch (e) { /* storage blocked */ }

    function mean(m) {
        if (!m) return "";
        return m[contentLang] || m.en || "";
    }

    /* ---------------- state ---------------- */

    const params = new URLSearchParams(window.location.search);
    const prefs = SRS.prefs();
    const sel = {
        level: LEVELS.includes(params.get("level")) ? params.get("level") : "n5",
        type: TYPES.includes(params.get("type")) ? params.get("type") : "vocabulary",
        chapter: parseInt(params.get("chapter"), 10) || 0
    };
    let loggedIn = false;
    let screen = "setup";
    let session = null;

    function levelFlat(type, level) {
        const src = TYPE_DATA[type];
        return src && src[level] ? flattenLevel(src[level]) : { chapters: [], items: [] };
    }

    // Every card of the selected deck, in course order.
    function deckCards() {
        const flat = levelFlat(sel.type, sel.level);
        const cards = [];
        flat.chapters.forEach((ch, ci) => {
            if (sel.chapter && sel.chapter !== ci + 1) return;
            for (let i = ch.startIndex; i <= ch.endIndex; i++) {
                const item = flat.items[i];
                cards.push({ id: SRS.cardId(sel.type, sel.level, item), item, type: sel.type, level: sel.level, chapter: ci + 1, chapterTitle: ch.title });
            }
        });
        return cards;
    }

    const deckKey = () => `${sel.type}|${sel.level}`;

    function newAllowance() {
        if (!prefs.newPerDay) return Infinity;
        return Math.max(0, prefs.newPerDay - SRS.newDoneToday(deckKey()));
    }

    function buildQueue() {
        const cards = deckCards();
        const states = SRS.all();
        const today = SRS.today();
        const due = cards.filter((c) => states[c.id] && states[c.id][4] <= today)
            .sort((a, b) => states[a.id][4] - states[b.id][4]);
        const fresh = cards.filter((c) => !states[c.id]).slice(0, newAllowance());
        // Mix new cards in among the reviews (one new after every two
        // reviews) so a long backlog doesn't hide them all at the end.
        const queue = [];
        while (due.length || fresh.length) {
            if (due.length) queue.push(due.shift());
            if (due.length) queue.push(due.shift());
            if (fresh.length) queue.push(Object.assign(fresh.shift(), { isNew: true }));
        }
        return queue;
    }

    /* ---------------- setup screen ---------------- */

    function chip(group, value, label, active, extra) {
        return `<button type="button" class="rv-chip${active ? " active" : ""}${extra && extra.locked ? " locked" : ""}" data-group="${group}" data-value="${value}">${extra && extra.locked ? '<i class="fa-solid fa-lock"></i> ' : ""}${label}</button>`;
    }

    function otherDecksHtml() {
        const states = SRS.all();
        const today = SRS.today();
        const counts = {};
        Object.entries(states).forEach(([id, s]) => {
            if (s[4] > today) return;
            const [p, level] = id.split("|");
            const type = Object.keys(PREFIX).find((k) => PREFIX[k] === p);
            if (!type) return;
            const k = `${type}|${level}`;
            counts[k] = (counts[k] || 0) + 1;
        });
        const entries = Object.entries(counts).filter(([k]) => k !== deckKey() || sel.chapter);
        if (!entries.length) return "";
        return `
            <div class="rv-other">
                <h3><i class="fa-solid fa-bell"></i> ${esc(t("srs.otherDue"))}</h3>
                <div class="rv-other-list">
                    ${entries.map(([k, n]) => {
                        const [type, level] = k.split("|");
                        return `<button type="button" class="rv-other-btn" data-type="${type}" data-level="${level}">${level.toUpperCase()} · ${esc(t("srs.type." + type))} <span class="rv-badge">${n}</span></button>`;
                    }).join("")}
                </div>
            </div>`;
    }

    function renderSetup() {
        screen = "setup";
        const flat = levelFlat(sel.type, sel.level);
        if (sel.chapter > flat.chapters.length) sel.chapter = 0;
        const cards = deckCards();
        const st = SRS.stats(cards.map((c) => c.id));
        const newToday = Math.min(st.fresh, newAllowance());
        const total = st.due + newToday;

        app.innerHTML = `
            <div class="rv-setup">
                <div class="rv-panel">
                    <div class="rv-row">
                        <span class="rv-label">${esc(t("srs.level"))}</span>
                        <div class="rv-chips">${LEVELS.map((l) => chip("level", l, l.toUpperCase(), l === sel.level, { locked: l !== "n5" && !loggedIn })).join("")}</div>
                    </div>
                    <div class="rv-row">
                        <span class="rv-label">${esc(t("srs.type"))}</span>
                        <div class="rv-chips">${TYPES.map((ty) => chip("type", ty, `<i class="fa-solid ${TYPE_ICONS[ty]}"></i> ${esc(t("srs.type." + ty))}`, ty === sel.type)).join("")}</div>
                    </div>
                    <div class="rv-row">
                        <label class="rv-label" for="rvChapter">${esc(t("srs.chapter"))}</label>
                        <select id="rvChapter" class="rv-select">
                            <option value="0">${esc(t("srs.allChapters"))}</option>
                            ${flat.chapters.map((c, i) => `<option value="${i + 1}"${sel.chapter === i + 1 ? " selected" : ""}>${i + 1}. ${esc(c.title)}</option>`).join("")}
                        </select>
                    </div>
                    <div class="rv-row">
                        <span class="rv-label">${esc(t("srs.newPerDay"))}</span>
                        <div class="rv-chips">${NEW_CHOICES.map((n) => chip("new", n, n ? String(n) : esc(t("srs.all")), n === prefs.newPerDay)).join("")}</div>
                    </div>
                    <label class="rv-check">
                        <input type="checkbox" id="rvReverse"${prefs.reverse ? " checked" : ""}>
                        <span>${esc(t("srs.reverse"))}</span>
                    </label>
                </div>

                <div class="rv-stats">
                    <div class="rv-stat due"><strong>${st.due}</strong><span>${esc(t("srs.stat.due"))}</span></div>
                    <div class="rv-stat new"><strong>${newToday}</strong><span>${esc(t("srs.stat.new"))}</span></div>
                    <div class="rv-stat"><strong>${st.seen}<small> / ${st.total}</small></strong><span>${esc(t("srs.stat.seen"))}</span></div>
                    <div class="rv-stat"><strong>${st.mature}</strong><span>${esc(t("srs.stat.mature"))}</span></div>
                </div>

                ${total
                    ? `<button type="button" class="btn btn-primary rv-start" id="rvStart"><i class="fa-solid fa-play"></i> ${esc(t("srs.start", { n: total }))}</button>`
                    : `<p class="rv-empty"><i class="fa-solid fa-circle-check"></i> ${esc(t("srs.nothing"))}</p>`}

                ${otherDecksHtml()}

                <p class="rv-note">
                    <span class="rv-keys"><i class="fa-solid fa-keyboard"></i> ${esc(t("srs.keys"))}<br></span>
                    <i class="fa-solid fa-floppy-disk"></i> ${esc(t("srs.localNote"))}
                    ${st.seen ? ` · <button type="button" class="rv-link" id="rvReset">${esc(t("srs.reset"))}</button>` : ""}
                </p>
            </div>`;

        app.querySelectorAll(".rv-chip").forEach((b) => b.addEventListener("click", () => {
            const { group, value } = b.dataset;
            if (group === "level") {
                if (b.classList.contains("locked")) {
                    window.location.href = `login.html?redirect=${encodeURIComponent(`review.html?level=${value}&type=${sel.type}`)}`;
                    return;
                }
                sel.level = value;
                sel.chapter = 0;
            }
            if (group === "type") { sel.type = value; sel.chapter = 0; }
            if (group === "new") { prefs.newPerDay = Number(value); SRS.setPrefs({ newPerDay: prefs.newPerDay }); }
            syncUrl();
            renderSetup();
        }));
        app.querySelector("#rvChapter").addEventListener("change", (e) => {
            sel.chapter = Number(e.target.value);
            syncUrl();
            renderSetup();
        });
        app.querySelector("#rvReverse").addEventListener("change", (e) => {
            prefs.reverse = e.target.checked;
            SRS.setPrefs({ reverse: prefs.reverse });
        });
        app.querySelectorAll(".rv-other-btn").forEach((b) => b.addEventListener("click", () => {
            if (b.dataset.level !== "n5" && !loggedIn) return;
            sel.level = b.dataset.level;
            sel.type = b.dataset.type;
            sel.chapter = 0;
            syncUrl();
            renderSetup();
        }));
        app.querySelector("#rvStart")?.addEventListener("click", startSession);
        app.querySelector("#rvReset")?.addEventListener("click", () => {
            const deckName = `${sel.level.toUpperCase()} ${t("srs.type." + sel.type)}${sel.chapter ? ` · ${sel.chapter}` : ""}`;
            if (!window.confirm(t("srs.resetConfirm", { deck: deckName }))) return;
            SRS.reset(cards.map((c) => c.id));
            renderSetup();
        });
    }

    function syncUrl() {
        const q = new URLSearchParams({ level: sel.level, type: sel.type });
        if (sel.chapter) q.set("chapter", sel.chapter);
        history.replaceState(null, "", `review.html?${q}`);
    }

    /* ---------------- card screen ---------------- */

    function startSession() {
        const queue = buildQueue();
        if (!queue.length) return renderSetup();
        session = { queue, pos: 0, shown: false, reviewed: 0, firstTry: 0, again: new Set(), total: queue.length };
        screen = "card";
        renderCard();
        window.scrollTo({ top: app.getBoundingClientRect().top + window.scrollY - 90, behavior: "smooth" });
    }

    function frontHtml(card) {
        const it = card.item;
        if (prefs.reverse) {
            return `<p class="rv-front-meaning">${esc(mean(it.meanings))}</p>`;
        }
        if (card.type === "vocabulary") return `<p class="rv-front-jp" lang="ja">${esc(it.word)}</p>`;
        if (card.type === "kanji") return `<p class="rv-front-jp rv-front-kanji" lang="ja">${esc(it.char)}</p>`;
        return `<p class="rv-front-jp rv-front-grammar" lang="ja">${esc(it.pattern)}</p>`;
    }

    function exampleHtml(jp, reading, translation) {
        if (!jp) return "";
        return `
            <div class="lesson-example">
                <div class="lesson-example-text">
                    <p class="example-jp" lang="ja">${esc(jp)}</p>
                    ${reading ? `<p class="example-reading">${esc(reading)}</p>` : ""}
                    <p class="example-translation">${esc(translation)}</p>
                </div>
                <button type="button" class="audio-btn" data-speak="${esc(jp)}" title="${esc(t("learn.listen"))}"><i class="fa-solid fa-volume-high"></i></button>
            </div>`;
    }

    function backHtml(card) {
        const it = card.item;
        let head = "";
        let extra = "";
        if (card.type === "vocabulary") {
            head = `<span class="lesson-word" lang="ja">${esc(it.word)}</span>${it.reading ? `<span class="lesson-reading">${esc(it.reading)}</span>` : ""}`;
            if (it.example) extra = exampleHtml(it.example.jp, it.example.reading, mean(it.example.meanings));
        } else if (card.type === "kanji") {
            head = `<span class="lesson-word kanji-char-lg" lang="ja">${esc(it.char)}</span>`;
            const words = (it.examples || []).slice(0, 3)
                .map((ex) => `<li><span class="kanji-example-word" lang="ja">${esc(ex.word)}</span>${ex.reading ? ` <span class="kanji-example-reading">(${esc(ex.reading)})</span>` : ""} — ${esc(mean(ex.meanings))}</li>`).join("");
            extra = `<div class="kanji-readings"><strong>On:</strong> ${esc(it.on || "—")} &nbsp;&nbsp; <strong>Kun:</strong> ${esc(it.kun || "—")}</div>
                ${words ? `<ul class="kanji-examples">${words}</ul>` : ""}`;
        } else {
            head = `<span class="lesson-word rv-front-grammar" lang="ja">${esc(it.pattern)}</span>`;
            const ex = (it.examples || [])[0];
            extra = `${(it.connection || []).length ? `<div class="grammar-connection"><span class="section-label">接続 &middot; Connection</span><ul>${it.connection.map((c) => `<li>${esc(c)}</li>`).join("")}</ul></div>` : ""}
                ${ex ? exampleHtml(ex.jp, ex.reading, contentLang === "bn" ? (ex.bn || ex.en) : ex.en) : ""}`;
        }
        return `
            <div class="lesson-item-main">${head}</div>
            <p class="meaning">${esc(mean(it.meanings))}</p>
            ${extra}`;
    }

    function speakText(card) {
        const it = card.item;
        if (card.type === "vocabulary") return it.word;
        if (card.type === "kanji") return it.char;
        return (it.pattern || "").replace(/[〜～「」]/g, "");
    }

    function fmtInterval(days) {
        return days ? t("srs.days", { n: days }) : t("srs.soon");
    }

    function renderCard() {
        const card = session.queue[session.pos];
        const state = SRS.all()[card.id];
        const iv = SRS.preview(state);
        const done = session.pos;
        const pct = Math.round((done / session.queue.length) * 100);
        const chapterHref = `chapter.html?level=${card.level}&type=${card.type}&chapter=${card.chapter}`;

        app.innerHTML = `
            <div class="rv-session">
                <div class="rv-topbar">
                    <button type="button" class="rv-link" id="rvQuit"><i class="fa-solid fa-arrow-left"></i> ${esc(t("srs.backToSetup"))}</button>
                    <span class="rv-count">${esc(t("srs.progress", { done, total: session.queue.length }))}</span>
                </div>
                <div class="rv-progress"><div style="width:${pct}%"></div></div>

                <div class="rv-card${session.shown ? " shown" : ""}">
                    <div class="rv-card-meta">
                        ${card.isNew ? `<span class="rv-tag new">${esc(t("srs.newTag"))}</span>` : ""}
                        <span>${card.level.toUpperCase()} · ${esc(t("srs.type." + card.type))} · <a href="${chapterHref}">${esc(t("srs.chapterN", { n: card.chapter }))}</a></span>
                    </div>
                    ${session.shown ? `<div class="rv-back">${backHtml(card)}</div>` : `<div class="rv-front">${frontHtml(card)}</div>`}
                    <button type="button" class="audio-btn rv-audio" data-speak="${esc(speakText(card))}" title="${esc(t("learn.listen"))}"><i class="fa-solid fa-volume-high"></i></button>
                </div>

                ${session.shown ? `
                <div class="rv-rate">
                    ${["again", "hard", "good", "easy"].map((r, i) => `
                        <button type="button" class="rv-rate-btn ${r}" data-rate="${r}">
                            <strong>${esc(t("srs." + r))}</strong>
                            <small>${esc(fmtInterval(iv[r]))}</small>
                            <kbd>${i + 1}</kbd>
                        </button>`).join("")}
                </div>` : `
                <button type="button" class="btn btn-primary rv-show" id="rvShow">${esc(t("srs.show"))} <kbd>Space</kbd></button>`}
            </div>`;

        app.querySelector("#rvQuit").addEventListener("click", () => { session = null; renderSetup(); });
        app.querySelector("#rvShow")?.addEventListener("click", show);
        app.querySelectorAll(".rv-rate-btn").forEach((b) => b.addEventListener("click", () => answer(b.dataset.rate)));
        const speechOk = window.EasyNihongoSpeech && window.EasyNihongoSpeech.isSupported();
        app.querySelectorAll(".audio-btn").forEach((b) => {
            if (!speechOk) { b.disabled = true; return; }
            b.addEventListener("click", () => window.EasyNihongoSpeech.speak(b.dataset.speak));
        });
    }

    function show() {
        if (!session || session.shown) return;
        session.shown = true;
        renderCard();
    }

    function answer(rating) {
        const card = session.queue[session.pos];
        if (card.isNew && !card.countedNew) {
            SRS.addNewDone(deckKey());
            card.countedNew = true;
        }
        SRS.rate(card.id, rating);
        if (rating === "again") {
            session.again.add(card.id);
            // Show it again later in this session (a few cards on).
            const at = Math.min(session.queue.length, session.pos + 4);
            session.queue.splice(at, 0, Object.assign({}, card, { isNew: false }));
        } else {
            session.reviewed += 1;
            if (!session.again.has(card.id)) session.firstTry += 1;
        }
        session.pos += 1;
        session.shown = false;
        if (session.pos >= session.queue.length) return renderSummary();
        renderCard();
    }

    /* ---------------- summary ---------------- */

    function renderSummary() {
        screen = "summary";
        const cards = deckCards();
        const states = SRS.all();
        const tomorrow = SRS.today() + 1;
        const dueTomorrow = cards.filter((c) => states[c.id] && states[c.id][4] <= tomorrow).length;
        const pct = session.reviewed ? Math.round((session.firstTry / session.reviewed) * 100) : 0;
        app.innerHTML = `
            <div class="rv-summary">
                <div class="rv-summary-icon"><i class="fa-solid fa-trophy"></i></div>
                <h2>${esc(t("srs.doneTitle"))}</h2>
                <p>${esc(t("srs.doneText", { n: session.reviewed, pct }))}</p>
                <p class="rv-muted">${esc(t("srs.doneNext", { n: dueTomorrow }))}</p>
                <div class="rv-summary-actions">
                    <button type="button" class="btn btn-primary" id="rvBack"><i class="fa-solid fa-layer-group"></i> ${esc(t("srs.backToSetup"))}</button>
                </div>
            </div>`;
        session = null;
        app.querySelector("#rvBack").addEventListener("click", renderSetup);
    }

    /* ---------------- keyboard ---------------- */

    document.addEventListener("keydown", (e) => {
        if (screen !== "card" || !session) return;
        if (e.target.closest("input, select, textarea")) return;
        if (!session.shown && (e.key === " " || e.key === "Enter")) {
            e.preventDefault();
            show();
            return;
        }
        if (session.shown) {
            const r = { 1: "again", 2: "hard", 3: "good", 4: "easy" }[e.key];
            if (r) { e.preventDefault(); answer(r); }
        }
    });

    /* ---------------- language ---------------- */

    function rerender() {
        if (screen === "setup") renderSetup();
        else if (screen === "card" && session) renderCard();
    }

    document.addEventListener("i18n:change", (e) => {
        uiLang = (e.detail && e.detail.lang) || uiLang;
        rerender();
    });

    const langToggleBtn = document.getElementById("langToggleBtn");
    const langToggleLabel = document.getElementById("langToggleLabel");
    const paintToggle = () => { if (langToggleLabel) langToggleLabel.textContent = contentLang === "bn" ? "বাং" : "EN"; };
    paintToggle();
    langToggleBtn?.addEventListener("click", () => {
        contentLang = contentLang === "bn" ? "en" : "bn";
        try { localStorage.setItem("contentLang", contentLang); } catch (e) { /* storage blocked */ }
        paintToggle();
        rerender();
    });

    /* ---------------- start ---------------- */

    renderSetup();

    fetch("/api/auth/me", { credentials: "same-origin" })
        .then((res) => (res.ok ? res.json() : null))
        .then((data) => {
            loggedIn = !!(data && data.user);
            if (!loggedIn && sel.level !== "n5") { sel.level = "n5"; sel.chapter = 0; syncUrl(); }
            if (screen === "setup") renderSetup();
        })
        .catch(() => {
            if (sel.level !== "n5") { sel.level = "n5"; sel.chapter = 0; }
            if (screen === "setup") renderSetup();
        });

})();
