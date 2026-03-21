const { createTask } = require("./repository");

const LABELS = {
  fr: {
    sectionNames: {
      dashboard: "dashboard",
      works: "catalogue publishing",
      recordings: "catalogue masters",
      tasks: "centre de taches",
      contracts: "contrats",
      marketing: "marketing",
      grants: "subventions",
      claims: "claims",
      finance: "finance"
    },
    greetingName: "ARIA",
    summaryTitle: "Etat actuel",
    suggestionTitle: "Actions recommandees",
    userPromptLabel: "Demande",
    taskCreated: "J'ai cree une tache de suivi reliee a votre demande.",
    taskNotCreated: "Je peux transformer cette recommandation en tache si vous le souhaitez.",
    fallback: "Je peux resumer le contexte courant, signaler les priorites et proposer des actions concretement executables.",
    priorities: "Priorites",
    riskWord: "Risque",
    recommendationWord: "Recommandation"
  },
  en: {
    sectionNames: {
      dashboard: "dashboard",
      works: "publishing catalog",
      recordings: "master catalog",
      tasks: "task center",
      contracts: "contracts",
      marketing: "marketing",
      grants: "grants",
      claims: "claims",
      finance: "finance"
    },
    greetingName: "ARIA",
    summaryTitle: "Current state",
    suggestionTitle: "Recommended actions",
    userPromptLabel: "Request",
    taskCreated: "I created a follow-up task linked to your request.",
    taskNotCreated: "I can convert this recommendation into a task if needed.",
    fallback: "I can summarize the current context, highlight priorities, and suggest concrete next actions.",
    priorities: "Priorities",
    riskWord: "Risk",
    recommendationWord: "Recommendation"
  }
};

function normalizeLocale(locale) {
  return locale === "en" ? "en" : "fr";
}

function getText(locale) {
  return LABELS[normalizeLocale(locale)];
}

function localizeRole(role, locale) {
  if (locale === "en") {
    return role;
  }

  const map = {
    admin: "admin",
    manager: "manager",
    assistant: "assistant"
  };
  return map[role] || role;
}

function summarizeSection(section, dashboard, locale) {
  const t = getText(locale);
  switch (section) {
    case "works":
      return locale === "en"
        ? `${dashboard.works.length} works in catalog, ${dashboard.works.filter((item) => item.status === "submitted").length} submitted, ${dashboard.works.filter((item) => item.status === "review").length} awaiting validation.`
        : `${dashboard.works.length} oeuvres au catalogue, ${dashboard.works.filter((item) => item.status === "submitted").length} soumises, ${dashboard.works.filter((item) => item.status === "review").length} a valider.`;
    case "recordings":
      return locale === "en"
        ? `${dashboard.recordings.length} recordings, ${dashboard.recordings.filter((item) => item.isrc).length} already have an ISRC, ${dashboard.recordings.filter((item) => !item.isrc).length} still need metadata cleanup.`
        : `${dashboard.recordings.length} enregistrements, ${dashboard.recordings.filter((item) => item.isrc).length} ont deja un ISRC, ${dashboard.recordings.filter((item) => !item.isrc).length} demandent encore un nettoyage metadata.`;
    case "tasks":
      return locale === "en"
        ? `${dashboard.kpis.openTasks} tasks are open, including ${dashboard.tasks.filter((item) => item.priority === "urgent").length} urgent ones.`
        : `${dashboard.kpis.openTasks} taches sont ouvertes, dont ${dashboard.tasks.filter((item) => item.priority === "urgent").length} urgentes.`;
    case "contracts":
      return locale === "en"
        ? `${dashboard.contracts.length} contracts tracked, ${dashboard.contracts.filter((item) => item.status === "pending_signature").length} waiting for signature.`
        : `${dashboard.contracts.length} contrats suivis, ${dashboard.contracts.filter((item) => item.status === "pending_signature").length} en attente de signature.`;
    case "marketing":
      return locale === "en"
        ? `${dashboard.campaigns.length} campaigns, ${dashboard.campaigns.filter((item) => item.dsp_delivery_status === "pending").length} still pending DSP delivery.`
        : `${dashboard.campaigns.length} campagnes, ${dashboard.campaigns.filter((item) => item.dsp_delivery_status === "pending").length} encore en attente de livraison DSP.`;
    case "grants":
      return locale === "en"
        ? `${dashboard.grants.length} grants in pipeline for ${Number(dashboard.kpis.grantPipelineValue || 0).toFixed(0)} EUR potential value.`
        : `${dashboard.grants.length} aides dans le pipeline pour ${Number(dashboard.kpis.grantPipelineValue || 0).toFixed(0)} EUR de potentiel.`;
    case "claims":
      return locale === "en"
        ? `${dashboard.claims.length} claims tracked, ${dashboard.claims.filter((item) => item.qualification === "unauthorized").length} potentially unauthorized.`
        : `${dashboard.claims.length} claims suivis, ${dashboard.claims.filter((item) => item.qualification === "unauthorized").length} potentiellement non autorises.`;
    case "finance":
      return locale === "en"
        ? `Expected royalties: ${Number(dashboard.kpis.expectedRoyalties || 0).toFixed(2)} EUR, received: ${Number(dashboard.kpis.receivedRoyalties || 0).toFixed(2)} EUR.`
        : `Royalties attendues: ${Number(dashboard.kpis.expectedRoyalties || 0).toFixed(2)} EUR, recues: ${Number(dashboard.kpis.receivedRoyalties || 0).toFixed(2)} EUR.`;
    default:
      return locale === "en"
        ? `The label currently tracks ${dashboard.works.length} works, ${dashboard.recordings.length} recordings, ${dashboard.contracts.length} contracts, ${dashboard.grants.length} grants, and ${dashboard.kpis.openTasks} open tasks.`
        : `Le label suit actuellement ${dashboard.works.length} oeuvres, ${dashboard.recordings.length} enregistrements, ${dashboard.contracts.length} contrats, ${dashboard.grants.length} aides et ${dashboard.kpis.openTasks} taches ouvertes.`;
  }
}

