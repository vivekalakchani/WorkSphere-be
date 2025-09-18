const jwt = require("jsonwebtoken");

const JWT_SECRET = process.env.JWT_SECRET || "your_jwt_secret";

/**
 * Middleware to check both roles and permissions.
 * @param {Array} allowedRoles - Roles allowed (optional)
 * @param {Array} requiredPermissions - Permissions required (optional)
 */
const authorize = ({ allowedRoles = [], requiredPermissions = [] } = {}) => {
  return (req, res, next) => {
    try {
      const token =
        req.cookies.token || req.headers.authorization?.split(" ")[1];
      if (!token) {
        return res.status(401).json({ error: "Unauthorized" });
      }

      const decoded = jwt.verify(token, JWT_SECRET);
      req.user = decoded;

      // Check role
      if (allowedRoles.length && !allowedRoles.includes(decoded.role)) {
        return res.status(403).json({ error: "Forbidden - role denied" });
      }

      // Check permissions
      const userPermissions = decoded.permissions || [];
      const hasAllPermissions = requiredPermissions.every((perm) =>
        userPermissions.includes(perm)
      );

      if (requiredPermissions.length && !hasAllPermissions) {
        return res
          .status(403)
          .json({ error: "Forbidden - missing required permissions" });
      }

      next();
    } catch (err) {
      console.error("Authorization error:", err);
      return res.status(401).json({ error: "Invalid or expired token" });
    }
  };
};

module.exports = authorize;
