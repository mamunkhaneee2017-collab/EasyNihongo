/* ==========================================
   VOCABULARY TOPICS GRID
   Same chapter-card grid as a level's vocabulary
   chapters (js/pages/chapters.js): number badge,
   title, item count and a learned-progress bar.
   vocabularyTopicsData comes from
   data/vocabulary/vocabulary-topics-data.js;
   progress is one request for every topic
   (/api/progress/completed?contentType=
   vocabulary-topic → { byTopic }).
========================================== */

(function () {

    const grid = document.getElementById("topicsGrid");
    if (!grid || typeof vocabularyTopicsData === "undefined") return;

    function render(byTopic) {
        // Onomatopoeia list (pages/onomatopoeia.html) shown first, as its own card.
        const onoCard = `
                <a href="onomatopoeia.html" class="chapter-card">
                    <div class="chapter-card-number"><i class="fa-solid fa-volume-high"></i></div>
                    <div class="chapter-card-body">
                        <h3><span data-i18n="ono.title">Onomatopoeia</span> <span lang="ja">オノマトペ</span></h3>
                        <p data-i18n="ono.cardDesc">1,350+ sound &amp; mimetic words, JLPT first</p>
                    </div>
                </a>`;
        grid.innerHTML = onoCard + vocabularyTopicsData.map((topic, i) => {
            const total = topic.items.length;
            const completed = (byTopic[topic.id] || []).filter((idx) => idx >= 0 && idx < total).length;
            const percent = total ? Math.round((completed / total) * 100) : 0;

            return `
                <a href="vocabulary-topic.html?topic=${topic.id}" class="chapter-card">
                    <div class="chapter-card-number">${i + 1}</div>
                    <div class="chapter-card-body">
                        <h3>${topic.title}</h3>
                        <p>${total} items</p>
                        <div class="chapter-progress-bar">
                            <div class="chapter-progress-fill" style="width:${percent}%"></div>
                        </div>
                        <span class="chapter-progress-label">${completed}/${total} learned</span>
                    </div>
                </a>`;
        }).join("");
    }

    render({});

    fetch("/api/progress/completed?contentType=vocabulary-topic", { credentials: "same-origin" })
        .then((res) => (res.ok ? res.json() : null))
        .then((data) => {
            if (data && data.byTopic) {
                render(data.byTopic);
                // the re-render brings back English text in the onomatopoeia card
                if (window.EasyNihongoI18n) window.EasyNihongoI18n.refresh();
            }
        })
        .catch(() => {});

})();
