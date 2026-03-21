const bcrypt = require("bcryptjs");
const { HttpError } = require("../lib/http");
const { createId } = require("../lib/ids");

function parseJson(value, fallback) {
  try {
    return value ? JSON.parse(value) : fallback;
  } catch {
    return fallback;
  }
}

async function recordAudit(db, actorUserId, action, entityType, entityId, payload = {}) {
  await db.query(
    `
      INSERT INTO audit_logs (id, actor_user_id, action, entity_type, entity_id, payload, created_at)
      VALUES ($1, $2, $3, $4, $5, $6, NOW())
    `,
    [createId("audit"), actorUserId || null, action, entityType, entityId, JSON.stringify(payload)]
  );
}

async function pushActivity(db, type, color, title, detail) {
  await db.query(
    `
      INSERT INTO activities (id, type, color, title, detail, occurred_at)
      VALUES ($1, $2, $3, $4, $5, NOW())
    `,
    [createId("activity"), type, color, title, detail]
  );
}

async function findUserByEmail(db, email) {
  const result = await db.query("SELECT * FROM users WHERE LOWER(email) = LOWER($1) LIMIT 1", [email]);
  return result.rows[0] || null;
}

async function findUserById(db, id) {
  const result = await db.query(
    `
      SELECT
        id,
        email,
        full_name,
        role,
        preferred_locale,
        preferred_theme,
        claude_chrome_enabled,
        claude_chrome_acknowledged,
        claude_chrome_site_approved,
        claude_chrome_model,
        claude_chrome_permission_mode,
        created_at,
        updated_at,
        last_login_at
      FROM users
      WHERE id = $1
      LIMIT 1
    `,
    [id]
  );
  return result.rows[0] || null;
}

async function countUsers(db) {
  const result = await db.query("SELECT COUNT(*)::int AS count FROM users");
  return Number(result.rows[0].count);
}

async function bootstrapAdminUser(db, payload) {
  const usersCount = await countUsers(db);
  if (usersCount > 0) {
    throw new HttpError(409, "Bootstrap already completed.");
  }

  const userId = createId("user");
  const passwordHash = await bcrypt.hash(payload.password, 10);

  await db.query(
    `
      INSERT INTO users (
        id,
        email,
        password_hash,
        full_name,
        role,
        preferred_locale,
        preferred_theme,
        claude_chrome_enabled,
        claude_chrome_acknowledged,
        claude_chrome_site_approved,
        claude_chrome_model,
        claude_chrome_permission_mode,
        created_at,
        updated_at
      )
      VALUES ($1, $2, $3, $4, 'admin', 'fr', 'dark', false, false, false, 'sonnet-4.6', 'ask_before_acting', NOW(), NOW())
    `,
    [userId, payload.email, passwordHash, payload.fullName]
  );

  await recordAudit(db, userId, "bootstrap_admin", "user", userId, { email: payload.email });
  return findUserById(db, userId);
}

async function authenticateUser(db, email, password) {
  const user = await findUserByEmail(db, email);
  if (!user) {
    throw new HttpError(401, "Invalid credentials.");
  }

  const matches = await bcrypt.compare(password, user.password_hash);
  if (!matches) {
    throw new HttpError(401, "Invalid credentials.");
  }

  await db.query("UPDATE users SET last_login_at = NOW(), updated_at = NOW() WHERE id = $1", [user.id]);
  await recordAudit(db, user.id, "login", "user", user.id, { email: user.email });
  return findUserById(db, user.id);
}

async function loadLabelSettings(db, mode) {
  const result = await db.query("SELECT value FROM app_settings WHERE key = 'label' LIMIT 1");
  const stored = result.rows[0] ? parseJson(result.rows[0].value, {}) : {};
  return {
    name: stored.name || "ARIA Label",
    manager: stored.manager || "Manager",
    agentStatus: stored.agentStatus || "Actif",
    model: stored.model || "Claude Sonnet 4.6",
    modeBanner: stored.modeBanner || (mode === "connected" ? "Connecté" : "Démo sécurisée")
  };
}

