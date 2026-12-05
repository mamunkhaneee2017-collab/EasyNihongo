const db = require("../db");

/* ==========================================
   SESSION CHECK
   A session is only trusted while the account
   still exists, is active (not suspended), and
   the session was started after the last
   password change/reset or suspension
   (users.session_version). Otherwise the
   session is ended and the request gets 401.
========================================== */

function currentUser(req) {
    const s = req.session && req.session.user;
    if (!s) return null;
    const user = db.prepare("SELECT id, role, is_active, session_version FROM users WHERE id = ?").get(s.id);
    if (!user || !user.is_active || (s.ver || 0) !== (user.session_version || 0)) {
        req.session.destroy(() => {});
        return null;
    }
    // Role changes take effect immediately too.
    s.role = user.role;
    return user;
}

function requireAuth(req, res, next) {
    if (!currentUser(req)) return res.status(401).json({ error: "Not logged in." });
    next();
}

requireAuth.currentUser = currentUser;
module.exports = requireAuth;
