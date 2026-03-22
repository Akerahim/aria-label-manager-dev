const express = require("express");
const { asyncHandler } = require("../lib/http");
const { requireAuth, requireRole } = require("../middleware/auth");

function buildReportsRouter(db) {
  const router = express.Router();
  router.use(requireAuth);

  // Rapport global du label
  router.get("/summary", asyncHandler(async (_req, res) => {
    const [works, recordings, contracts, campaigns, invoices, contacts, tasks, grants, claims] = await Promise.all([
      db.query("SELECT COUNT(*) as total, status, work_type FROM works GROUP BY status, work_type"),
      db.query("SELECT COUNT(*) as total, recording_type FROM recordings GROUP BY recording_type"),
      db.query("SELECT COUNT(*) as total, status FROM contracts GROUP BY status"),
      db.query("SELECT COUNT(*) as total, status FROM marketing_campaigns GROUP BY status"),
      db.query("SELECT COUNT(*) as total, status, SUM(total) as revenue FROM invoices GROUP BY status"),
      db.query("SELECT COUNT(*) as total FROM contacts"),
      db.query("SELECT COUNT(*) as total, status, priority FROM tasks GROUP BY status, priority"),
      db.query("SELECT COUNT(*) as total, status, SUM(requested_amount) as requested, SUM(awarded_amount) as awarded FROM grants GROUP BY status"),
      db.query("SELECT COUNT(*) as total, status, platform FROM claims GROUP BY status, platform")
    ]);
    res.json({
      works: works.rows,
      recordings: recordings.rows,
      contracts: contracts.rows,
      campaigns: campaigns.rows,
      invoices: invoices.rows,
      contacts: contacts.rows[0],
      tasks: tasks.rows,
      grants: grants.rows,
      claims: claims.rows,
      generatedAt: new Date().toISOString()
    });
  }));

  // Rapport financier
  router.get("/financial", requireRole(["admin", "manager"]), asyncHandler(async (_req, res) => {
    const [invoices, grants, royalties] = await Promise.all([
      db.query("SELECT id, invoice_number, status, issue_date, due_date, subtotal, vat_amount, total, contact_snapshot FROM invoices ORDER BY issue_date DESC LIMIT 50"),
      db.query("SELECT id, name, organization, status, requested_amount, awarded_amount, deadline FROM grants ORDER BY deadline DESC LIMIT 50"),
      db.query("SELECT id, platform, territory, period_start, period_end, expected_amount, received_amount, currency, status FROM royalty_entries ORDER BY period_start DESC LIMIT 50")
    ]);
    res.json({
      invoices: invoices.rows,
      grants: grants.rows,
      royalties: royalties.rows,
      generatedAt: new Date().toISOString()
    });
  }));

  // Rapport catalogue
  router.get("/catalogue", asyncHandler(async (_req, res) => {
    const [works, recordings] = await Promise.all([
      db.query("SELECT id, title, artist_name, work_type, status, society, iswc, release_date, publishing_share FROM works ORDER BY created_at DESC"),
      db.query("SELECT id, title, isrc, recording_type, release_date, label_name, distributor FROM recordings ORDER BY created_at DESC")
    ]);
    res.json({ works: works.rows, recordings: recordings.rows, generatedAt: new Date().toISOString() });
  }));

  // Rapport activité
  router.get("/activity", asyncHandler(async (_req, res) => {
    const [recentWorks, recentTasks, recentContracts, recentCampaigns] = await Promise.all([
      db.query("SELECT title, artist_name, status, created_at FROM works ORDER BY created_at DESC LIMIT 10"),
      db.query("SELECT title, category, priority, status, due_date FROM tasks ORDER BY created_at DESC LIMIT 15"),
      db.query("SELECT title, artist_name, status, contract_type, deadline_date FROM contracts ORDER BY created_at DESC LIMIT 10"),
      db.query("SELECT release_title, status, launch_date, budget FROM marketing_campaigns ORDER BY created_at DESC LIMIT 10")
    ]);
    res.json({
      recentWorks: recentWorks.rows,
      recentTasks: recentTasks.rows,
      recentContracts: recentContracts.rows,
      recentCampaigns: recentCampaigns.rows,
      generatedAt: new Date().toISOString()
    });
  }));

  return router;
}

module.exports = { buildReportsRouter };
