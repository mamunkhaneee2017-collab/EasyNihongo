/* ==========================================
   CONTINUE WHERE YOU LEFT OFF
   A slim bar under the homepage hero that links
   back to the last lesson the student opened
   ("enLastLesson", saved by js/pages/chapter.js).
   Browser-only, so it works for guests too.
   Placed after the element marked
   [data-continue-anchor]. Chapter titles come out
   in the site language when
   data/chapter-titles-i18n.js is loaded.
========================================== */

(function () {

    let last = null;
    try { last = JSON.parse(localStorage.getItem("enLastLesson")); } catch (e) { last = null; }
    const anchor = document.querySelector("[data-continue-anchor]");
    if (!last || !anchor || !last.level || !last.type || !last.chapter) return;

    const toRoot = anchor.dataset.continueAnchor || "";
    const href = `${toRoot}pages/chapter.html?level=${encodeURIComponent(last.level)}&type=${encodeURIComponent(last.type)}&chapter=${Number(last.chapter)}${last.part > 1 ? `&part=${Number(last.part)}` : ""}`;

    const bar = document.createElement("section");
    bar.className = "continue-strip";
    bar.setAttribute("aria-label", "Continue");
    anchor.insertAdjacentElement("afterend", bar);

    function t(key, fallback, vars) {
        let s = window.EasyNihongoI18n ? window.EasyNihongoI18n.t(key, vars) : key;
        if (s === key) s = fallback;
        return s;
    }

    function paint() {
        const typeName = ["vocabulary", "grammar", "kanji"].includes(last.type) ? t("nav." + last.type, last.type) : last.type;
        const title = window.chapterTitle ? window.chapterTitle(last.title) : last.title;
        const chapterLabel = t("chapter.numberLabel", "Chapter {n}", { n: last.shown || last.chapter });
        const partLabel = last.part > 1 ? ` · ${t("continue.part", "part {n}", { n: last.part })}` : "";
        bar.innerHTML = `
            <div class="container continue-strip-inner">
                <i class="fa-solid fa-book-open-reader"></i>
                <div class="continue-strip-text">
                    <span class="continue-strip-label"></span>
                    <strong class="continue-strip-title"></strong>
                </div>
                <a class="continue-strip-btn" href="${href}"><span></span> <i class="fa-solid fa-arrow-right"></i></a>
            </div>`;
        bar.querySelector(".continue-strip-label").textContent = t("continue.label", "Continue where you left off");
        bar.querySelector(".continue-strip-title").textContent = `${String(last.level).toUpperCase()} · ${typeName} · ${chapterLabel}: ${title}${partLabel}`;
        bar.querySelector(".continue-strip-btn span").textContent = t("courses.resume", "Resume");
    }

    paint();
    document.addEventListener("i18n:change", paint);

})();
