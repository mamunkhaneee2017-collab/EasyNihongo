/* ==========================================
   ONOMATOPOEIA PAGE (pages/onomatopoeia.html)
   1,350+ オノマトペ in importance order:
   tier 1 JLPT (N5 → N1), tier 2 common,
   tier 3 less common, tier 4 rare.

   Data: data/vocabulary/onomatopoeia-data.js
   (groups, intro chart, 210 core cards) and
   onomatopoeia-more-data.js (the long tail),
   which is loaded after the first paint.

   Text follows the navbar language like the
   rest of the content (bn → Bangla, ne →
   Nepali, otherwise English).

   Progress: ⭐ favorite and ✓ learned per word
   are saved on the account (/api/progress,
   contentType "onomatopoeia", itemIndex = n);
   "continue from #n" is kept in localStorage.
========================================== */

(function () {

    const core = window.onomatopoeiaCore || [];
    const groups = window.onomatopoeiaGroups || [];
    const types = window.onomatopoeiaTypes || {};
    const Charts = window.EasyNihongoCharts;

    const listEl = document.getElementById("onoList");
    const countEl = document.getElementById("onoCount");
    const moreBtn = document.getElementById("onoMoreBtn");
    const searchEl = document.getElementById("onoSearch");
    const tierChips = document.getElementById("onoTierChips");
    const groupChips = document.getElementById("onoGroupChips");
    const introEl = document.getElementById("onoIntro");
    const progEl = document.getElementById("onoProgress");
    const progChips = document.getElementById("onoProgChips");
    if (!listEl) return;

    const PAGE = 60;
    // Default view: the ~210 words a student actually needs (JLPT +
    // common, tiers 1–2). The long tail is one tap away ("All", or the
    // button under the list), and a search always looks through everything.
    const state = { tier: "core", group: "all", q: "", prog: "all", shown: PAGE };
    // Account progress (null = not known yet, false = not logged in).
    const fav = new Set();
    const learned = new Set();
    let loggedIn = null;
    const TOTAL = 1352;
    const LAST_KEY = "ono.lastSeen";
    let resumeN = 0;
    try { resumeN = parseInt(localStorage.getItem(LAST_KEY), 10) || 0; } catch (e) { /* storage off */ }
    let pendingJump = 0;
    // Pre-set filters from the URL (?group=food, ?tier=1, ?q=word) —
    // used by the related boxes and badges on chapter / topic pages.
    try {
        const params = new URLSearchParams(location.search);
        const g = params.get("group"), tr = params.get("tier"), q = params.get("q");
        if (g && groups.some((x) => x.id === g)) { state.group = g; state.tier = "all"; }
        if (tr && /^[1-4]$/.test(tr)) state.tier = tr;
        if (q) { state.q = q.trim(); state.tier = "all"; if (searchEl) searchEl.value = state.q; }
    } catch (e) { /* old browser */ }
    let all = core.slice();
    let moreLoaded = false;

    /* ---------- language helpers ---------- */

    function siteLang(event) {
        let lang = event && event.detail && event.detail.lang;
        if (!lang) { try { lang = localStorage.getItem("lang") || "en"; } catch (e) { lang = "en"; } }
        return lang;
    }
    let lang = siteLang();
    const contentLang = () => (lang === "bn" || lang === "ne" ? lang : "en");
    const pick = (o) => (o && (o[contentLang()] || o.en)) || "";
    function t(key, fallback) {
        const dict = window[lang.toUpperCase() + "_STRINGS"] || {};
        return dict[key] || (window.EN_STRINGS || {})[key] || fallback;
    }

    const esc = (s) => String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
    const toHira = (s) => String(s || "").replace(/[ァ-ヶ]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0x60));

    /* ---------- labels ---------- */

    const TIERS = [
        { id: "core", key: "ono.tierCore", en: "Most important" },
        { id: "all", key: "ono.tierAll", en: "All" },
        { id: "1", key: "ono.tier1", en: "JLPT N5–N1" },
        { id: "2", key: "ono.tier2", en: "Common" },
        { id: "3", key: "ono.tier3", en: "More" },
        { id: "4", key: "ono.tier4", en: "Rare" }
    ];
    const USE = {
        to: "〜と", suru: "〜する", na: "〜な／だ", no: "〜の",
        n: { key: "ono.useNoun", en: "noun" }, int: { key: "ono.useInt", en: "exclamation" }, adv: { key: "ono.useAdv", en: "adverb" }
    };
    const groupById = Object.fromEntries(groups.map((g) => [g.id, g]));

    /* ---------- intro chart ---------- */

    function renderIntro() {
        if (!introEl || !Charts || !window.onomatopoeiaIntro) return;
        introEl.innerHTML = Charts.render(window.onomatopoeiaIntro, { openFirst: false });
        applyChartLang();
    }
    function applyChartLang() {
        const cl = contentLang();
        document.querySelectorAll(".gc-tr[data-i18n-en]").forEach((el) => {
            el.textContent = (cl === "bn" && el.dataset.i18nBn) || (cl === "ne" && el.dataset.i18nNe) || el.dataset.i18nEn;
        });
    }

    /* ---------- chips ---------- */

    function renderChips() {
        const counts = { all: all.length, core: 0, 1: 0, 2: 0, 3: 0, 4: 0 };
        all.forEach((w) => { counts[w.t]++; if (w.t <= 2) counts.core++; });
        tierChips.innerHTML = TIERS.map((tr) => `
            <button type="button" class="ono-chip ono-tier-chip tier-${tr.id}${state.tier === tr.id ? " active" : ""}" data-tier="${tr.id}" aria-pressed="${state.tier === tr.id}">
                ${esc(t(tr.key, tr.en))} <span class="ono-chip-n">${counts[tr.id] || 0}${!moreLoaded && (tr.id === "3" || tr.id === "4" || tr.id === "all") ? "+" : ""}</span>
            </button>`).join("");
        if (progChips) {
            const PROG = [
                { id: "all", icon: "fa-list", key: "ono.progFilterAll", en: "All words" },
                { id: "todo", icon: "fa-circle", key: "ono.progTodo", en: "Not learned yet" },
                { id: "learned", icon: "fa-circle-check", key: "ono.progLearned", en: "Learned" },
                { id: "fav", icon: "fa-star", key: "ono.progFav", en: "Favorites" }
            ];
            const pc = { all: all.length, todo: all.filter((w) => !learned.has(w.n)).length, learned: all.filter((w) => learned.has(w.n)).length, fav: all.filter((w) => fav.has(w.n)).length };
            progChips.hidden = loggedIn !== true;
            progChips.innerHTML = PROG.map((p) => `
                <button type="button" class="ono-chip ono-prog-chip prog-${p.id}${state.prog === p.id ? " active" : ""}" data-prog="${p.id}" aria-pressed="${state.prog === p.id}">
                    <i class="fa-solid ${p.icon}"></i> ${esc(t(p.key, p.en))} <span class="ono-chip-n">${pc[p.id]}</span>
                </button>`).join("");
        }
        groupChips.innerHTML = [`<button type="button" class="ono-chip${state.group === "all" ? " active" : ""}" data-group="all" aria-pressed="${state.group === "all"}"><i class="fa-solid fa-border-all"></i> ${esc(t("ono.groupAll", "All meanings"))}</button>`]
            .concat(groups.map((g) => `
                <button type="button" class="ono-chip${state.group === g.id ? " active" : ""}" data-group="${g.id}" aria-pressed="${state.group === g.id}">
                    <i class="fa-solid ${esc(g.icon)}"></i> ${esc(pick(g))}
                </button>`)).join("");
    }

    /* ---------- filtering ---------- */

    function matches(w) {
        if (state.tier === "core") { if (w.t > 2 && !state.q) return false; }
        else if (state.tier !== "all" && String(w.t) !== state.tier) return false;
        if (state.group !== "all" && w.g !== state.group) return false;
        if (state.prog === "todo" && learned.has(w.n)) return false;
        if (state.prog === "learned" && !learned.has(w.n)) return false;
        if (state.prog === "fav" && !fav.has(w.n)) return false;
        if (!state.q) return true;
        const q = state.q;
        const hay = [w.w, ...(w.alt || [])].map(toHira).join(" ") + " " +
            [w.m.en, w.m.bn, w.m.ne].join(" ").toLowerCase();
        return hay.includes(toHira(q)) || hay.includes(q.toLowerCase());
    }

    /* ---------- cards ---------- */

    function card(w) {
        const g = groupById[w.g];
        const tierLabel = w.t === 1 && w.lv ? w.lv.toUpperCase() : t(TIERS[w.t].key, TIERS[w.t].en);
        const ty = w.ty && types[w.ty];
        const uses = (w.use || []).map((u) => {
            const lab = USE[u];
            return `<span class="ono-use">${esc(typeof lab === "string" ? lab : t(lab.key, lab.en))}</span>`;
        }).join("");
        const exBlock = (e) => e ? `
                <div class="ono-ex">
                    <div class="ono-ex-line">
                        <span class="ono-ex-jp" lang="ja">${esc(e.jp)}</span>
                        <button class="audio-btn ono-audio-sm" data-speak="${esc(e.jp)}" title="${esc(t("learn.listen", "Listen"))}"><i class="fa-solid fa-volume-high"></i></button>
                    </div>
                    ${e.r ? `<div class="ono-ex-reading" lang="ja">${esc(e.r)}</div>` : ""}
                    <div class="ono-ex-tr">${esc(pick(e))}</div>
                </div>` : "";
        const exs = [w.ex, w.ex2].filter(Boolean);
        const ex = exs.length ? `<div class="ono-exs">${exs.map(exBlock).join("")}</div>` : "";
        const isFav = fav.has(w.n), isLearned = learned.has(w.n);
        return `
            <article class="ono-card tier-${w.t}${isLearned ? " is-learned" : ""}" id="ono-w-${w.n}" data-n="${w.n}">
                <div class="ono-head">
                    <span class="ono-num">${w.n}</span>
                    <div class="ono-word-wrap">
                        <span class="ono-word" lang="ja">${esc(w.w)}</span>
                        ${w.alt && w.alt.length ? `<span class="ono-alt" lang="ja">${esc(w.alt.join("・"))}</span>` : ""}
                    </div>
                    <button class="audio-btn ono-audio" data-speak="${esc(w.w)}" title="${esc(t("learn.listen", "Listen"))}"><i class="fa-solid fa-volume-high"></i></button>
                    ${favBtn(w.n, isFav)}
                </div>
                <div class="ono-badges">
                    <span class="ono-badge ono-badge-tier tier-${w.t}">${esc(tierLabel)}</span>
                    ${g ? `<span class="ono-badge ono-badge-group"><i class="fa-solid ${esc(g.icon)}"></i> ${esc(pick(g))}</span>` : ""}
                    ${ty ? `<span class="ono-badge ono-badge-type" title="${esc(pick(ty))}" lang="ja">${Charts ? Charts.jpHtml(ty.jp) : esc(ty.jp)}</span>` : ""}
                </div>
                <p class="ono-meaning">${esc(pick(w.m))}</p>
                ${uses ? `<div class="ono-uses">${uses}</div>` : ""}
                ${ex}
                <div class="ono-actions">${learnBtn(w.n, isLearned)}</div>
            </article>`;
    }

    function favBtn(n, on) {
        return `<button type="button" class="ono-fav${on ? " active" : ""}" data-fav="${n}" aria-pressed="${on}" title="${esc(t("learn.favorite", "Favorite"))}"><i class="${on ? "fa-solid" : "fa-regular"} fa-star"></i></button>`;
    }
    function learnBtn(n, on) {
        const key = on ? "learn.learned" : "learn.markLearned";
        return `<button type="button" class="ono-learn${on ? " active" : ""}" data-learn="${n}" aria-pressed="${on}"><i class="${on ? "fa-solid" : "fa-regular"} fa-circle-check"></i> ${esc(t(key, on ? "Learned" : "Mark as Learned"))}</button>`;
    }

    function render() {
        const list = all.filter(matches);
        const visible = list.slice(0, state.shown);
        listEl.innerHTML = visible.length
            ? visible.map(card).join("")
            : `<p class="no-results">${esc(t("ono.none", "No words match — try another search or filter."))}</p>`;
        countEl.textContent = t("ono.count", "Showing {shown} of {total} words")
            .replace("{shown}", visible.length).replace("{total}", list.length) +
            (!moreLoaded ? " · " + t("ono.loading", "loading the full list…") : "");
        const left = list.length - visible.length;
        // End of the important words: offer the full list instead.
        const offerAll = left <= 0 && state.tier === "core" && !state.q && state.group === "all" && state.prog === "all";
        moreBtn.hidden = left <= 0 && !offerAll;
        moreBtn.dataset.mode = offerAll ? "all" : "";
        if (left > 0) moreBtn.textContent = t("ono.loadMore", "Show {n} more").replace("{n}", Math.min(PAGE, left));
        else if (offerAll) moreBtn.textContent = t("ono.showAllWords", "See all {n} words").replace("{n}", (moreLoaded ? all.length : TOTAL).toLocaleString());
        observeCards();
    }

    /* ---------- my progress panel ---------- */

    function renderProgress() {
        if (!progEl) return;
        const total = moreLoaded ? all.length : TOTAL;
        const n = learned.size;
        const pct = total ? Math.round((n / total) * 1000) / 10 : 0;
        const tiers = [1, 2, 3, 4].map((tr) => {
            const ws = all.filter((w) => w.t === tr);
            const done = ws.filter((w) => learned.has(w.n)).length;
            const info = TIERS[tr];
            return `<span class="ono-prog-tier tier-${tr}"><b>${esc(t(info.key, info.en))}</b> ${done} / ${ws.length || "…"}</span>`;
        }).join("");
        const showResume = resumeN > 1 && resumeN <= TOTAL;
        progEl.innerHTML = `
            <div class="ono-prog-top">
                <h2 class="ono-prog-title" id="onoProgTitle"><i class="fa-solid fa-chart-line"></i> ${esc(t("ono.myProgress", "My progress"))}</h2>
                ${showResume ? `<button type="button" class="btn btn-primary ono-continue" id="onoContinue" title="${esc(t("ono.continueHint", "Where you stopped last time"))}"><i class="fa-solid fa-bookmark"></i> ${esc(t("ono.continue", "Continue from #{n}").replace("{n}", resumeN))}</button>` : ""}
            </div>
            ${loggedIn === true ? `
                <div class="ono-prog-label">${esc(t("ono.progLabel", "Learned {n} / {total}").replace("{n}", n).replace("{total}", total))} <span class="ono-prog-pct">${pct}%</span> · <i class="fa-solid fa-star"></i> ${fav.size}</div>
                <div class="ono-prog-bar" role="progressbar" aria-valuemin="0" aria-valuemax="${total}" aria-valuenow="${n}"><span style="width:${Math.min(100, pct)}%"></span></div>
                <div class="ono-prog-tiers">${tiers}</div>` : ""}
            ${loggedIn === false ? `
                <p class="ono-prog-login"><i class="fa-solid fa-circle-info"></i> ${esc(t("ono.progLogin", "Log in to mark words as learned and save favorites — your progress is kept on your account."))}
                <a href="login.html?redirect=${encodeURIComponent(location.pathname.split("/").pop() + location.search)}">${esc(t("ono.progLoginBtn", "Log in"))}</a></p>` : ""}`;
        progEl.hidden = !showResume && loggedIn === null;
    }

    function loadProgress() {
        const get = (path) => fetch(path, { credentials: "same-origin" }).then((r) => {
            if (r.status === 401 || r.status === 403) return null;
            if (!r.ok) throw new Error("request failed");
            return r.json();
        });
        Promise.all([
            get("/api/progress/favorites?contentType=onomatopoeia"),
            get("/api/progress/completed?contentType=onomatopoeia")
        ]).then(([f, c]) => {
            if (!f || !c) { loggedIn = false; } else {
                loggedIn = true;
                (f.itemIndexes || []).forEach((n) => fav.add(n));
                (c.itemIndexes || []).forEach((n) => learned.add(n));
            }
            renderProgress(); renderChips(); render();
        }).catch(() => { loggedIn = false; renderProgress(); });
    }

    function saveFailed(err, key) {
        if (window.EasyNihongoSaveFailed) window.EasyNihongoSaveFailed(err, key);
        else alert(t(key, "Please log in."));
    }

    function toggle(kind, n, button) {
        const isFav = kind === "fav";
        button.disabled = true;
        fetch(isFav ? "/api/progress/favorite" : "/api/progress/complete", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            credentials: "same-origin",
            body: JSON.stringify({ contentType: "onomatopoeia", itemIndex: n })
        })
            .then(async (res) => {
                if (!res.ok) throw Object.assign(new Error("request failed"), { status: res.status });
                const data = await res.json();
                const on = isFav ? data.favorited : data.completed;
                const set = isFav ? fav : learned;
                if (on) set.add(n); else set.delete(n);
                if (loggedIn !== true) loggedIn = true;
                button.outerHTML = isFav ? favBtn(n, on) : learnBtn(n, on);
                const cardEl = document.getElementById("ono-w-" + n);
                if (cardEl && !isFav) cardEl.classList.toggle("is-learned", on);
                renderProgress(); renderChips();
            })
            .catch((err) => {
                button.disabled = false;
                saveFailed(err, isFav ? "learn.loginFavorites" : "learn.loginLearned");
            });
    }

    /* ---------- continue where I stopped ---------- */

    // After the student has scrolled, the last card that came into view
    // is remembered (not the first cards seen on load).
    let scrolled = false;
    window.addEventListener("scroll", () => { scrolled = true; }, { passive: true, once: true });
    const io = "IntersectionObserver" in window ? new IntersectionObserver((entries) => {
        if (!scrolled || state.q) return;
        entries.forEach((en) => {
            if (!en.isIntersecting) return;
            const n = parseInt(en.target.dataset.n, 10);
            if (n) { try { localStorage.setItem(LAST_KEY, String(n)); } catch (e) { /* storage off */ } }
        });
    }, { threshold: 0.6 }) : null;
    function observeCards() {
        if (!io) return;
        io.disconnect();
        listEl.querySelectorAll(".ono-card").forEach((c) => io.observe(c));
    }

    function jumpTo(n) {
        if (n > core.length && !moreLoaded) { pendingJump = n; return; }
        state.tier = "all"; state.group = "all"; state.prog = "all"; state.q = "";
        if (searchEl) searchEl.value = "";
        const idx = all.findIndex((w) => w.n === n);
        if (idx < 0) return;
        state.shown = Math.max(PAGE, Math.ceil((idx + 1) / PAGE) * PAGE);
        renderChips(); render();
        const el = document.getElementById("ono-w-" + n);
        if (el) {
            // "instant": the site sets scroll-behavior:smooth, which would
            // animate through hundreds of cards; re-settle while fonts load.
            const settle = () => el.scrollIntoView({ block: "center", behavior: "instant" });
            settle();
            [150, 400, 900].forEach((ms) => setTimeout(settle, ms));
            el.classList.add("ono-flash");
            setTimeout(() => el.classList.remove("ono-flash"), 2200);
        }
    }
    if (progEl) progEl.addEventListener("click", (e) => {
        if (e.target.closest("#onoContinue")) jumpTo(resumeN);
    });

    /* ---------- events ---------- */

    tierChips.addEventListener("click", (e) => {
        const b = e.target.closest("[data-tier]");
        if (!b) return;
        state.tier = b.dataset.tier; state.shown = PAGE;
        renderChips(); render();
    });
    if (progChips) progChips.addEventListener("click", (e) => {
        const b = e.target.closest("[data-prog]");
        if (!b) return;
        state.prog = b.dataset.prog; state.shown = PAGE;
        renderChips(); render();
    });
    listEl.addEventListener("click", (e) => {
        const f = e.target.closest("[data-fav]");
        if (f) { toggle("fav", parseInt(f.dataset.fav, 10), f); return; }
        const l = e.target.closest("[data-learn]");
        if (l) toggle("learn", parseInt(l.dataset.learn, 10), l);
    });
    groupChips.addEventListener("click", (e) => {
        const b = e.target.closest("[data-group]");
        if (!b) return;
        state.group = b.dataset.group; state.shown = PAGE;
        renderChips(); render();
    });
    let searchTimer;
    searchEl.addEventListener("input", () => {
        clearTimeout(searchTimer);
        searchTimer = setTimeout(() => { state.q = searchEl.value.trim(); state.shown = PAGE; render(); }, 150);
    });
    moreBtn.addEventListener("click", () => {
        if (moreBtn.dataset.mode === "all") { state.tier = "all"; renderChips(); } // keep the words already shown
        state.shown += PAGE; render();
    });

    // Audio for cards and the intro chart (event delegation: cards re-render).
    const speech = window.EasyNihongoSpeech;
    const speechOk = speech && speech.isSupported();
    document.querySelector(".chapter-content-section").addEventListener("click", (e) => {
        const b = e.target.closest(".audio-btn[data-speak]");
        if (!b || !speechOk) return;
        speech.speak(b.dataset.speak);
    });

    document.addEventListener("i18n:change", (e) => {
        lang = siteLang(e);
        applyChartLang(); renderChips(); render(); renderProgress();
    });

    /* ---------- the long tail, loaded after first paint ---------- */

    function loadMore() {
        const s = document.createElement("script");
        s.src = "../data/vocabulary/onomatopoeia-more-data.js";
        s.onload = () => {
            all = core.concat(window.onomatopoeiaMore || []);
            moreLoaded = true;
            renderChips(); render(); renderProgress();
            if (pendingJump) { const n = pendingJump; pendingJump = 0; jumpTo(n); }
        };
        s.onerror = () => { moreLoaded = true; render(); };
        document.body.appendChild(s);
    }

    /* ---------- quiz (js/quiz-engine.js) ---------- */

    // 10 questions from the words the current filter shows (tier +
    // meaning group + search); the JLPT + common words when fewer than
    // 4 match.
    function quizScope() {
        let words = all.filter(matches);
        // "All" levels → quiz the important words (JLPT + common) when
        // there are enough of them; pick a tier chip for the rarer ones.
        if (state.tier === "all") {
            const main = words.filter((w) => w.t <= 2);
            if (main.length >= 10) words = main;
        }
        let key = `ono:${state.tier}:${state.group}`;
        if (state.q) key += ":q";
        if (words.length < 4) { words = all.filter((w) => w.t <= 2); key = "ono:all:all"; }
        const parts = [];
        if (state.tier !== "all") { const tr = TIERS.find((x) => x.id === state.tier); if (tr) parts.push(t(tr.key, tr.en)); }
        if (state.group !== "all" && groupById[state.group]) parts.push(pick(groupById[state.group]));
        return { words, key, title: t("ono.title", "Onomatopoeia") + (parts.length ? " · " + parts.join(" · ") : "") };
    }
    const quiz = window.EasyNihongoQuiz;
    const quizSection = document.getElementById("onoQuizSection");
    if (quiz && quizSection) {
        let repaint = null;
        const start = () => {
            const s = quizScope();
            quiz.openOnoQuiz(s.words, { key: s.key, title: s.title, onClose: () => repaint && repaint() });
        };
        repaint = quiz.renderCta(quizSection, { key: "ono:all:all", titleKey: "ono.quizTitle", descKey: "ono.quizDesc", onStart: start });
        if (/[?&]quiz=1/.test(location.search)) setTimeout(() => quizSection.scrollIntoView({ block: "center" }), 300);
    }

    renderIntro();
    renderChips();
    render();
    renderProgress();
    loadProgress();
    setTimeout(loadMore, 50);

})();
