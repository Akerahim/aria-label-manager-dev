const express = require("express");
const { z } = require("zod");
const { asyncHandler } = require("../lib/http");
const { requireAuth, requireRole } = require("../middleware/auth");
const { verifyCsrf } = require("../middleware/csrf");
const { createId } = require("../lib/ids");

const ORGS = ["SACEM","SPPF","SCPP","SPEDIDAM","ADAMI","SACD","ANGOA","PROCIREP","CNM"];

const declarationSchema = z.object({
  workId: z.string().min(1).max(80),
  targetOrg: z.enum(ORGS),
  status: z.enum(["draft","submitted","accepted","rejected"]).default("draft"),
  reference: z.string().max(120).optional().or(z.literal("")),
  submittedAt: z.string().optional().or(z.literal("")),
  respondedAt: z.string().optional().or(z.literal("")),
  notes: z.string().max(1000).optional().or(z.literal(""))
});

function buildDeclarationsRouter(db) {
  const router = express.Router();
  router.use(requireAuth);

  // List all declarations with work info
  router.get("/", asyncHandler(async (req, res) => {
    const { society, status } = req.query;
    const params = [];
    let where = "WHERE 1=1";
    if (society) { params.push(society); where += ` AND ws.target_org = $${params.length}`; }
    if (status)  { params.push(status);  where += ` AND ws.status = $${params.length}`; }
    const r = await db.query(`
      SELECT ws.*,
        w.title AS work_title,
        w.work_type,
        w.iswc,
        w.society AS primary_society,
        a.name AS artist_name
      FROM work_submissions ws
      LEFT JOIN works w ON w.id = ws.work_id
      LEFT JOIN artists a ON a.id = w.primary_artist_id
      ${where}
      ORDER BY ws.created_at DESC
      LIMIT 300
    `, params);
    res.json(r.rows);
  }));

  // Stats per society + status
  router.get("/stats", asyncHandler(async (_req, res) => {
    const r = await db.query(`
      SELECT target_org, status, COUNT(*)::int AS count
      FROM work_submissions
      GROUP BY target_org, status
      ORDER BY target_org, status
    `);
    res.json(r.rows);
  }));

  // Create declaration
  router.post("/", verifyCsrf, asyncHandler(async (req, res) => {
    const p = declarationSchema.parse(req.body);
    const exists = await db.query(
      "SELECT id FROM work_submissions WHERE work_id = $1 AND target_org = $2 LIMIT 1",
      [p.workId, p.targetOrg]
    );
    if (exists.rows.length > 0) {
      return res.status(409).json({ error: "Déclaration déjà existante pour cette œuvre et cet organisme." });
    }
    const id = createId("decl");
    await db.query(`
      INSERT INTO work_submissions (id, work_id, target_org, status, reference, submitted_at, responded_at, notes, created_at)
      VALUES ($1,$2,$3,$4,$5,$6,$7,$8,NOW())
    `, [
      id, p.workId, p.targetOrg, p.status,
      p.reference || "",
      p.submittedAt || null,
      p.respondedAt || null,
      p.notes || ""
    ]);
    res.status(201).json({ ok: true, id });
  }));

  // Update declaration
  router.patch("/:id", verifyCsrf, asyncHandler(async (req, res) => {
    const p = declarationSchema.partial().parse(req.body);
    const respondedAt = ["accepted","rejected"].includes(p.status || "")
      ? (p.respondedAt || new Date().toISOString())
      : p.respondedAt || null;
    await db.query(`
      UPDATE work_submissions SET
        status       = COALESCE($1, status),
        reference    = COALESCE($2, reference),
        submitted_at = COALESCE($3, submitted_at),
        responded_at = COALESCE($4, responded_at),
        notes        = COALESCE($5, notes)
      WHERE id = $6
    `, [
      p.status || null,
      p.reference !== undefined ? p.reference : null,
      p.submittedAt || null,
      respondedAt,
      p.notes !== undefined ? p.notes : null,
      req.params.id
    ]);
    res.json({ ok: true });
  }));

  // Delete declaration
  router.delete("/:id", verifyCsrf, requireRole(["admin","manager"]), asyncHandler(async (req, res) => {
    await db.query("DELETE FROM work_submissions WHERE id = $1", [req.params.id]);
    res.json({ ok: true });
  }));

  return router;
}

module.exports = { buildDeclarationsRouter };
