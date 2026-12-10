/* ==========================================
   CHAPTERS PAGE (?level=n5&type=vocabulary)
   The chapter grid for one level+type. Chapter
   boundaries (startIndex/endIndex) come from
   flattenLevel() — the same normalizer the
   backend uses — so progress % here always
   matches what /api/progress/complete actually
   recorded.
========================================== */

(function () {

    const params = new URLSearchParams(window.location.search);
    const level = (params.get("level") || "n5").toLowerCase();
    const type = (params.get("type") || "vocabulary").toLowerCase();

    const TYPE_LABELS = { vocabulary: "Vocabulary", grammar: "Grammar", kanji: "Kanji" };
    const TYPE_DATA = {
        vocabulary: typeof vocabularyData !== "undefined" ? vocabularyData : null,
        grammar: typeof grammarData !== "undefined" ? grammarData : null,
        kanji: typeof kanjiData !== "undefined" ? kanjiData : null
    };

    const badge = document.getElementById("chaptersBadge");
    const title = document.getElementById("chaptersTitle");
    const label = TYPE_LABELS[type] || type;
    const navKey = TYPE_LABELS[type] ? "nav." + type : null;
    if (badge) {
        badge.textContent = `${level.toUpperCase()} · `;
        const typeSpan = document.createElement("span");
        typeSpan.textContent = label;
        if (navKey) typeSpan.dataset.i18n = navKey;
        badge.appendChild(typeSpan);
    }
    if (title) {
        title.textContent = `${label} Chapters`;
        if (TYPE_LABELS[type]) title.dataset.i18n = "chapters.title." + type;
    }
    document.title = `${label} Chapters | Easy Japanese`;

    const grid = document.getElementById("chaptersGrid");
    if (!grid) return;

    const dataSource = TYPE_DATA[type];
    const flat = dataSource && dataSource[level] ? flattenLevel(dataSource[level]) : { chapters: [], items: [] };

    if (!flat.chapters.length) {
        grid.innerHTML = `<p class="no-results" data-i18n="chapters.none">No chapters here yet — check back soon.</p>`;
        return;
    }

    function render(completedIndexes) {
        // Shown in teaching order (chapterOrder); links keep the data position.
        const order = typeof chapterOrder === "function" ? chapterOrder(dataSource[level]) : flat.chapters.map((_, n) => n);
        grid.innerHTML = order.map((i, shown) => {
            const chapter = flat.chapters[i];
            const completed = completedIndexes.filter((idx) => idx >= chapter.startIndex && idx <= chapter.endIndex).length;
            const percent = chapter.itemCount ? Math.round((completed / chapter.itemCount) * 100) : 0;

            return `
                <a href="chapter.html?level=${level}&type=${type}&chapter=${i + 1}" class="chapter-card">
                    <div class="chapter-card-number">${shown + 1}</div>
                    <div class="chapter-card-body">
                        <h3>${chapter.title}</h3>
                        <p>${chapter.itemCount} <span data-i18n="lv.items">items</span></p>
                        <div class="chapter-progress-bar">
                            <div class="chapter-progress-fill" style="width:${percent}%"></div>
                        </div>
                        <span class="chapter-progress-label">${completed}/${chapter.itemCount} <span data-i18n="lv.learned">learned</span></span>
                    </div>
                </a>`;
        }).join("");
    }

    /* ---------------- GRAMMAR TABLE OF CONTENTS ----------------
       Grammar opens on a full contents page for the level: every chapter
       with every pattern (numbered 1.1, 1.2 … like a book) and its meaning
       in the content language. Each pattern links straight to its card
       (?item=<flat index>). "Print / PDF" prints just this list, ready
       for a printed book. A tab switches to the usual chapter cards. */

    const isToc = type === "grammar";
    const esc = (s) => String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
    let uiLang = null;
    const getLang = () => { if (uiLang) return uiLang; try { return localStorage.getItem("lang") || "en"; } catch (e) { return "en"; } };
    const ui = (key, fallback, vars) => {
        const dict = window[getLang().toUpperCase() + "_STRINGS"] || {};
        let out = dict[key] || (window.EN_STRINGS || {})[key] || fallback;
        Object.keys(vars || {}).forEach((k) => { out = out.split("{" + k + "}").join(vars[k]); });
        return out;
    };
    let lastCompleted = [];
    let view = isToc ? "toc" : "cards";
    let toc = null;

    function renderToc(completedIndexes) {
        const order = typeof chapterOrder === "function" ? chapterOrder(dataSource[level]) : flat.chapters.map((_, n) => n);
        const lang = getLang();
        const cl = lang === "bn" || lang === "ne" ? lang : "en";
        const total = flat.items.length;
        const head = `
            <div class="toc-head">
                <div>
                    <h2 class="toc-title">${esc(ui("toc.title", "Contents — {level} Grammar", { level: level.toUpperCase() }))}</h2>
                    <p class="toc-sub">${esc(ui("toc.summary", "{c} chapters · {n} grammar points", { c: flat.chapters.length, n: total }))}</p>
                    ${level === "n5" ? `<p class="toc-book">${esc(ui("toc.bookNote", "Chapters 1–25 follow the lesson order of Minna no Nihongo I."))}</p>` : ""}
                </div>
                <button type="button" class="btn btn-outline toc-print"><i class="fa-solid fa-print"></i> ${esc(ui("toc.print", "Print / PDF"))}</button>
            </div>`;
        const body = order.map((i, shown) => {
            const ch = flat.chapters[i];
            const done = completedIndexes.filter((idx) => idx >= ch.startIndex && idx <= ch.endIndex).length;
            const items = flat.items.slice(ch.startIndex, ch.endIndex + 1).map((it, k) => {
                const m = (it.meanings && (it.meanings[cl] || it.meanings.en)) || "";
                const reading = it.reading ? `<span class="toc-reading">${esc(it.reading)}</span>` : "";
                return `<li><a href="chapter.html?level=${level}&type=grammar&chapter=${i + 1}&item=${ch.startIndex + k}">
                    <span class="toc-num">${shown + 1}.${k + 1}</span>
                    <span class="toc-pattern"><span lang="ja">${esc(it.pattern)}</span>${reading}</span>
                    <span class="toc-meaning">${esc(m)}</span></a></li>`;
            }).join("");
            return `
                <section class="toc-chapter">
                    <h3><a href="chapter.html?level=${level}&type=grammar&chapter=${i + 1}">
                        <span class="toc-ch-num">${esc(ui("chapter.numberLabel", "Chapter {n}", { n: shown + 1 }))}</span>
                        <span class="toc-ch-title">${esc(ch.title)}</span>
                        <span class="toc-ch-open">${esc(ui("toc.open", "Open"))} <i class="fa-solid fa-arrow-right"></i></span></a>
                        <span class="toc-ch-progress">${done}/${ch.itemCount}</span>
                    </h3>
                    <ol class="toc-list">${items}</ol>
                </section>`;
        }).join("");
        toc.innerHTML = head + body;
        toc.querySelector(".toc-print").addEventListener("click", () => window.print());
    }

    function paintView() {
        if (!isToc) { render(lastCompleted); return; }
        tabs.innerHTML = ["toc", "cards"].map((v) => `<button type="button" class="toc-tab${v === view ? " is-active" : ""}" data-view="${v}" aria-pressed="${v === view}">${esc(v === "toc" ? ui("toc.tabContents", "Contents") : ui("toc.tabCards", "Chapter cards"))}</button>`).join("");
        toc.hidden = view !== "toc";
        grid.hidden = view !== "cards";
        if (view === "toc") renderToc(lastCompleted); else render(lastCompleted);
    }

    let tabs = null;
    if (isToc) {
        tabs = document.createElement("div");
        tabs.className = "toc-tabs";
        toc = document.createElement("div");
        toc.className = "grammar-toc";
        grid.insertAdjacentElement("beforebegin", tabs);
        grid.insertAdjacentElement("beforebegin", toc);
        tabs.addEventListener("click", (e) => {
            const b = e.target.closest(".toc-tab");
            if (!b) return;
            view = b.dataset.view;
            paintView();
        });
        document.addEventListener("i18n:change", (e) => { uiLang = (e.detail && e.detail.lang) || uiLang; paintView(); });
    }

    paintView();

    fetch(`/api/progress/completed?contentType=${type}&level=${level}`, { credentials: "same-origin" })
        .then((res) => (res.ok ? res.json() : null))
        .then((data) => {
            if (data && Array.isArray(data.itemIndexes)) {
                lastCompleted = data.itemIndexes;
                paintView();
                if (window.EasyNihongoI18n) window.EasyNihongoI18n.refresh();
            }
        })
        .catch(() => {});

})();
