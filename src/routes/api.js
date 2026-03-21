const express = require("express");
const { z } = require("zod");
const { asyncHandler } = require("../lib/http");
const { requireAuth, requireRole } = require("../middleware/auth");
const { verifyCsrf } = require("../middleware/csrf");
const {
  createCampaign,
  createClaim,
  createContract,
  createGrant,
  createRecording,
  createRoyaltyEntry,
  createTask,
  createWork,
  findUserById,
  getDashboard,
  updateLabelSettings
} = require("../services/repository");

function buildApiRouter(db, config) {
  const router = express.Router();

  router.use(
    asyncHandler(async (req, _res, next) => {
      req.currentUser = req.session.userId ? await findUserById(db, req.session.userId) : null;
      next();
    })
  );

  router.get(
    "/health",
    asyncHandler(async (_req, res) => {
      res.json({
        ok: true,
        service: "aria-label-manager",
        mode: config.appMode,
        timestamp: new Date().toISOString()
      });
    })
  );

  router.use(requireAuth);

  router.get(
    "/dashboard",
    asyncHandler(async (_req, res) => {
      const dashboard = await getDashboard(db, config.appMode);
      res.json(dashboard);
    })
  );

  router.use(verifyCsrf);

  const workSchema = z.object({
    locale: z.enum(["fr", "en"]).optional(),
    title: z.string().min(2).max(160),
    artistName: z.string().min(2).max(120),
    workType: z.enum(["musical", "audiovisual"]),
    status: z.enum(["draft", "review", "submitted", "accepted", "rejected"]),
    society: z.enum(["SACEM", "SACD", "SCPP", "SPPF"]),
    societyReference: z.string().max(120).optional().or(z.literal("")),
    iswc: z.string().max(64).optional().or(z.literal("")),
    releaseDate: z.string().optional().or(z.literal("")),
    notes: z.string().max(1000).optional().or(z.literal("")),
    publishingShare: z.coerce.number().min(0).max(100),
    attachmentUrl: z.string().url().optional().or(z.literal("")),
    attachmentName: z.string().max(120).optional().or(z.literal(""))
  });

  const recordingSchema = z.object({
    locale: z.enum(["fr", "en"]).optional(),
    workId: z.string().optional().or(z.literal("")),
    title: z.string().min(2).max(160),
    versionName: z.string().max(120).optional().or(z.literal("")),
    isrc: z.string().max(64).optional().or(z.literal("")),
    recordingType: z.enum(["master", "live", "remix", "acoustic"]),
    releaseDate: z.string().optional().or(z.literal("")),
    labelName: z.string().max(120).optional().or(z.literal("")),
    distributor: z.string().max(120).optional().or(z.literal("")),
    notes: z.string().max(1000).optional().or(z.literal(""))
  });

  const taskSchema = z.object({
    locale: z.enum(["fr", "en"]).optional(),
    title: z.string().min(2).max(180),
    category: z.enum(["catalogue", "contract", "marketing", "grant", "claim", "finance", "ops"]),
    priority: z.enum(["low", "medium", "high", "urgent"]),
    status: z.enum(["open", "in_progress", "done", "blocked"]),
    dueDate: z.string().optional().or(z.literal("")),
    relatedType: z.string().max(64).optional().or(z.literal("")),
    relatedId: z.string().max(120).optional().or(z.literal("")),
    recommendation: z.string().max(1000).optional().or(z.literal("")),
    source: z.enum(["manual", "agent"]).default("manual")
  });

  const contractSchema = z.object({
    locale: z.enum(["fr", "en"]).optional(),
    title: z.string().min(2).max(160),
    artistName: z.string().min(2).max(120),
    contractType: z.enum(["Contrat d'édition", "Cession de droits", "Licence sync", "Licence master"]),
    templateName: z.string().max(120).optional().or(z.literal("")),
    templateVersion: z.coerce.number().min(1).max(99).optional(),
    status: z.enum(["draft", "review", "sent", "pending_signature", "signed", "expired", "rejected"]),
    rightsSummary: z.string().min(2).max(500),
    variables: z.string().max(1000).optional().or(z.literal("")),
    deadlineDate: z.string().optional().or(z.literal(""))
  });

  const campaignSchema = z.object({
    locale: z.enum(["fr", "en"]).optional(),
    releaseTitle: z.string().min(2).max(160),
    launchDate: z.string(),
    objective: z.string().min(2).max(240),
    channels: z.string().min(2).max(240),
    budget: z.coerce.number().min(0),
    status: z.enum(["draft", "scheduled", "active", "completed"]),
    dspDeliveryStatus: z.enum(["pending", "delivered", "validated"])
  });

  const grantSchema = z.object({
    locale: z.enum(["fr", "en"]).optional(),
    name: z.string().min(2).max(180),
    organization: z.string().min(2).max(120),
    amount: z.coerce.number().min(0),
    deadline: z.string(),
    status: z.enum(["identified", "drafting", "submitted", "won", "lost"]),
    eligibility: z.string().min(2).max(500),
    requestedAmount: z.coerce.number().min(0),
    awardedAmount: z.coerce.number().min(0),
    score: z.coerce.number().min(0).max(100),
    checklist: z.string().max(1000).optional().or(z.literal(""))
  });

  const claimSchema = z.object({
    locale: z.enum(["fr", "en"]).optional(),
    recordingId: z.string().optional().or(z.literal("")),
    platform: z.enum(["YouTube", "TikTok", "Instagram", "Facebook", "Spotify"]),
    sourceUrl: z.string().url(),
    evidence: z.string().max(500).optional().or(z.literal("")),
    qualification: z.enum(["authorized", "unauthorized", "review"]),
    status: z.enum(["open", "investigating", "resolved"]),
    nextAction: z.string().min(2).max(400)
  });

  const financeSchema = z.object({
    locale: z.enum(["fr", "en"]).optional(),
    workId: z.string().optional().or(z.literal("")),
    recordingId: z.string().optional().or(z.literal("")),
    platform: z.string().min(2).max(120),
    territory: z.string().min(2).max(120),
    periodStart: z.string(),
    periodEnd: z.string(),
    expectedAmount: z.coerce.number().min(0),
    receivedAmount: z.coerce.number().min(0),
    currency: z.string().length(3),
    status: z.enum(["expected", "partial", "paid", "reconciled"])
  });

  const settingsSchema = z.object({
    manager: z.string().min(2).max(120).optional(),
    agentStatus: z.string().min(2).max(120).optional(),
    model: z.string().min(2).max(120).optional(),
    modeBanner: z.string().min(2).max(120).optional(),
    smtpHost: z.string().max(200).optional().or(z.literal("")),
    smtpPort: z.coerce.number().int().min(1).max(65535).optional(),
    smtpUser: z.string().max(200).optional().or(z.literal("")),
    smtpPass: z.string().max(200).optional().or(z.literal("")),
    smtpSecure: z.boolean().optional()
  });

  router.post(
    "/works",
    asyncHandler(async (req, res) => {
      const payload = workSchema.parse(req.body);
      const workId = await createWork(db, req.currentUser.id, payload);
      res.status(201).json({ ok: true, workId });
    })
  );

  router.post(
    "/recordings",
    asyncHandler(async (req, res) => {
      const payload = recordingSchema.parse(req.body);
      const recordingId = await createRecording(db, req.currentUser.id, payload);
      res.status(201).json({ ok: true, recordingId });
    })
  );

  router.post(
    "/tasks",
    asyncHandler(async (req, res) => {
      const payload = taskSchema.parse(req.body);
      const taskId = await createTask(db, req.currentUser.id, payload);
      res.status(201).json({ ok: true, taskId });
    })
  );

  router.post(
    "/contracts",
    asyncHandler(async (req, res) => {
      const payload = contractSchema.parse(req.body);
      const contractId = await createContract(db, req.currentUser.id, payload);
      res.status(201).json({ ok: true, contractId });
    })
  );

  router.post(
    "/campaigns",
    asyncHandler(async (req, res) => {
      const payload = campaignSchema.parse(req.body);
      const campaignId = await createCampaign(db, req.currentUser.id, payload);
      res.status(201).json({ ok: true, campaignId });
    })
  );

  router.post(
    "/grants",
    asyncHandler(async (req, res) => {
      const payload = grantSchema.parse(req.body);
      const grantId = await createGrant(db, req.currentUser.id, payload);
      res.status(201).json({ ok: true, grantId });
    })
  );

  router.post(
    "/claims",
    asyncHandler(async (req, res) => {
      const payload = claimSchema.parse(req.body);
      const claimId = await createClaim(db, req.currentUser.id, payload);
      res.status(201).json({ ok: true, claimId });
    })
  );

  router.post(
    "/finance",
    asyncHandler(async (req, res) => {
      const payload = financeSchema.parse(req.body);
      const entryId = await createRoyaltyEntry(db, req.currentUser.id, payload);
      res.status(201).json({ ok: true, entryId });
    })
  );

  router.post(
    "/settings",
    requireRole(["admin", "manager"]),
    asyncHandler(async (req, res) => {
      const payload = settingsSchema.parse(req.body);
      const settings = await updateLabelSettings(db, req.currentUser.id, payload, config.appMode);
      // Save SMTP settings as individual keys in app_settings
      const smtpKeys = [
        ["smtp_host", payload.smtpHost],
        ["smtp_port", payload.smtpPort !== undefined ? String(payload.smtpPort) : undefined],
        ["smtp_user", payload.smtpUser],
        ["smtp_pass", payload.smtpPass],
        ["smtp_secure", payload.smtpSecure !== undefined ? String(payload.smtpSecure) : undefined]
      ];
      for (const [key, val] of smtpKeys) {
        if (val !== undefined) {
          await db.query(
            `INSERT INTO app_settings (key, value, updated_at) VALUES ($1, $2, NOW())
             ON CONFLICT (key) DO UPDATE SET value = EXCLUDED.value, updated_at = NOW()`,
            [key, val || ""]
          );
        }
      }
      res.json({ ok: true, settings });
    })
  );

  return router;
}

module.exports = {
  buildApiRouter
};
