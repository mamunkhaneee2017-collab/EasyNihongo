/* ==========================================
   Uploads the JLPT mock-test listening MP3s
   (assets/audio/mock/, made by
   scripts/generate-mock-audio.js) to the
   Cloudflare R2 bucket the site plays them
   from — see `mockAudioBase` in
   data/quiz/mock-tests/index.js.

   Files already in the bucket with the same
   size are skipped, so re-running after a new
   set only sends the new files.

   Needs in .env (Cloudflare dashboard → R2 →
   Manage API tokens → "Object Read & Write" on
   the bucket):
     R2_ACCOUNT_ID, R2_ACCESS_KEY_ID,
     R2_SECRET_ACCESS_KEY, R2_BUCKET
   Optional R2_PREFIX (default "mock").

   Plain HTTPS + AWS Signature V4 (R2 speaks
   the S3 API), no SDK dependency.

   Usage:
     node scripts/upload-mock-audio.js          (every set)
     node scripts/upload-mock-audio.js n5-6     (one set)
     add --force to re-upload files that exist
========================================== */

const fs = require("fs");
const path = require("path");
const https = require("https");
const crypto = require("crypto");

const ROOT = path.join(__dirname, "..");
require("dotenv").config({ path: path.join(ROOT, ".env") });

const AUDIO_DIR = path.join(ROOT, "assets", "audio", "mock");
const { R2_ACCOUNT_ID, R2_ACCESS_KEY_ID, R2_SECRET_ACCESS_KEY, R2_BUCKET } = process.env;
const PREFIX = (process.env.R2_PREFIX || "mock").replace(/^\/+|\/+$/g, "");

const missing = ["R2_ACCOUNT_ID", "R2_ACCESS_KEY_ID", "R2_SECRET_ACCESS_KEY", "R2_BUCKET"].filter((k) => !process.env[k]);
if (missing.length) {
    console.error(`Missing in .env: ${missing.join(", ")} — see the header of this script.`);
    process.exit(1);
}

const HOST = `${R2_ACCOUNT_ID}.r2.cloudflarestorage.com`;
const REGION = "auto";

const args = process.argv.slice(2);
const force = args.includes("--force");
const only = args.filter((a) => !a.startsWith("--"));

const sha256 = (data) => crypto.createHash("sha256").update(data).digest("hex");
const hmac = (key, data) => crypto.createHmac("sha256", key).update(data).digest();

function encodeKey(key) {
    return key.split("/").map((p) => encodeURIComponent(p)).join("/");
}

// AWS Signature V4 for one request against the bucket.
function signedRequest(method, key, body, extraHeaders) {
    const now = new Date();
    const amzDate = now.toISOString().replace(/[:-]|\.\d{3}/g, "");
    const date = amzDate.slice(0, 8);
    const payloadHash = body ? sha256(body) : sha256("");
    const uri = `/${R2_BUCKET}/${encodeKey(key)}`;
    const headers = Object.assign({ host: HOST, "x-amz-content-sha256": payloadHash, "x-amz-date": amzDate }, extraHeaders || {});
    const names = Object.keys(headers).map((h) => h.toLowerCase()).sort();
    const lower = {};
    Object.keys(headers).forEach((h) => { lower[h.toLowerCase()] = String(headers[h]).trim(); });
    const canonical = [method, uri, "", names.map((n) => `${n}:${lower[n]}\n`).join(""), names.join(";"), payloadHash].join("\n");
    const scope = `${date}/${REGION}/s3/aws4_request`;
    const toSign = ["AWS4-HMAC-SHA256", amzDate, scope, sha256(canonical)].join("\n");
    const kSigning = hmac(hmac(hmac(hmac(`AWS4${R2_SECRET_ACCESS_KEY}`, date), REGION), "s3"), "aws4_request");
    const signature = crypto.createHmac("sha256", kSigning).update(toSign).digest("hex");
    lower.authorization = `AWS4-HMAC-SHA256 Credential=${R2_ACCESS_KEY_ID}/${scope}, SignedHeaders=${names.join(";")}, Signature=${signature}`;

    return new Promise((resolve, reject) => {
        const req = https.request({ host: HOST, method, path: uri, headers: lower }, (res) => {
            const chunks = [];
            res.on("data", (c) => chunks.push(c));
            res.on("end", () => resolve({ status: res.statusCode, headers: res.headers, body: Buffer.concat(chunks).toString("utf8") }));
        });
        req.on("error", reject);
        if (body) req.write(body);
        req.end();
    });
}

function listFiles() {
    if (!fs.existsSync(AUDIO_DIR)) return [];
    const sets = fs.readdirSync(AUDIO_DIR).filter((d) => fs.statSync(path.join(AUDIO_DIR, d)).isDirectory());
    return sets
        .filter((s) => !only.length || only.includes(s))
        .flatMap((s) => fs.readdirSync(path.join(AUDIO_DIR, s))
            .filter((f) => f.endsWith(".mp3"))
            .map((f) => ({ rel: `${s}/${f}`, abs: path.join(AUDIO_DIR, s, f) })));
}

async function main() {
    const files = listFiles();
    if (!files.length) {
        console.log("No MP3s to upload — run npm run generate:mock-audio first.");
        return;
    }
    let sent = 0, skipped = 0, failed = 0;
    for (const f of files) {
        const key = `${PREFIX}/${f.rel}`;
        const body = fs.readFileSync(f.abs);
        if (!force) {
            const head = await signedRequest("HEAD", key);
            if (head.status === 200 && Number(head.headers["content-length"]) === body.length) { skipped++; continue; }
        }
        const res = await signedRequest("PUT", key, body, {
            "content-type": "audio/mpeg",
            "cache-control": "public, max-age=31536000, immutable",
            "content-length": body.length
        });
        if (res.status === 200) { sent++; process.stdout.write(`uploaded ${key}\n`); }
        else { failed++; console.error(`FAILED ${key}: HTTP ${res.status} ${res.body.slice(0, 200)}`); }
    }
    console.log(`\n${sent} uploaded, ${skipped} already there, ${failed} failed (of ${files.length}).`);
    if (failed) process.exit(1);
}

main().catch((err) => { console.error(err); process.exit(1); });
