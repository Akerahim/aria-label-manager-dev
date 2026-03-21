const { HttpError } = require("../lib/http");

function requireAuth(req, _res, next) {
  if (!req.session || !req.session.userId) {
    return next(new HttpError(401, "Authentication required."));
  }

  return next();
}

function requireRole(roles) {
  return (req, _res, next) => {
    if (!req.currentUser) {
      return next(new HttpError(401, "Authentication required."));
    }

    if (!roles.includes(req.currentUser.role)) {
      return next(new HttpError(403, "Insufficient role."));
    }

    return next();
  };
}

module.exports = {
  requireAuth,
  requireRole
};
