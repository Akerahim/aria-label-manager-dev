const express = require("express");
const { z } = require("zod");
const { asyncHandler, HttpError } = require("../lib/http");
const { authenticateUser, bootstrapAdminUser, countUsers, findUserById, findUserByEmail, recordAudit } = require("../services/repository");
const { ensureCsrfToken } = require("../middleware/csrf");

function buildAuthRouter(db, config) {
  const router = express.Router();

  const loginSchema = z.object({
    email: z.string().email(),
    password: z.string().min(8, "Password must contain at least 8 characters.")
  });

  const bootstrapSchema = z.object({
    email: z.string().email(),
    password: z.string().min(8, "Password must contain at least 8 characters."),
    fullName: z.string().min(2, "Full name must contain at least 2 characters.").max(120)
  });

  router.get(
    "/me",
    ensureCsrfToken,
    asyncHandler(async (req, res) => {
      const user = req.session.userId ? await findUserById(db, req.session.userId) : null;
      res.json({
        authenticated: Boolean(user),
        mode: config.appMode,
        csrfToken: req.session.csrfToken,
        demoCredentials:
          config.appMode === "demo"
            ? [
                { role: "admin", email: "admin@aria.local", password: "demo-admin" },
                { role: "manager", email: "manager@aria.local", password: "demo-manager" },
                { role: "assistant", email: "assistant@aria.local", password: "demo-assistant" }
              ]
            : [],
        user,
        supportedLocales: ["fr", "en"],
        supportedThemes: ["light", "dark"],
        supportedClaudeChromeModels: ["sonnet-4.6", "opus-4.6", "haiku-4.5"],
        supportedClaudeChromePermissionModes: ["ask_before_acting", "manual_only"]
      });
    })
  );

  router.get(
    "/bootstrap-status",
    asyncHandler(async (_req, res) => {
      const usersCount = await countUsers(db);
      res.json({
        requiresBootstrap: usersCount === 0
      });
    })
  );

  router.post(
    "/bootstrap",
    asyncHandler(async (req, res) => {
      const payload = bootstrapSchema.parse(req.body);
      const user = await bootstrapAdminUser(db, payload);

      await new Promise((resolve, reject) => {
        req.session.regenerate((error) => {
          if (error) { reject(error); return; }
          req.session.userId = user.id;
          req.session.csrfToken = null;
          ensureCsrfToken(req, res, () => {});
          resolve();
        });
      });

      res.status(201).json({
        ok: true,
        user,
        csrfToken: req.session.csrfToken
      });
    })
  );

  router.post(
    "/bypass",
    asyncHandler(async (req, res) => {
      if (config.appMode !== "demo") {
        throw new HttpError(403, "Bypass login only available in demo mode.");
      }

      const user = await findUserByEmail(db, "admin@aria.local");
      if (!user) {
        throw new HttpError(503, "Demo users not yet seeded. Please wait a moment and retry.");
      }

      // Vérification supplémentaire que le user est bien un admin actif
      if (!user || user.role !== "admin") {
        throw new HttpError(503, "Demo admin user not available.");
      }

      await new Promise((resolve, reject) => {
        req.session.regenerate((error) => {
          if (error) { reject(error); return; }
          req.session.userId = user.id;
          req.session.csrfToken = null;
          ensureCsrfToken(req, res, () => {});
          resolve();
        });
      });

      await db.query("UPDATE users SET last_login_at = NOW(), updated_at = NOW() WHERE id = $1", [user.id]);
      await recordAudit(db, user.id, "bypass_login", "user", user.id, { mode: "demo", ip: req.ip || "unknown" });

      res.json({
        ok: true,
        user: await findUserById(db, user.id),
        csrfToken: req.session.csrfToken
      });
    })
  );

  router.post(
    "/login",
    asyncHandler(async (req, res) => {
      const payload = loginSchema.parse(req.body);
      const user = await authenticateUser(db, payload.email, payload.password);

      await new Promise((resolve, reject) => {
        req.session.regenerate((error) => {
          if (error) {
            reject(error);
            return;
          }

          req.session.userId = user.id;
          req.session.csrfToken = null;
          ensureCsrfToken(req, res, () => {});
          resolve();
        });
      });

      res.json({
        ok: true,
        user,
        csrfToken: req.session.csrfToken
      });
    })
  );

  router.post(
    "/logout",
    asyncHandler(async (req, res) => {
      if (req.session.userId) {
        await recordAudit(db, req.session.userId, "logout", "user", req.session.userId, {});
      }

      await new Promise((resolve, reject) => {
        req.session.destroy((error) => {
          if (error) {
            reject(error);
            return;
          }

          resolve();
        });
      });

      res.json({ ok: true });
    })
  );

  return router;
}

module.exports = {
  buildAuthRouter
};
