/* ==========================================
   Generates the listening (聴解) audio for the
   JLPT mock tests: one MP3 per listening
   question, at assets/audio/mock/<audio>.mp3,
   plus a short "<test>/check.mp3" sound check.

   Each file is built from the question's
   `script` ([speaker, text]: N narrator, M man,
   F woman, S announcer/clerk/lecturer), the
   narrator repeating the question (`repeat`),
   and — for the spoken-choice 問題 — the options
   "1 … 2 … 3 …" (`spoken`), with JLPT-style
   pauses between lines.

   Voices: the Windows Japanese voices through
   the Windows Runtime speech API
   (Windows.Media.SpeechSynthesis) — Haruka =
   narrator, Ichiro = man, Ayumi = woman. Only
   Haruka is usable through the older
   System.Speech API (Ichiro/Ayumi come out
   silent there), so this script uses WinRT.
   There is no fourth Japanese voice, so S is
   Haruka at a slightly higher pitch and faster
   rate; the transcript labels it 📢.

   Every line is synthesized to its own WAV and
   checked for actual sound before the lines
   are joined here in Node — a silent line stops
   the run with an error instead of shipping a
   file with a missing speaker.

   Windows only (Windows PowerShell 5.1); the
   MP3s it writes are committed and play
   everywhere. Encoding: lamejs (devDependency),
   22.05 kHz mono 40 kbps.

   Usage:
     node scripts/generate-mock-audio.js          (every test in the index)
     node scripts/generate-mock-audio.js n5-1     (one test)
     add --force to regenerate existing files
========================================== */

const fs = require("fs");
const os = require("os");
const path = require("path");
const { execFileSync } = require("child_process");
const vm = require("vm");

// lamejs 1.2.1's CommonJS entry throws "MPEGMode is not defined"; its
// self-contained browser build (lame.all.js) works — run it in a sandbox
// and take the encoder it attaches to the `lamejs` function.
const lamejs = (function loadLame() {
    const src = fs.readFileSync(require.resolve("lamejs/lame.all.js"), "utf8");
    const sandbox = { console, Int8Array, Int16Array, Int32Array, Float32Array, Float64Array, Math };
    vm.runInNewContext(src, sandbox);
    return sandbox.lamejs;
})();

const ROOT = path.join(__dirname, "..");
const OUT_DIR = path.join(ROOT, "assets", "audio", "mock");
const index = require(path.join(ROOT, "data", "quiz", "mock-tests", "index.js"));

// WinRT display name, SSML prosody rate and pitch per speaker.
const VOICES = {
    N: { name: "Microsoft Haruka", rate: "0.9", pitch: "+0%" },
    M: { name: "Microsoft Ichiro", rate: "0.9", pitch: "+0%" },
    F: { name: "Microsoft Ayumi", rate: "0.9", pitch: "+0%" },
    S: { name: "Microsoft Haruka", rate: "1.0", pitch: "+12%" }
};
const SAMPLE_RATE = 22050;
const KBPS = 40;
const LEAD_IN_MS = 400;
// A line shorter than this (or with no real signal) means the voice failed.
const MIN_LINE_MS = 150;

const args = process.argv.slice(2);
const force = args.includes("--force");
const ids = args.filter((a) => !a.startsWith("--"));
const tests = (ids.length ? ids : index.map((m) => m.id)).map((id) => require(path.join(ROOT, "data", "quiz", "mock-tests", `${id}.js`)));

// [speaker, text, pauseAfterMs] segments for one listening question —
// must match scriptLines() in js/pages/mock-test.js (the transcript).
function segments(q) {
    const segs = [];
    q.script.forEach(([spk, text], i) => {
        const isIntro = i === 0 && spk === "N";
        segs.push([spk, text, isIntro ? 1500 : 700]);
    });
    if (q.repeat) segs.push(["N", q.repeat, 800]);
    if (q.spoken) {
        q.options.forEach((o, i) => segs.push([q.spoken, `${i + 1}。　${o}`, 900]));
    }
    return segs;
}

