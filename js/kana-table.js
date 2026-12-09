/* ==========================================
   KANA TABLE (五十音図) — shared by the
   hiragana and katakana list pages.

   Lays the flat kana data out as the textbook
   gojūon chart instead of a free-flowing grid:
     - 5 columns (a i u e o) for the basic,
       dakuten and handakuten rows;
     - や行 (ya, yu, yo) sits under a / u / o and
       わ行 (wa, wo) under a / o, with empty cells
       in between so every column stays straight;
     - ん on its own row;
     - yōon in 3 columns (ya yu yo).

   Row ranges come from data/kana-rows.js (same
   order for both scripts); item indices are
   unchanged, so favorites/progress (stored by
   index) keep working. Each page passes its own
   cardHtml(item, index, category).
========================================== */

window.EasyNihongoKanaTable = (function () {

    const HEAD5 = ["a", "i", "u", "e", "o"];
    const HEAD3 = ["ya", "yu", "yo"];

    // Column slot for each item of a row (by position in the row).
    const SLOTS = { ya: [0, 2, 4], wa: [0, 4] };

    function rowLabel(row, isKatakana) {
        const parts = row.label.split(" / ");
        let label = (isKatakana ? parts[1] : parts[0]) || parts[0];
        return label.replace(/\s*\+\s*[んン]$/, "");
    }

    function render(grid, data, opts) {
        if (!grid || !Array.isArray(data) || typeof kanaRows === "undefined") return false;
        const isKatakana = opts.type === "katakana";
        let html = "";
        let table = null; // { category, cols, rows: [] }

        const flush = () => {
            if (!table) return;
            const head = (table.cols === 5 ? HEAD5 : HEAD3)
                .map((h) => `<span class="kana-col-head">${h}</span>`).join("");
            html += `
                <div class="kana-table kana-table-${table.cols}" data-category="${table.category}">
                    <span class="kana-corner"></span>${head}
                    ${table.rows.join("")}
                </div>`;
            table = null;
        };

        const rowHtml = (label, cells, cols) => {
            const slots = new Array(cols).fill('<div class="kana-empty" aria-hidden="true"></div>');
            cells.forEach(([slot, cardHtml]) => { slots[slot] = cardHtml; });
            return `<span class="kana-row-label" lang="ja">${label}</span>${slots.join("")}`;
        };

        kanaRows.forEach((row) => {
            const cols = row.category === "youon" ? 3 : 5;
            if (!table || table.category !== row.category) {
                flush();
                html += `<h2 class="kana-section-title" data-category="${row.category}">${opts.titles[row.category]}</h2>`;
                table = { category: row.category, cols, rows: [] };
            }
            const items = [];
            for (let i = row.startIndex; i <= row.endIndex; i++) {
                if (data[i]) items.push([i, data[i]]);
            }
            if (row.id === "wa") {
                // わ・を on the わ行 row, ん alone on the next row.
                const n = items.pop();
                table.rows.push(rowHtml(rowLabel(row, isKatakana), items.map(([i, it], k) => [SLOTS.wa[k], opts.cardHtml(it, i, row.category)]), 5));
                if (n) table.rows.push(rowHtml(n[1].character, [[0, opts.cardHtml(n[1], n[0], row.category)]], 5));
                return;
            }
            const slots = SLOTS[row.id] || items.map((_, k) => k);
            table.rows.push(rowHtml(rowLabel(row, isKatakana), items.map(([i, it], k) => [slots[k], opts.cardHtml(it, i, row.category)]), cols));
        });
        flush();

        grid.classList.add("kana-chart");
        grid.innerHTML = html;
        return true;
    }

    return { render };

})();
