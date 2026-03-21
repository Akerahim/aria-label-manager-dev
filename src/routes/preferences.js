const express = require("express");
const { z } = require("zod");
const { asyncHandler } = require("../lib/http");
const { requireAuth } = require("../middleware/auth");
const { verifyCsrf } = require("../middleware/csrf");
const { findUserById, updateUserPreferences } = require("../services/repository");

function buildPreferencesRouter(db) {
  const router = express.Router();

  const preferencesSchema = z.object({
    locale: z.enum(["fr", "en"]).optional(),
    theme: z.enum(["light", "dark"]).optional(),
    claudeChromeEnabled: z.boolean().optional(),
    claudeChromeAcknowledged: z.boolean().optional(),
    claudeChromeSiteApproved: z.boolean().optional(),
    claudeChromeModel: z.enum(["sonnet-4.6", "opus-4.6", "haiku-4.5"]).optional(),
    claudeChromePermissionMode: z.enum(["ask_before_acting", "manual_only"]).optional()
  }).refine((value) => Object.keys(value).length > 0, {
    message: "At least one preference must be provided."
  });

  router.use(
    asyncHandler(async (req, _res, next) => {
      req.currentUser = req.session.userId ? await findUserById(db, req.session.userId) : null;
      next();
    })
  );

  router.use(requireAuth);
  router.use(verifyCsrf);

  router.post(
    "/",
    asyncHandler(async (req, res) => {
      const payload = preferencesSchema.parse(req.body);
      const user = await updateUserPreferences(db, req.currentUser.id, payload);
      res.json({ ok: true, user });
    })
  );

  return router;
}

module.exports = {
  buildPreferencesRouter
};
