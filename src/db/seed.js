const bcrypt = require("bcryptjs");
const { createId } = require("../lib/ids");

async function seedApp(pool, appMode) {
  const usersCount = Number((await pool.query("SELECT COUNT(*)::int AS count FROM users")).rows[0].count);
  const settingsCount = Number(
    (await pool.query("SELECT COUNT(*)::int AS count FROM app_settings WHERE key = 'label'")).rows[0].count
  );

  if (settingsCount === 0) {
    const labelSettings = {
      name: "Akherahim Records",
      manager: "Loba",
      agentStatus: "Actif",
      model: "Claude Sonnet 4.6",
      modeBanner: appMode === "connected" ? "Connecté" : "Démo sécurisée"
    };

    await pool.query(
      "INSERT INTO app_settings (key, value, updated_at) VALUES ($1, $2, NOW())",
      ["label", JSON.stringify(labelSettings)]
    );
  }

  if (appMode !== "demo" || usersCount > 0) {
    return;
  }

  const adminPassword = await bcrypt.hash("demo-admin", 10);
  const managerPassword = await bcrypt.hash("demo-manager", 10);
  const assistantPassword = await bcrypt.hash("demo-assistant", 10);

  const adminId = createId("user");
  const managerId = createId("user");
  const assistantId = createId("user");

  await pool.query(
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
      VALUES
        ($1, 'admin@aria.local', $2, 'ARIA Admin', 'admin', 'fr', 'dark', false, false, false, 'sonnet-4.6', 'ask_before_acting', NOW(), NOW()),
        ($3, 'manager@aria.local', $4, 'Loba', 'manager', 'fr', 'dark', false, false, false, 'sonnet-4.6', 'ask_before_acting', NOW(), NOW()),
        ($5, 'assistant@aria.local', $6, 'ARIA Assistant', 'assistant', 'fr', 'dark', false, false, false, 'sonnet-4.6', 'ask_before_acting', NOW(), NOW())
    `,
    [adminId, adminPassword, managerId, managerPassword, assistantId, assistantPassword]
  );

  const akherahimArtistId = createId("artist");
  const lobaArtistId = createId("artist");
  const koffyArtistId = createId("artist");

  await pool.query(
    `
      INSERT INTO artists (id, name, kind, created_at, updated_at)
      VALUES
        ($1, 'Akherahim', 'person', NOW(), NOW()),
        ($2, 'Loba', 'person', NOW(), NOW()),
        ($3, 'Koffy', 'person', NOW(), NOW())
    `,
    [akherahimArtistId, lobaArtistId, koffyArtistId]
  );

  const contributorAuthorId = createId("contrib");
  const contributorComposerId = createId("contrib");
  const contributorPerformerId = createId("contrib");

  await pool.query(
    `
      INSERT INTO contributors (id, artist_id, display_name, contributor_type, ipi, pro_society, created_at)
      VALUES
        ($1, $2, 'Akherahim', 'author', '', 'SACEM', NOW()),
        ($3, $4, 'Loba', 'composer', '', 'SACEM', NOW()),
        ($5, $6, 'Koffy', 'performer', '', '', NOW())
    `,
    [contributorAuthorId, akherahimArtistId, contributorComposerId, lobaArtistId, contributorPerformerId, koffyArtistId]
  );

  const work1Id = createId("work");
  const work2Id = createId("work");
  const work3Id = createId("work");

  await pool.query(
    `
      INSERT INTO works (id, title, primary_artist_id, work_type, status, society, society_reference, iswc, release_date, notes, created_by_user_id, created_at, updated_at)
      VALUES
        ($1, 'Lumière', $2, 'musical', 'submitted', 'SACEM', 'SAC-2026-04728', 'T-123.456.789-Z', '2026-03-09', 'Déclaration en cours de traitement', $3, NOW(), NOW()),
        ($4, 'Afro Nuit', $2, 'musical', 'accepted', 'SCPP', 'SCPP-2026-1202', '', '2026-02-12', 'Master déclaré droits voisins', $3, NOW(), NOW()),
        ($5, 'Minuit Doré', $6, 'audiovisual', 'review', 'SACD', '', '', '2026-01-28', 'Œuvre à valider avant soumission', $3, NOW(), NOW())
    `,
    [work1Id, akherahimArtistId, managerId, work2Id, work3Id, lobaArtistId]
  );

  const recording1Id = createId("rec");
  const recording2Id = createId("rec");
  const recording3Id = createId("rec");

  await pool.query(
    `
      INSERT INTO recordings (id, work_id, title, version_name, isrc, recording_type, release_date, label_name, distributor, notes, created_at, updated_at)
      VALUES
        ($1, $2, 'Lumière', 'Single', 'FR-9W1-26-00001', 'master', '2026-03-09', 'Akherahim Records', 'Believe', '', NOW(), NOW()),
        ($3, $4, 'Afro Nuit', 'Original Mix', 'FR-9W1-26-00002', 'master', '2026-02-12', 'Akherahim Records', 'TuneCore', '', NOW(), NOW()),
        ($5, $6, 'Minuit Doré', 'Live Session', 'FR-9W1-26-00003', 'live', '2026-01-28', 'Akherahim Records', 'DistroKid', '', NOW(), NOW())
    `,
    [recording1Id, work1Id, recording2Id, work2Id, recording3Id, work3Id]
  );

  await pool.query(
    `
      INSERT INTO splits (id, work_id, recording_id, contributor_id, role, rights_scope, percentage, created_at)
      VALUES
        ($1, $2, NULL, $3, 'Auteur', 'publishing', 50.00, NOW()),
        ($4, $2, NULL, $5, 'Compositeur', 'publishing', 50.00, NOW()),
        ($6, NULL, $7, $8, 'Interprète', 'master', 40.00, NOW())
    `,
    [
      createId("split"),
      work1Id,
      contributorAuthorId,
      createId("split"),
      contributorComposerId,
      createId("split"),
      recording2Id,
      contributorPerformerId
    ]
  );

  await pool.query(
    `
      INSERT INTO work_submissions (id, work_id, target_org, status, reference, submitted_at, notes, created_at)
      VALUES
        ($1, $2, 'SACEM', 'submitted', 'SAC-2026-04728', NOW(), 'Attente retour organisme', NOW()),
        ($3, $4, 'SCPP', 'accepted', 'SCPP-2026-1202', NOW(), 'Accepté', NOW())
    `,
    [createId("submission"), work1Id, createId("submission"), work2Id]
  );

  const contract1Id = createId("contract");
  const contract2Id = createId("contract");

  await pool.query(
    `
      INSERT INTO contracts (id, artist_id, title, contract_type, template_name, template_version, status, rights_summary, variables_json, signed_file_url, deadline_date, created_by_user_id, created_at, updated_at)
      VALUES
        ($1, $2, 'Cession de droits Koffy', 'Cession de droits', 'cession_standard', 2, 'pending_signature', 'Master non exclusif', '{"artist":"Koffy"}', '', '2026-03-25', $3, NOW(), NOW()),
        ($4, $5, 'Contrat édition Loba', 'Contrat d''édition', 'edition_standard', 1, 'signed', 'Edition monde', '{"artist":"Loba"}', 'https://example.com/contracts/loba-signed.pdf', '2026-03-30', $3, NOW(), NOW())
    `,
    [contract1Id, koffyArtistId, managerId, contract2Id, lobaArtistId]
  );

  await pool.query(
    `
      INSERT INTO campaigns (id, release_title, launch_date, objective, channels, budget, status, dsp_delivery_status, checklist_json, created_by_user_id, created_at, updated_at)
      VALUES
        ($1, 'Lumière', '2026-04-15', 'Pré-save + teaser', 'Instagram, TikTok, Facebook', 1800, 'scheduled', 'pending', '["D-30 teaser","D-15 pre-save","J release","J+7 recap"]', $2, NOW(), NOW())
    `,
    [createId("campaign"), managerId]
  );

  await pool.query(
    `
      INSERT INTO grants (id, name, organization, amount, deadline, status, eligibility, requested_amount, awarded_amount, score, checklist_json, created_by_user_id, created_at, updated_at)
      VALUES
        ($1, 'Aide à la structuration', 'CNM', 15000, '2026-05-30', 'identified', 'Labels et producteurs structurants', 15000, 0, 88, '["KBIS","Budget prévisionnel","Plan de développement"]', $2, NOW(), NOW()),
        ($3, 'Aide phonographique', 'SACEM', 5000, '2026-04-21', 'drafting', 'Projet francophone', 5000, 0, 74, '["Master final","Plan promo","Biographie"]', $2, NOW(), NOW())
    `,
    [createId("grant"), managerId, createId("grant")]
  );

  await pool.query(
    `
      INSERT INTO tasks (id, title, category, priority, status, due_date, owner_user_id, related_type, related_id, recommendation, source, created_at, updated_at)
      VALUES
        ($1, 'Relancer Koffy pour signature', 'contract', 'high', 'open', '2026-03-25', $2, 'contract', $3, 'Envoyer une relance et proposer un créneau de call', 'agent', NOW(), NOW()),
        ($4, 'Compléter le dossier CNM', 'grant', 'urgent', 'in_progress', '2026-05-10', $2, 'grant', '', 'Prioriser budget et plan de structuration', 'agent', NOW(), NOW()),
        ($5, 'Valider les assets D-15 de Lumière', 'marketing', 'medium', 'open', '2026-04-01', $6, 'campaign', '', 'Vérifier formats TikTok/Reels et miniature Spotify Canvas', 'agent', NOW(), NOW())
    `,
    [createId("task"), managerId, contract1Id, createId("task"), createId("task"), assistantId]
  );

  await pool.query(
    `
      INSERT INTO claims (id, recording_id, platform, source_url, evidence_json, qualification, status, responsible_user_id, next_action, detected_at, created_at)
      VALUES
        ($1, $2, 'YouTube', 'https://youtube.example/video-1', '{"proof":"fingerprint-match"}', 'review', 'open', $3, 'Vérifier si usage promotionnel autorisé', NOW(), NOW()),
        ($4, $5, 'TikTok', 'https://tiktok.example/video-9', '{"proof":"ugc-sound-id"}', 'unauthorized', 'investigating', $3, 'Préparer prise de contact / takedown', NOW(), NOW())
    `,
    [createId("claim"), recording2Id, managerId, createId("claim"), recording1Id]
  );

  await pool.query(
    `
      INSERT INTO royalty_entries (id, work_id, recording_id, platform, territory, period_start, period_end, expected_amount, received_amount, currency, status, created_at)
      VALUES
        ($1, $2, $3, 'Spotify', 'FR', '2026-02-01', '2026-02-28', 1450.00, 1230.00, 'EUR', 'partial', NOW()),
        ($4, $5, $6, 'YouTube', 'Worldwide', '2026-02-01', '2026-02-28', 980.00, 980.00, 'EUR', 'reconciled', NOW())
    `,
    [createId("royalty"), work1Id, recording1Id, createId("royalty"), work2Id, recording2Id]
  );

  await pool.query(
    `
      INSERT INTO activities (id, type, color, title, detail, occurred_at)
      VALUES
        ($1, 'declaration', '#c9a84c', 'Lumière soumis à la SACEM', 'Référence SAC-2026-04728', NOW() - INTERVAL '12 minutes'),
        ($2, 'tracking', '#7c5cbf', 'Usage détecté sur YouTube', 'Afro Nuit · qualification à vérifier', NOW() - INTERVAL '1 hour'),
        ($3, 'contract', '#1d9e75', 'Contrat envoyé à Koffy', 'Cession de droits · signature en attente', NOW() - INTERVAL '3 hours'),
        ($4, 'grant', '#3b8bd4', 'Aide CNM identifiée', 'Pipeline financement mis à jour', NOW() - INTERVAL '5 hours'),
        ($5, 'task', '#9b7de0', 'Task IA créée', 'Relance contrat priorisée', NOW() - INTERVAL '6 hours')
    `,
    [createId("activity"), createId("activity"), createId("activity"), createId("activity"), createId("activity")]
  );
}

module.exports = {
  seedApp
};
