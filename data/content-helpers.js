/* ==========================================
   SHARED CONTENT HELPERS
   Both backend/lib/contentData.js (Node) and
   the frontend chapter pages (browser) call
   flattenLevel() on the SAME raw {chapters:[]}
   data so the flat, global item_index used by
   progress_items (mark-as-learned) can never
   drift between server and client — it's
   computed in exactly one place.
========================================== */

function flattenLevel(levelObj) {
    if (!levelObj || !Array.isArray(levelObj.chapters)) {
        return { chapters: [], items: [] };
    }

    const items = [];
    const chapters = levelObj.chapters.map((chapter) => {
        const startIndex = items.length;
        (chapter.items || []).forEach((item) => items.push(item));
        return {
            id: chapter.id,
            title: chapter.title,
            startIndex,
            endIndex: items.length - 1,
            itemCount: (chapter.items || []).length
        };
    });

    return { chapters, items };
}

// Order chapters are SHOWN in (chapter lists, the chapter-number pill,
// prev/next). A level may carry displayOrder: [chapter ids] to teach
// easier chapters first WITHOUT moving them in the data, so the flat
// item_index above (saved progress) and ?chapter=N links (1-based DATA
// position) never change. Returns 0-based data indexes; chapters not
// named in displayOrder follow in data order.
function chapterOrder(levelObj) {
    const chapters = (levelObj && levelObj.chapters) || [];
    const ids = levelObj && levelObj.displayOrder;
    const order = Array.isArray(ids)
        ? ids.map((id) => chapters.findIndex((c) => c.id === id)).filter((i, n, a) => i > -1 && a.indexOf(i) === n)
        : [];
    chapters.forEach((_, i) => { if (!order.includes(i)) order.push(i); });
    return order;
}

if (typeof module !== "undefined" && module.exports) {
    module.exports = { flattenLevel, chapterOrder };
}
