const express = require("express");
const rateLimit = require("express-rate-limit");
const { GoogleGenAI } = require("@google/genai");
const { buildContext } = require("../lib/chatbotContext");
const db = require("../db");

const router = express.Router();

// Keyed by IP (trust proxy is already set in server.js). Free-tier Gemini
// keys have their own rate limits upstream, but this also caps runaway
// cost/abuse from a single visitor hammering the widget.
const chatLimiter = rateLimit({
    windowMs: 10 * 60 * 1000,
    limit: 20,
    standardHeaders: true,
    legacyHeaders: false,
    message: { error: "You're sending messages a bit fast — please wait a few minutes and try again." }
});

// Measured 2026-11-11 with the real system prompt: flash-lite streams its
// first words in ~1-2.5s. The full "gemini-flash-latest" model thinks before
// answering and took 50-280s (or failed outright), so it must never be used
// here — not even as the fallback, where it would turn a quick failure into
// a multi-minute hang.
const MODEL = process.env.GEMINI_MODEL || "gemini-flash-lite-latest";
// A different, equally fast lite model, tried once if the primary errors or
// stalls before sending any text (~1-1.5s in the same test).
const FALLBACK_MODEL = process.env.GEMINI_FALLBACK_MODEL || "gemini-3.1-flash-lite";
// If a model hasn't produced its first words by now, give up on it and try
// the fallback instead of leaving the visitor staring at the typing dots.
const FIRST_CHUNK_TIMEOUT_MS = 12000;
const MAX_HISTORY_MESSAGES = 12;
const MAX_MESSAGE_LENGTH = 1000;
// The assistant's own earlier replies are longer than a visitor's message.
const MAX_REPLY_LENGTH = 3000;

const SUPPORTED_LANGS = { en: "English", bn: "Bengali (Bangla)", ja: "Japanese", ne: "Nepali" };

let client = null;
function getClient() {
    if (!process.env.GEMINI_API_KEY) return null;
    if (!client) client = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
    return client;
}

// Everything except the reply language is identical for every request, and
// the language line sits at the very END — so Gemini's automatic prefix
// caching can reuse the large site-content block across all visitors and
// languages, which shortens time-to-first-word. Built once per language.
const instructionCache = {};
function systemInstruction(lang) {
    const code = SUPPORTED_LANGS[lang] ? lang : "en";
    if (instructionCache[code]) return instructionCache[code];
    const langName = SUPPORTED_LANGS[code];
    instructionCache[code] = `You are "Easy Japanese Assistant", the friendly tutor and site guide on Easy Japanese — a free site for learning Japanese from JLPT N5 to N1. Visitors are mostly beginners and intermediate learners, many from Bangladesh and Nepal. You do two jobs:

1. TEACH JAPANESE. Answer questions about vocabulary, kanji, grammar, readings, politeness, translations and JLPT study, even when they go beyond the site's own lists.
2. GUIDE THE SITE. Help visitors find the right chapter, quiz or page, using ONLY the reference data below. Never invent chapters, levels, features, prices or dates.

HOW TO WRITE JAPANESE
- Always give the reading for kanji: write the word, then hiragana and romaji in brackets, e.g. 食べる (たべる, taberu).
- For learners at N5/N4 (or when the level is unknown) also add the reading after Japanese example sentences, and keep examples short and simple.
- Use correct, natural, standard Japanese (polite です/ます form unless asked otherwise). Double-check particles, conjugations and readings before answering; if something has several readings or meanings, say which one you mean.

ANSWER SHAPES
- A word: Japanese (reading, romaji) — meaning; one example sentence with its translation; a usage note only if it really helps.
- A grammar point: the pattern, what it means, how to form it, 1–2 examples with translations, and one common mistake.
- A translation: the natural Japanese first, then the reading, then a short note on word choice if useful.
- Study advice or "where do I start": a short ordered plan pointing at real chapters on the site.

STYLE
- Warm, encouraging and clear, like a good teacher. Get to the point; no greetings or filler after the first message.
- Short: usually under 150 words. Use short paragraphs and "- " bullet lists or "1." numbered lists when they help. Use **bold** only around a whole standalone word or pattern, never inside a Japanese sentence (write example sentences plainly). Don't nest lists. No headings, no tables, no HTML.
- When pointing to a page, add a markdown link using the PAGE LINKS patterns in the reference, e.g. [N5 Vocabulary Chapter 3: Daily Routine, Time & Dates](pages/chapter.html?level=n5&type=vocabulary&chapter=3). Only link to pages that exist in the reference.
- If you are not sure about something, say so honestly instead of guessing. The site's mock tests are practice sets, not official JLPT papers.
- If a question has nothing to do with Japanese, studying or this site, answer briefly and kindly steer back to learning Japanese.
- A message may start with a [Learner: ...] note added by the site; use it to pitch the answer at the right level, but don't mention the note itself.

--- SITE CONTENT REFERENCE ---
${buildContext()}
--- END REFERENCE ---

Write your explanations in ${langName} unless the visitor writes in a different language, in which case follow their lead. Japanese words and examples stay in Japanese (with readings).`;
    return instructionCache[code];
}

