const express = require("express");
const { relatedForKanji } = require("../lib/relatedIndex");

const router = express.Router();

/* ==========================================
   RELATED CONTENT — GET /api/related/kanji/:char
   Words and sentences from the whole course that
   use one kanji (see backend/lib/relatedIndex.js).
   Paged so phones only download what is shown:
     ?wordsOffset=0&wordsLimit=24
     &sentencesOffset=0&sentencesLimit=8
   A limit of 0 skips that list (used by the
   "See more" buttons, which ask for one list).
========================================== */

const clampInt = (v, def, min, max) => {
    const n = parseInt(v, 10);
    return Number.isFinite(n) ? Math.min(max, Math.max(min, n)) : def;
};

router.get("/kanji/:char", (req, res) => {
    const char = String(req.params.char || "");
    if ([...char].length !== 1) return res.status(400).json({ error: "One kanji, please." });
    const data = relatedForKanji(char);
    if (!data) return res.status(404).json({ error: "Kanji not found." });

    const wOff = clampInt(req.query.wordsOffset, 0, 0, 100000);
    const wLim = clampInt(req.query.wordsLimit, 24, 0, 100);
    const sOff = clampInt(req.query.sentencesOffset, 0, 0, 100000);
    const sLim = clampInt(req.query.sentencesLimit, 8, 0, 50);

    res.set("Cache-Control", "public, max-age=3600");
    res.json({
        char: data.char,
        level: data.level,
        groups: data.groups,
        words: { total: data.words.length, offset: wOff, items: data.words.slice(wOff, wOff + wLim) },
        sentences: { total: data.sentences.length, offset: sOff, items: data.sentences.slice(sOff, sOff + sLim) }
    });
});

module.exports = router;
