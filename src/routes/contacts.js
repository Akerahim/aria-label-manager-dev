const express = require("express");
const { z } = require("zod");
const { asyncHandler } = require("../lib/http");
const { requireAuth, requireRole } = require("../middleware/auth");
const { verifyCsrf } = require("../middleware/csrf");
const { createId } = require("../lib/ids");
const { findUserById } = require("../services/repository");

const contactSchema = z.object({
  firstName: z.string().max(100).optional().or(z.literal("")),
  lastName: z.string().max(100).optional().or(z.literal("")),
  email: z.string().email().optional().or(z.literal("")),
  phone: z.string().max(30).optional().or(z.literal("")),
  company: z.string().max(160).optional().or(z.literal("")),
  role: z.string().max(100).optional().or(z.literal("")),
  tags: z.array(z.string().max(50)).max(20).optional().default([]),
  notes: z.string().max(1000).optional().or(z.literal("")),
  source: z.enum(["manual", "import", "google"]).default("manual"),
  subscribedNewsletter: z.boolean().default(true)
});

function buildContactsRouter(db) {
  const router = express.Router();
  router.use(requireAuth);
  router.use(asyncHandler(async (req, _res, next) => {
    req.currentUser = req.session.userId ? await findUserById(db, req.session.userId) : null;
    next();
  }));

  router.get("/", asyncHandler(async (req, res) => {
    const { search, tag, page = 1, limit = 50 } = req.query;
    const offset = (Number(page) - 1) * Number(limit);
    let where = "WHERE 1=1";
    const params = [];
    if (search) {
      params.push(`%${search}%`);
      where += ` AND (first_name ILIKE $${params.length} OR last_name ILIKE $${params.length} OR email ILIKE $${params.length} OR company ILIKE $${params.length})`;
    }
    if (tag) {
      params.push(`%"${tag}"%`);
      where += ` AND tags LIKE $${params.length}`;
    }
    const count = await db.query(`SELECT COUNT(*) FROM contacts ${where}`, params);
    params.push(Number(limit), offset);
    const r = await db.query(`SELECT * FROM contacts ${where} ORDER BY last_name ASC, first_name ASC LIMIT $${params.length - 1} OFFSET $${params.length}`, params);
    res.json({ contacts: r.rows, total: Number(count.rows[0].count) });
  }));

  router.post("/", verifyCsrf, asyncHandler(async (req, res) => {
    const p = contactSchema.parse(req.body);
    const id = createId("cnt");
    await db.query(`
      INSERT INTO contacts (id, first_name, last_name, email, phone, company, role, tags, notes, source, subscribed_newsletter, created_by_user_id, created_at, updated_at)
      VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,NOW(),NOW())
    `, [id, p.firstName||"", p.lastName||"", p.email||"", p.phone||"", p.company||"", p.role||"", JSON.stringify(p.tags), p.notes||"", p.source, p.subscribedNewsletter, req.session.userId]);
    res.status(201).json({ ok: true, id });
  }));

  router.put("/:id", verifyCsrf, requireRole(["admin", "manager"]), asyncHandler(async (req, res) => {
    const p = contactSchema.partial().parse(req.body);
    await db.query(`
      UPDATE contacts SET
        first_name = COALESCE($1, first_name),
        last_name = COALESCE($2, last_name),
        email = COALESCE($3, email),
        phone = COALESCE($4, phone),
        company = COALESCE($5, company),
        role = COALESCE($6, role),
        tags = COALESCE($7, tags),
        notes = COALESCE($8, notes),
        subscribed_newsletter = COALESCE($9, subscribed_newsletter),
        updated_at = NOW()
      WHERE id = $10
    `, [p.firstName||null, p.lastName||null, p.email||null, p.phone||null, p.company||null, p.role||null,
        p.tags ? JSON.stringify(p.tags) : null, p.notes||null, p.subscribedNewsletter, req.params.id]);
    res.json({ ok: true });
  }));

  router.delete("/:id", verifyCsrf, requireRole(["admin", "manager"]), asyncHandler(async (req, res) => {
    await db.query("DELETE FROM contacts WHERE id = $1", [req.params.id]);
    res.json({ ok: true });
  }));

  // Import CSV (format: firstName,lastName,email,phone,company,tags)
  // GET /api/contacts/:id — récupérer un contact par son ID
  router.get("/:id", asyncHandler(async (req, res) => {
    const r = await db.query("SELECT * FROM contacts WHERE id = $1 LIMIT 1", [req.params.id]);
    if (!r.rows[0]) return res.status(404).json({ error: "Contact not found" });
    res.json(r.rows[0]);
  }));

  router.post("/import", verifyCsrf, requireRole(["admin", "manager"]), asyncHandler(async (req, res) => {
    const { rows, source = "import" } = req.body;
    if (!Array.isArray(rows) || rows.length === 0) {
      return res.status(400).json({ error: "rows array required" });
    }
    let imported = 0;
    let skipped = 0;
    for (const row of rows.slice(0, 500)) {
      const email = (row.email || "").toLowerCase().trim();
      if (!email) { skipped++; continue; }
      const exists = await db.query("SELECT id FROM contacts WHERE LOWER(email) = $1 LIMIT 1", [email]);
      if (exists.rows.length > 0) { skipped++; continue; }
      const id = createId("cnt");
      await db.query(`
        INSERT INTO contacts (id, first_name, last_name, email, phone, company, role, tags, notes, source, subscribed_newsletter, created_by_user_id, created_at, updated_at)
        VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,TRUE,$11,NOW(),NOW())
      `, [id, row.firstName||"", row.lastName||"", email, row.phone||"", row.company||"", row.role||"", JSON.stringify(row.tags||[]), "", source, req.session.userId]);
      imported++;
    }
    res.json({ ok: true, imported, skipped });
  }));

  return router;
}

module.exports = { buildContactsRouter };