async function updateUserPreferences(db, actorUserId, payload) {
  const current = await findUserById(db, actorUserId);
  if (!current) {
    throw new HttpError(404, "User not found.");
  }

  const next = {
    locale: payload.locale ?? current.preferred_locale,
    theme: payload.theme ?? current.preferred_theme,
    claudeChromeEnabled: payload.claudeChromeEnabled ?? current.claude_chrome_enabled,
    claudeChromeAcknowledged: payload.claudeChromeAcknowledged ?? current.claude_chrome_acknowledged,
    claudeChromeSiteApproved: payload.claudeChromeSiteApproved ?? current.claude_chrome_site_approved,
    claudeChromeModel: payload.claudeChromeModel ?? current.claude_chrome_model,
    claudeChromePermissionMode: payload.claudeChromePermissionMode ?? current.claude_chrome_permission_mode
  };

  if (next.claudeChromeEnabled && !next.claudeChromeAcknowledged) {
    throw new HttpError(400, "Claude in Chrome requires beta risk acknowledgement before activation.");
  }

  if (next.claudeChromeEnabled && !next.claudeChromeSiteApproved) {
    throw new HttpError(400, "Claude in Chrome requires the current site to be approved before activation.");
  }

  await db.query(
    `
      UPDATE users
      SET preferred_locale = $2,
          preferred_theme = $3,
          claude_chrome_enabled = $4,
          claude_chrome_acknowledged = $5,
          claude_chrome_site_approved = $6,
          claude_chrome_model = $7,
          claude_chrome_permission_mode = $8,
          updated_at = NOW()
      WHERE id = $1
    `,
    [
      actorUserId,
      next.locale,
      next.theme,
      next.claudeChromeEnabled,
      next.claudeChromeAcknowledged,
      next.claudeChromeSiteApproved,
      next.claudeChromeModel,
      next.claudeChromePermissionMode
    ]
  );

  await recordAudit(db, actorUserId, "update_preferences", "user", actorUserId, next);
  return findUserById(db, actorUserId);
}

async function updateLabelSettings(db, actorUserId, payload, mode) {
  const current = await loadLabelSettings(db, mode);
  const nextValue = {
    ...current,
    ...payload
  };

  await db.query(
    `
      INSERT INTO app_settings (key, value, updated_at)
      VALUES ('label', $1, NOW())
      ON CONFLICT (key) DO UPDATE
      SET value = EXCLUDED.value, updated_at = NOW()
    `,
    [JSON.stringify(nextValue)]
  );

  await recordAudit(db, actorUserId, "update_settings", "app_settings", "label", nextValue);
  return nextValue;
}

async function ensureArtist(db, name) {
  const existing = await db.query("SELECT * FROM artists WHERE LOWER(name) = LOWER($1) LIMIT 1", [name]);
  if (existing.rows[0]) {
    return existing.rows[0];
  }

  const artist = {
    id: createId("artist"),
    name
  };

  await db.query(
    `
      INSERT INTO artists (id, name, kind, created_at, updated_at)
      VALUES ($1, $2, 'person', NOW(), NOW())
    `,
    [artist.id, artist.name]
  );

  return artist;
}

async function ensureContributor(db, artistId, displayName, contributorType) {
  const existing = await db.query(
    `
      SELECT * FROM contributors
      WHERE artist_id = $1 AND contributor_type = $2
      LIMIT 1
    `,
    [artistId, contributorType]
  );

  if (existing.rows[0]) {
    return existing.rows[0];
  }

  const contributor = {
    id: createId("contrib")
  };

  await db.query(
    `
      INSERT INTO contributors (id, artist_id, display_name, contributor_type, ipi, pro_society, created_at)
      VALUES ($1, $2, $3, $4, '', '', NOW())
    `,
    [contributor.id, artistId, displayName, contributorType]
  );

  return contributor;
}

