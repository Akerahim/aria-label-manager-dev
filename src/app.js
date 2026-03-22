const express = require("express");
const session = require("express-session");
const helmet = require("helmet");
const rateLimit = require("express-rate-limit");
const connectPgSimple = require("connect-pg-simple");
const path = require("path");
const { HttpError } = require("./lib/http");
const { buildAuthRouter } = require("./routes/auth");
const { buildApiRouter } = require("./routes/api");
const { buildPreferencesRouter } = require("./routes/preferences");
const { buildCopilotRouter } = require("./routes/copilot");
const { buildCompanyRouter } = require("./routes/company");
const { buildMemoryRouter } = require("./routes/memory");
const { buildContactsRouter } = require("./routes/contacts");
const { buildMailingRouter } = require("./routes/mailing");
const { buildInvoicesRouter } = require("./routes/invoices");
const { buildReportsRouter } = require("./routes/reports");
const { buildDeclarationsRouter } = require("./routes/declarations");

function createApp(db, config) {
  const app = express();
  const PgStore = connectPgSimple(session);

  app.set("trust proxy", 1);
  app.use(
    helmet({
      contentSecurityPolicy: {
        directives: {
          defaultSrc: ["'self'"],
          styleSrc: ["'self'", "'unsafe-inline'", "https://fonts.googleapis.com"],
          fontSrc: ["'self'", "https://fonts.gstatic.com"],
          imgSrc: ["'self'", "data:", "https:"],
          scriptSrc: ["'self'"],
          connectSrc: ["'self'", "https://api.song.link"],
          frameAncestors: ["'none'"],
          baseUri: ["'self'"],
          formAction: ["'self'"],
          upgradeInsecureRequests: null
        }
      },
      hsts: { maxAge: 31536000, includeSubDomains: true },
      referrerPolicy: { policy: "strict-origin-when-cross-origin" },
      crossOriginEmbedderPolicy: false,
      crossOriginOpenerPolicy: { policy: "same-origin" }
    })
  );

  app.use(express.json({ limit: "1mb" }));
  app.use(express.urlencoded({ extended: false }));

  app.use(
    rateLimit({
      windowMs: 15 * 60 * 1000,
      limit: 200,
      standardHeaders: true,
      legacyHeaders: false
    })
  );

  app.use(
    session({
      secret: config.sessionSecret,
      resave: false,
      saveUninitialized: false,
      cookie: {
        httpOnly: true,
        sameSite: "lax",
        secure: config.cookieSecure,
        maxAge: 1000 * 60 * 60 * 12
      },
      store:
        config.appMode === "connected"
          ? new PgStore({
              pool: db.pool,
              tableName: "user_sessions",
              createTableIfMissing: true
            })
          : undefined
    })
  );

  app.use("/api/auth/login", rateLimit({ windowMs: 15 * 60 * 1000, limit: 10, standardHeaders: true, legacyHeaders: false }));
  app.use("/api/auth/bypass", rateLimit({ windowMs: 15 * 60 * 1000, limit: 20, standardHeaders: true, legacyHeaders: false }));

  app.use("/api/auth", buildAuthRouter(db, config));
  app.use("/api/preferences", buildPreferencesRouter(db));
  app.use("/api/copilot", buildCopilotRouter(db, config));
  app.use("/api/company", buildCompanyRouter(db));
  app.use("/api/memory", buildMemoryRouter(db));
  app.use("/api/contacts", buildContactsRouter(db));
  app.use("/api/mailing", buildMailingRouter(db));
  app.use("/api/invoices", buildInvoicesRouter(db));
  app.use("/api/reports", buildReportsRouter(db));
  app.use("/api/declarations", buildDeclarationsRouter(db));
  app.use("/api", buildApiRouter(db, config));
  app.use(express.static(path.join(config.projectRoot, "public")));

  app.get("*", (req, res, next) => {
    if (req.path.startsWith("/api/")) {
      next(new HttpError(404, `Route not found: ${req.method} ${req.originalUrl}`));
      return;
    }

    res.sendFile(path.join(config.projectRoot, "public", "index.html"));
  });

  app.use((error, _req, res, _next) => {
    if (error?.name === "ZodError") {
      return res.status(400).json({
        error: "Validation failed.",
        details: error.issues
      });
    }

    const status = error.status || 500;
    const message = status >= 500 ? "Internal server error." : error.message;

    return res.status(status).json({
      error: message,
      details: error.details || null
    });
  });

  return app;
}

module.exports = {
  createApp
};
