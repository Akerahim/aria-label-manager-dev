const express = require("express");
const { z } = require("zod");
const { asyncHandler } = require("../lib/http");
const { requireAuth } = require("../middleware/auth");
const { verifyCsrf } = require("../middleware/csrf");
const { findUserById, getDashboard } = require("../services/repository");
const { generateCopilotReply, normalizeLocale } = require("../services/copilot");

function buildCopilotRouter(db, config) {
  const router = express.Router();

  const copilotSchema = z.object({
    locale: z.enum(["fr", "en"]).optional(),
    section: z.enum(["dashboard", "works", "recordings", "tasks", "contracts", "marketing", "marketing-editor", "social-media", "visuals", "grants", "claims", "finance", "reports", "contacts", "mailing", "invoices", "company", "memory"]).optional(),
    contextEntity: z
      .object({
        type: z.string().min(1).max(64),
        id: z.string().min(1).max(120)
      })
      .nullable()
      .optional(),
    history: z.array(z.object({
      role: z.enum(["user", "assistant"]),
      content: z.string().min(1).max(2000)
    })).max(10).optional(),
    message: z.string().min(1).max(2000)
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
    "/messages",
    asyncHandler(async (req, res) => {
      const payload = copilotSchema.parse(req.body);
      const locale = normalizeLocale(payload.locale || req.currentUser.preferred_locale || "fr");
      const dashboard = await getDashboard(db, config.appMode);
      const result = await generateCopilotReply({
        db,
        actorUser: req.currentUser,
        dashboard,
        locale,
        section: payload.section || "dashboard",
        contextEntity: payload.contextEntity || null,
        history: payload.history || [],
        message: payload.message
      });

      res.json({
        ok: true,
        locale,
        reply: result.reply,
        taskCreatedId: result.taskCreatedId || null
      });
    })
  );

  return router;
}

module.exports = {
  buildCopilotRouter
};
