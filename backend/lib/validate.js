/* ==========================================
   SHARED INPUT RULES
   One definition used by register, profile,
   password change and password reset, so the
   server and every form agree.
========================================== */

const LEVELS = ["N5", "N4", "N3", "N2", "N1"];

// Emails are compared case-insensitively everywhere: "Ali@X.com" and
// "ali@x.com" are the same account.
function normalizeEmail(email) {
    return String(email == null ? "" : email).trim().toLowerCase();
}

// Same rule the register page shows: 8+ characters with an uppercase
// letter, a lowercase letter, a number and a symbol (any character that
// isn't a letter or digit — # - _ . @ ! etc. all count).
function passwordProblem(password) {
    const p = String(password == null ? "" : password);
    if (p.length < 8) return "Password must be at least 8 characters.";
    if (p.length > 200) return "Password is too long.";
    if (!/[a-z]/.test(p) || !/[A-Z]/.test(p) || !/\d/.test(p) || !/[^A-Za-z0-9]/.test(p)) {
        return "Password must contain an uppercase letter, a lowercase letter, a number and a symbol (for example # - _ @ !).";
    }
    return null;
}

// Display name: trimmed, inner whitespace collapsed, 1–80 characters.
// Returns null when unusable.
function cleanName(name) {
    const s = String(name == null ? "" : name).trim().replace(/\s+/g, " ");
    if (!s || s.length > 80) return null;
    return s;
}

// "" / null clear the level; anything else must be N1–N5.
function cleanLevel(level) {
    if (level === "" || level == null) return { ok: true, value: null };
    const v = String(level).trim().toUpperCase();
    return LEVELS.includes(v) ? { ok: true, value: v } : { ok: false };
}

module.exports = { LEVELS, normalizeEmail, passwordProblem, cleanName, cleanLevel };
