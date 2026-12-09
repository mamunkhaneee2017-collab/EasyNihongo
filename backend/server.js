const path = require("path");
require("dotenv").config({ path: path.join(__dirname, "..", ".env") });

const express = require("express");
const session = require("express-session");
const multer = require("multer");
const FileStore = require("session-file-store")(session);
const { UPLOADS_DIR, SESSIONS_DIR } = require("./config/paths");

const { seedAdmin, seedDefaultAd } = require("./db/seed");
seedAdmin();
seedDefaultAd();

const logVisit = require("./middleware/logVisit");
const authRoutes = require("./routes/auth");
const oauthRoutes = require("./routes/oauth");
const usersRoutes = require("./routes/users");
const dashboardRoutes = require("./routes/dashboard");
const progressRoutes = require("./routes/progress");
const quizRoutes = require("./routes/quiz");
const contactRoutes = require("./routes/contact");
const statsRoutes = require("./routes/stats");
const materialsRoutes = require("./routes/materials");
const certificatesRoutes = require("./routes/certificates");
const settingsRoutes = require("./routes/settings");
const adminMaterialsRoutes = require("./routes/admin/materials");
const adminMessagesRoutes = require("./routes/admin/messages");
const adminStudentsRoutes = require("./routes/admin/students");
const adminVisitorsRoutes = require("./routes/admin/visitors");
const adminSettingsRoutes = require("./routes/admin/settings");
const adminOverviewRoutes = require("./routes/admin/overview");
const advertisementsRoutes = require("./routes/advertisements");
const adminAdvertisementsRoutes = require("./routes/admin/advertisements");
const heroPhotosRoutes = require("./routes/heroPhotos");
const adminHeroPhotosRoutes = require("./routes/admin/heroPhotos");
const chatbotRoutes = require("./routes/chatbot");
const ttsRoutes = require("./routes/tts");
const relatedRoutes = require("./routes/related");

const app = express();

// Moved site: set REDIRECT_TO=https://new-address on the OLD Render service
// and every visit (old links, bookmarks) is sent to the same page on the
// new address. The health check still answers so Render keeps it running.
const REDIRECT_TO = (process.env.REDIRECT_TO || "").replace(/\/+$/, "");
if (REDIRECT_TO) {
    app.use((req, res, next) => {
        if (req.path === "/api/health") return next();
        res.redirect(301, REDIRECT_TO + req.originalUrl);
    });
}
const PORT = process.env.PORT || 3000;
const ROOT_DIR = path.join(__dirname, "..");

app.set("trust proxy", 1);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(
    session({
        store: new FileStore({ path: SESSIONS_DIR, logFn: () => {} }),
        secret: process.env.SESSION_SECRET || "easyjapanese-dev-secret-change-me",
        resave: false,
        saveUninitialized: false,
        cookie: {
            httpOnly: true,
            sameSite: "lax",
            maxAge: 7 * 24 * 60 * 60 * 1000
        }
    })
);

// Uptime checks (Render health check, keep-alive pinger) use this, so
// they never count as page visits.
app.get("/api/health", (req, res) => {
    res.set("Cache-Control", "no-store");
    res.json({ ok: true });
});

app.use(logVisit);

// Uploaded files are served exactly as the type their extension says and
// never "sniffed" into something else (e.g. HTML) by the browser. Upload
// routes now name files by their checked MIME type, not the uploader's
// filename, so an .html file can't be stored here in the first place.
app.use("/uploads", express.static(UPLOADS_DIR, {
    setHeaders: (res, filePath) => {
        res.set("X-Content-Type-Options", "nosniff");
        if (!/\.(png|jpe?g|webp|gif|mp4|webm|mov|avi|mp3|wav|pdf)$/i.test(filePath)) {
            res.set("Content-Disposition", "attachment");
        }
    }
}));

