const express = require("express");
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");
const rateLimit = require("express-rate-limit");
const { GoogleGenAI } = require("@google/genai");
const { DB_DIR } = require("../config/paths");

// Natural Japanese speech for devices that have NO Japanese voice of their
// own (some Android phones, Linux, Firefox without voice packs). js/speech.js
// only calls this when the browser can't speak Japanese itself, so normal
// visitors never use it. Gemini returns raw 24 kHz 16-bit mono PCM; it's
// wrapped in a WAV header and cached in memory and on disk, so each phrase
// is generated once (measured 2026-12-06: ~3.5 s for one sentence).

const router = express.Router();

const MODEL = process.env.GEMINI_TTS_MODEL || "gemini-2.5-flash-preview-tts";
// Female voice, matching the device voice js/speech.js prefers.
// (Male alternative: "Charon".)
const VOICE = process.env.GEMINI_TTS_VOICE || "Kore";
const MAX_TEXT = 200;
const TIMEOUT_MS = 15000;
// Generations (cache misses) per day for the whole site — keeps a free
// API key's quota safe even if a bot discovers the endpoint.
const DAILY_LIMIT = parseInt(process.env.TTS_DAILY_LIMIT, 10) || 300;
const MEMORY_ITEMS = 200;
const CACHE_DIR = path.join(DB_DIR, "tts-cache");
const JAPANESE = /[぀-ヿ㐀-鿿]/;

let client = null;
function getClient() {
    if (!process.env.GEMINI_API_KEY) return null;
    if (!client) client = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
    return client;
}

const memory = new Map();          // key -> wav Buffer (insertion order = LRU)
const inFlight = new Map();        // key -> Promise<Buffer>
let day = "";
let generatedToday = 0;

function remember(key, wav) {
    memory.delete(key);
    memory.set(key, wav);
    if (memory.size > MEMORY_ITEMS) memory.delete(memory.keys().next().value);
}

function wavFromPcm(pcm, rate = 24000) {
    const header = Buffer.alloc(44);
    header.write("RIFF", 0);
    header.writeUInt32LE(36 + pcm.length, 4);
    header.write("WAVE", 8);
    header.write("fmt ", 12);
    header.writeUInt32LE(16, 16);
    header.writeUInt16LE(1, 20);           // PCM
    header.writeUInt16LE(1, 22);           // mono
    header.writeUInt32LE(rate, 24);
    header.writeUInt32LE(rate * 2, 28);    // byte rate
    header.writeUInt16LE(2, 32);           // block align
    header.writeUInt16LE(16, 34);          // bits per sample
    header.write("data", 36);
    header.writeUInt32LE(pcm.length, 40);
    return Buffer.concat([header, pcm]);
}

async function generate(text, slow) {
    const genAI = getClient();
    const abort = new AbortController();
    const timer = setTimeout(() => abort.abort(), TIMEOUT_MS);
    try {
        const style = slow
            ? "Read this Japanese slowly and very clearly, like a teacher for beginners"
            : "Read this Japanese naturally and clearly, like a friendly teacher";
        const r = await genAI.models.generateContent({
            model: MODEL,
            contents: [{ parts: [{ text: `${style}: ${text}` }] }],
            config: {
                responseModalities: ["AUDIO"],
                speechConfig: { voiceConfig: { prebuiltVoiceConfig: { voiceName: VOICE } } },
                abortSignal: abort.signal
            }
        });
        const part = r.candidates?.[0]?.content?.parts?.find((p) => p.inlineData)?.inlineData;
        if (!part || !part.data) throw new Error("No audio in response");
        const rate = parseInt((/rate=(\d+)/.exec(part.mimeType || "") || [])[1], 10) || 24000;
        return wavFromPcm(Buffer.from(part.data, "base64"), rate);
    } finally {
        clearTimeout(timer);
    }
}

// Only cache misses count against this; replaying cached audio is free.
const generateLimiter = rateLimit({
    windowMs: 10 * 60 * 1000,
    limit: 30,
    standardHeaders: true,
    legacyHeaders: false,
    message: { error: "Too many new audio requests — please wait a few minutes." }
});

// Answers byte ranges: iPhone/iPad Safari asks for "Range: bytes=0-1"
// first and won't play audio from a server that ignores it.
function send(req, res, wav) {
    res.set({
        "Content-Type": "audio/wav",
        "Accept-Ranges": "bytes",
        "Cache-Control": "public, max-age=2592000, immutable"
    });
    const m = /^bytes=(\d*)-(\d*)$/.exec(String(req.headers.range || "").trim());
    if (m && (m[1] || m[2])) {
        const size = wav.length;
        const start = m[1] ? parseInt(m[1], 10) : Math.max(0, size - parseInt(m[2], 10));
        const end = m[1] && m[2] ? Math.min(parseInt(m[2], 10), size - 1) : size - 1;
        if (start >= size || start > end) {
            res.status(416).set("Content-Range", `bytes */${size}`);
            return res.end();
        }
        res.status(206).set({
            "Content-Range": `bytes ${start}-${end}/${size}`,
            "Content-Length": end - start + 1
        });
        return res.end(wav.subarray(start, end + 1));
    }
    res.set("Content-Length", wav.length);
    res.end(wav);
}

router.get("/", (req, res, next) => {
    const text = String(req.query.text || "").replace(/\s+/g, " ").trim();
    if (!text || text.length > MAX_TEXT || !JAPANESE.test(text)) {
        return res.status(400).json({ error: "Japanese text up to 200 characters is required." });
    }
    const slow = req.query.slow === "1";
    const key = crypto.createHash("sha1").update(`${MODEL}|${VOICE}|${slow ? 1 : 0}|${text}`).digest("hex");
    req.tts = { text, slow, key };

    const hit = memory.get(key);
    if (hit) { remember(key, hit); return send(req, res, hit); }

    const file = path.join(CACHE_DIR, `${key}.wav`);
    fs.readFile(file, (err, wav) => {
        if (!err) { remember(key, wav); return send(req, res, wav); }
        next();
    });
}, (req, res, next) => {
    // Someone else is already generating this phrase — wait for theirs.
    if (inFlight.has(req.tts.key)) return next();
    generateLimiter(req, res, next);
}, async (req, res) => {
    const { text, slow, key } = req.tts;
    if (!getClient()) return res.status(503).json({ error: "Server voice is not configured." });

    let job = inFlight.get(key);
    if (!job) {
        const today = new Date().toISOString().slice(0, 10);
        if (today !== day) { day = today; generatedToday = 0; }
        if (generatedToday >= DAILY_LIMIT) {
            return res.status(503).json({ error: "Server voice is busy today." });
        }
        generatedToday++;
        job = generate(text, slow);
        inFlight.set(key, job);
        job.then((wav) => {
            remember(key, wav);
            fs.mkdir(CACHE_DIR, { recursive: true }, () => {
                fs.writeFile(path.join(CACHE_DIR, `${key}.wav`), wav, () => {});
            });
        }, () => {}).finally(() => inFlight.delete(key));
    }

    try {
        send(req, res, await job);
    } catch (err) {
        console.warn("TTS failed:", err.message);
        if (!res.headersSent) res.status(503).json({ error: "Server voice is unavailable right now.", reason: require("./chatbot").failureReason(err) });
    }
});

module.exports = router;
