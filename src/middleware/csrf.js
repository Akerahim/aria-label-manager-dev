const crypto = require("crypto");
const { HttpError } = require("../lib/http");

function ensureCsrfToken(req, _res, next) {
  if (!req.session.csrfToken) {
    req.session.csrfToken = crypto.randomBytes(24).toString("hex");
  }

  next();
}

function verifyCsrf(req, _res, next) {
  if (["GET", "HEAD", "OPTIONS"].includes(req.method)) {
    return next();
  }

  const headerToken = req.get("x-csrf-token");
  if (!req.session || !req.session.csrfToken || headerToken !== req.session.csrfToken) {
    return next(new HttpError(403, "Invalid CSRF token."));
  }

  return next();
}

module.exports = {
  ensureCsrfToken,
  verifyCsrf
};
