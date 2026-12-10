/* ==========================================
   LEVEL HUB PAGE (?level=n5)
   Shows Vocabulary/Grammar/Kanji/Topics cards
   for one JLPT level, each linking into the
   chapter grid (chapters.html) for that
   level+type. Chapter/word counts are computed
   live from the same data files + flattenLevel()
   the backend uses, so they're never out of
   sync with what's actually authored.
========================================== */

(function () {

    const params = new URLSearchParams(window.location.search);
    const level = (params.get("level") || "n5").toLowerCase();

    const levelBadge = document.getElementById("levelBadge");
    const levelTitle = document.getElementById("levelTitle");
    if (levelBadge) levelBadge.textContent = level.toUpperCase();
    if (levelTitle) levelTitle.textContent = `JLPT ${level.toUpperCase()}`;

    const TYPES = [
        { key: "vocabulary", label: "Vocabulary", i18n: "nav.vocabulary", icon: "fa-solid fa-book", data: typeof vocabularyData !== "undefined" ? vocabularyData : null },
        { key: "grammar", label: "Grammar", i18n: "nav.grammar", icon: "fa-solid fa-pen", data: typeof grammarData !== "undefined" ? grammarData : null },
        { key: "kanji", label: "Kanji", i18n: "nav.kanji", icon: "fa-solid fa-torii-gate", data: typeof kanjiData !== "undefined" ? kanjiData : null }
    ];

    const grid = document.getElementById("levelHubGrid");
    if (!grid) return;

    const cardsHtml = TYPES.map((type) => {
        const flat = type.data && type.data[level] ? flattenLevel(type.data[level]) : { chapters: [], items: [] };
        const chapterCount = flat.chapters.length;
        const itemCount = flat.items.length;

        if (chapterCount === 0) {
            return `
                <div class="level-hub-card locked">
                    <i class="${type.icon}"></i>
                    <h3 data-i18n="${type.i18n}">${type.label}</h3>
                    <p><span data-i18n="lv.comingSoon">Coming soon</span></p>
                </div>`;
        }

        return `
            <a href="chapters.html?level=${level}&type=${type.key}" class="level-hub-card">
                <i class="${type.icon}"></i>
                <h3 data-i18n="${type.i18n}">${type.label}</h3>
                <p>${chapterCount} <span data-i18n="lv.chapters">chapters</span> &middot; ${itemCount} <span data-i18n="lv.items">items</span></p>
            </a>`;
    }).join("");

    const topicsCardHtml = `
        <a href="vocabulary-topics.html" class="level-hub-card">
            <i class="fa-solid fa-layer-group"></i>
            <h3 data-i18n="topics.eyebrow">Browse by Topic</h3>
            <p data-i18n="lv.topicsDesc">Everyday, Kitchen, IT, Hospital &amp; more</p>
        </a>
        <a href="onomatopoeia.html" class="level-hub-card">
            <span class="level-hub-kana-char">ワン</span>
            <h3 data-i18n="ono.title">Onomatopoeia</h3>
            <p data-i18n="ono.cardDesc">1,350+ sound &amp; mimetic words, JLPT first</p>
        </a>`;

    // Hiragana/Katakana are the kana alphabet itself, not per-level content
    // (same characters regardless of JLPT level) — shown only on the N5
    // hub, alongside Vocabulary/Grammar/Kanji/Topics, since that's where a
    // beginner actually needs them. 104 = 46 base + 20 dakuten + 5
    // handakuten + 33 yōon (data/hiragana-data.js / katakana-data.js).
    const kanaCardsHtml = level === "n5" ? `
        <a href="hiragana.html" class="level-hub-card">
            <span class="level-hub-kana-char">あ</span>
            <span class="level-hub-kana-native">ひらがな</span>
            <h3 data-i18n="nav.hiragana">Hiragana</h3>
            <p>104 <span data-i18n="lv.kanaDesc">characters &middot; stroke order &amp; practice</span></p>
        </a>
        <a href="katakana.html" class="level-hub-card">
            <span class="level-hub-kana-char">ア</span>
            <span class="level-hub-kana-native">カタカナ</span>
            <h3 data-i18n="nav.katakana">Katakana</h3>
            <p>104 <span data-i18n="lv.kanaDesc">characters &middot; stroke order &amp; practice</span></p>
        </a>` : "";

    grid.innerHTML = cardsHtml + kanaCardsHtml + topicsCardHtml;

})();
