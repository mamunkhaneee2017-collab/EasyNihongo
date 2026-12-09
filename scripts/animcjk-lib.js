/* ==========================================
   ANIMCJK IMPORT HELPERS
   Shared by generate-kana-strokes.js and
   generate-kanji-strokes.js. Reads the vendored
   animCJK SVGs (see scripts/README.md for how
   to fetch them) and converts their stroke data
   into this project's own {strokeCount, strokes}
   shape — an array of plain SVG path `d` strings,
   one per real stroke, in a 0-100 coordinate
   space (matching the fixed viewBox="0 0 100 100"
   used by pages/character.html and the /100 scale
   factors hardcoded in js/pages/character.js and
   js/handwriting.js).

   Verified against real vendored files before
   writing this (not guessed): every animCJK SVG
   has, in order, (1) one <path id="z{cp}d{N}"> per
   fill/glyph shape — N is the stroke number, and a
   handful of self-intersecting strokes are split
   into "{N}a"/"{N}b" sub-paths sharing that number
   — followed by (2) one thin, unstyled guide path
   per fill path in the same order, each with a
   normalized pathLength and a clip-path back-
   reference, whose `d` is a simple polyline
   (M/L commands only) driving the actual draw-on
   animation via CSS stroke-dasharray/dashoffset.
   That guide-path geometry — not the filled glyph
   outline — is the right analog for this project's
   existing thin animated "stroke path" convention,
   so it's what gets extracted here.
========================================== */

const fs = require("fs");
const path = require("path");

const VIEWBOX_SIZE = 1024; // animCJK's fixed viewBox width/height
const TARGET_SIZE = 100;   // this project's fixed stroke-viewBox convention

function svgFileFor(vendorDir, char) {
    return path.join(vendorDir, `${char.codePointAt(0)}.svg`);
}

function hasGlyph(vendorDir, char) {
    return fs.existsSync(svgFileFor(vendorDir, char));
}

// Scales every numeric coordinate token in a set of `d` strings by a uniform
// factor. Safe as a blind regex pass because by this point every `d` string
// only contains bare numeric coordinates after M/L/C command letters — no
// arc flags or other non-coordinate numeric-looking tokens.
function scaleNumbers(d, fn) {
    return d.replace(/-?\d+(\.\d+)?/g, (n) => {
        const v = fn(parseFloat(n));
        return (Math.round(v * 100) / 100).toString();
    });
}

// Guides are absolute M/L polylines, except a few kana (す, ず) that also use
// "H x" (horizontal line: one number, y unchanged) — reading every number as
// an x,y pair would shift the whole rest of that stroke.
function parsePoints(d) {
    const points = [];
    for (const seg of d.match(/[MLHV][^MLHV]*/g) || []) {
        const cmd = seg[0];
        const nums = (seg.match(/-?\d+(\.\d+)?/g) || []).map(Number);
        const last = points[points.length - 1] || [0, 0];
        if (cmd === "H") nums.forEach((x) => points.push([x, last[1]]));
        else if (cmd === "V") nums.forEach((y) => points.push([last[0], y]));
        else for (let i = 0; i + 1 < nums.length; i += 2) points.push([nums[i], nums[i + 1]]);
    }
    return points;
}

// animCJK's guide paths are polylines through each stroke's median points.
// Measured against animCJK's own filled outlines, those raw points are
// 99.99% inside the glyph — they ARE the accurate shape. This project draws
// strokes thinner than animCJK's demo, which exposes each vertex as a sharp
// corner, so the path is smoothed — but only by rounding each corner: the
// straight runs stay exactly on the polyline and each corner is replaced by
// a curve that starts and ends on its two neighbouring segments (at most
// CORNER_FRACTION of either segment, at most CORNER_MAX units away), so the
// curve stays inside the corner's triangle and can never swing outside the
// glyph. (An earlier Catmull-Rom spline through the points overshot on
// animCJK's unevenly spaced points and put up to 40% of some strokes — き,
// は, ほ, オ, べ — outside their outline.)
const CORNER_FRACTION = 0.45;
const CORNER_MAX = 90; // animCJK 1024-unit space

function smoothPathFromPoints(points) {
    // drop zero-length segments
    const pts = points.filter((p, i) => i === 0 || p[0] !== points[i - 1][0] || p[1] !== points[i - 1][1]);
    const f = (v) => Number(v.toFixed(2));
    const P = (p) => `${f(p[0])},${f(p[1])}`;
    if (pts.length < 3) return `M${pts.map(P).join(" L")}`;
    const lerp = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
    const len = (a, b) => Math.hypot(b[0] - a[0], b[1] - a[1]);
    let d = `M${P(pts[0])}`;
    for (let i = 1; i < pts.length - 1; i++) {
        const a = pts[i - 1], v = pts[i], b = pts[i + 1];
        const r = Math.min(CORNER_FRACTION * len(a, v), CORNER_FRACTION * len(v, b), CORNER_MAX);
        const s = lerp(v, a, r / len(a, v));   // where the curve leaves segment a→v
        const e = lerp(v, b, r / len(v, b));   // where it joins segment v→b
        // quadratic (s, v, e) written as the equivalent cubic
        const c1 = lerp(s, v, 2 / 3), c2 = lerp(e, v, 2 / 3);
        d += ` L${P(s)} C${P(c1)} ${P(c2)} ${P(e)}`;
    }
    d += ` L${P(pts[pts.length - 1])}`;
    return d;
}

function smoothGuideD(rawD) {
    return smoothPathFromPoints(parsePoints(rawD));
}

/**
 * Extracts ordered, grouped stroke geometry from one animCJK SVG file's raw
 * text, in animCJK's native 1024-unit space (not yet rescaled).
 */