// A logged-in student's levels from their profile, so answers are pitched
// right (simpler Japanese and more readings for N5/N4). Sent as a short note
// in the visitor's turn, not the system prompt, so the shared prompt prefix
// stays cacheable.
function learnerNote(req) {
    const id = req.session && req.session.user && req.session.user.id;
    if (!id) return "";
    try {
        const u = db.prepare("SELECT current_level, target_level FROM users WHERE id = ?").get(id);
        const ok = (l) => /^n[1-5]$/i.test(l || "");
        const parts = [];
        if (u && ok(u.current_level)) parts.push(`studying ${u.current_level.toUpperCase()}`);
        if (u && ok(u.target_level)) parts.push(`goal ${u.target_level.toUpperCase()}`);
        return parts.length ? `[Learner: ${parts.join(", ")}]
` : "";
    } catch (e) {
        return "";
    }
}

// Short, non-secret label for why Gemini refused, so a failure on the live
// site can be diagnosed from the response alone (Render logs aren't always
// at hand): quota = rate/daily limit hit, key = API key invalid/blocked,
// model = model name not available to this key.
function failureReason(err) {
    const msg = String((err && err.message) || "");
    const status = (err && err.status) || parseInt((/"code"s*:s*(d{3})/.exec(msg) || [])[1], 10) || 0;
    if (status === 429 || /RESOURCE_EXHAUSTED|quota/i.test(msg)) return "quota";
    if (status === 401 || status === 403 || /API key|PERMISSION_DENIED|leaked/i.test(msg)) return "key";
    if (/location is not supported/i.test(msg)) return "location";
    if (status === 404 || /not found|is not supported/i.test(msg)) return "model";
    if (/abort/i.test(msg)) return "timeout";
    return status ? `http-${status}` : "unknown";
}

// Where the outside world thinks this server is (country + Cloudflare
// datacenter), looked up once — Google refuses the Gemini API to servers
// in unsupported countries ("User location is not supported").
let serverWhere = null;
async function serverLocation() {
    if (serverWhere) return serverWhere;
    try {
        const r = await fetch("https://www.cloudflare.com/cdn-cgi/trace", { signal: AbortSignal.timeout(4000) });
        const t = await r.text();
        const get = (k) => ((new RegExp(`^${k}=(.*)$`, "m").exec(t) || [])[1] || "?");
        serverWhere = `${get("loc")}/${get("colo")}`;
    } catch (e) {
        return "unknown";
    }
    return serverWhere;
}

function sanitizeHistory(rawHistory) {
    if (!Array.isArray(rawHistory)) return [];
    return rawHistory
        .filter((m) => m && (m.role === "user" || m.role === "model") && typeof m.text === "string")
        .slice(-MAX_HISTORY_MESSAGES)
        .map((m) => ({
            role: m.role,
            parts: [{ text: m.text.slice(0, m.role === "model" ? MAX_REPLY_LENGTH : MAX_MESSAGE_LENGTH) }]
        }));
}

router.post("/message", chatLimiter, async (req, res) => {
    const genAI = getClient();
    if (!genAI) {
        return res.status(503).json({ error: "The chatbot isn't configured yet — GEMINI_API_KEY is missing on the server." });
    }

    const { message, history, lang } = req.body || {};
    if (typeof message !== "string" || !message.trim()) {
        return res.status(400).json({ error: "Message is required." });
    }

    const contents = [
        ...sanitizeHistory(history),
        { role: "user", parts: [{ text: learnerNote(req) + message.trim().slice(0, MAX_MESSAGE_LENGTH) }] }
    ];

    res.setHeader("Content-Type", "text/plain; charset=utf-8");
    res.setHeader("Cache-Control", "no-cache");

    const models = FALLBACK_MODEL && FALLBACK_MODEL !== MODEL ? [MODEL, FALLBACK_MODEL] : [MODEL];
    let wroteAny = false;

    try {
        for (let i = 0; i < models.length; i++) {
            const abort = new AbortController();
            // Only guards the wait for the FIRST words — once text is
            // flowing, the reply is allowed to finish normally.
            const stallTimer = setTimeout(() => abort.abort(), FIRST_CHUNK_TIMEOUT_MS);
            try {
                const stream = await genAI.models.generateContentStream({
                    model: models[i],
                    contents,
                    config: {
                        systemInstruction: systemInstruction(lang),
                        // Lower than the default 1.0: steadier, more accurate
                        // explanations, still natural-sounding.
                        temperature: 0.3,
                        maxOutputTokens: 900,
                        abortSignal: abort.signal
                    }
                });

                for await (const chunk of stream) {
                    if (chunk.text) {
                        if (!wroteAny) clearTimeout(stallTimer);
                        res.write(chunk.text);
                        wroteAny = true;
                    }
                }
                clearTimeout(stallTimer);
                if (!wroteAny) throw new Error(`Empty response from ${models[i]}`);
                break;
            } catch (err) {
                clearTimeout(stallTimer);
                // Only retry if nothing reached the visitor yet — otherwise the
                // fallback's answer would be appended to a half-written reply.
                if (wroteAny || i === models.length - 1) throw err;
                console.warn(`Chatbot: ${models[i]} failed (${failureReason(err)}), retrying with ${models[i + 1]}:`, err.message);
            }
        }
        res.end();
    } catch (err) {
        console.error("Chatbot error:", err);
        // Headers may already be sent if the stream started before it failed —
        // in that case just end the response; the client treats a response
        // with no recognizable content as a failure and shows its own fallback.
        if (!res.headersSent) {
            res.removeHeader("Content-Type");
            const reason = failureReason(err);
            const body = { error: "The assistant is temporarily unavailable. Please try again shortly.", reason };
            if (reason === "location") body.server = await serverLocation();
            res.status(502).json(body);
        } else {
            res.end();
        }
    }
});

module.exports = router;
module.exports.failureReason = failureReason;