function psString(s) {
    return "'" + String(s).replace(/'/g, "''") + "'";
}

function xmlEscape(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

// One Windows PowerShell run per test: every line to its own WAV.
function synthesizeLines(lines) {
    const ps = [
        "$ErrorActionPreference = 'Stop'",
        "Add-Type -AssemblyName System.Runtime.WindowsRuntime",
        "[Windows.Media.SpeechSynthesis.SpeechSynthesizer,Windows.Media.SpeechSynthesis,ContentType=WindowsRuntime] | Out-Null",
        "$asTask = ([System.WindowsRuntimeSystemExtensions].GetMethods() | Where-Object { $_.Name -eq 'AsTask' -and $_.GetParameters().Count -eq 1 -and $_.GetParameters()[0].ParameterType.Name -eq 'IAsyncOperation`1' })[0]",
        "function Await($op, $type) { $t = $asTask.MakeGenericMethod($type).Invoke($null, @($op)); $t.Wait(-1) | Out-Null; $t.Result }",
        "$synth = New-Object Windows.Media.SpeechSynthesis.SpeechSynthesizer",
        "$voices = @{}",
        "[Windows.Media.SpeechSynthesis.SpeechSynthesizer]::AllVoices | ForEach-Object { $voices[$_.DisplayName] = $_ }",
        "function Say($voice, $ssml, $out) {",
        "  if (-not $voices.ContainsKey($voice)) { throw \"Voice not installed: $voice\" }",
        "  $synth.Voice = $voices[$voice]",
        "  $stream = Await ($synth.SynthesizeSsmlToStreamAsync($ssml)) ([Windows.Media.SpeechSynthesis.SpeechSynthesisStream])",
        "  $in = [System.IO.WindowsRuntimeStreamExtensions]::AsStreamForRead($stream)",
        "  $fs = [System.IO.File]::Create($out); $in.CopyTo($fs); $fs.Close(); $in.Close()",
        "}"
    ];
    lines.forEach((ln) => {
        const v = VOICES[ln.spk] || VOICES.N;
        const ssml = `<speak version='1.0' xmlns='http://www.w3.org/2001/10/synthesis' xml:lang='ja-JP'><prosody rate='${v.rate}' pitch='${v.pitch}'>${xmlEscape(ln.text)}</prosody></speak>`;
        ps.push(`Say ${psString(v.name)} ${psString(ssml)} ${psString(ln.wav)}`);
    });
    const ps1 = path.join(os.tmpdir(), `mock-audio-${Date.now()}.ps1`);
    // UTF-8 with BOM so Windows PowerShell reads the Japanese correctly.
    fs.writeFileSync(ps1, "﻿" + ps.join("\r\n"), "utf8");
    try {
        execFileSync("powershell.exe", ["-NoProfile", "-ExecutionPolicy", "Bypass", "-File", ps1], { stdio: "inherit" });
    } finally {
        fs.unlinkSync(ps1);
    }
}

// Read a PCM WAV and return mono Int16 samples at SAMPLE_RATE.
function readWav(wavPath) {
    const buf = fs.readFileSync(wavPath);
    let offset = 12;
    let fmt = null;
    let data = null;
    while (offset < buf.length - 8) {
        const id = buf.toString("ascii", offset, offset + 4);
        const size = buf.readUInt32LE(offset + 4);
        if (id === "fmt ") {
            fmt = {
                channels: buf.readUInt16LE(offset + 10),
                rate: buf.readUInt32LE(offset + 12),
                bits: buf.readUInt16LE(offset + 22)
            };
        } else if (id === "data") {
            data = buf.subarray(offset + 8, offset + 8 + size);
            break;
        }
        offset += 8 + size + (size % 2);
    }
    if (!fmt || !data) throw new Error(`Not a PCM WAV: ${wavPath}`);
    if (fmt.bits !== 16) throw new Error(`Expected 16-bit PCM in ${wavPath}, got ${fmt.bits}-bit`);
    const frames = Math.floor(data.length / (2 * fmt.channels));
    const mono = new Float32Array(frames);
    for (let i = 0; i < frames; i++) {
        let sum = 0;
        for (let c = 0; c < fmt.channels; c++) sum += data.readInt16LE((i * fmt.channels + c) * 2);
        mono[i] = sum / fmt.channels;
    }
    if (fmt.rate === SAMPLE_RATE) return Int16Array.from(mono, (x) => Math.round(x));
    // Linear resample to SAMPLE_RATE.
    const outLen = Math.floor(frames * SAMPLE_RATE / fmt.rate);
    const out = new Int16Array(outLen);
    for (let i = 0; i < outLen; i++) {
        const pos = i * fmt.rate / SAMPLE_RATE;
        const i0 = Math.floor(pos);
        const i1 = Math.min(i0 + 1, frames - 1);
        const f = pos - i0;
        out[i] = Math.round(mono[i0] * (1 - f) + mono[i1] * f);
    }
    return out;
}

// True when the samples contain real speech, not just silence.
function hasSound(samples) {
    if (samples.length < SAMPLE_RATE * MIN_LINE_MS / 1000) return false;
    let loud = 0;
    for (let i = 0; i < samples.length; i++) if (Math.abs(samples[i]) > 1000) loud++;
    return loud > SAMPLE_RATE * 0.05;
}

function encodeMp3(samples, mp3Path) {
    const enc = new lamejs.Mp3Encoder(1, SAMPLE_RATE, KBPS);
    const chunks = [];
    for (let i = 0; i < samples.length; i += 1152) {
        const out = enc.encodeBuffer(samples.subarray(i, i + 1152));
        if (out.length) chunks.push(Buffer.from(out));
    }
    const end = enc.flush();
    if (end.length) chunks.push(Buffer.from(end));
    fs.writeFileSync(mp3Path, Buffer.concat(chunks));
}

const silence = (ms) => new Int16Array(Math.round(SAMPLE_RATE * ms / 1000));

tests.forEach((test) => {
    const jobs = [];
    const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "mock-audio-"));
    const addJob = (name, segs) => {
        const mp3 = path.join(OUT_DIR, `${name}.mp3`);
        if (!force && fs.existsSync(mp3)) return;
        fs.mkdirSync(path.dirname(mp3), { recursive: true });
        const base = name.replace(/\//g, "_");
        jobs.push({
            name, mp3,
            lines: segs.map(([spk, text, pause], k) => ({ spk, text, pause, wav: path.join(tmp, `${base}_${k}.wav`) }))
        });
    };

    addJob(`${test.id}/check`, [["N", "これから 聴解の テストを はじめます。音が よく 聞こえますか。", 300]]);
    test.sections.forEach((sec) => sec.mondai.forEach((m) => m.questions.forEach((q) => {
        if (q.audio) addJob(q.audio, segments(q));
    })));

    if (!jobs.length) {
        console.log(`${test.id}: all audio already exists (use --force to regenerate).`);
        return;
    }
    const allLines = jobs.flatMap((j) => j.lines);
    console.log(`${test.id}: synthesizing ${jobs.length} file(s), ${allLines.length} line(s)…`);
    synthesizeLines(allLines);

    let bytes = 0;
    let seconds = 0;
    jobs.forEach((job) => {
        const parts = [silence(LEAD_IN_MS)];
        job.lines.forEach((ln) => {
            const s = readWav(ln.wav);
            if (!hasSound(s)) {
                throw new Error(`${job.name}: line by ${ln.spk} came out silent — "${ln.text.slice(0, 30)}…"`);
            }
            parts.push(s, silence(ln.pause));
        });
        const total = parts.reduce((n, p) => n + p.length, 0);
        const all = new Int16Array(total);
        let at = 0;
        parts.forEach((p) => { all.set(p, at); at += p.length; });
        encodeMp3(all, job.mp3);
        bytes += fs.statSync(job.mp3).size;
        seconds += total / SAMPLE_RATE;
    });
    fs.rmSync(tmp, { recursive: true, force: true });
    console.log(`${test.id}: wrote ${jobs.length} MP3 file(s), ${(bytes / 1024).toFixed(0)} KB, ${(seconds / 60).toFixed(1)} min of audio — every line checked for sound.`);
});
