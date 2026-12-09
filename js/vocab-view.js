/* ==========================================
   VOCABULARY VIEW MENU (shared)
   A "View" button whose menu offers List / Cards, for a level's vocabulary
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

        // A single "View" button on the right (next to EN/বাং); its menu
        // drops down with the two choices, the current one ticked.
        const actions = document.createElement("div");
        actions.className = "hero-actions";
        actions.innerHTML = `
            <div class="view-menu">
                <button type="button" class="view-menu-btn" aria-haspopup="true" aria-expanded="false">
                    <i class="fa-solid fa-eye"></i> <span data-i18n="view.label">View</span> <i class="fa-solid fa-chevron-down view-menu-caret"></i>
                </button>
                <div class="view-menu-list" role="menu" hidden>
                    <button type="button" role="menuitemradio" data-view="list"><i class="fa-solid fa-list"></i> <span data-i18n="view.list">List</span> <i class="fa-solid fa-check view-check"></i></button>
                    <button type="button" role="menuitemradio" data-view="cards"><i class="fa-solid fa-table-cells-large"></i> <span data-i18n="view.cards">Cards</span> <i class="fa-solid fa-check view-check"></i></button>
                </div>
            </div>`;
        const langBtn = heroTop.querySelector(".lang-toggle-btn");
        if (langBtn) {
            heroTop.insertBefore(actions, langBtn);
            actions.appendChild(langBtn);
        } else {
            heroTop.appendChild(actions);
        }

        const menuBtn = actions.querySelector(".view-menu-btn");
        const menu = actions.querySelector(".view-menu-list");
        const buttons = menu.querySelectorAll("button[data-view]");

        function setOpen(open) {
            menu.hidden = !open;
            menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
            menuBtn.classList.toggle("open", open);
        }

        function apply() {
            grid.classList.toggle("compact-list", view === "list");
            buttons.forEach((b) => {
                const on = b.dataset.view === view;
                b.classList.toggle("active", on);
                b.setAttribute("aria-checked", on ? "true" : "false");
            });
        }

        menuBtn.addEventListener("click", (e) => {
            e.stopPropagation();
            setOpen(menu.hidden);
        });

        buttons.forEach((b) => b.addEventListener("click", () => {
            view = b.dataset.view;
            try { localStorage.setItem(KEY, view); } catch (e) { /* storage blocked */ }
            apply();
            setOpen(false);
        }));

        document.addEventListener("click", (e) => {
            if (!menu.hidden && !e.target.closest(".view-menu")) setOpen(false);
        });
        document.addEventListener("keydown", (e) => {
            if (e.key === "Escape" && !menu.hidden) { setOpen(false); menuBtn.focus(); }
        });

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
