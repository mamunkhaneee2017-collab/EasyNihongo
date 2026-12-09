/* ==========================================
   SPACED REPETITION (shared)
   Scheduling + storage behind the Flashcard
   Review page (pages/review.html) and the
   "Review with flashcards" box on each
   vocabulary / kanji / grammar chapter.

   Storage is localStorage ("enSrs"), NOT the
   server database — same reason as the quiz
   history (js/quiz-engine.js): the free host
   wipes its database on every deploy/sleep, and
   a review schedule that silently resets would
   be worse than none. It also works for guests.

   Card ids are built from the CONTENT (type,
   level, word+reading / kanji / pattern), never
   from a position, so adding or reordering items
   in data/*.js can't move a student's schedule
   onto a different card.

   Each card's state: [interval days, ease,
   successful reviews, lapses, due day]. A "day"
   is a local calendar day number, so a card due
   "tomorrow" is due from local midnight, not 24h
   after it was last answered.

   Algorithm: a small SM-2 variant.
     Again → back into today's session, ease −0.20
     Hard  → interval ×1.2, at least +1 day (new: 1 day), ease −0.15
     Good  → 2 days, then interval × ease
     Easy  → 4 days, then interval × ease × 1.3, ease +0.15
   The header's due-count badge (components/
   header.js) reads the same key directly, since
   header.js must not depend on this file.
========================================== */

window.EasyNihongoSRS = (function () {

    const KEY = "enSrs";
    const PREFS_KEY = "enSrsPrefs";
    const NEW_KEY = "enSrsNewToday";
    const MIN_EASE = 1.3;
    const START_EASE = 2.5;

    function today() {
        const d = new Date();
        return Math.floor((d.getTime() - d.getTimezoneOffset() * 60000) / 86400000);
    }

    function read(key, fallback) {
        try {
            const v = JSON.parse(localStorage.getItem(key));
            return v == null ? fallback : v;
        } catch (e) { return fallback; }
    }

    function write(key, value) {
        try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) { /* full / private mode */ }
    }

    function all() { return read(KEY, {}); }

    /* ---------- card identity ---------- */

    function cardId(type, level, item) {
        if (type === "vocabulary") return `v|${level}|${item.word}|${item.reading || ""}`;
        if (type === "kanji") return `k|${level}|${item.char}`;
        if (type === "grammar") return `g|${level}|${item.pattern}`;
        return "";
    }

    /* ---------- scheduling ---------- */

    // Interval (days) each rating would give — also used for the small
    // "1d / 3d" labels under the rating buttons.
    function preview(state) {
        const [interval, ease, reps] = state || [0, START_EASE, 0, 0, 0];
        const hard = reps === 0 ? 1 : Math.max(interval + 1, Math.round(interval * 1.2));
        const good = reps === 0 ? 2 : Math.max(hard + 1, Math.round(interval * ease));
        const easy = reps === 0 ? 4 : Math.max(good + 1, Math.round(interval * ease * 1.3));
        return { again: 0, hard, good, easy };
    }

    function rate(id, rating) {
        const cards = all();
        const prev = cards[id];
        let [interval, ease, reps, lapses] = prev || [0, START_EASE, 0, 0, 0];
        const next = preview(prev);

        if (rating === "again") {
            ease = Math.max(MIN_EASE, ease - 0.2);
            if (reps > 0) lapses += 1;
            interval = 0;
            reps = 0;
        } else {
            if (rating === "hard") ease = Math.max(MIN_EASE, ease - 0.15);
            if (rating === "easy") ease += 0.15;
            interval = next[rating];
            reps += 1;
        }

        cards[id] = [interval, Math.round(ease * 100) / 100, reps, lapses, today() + interval];
        write(KEY, cards);
        return cards[id];
    }

    function isDue(state) {
        return !!state && state[4] <= today();
    }

    function dueCount(prefix) {
        const t = today();
        return Object.entries(all()).filter(([id, s]) => (!prefix || id.startsWith(prefix)) && s[4] <= t).length;
    }

    // "Known" = answered correctly at least once and not due today.
    function stats(ids) {
        const cards = all();
        const t = today();
        let due = 0, seen = 0, mature = 0;
        ids.forEach((id) => {
            const s = cards[id];
            if (!s) return;
            seen += 1;
            if (s[4] <= t) due += 1;
            if (s[0] >= 21) mature += 1;
        });
        return { total: ids.length, seen, due, fresh: ids.length - seen, mature };
    }

    function reset(ids) {
        const cards = all();
        ids.forEach((id) => { delete cards[id]; });
        write(KEY, cards);
    }

    /* ---------- daily new-card limit (per deck) ---------- */

    function newDoneToday(deck) {
        const n = read(NEW_KEY, {});
        return n.day === today() ? (n.decks[deck] || 0) : 0;
    }

    function addNewDone(deck) {
        let n = read(NEW_KEY, {});
        if (n.day !== today()) n = { day: today(), decks: {} };
        n.decks[deck] = (n.decks[deck] || 0) + 1;
        write(NEW_KEY, n);
    }

    function prefs() {
        return Object.assign({ newPerDay: 10, reverse: false }, read(PREFS_KEY, {}));
    }

    function setPrefs(p) { write(PREFS_KEY, Object.assign(prefs(), p)); }

    return {
        KEY, today, all, cardId, preview, rate, isDue, dueCount, stats, reset,
        newDoneToday, addNewDone, prefs, setPrefs
    };

})();
