/* ==========================================
   Generates the listening (聴解) audio for the
   JLPT mock tests: one MP3 per listening
   question, at assets/audio/mock/<audio>.mp3,
   plus a short "<test>/check.mp3" sound check.

   Each file is built from the question's
   `script` ([speaker, text]: N narrator, M man,
   F woman), the narrator repeating the question
   (`repeat`), and — for 問題3/4 — the spoken
   options "1 … 2 … 3 …" (`spoken`), with
   JLPT-style pauses between lines.

   Voices: the Windows Japanese TTS voices
   (Haruka = narrator, Ichiro = man, Ayumi =
   woman) through System.Speech, so this script
   runs on Windows only; the MP3s it writes are
   committed and play everywhere. Encoding:
   lamejs (devDependency), 22.05 kHz mono 40 kbps.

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

const VOICES = {
    N: "Microsoft Haruka Desktop",
    M: "Microsoft Ichiro",
    F: "Microsoft Ayumi"
};
const SAMPLE_RATE = 22050;
const KBPS = 40;

const args = process.argv.slice(2);
const force = args.includes("--force");
const ids = args.filter((a) => !a.startsWith("--"));
const tests = (ids.length ? ids : index.map((m) => m.id)).map((id) => require(path.join(ROOT, "data", "quiz", "mock-tests", `${id}.js`)));

// [voice, text, pauseAfterMs] segments for one listening question —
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

// One PowerShell run per test: synthesizes every WAV in a batch.
function synthesizeAll(jobs) {
    const lines = [
        "Add-Type -AssemblyName System.Speech",
        "$fmt = New-Object System.Speech.AudioFormat.SpeechAudioFormatInfo(" + SAMPLE_RATE + ", [System.Speech.AudioFormat.AudioBitsPerSample]::Sixteen, [System.Speech.AudioFormat.AudioChannel]::Mono)"
    ];
    jobs.forEach((job) => {
        lines.push("$s = New-Object System.Speech.Synthesis.SpeechSynthesizer");
        lines.push("$s.Rate = -2");
        lines.push(`$s.SetOutputToWaveFile(${psString(job.wav)}, $fmt)`);
        lines.push("$pb = New-Object System.Speech.Synthesis.PromptBuilder");
        lines.push("$pb.AppendBreak([TimeSpan]::FromMilliseconds(400))");
        job.segs.forEach(([spk, text, pause]) => {
            lines.push(`$pb.StartVoice(${psString(VOICES[spk] || VOICES.N)})`);
            lines.push(`$pb.AppendText(${psString(text)})`);
            lines.push("$pb.EndVoice()");
            lines.push(`$pb.AppendBreak([TimeSpan]::FromMilliseconds(${pause}))`);
        });
        lines.push("$s.Speak($pb)");
        lines.push("$s.Dispose()");
    });
    const ps1 = path.join(os.tmpdir(), `mock-audio-${Date.now()}.ps1`);
    // UTF-8 with BOM so Windows PowerShell reads the Japanese correctly.
    fs.writeFileSync(ps1, "﻿" + lines.join("\r\n"), "utf8");
    try {
        execFileSync("powershell.exe", ["-NoProfile", "-ExecutionPolicy", "Bypass", "-File", ps1], { stdio: "inherit" });
    } finally {
        fs.unlinkSync(ps1);
    }
}

function wavToMp3(wavPath, mp3Path) {
    const buf = fs.readFileSync(wavPath);
    // Find the "data" chunk (System.Speech writes a plain PCM header).
    let offset = 12;
    let dataStart = -1;
    let dataLen = 0;
    while (offset < buf.length - 8) {
        const id = buf.toString("ascii", offset, offset + 4);
        const size = buf.readUInt32LE(offset + 4);
        if (id === "data") { dataStart = offset + 8; dataLen = size; break; }
        offset += 8 + size + (size % 2);
    }
    if (dataStart < 0) throw new Error(`No PCM data in ${wavPath}`);
    const samples = new Int16Array(buf.buffer.slice(buf.byteOffset + dataStart, buf.byteOffset + dataStart + dataLen - (dataLen % 2)));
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

tests.forEach((test) => {
    const jobs = [];
    const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "mock-audio-"));
    const addJob = (name, segs) => {
        const mp3 = path.join(OUT_DIR, `${name}.mp3`);
        if (!force && fs.existsSync(mp3)) return;
        fs.mkdirSync(path.dirname(mp3), { recursive: true });
        jobs.push({ name, mp3, wav: path.join(tmp, name.replace(/\//g, "_") + ".wav"), segs });
    };

    addJob(`${test.id}/check`, [["N", "これから 聴解の テストを はじめます。音が よく 聞こえますか。", 300]]);
    test.sections.forEach((sec) => sec.mondai.forEach((m) => m.questions.forEach((q) => {
        if (q.audio) addJob(q.audio, segments(q));
    })));

    if (!jobs.length) {
        console.log(`${test.id}: all audio already exists (use --force to regenerate).`);
        return;
    }
    console.log(`${test.id}: synthesizing ${jobs.length} file(s)…`);
    synthesizeAll(jobs);
    let bytes = 0;
    jobs.forEach((job) => {
        wavToMp3(job.wav, job.mp3);
        bytes += fs.statSync(job.mp3).size;
    });
    fs.rmSync(tmp, { recursive: true, force: true });
    console.log(`${test.id}: wrote ${jobs.length} MP3 file(s), ${(bytes / 1024).toFixed(0)} KB total.`);
});
