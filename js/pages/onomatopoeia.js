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
    if (!listEl) return;

    const PAGE = 60;
    const state = { tier: "all", group: "all", q: "", shown: PAGE };
    // Pre-set filters from the URL (?group=food, ?tier=1, ?q=word) —
    // used by the related boxes and badges on chapter / topic pages.
    try {
        const params = new URLSearchParams(location.search);
        const g = params.get("group"), tr = params.get("tier"), q = params.get("q");
        if (g && groups.some((x) => x.id === g)) state.group = g;
        if (tr && /^[1-4]$/.test(tr)) state.tier = tr;
        if (q) { state.q = q.trim(); if (searchEl) searchEl.value = state.q; }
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
        const counts = { all: all.length, 1: 0, 2: 0, 3: 0, 4: 0 };
        all.forEach((w) => { counts[w.t]++; });
        tierChips.innerHTML = TIERS.map((tr) => `
            <button type="button" class="ono-chip ono-tier-chip tier-${tr.id}${state.tier === tr.id ? " active" : ""}" data-tier="${tr.id}" aria-pressed="${state.tier === tr.id}">
                ${esc(t(tr.key, tr.en))} <span class="ono-chip-n">${counts[tr.id] || 0}${!moreLoaded && (tr.id === "3" || tr.id === "4" || tr.id === "all") ? "+" : ""}</span>
            </button>`).join("");
        groupChips.innerHTML = [`<button type="button" class="ono-chip${state.group === "all" ? " active" : ""}" data-group="all" aria-pressed="${state.group === "all"}"><i class="fa-solid fa-border-all"></i> ${esc(t("ono.groupAll", "All meanings"))}</button>`]
            .concat(groups.map((g) => `
                <button type="button" class="ono-chip${state.group === g.id ? " active" : ""}" data-group="${g.id}" aria-pressed="${state.group === g.id}">
                    <i class="fa-solid ${esc(g.icon)}"></i> ${esc(pick(g))}
                </button>`)).join("");
    }

    /* ---------- filtering ---------- */

    function matches(w) {
        if (state.tier !== "all" && String(w.t) !== state.tier) return false;
        if (state.group !== "all" && w.g !== state.group) return false;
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
        return `
            <article class="ono-card tier-${w.t}">
                <div class="ono-head">
                    <span class="ono-num">${w.n}</span>
                    <div class="ono-word-wrap">
                        <span class="ono-word" lang="ja">${esc(w.w)}</span>
                        ${w.alt && w.alt.length ? `<span class="ono-alt" lang="ja">${esc(w.alt.join("・"))}</span>` : ""}
                    </div>
                    <button class="audio-btn ono-audio" data-speak="${esc(w.w)}" title="${esc(t("learn.listen", "Listen"))}"><i class="fa-solid fa-volume-high"></i></button>
                </div>
                <div class="ono-badges">
                    <span class="ono-badge ono-badge-tier tier-${w.t}">${esc(tierLabel)}</span>
                    ${g ? `<span class="ono-badge ono-badge-group"><i class="fa-solid ${esc(g.icon)}"></i> ${esc(pick(g))}</span>` : ""}
                    ${ty ? `<span class="ono-badge ono-badge-type" title="${esc(pick(ty))}" lang="ja">${Charts ? Charts.jpHtml(ty.jp) : esc(ty.jp)}</span>` : ""}
                </div>
                <p class="ono-meaning">${esc(pick(w.m))}</p>
                ${uses ? `<div class="ono-uses">${uses}</div>` : ""}
                ${ex}
            </article>`;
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
        moreBtn.hidden = left <= 0;
        if (left > 0) moreBtn.textContent = t("ono.loadMore", "Show {n} more").replace("{n}", Math.min(PAGE, left));
    }

    /* ---------- events ---------- */

    tierChips.addEventListener("click", (e) => {
        const b = e.target.closest("[data-tier]");
        if (!b) return;
        state.tier = b.dataset.tier; state.shown = PAGE;
        renderChips(); render();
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
    moreBtn.addEventListener("click", () => { state.shown += PAGE; render(); });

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
        applyChartLang(); renderChips(); render();
    });

    /* ---------- the long tail, loaded after first paint ---------- */

    function loadMore() {
        const s = document.createElement("script");
        s.src = "../data/vocabulary/onomatopoeia-more-data.js";
        s.onload = () => {
            all = core.concat(window.onomatopoeiaMore || []);
            moreLoaded = true;
            renderChips(); render();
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
    setTimeout(loadMore, 50);

})();
