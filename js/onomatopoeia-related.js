/* ==========================================
   RELATED ONOMATOPOEIA BOX
   A small "Related onomatopoeia" box under the
   cards of matching vocabulary topics and
   chapters, linking to the full list on
   pages/onomatopoeia.html.

   Data: data/vocabulary/onomatopoeia-related.js
   Usage:
     EasyNihongoOnoRelated.mount("topic", topicId, beforeEl)
     EasyNihongoOnoRelated.mount("chapter", "n5:" + chapterId, beforeEl)
   Text follows the navbar language (bn, ne,
   otherwise English).
========================================== */

(function () {

    const data = window.onomatopoeiaRelated;

    const esc = (s) => String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
    const USE = { to: "〜と", suru: "〜する", na: "〜な／だ", no: "〜の" };

    function siteLang(event) {
        let lang = event && event.detail && event.detail.lang;
        if (!lang) { try { lang = localStorage.getItem("lang") || "en"; } catch (e) { lang = "en"; } }
        return lang;
    }
    function t(lang, key, fallback) {
        const dict = window[String(lang).toUpperCase() + "_STRINGS"] || {};
        return dict[key] || (window.EN_STRINGS || {})[key] || fallback;
    }

    function mount(kind, key, beforeEl) {
        if (!data || !beforeEl || !beforeEl.parentNode) return null;
        const entry = (kind === "topic" ? data.topics : data.chapters)[key];
        if (!entry || !entry.n || !entry.n.length) return null;
        const words = entry.n.map((n) => Object.assign({ n }, data.words[n])).filter((w) => w.w);
        if (!words.length) return null;

        const section = document.createElement("section");
        section.className = "ono-related";
        beforeEl.parentNode.insertBefore(section, beforeEl);

        function paint(event) {
            const lang = siteLang(event);
            const cl = lang === "bn" || lang === "ne" ? lang : "en";
            const pick = (o) => (o && (o[cl] || o.en)) || "";
            const level = (w) => (w.lv ? w.lv.toUpperCase() : t(lang, "ono.tier" + w.t, ["", "JLPT", "Common", "More", "Rare"][w.t] || ""));
            section.innerHTML = `
                <div class="ono-related-head">
                    <h2><span lang="ja">オノマトペ</span> <span>${esc(t(lang, "ono.related", "Related onomatopoeia"))}</span></h2>
                    <p>${esc(t(lang, "ono.relatedDesc", "Sound and mimetic words used with this topic."))}</p>
                </div>
                <ul class="ono-related-list">
                    ${words.map((w) => `
                    <li class="ono-related-item tier-${w.t}">
                        <div class="ono-related-top">
                            <span class="ono-related-word" lang="ja">${esc(w.w)}</span>
                            <span class="ono-related-level">${esc(level(w))}</span>
                            <button type="button" class="ono-related-audio" data-speak="${esc(w.w)}" title="${esc(t(lang, "learn.listen", "Listen"))}" aria-label="${esc(t(lang, "learn.listen", "Listen"))}"><i class="fa-solid fa-volume-high"></i></button>
                        </div>
                        <p class="ono-related-meaning">${esc(pick(w.m))}</p>
                        ${(w.use || []).some((u) => USE[u]) ? `<div class="ono-related-uses" lang="ja">${w.use.filter((u) => USE[u]).map((u) => `<span>${USE[u]}</span>`).join("")}</div>` : ""}
                    </li>`).join("")}
                </ul>
                <div class="ono-related-actions">
                    <a class="btn btn-outline ono-related-all" href="onomatopoeia.html?group=${encodeURIComponent(entry.g || "")}">
                        ${esc(t(lang, "ono.seeAll", "See all onomatopoeia"))} <i class="fa-solid fa-arrow-right"></i>
                    </a>
                    <a class="btn btn-outline ono-related-all" href="onomatopoeia.html?group=${encodeURIComponent(entry.g || "")}&quiz=1">
                        <i class="fa-solid fa-clipboard-question"></i> ${esc(t(lang, "ono.quizBtn", "Practice quiz"))}
                    </a>
                </div>`;
        }

        section.addEventListener("click", (e) => {
            const b = e.target.closest(".ono-related-audio");
            if (b && window.EasyNihongoSpeech) window.EasyNihongoSpeech.speak(b.dataset.speak);
        });
        paint();
        document.addEventListener("i18n:change", paint);
        return section;
    }

    window.EasyNihongoOnoRelated = { mount };

})();
