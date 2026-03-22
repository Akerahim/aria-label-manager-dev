const express = require("express");
const { z } = require("zod");
const { asyncHandler, HttpError } = require("../lib/http");
const { requireAuth, requireRole } = require("../middleware/auth");
const { verifyCsrf } = require("../middleware/csrf");
const { createId } = require("../lib/ids");

const campaignSchema = z.object({
  subject: z.string().min(2).max(200),
  bodyHtml: z.string().max(100000),
  bodyText: z.string().max(50000).optional().or(z.literal("")),
  fromName: z.string().max(100).optional().or(z.literal("")),
  fromEmail: z.string().email().optional().or(z.literal("")),
  targetTags: z.array(z.string()).optional().default([]),
  scheduledAt: z.string().optional().or(z.literal(""))
});

function buildMailingRouter(db) {
  const router = express.Router();
  router.use(requireAuth);

  router.get("/campaigns", asyncHandler(async (_req, res) => {
    const r = await db.query("SELECT * FROM email_campaigns ORDER BY created_at DESC LIMIT 100");
    res.json(r.rows);
  }));

  router.post("/campaigns", verifyCsrf, requireRole(["admin", "manager"]), asyncHandler(async (req, res) => {
    const p = campaignSchema.parse(req.body);
    const id = createId("camp");
    await db.query(`
      INSERT INTO email_campaigns (id, subject, body_html, body_text, from_name, from_email, status, target_tags, scheduled_at, created_by_user_id, created_at, updated_at)
      VALUES ($1,$2,$3,$4,$5,$6,'draft',$7,$8,$9,NOW(),NOW())
    `, [id, p.subject, p.bodyHtml, p.bodyText||"", p.fromName||"", p.fromEmail||"",
        JSON.stringify(p.targetTags), p.scheduledAt||null, req.session.userId]);
    res.status(201).json({ ok: true, id });
  }));

  // Prévisualiser les destinataires
  router.post("/campaigns/:id/preview-recipients", verifyCsrf, requireRole(["admin", "manager"]), asyncHandler(async (req, res) => {
    const campaign = await db.query("SELECT * FROM email_campaigns WHERE id = $1 LIMIT 1", [req.params.id]);
    if (!campaign.rows[0]) throw new HttpError(404, "Campaign not found");
    const tags = JSON.parse(campaign.rows[0].target_tags || "[]");
    let contacts;
    if (tags.length === 0) {
      contacts = await db.query("SELECT id, first_name, last_name, email FROM contacts WHERE subscribed_newsletter = TRUE AND email != '' ORDER BY last_name ASC");
    } else {
      const tagConditions = tags.map((t, i) => `tags LIKE $${i+1}`).join(" OR ");
      const tagParams = tags.map(t => `%"${t}"%`);
      contacts = await db.query(`SELECT id, first_name, last_name, email FROM contacts WHERE subscribed_newsletter = TRUE AND email != '' AND (${tagConditions}) ORDER BY last_name ASC`, tagParams);
    }
    res.json({ recipients: contacts.rows, count: contacts.rows.length });
  }));

  // Envoyer la campagne
  router.post("/campaigns/:id/send", verifyCsrf, requireRole(["admin", "manager"]), asyncHandler(async (req, res) => {
    const campaign = await db.query("SELECT * FROM email_campaigns WHERE id = $1 LIMIT 1", [req.params.id]);
    if (!campaign.rows[0]) throw new HttpError(404, "Campaign not found");
    if (campaign.rows[0].status === "sent") throw new HttpError(409, "Already sent");

    // Charger config SMTP depuis app_settings
    const smtpConfig = await db.query("SELECT key, value FROM app_settings WHERE key IN ('smtp_host','smtp_port','smtp_user','smtp_pass','smtp_secure')");
    const smtp = {};
    smtpConfig.rows.forEach(r => { smtp[r.key] = r.value; });

    if (!smtp.smtp_host) {
      // Mode simulé : log sans envoyer réellement
      const c = campaign.rows[0];
      const tags = JSON.parse(c.target_tags || "[]");
      let query, params;
      if (tags.length === 0) {
        query = "SELECT id, email FROM contacts WHERE subscribed_newsletter = TRUE AND email != ''";
        params = [];
      } else {
        const conds = tags.map((t, i) => `tags LIKE $${i+1}`).join(" OR ");
        params = tags.map(t => `%"${t}"%`);
        query = `SELECT id, email FROM contacts WHERE subscribed_newsletter = TRUE AND email != '' AND (${conds})`;
      }
      const contacts = await db.query(query, params);
      await db.query("UPDATE email_campaigns SET status='sent', sent_at=NOW(), sent_count=$1, updated_at=NOW() WHERE id=$2", [contacts.rows.length, req.params.id]);
      return res.json({ ok: true, sent: contacts.rows.length, simulated: true, note: "Configurer SMTP dans Paramètres pour l'envoi réel" });
    }

    // Envoi réel via nodemailer
    const nodemailer = require("nodemailer");
    const transporter = nodemailer.createTransport({
      host: smtp.smtp_host,
      port: Number(smtp.smtp_port || 587),
      secure: smtp.smtp_secure === "true",
      auth: { user: smtp.smtp_user, pass: smtp.smtp_pass }
    });

    const c = campaign.rows[0];
    const tags = JSON.parse(c.target_tags || "[]");
    let contacts;
    if (tags.length === 0) {
      contacts = await db.query("SELECT id, email, first_name, last_name FROM contacts WHERE subscribed_newsletter = TRUE AND email != ''");
    } else {
      const conds = tags.map((t, i) => `tags LIKE $${i+1}`).join(" OR ");
      const tagParams = tags.map(t => `%"${t}"%`);
      contacts = await db.query(`SELECT id, email, first_name, last_name FROM contacts WHERE subscribed_newsletter = TRUE AND email != '' AND (${conds})`, tagParams);
    }

    let sent = 0;
    const companyR = await db.query("SELECT * FROM company_profile WHERE id = 1 LIMIT 1");
    const company = companyR.rows[0] || {};
    const fromName = c.from_name || company.name || "ARIA Label";
    const fromEmail = c.from_email || company.email || smtp.smtp_user;

    for (const contact of contacts.rows) {
      try {
        await transporter.sendMail({
          from: `"${fromName}" <${fromEmail}>`,
          to: contact.email,
          subject: c.subject,
          html: c.body_html.replace(/{{first_name}}/g, contact.first_name).replace(/{{last_name}}/g, contact.last_name),
          text: c.body_text || undefined
        });
        const sendId = createId("send");
        await db.query("INSERT INTO email_sends (id,campaign_id,contact_id,email,status,sent_at) VALUES ($1,$2,$3,$4,'sent',NOW())", [sendId, c.id, contact.id, contact.email]);
        sent++;
      } catch (err) {
        const sendId = createId("send");
        await db.query("INSERT INTO email_sends (id,campaign_id,contact_id,email,status,error_message) VALUES ($1,$2,$3,$4,'failed',$5)", [sendId, c.id, contact.id, contact.email, err.message]);
      }
    }

    await db.query("UPDATE email_campaigns SET status='sent', sent_at=NOW(), sent_count=$1, updated_at=NOW() WHERE id=$2", [sent, req.params.id]);
    res.json({ ok: true, sent, total: contacts.rows.length });
  }));

  return router;
}

module.exports = { buildMailingRouter };