function extractStrokes(svgText) {
    const idRe = /<path id="z\d+d([0-9]+[a-z]?)"/g;
    const strokeIds = [];
    let m;
    while ((m = idRe.exec(svgText))) strokeIds.push(m[1]);

    const guideRe = /<path style="--d:[^"]*"\s+pathLength="[^"]*"\s+clip-path="url\(#[^)]+\)"\s+d="([^"]*)"/g;
    const guideDs = [];
    while ((m = guideRe.exec(svgText))) guideDs.push(m[1]);

    if (strokeIds.length === 0 || strokeIds.length !== guideDs.length) {
        throw new Error(
            `stroke/guide path count mismatch (${strokeIds.length} vs ${guideDs.length})`
        );
    }

    // animCJK splits a self-crossing stroke (あ/お/す/よ/ょ …) into pieces
    // "3a", "3b" that share one stroke number. Verified against the vendored
    // files: the "a" guide is always the complete, real stroke median; the
    // "b" guide is only a helper for animCJK's own clip-path trick — it
    // starts off-canvas (e.g. y=1473 in ょ) or is mirrored (す). Merging the
    // pieces made our animation draw an extra stray line and retrace the
    // stroke, so only the first piece of each stroke number is kept.
    const groups = [];
    strokeIds.forEach((id, i) => {
        const num = id.match(/^\d+/)[0];
        const last = groups[groups.length - 1];
        if (!(last && last.num === num)) groups.push({ num, d: smoothGuideD(guideDs[i]) });
    });

    return {
        strokeCount: groups.length,
        strokes: groups.map((g) => g.d)
    };
}

function readCharStrokes(vendorDir, char) {
    const file = svgFileFor(vendorDir, char);
    if (!fs.existsSync(file)) return null;
    return extractStrokes(fs.readFileSync(file, "utf8"));
}

function rescaleStrokeInfo(info, from = VIEWBOX_SIZE, to = TARGET_SIZE) {
    const factor = to / from;
    return {
        strokeCount: info.strokeCount,
        strokes: info.strokes.map((d) => scaleNumbers(d, (n) => n * factor))
    };
}

// Ink bounds of a stroke set, from the on-curve anchor points only (each
// "M x,y" and the end point of each "C"/"L" segment). The Catmull-Rom control
// points can overshoot the visible ink, so they must not count.
function inkBounds(strokes) {
    let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
    for (const d of strokes) {
        for (const seg of d.match(/[MLC][^MLC]*/g) || []) {
            const n = (seg.match(/-?\d+(?:\.\d+)?/g) || []).map(Number);
            if (n.length < 2) continue;
            const x = n[n.length - 2], y = n[n.length - 1];
            x0 = Math.min(x0, x); x1 = Math.max(x1, x);
            y0 = Math.min(y0, y); y1 = Math.max(y1, y);
        }
    }
    return { x0, y0, x1, y1 };
}

// Applies x' = x*s + dx, y' = y*s + dy to every coordinate pair of a path.
function transformPath(d, s, dx, dy) {
    let i = 0;
    return d.replace(/-?\d+(?:\.\d+)?/g, (m) => {
        const v = parseFloat(m) * s + (i++ % 2 === 0 ? dx : dy);
        return String(Math.round(v * 100) / 100);
    });
}

// Size of the small kana em box relative to the base kana, as in print.
const SMALL_RATIO = 0.7;

/**
 * Composes a two-character yōon combo (e.g. "きゃ") from two already-
 * extracted single-character stroke sets, in native 1024-space (before the
 * one final rescale).
 *
 * The glyphs are laid out side by side like printed text, never on top of
 * each other. Each glyph keeps its own position inside its em box
 * vertically; the small kana's whole em box is drawn at SMALL_RATIO size
 * and sits on the same baseline as the base kana (so short glyphs like ニ
 * don't shrink the ャ next to them). Horizontally the two are packed by
 * real ink with a small gap, then the pair is fitted and centred in the
 * square box. Writing order is kept: base strokes first, then the small
 * kana. (The old version left the base full-size and shrank the small kana
 * into the bottom-right corner, so the two glyphs overlapped.)
 */
function composeYoon(baseInfo, smallInfo, viewboxSize = VIEWBOX_SIZE) {
    const em = VIEWBOX_SIZE;
    const b = inkBounds(baseInfo.strokes);
    const sm = inkBounds(smallInfo.strokes);
    const k = SMALL_RATIO;
    const gap = em * 0.05;
    // small glyph in pair space: x' = x*k + sx, y' = y*k + em*(1-k)
    const sy = em * (1 - k);
    const sx = b.x1 + gap - sm.x0 * k;
    const pair = {
        x0: b.x0,
        x1: sm.x1 * k + sx,
        y0: Math.min(b.y0, sm.y0 * k + sy),
        y1: Math.max(b.y1, sm.y1 * k + sy)
    };
    const margin = viewboxSize * 0.08;
    const avail = viewboxSize - 2 * margin;
    const pw = pair.x1 - pair.x0, ph = pair.y1 - pair.y0;
    const s = Math.min(avail / pw, avail / ph);
    const ox = (viewboxSize - pw * s) / 2 - pair.x0 * s;
    const oy = (viewboxSize - ph * s) / 2 - pair.y0 * s;
    return {
        strokeCount: baseInfo.strokeCount + smallInfo.strokeCount,
        strokes: [
            ...baseInfo.strokes.map((d) => transformPath(d, s, ox, oy)),
            ...smallInfo.strokes.map((d) => transformPath(d, s * k, sx * s + ox, sy * s + oy))
        ]
    };
}

module.exports = {
    VIEWBOX_SIZE,
    TARGET_SIZE,
    svgFileFor,
    hasGlyph,
    extractStrokes,
    readCharStrokes,
    rescaleStrokeInfo,
    composeYoon
};