function buildRecommendations(section, dashboard, locale) {
  if (locale === "en") {
    const recs = [];
    if (dashboard.tasks.some((item) => item.priority === "urgent")) {
      recs.push("Urgent tasks should be reviewed first to avoid deadline slippage.");
    }
    if (dashboard.contracts.some((item) => item.status === "pending_signature")) {
      recs.push("Follow up on pending signatures and schedule reminders before deadline.");
    }
    if (dashboard.claims.some((item) => item.qualification === "unauthorized")) {
      recs.push("Review unauthorized claims and assign a next enforcement step.");
    }
    if (section === "grants" && dashboard.grants.length > 0) {
      recs.push("Focus on the highest scoring grant application and complete the checklist first.");
    }
    return recs.slice(0, 3);
  }

  const recs = [];
  if (dashboard.tasks.some((item) => item.priority === "urgent")) {
    recs.push("Traiter d'abord les taches urgentes pour eviter les glissements d'echeance.");
  }
  if (dashboard.contracts.some((item) => item.status === "pending_signature")) {
    recs.push("Relancer les signatures en attente et poser des rappels avant date limite.");
  }
  if (dashboard.claims.some((item) => item.qualification === "unauthorized")) {
    recs.push("Qualifier les claims non autorises et attribuer une action de recouvrement.");
  }
  if (section === "grants" && dashboard.grants.length > 0) {
    recs.push("Prioriser l'aide au meilleur score et terminer sa checklist documentaire en premier.");
  }
  return recs.slice(0, 3);
}

function maybeNeedTask(message, locale) {
  const input = String(message || "").toLowerCase();
  const createKeywords = locale === "en"
    ? ["create task", "follow up", "remind", "deadline", "priority"]
    : ["cree une tache", "creer une tache", "relance", "rappel", "echeance", "priorite"];

  return createKeywords.some((keyword) => input.includes(keyword));
}