app.use("/api/auth", authRoutes);
app.use("/api/auth", oauthRoutes);
app.use("/api/users", usersRoutes);
app.use("/api/dashboard", dashboardRoutes);
app.use("/api/progress", progressRoutes);
app.use("/api/quiz", quizRoutes);
app.use("/api/contact", contactRoutes);
app.use("/api/materials", materialsRoutes);
app.use("/api/certificates", certificatesRoutes);
app.use("/api/settings", settingsRoutes);
app.use("/api/stats", statsRoutes);
// Admin data changes the moment an admin acts on it (upload, publish,
// delete) — never let a browser, proxy or the service worker hand back an
// older copy of these lists.
app.use("/api/admin", (req, res, next) => {
    res.set("Cache-Control", "no-store");
    next();
});
app.use("/api/admin/materials", adminMaterialsRoutes);
app.use("/api/admin/messages", adminMessagesRoutes);
app.use("/api/admin/students", adminStudentsRoutes);
app.use("/api/admin/visitors", adminVisitorsRoutes);
app.use("/api/admin/settings", adminSettingsRoutes);
app.use("/api/admin/overview", adminOverviewRoutes);
app.use("/api/advertisements", advertisementsRoutes);
app.use("/api/admin/advertisements", adminAdvertisementsRoutes);
app.use("/api/hero-photos", heroPhotosRoutes);
app.use("/api/admin/hero-photos", adminHeroPhotosRoutes);
app.use("/api/chatbot", chatbotRoutes);
app.use("/api/tts", ttsRoutes);
app.use("/api/related", relatedRoutes);

// Only the folders and files the website itself needs are public. Serving
// the whole project root used to expose backend source, package.json,
// render.yaml, scripts and tests to anyone who guessed the URL.
const PUBLIC_DIRS = ["admin", "assets", "components", "css", "data", "js", "locales", "pages", "licenses"];
const PUBLIC_FILES = ["index.html", "404.html", "manifest.json", "sw.js"];
PUBLIC_DIRS.forEach((dir) => app.use(`/${dir}`, express.static(path.join(ROOT_DIR, dir))));
PUBLIC_FILES.forEach((file) => app.get(`/${file}`, (req, res) => res.sendFile(path.join(ROOT_DIR, file))));
app.get("/", (req, res) => res.sendFile(path.join(ROOT_DIR, "index.html")));

// Unknown API addresses answer JSON (the page 404 is for browsers).
app.use("/api", (req, res) => res.status(404).json({ error: "Not found." }));

app.use((req, res) => {
    res.status(404).sendFile(path.join(ROOT_DIR, "404.html"));
});

// Any error thrown/passed by a route (including multer upload errors) lands
// here — always answer JSON so fetch()'s res.json() on the client never
// chokes trying to parse Express's default HTML error page.
app.use((err, req, res, next) => {
    // A response already started (e.g. a file stream failed half-way) —
    // hand over to Express so it closes the connection instead of trying
    // to send a second response.
    if (res.headersSent) return next(err);
    if (err instanceof multer.MulterError) {
        const message =
            err.code === "LIMIT_FILE_SIZE"
                ? "File is too large."
                : err.code === "LIMIT_FILE_COUNT" || err.code === "LIMIT_UNEXPECTED_FILE"
                ? "Too many files at once."
                : err.message;
        return res.status(400).json({ error: message });
    }
    if (err) {
        // Upload filters and body parsing reject bad input with a readable
        // message (client error). Anything else is a bug on our side: log
        // it, answer 500, and don't leak internals like SQL errors.
        const clientError = err.expose || err.status === 400 || err.type === "entity.parse.failed" || err.clientError;
        if (!clientError) console.error(err);
        return res
            .status(clientError ? err.status || 400 : 500)
            .json({ error: clientError ? err.message : "Something went wrong on our side. Please try again." });
    }
    next();
});

app.listen(PORT, () => {
    console.log(`EasyJapanese server running at http://localhost:${PORT}`);
});

// Render's free plan stops the server after ~15 min without visitors, and
// with no disk every stop wipes the database (contact messages, students).
// The server therefore calls its own public address every 10 minutes.
// Render sets RENDER_EXTERNAL_URL itself; KEEP_AWAKE=false turns this off.
// (Not on a redirect-only old service: that one may sleep.)
const SELF_URL = process.env.RENDER_EXTERNAL_URL;
if (SELF_URL && !REDIRECT_TO && process.env.KEEP_AWAKE !== "false") {
    setInterval(() => {
        fetch(`${SELF_URL}/api/health`, { signal: AbortSignal.timeout(30000) }).catch(() => {});
    }, 10 * 60 * 1000).unref();
}
