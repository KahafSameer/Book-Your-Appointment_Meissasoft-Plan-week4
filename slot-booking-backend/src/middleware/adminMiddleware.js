/**
 * Admin-only middleware. Use after authenticate.
 * Returns 403 if user is not admin.
 */
const requireAdmin = (req, res, next) => {
  if (req.user.role !== "admin") {
    return res.status(403).json({ message: "Admin access required" });
  }
  next();
};

module.exports = { requireAdmin };
