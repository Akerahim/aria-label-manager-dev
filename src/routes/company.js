const express = require("express");
const { z } = require("zod");
const { asyncHandler } = require("../lib/http");
const { requireAuth, requireRole } = require("../middleware/auth");
const { verifyCsrf } = require("../middleware/csrf");
const { findUserById } = require("../services/repository");

const profileSchema = z.object({
  name: z.string().max(160).optional().or(z.literal("")),
  legalForm: z.string().max(60).optional().or(z.literal("")),
  siret: z.string().max(20).optional().or(z.literal("")),
  siren: z.string().max(12).optional().or(z.literal("")),
  vatNumber: z.string().max(30).optional().or(z.literal("")),
  address: z.string().max(300).optional().or(z.literal("")),
  zipCode: z.string().max(10).optional().or(z.literal("")),
  city: z.string().max(100).optional().or(z.literal("")),
  country: z.string().max(80).optional().or(z.literal("")),
  email: z.string().email().optional().or(z.literal("")),
  phone: z.string().max(30).optional().or(z.literal("")),
  website: z.string().max(200).optional().or(z.literal("")),
  logoUrl: z.string().max(500).optional().or(z.literal("")),
  bankIban: z.string().max(40).optional().or(z.literal("")),
  bankBic: z.string().max(20).optional().or(z.literal(""))
});

function buildCompanyRouter(db) {
  const router = express.Router();
  router.use(requireAuth);
  router.use(asyncHandler(async (req, _res, next) => {
    req.currentUser = req.session.userId ? await findUserById(db, req.session.userId) : null;
    next();
  }));

  router.get("/", asyncHandler(async (req, res) => {
    const [profile, smtp] = await Promise.all([
      db.query("SELECT * FROM company_profile WHERE id = 1 LIMIT 1"),
      db.query("SELECT key, value FROM app_settings WHERE key IN ('smtp_host','smtp_port','smtp_user','smtp_secure')")
    ]);
    const smtpData = {};
    // Only expose SMTP config to admin/manager roles
    const isPrivileged = req.currentUser && ["admin", "manager"].includes(req.currentUser.role);
    if (isPrivileged) {
      smtp.rows.forEach(r => { smtpData[r.key] = r.value; });
    }
    res.json({ ...(profile.rows[0] || {}), smtp: isPrivileged ? smtpData : null });
  }));

  const smtpSchema = z.object({
    smtpHost: z.string().max(200).default(""),
    smtpPort: z.coerce.number().int().min(1).max(65535).default(587),
    smtpUser: z.string().max(200).default(""),
    smtpPass: z.string().max(200).default(""),
    smtpSecure: z.boolean().default(false)
  }).optional();

  router.post("/", verifyCsrf, requireRole(["admin", "manager"]), asyncHandler(async (req, res) => {
    const p = profileSchema.parse(req.body);
    await db.query(`
      UPDATE company_profile SET
        name = COALESCE($1, name), legal_form = COALESCE($2, legal_form),
        siret = COALESCE($3, siret), siren = COALESCE($4, siren),
        vat_number = COALESCE($5, vat_number), address = COALESCE($6, address),
        zip_code = COALESCE($7, zip_code), city = COALESCE($8, city),
        country = COALESCE($9, country), email = COALESCE($10, email),
        phone = COALESCE($11, phone), website = COALESCE($12, website),
        logo_url = COALESCE($13, logo_url), bank_iban = COALESCE($14, bank_iban),
        bank_bic = COALESCE($15, bank_bic), updated_at = NOW()
      WHERE id = 1
    `, [
      p.name ?? null, p.legalForm ?? null, p.siret ?? null, p.siren ?? null,
      p.vatNumber ?? null, p.address ?? null, p.zipCode ?? null, p.city ?? null,
      p.country ?? null, p.email ?? null, p.phone ?? null, p.website ?? null,
      p.logoUrl ?? null, p.bankIban ?? null, p.bankBic ?? null
    ]);

    // Sauvegarder SMTP si fourni
    const smtp = req.body.smtp;
    if (smtp) {
      const smtpEntries = [
        ["smtp_host", smtp.smtpHost || ""],
        ["smtp_port", String(smtp.smtpPort || 587)],
        ["smtp_user", smtp.smtpUser || ""],
        ["smtp_pass", smtp.smtpPass || ""],
        ["smtp_secure", String(smtp.smtpSecure || false)]
      ];
      for (const [key, val] of smtpEntries) {
        await db.query(
          `INSERT INTO app_settings (key, value, updated_at) VALUES ($1, $2, NOW())
           ON CONFLICT (key) DO UPDATE SET value = EXCLUDED.value, updated_at = NOW()`,
          [key, val]
        );
      }
    }

    const r = await db.query("SELECT * FROM company_profile WHERE id = 1 LIMIT 1");
    res.json({ ok: true, profile: r.rows[0] });
  }));

  return router;
}

module.exports = { buildCompanyRouter };