async function createWork(db, actorUserId, payload) {
  const artist = await ensureArtist(db, payload.artistName);
  const workId = createId("work");
  const workStatus = payload.status;

  await db.query(
    `
      INSERT INTO works (
        id, title, primary_artist_id, work_type, status, society, society_reference,
        iswc, release_date, notes, created_by_user_id, created_at, updated_at
      )
      VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, NOW(), NOW())
    `,
    [
      workId,
      payload.title,
      artist.id,
      payload.workType,
      workStatus,
      payload.society,
      payload.societyReference || "",
      payload.iswc || "",
      payload.releaseDate || null,
      payload.notes || "",
      actorUserId
    ]
  );

  const authorContributor = await ensureContributor(db, artist.id, payload.artistName, "author");
  if (Number(payload.publishingShare) > 0) {
    await db.query(
      `
        INSERT INTO splits (id, work_id, recording_id, contributor_id, role, rights_scope, percentage, created_at)
        VALUES ($1, $2, NULL, $3, $4, 'publishing', $5, NOW())
      `,
      [createId("split"), workId, authorContributor.id, "Auteur principal", Number(payload.publishingShare)]
    );
  }

  if (payload.status === "submitted" && payload.society) {
    await db.query(
      `
        INSERT INTO work_submissions (id, work_id, target_org, status, reference, submitted_at, notes, created_at)
        VALUES ($1, $2, $3, 'submitted', $4, NOW(), $5, NOW())
      `,
      [createId("submission"), workId, payload.society, payload.societyReference || "", payload.notes || ""]
    );
  }

  if (payload.attachmentUrl) {
    await db.query(
      `
        INSERT INTO attachments (id, entity_type, entity_id, file_name, file_url, content_type, uploaded_by_user_id, created_at)
        VALUES ($1, 'work', $2, $3, $4, 'link', $5, NOW())
      `,
      [createId("attachment"), workId, payload.attachmentName || "Pièce jointe", payload.attachmentUrl, actorUserId]
    );
  }

  if (payload.status === "draft" || payload.status === "review") {
    await createTask(db, actorUserId, {
      title: `Valider l'œuvre ${payload.title}`,
      category: "catalogue",
      priority: "medium",
      status: "open",
      dueDate: payload.releaseDate || null,
      relatedType: "work",
      relatedId: workId,
      recommendation: "Contrôler ayants droit, ISWC et pièces jointes avant soumission.",
      source: "agent"
    });
  }

  await pushActivity(
    db,
    "declaration",
    "#c9a84c",
    `${payload.title} créé dans le catalogue`,
    `${payload.artistName} · statut ${payload.status}`
  );
  await recordAudit(db, actorUserId, "create_work", "work", workId, payload);

  return workId;
}

async function createRecording(db, actorUserId, payload) {
  const recordingId = createId("recording");

  await db.query(
    `
      INSERT INTO recordings (
        id, work_id, title, version_name, isrc, recording_type, release_date,
        label_name, distributor, notes, created_at, updated_at
      )
      VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, NOW(), NOW())
    `,
    [
      recordingId,
      payload.workId || null,
      payload.title,
      payload.versionName || "",
      payload.isrc || "",
      payload.recordingType,
      payload.releaseDate || null,
      payload.labelName || "",
      payload.distributor || "",
      payload.notes || ""
    ]
  );

  await pushActivity(
    db,
    "recording",
    "#c96098",
    `${payload.title} ajouté comme enregistrement`,
    `${payload.recordingType} · ISRC ${payload.isrc || "à renseigner"}`
  );
  await recordAudit(db, actorUserId, "create_recording", "recording", recordingId, payload);

  return recordingId;
}

