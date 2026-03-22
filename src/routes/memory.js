const express = require("express");
const { z } = require("zod");
const { asyncHandler } = require("../lib/http");
const { requireAuth, requireRole } = require("../middleware/auth");
const { verifyCsrf } = require("../middleware/csrf");
const { createId } = require("../lib/ids");
const { findUserById } = require("../services/repository");

const memorySchema = z.object({
  category: z.enum(["general", "artist", "finance", "legal", "contact", "process"]).default("general"),
  title: z.string().min(2).max(200),
  content: z.string().min(2).max(2000),
  tags: z.array(z.string().max(50)).max(10).optional().default([])
});

const skillSchema = z.object({
  name: z.string().min(2).max(120),
  description: z.string().max(400),
  promptFragment: z.string().max(1000),
  isActive: z.boolean().default(true),
  sortOrder: z.number().int().min(0).default(0)
});

function buildMemoryRouter(db) {
  const router = express.Router();
  router.use(requireAuth);
  router.use(asyncHandler(async (req, _res, next) => {
    req.currentUser = req.session.userId ? await findUserById(db, req.session.userId) : null;
    next();
  }));

  // ── Mémoire ──
  router.get("/entries", asyncHandler(async (_req, res) => {
    const r = await db.query("SELECT * FROM memory_entries ORDER BY updated_at DESC LIMIT 100");
    res.json(r.rows);
  }));

  router.post("/entries", verifyCsrf, asyncHandler(async (req, res) => {
    const p = memorySchema.parse(req.body);
    const id = createId("mem");
    await db.query(`
      INSERT INTO memory_entries (id, category, title, content, tags, created_by_user_id, created_at, updated_at)
      VALUES ($1, $2, $3, $4, $5, $6, NOW(), NOW())
    `, [id, p.category, p.title, p.content, JSON.stringify(p.tags), req.session.userId]);
    res.status(201).json({ ok: true, id });
  }));

  router.delete("/entries/:id", verifyCsrf, asyncHandler(async (req, res) => {
    await db.query("DELETE FROM memory_entries WHERE id = $1", [req.params.id]);
    res.json({ ok: true });
  }));

  // ── Skills ──
  router.get("/skills", asyncHandler(async (_req, res) => {
    const r = await db.query("SELECT * FROM agent_skills ORDER BY sort_order ASC, created_at DESC");
    res.json(r.rows);
  }));

  router.post("/skills", verifyCsrf, requireRole(["admin", "manager"]), asyncHandler(async (req, res) => {
    const p = skillSchema.parse(req.body);
    const id = createId("skill");
    await db.query(`
      INSERT INTO agent_skills (id, name, description, prompt_fragment, is_active, sort_order, created_at)
      VALUES ($1, $2, $3, $4, $5, $6, NOW())
    `, [id, p.name, p.description, p.promptFragment, p.isActive, p.sortOrder]);
    res.status(201).json({ ok: true, id });
  }));

  router.patch("/skills/:id", verifyCsrf, requireRole(["admin", "manager"]), asyncHandler(async (req, res) => {
    const p = skillSchema.partial().parse(req.body);
    if (typeof p.isActive !== "undefined") {
      await db.query("UPDATE agent_skills SET is_active = $1 WHERE id = $2", [p.isActive, req.params.id]);
    }
    res.json({ ok: true });
  }));

  router.delete("/skills/:id", verifyCsrf, requireRole(["admin", "manager"]), asyncHandler(async (req, res) => {
    await db.query("DELETE FROM agent_skills WHERE id = $1", [req.params.id]);
    res.json({ ok: true });
  }));

  return router;
}

module.exports = { buildMemoryRouter };
