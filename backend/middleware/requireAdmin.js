const { currentUser } = require("./requireAuth");

module.exports = function requireAdmin(req, res, next) {
    const user = currentUser(req);
    if (!user) return res.status(401).json({ error: "Not logged in." });
    if (user.role !== "admin") return res.status(403).json({ error: "Admin access required." });
    next();
};
