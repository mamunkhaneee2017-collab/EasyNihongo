const bcrypt = require("bcryptjs");
const db = require("./index");

function seedAdmin() {
    const existing = db.prepare("SELECT id FROM users WHERE role = 'admin' LIMIT 1").get();
    if (existing) return;

    const email = process.env.ADMIN_SEED_EMAIL || "admin@easyjapanese.com";
    const password = process.env.ADMIN_SEED_PASSWORD || "admin123";
    if (!process.env.ADMIN_SEED_PASSWORD && process.env.NODE_ENV === "production") {
        console.warn("WARNING: ADMIN_SEED_PASSWORD is not set — the admin account uses the default password. Set it on the host now.");
    }
    const passwordHash = bcrypt.hashSync(password, 10);

    db.prepare(
        `INSERT INTO users (full_name, email, password_hash, role, is_active)
         VALUES (?, ?, ?, 'admin', 1)`
    ).run("Md Mamun Khan", email, passwordHash);

    console.log(`Seeded admin account: ${email}`);
}

// The built-in scrolling announcement, shown until an admin adds their own.
const DEFAULT_TICKER =
    "🎌 All five JLPT levels (N5–N1) are free &nbsp;&nbsp;•&nbsp;&nbsp; ✍️ Stroke-order animation for every kana and kanji &nbsp;&nbsp;•&nbsp;&nbsp; 📝 JLPT mock tests for every level &nbsp;&nbsp;•&nbsp;&nbsp; 🤖 Ask the AI tutor anything about Japanese";

// Earlier default texts that are now out of date; a row still holding one
// of them (never edited by an admin) is refreshed to DEFAULT_TICKER.
const OLD_DEFAULT_TICKERS = [
    "🎉 New: JLPT N4 course is now live — start learning today! &nbsp;&nbsp;•&nbsp;&nbsp; 📚 500+ free practice questions across N5–N1 &nbsp;&nbsp;•&nbsp;&nbsp; 🔥 Track your streak and XP on your dashboard"
];

function seedDefaultAd() {
    const existing = db.prepare("SELECT id FROM advertisements LIMIT 1").get();
    if (existing) {
        const update = db.prepare("UPDATE advertisements SET content = ? WHERE type = 'text' AND content = ?");
        OLD_DEFAULT_TICKERS.forEach((old) => update.run(DEFAULT_TICKER, old));
        return;
    }

    db.prepare(
        `INSERT INTO advertisements (type, title, content, priority, is_active)
         VALUES ('text', ?, ?, 0, 1)`
    ).run("Default scrolling announcement", DEFAULT_TICKER);
}

module.exports = { seedAdmin, seedDefaultAd };
