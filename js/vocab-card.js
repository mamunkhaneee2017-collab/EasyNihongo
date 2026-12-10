/* ==========================================
   VOCABULARY CARD (shared)
   The inner markup of one vocabulary word card —
   word + furigana, meaning, example sentence with
   its own audio button. Used by both a level's
   vocabulary chapter (js/pages/chapter.js) and a
   "Vocabulary by Subject" topic
   (js/pages/vocabulary-topic.js), so the two
   always look and behave the same.

   Furigana convention: `reading` holds HIRAGANA
   and is omitted for words/sentences that are
   already all kana.
========================================== */

(function () {

    function escapeAttr(str) {
        return String(str || "").replace(/"/g, "&quot;");
    }

    // JLPT words that are onomatopoeia (data/vocabulary/onomatopoeia-related.js)
    let onoSet = null;
    function isOnomatopoeia(word) {
        if (!onoSet) onoSet = new Set(window.onomatopoeiaJlptWords || []);
        return !!word && onoSet.has(word);
    }

    function renderVocabularyItem(item) {
        return `
            <div class="lesson-item-main">
                <span class="lesson-word">${item.word}</span>
                ${item.reading ? `<span class="lesson-reading">${item.reading}</span>` : ""}
                ${isOnomatopoeia(item.word) ? `<a class="ono-word-badge" href="onomatopoeia.html?q=${encodeURIComponent(item.word)}" lang="ja" title="Onomatopoeia">オノマトペ</a>` : ""}
            </div>
            <p class="meaning" data-i18n-en="${escapeAttr(item.meanings.en)}" data-i18n-bn="${escapeAttr(item.meanings.bn)}" data-i18n-ne="${escapeAttr(item.meanings.ne || item.meanings.en)}">${item.meanings.en}</p>
            ${item.example ? `
            <div class="lesson-example">
                <div class="lesson-example-text">
                    <p class="example-jp">${item.example.jp}</p>
                    ${item.example.reading ? `<p class="example-reading">${item.example.reading}</p>` : ""}
                    <p class="example-translation" data-i18n-en="${escapeAttr(item.example.meanings.en)}" data-i18n-bn="${escapeAttr(item.example.meanings.bn)}" data-i18n-ne="${escapeAttr(item.example.meanings.ne || item.example.meanings.en)}">${item.example.meanings.en}</p>
                </div>
                <button class="audio-btn" data-speak="${escapeAttr(item.example.jp)}" title="Listen"><i class="fa-solid fa-volume-high"></i></button>
            </div>` : ""}`;
    }

    window.EasyNihongoVocabCard = { renderVocabularyItem, escapeAttr };

})();