async function createTask(db, actorUserId, payload) {
  const taskId = createId("task");
  await db.query(
    `
      INSERT INTO tasks (
        id, title, category, priority, status, due_date, owner_user_id,
        related_type, related_id, recommendation, source, created_at, updated_at
      )
      VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, NOW(), NOW())
    `,
    [
      taskId,
      payload.title,
      payload.category,
      payload.priority,
      payload.status,
      payload.dueDate || null,
      payload.ownerUserId || actorUserId,
      payload.relatedType || "",
      payload.relatedId || "",
      payload.recommendation || "",
      payload.source || "manual"
    ]
  );

  await pushActivity(db, "task", "#9b7de0", `Nouvelle tâche: ${payload.title}`, `${payload.category} · ${payload.priority}`);
  await recordAudit(db, actorUserId, "create_task", "task", taskId, payload);
  return taskId;
}

async function createContract(db, actorUserId, payload) {
  const artist = await ensureArtist(db, payload.artistName);
  const contractId = createId("contract");

  await db.query(
    `
      INSERT INTO contracts (
        id, artist_id, title, contract_type, template_name, template_version, status,
        rights_summary, variables_json, signed_file_url, deadline_date, created_by_user_id,
        created_at, updated_at
      )
      VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, '', $10, $11, NOW(), NOW())
    `,
    [
      contractId,
      artist.id,
      payload.title,
      payload.contractType,
      payload.templateName || "",
      Number(payload.templateVersion || 1),
      payload.status,
      payload.rightsSummary,
      JSON.stringify({
        artistName: payload.artistName,
        variables: payload.variables || ""
      }),
      payload.deadlineDate || null,
      actorUserId
    ]
  );

  await db.query(
    `
      INSERT INTO contract_events (id, contract_id, event_type, note, actor_user_id, created_at)
      VALUES ($1, $2, 'created', $3, $4, NOW())
    `,
    [createId("contract_event"), contractId, "Contrat initialisé", actorUserId]
  );

  await createTask(db, actorUserId, {
    title: `Suivre le contrat ${payload.title}`,
    category: "contract",
    priority: payload.status === "pending_signature" ? "high" : "medium",
    status: "open",
    dueDate: payload.deadlineDate || null,
    relatedType: "contract",
    relatedId: contractId,
    recommendation: "Tracer les échanges, versionner les documents et relancer avant échéance.",
    source: "agent"
  });

  await pushActivity(db, "contract", "#1d9e75", `Contrat ${payload.title} créé`, `${payload.artistName} · ${payload.status}`);
  await recordAudit(db, actorUserId, "create_contract", "contract", contractId, payload);
  return contractId;
}

async function createCampaign(db, actorUserId, payload) {
  const campaignId = createId("campaign");
  const checklist = [
    "D-30 teaser",
    "D-15 pré-save",
    "Jour J sortie",
    "J+7 relance playlists"
  ];

  await db.query(
    `
      INSERT INTO campaigns (
        id, release_title, launch_date, objective, channels, budget, status, dsp_delivery_status,
        checklist_json, created_by_user_id, created_at, updated_at
      )
      VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, NOW(), NOW())
    `,
    [
      campaignId,
      payload.releaseTitle,
      payload.launchDate,
      payload.objective,
      payload.channels,
      Number(payload.budget || 0),
      payload.status,
      payload.dspDeliveryStatus,
      JSON.stringify(checklist),
      actorUserId
    ]
  );

  await createTask(db, actorUserId, {
    title: `Valider les assets pour ${payload.releaseTitle}`,
    category: "marketing",
    priority: "medium",
    status: "open",
    dueDate: payload.launchDate,
    relatedType: "campaign",
    relatedId: campaignId,
    recommendation: "Contrôler DSP delivery, calendrier éditorial et budget média.",
    source: "agent"
  });

  await pushActivity(db, "marketing", "#d85a30", `Campagne ${payload.releaseTitle} planifiée`, `${payload.channels} · ${payload.status}`);
  await recordAudit(db, actorUserId, "create_campaign", "campaign", campaignId, payload);
  return campaignId;
}

