const express = require("express");
const { z } = require("zod");
const { asyncHandler, HttpError } = require("../lib/http");
const { requireAuth, requireRole } = require("../middleware/auth");
const { verifyCsrf } = require("../middleware/csrf");
const { createId } = require("../lib/ids");

const lineSchema = z.object({
  description: z.string().max(300),
  quantity: z.coerce.number().min(0),
  unit_price: z.coerce.number().min(0)
});

const invoiceSchema = z.object({
  contactId: z.string().optional().or(z.literal("")),
  status: z.enum(["draft", "sent", "paid", "overdue", "cancelled"]).default("draft"),
  issueDate: z.string(),
  dueDate: z.string().optional().or(z.literal("")),
  vatRate: z.coerce.number().min(0).max(100).default(20),
  lines: z.array(lineSchema).min(1).max(50),
  notes: z.string().max(500).optional().or(z.literal(""))
});

async function nextInvoiceNumber(db) {
  const r = await db.query("SELECT invoice_number FROM invoices ORDER BY created_at DESC LIMIT 1");
  if (!r.rows[0]) return "FACT-0001";
  const last = r.rows[0].invoice_number;
  const match = last.match(/(\d+)$/);
  if (!match) return "FACT-0001";
  const next = String(Number(match[1]) + 1).padStart(4, "0");
  return last.replace(/\d+$/, next);
}

function buildInvoicesRouter(db) {
  const router = express.Router();
  router.use(requireAuth);

  router.get("/", asyncHandler(async (_req, res) => {
    const r = await db.query(`
      SELECT i.*, c.first_name || ' ' || c.last_name AS contact_name, c.email AS contact_email
      FROM invoices i
      LEFT JOIN contacts c ON c.id = i.contact_id
      ORDER BY i.created_at DESC LIMIT 100
    `);
    res.json(r.rows);
  }));

  router.post("/", verifyCsrf, requireRole(["admin", "manager"]), asyncHandler(async (req, res) => {
    const p = invoiceSchema.parse(req.body);
    const subtotal = p.lines.reduce((s, l) => s + l.quantity * l.unit_price, 0);
    const vatAmount = +(subtotal * p.vatRate / 100).toFixed(2);
    const total = +(subtotal + vatAmount).toFixed(2);
    const invoiceNumber = await nextInvoiceNumber(db);
    const id = createId("inv");

    // Snapshot contact
    let contactSnapshot = {};
    if (p.contactId) {
      const cr = await db.query("SELECT * FROM contacts WHERE id = $1 LIMIT 1", [p.contactId]);
      if (cr.rows[0]) contactSnapshot = cr.rows[0];
    }

    await db.query(`
      INSERT INTO invoices (id, invoice_number, contact_id, contact_snapshot, status, issue_date, due_date, lines_json, subtotal, vat_rate, vat_amount, total, notes, created_by_user_id, created_at, updated_at)
      VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,NOW(),NOW())
    `, [id, invoiceNumber, p.contactId||null, JSON.stringify(contactSnapshot), p.status, p.issueDate, p.dueDate||null, JSON.stringify(p.lines), subtotal, p.vatRate, vatAmount, total, p.notes||"", req.session.userId]);

    res.status(201).json({ ok: true, id, invoiceNumber, total });
  }));

  router.patch("/:id/status", verifyCsrf, requireRole(["admin", "manager"]), asyncHandler(async (req, res) => {
    const { status } = z.object({ status: z.enum(["draft","sent","paid","overdue","cancelled"]) }).parse(req.body);
    await db.query("UPDATE invoices SET status=$1, updated_at=NOW() WHERE id=$2", [status, req.params.id]);
    res.json({ ok: true });
  }));

  router.delete("/:id", verifyCsrf, requireRole(["admin", "manager"]), asyncHandler(async (req, res) => {
    const r = await db.query("SELECT status FROM invoices WHERE id=$1 LIMIT 1", [req.params.id]);
    if (!r.rows[0]) throw new HttpError(404, "Invoice not found");
    if (r.rows[0].status !== "draft") throw new HttpError(409, "Only draft invoices can be deleted");
    await db.query("DELETE FROM invoices WHERE id=$1", [req.params.id]);
    res.json({ ok: true });
  }));

  return router;
}

module.exports = { buildInvoicesRouter };
