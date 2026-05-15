// backend/middleware/roleGuard.js

const roleGuard = (...roles) => {
  return (req, res, next) => {
    // Important: protect middleware should run BEFORE roleGuard
    if (!req.user) {
      return res.status(401).json({
        success: false,
        message: 'Not authenticated. Please login.'
      });
    }

    // Check if user's role is allowed
    if (!roles.includes(req.user.role)) {
      return res.status(403).json({
        success: false,
        message: `Access denied. Required role: ${roles.join(' or ')}`,
        requiredRoles: roles,
        yourRole: req.user.role
      });
    }

    next();
  };
};

module.exports = { roleGuard };