async function createGrant(db, actorUserId, payload) {
  const grantId = createId("grant");
  await db.query(
    `
      INSERT INTO grants (
        id, name, organization, amount, deadline, status, eligibility, requested_amount,
        awarded_amount, score, checklist_json, created_by_user_id, created_at, updated_at
      )
      VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, NOW(), NOW())
    `,
    [
      grantId,
      payload.name,
      payload.organization,
      Number(payload.amount || 0),
      payload.deadline,
      payload.status,
      payload.eligibility,
      Number(payload.requestedAmount || 0),
      Number(payload.awardedAmount || 0),
      Number(payload.score || 0),
      JSON.stringify((payload.checklist || "").split(",").map((entry) => entry.trim()).filter(Boolean)),
      actorUserId
    ]
  );

  await createTask(db, actorUserId, {
    title: `Préparer le dossier ${payload.name}`,
    category: "grant",
    priority: "high",
    status: "open",
    dueDate: payload.deadline,
    relatedType: "grant",
    relatedId: grantId,
    recommendation: "Constituer les pièces et aligner le dossier avec le scoring d'éligibilité.",
    source: "agent"
  });

  await pushActivity(db, "grant", "#3b8bd4", `${payload.name} ajouté au pipeline`, `${payload.organization} · score ${payload.score || 0}`);
  await recordAudit(db, actorUserId, "create_grant", "grant", grantId, payload);
  return grantId;
}

async function createClaim(db, actorUserId, payload) {
  const claimId = createId("claim");
  await db.query(
    `
      INSERT INTO claims (
        id, recording_id, platform, source_url, evidence_json, qualification, status,
        responsible_user_id, next_action, detected_at, created_at
      )
      VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, NOW(), NOW())
    `,
    [
      claimId,
      payload.recordingId || null,
      payload.platform,
      payload.sourceUrl,
      JSON.stringify({ proof: payload.evidence || "" }),
      payload.qualification,
      payload.status,
      actorUserId,
      payload.nextAction
    ]
  );

  await createTask(db, actorUserId, {
    title: `Traiter le claim ${payload.platform}`,
    category: "claim",
    priority: payload.qualification === "unauthorized" ? "urgent" : "medium",
    status: "open",
    dueDate: null,
    relatedType: "claim",
    relatedId: claimId,
    recommendation: payload.nextAction,
    source: "agent"
  });

  await pushActivity(db, "claim", "#7c5cbf", `Claim ${payload.platform} enregistré`, payload.qualification);
  await recordAudit(db, actorUserId, "create_claim", "claim", claimId, payload);
  return claimId;
}

async function createRoyaltyEntry(db, actorUserId, payload) {
  const royaltyId = createId("royalty");
  await db.query(
    `
      INSERT INTO royalty_entries (
        id, work_id, recording_id, platform, territory, period_start, period_end,
        expected_amount, received_amount, currency, status, created_at
      )
      VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, NOW())
    `,
    [
      royaltyId,
      payload.workId || null,
      payload.recordingId || null,
      payload.platform,
      payload.territory,
      payload.periodStart,
      payload.periodEnd,
      Number(payload.expectedAmount || 0),
      Number(payload.receivedAmount || 0),
      payload.currency,
      payload.status
    ]
  );

  await pushActivity(
    db,
    "finance",
    "#4bb4aa",
    `Nouvelle ligne finance ${payload.platform}`,
    `${payload.territory} · ${payload.currency} ${payload.receivedAmount || 0}/${payload.expectedAmount || 0}`
  );
  await recordAudit(db, actorUserId, "create_royalty_entry", "royalty_entry", royaltyId, payload);
  return royaltyId;
}

