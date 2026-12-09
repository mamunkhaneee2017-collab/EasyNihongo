/* ==========================================
   VOCABULARY VIEW TOGGLE (shared)
   "Cards / List" switch for a level's vocabulary
   chapter (js/pages/chapter.js) and a vocabulary
   topic (js/pages/vocabulary-topic.js).

   List view is the compact phone layout: one
   row per word (word + reading, meaning, listen /
   learned / star), with the example sentence
   folded away until the row is tapped. It is
   the SAME card markup (js/vocab-card.js) with a
   class on the grid, so favorites, Mark as
   Learned, audio and the EN/বাং toggle keep
   working unchanged.

   The choice is saved ("vocabView"); with no
   saved choice, phones (≤600px) start in List.
========================================== */

window.EasyNihongoVocabView = (function () {

    const KEY = "vocabView";

    function saved() {
        try { return localStorage.getItem(KEY); } catch (e) { return null; }
    }

    function init(grid, heroTop) {
        if (!grid || !heroTop) return;

        let view = saved() || (window.matchMedia("(max-width:600px)").matches ? "list" : "cards");

        // Group the toggle with the existing EN/বাং button on the right.
        const actions = document.createElement("div");
        actions.className = "hero-actions";
        actions.innerHTML = `
            <div class="view-toggle" role="group">
                <button type="button" data-view="cards" title="Cards" data-i18n-title="view.cards"><i class="fa-solid fa-table-cells-large"></i> <span data-i18n="view.cards">Cards</span></button>
                <button type="button" data-view="list" title="List" data-i18n-title="view.list"><i class="fa-solid fa-list"></i> <span data-i18n="view.list">List</span></button>
            </div>`;
        const langBtn = heroTop.querySelector(".lang-toggle-btn");
        if (langBtn) {
            heroTop.insertBefore(actions, langBtn);
            actions.appendChild(langBtn);
        } else {
            heroTop.appendChild(actions);
        }

        const buttons = actions.querySelectorAll(".view-toggle button");

        function apply() {
            grid.classList.toggle("compact-list", view === "list");
            buttons.forEach((b) => {
                const on = b.dataset.view === view;
                b.classList.toggle("active", on);
                b.setAttribute("aria-pressed", on ? "true" : "false");
            });
        }

        buttons.forEach((b) => b.addEventListener("click", () => {
            view = b.dataset.view;
            try { localStorage.setItem(KEY, view); } catch (e) { /* storage blocked */ }
            apply();
        }));

        // In List view, tapping a row (anywhere but its buttons/links)
        // unfolds its example sentence.
        grid.addEventListener("click", (e) => {
            if (view !== "list" || e.target.closest("button, a")) return;
            const card = e.target.closest(".lesson-item-card");
            if (card && card.querySelector(".lesson-example")) card.classList.toggle("expanded");
        });

        apply();
    }

    return { init };

})();