async function generateCopilotReply({ db, actorUser, dashboard, locale, section, contextEntity, history, message }) {
  const lang = normalizeLocale(locale);
  const t = getText(lang);
  const sectionName = t.sectionNames[section] || t.sectionNames.dashboard;
  const summary = summarizeSection(section, dashboard, lang);
  const recommendations = buildRecommendations(section, dashboard, lang);
  const recentContext = history.slice(-4).map((item) => item.content).filter(Boolean).join(" | ");

  // Charger profil société et mémoires
  const [companyResult, memoriesResult] = await Promise.all([
    db.query("SELECT * FROM company_profile WHERE id = 1 LIMIT 1"),
    db.query("SELECT title, content, category FROM memory_entries ORDER BY updated_at DESC LIMIT 20")
  ]);
  const company = companyResult.rows[0] || {};
  const memories = memoriesResult.rows;

  // Charger les compétences agent actives (agent_skills)
  let agentSkills = [];
  try {
    const skillsResult = await db.query("SELECT name, slug, enabled FROM agent_skills WHERE enabled = true ORDER BY name ASC");
    agentSkills = skillsResult.rows;
  } catch (_e) {
    // Table agent_skills peut ne pas encore exister — on continue sans erreur
  }

  // Compétence universelle : Promotion musicale (ARIA Promo)
  const promoSkillBlock = lang === "en"
    ? `You are also an expert music promotion agent. You can:
- Analyze and target contacts (radios, TV, blogs, playlists, influencers)
- Write personalized promotion emails (pitch, follow-up, thank you)
- Create multi-channel campaigns (email, social media, press)
- Advise on release strategy (timing, platforms, budget)
- Generate promotional copy adapted to each platform
- Search media contacts by genre, geographic area and reach
Adapt your answers to the label and artist context.`
    : `Tu es aussi un agent de promotion musicale expert. Tu peux :
- Analyser et cibler les contacts (radios, TV, blogs, playlists, influenceurs)
- Rédiger des emails de promotion personnalisés (pitch, relance, remerciement)
- Créer des campagnes multi-canal (email, réseaux sociaux, presse)
- Conseiller sur la stratégie de sortie (timing, plateformes, budget)
- Générer des textes promotionnels adaptés à chaque plateforme
- Rechercher des contacts médias par genre, zone géographique et reach
Adapte tes réponses au contexte du label et de l'artiste concerné.`;

  const activeSkillsLine = agentSkills.length > 0
    ? (lang === "en"
      ? `Active agent skills: ${agentSkills.map(s => s.name).join(", ")}.`
      : `Compétences agent actives: ${agentSkills.map(s => s.name).join(", ")}.`)
    : "";

  let taskCreated = null;
  if (maybeNeedTask(message, lang)) {
    taskCreated = await createTask(db, actorUser.id, {
      title: lang === "en" ? `Copilot follow-up: ${sectionName}` : `Suivi copilote: ${sectionName}`,
      category: section === "finance" ? "finance" : section === "claims" ? "claim" : section === "grants" ? "grant" : section === "marketing" ? "marketing" : section === "contracts" ? "contract" : "ops",
      priority: "medium",
      status: "open",
      dueDate: null,
      relatedType: contextEntity?.type || section || "",
      relatedId: contextEntity?.id || "",
      recommendation: message,
      source: "agent"
    });
  }

  const contextLine = contextEntity && contextEntity.id
    ? (lang === "en"
        ? `Focused context: ${contextEntity.type} ${contextEntity.id}.`
        : `Contexte cible: ${contextEntity.type} ${contextEntity.id}.`)
    : "";

  const requestLine = message
    ? `${t.userPromptLabel}: ${message}`
    : t.fallback;

  const historyLine = recentContext
    ? (lang === "en"
        ? `Recent conversation context: ${recentContext}.`
        : `Contexte recent de conversation: ${recentContext}.`)
    : "";

  const recommendationsBlock = recommendations.length > 0
    ? `${t.suggestionTitle}:\n- ${recommendations.join("\n- ")}`
    : `${t.suggestionTitle}:\n- ${lang === "en" ? "No blocking risk identified right now." : "Pas de blocage critique identifie pour le moment."}`;

  const taskLine = taskCreated
    ? `${t.taskCreated} (${taskCreated})`
    : t.taskNotCreated;

  const companyLine = company.name
    ? (lang === "en"
      ? `Label company: ${company.name}${company.siret ? " (SIRET: " + company.siret + ")" : ""}.`
      : `Société label: ${company.name}${company.siret ? " (SIRET: " + company.siret + ")" : ""}.`)
    : "";

  const memoriesLine = memories.length > 0
    ? (lang === "en"
      ? `Memorized context (${memories.length} entries): ${memories.slice(0, 5).map(m => m.title + ": " + m.content.substring(0, 80)).join(" | ")}.`
      : `Contexte mémorisé (${memories.length} entrées): ${memories.slice(0, 5).map(m => m.title + ": " + m.content.substring(0, 80)).join(" | ")}.`)
    : "";

  return {
    reply: [
      `${t.greetingName} · ${t.summaryTitle}`,
      summary,
      companyLine,
      memoriesLine,
      promoSkillBlock,
      activeSkillsLine,
      contextLine,
      requestLine,
      historyLine,
      recommendationsBlock,
      taskLine,
      lang === "en"
        ? `Current user role: ${localizeRole(actorUser.role, lang)}.`
        : `Role utilisateur courant: ${localizeRole(actorUser.role, lang)}.`
    ]
      .filter(Boolean)
      .join("\n\n"),
    taskCreatedId: taskCreated
  };
}

module.exports = {
  generateCopilotReply,
  normalizeLocale
};