async function getDashboard(db, mode) {
  const [
    label,
    worksResult,
    workAttachmentsResult,
    recordingsResult,
    tasksResult,
    contractsResult,
    campaignsResult,
    grantsResult,
    claimsResult,
    financeResult,
    activitiesResult,
    usersResult
  ] = await Promise.all([
    loadLabelSettings(db, mode),
    db.query(
      `
        SELECT w.*, a.name AS artist_name
        FROM works w
        LEFT JOIN artists a ON a.id = w.primary_artist_id
        ORDER BY w.created_at DESC
      `
    ),
    db.query(
      `
        SELECT entity_id, COUNT(*)::int AS attachment_count
        FROM attachments
        WHERE entity_type = 'work'
        GROUP BY entity_id
      `
    ),
    db.query(
      `
        SELECT r.*, w.title AS work_title
        FROM recordings r
        LEFT JOIN works w ON w.id = r.work_id
        ORDER BY r.created_at DESC
      `
    ),
    db.query(
      `
        SELECT t.*, u.full_name AS owner_name
        FROM tasks t
        LEFT JOIN users u ON u.id = t.owner_user_id
        ORDER BY
          CASE t.priority WHEN 'urgent' THEN 1 WHEN 'high' THEN 2 WHEN 'medium' THEN 3 ELSE 4 END,
          t.due_date NULLS LAST,
          t.created_at DESC
      `
    ),
    db.query(
      `
        SELECT c.*, a.name AS artist_name
        FROM contracts c
        LEFT JOIN artists a ON a.id = c.artist_id
        ORDER BY c.created_at DESC
      `
    ),
    db.query("SELECT * FROM campaigns ORDER BY launch_date ASC, created_at DESC"),
    db.query("SELECT * FROM grants ORDER BY deadline ASC, created_at DESC"),
    db.query(
      `
        SELECT cl.*, r.title AS recording_title
        FROM claims cl
        LEFT JOIN recordings r ON r.id = cl.recording_id
        ORDER BY cl.detected_at DESC
      `
    ),
    db.query(
      `
        SELECT re.*, w.title AS work_title, r.title AS recording_title
        FROM royalty_entries re
        LEFT JOIN works w ON w.id = re.work_id
        LEFT JOIN recordings r ON r.id = re.recording_id
        ORDER BY re.created_at DESC
      `
    ),
    db.query("SELECT * FROM activities ORDER BY occurred_at DESC LIMIT 20"),
    db.query("SELECT id, full_name, role FROM users ORDER BY full_name ASC")
  ]);

  const attachmentCountByWorkId = new Map(
    workAttachmentsResult.rows.map((row) => [row.entity_id, Number(row.attachment_count)])
  );
  const works = worksResult.rows.map((row) => ({
    ...row,
    attachment_count: attachmentCountByWorkId.get(row.id) || 0
  }));
  const recordings = recordingsResult.rows;
  const tasks = tasksResult.rows;
  const contracts = contractsResult.rows;
  const campaigns = campaignsResult.rows;
  const grants = grantsResult.rows;
  const claims = claimsResult.rows;
  const finance = financeResult.rows;

  const kpis = {
    works: works.length,
    recordings: recordings.length,
    openTasks: tasks.filter((item) => item.status !== "done").length,
    claimsToReview: claims.filter((item) => item.status !== "resolved").length,
    grantPipelineValue: grants.reduce((sum, item) => sum + Number(item.amount || 0), 0),
    expectedRoyalties: finance.reduce((sum, item) => sum + Number(item.expected_amount || 0), 0),
    receivedRoyalties: finance.reduce((sum, item) => sum + Number(item.received_amount || 0), 0)
  };

  return {
    mode,
    label,
    kpis,
    users: usersResult.rows,
    works,
    recordings,
    tasks,
    contracts,
    campaigns,
    grants,
    claims,
    finance,
    activities: activitiesResult.rows
  };
}

module.exports = {
  authenticateUser,
  bootstrapAdminUser,
  countUsers,
  createCampaign,
  createClaim,
  createContract,
  createGrant,
  createRecording,
  createRoyaltyEntry,
  createTask,
  createWork,
  findUserByEmail,
  findUserById,
  getDashboard,
  loadLabelSettings,
  recordAudit,
  updateUserPreferences,
  updateLabelSettings
};
