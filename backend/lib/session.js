/* ==========================================
   SIGN-IN SESSION
   Used by password login and Google/GitHub
   sign-in. A fresh session id is issued on every
   login (so an id planted before login can't be
   reused afterwards), then the user is stored.
========================================== */

function startSession(req, user, done) {
    req.session.regenerate((err) => {
        if (err) return done(err);
        req.session.user = { id: user.id, role: user.role, ver: user.session_version || 0 };
        req.session.save(done);
    });
}

module.exports = { startSession };
