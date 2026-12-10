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

    render([]);

    fetch(`/api/progress/completed?contentType=${type}&level=${level}`, { credentials: "same-origin" })
        .then((res) => (res.ok ? res.json() : null))
        .then((data) => {
            if (data && Array.isArray(data.itemIndexes)) {
                render(data.itemIndexes);
                if (window.EasyNihongoI18n) window.EasyNihongoI18n.refresh();
            }
        })
        .catch(() => {});

})();
