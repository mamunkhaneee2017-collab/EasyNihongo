/* ==========================================
   REFERENCE CHARTS RENDERER (shared)
   Turns chart objects (data/grammar/grammar-
   charts-n*.js, data/vocabulary/onomatopoeia-
   data.js) into collapsible chart cards:
   definition, how it works, when & with whom,
   tables, examples with audio, tip.

   Markup inside Japanese strings:
     {漢字|かな} → <ruby>, [[x]] → highlight.
   Translated bits are .gc-tr elements carrying
   data-i18n-en/bn/ne; the page swaps their text
   for the content language. Audio buttons are
   .audio-btn with data-speak, bound by the page.
   Styles: css/grammar-charts.css.
========================================== */

(function () {

    const esc = (s) => String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
    // {漢字|かな} → ruby, [[x]] → highlight
    const jpHtml = (s) => esc(s)
        .replace(/\{([^{}|]+)\|([^{}]+)\}/g, "<ruby>$1<rt>$2</rt></ruby>")
        .replace(/\[\[(.+?)\]\]/g, '<mark class="gc-hl">$1</mark>');
    const tr = (o, tag = "span", cls = "") => o
        ? `<${tag} class="gc-tr ${cls}" data-i18n-en="${esc(o.en)}" data-i18n-bn="${esc(o.bn || "")}" data-i18n-ne="${esc(o.ne || "")}">${esc(o.en)}</${tag}>`
        : "";
    const cell = (c) => {
        if (c == null || c === "") return "";
        if (typeof c === "string") return `<span class="gc-jp" lang="ja">${jpHtml(c)}</span>`;
        if (c.jp) return `<span class="gc-jp" lang="ja">${jpHtml(c.jp)}</span>${tr(c, "small", "gc-sub")}`;
        return tr(c);
    };
    const plainJp = (s) => String(s || "").replace(/\{([^{}|]+)\|[^{}]+\}/g, "$1").replace(/\[\[|\]\]/g, "");

    const table = (t) => {
        const width = t.cols.length;
        const head = t.cols.map((c) => `<th scope="col">${cell(c)}</th>`).join("");
        const body = t.rows.map((r) => Array.isArray(r)
            ? `<tr>${r.map((c, i) => i === 0 && r[0] !== "" && typeof c === "object" && !Array.isArray(c) ? `<th scope="row">${cell(c)}</th>` : `<td>${cell(c)}</td>`).join("")}</tr>`
            : `<tr class="gc-section"><th colspan="${width}" scope="rowgroup">${cell(r.section)}</th></tr>`).join("");
        return `
            <figure class="gc-table-wrap">
                ${t.caption ? `<figcaption>${tr(t.caption)}</figcaption>` : ""}
                <div class="gc-scroll" tabindex="0"><table class="gc-table"><thead><tr>${head}</tr></thead><tbody>${body}</tbody></table></div>
            </figure>`;
    };

    const chartHtml = (c, i) => `
        <details class="gc-chart"${i === 0 ? " open" : ""}>
            <summary>
                <span class="gc-icon"><i class="fa-solid ${esc(c.icon || "fa-table")}"></i></span>
                <span class="gc-heading">
                    <span class="gc-jp-title" lang="ja">${jpHtml(c.jp)}</span>
                    ${tr(c.title, "span", "gc-title")}
                </span>
                <i class="fa-solid fa-chevron-down gc-chevron" aria-hidden="true"></i>
            </summary>
            <div class="gc-body">
                ${c.def ? `<div class="gc-box gc-def"><h4><i class="fa-solid fa-book-open"></i> <span data-i18n="charts.definition">Definition</span></h4>${tr(c.def, "p")}</div>` : ""}
                ${c.points && c.points.length ? `<div class="gc-box gc-points"><h4><i class="fa-solid fa-list-check"></i> <span data-i18n="charts.howItWorks">How it works</span></h4><ul>${c.points.map((p) => tr(p, "li")).join("")}</ul></div>` : ""}
                ${c.usage && c.usage.length ? `<div class="gc-box gc-usage"><h4><i class="fa-solid fa-user-group"></i> <span data-i18n="charts.usage">When &amp; with whom</span></h4><ul>${c.usage.map((p) => tr(p, "li")).join("")}</ul></div>` : ""}
                ${(c.tables || []).map(table).join("")}
                ${c.examples && c.examples.length ? `
                    <div class="gc-box gc-examples"><h4><i class="fa-solid fa-comment-dots"></i> <span data-i18n="charts.examples">Examples</span></h4>
                    <ul>${c.examples.map((ex) => `
                        <li>
                            <div class="gc-ex-line">
                                <span class="gc-ex-jp" lang="ja">${jpHtml(ex.jp)}</span>
                                <button class="audio-btn gc-audio" data-speak="${esc(plainJp(ex.jp))}" title="Listen" data-i18n-title="learn.listen"><i class="fa-solid fa-volume-high"></i></button>
                            </div>
                            ${ex.reading ? `<div class="gc-ex-reading" lang="ja">${esc(ex.reading)}</div>` : ""}
                            ${tr(ex, "div", "gc-ex-tr")}
                        </li>`).join("")}</ul></div>` : ""}
                ${c.tip ? `<div class="gc-box gc-tip"><i class="fa-solid fa-lightbulb"></i> ${tr(c.tip, "p")}</div>` : ""}
            </div>
        </details>`;


    // charts → HTML string; opts.openFirst (default true)
    function render(charts, opts) {
        const openFirst = !opts || opts.openFirst !== false;
        return (charts || []).map((c, i) => chartHtml(c, openFirst ? i : 1)).join("");
    }

    window.EasyNihongoCharts = { render, jpHtml, esc, tr };

})();
