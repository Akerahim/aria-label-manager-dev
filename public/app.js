const MODULES = {
  work: {
    title: { fr: "Nouvelle oeuvre", en: "New work" },
    color: "#A67C2E",
    desc: {
      fr: "Creer une oeuvre publishing avec etat metier, organisme cible, reference de soumission et pieces jointes.",
      en: "Create a publishing work with workflow state, target society, submission reference, and attachments."
    },
    features: {
      fr: [
        "Etats: draft, review, submitted, accepted, rejected",
        "Separation publishing / master",
        "Support SACEM, SACD, SCPP, SPPF",
        "Creation automatique de taches de validation"
      ],
      en: [
        "States: draft, review, submitted, accepted, rejected",
        "Publishing / master separation",
        "SACEM, SACD, SCPP, SPPF support",
        "Automatic validation task creation"
      ]
    },
    endpoint: "/api/works",
    submitLabel: { fr: "Creer l'oeuvre", en: "Create work" },
    fields: [
      { name: "title", labelKey: "forms.work.title", type: "text", required: true },
      { name: "artistName", labelKey: "forms.work.artistName", type: "text", required: true },
      { name: "workType", labelKey: "forms.work.workType", type: "select", required: true, options: ["musical", "audiovisual"] },
      { name: "status", labelKey: "forms.work.status", type: "select", required: true, options: ["draft", "review", "submitted", "accepted", "rejected"] },
      { name: "society", labelKey: "forms.work.society", type: "select", required: true, options: ["SACEM", "SACD", "SCPP", "SPPF"] },
      { name: "societyReference", labelKey: "forms.work.societyReference", type: "text" },
      { name: "iswc", labelKey: "forms.work.iswc", type: "text" },
      { name: "releaseDate", labelKey: "forms.work.releaseDate", type: "date" },
      { name: "publishingShare", labelKey: "forms.work.publishingShare", type: "number", required: true, attributes: { min: 0, max: 100, step: 0.01 } },
      { name: "attachmentUrl", labelKey: "forms.work.attachmentUrl", type: "url" },
      { name: "attachmentName", labelKey: "forms.work.attachmentName", type: "text" },
      { name: "notes", labelKey: "forms.common.notes", type: "textarea", full: true }
    ]
  },
  recording: {
    title: { fr: "Nouvel enregistrement", en: "New recording" },
    color: "#B04898",
    desc: {
      fr: "Creer un master distinct de l'oeuvre, avec ISRC, version, distributeur et lien au catalogue publishing.",
      en: "Create a master distinct from the work, with ISRC, version, distributor, and publishing link."
    },
    features: {
      fr: [
        "Lien optionnel vers une oeuvre",
        "ISRC et versioning",
        "Typologie master/live/remix/acoustic"
      ],
      en: [
        "Optional link to a work",
        "ISRC and versioning",
        "master/live/remix/acoustic types"
      ]
    },
    endpoint: "/api/recordings",
    submitLabel: { fr: "Creer le master", en: "Create recording" },
    fields: [
      { name: "workId", labelKey: "forms.recording.workId", type: "dynamic-select", optionSource: "works", emptyLabelKey: "forms.dynamic.noneWork" },
      { name: "title", labelKey: "forms.recording.title", type: "text", required: true },
      { name: "versionName", labelKey: "forms.recording.versionName", type: "text" },
      { name: "isrc", labelKey: "forms.recording.isrc", type: "text" },
      { name: "recordingType", labelKey: "forms.recording.recordingType", type: "select", required: true, options: ["master", "live", "remix", "acoustic"] },
      { name: "releaseDate", labelKey: "forms.recording.releaseDate", type: "date" },
      { name: "labelName", labelKey: "forms.recording.labelName", type: "text" },
      { name: "distributor", labelKey: "forms.recording.distributor", type: "text" },
      { name: "notes", labelKey: "forms.common.notes", type: "textarea", full: true }
    ]
  },
  task: {
    title: { fr: "Nouvelle tache agentique", en: "New agent task" },
    color: "#6B48B8",
    desc: {
      fr: "Creer une tache actionnable reliee au catalogue, a un contrat, a une aide ou a un claim.",
      en: "Create an actionable task linked to catalog, contract, grant, or claim work."
    },
    features: {
      fr: [
        "Priorites et echeances",
        "Source manuelle ou agent",
        "Rattachement a une entite metier"
      ],
      en: [
        "Priorities and deadlines",
        "Manual or agent source",
        "Linked to a business entity"
      ]
    },
    endpoint: "/api/tasks",
    submitLabel: { fr: "Creer la tache", en: "Create task" },
    fields: [
      { name: "title", labelKey: "forms.task.title", type: "text", required: true },
      { name: "category", labelKey: "forms.task.category", type: "select", required: true, options: ["catalogue", "contract", "marketing", "grant", "claim", "finance", "ops"] },
      { name: "priority", labelKey: "forms.task.priority", type: "select", required: true, options: ["low", "medium", "high", "urgent"] },
      { name: "status", labelKey: "forms.task.status", type: "select", required: true, options: ["open", "in_progress", "done", "blocked"] },
      { name: "dueDate", labelKey: "forms.task.dueDate", type: "date" },
      { name: "relatedType", labelKey: "forms.task.relatedType", type: "text" },
      { name: "relatedId", labelKey: "forms.task.relatedId", type: "text" },
      { name: "source", labelKey: "forms.task.source", type: "select", required: true, options: ["manual", "agent"] },
      { name: "recommendation", labelKey: "forms.task.recommendation", type: "textarea", full: true }
    ]
  },
  contract: {
    title: { fr: "Nouveau contrat", en: "New contract" },
    color: "#1A7A5E",
    desc: {
      fr: "Creer un contrat avec type, template versionne, statut de signature et resume des droits.",
      en: "Create a contract with type, versioned template, signature status, and rights summary."
    },
    features: {
      fr: [
        "Statuts de negociation et signature",
        "Template et version",
        "Tache de suivi generee automatiquement"
      ],
      en: [
        "Negotiation and signature states",
        "Template and version",
        "Automatic follow-up task"
      ]
    },
    endpoint: "/api/contracts",
    submitLabel: { fr: "Creer le contrat", en: "Create contract" },
    fields: [
      { name: "title", labelKey: "forms.contract.title", type: "text", required: true },
      { name: "artistName", labelKey: "forms.contract.artistName", type: "text", required: true },
      { name: "contractType", labelKey: "forms.contract.contractType", type: "select", required: true, options: ["Contrat d'édition", "Cession de droits", "Licence sync", "Licence master"] },
      { name: "templateName", labelKey: "forms.contract.templateName", type: "text" },
      { name: "templateVersion", labelKey: "forms.contract.templateVersion", type: "number", attributes: { min: 1, max: 99, step: 1 } },
      { name: "status", labelKey: "forms.contract.status", type: "select", required: true, options: ["draft", "review", "sent", "pending_signature", "signed", "expired", "rejected"] },
      { name: "deadlineDate", labelKey: "forms.contract.deadlineDate", type: "date" },
      { name: "rightsSummary", labelKey: "forms.contract.rightsSummary", type: "textarea", full: true, required: true },
      { name: "variables", labelKey: "forms.contract.variables", type: "textarea", full: true }
    ]
  },
  campaign: {
    title: { fr: "Nouvelle campagne", en: "New campaign" },
    color: "#C44B30",
    desc: {
      fr: "Planifier une campagne avec budget, canaux, statut DSP et checklist release.",
      en: "Plan a campaign with budget, channels, DSP status, and release checklist."
    },
    features: {
      fr: [
        "Roadmap D-30 / D-15 / J / J+7",
        "Budget et canaux",
        "Suivi DSP delivery"
      ],
      en: [
        "D-30 / D-15 / D / D+7 roadmap",
        "Budget and channels",
        "DSP delivery tracking"
      ]
    },
    endpoint: "/api/campaigns",
    submitLabel: { fr: "Creer la campagne", en: "Create campaign" },
    fields: [
      { name: "releaseTitle", labelKey: "forms.campaign.releaseTitle", type: "text", required: true },
      { name: "launchDate", labelKey: "forms.campaign.launchDate", type: "date", required: true },
      { name: "objective", labelKey: "forms.campaign.objective", type: "text", required: true },
      { name: "channels", labelKey: "forms.campaign.channels", type: "text", required: true },
      { name: "budget", labelKey: "forms.campaign.budget", type: "number", required: true, attributes: { min: 0, step: 0.01 } },
      { name: "status", labelKey: "forms.campaign.status", type: "select", required: true, options: ["draft", "scheduled", "active", "completed"] },
      { name: "dspDeliveryStatus", labelKey: "forms.campaign.dspDeliveryStatus", type: "select", required: true, options: ["pending", "delivered", "validated"] }
    ]
  },
  grant: {
    title: { fr: "Nouvelle aide", en: "New grant" },
    color: "#2A63A8",
    desc: {
      fr: "Ajouter une opportunite de financement avec score, checklist et montants.",
      en: "Add a funding opportunity with score, checklist, and amounts."
    },
    features: {
      fr: [
        "Score d'eligibilite",
        "Montant demande / obtenu",
        "Checklist documentaire et tache associee"
      ],
      en: [
        "Eligibility score",
        "Requested / awarded amount",
        "Checklist and linked task"
      ]
    },
    endpoint: "/api/grants",
    submitLabel: { fr: "Creer l'aide", en: "Create grant" },
    fields: [
      { name: "name", labelKey: "forms.grant.name", type: "text", required: true },
      { name: "organization", labelKey: "forms.grant.organization", type: "text", required: true },
      { name: "amount", labelKey: "forms.grant.amount", type: "number", required: true, attributes: { min: 0, step: 0.01 } },
      { name: "deadline", labelKey: "forms.grant.deadline", type: "date", required: true },
      { name: "status", labelKey: "forms.grant.status", type: "select", required: true, options: ["identified", "drafting", "submitted", "won", "lost"] },
      { name: "requestedAmount", labelKey: "forms.grant.requestedAmount", type: "number", required: true, attributes: { min: 0, step: 0.01 } },
      { name: "awardedAmount", labelKey: "forms.grant.awardedAmount", type: "number", required: true, attributes: { min: 0, step: 0.01 } },
      { name: "score", labelKey: "forms.grant.score", type: "number", required: true, attributes: { min: 0, max: 100, step: 1 } },
      { name: "eligibility", labelKey: "forms.grant.eligibility", type: "textarea", full: true, required: true },
      { name: "checklist", labelKey: "forms.grant.checklist", type: "textarea", full: true }
    ]
  },
  claim: {
    title: { fr: "Nouveau claim", en: "New claim" },
    color: "#6B48B8",
    desc: {
      fr: "Qualifier un usage detecte, assigner une action et lancer une investigation si besoin.",
      en: "Qualify a detected usage, assign an action, and start an investigation when needed."
    },
    features: {
      fr: [
        "Authorized / unauthorized / review",
        "Source URL et preuve",
        "Tache de suivi auto-generee"
      ],
      en: [
        "Authorized / unauthorized / review",
        "Source URL and evidence",
        "Automatic follow-up task"
      ]
    },
    endpoint: "/api/claims",
    submitLabel: { fr: "Creer le claim", en: "Create claim" },
    fields: [
      { name: "recordingId", labelKey: "forms.claim.recordingId", type: "dynamic-select", optionSource: "recordings", emptyLabelKey: "forms.dynamic.noneRecording" },
      { name: "platform", labelKey: "forms.claim.platform", type: "select", required: true, options: ["YouTube", "TikTok", "Instagram", "Facebook", "Spotify"] },
      { name: "sourceUrl", labelKey: "forms.claim.sourceUrl", type: "url", required: true },
      { name: "qualification", labelKey: "forms.claim.qualification", type: "select", required: true, options: ["authorized", "unauthorized", "review"] },
      { name: "status", labelKey: "forms.claim.status", type: "select", required: true, options: ["open", "investigating", "resolved"] },
      { name: "evidence", labelKey: "forms.claim.evidence", type: "text" },
      { name: "nextAction", labelKey: "forms.claim.nextAction", type: "textarea", full: true, required: true }
    ]
  },
  finance: {
    title: { fr: "Nouvelle ligne finance", en: "New finance entry" },
    color: "#299B8F",
    desc: {
      fr: "Comparer royalties attendues et recues par oeuvre, master, plateforme et territoire.",
      en: "Compare expected and received royalties by work, master, platform, and territory."
    },
    features: {
      fr: [
        "Periode de reporting",
        "Expected vs received",
        "Reconciliation progressive"
      ],
      en: [
        "Reporting period",
        "Expected vs received",
        "Progressive reconciliation"
      ]
    },
    endpoint: "/api/finance",
    submitLabel: { fr: "Creer la ligne", en: "Create entry" },
    fields: [
      { name: "workId", labelKey: "forms.finance.workId", type: "dynamic-select", optionSource: "works", emptyLabelKey: "forms.dynamic.noneWork" },
      { name: "recordingId", labelKey: "forms.finance.recordingId", type: "dynamic-select", optionSource: "recordings", emptyLabelKey: "forms.dynamic.noneRecording" },
      { name: "platform", labelKey: "forms.finance.platform", type: "text", required: true },
      { name: "territory", labelKey: "forms.finance.territory", type: "text", required: true },
      { name: "periodStart", labelKey: "forms.finance.periodStart", type: "date", required: true },
      { name: "periodEnd", labelKey: "forms.finance.periodEnd", type: "date", required: true },
      { name: "expectedAmount", labelKey: "forms.finance.expectedAmount", type: "number", required: true, attributes: { min: 0, step: 0.01 } },
      { name: "receivedAmount", labelKey: "forms.finance.receivedAmount", type: "number", required: true, attributes: { min: 0, step: 0.01 } },
      { name: "currency", labelKey: "forms.finance.currency", type: "text", required: true },
      { name: "status", labelKey: "forms.finance.status", type: "select", required: true, options: ["expected", "partial", "paid", "reconciled"] }
    ]
  },
  settings: {
    title: { fr: "Parametres label", en: "Label settings" },
    color: "#6B48B8",
    desc: {
      fr: "Modifier les metadonnees d'entete du label. Reserve aux roles manager/admin.",
      en: "Update label header metadata. Restricted to manager/admin roles."
    },
    features: {
      fr: [
        "Manager affiche",
        "Statut agent",
        "Modele affiche",
        "Banniere de mode"
      ],
      en: [
        "Displayed manager",
        "Agent status",
        "Displayed model",
        "Mode banner"
      ]
    },
    endpoint: "/api/settings",
    submitLabel: { fr: "Enregistrer", en: "Save" },
    roles: ["admin", "manager"],
    fields: [
      { name: "manager", labelKey: "forms.settings.manager", type: "text", required: true },
      { name: "agentStatus", labelKey: "forms.settings.agentStatus", type: "text", required: true },
      { name: "model", labelKey: "forms.settings.model", type: "text", required: true },
      { name: "modeBanner", labelKey: "forms.settings.modeBanner", type: "text", required: true }
    ]
  }
};

const FORM_TRANSLATIONS = {
  fr: {
    "forms.work.title": "Titre de l'oeuvre",
    "forms.work.artistName": "Artiste principal",
    "forms.work.workType": "Type d'oeuvre",
    "forms.work.status": "Statut",
    "forms.work.society": "Organisme",
    "forms.work.societyReference": "Reference organisme",
    "forms.work.iswc": "ISWC",
    "forms.work.releaseDate": "Date de sortie",
    "forms.work.publishingShare": "Part publishing %",
    "forms.work.attachmentUrl": "URL piece jointe",
    "forms.work.attachmentName": "Nom piece jointe",
    "forms.recording.workId": "Oeuvre liee",
    "forms.recording.title": "Titre master",
    "forms.recording.versionName": "Version",
    "forms.recording.isrc": "ISRC",
    "forms.recording.recordingType": "Type",
    "forms.recording.releaseDate": "Date de sortie",
    "forms.recording.labelName": "Label",
    "forms.recording.distributor": "Distributeur",
    "forms.task.title": "Titre",
    "forms.task.category": "Categorie",
    "forms.task.priority": "Priorite",
    "forms.task.status": "Statut",
    "forms.task.dueDate": "Echeance",
    "forms.task.relatedType": "Type lie",
    "forms.task.relatedId": "ID lie",
    "forms.task.source": "Source",
    "forms.task.recommendation": "Recommandation",
    "forms.contract.title": "Titre interne",
    "forms.contract.artistName": "Partie / artiste",
    "forms.contract.contractType": "Type",
    "forms.contract.templateName": "Template",
    "forms.contract.templateVersion": "Version template",
    "forms.contract.status": "Statut",
    "forms.contract.deadlineDate": "Date limite",
    "forms.contract.rightsSummary": "Resume droits",
    "forms.contract.variables": "Variables / notes",
    "forms.campaign.releaseTitle": "Sortie",
    "forms.campaign.launchDate": "Date lancement",
    "forms.campaign.objective": "Objectif",
    "forms.campaign.channels": "Canaux",
    "forms.campaign.budget": "Budget",
    "forms.campaign.status": "Statut",
    "forms.campaign.dspDeliveryStatus": "DSP delivery",
    "forms.grant.name": "Nom",
    "forms.grant.organization": "Organisme",
    "forms.grant.amount": "Montant cible",
    "forms.grant.deadline": "Date limite",
    "forms.grant.status": "Statut",
    "forms.grant.requestedAmount": "Montant demande",
    "forms.grant.awardedAmount": "Montant obtenu",
    "forms.grant.score": "Score",
    "forms.grant.eligibility": "Eligibilite",
    "forms.grant.checklist": "Checklist",
    "forms.claim.recordingId": "Enregistrement lie",
    "forms.claim.platform": "Plateforme",
    "forms.claim.sourceUrl": "URL source",
    "forms.claim.qualification": "Qualification",
    "forms.claim.status": "Statut",
    "forms.claim.evidence": "Preuve",
    "forms.claim.nextAction": "Action suivante",
    "forms.finance.workId": "Oeuvre",
    "forms.finance.recordingId": "Enregistrement",
    "forms.finance.platform": "Plateforme",
    "forms.finance.territory": "Territoire",
    "forms.finance.periodStart": "Periode debut",
    "forms.finance.periodEnd": "Periode fin",
    "forms.finance.expectedAmount": "Attendu",
    "forms.finance.receivedAmount": "Recu",
    "forms.finance.currency": "Devise",
    "forms.finance.status": "Statut",
    "forms.settings.manager": "Manager",
    "forms.settings.agentStatus": "Statut agent",
    "forms.settings.model": "Modele affiche",
    "forms.settings.modeBanner": "Banniere mode",
    "forms.common.notes": "Notes",
    "forms.dynamic.noneWork": "Aucune oeuvre",
    "forms.dynamic.noneRecording": "Aucun enregistrement"
  },
  en: {
    "forms.work.title": "Work title",
    "forms.work.artistName": "Primary artist",
    "forms.work.workType": "Work type",
    "forms.work.status": "Status",
    "forms.work.society": "Society",
    "forms.work.societyReference": "Society reference",
    "forms.work.iswc": "ISWC",
    "forms.work.releaseDate": "Release date",
    "forms.work.publishingShare": "Publishing share %",
    "forms.work.attachmentUrl": "Attachment URL",
    "forms.work.attachmentName": "Attachment name",
    "forms.recording.workId": "Linked work",
    "forms.recording.title": "Master title",
    "forms.recording.versionName": "Version",
    "forms.recording.isrc": "ISRC",
    "forms.recording.recordingType": "Type",
    "forms.recording.releaseDate": "Release date",
    "forms.recording.labelName": "Label",
    "forms.recording.distributor": "Distributor",
    "forms.task.title": "Title",
    "forms.task.category": "Category",
    "forms.task.priority": "Priority",
    "forms.task.status": "Status",
    "forms.task.dueDate": "Due date",
    "forms.task.relatedType": "Related type",
    "forms.task.relatedId": "Related ID",
    "forms.task.source": "Source",
    "forms.task.recommendation": "Recommendation",
    "forms.contract.title": "Internal title",
    "forms.contract.artistName": "Party / artist",
    "forms.contract.contractType": "Type",
    "forms.contract.templateName": "Template",
    "forms.contract.templateVersion": "Template version",
    "forms.contract.status": "Status",
    "forms.contract.deadlineDate": "Deadline",
    "forms.contract.rightsSummary": "Rights summary",
    "forms.contract.variables": "Variables / notes",
    "forms.campaign.releaseTitle": "Release",
    "forms.campaign.launchDate": "Launch date",
    "forms.campaign.objective": "Objective",
    "forms.campaign.channels": "Channels",
    "forms.campaign.budget": "Budget",
    "forms.campaign.status": "Status",
    "forms.campaign.dspDeliveryStatus": "DSP delivery",
    "forms.grant.name": "Name",
    "forms.grant.organization": "Organization",
    "forms.grant.amount": "Target amount",
    "forms.grant.deadline": "Deadline",
    "forms.grant.status": "Status",
    "forms.grant.requestedAmount": "Requested amount",
    "forms.grant.awardedAmount": "Awarded amount",
    "forms.grant.score": "Score",
    "forms.grant.eligibility": "Eligibility",
    "forms.grant.checklist": "Checklist",
    "forms.claim.recordingId": "Linked recording",
    "forms.claim.platform": "Platform",
    "forms.claim.sourceUrl": "Source URL",
    "forms.claim.qualification": "Qualification",
    "forms.claim.status": "Status",
    "forms.claim.evidence": "Evidence",
    "forms.claim.nextAction": "Next action",
    "forms.finance.workId": "Work",
    "forms.finance.recordingId": "Recording",
    "forms.finance.platform": "Platform",
    "forms.finance.territory": "Territory",
    "forms.finance.periodStart": "Period start",
    "forms.finance.periodEnd": "Period end",
    "forms.finance.expectedAmount": "Expected",
    "forms.finance.receivedAmount": "Received",
    "forms.finance.currency": "Currency",
    "forms.finance.status": "Status",
    "forms.settings.manager": "Manager",
    "forms.settings.agentStatus": "Agent status",
    "forms.settings.model": "Displayed model",
    "forms.settings.modeBanner": "Mode banner",
    "forms.common.notes": "Notes",
    "forms.dynamic.noneWork": "No work",
    "forms.dynamic.noneRecording": "No recording"
  }
};

const VALUE_LABELS = {
  fr: {
    musical: "Musicale",
    audiovisual: "Audiovisuelle",
    draft: "Brouillon",
    review: "A valider",
    submitted: "Soumis",
    accepted: "Accepte",
    rejected: "Rejete",
    master: "Master",
    live: "Live",
    remix: "Remix",
    acoustic: "Acoustique",
    catalogue: "Catalogue",
    contract: "Contrat",
    marketing: "Marketing",
    grant: "Subvention",
    claim: "Claim",
    finance: "Finance",
    ops: "Operations",
    low: "Basse",
    medium: "Moyenne",
    high: "Haute",
    urgent: "Urgente",
    open: "Ouverte",
    in_progress: "En cours",
    done: "Terminee",
    blocked: "Bloquee",
    manual: "Manuelle",
    agent: "Agentique",
    pending_signature: "Signature en attente",
    signed: "Signe",
    expired: "Expire",
    scheduled: "Planifiee",
    active: "Active",
    completed: "Terminee",
    pending: "En attente",
    delivered: "Livre",
    validated: "Valide",
    identified: "Identifiee",
    drafting: "En redaction",
    won: "Obtenue",
    lost: "Perdue",
    authorized: "Autorise",
    unauthorized: "Non autorise",
    investigating: "Investigation",
    resolved: "Resolu",
    expected: "Attendu",
    partial: "Partiel",
    paid: "Paye",
    reconciled: "Reconcilie",
    "Contrat d'édition": "Contrat d'edition",
    "Cession de droits": "Cession de droits",
    "Licence sync": "Licence sync",
    "Licence master": "Licence master"
  },
  en: {
    musical: "Musical",
    audiovisual: "Audiovisual",
    draft: "Draft",
    review: "Needs review",
    submitted: "Submitted",
    accepted: "Accepted",
    rejected: "Rejected",
    master: "Master",
    live: "Live",
    remix: "Remix",
    acoustic: "Acoustic",
    catalogue: "Catalog",
    contract: "Contract",
    marketing: "Marketing",
    grant: "Grant",
    claim: "Claim",
    finance: "Finance",
    ops: "Operations",
    low: "Low",
    medium: "Medium",
    high: "High",
    urgent: "Urgent",
    open: "Open",
    in_progress: "In progress",
    done: "Done",
    blocked: "Blocked",
    manual: "Manual",
    agent: "Agent",
    pending_signature: "Pending signature",
    signed: "Signed",
    expired: "Expired",
    scheduled: "Scheduled",
    active: "Active",
    completed: "Completed",
    pending: "Pending",
    delivered: "Delivered",
    validated: "Validated",
    identified: "Identified",
    drafting: "Drafting",
    won: "Won",
    lost: "Lost",
    authorized: "Authorized",
    unauthorized: "Unauthorized",
    investigating: "Investigating",
    resolved: "Resolved",
    expected: "Expected",
    partial: "Partial",
    paid: "Paid",
    reconciled: "Reconciled",
    "Contrat d'édition": "Publishing agreement",
    "Cession de droits": "Rights assignment",
    "Licence sync": "Sync license",
    "Licence master": "Master license"
  }
};

const GROUP_SECTIONS = {
  dashboard: ["dashboard"],
  catalog: ["works", "recordings", "tasks", "declarations"],
  contracts: ["contracts"],
  marketing: ["marketing", "marketing-editor", "social-media", "visuals"],
  crm: ["contacts", "mailing", "invoices", "company", "memory"],
  finance: ["finance", "reports", "grants", "claims"]
};

const GROUP_LABELS = {
  dashboard: "Dashboard",
  catalog: "Catalogue",
  contracts: "Droits & Contrats",
  marketing: "Marketing",
  crm: "CRM & Contacts",
  finance: "Finance & Subventions"
};

const SOCIETIES = [
  { id: "SACEM",    name: "SACEM",    full: "Société des Auteurs, Compositeurs et Éditeurs de Musique", type: "Publishing", scope: "Œuvres musicales", color: "#1a6fb5", portal: "https://www.sacem.fr", search: "https://repertoire.sacem.fr" },
  { id: "SPPF",     name: "SPPF",     full: "Société Civile des Producteurs de Phonogrammes en France", type: "Droits voisins", scope: "Producteurs indépendants", color: "#6b3fa0", portal: "https://www.sppf.com", search: "https://www.sppf.com" },
  { id: "SCPP",     name: "SCPP",     full: "Société Civile des Producteurs Phonographiques", type: "Droits voisins", scope: "Producteurs (majors)", color: "#0f7b6c", portal: "https://www.scpp.fr", search: "https://www.scpp.fr" },
  { id: "SPEDIDAM", name: "SPEDIDAM", full: "Société de Perception et Distribution des Droits des Artistes Interprètes", type: "Droits voisins", scope: "Artistes interprètes", color: "#c0392b", portal: "https://www.spedidam.fr", search: "https://www.spedidam.fr" },
  { id: "ADAMI",    name: "ADAMI",    full: "Société pour l'Administration des Droits des Artistes et Musiciens Interprètes", type: "Droits voisins", scope: "Musiciens interprètes", color: "#e67e22", portal: "https://www.adami.fr", search: "https://www.adami.fr" },
  { id: "SACD",     name: "SACD",     full: "Société des Auteurs et Compositeurs Dramatiques", type: "Publishing", scope: "Audiovisuel / dramatique", color: "#8e44ad", portal: "https://www.sacd.fr", search: "https://www.sacd.fr" },
  { id: "ANGOA",    name: "ANGOA",    full: "Agence pour la Gestion des Droits des Œuvres Audiovisuelles", type: "Droits voisins", scope: "Œuvres audiovisuelles", color: "#27ae60", portal: "https://www.angoa.fr", search: "https://www.angoa.fr" },
  { id: "PROCIREP", name: "PROCIREP", full: "Société des Producteurs de Cinéma et Télévision", type: "Droits voisins", scope: "Producteurs ciné/TV", color: "#2980b9", portal: "https://www.procirep.fr", search: "https://www.procirep.fr" },
  { id: "CNM",      name: "CNM",      full: "Centre National de la Musique", type: "Financement", scope: "Aides & subventions musique", color: "#d35400", portal: "https://cnm.fr", search: "https://cnm.fr" }
];

const CLAUDE_CHROME_PRODUCT_URL = "https://claude.ai/chrome";
const CLAUDE_CHROME_HELP_URL = "https://support.claude.com/fr/articles/12012173-demarrage-avec-claude-dans-chrome";

// Claude in Chrome extension detection
const CHROME_EXTENSION_CONTEXT_KEY = "aria_label_manager_context";
let chromeExtensionDetected = false;
let chromeExtensionCheckInterval = null;

const state = {
  auth: null,
  csrfToken: "",
  dashboard: null,
  currentSection: "dashboard",
  currentGroup: "dashboard",
  currentModule: null,
  locale: "fr",
  theme: "dark",
  helpOpen: false,
  copilotMessages: [],
  copilotContextEntity: null,
  copilotBusy: false,
  sidebarCollapsed: false,
  openNavGroups: new Set(["dashboard","catalog","contracts","marketing","crm","finance","grants","claims","admin"]),
  copilotMode: "standard",
  copilotMenuOpen: false,
  sidebarExpanded: true
};

const els = {
  authShell: document.getElementById("auth-shell"),
  appShell: document.getElementById("app-shell"),
  loginForm: document.getElementById("login-form"),
  bootstrapForm: document.getElementById("bootstrap-form"),
  loginPanel: document.getElementById("login-panel"),
  bootstrapPanel: document.getElementById("bootstrap-panel"),
  demoCredentials: document.getElementById("demo-credentials"),
  localeFlag: document.getElementById("locale-flag"),
  localeCode: document.getElementById("locale-code"),
  localeFlagApp: document.getElementById("locale-flag-app"),
  localeCodeApp: document.getElementById("locale-code-app"),
  headerSub: document.getElementById("header-sub"),
  statusPillText: document.getElementById("status-pill-text"),
  avatar: document.getElementById("avatar"),
  heroTitle: document.getElementById("hero-title"),
  heroCopy: document.getElementById("hero-copy"),
  kpiRow: document.getElementById("kpi-row"),
  modulesGrid: document.getElementById("modules-grid"),
  agenticCompanion: document.getElementById("agentic-companion"),
  summaryStack: document.getElementById("summary-stack"),
  worksList: document.getElementById("works-list"),
  recordingsList: document.getElementById("recordings-list"),
  tasksList: document.getElementById("tasks-list"),
  contractsList: document.getElementById("contracts-list"),
  campaignsList: document.getElementById("campaigns-list"),
  grantsList: document.getElementById("grants-list"),
  claimsList: document.getElementById("claims-list"),
  financeList: document.getElementById("finance-list"),
  overlay: document.getElementById("overlay"),
  modalIcon: document.getElementById("modal-icon"),
  modalTitle: document.getElementById("modal-title"),
  modalDesc: document.getElementById("modal-desc"),
  modalFeatures: document.getElementById("modal-features"),
  moduleForm: document.getElementById("module-form"),
  toast: document.getElementById("toast"),
  tooltip: document.getElementById("tooltip"),
  tooltipTitle: document.getElementById("tooltip-title"),
  tooltipBody: document.getElementById("tooltip-body"),
  copilotContext: document.getElementById("copilot-context"),
  copilotMessages: document.getElementById("copilot-messages"),
  copilotQuick: document.getElementById("copilot-quick"),
  copilotInput: document.getElementById("copilot-input"),
  copilotSubtitle: document.getElementById("copilot-subtitle"),
  copilotSend: document.querySelector("[data-action='send-copilot']"),
  sidebar: document.getElementById("sidebar"),
  sidebarNav: document.getElementById("sidebar-nav"),
  topbarBreadcrumb: document.getElementById("topbar-breadcrumb"),
  sidebarUserInfo: document.getElementById("sidebar-user-info")
};

function localeMenus() {
  return Array.from(document.querySelectorAll(".lang-menu"));
}

function closeLocaleMenus() {
  localeMenus().forEach((menu) => menu.classList.remove("open"));
}

function escapeHtml(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function getLocaleInfo(locale) {
  return window.ARIA_I18N.locales[locale] || window.ARIA_I18N.locales.fr;
}

function t(key, vars = {}) {
  const fallbackLocale = window.ARIA_I18N.fallbackLocale || "fr";
  const message =
    (window.ARIA_I18N.messages[state.locale] && window.ARIA_I18N.messages[state.locale][key]) ||
    (window.ARIA_I18N.messages[fallbackLocale] && window.ARIA_I18N.messages[fallbackLocale][key]) ||
    key;

  return Object.entries(vars).reduce((result, [varKey, value]) => result.replaceAll(`{${varKey}}`, String(value)), message);
}

function tf(key) {
  return FORM_TRANSLATIONS[state.locale]?.[key] || FORM_TRANSLATIONS.fr[key] || key;
}

function displayValue(value) {
  return VALUE_LABELS[state.locale]?.[value] || VALUE_LABELS.fr[value] || value;
}

function numberFr(value) {
  return new Intl.NumberFormat(state.locale === "en" ? "en-GB" : "fr-FR").format(Number(value || 0));
}

function currency(value, currencyCode = "EUR") {
  return new Intl.NumberFormat(state.locale === "en" ? "en-GB" : "fr-FR", {
    style: "currency",
    currency: currencyCode
  }).format(Number(value || 0));
}

function formatDate(value) {
  if (!value) {
    return state.locale === "en" ? "Not set" : "Non renseigne";
  }
  return new Intl.DateTimeFormat(state.locale === "en" ? "en-GB" : "fr-FR", { dateStyle: "medium" }).format(new Date(value));
}

function formatDateTime(value) {
  if (!value) {
    return state.locale === "en" ? "Not set" : "Non renseigne";
  }
  return new Intl.DateTimeFormat(state.locale === "en" ? "en-GB" : "fr-FR", { dateStyle: "medium", timeStyle: "short" }).format(new Date(value));
}

function initials(value) {
  return String(value || "")
    .split(" ")
    .map((part) => part[0] || "")
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

function sameContext(left, right) {
  return Boolean(left && right && left.type === right.type && left.id === right.id);
}

function contextEntityLabel(entity) {
  if (!entity || !state.dashboard) {
    return "";
  }

  const catalogs = {
    work: state.dashboard.works,
    recording: state.dashboard.recordings,
    task: state.dashboard.tasks,
    contract: state.dashboard.contracts,
    campaign: state.dashboard.campaigns,
    grant: state.dashboard.grants,
    claim: state.dashboard.claims,
    finance: state.dashboard.finance
  };

  const match = (catalogs[entity.type] || []).find((item) => item.id === entity.id);
  if (!match) {
    return `${displayValue(entity.type)} · ${entity.id}`;
  }

  switch (entity.type) {
    case "work":
      return match.title;
    case "recording":
      return match.title;
    case "task":
      return match.title;
    case "contract":
      return match.title;
    case "campaign":
      return match.release_title;
    case "grant":
      return match.name;
    case "claim":
      return `${match.platform} · ${displayValue(match.qualification)}`;
    case "finance":
      return `${match.platform} · ${match.territory}`;
    default:
      return entity.id;
  }
}

function moduleText(textMap) {
  return textMap[state.locale] || textMap.fr;
}

function chromePermissionLabel(value) {
  if (value === "manual_only") {
    return t("agentic.chrome.permission.manual");
  }
  return t("agentic.chrome.permission.ask");
}

function chromeModelLabel(value) {
  const labels = {
    "sonnet-4.6": "Sonnet 4.6",
    "opus-4.6": "Opus 4.6",
    "haiku-4.5": "Haiku 4.5"
  };
  return labels[value] || value;
}

function showToast(message, isError = false) {
  els.toast.textContent = message;
  els.toast.style.borderColor = isError ? "rgba(196, 75, 48, 0.35)" : "rgba(166, 124, 46, 0.25)";
  els.toast.classList.add("show");
  window.clearTimeout(showToast.timer);
  showToast.timer = window.setTimeout(() => els.toast.classList.remove("show"), 3200);
}

function hexToRgba(hex, opacity) {
  const normalized = hex.replace("#", "");
  const bigint = Number.parseInt(normalized, 16);
  const r = (bigint >> 16) & 255;
  const g = (bigint >> 8) & 255;
  const b = bigint & 255;
  return `rgba(${r}, ${g}, ${b}, ${opacity})`;
}

async function request(url, options = {}) {
  const method = options.method || "GET";
  const headers = { ...(options.headers || {}) };

  if (!headers["Content-Type"] && !["GET", "HEAD"].includes(method)) {
    headers["Content-Type"] = "application/json";
  }

  if (!["GET", "HEAD", "OPTIONS"].includes(method) && state.csrfToken) {
    headers["x-csrf-token"] = state.csrfToken;
  }

  const response = await fetch(url, {
    credentials: "same-origin",
    ...options,
    method,
    headers
  });

  const data = await response.json();
  if (!response.ok) {
    const firstDetailMessage =
      Array.isArray(data.details) && data.details.length > 0 && data.details[0]?.message
        ? data.details[0].message
        : null;
    throw new Error(firstDetailMessage || data.error || "Request failed");
  }
  return data;
}

function getHelpEntry(key) {
  if (!key) {
    return null;
  }

  return key.split(".").reduce((current, part) => (current ? current[part] : null), window.ARIA_HELP);
}

function showTooltip(helpKey, event) {
  const entry = getHelpEntry(helpKey);
  if (!entry) {
    return;
  }

  els.tooltipTitle.textContent = entry.title?.[state.locale] || entry.title?.fr || "";
  els.tooltipBody.textContent = entry.body?.[state.locale] || entry.body?.fr || "";
  els.tooltip.classList.add("on");
  els.tooltip.setAttribute("aria-hidden", "false");
  moveTooltip(event);
}

function moveTooltip(event) {
  const x = event.clientX + 14;
  const y = event.clientY + 14;
  const width = els.tooltip.offsetWidth || 240;
  const height = els.tooltip.offsetHeight || 70;
  const left = x + width > window.innerWidth ? event.clientX - width - 10 : x;
  const top = y + height > window.innerHeight ? event.clientY - height - 10 : y;
  els.tooltip.style.left = `${left}px`;
  els.tooltip.style.top = `${top}px`;
}

function showTooltipAtElement(helpKey, element) {
  const rect = element.getBoundingClientRect();
  showTooltip(helpKey, {
    clientX: rect.left + rect.width / 2,
    clientY: rect.top + rect.height / 2
  });
}

function hideTooltip() {
  els.tooltip.classList.remove("on");
  els.tooltip.setAttribute("aria-hidden", "true");
}

async function bootstrapAuthState() {
  const me = await request("/api/auth/me");
  state.auth = me.user;
  state.csrfToken = me.csrfToken || "";

  if (me.user) {
    applyPreferences({
      locale: me.user.preferred_locale || state.locale,
      theme: me.user.preferred_theme || state.theme
    });
  } else {
    applyPreferences({
      locale: localStorage.getItem("aria_locale") || "fr",
      theme: localStorage.getItem("aria_theme") || "dark"
    });
  }

  if (me.authenticated) {
    els.authShell.classList.add("hidden");
    els.appShell.classList.remove("hidden");
    restoreSidebarState();
    await loadDashboard();
    startChromeExtensionDetection();
    injectContextForChromeExtension();
    return;
  }

  const bootstrapStatus = await request("/api/auth/bootstrap-status");
  renderAuth(me.demoCredentials || [], bootstrapStatus.requiresBootstrap);
}

function renderAuth(demoCredentials, requiresBootstrap) {
  renderStaticI18n();
  els.authShell.classList.remove("hidden");
  els.appShell.classList.add("hidden");
  els.demoCredentials.innerHTML = "";

  if (demoCredentials.length > 0) {
    els.demoCredentials.innerHTML = demoCredentials
      .map(
        (entry) => `
          <div class="demo-credential">
            <strong>${escapeHtml(entry.role)}</strong>
            <div>${escapeHtml(entry.email)}</div>
            <div>${escapeHtml(entry.password)}</div>
          </div>
        `
      )
      .join("");
  }

  const bypassZone = document.getElementById("demo-bypass-zone");
  if (bypassZone) {
    bypassZone.style.display = demoCredentials.length > 0 ? "block" : "none";
  }

  document.querySelectorAll(".auth-tab").forEach((node) => {
    const isBootstrap = node.dataset.authTab === "bootstrap";
    node.classList.toggle("active", requiresBootstrap ? isBootstrap : !isBootstrap);
  });
  els.bootstrapPanel.classList.toggle("hidden", !requiresBootstrap);
  els.loginPanel.classList.toggle("hidden", requiresBootstrap);
}

function renderStaticI18n() {
  document.documentElement.setAttribute("lang", state.locale);
  document.documentElement.setAttribute("data-lang", state.locale);
  document.documentElement.setAttribute("data-theme", state.theme);
  document.querySelectorAll("[data-i18n]").forEach((node) => {
    node.textContent = t(node.dataset.i18n);
  });
  els.copilotInput.placeholder = t("copilot.placeholder");

  const localeInfo = getLocaleInfo(state.locale);
  els.localeFlag.textContent = localeInfo.flag;
  els.localeCode.textContent = localeInfo.code;
  els.localeFlagApp.textContent = localeInfo.flag;
  els.localeCodeApp.textContent = localeInfo.code;

  document.querySelectorAll(".lang-option").forEach((node) => {
    node.classList.toggle("active", node.dataset.locale === state.locale);
  });
}

function applyPreferences({ locale, theme }) {
  state.locale = window.ARIA_I18N.locales[locale] ? locale : "fr";
  state.theme = ["light", "dark"].includes(theme) ? theme : "dark";
  localStorage.setItem("aria_locale", state.locale);
  localStorage.setItem("aria_theme", state.theme);
  renderStaticI18n();
}

async function persistPreferences() {
  if (!state.auth) {
    return;
  }

  const response = await request("/api/preferences", {
    method: "POST",
    body: JSON.stringify({
      locale: state.locale,
      theme: state.theme
    })
  });

  state.auth = response.user;
}

async function saveUserPreferenceFields(payload, toastKey) {
  if (!state.auth) {
    return null;
  }

  const response = await request("/api/preferences", {
    method: "POST",
    body: JSON.stringify(payload)
  });

  state.auth = response.user;
  if (payload.locale || payload.theme) {
    applyPreferences({
      locale: response.user.preferred_locale || state.locale,
      theme: response.user.preferred_theme || state.theme
    });
  }
  if (state.dashboard) {
    renderApp();
  }
  if (toastKey) {
    showToast(t(toastKey));
  }
  return response.user;
}

async function updatePreference(partial) {
  applyPreferences({
    locale: partial.locale || state.locale,
    theme: partial.theme || state.theme
  });

  if (state.auth) {
    await saveUserPreferenceFields(
      {
        locale: state.locale,
        theme: state.theme
      },
      "toast.savedPreferences"
    );
    if (state.dashboard && state.copilotMessages.length <= 1) {
      clearCopilot();
    }
  }
}

async function login(formData) {
  const payload = Object.fromEntries(formData.entries());
  const data = await request("/api/auth/login", {
    method: "POST",
    body: JSON.stringify(payload)
  });

  state.auth = data.user;
  state.csrfToken = data.csrfToken;
  applyPreferences({
    locale: data.user.preferred_locale || state.locale,
    theme: data.user.preferred_theme || state.theme
  });
  els.authShell.classList.add("hidden");
  els.appShell.classList.remove("hidden");
  await loadDashboard();
  showToast(t("toast.loginSuccess"));
  startChromeExtensionDetection();
  injectContextForChromeExtension();
}

async function bootstrapAdmin(formData) {
  const payload = Object.fromEntries(formData.entries());
  const data = await request("/api/auth/bootstrap", {
    method: "POST",
    body: JSON.stringify(payload)
  });

  state.auth = data.user;
  state.csrfToken = data.csrfToken;
  applyPreferences({
    locale: data.user.preferred_locale || state.locale,
    theme: data.user.preferred_theme || state.theme
  });
  els.authShell.classList.add("hidden");
  els.appShell.classList.remove("hidden");
  await loadDashboard();
  showToast(t("toast.bootstrapSuccess"));
  startChromeExtensionDetection();
  injectContextForChromeExtension();
}

async function logout() {
  await request("/api/auth/logout", { method: "POST" });
  state.auth = null;
  state.dashboard = null;
  state.csrfToken = "";
  state.copilotMessages = [];
  closeModal();
  stopChromeExtensionDetection();
  await bootstrapAuthState();
  showToast(t("toast.logoutSuccess"));
}

async function loadDashboard() {
  state.dashboard = await request("/api/dashboard");
  renderApp();
  injectContextForChromeExtension();
  updateChromeIndicator();
}

function renderApp() {
  renderStaticI18n();
  const { label, kpis, works, recordings, tasks, contracts, campaigns, grants, claims, finance, activities, mode } = state.dashboard;

  els.statusPillText.textContent = `${label.agentStatus} · ${state.auth.role}`;
  els.avatar.textContent = initials(state.auth.full_name);
  els.heroTitle.textContent = t("dashboard.heroTitle", { label: label.name });
  els.heroCopy.textContent = t(mode === "connected" ? "dashboard.mode.connected" : "dashboard.mode.demo");
  els.copilotSubtitle.textContent = state.copilotContextEntity
    ? `${t("copilot.subtitle")} · ${contextEntityLabel(state.copilotContextEntity)}`
    : t("copilot.subtitle");

  renderGroupBadges();
  updateSidebarActive();
  renderAgenticCompanion();

  els.kpiRow.innerHTML = [
    {
      key: "works",
      label: t("dashboard.kpi.works"),
      value: works.length,
      delta: t("dashboard.delta.submitted", { count: works.filter((item) => item.status === "submitted").length }),
      accent: "#A67C2E"
    },
    {
      key: "recordings",
      label: t("dashboard.kpi.recordings"),
      value: recordings.length,
      delta: t("dashboard.delta.isrc", { count: recordings.filter((item) => item.isrc).length }),
      accent: "#B04898"
    },
    {
      key: "tasks",
      label: t("dashboard.kpi.tasks"),
      value: kpis.openTasks,
      delta: t("dashboard.delta.urgent", { count: tasks.filter((item) => item.priority === "urgent").length }),
      accent: "#6B48B8"
    },
    {
      key: "claims",
      label: t("dashboard.kpi.claims"),
      value: kpis.claimsToReview,
      delta: t("dashboard.delta.received", { amount: currency(kpis.receivedRoyalties) }),
      accent: "#6B48B8"
    }
  ]
    .map(
      (item) => `
        <article class="kpi-card" tabindex="0" data-help-key="kpis.${item.key}" style="--accent:${item.accent}">
          <div class="kpi-label">${escapeHtml(item.label)}</div>
          <div class="kpi-value"><span>${escapeHtml(item.value)}</span></div>
          <div class="kpi-delta">${escapeHtml(item.delta)}</div>
        </article>
      `
    )
    .join("");

  els.modulesGrid.innerHTML = [
    ["work", state.locale === "en" ? "Publishing catalog" : "Catalogue publishing", `${works.length}`],
    ["recording", state.locale === "en" ? "Master metadata" : "Metadata masters", `${recordings.length}`],
    ["task", state.locale === "en" ? "Action center" : "Centre d'action", `${kpis.openTasks}`],
    ["contract", state.locale === "en" ? "Versioned contracts" : "Contrats versionnes", `${contracts.length}`],
    ["campaign", state.locale === "en" ? "Release planning" : "Planning sortie", `${campaigns.length}`],
    ["grant", state.locale === "en" ? "Funding pipeline" : "Pipeline financement", currency(kpis.grantPipelineValue)],
    ["claim", state.locale === "en" ? "Content claims" : "Content claims", `${claims.length}`],
    ["finance", state.locale === "en" ? "Royalties" : "Royalties", currency(kpis.expectedRoyalties)]
  ]
    .map(([key, desc, badge]) => renderModuleCard(key, desc, badge))
    .join("");

  els.summaryStack.innerHTML = [
    renderSummaryCard(
      t("summary.publishing"),
      state.locale === "en"
        ? `${works.filter((item) => item.status === "accepted").length} accepted · ${works.filter((item) => item.status === "review").length} pending review`
        : `${works.filter((item) => item.status === "accepted").length} acceptees · ${works.filter((item) => item.status === "review").length} a valider`,
      [
        `${works.filter((item) => item.society === "SACEM").length} SACEM`,
        `${works.filter((item) => item.society === "SCPP").length} SCPP`,
        `${works.filter((item) => item.attachment_count > 0).length} ${state.locale === "en" ? "with attachments" : "avec pieces"}`
      ]
    ),
    renderSummaryCard(
      t("summary.masters"),
      state.locale === "en"
        ? `${recordings.filter((item) => item.recording_type === "master").length} masters · ${recordings.filter((item) => item.recording_type === "live").length} live`
        : `${recordings.filter((item) => item.recording_type === "master").length} masters · ${recordings.filter((item) => item.recording_type === "live").length} live`,
      [
        `${recordings.filter((item) => item.isrc).length} ISRC`,
        `${recordings.filter((item) => item.work_id).length} ${state.locale === "en" ? "linked to works" : "lies a des oeuvres"}`
      ]
    ),
    renderSummaryCard(
      t("summary.finance"),
      state.locale === "en"
        ? `${currency(kpis.expectedRoyalties)} expected · ${currency(kpis.receivedRoyalties)} received`
        : `${currency(kpis.expectedRoyalties)} attendu · ${currency(kpis.receivedRoyalties)} recu`,
      [
        `${finance.filter((item) => item.status === "reconciled").length} ${state.locale === "en" ? "reconciled" : "reconciliees"}`,
        `${claims.filter((item) => item.qualification === "unauthorized").length} ${state.locale === "en" ? "unauthorized" : "non autorises"}`
      ]
    )
  ].join("");

  els.worksList.innerHTML = renderCards(works, (item) =>
    listCard(
      item.title,
      `${item.artist_name || (state.locale === "en" ? "Unknown artist" : "Artiste inconnu")} · ${displayValue(item.work_type)}`,
      [
        `${state.locale === "en" ? "Status" : "Statut"}: ${displayValue(item.status)}`,
        `${state.locale === "en" ? "Society" : "Organisme"}: ${item.society}`,
        `${state.locale === "en" ? "Reference" : "Reference"}: ${item.society_reference || "N/A"}`,
        `ISWC: ${item.iswc || "N/A"}`,
        `${state.locale === "en" ? "Release" : "Sortie"}: ${formatDate(item.release_date)}`,
        `${state.locale === "en" ? "Attachments" : "Pieces"}: ${item.attachment_count}`
      ],
      chip(displayValue(item.status), "#A67C2E"),
      { type: "work", id: item.id }
    )
  );

  els.recordingsList.innerHTML = renderCards(recordings, (item) =>
    listCard(
      item.title,
      `${item.version_name || (state.locale === "en" ? "Standard version" : "Version standard")} · ${displayValue(item.recording_type)}`,
      [
        `${state.locale === "en" ? "Linked work" : "Oeuvre liee"}: ${item.work_title || (state.locale === "en" ? "None" : "Aucune")}`,
        `ISRC: ${item.isrc || (state.locale === "en" ? "Missing" : "A renseigner")}`,
        `${state.locale === "en" ? "Label" : "Label"}: ${item.label_name || "N/A"}`,
        `${state.locale === "en" ? "Distributor" : "Distributeur"}: ${item.distributor || "N/A"}`,
        `${state.locale === "en" ? "Release" : "Sortie"}: ${formatDate(item.release_date)}`
      ],
      chip(displayValue(item.recording_type), "#B04898"),
      { type: "recording", id: item.id }
    )
  );

  els.tasksList.innerHTML = renderCards(tasks, (item) =>
    listCard(
      item.title,
      `${displayValue(item.category)} · ${displayValue(item.source)}`,
      [
        `${state.locale === "en" ? "Priority" : "Priorite"}: ${displayValue(item.priority)}`,
        `${state.locale === "en" ? "Status" : "Statut"}: ${displayValue(item.status)}`,
        `${state.locale === "en" ? "Due" : "Echeance"}: ${formatDate(item.due_date)}`,
        `${state.locale === "en" ? "Owner" : "Responsable"}: ${item.owner_name || (state.locale === "en" ? "Unassigned" : "Non assigne")}`,
        `${state.locale === "en" ? "Recommendation" : "Reco"}: ${item.recommendation || "N/A"}`
      ],
      chip(displayValue(item.priority), priorityColor(item.priority)),
      { type: "task", id: item.id }
    )
  );

  els.contractsList.innerHTML = renderCards(contracts, (item) =>
    listCard(
      item.title,
      `${item.artist_name || (state.locale === "en" ? "Unknown party" : "Partie inconnue")} · ${displayValue(item.contract_type)}`,
      [
        `${state.locale === "en" ? "Status" : "Statut"}: ${displayValue(item.status)}`,
        `${state.locale === "en" ? "Template" : "Template"}: ${item.template_name || "N/A"} v${item.template_version || "-"}`,
        `${state.locale === "en" ? "Deadline" : "Echeance"}: ${formatDate(item.deadline_date)}`,
        `${state.locale === "en" ? "Rights" : "Droits"}: ${item.rights_summary}`
      ],
      chip(displayValue(item.status), "#1A7A5E"),
      { type: "contract", id: item.id }
    )
  );

  els.campaignsList.innerHTML = renderCards(campaigns, (item) =>
    listCard(
      item.release_title,
      `${displayValue(item.status)} · DSP ${displayValue(item.dsp_delivery_status)}`,
      [
        `${state.locale === "en" ? "Launch" : "Lancement"}: ${formatDate(item.launch_date)}`,
        `${state.locale === "en" ? "Objective" : "Objectif"}: ${item.objective}`,
        `${state.locale === "en" ? "Channels" : "Canaux"}: ${item.channels}`,
        `${state.locale === "en" ? "Budget" : "Budget"}: ${currency(item.budget)}`
      ],
      chip(displayValue(item.status), "#C44B30"),
      { type: "campaign", id: item.id }
    )
  );

  els.grantsList.innerHTML = renderCards(grants, (item) =>
    listCard(
      item.name,
      `${item.organization} · score ${item.score}`,
      [
        `${state.locale === "en" ? "Deadline" : "Deadline"}: ${formatDate(item.deadline)}`,
        `${state.locale === "en" ? "Status" : "Statut"}: ${displayValue(item.status)}`,
        `${state.locale === "en" ? "Target amount" : "Montant cible"}: ${currency(item.amount)}`,
        `${state.locale === "en" ? "Requested" : "Demande"}: ${currency(item.requested_amount)}`,
        `${state.locale === "en" ? "Awarded" : "Obtenu"}: ${currency(item.awarded_amount)}`
      ],
      chip(displayValue(item.status), "#2A63A8"),
      { type: "grant", id: item.id }
    )
  );

  els.claimsList.innerHTML = renderCards(claims, (item) =>
    listCard(
      item.platform,
      `${item.recording_title || (state.locale === "en" ? "No recording" : "Sans enregistrement")} · ${displayValue(item.qualification)}`,
      [
        `${state.locale === "en" ? "Status" : "Statut"}: ${displayValue(item.status)}`,
        `${state.locale === "en" ? "Source" : "Source"}: ${item.source_url}`,
        `${state.locale === "en" ? "Action" : "Action"}: ${item.next_action}`,
        `${state.locale === "en" ? "Detected" : "Detecte"}: ${formatDateTime(item.detected_at)}`
      ],
      chip(displayValue(item.qualification), "#6B48B8"),
      { type: "claim", id: item.id }
    )
  );

  els.financeList.innerHTML = renderCards(finance, (item) =>
    listCard(
      `${item.platform} · ${item.territory}`,
      `${item.recording_title || item.work_title || (state.locale === "en" ? "No link" : "Sans rattachement")} · ${displayValue(item.status)}`,
      [
        `${state.locale === "en" ? "Period" : "Periode"}: ${formatDate(item.period_start)} → ${formatDate(item.period_end)}`,
        `${state.locale === "en" ? "Expected" : "Attendu"}: ${currency(item.expected_amount, item.currency)}`,
        `${state.locale === "en" ? "Received" : "Recu"}: ${currency(item.received_amount, item.currency)}`,
        `${state.locale === "en" ? "Currency" : "Devise"}: ${item.currency}`
      ],
      chip(displayValue(item.status), "#299B8F"),
      { type: "finance", id: item.id }
    )
  );

  state.copilotMessages = state.copilotMessages.length > 0 ? state.copilotMessages : [
    { role: "assistant", content: t("copilot.welcome") }
  ];
  renderCopilot();
  switchSection(state.currentSection);
}

function updateSidebarActive() {
  // Update subpanel side-items
  document.querySelectorAll(".subpanel-nav .side-item[data-section]").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.section === state.currentSection);
  });
  // Update rail items (highlight active group)
  document.querySelectorAll(".rail-item[data-group]").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.group === state.currentGroup);
  });
  // Show correct subpanel group
  document.querySelectorAll(".subpanel-group").forEach(el => {
    el.classList.toggle("active", el.id === `subpanel-${state.currentGroup}`);
  });
  // Update subpanel title
  const titleEl = document.getElementById("subpanel-title");
  if (titleEl) titleEl.textContent = GROUP_LABELS[state.currentGroup] || state.currentGroup;
  // Update avatar
  const avatar = document.getElementById("avatar");
  if (avatar && state.auth) {
    avatar.title = `${state.auth.full_name} · ${state.auth.role}`;
    avatar.textContent = initials(state.auth.full_name);
  }
}

function renderGroupBadges() {
  if (!state.dashboard) return;

  const counts = {
    dashboard: 0,
    catalog: state.dashboard.works.length + state.dashboard.recordings.length + state.dashboard.tasks.filter(t => t.status !== "done").length,
    contracts: state.dashboard.contracts.length,
    marketing: state.dashboard.campaigns.length,
    grants: state.dashboard.grants.length,
    claims: state.dashboard.claims.filter(c => c.status !== "resolved").length,
    finance: state.dashboard.finance.length
  };

  // Mettre à jour les badges dans la sidebar
  for (const [group, count] of Object.entries(counts)) {
    const badgeEl = document.getElementById(`badge-${group}`);
    if (badgeEl) {
      badgeEl.textContent = count > 0 ? count : "";
    }
  }

  // Mettre à jour le rail et le subpanel
  updateSidebarActive();
}

function toggleNavGroup(group) {
  // Compatibilité ancienne API — redirige vers openSubpanel
  openSubpanel(group);
}

function toggleSidebar() {
  state.sidebarExpanded = !state.sidebarExpanded;
  const sidebar = document.getElementById("sidebar");
  if (sidebar) {
    sidebar.classList.toggle("collapsed", !state.sidebarExpanded);
  }
  localStorage.setItem("aria_sidebar_expanded", state.sidebarExpanded ? "1" : "0");
}

function restoreSidebarState() {
  const saved = localStorage.getItem("aria_sidebar_expanded");
  state.sidebarExpanded = saved !== "0";
  const sidebar = document.getElementById("sidebar");
  if (sidebar) sidebar.classList.toggle("collapsed", !state.sidebarExpanded);
}

function openSubpanel(group) {
  // Update rail active state
  document.querySelectorAll(".rail-item[data-group]").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.group === group);
  });
  // Show matching subpanel group, hide others
  document.querySelectorAll(".subpanel-group").forEach(el => {
    el.classList.toggle("active", el.id === `subpanel-${group}`);
  });
  // Update subpanel title
  const titleEl = document.getElementById("subpanel-title");
  if (titleEl) titleEl.textContent = GROUP_LABELS[group] || group;
  // Expand sidebar if collapsed
  if (!state.sidebarExpanded) {
    state.sidebarExpanded = true;
    const sidebar = document.getElementById("sidebar");
    if (sidebar) sidebar.classList.remove("collapsed");
    localStorage.setItem("aria_sidebar_expanded", "1");
  }
  state.currentGroup = group;
}

function toggleCopilot() {
  const panel = document.querySelector(".copilot-panel");
  const btn = document.getElementById("copilot-side-btn");
  if (!panel) return;
  const isOpen = panel.classList.contains("copilot-open");
  panel.classList.toggle("copilot-open", !isOpen);
  if (btn) btn.classList.toggle("active", !isOpen);
}

function renderModuleCard(key, desc, badge) {
  const module = MODULES[key];
  return `
    <article class="module-card" tabindex="0" data-help-key="sections.${key === "campaign" ? "marketing" : key === "grant" ? "grants" : key === "contract" ? "contracts" : key === "task" ? "tasks" : key === "recording" ? "recordings" : key === "work" ? "works" : key === "claim" ? "claims" : key === "finance" ? "finance" : key}.nav" style="--accent-bg:${hexToRgba(module.color, 0.12)};--accent-border:${hexToRgba(module.color, 0.28)}">
      <div class="module-top">
        <div class="module-icon" style="color:${module.color}">
          ${moduleGlyph(key)}
        </div>
        <button class="module-button" type="button" data-action="open-module" data-module="${escapeHtml(key)}">${state.locale === "en" ? "Open" : "Ouvrir"}</button>
      </div>
      <div>
        <div class="module-name">${escapeHtml(moduleText(module.title))}</div>
        <div class="module-desc">${escapeHtml(desc)}</div>
      </div>
      <div class="module-actions">
        <span class="module-badge" style="border-color:${hexToRgba(module.color, 0.28)};background:${hexToRgba(module.color, 0.12)};color:${module.color}">${escapeHtml(badge)}</span>
      </div>
    </article>
  `;
}

function renderSummaryCard(title, subtitle, chips) {
  return `
    <article class="list-card">
      <div class="list-head">
        <div>
          <div class="list-title">${escapeHtml(title)}</div>
          <div class="list-subtitle">${escapeHtml(subtitle)}</div>
        </div>
      </div>
      <div class="meta">${chips.map((entry) => `<span class="chip">${escapeHtml(entry)}</span>`).join("")}</div>
    </article>
  `;
}

function renderAgenticCompanion() {
  const enabled = Boolean(state.auth?.claude_chrome_enabled);
  const acknowledged = Boolean(state.auth?.claude_chrome_acknowledged);
  const siteApproved = Boolean(state.auth?.claude_chrome_site_approved);
  const model = state.auth?.claude_chrome_model || "sonnet-4.6";
  const permissionMode = state.auth?.claude_chrome_permission_mode || "ask_before_acting";
  const statusKey = enabled
    ? "agentic.chrome.status.enabled"
    : acknowledged || siteApproved
      ? "agentic.chrome.status.pending"
      : "agentic.chrome.status.ready";

  els.agenticCompanion.innerHTML = `
    <article class="agentic-card" data-help-key="agentic.chromeCompanion">
      <div class="agentic-head">
        <div>
          <div class="list-title">${escapeHtml(t("agentic.chrome.title"))}</div>
          <div class="list-subtitle">${escapeHtml(t("agentic.chrome.subtitle"))}</div>
        </div>
        <span class="chip ${enabled ? "enabled" : ""}">${escapeHtml(t(statusKey))}</span>
      </div>

      <div class="agentic-banner">
        <strong>${escapeHtml(t("agentic.chrome.beta.title"))}</strong>
        <span>${escapeHtml(t("agentic.chrome.beta.copy"))}</span>
      </div>

      <div class="agentic-grid">
        <div class="agentic-block">
          <label>${escapeHtml(t("agentic.chrome.site"))}</label>
          <div class="agentic-value">${escapeHtml(window.location.origin)}</div>
        </div>
        <div class="agentic-block">
          <label>${escapeHtml(t("agentic.chrome.model"))}</label>
          <select class="agentic-select" data-action-change="chrome-model">
            <option value="sonnet-4.6" ${model === "sonnet-4.6" ? "selected" : ""}>Sonnet 4.6</option>
            <option value="opus-4.6" ${model === "opus-4.6" ? "selected" : ""}>Opus 4.6</option>
            <option value="haiku-4.5" ${model === "haiku-4.5" ? "selected" : ""}>Haiku 4.5</option>
          </select>
        </div>
        <div class="agentic-block">
          <label>${escapeHtml(t("agentic.chrome.permission"))}</label>
          <select class="agentic-select" data-action-change="chrome-permission">
            <option value="ask_before_acting" ${permissionMode === "ask_before_acting" ? "selected" : ""}>${escapeHtml(t("agentic.chrome.permission.ask"))}</option>
            <option value="manual_only" ${permissionMode === "manual_only" ? "selected" : ""}>${escapeHtml(t("agentic.chrome.permission.manual"))}</option>
          </select>
        </div>
        <div class="agentic-block">
          <label>${escapeHtml(t("agentic.chrome.openShortcuts"))}</label>
          <div class="agentic-value">⌘E</div>
        </div>
        <div class="agentic-block">
          <label>${escapeHtml(t("agentic.chrome.extensionDetected"))}</label>
          <div class="agentic-value" id="extension-status-val">${chromeExtensionDetected ? "✓ Détectée" : "○ Non détectée"}</div>
        </div>
      </div>

      <div class="agentic-toggles">
        <button class="agentic-toggle ${acknowledged ? "active" : ""}" type="button" data-action="toggle-chrome-ack" data-help-key="agentic.chromeAcknowledged">
          ${escapeHtml(t("agentic.chrome.ack"))}
        </button>
        <button class="agentic-toggle ${siteApproved ? "active" : ""}" type="button" data-action="toggle-chrome-site" data-help-key="agentic.chromeApprovedSite">
          ${escapeHtml(t("agentic.chrome.approved"))}
        </button>
      </div>

      <div class="agentic-checklist">
        <div class="agentic-check-item">${escapeHtml(t("agentic.chrome.checklist.install"))}</div>
        <div class="agentic-check-item">${escapeHtml(t("agentic.chrome.checklist.site"))}</div>
        <div class="agentic-check-item">${escapeHtml(t("agentic.chrome.checklist.mode"))}</div>
        <div class="agentic-check-item">${escapeHtml(t("agentic.chrome.checklist.prompt"))}</div>
      </div>

      <div class="agentic-actions">
        <button class="btn-primary" type="button" data-action="toggle-chrome-companion" data-help-key="agentic.chromeEnable">
          ${escapeHtml(t(enabled ? "agentic.chrome.disable" : "agentic.chrome.enable"))}
        </button>
        <button class="btn-ghost" type="button" data-action="copy-chrome-prompt" data-help-key="agentic.chromePrompt">
          ${escapeHtml(t("agentic.chrome.copyPrompt"))}
        </button>
        <button class="btn-ghost" type="button" data-action="open-chrome-product">
          ${escapeHtml(t("agentic.chrome.openProduct"))}
        </button>
        <button class="btn-ghost" type="button" data-action="open-chrome-docs">
          ${escapeHtml(t("agentic.chrome.openDocs"))}
        </button>
        <button class="btn-ghost" type="button" data-action="inject-chrome-context" data-help-key="agentic.chromePrompt">
          ${escapeHtml(t("agentic.chrome.injectContext"))}
        </button>
        <button class="btn-ghost" type="button" data-action="open-chrome-panel">
          ${escapeHtml(t("agentic.chrome.openPanel"))}
        </button>
      </div>
    </article>
  `;
}

function listCard(title, subtitle, lines, badge, entity = null) {
  const selectable = Boolean(entity?.type && entity?.id);
  const selected = selectable && sameContext(state.copilotContextEntity, entity);
  return `
    <article
      class="list-card ${selectable ? "selectable" : ""} ${selected ? "selected" : ""}"
      ${selectable ? `tabindex="0" data-action="select-context" data-entity-type="${escapeHtml(entity.type)}" data-entity-id="${escapeHtml(entity.id)}"` : ""}
    >
      <div class="list-head">
        <div>
          <div class="list-title">${escapeHtml(title)}</div>
          <div class="list-subtitle">${escapeHtml(subtitle)}</div>
        </div>
        ${badge}
      </div>
      <div class="meta">${lines.map((line) => `<span>${escapeHtml(line)}</span>`).join("")}</div>
    </article>
  `;
}

function renderCards(items, renderer) {
  if (!items || items.length === 0) {
    return `<div class="empty-state">${escapeHtml(t("states.empty"))}</div>`;
  }
  return items.map(renderer).join("");
}

function chip(text, color) {
  return `<span class="chip" style="border-color:${hexToRgba(color, 0.35)};color:${color};background:${hexToRgba(color, 0.12)}">${escapeHtml(text)}</span>`;
}

function priorityColor(priority) {
  const map = {
    urgent: "#C44B30",
    high: "#B04898",
    medium: "#A67C2E",
    low: "#299B8F"
  };
  return map[priority] || "#A67C2E";
}

function moduleGlyph(key) {
  const icons = {
    work: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline></svg>',
    recording: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="9"></circle><circle cx="12" cy="12" r="2"></circle><path d="M12 3v5"></path></svg>',
    task: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M9 11l3 3L22 4"></path><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"></path></svg>',
    contract: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg>',
    campaign: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M22 2L11 13"></path><path d="M22 2l-7 20-4-9-9-4 20-7z"></path></svg>',
    grant: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><line x1="12" y1="1" x2="12" y2="23"></line><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path></svg>',
    claim: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M3 11l18-5-5 18-2-7-7-2z"></path></svg>',
    finance: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M3 3v18h18"></path><path d="M7 14l4-4 3 3 5-7"></path></svg>',
    settings: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="3"></circle><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"></path></svg>'
  };
  return icons[key] || icons.work;
}

function switchGroup(group) {
  openSubpanel(group);
  if (group === "dashboard") {
    switchSection("dashboard");
    return;
  }
  const preferred = GROUP_SECTIONS[group]?.[0];
  if (preferred) switchSection(preferred);
}

function updateBreadcrumb() {
  if (!els.topbarBreadcrumb) return;
  const groupName = GROUP_LABELS[state.currentGroup] || state.currentGroup;
  const sectionBtn = document.querySelector(`.subpanel-nav .side-item[data-section="${state.currentSection}"]`);
  const sectionLabelEl = sectionBtn?.querySelector(".side-label");
  const sectionName = sectionLabelEl?.textContent?.trim() || "";
  if (state.currentSection === "dashboard") {
    els.topbarBreadcrumb.innerHTML = `<span class="bc-item bc-active">Dashboard</span>`;
  } else if (sectionName) {
    els.topbarBreadcrumb.innerHTML = `<span class="bc-item">${escapeHtml(groupName)}</span><svg class="bc-sep" viewBox="0 0 10 10" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 2 7 5 3 8"></polyline></svg><span class="bc-item bc-active">${escapeHtml(sectionName)}</span>`;
  } else {
    els.topbarBreadcrumb.innerHTML = `<span class="bc-item bc-active">${escapeHtml(groupName)}</span>`;
  }
}

function switchSection(section) {
  state.currentSection = section;
  document.querySelectorAll(".detail-section").forEach((node) => node.classList.add("hidden"));
  const target = document.getElementById(`${section}-section`);
  if (target) {
    target.classList.remove("hidden");
  }
  const derivedGroup = Object.entries(GROUP_SECTIONS).find(([, sections]) => sections.includes(section));
  if (derivedGroup) {
    state.currentGroup = derivedGroup[0];
    renderGroupBadges();
  }
  updateSidebarActive();
  updateBreadcrumb();
  // Load data for new modules
  if (section === "contacts") loadContacts();
  if (section === "mailing") loadCampaigns();
  if (section === "invoices") loadInvoices();
  if (section === "company") loadCompanyProfile();
  if (section === "memory") loadMemory();
  if (section === "declarations") loadDeclarations();
}

function openModule(key) {
  const module = MODULES[key];
  if (!module) {
    return;
  }

  if (module.roles && !module.roles.includes(state.auth.role)) {
    showToast(t("toast.roleDenied"), true);
    return;
  }

  state.currentModule = key;
  els.modalTitle.textContent = moduleText(module.title);
  els.modalDesc.textContent = moduleText(module.desc);
  els.modalIcon.innerHTML = moduleGlyph(key);
  els.modalIcon.style.background = hexToRgba(module.color, 0.12);
  els.modalIcon.style.border = `1px solid ${hexToRgba(module.color, 0.32)}`;
  els.modalIcon.style.color = module.color;
  els.modalFeatures.innerHTML = moduleText(module.features)
    .map(
      (feature) => `
        <div class="modal-feature">
          <span class="modal-feature-dot" style="background:${module.color}"></span>
          ${escapeHtml(feature)}
        </div>
      `
    )
    .join("");

  els.moduleForm.innerHTML = `
    <div class="form-grid">
      ${module.fields.map((field) => renderField(field)).join("")}
    </div>
    <div class="form-actions">
      <button class="btn-ghost" type="button" data-action="close-modal">${state.locale === "en" ? "Cancel" : "Annuler"}</button>
      <button class="btn-primary" type="submit">${escapeHtml(moduleText(module.submitLabel))}</button>
    </div>
  `;

  fillDefaults(key);
  els.overlay.classList.add("show");
}

function renderField(field) {
  const attrs = field.attributes
    ? Object.entries(field.attributes)
        .map(([key, value]) => `${key}="${escapeHtml(value)}"`)
        .join(" ")
    : "";

  if (field.type === "select") {
    return `
      <div class="field ${field.full ? "full" : ""}">
        <label for="${escapeHtml(field.name)}">${escapeHtml(tf(field.labelKey))}</label>
        <select id="${escapeHtml(field.name)}" name="${escapeHtml(field.name)}" data-help-key="forms.${escapeHtml(state.currentModule)}.${escapeHtml(field.name)}" ${field.required ? "required" : ""}>
          <option value="">${state.locale === "en" ? "Choose..." : "Choisir..."}</option>
          ${field.options.map((option) => `<option value="${escapeHtml(option)}">${escapeHtml(displayValue(option))}</option>`).join("")}
        </select>
      </div>
    `;
  }

  if (field.type === "dynamic-select") {
    const options = getDynamicOptions(field.optionSource);
    return `
      <div class="field ${field.full ? "full" : ""}">
        <label for="${escapeHtml(field.name)}">${escapeHtml(tf(field.labelKey))}</label>
        <select id="${escapeHtml(field.name)}" name="${escapeHtml(field.name)}" data-help-key="forms.${escapeHtml(state.currentModule)}.${escapeHtml(field.name)}">
          <option value="">${escapeHtml(tf(field.emptyLabelKey))}</option>
          ${options.map((option) => `<option value="${escapeHtml(option.value)}">${escapeHtml(option.label)}</option>`).join("")}
        </select>
      </div>
    `;
  }

  if (field.type === "textarea") {
    return `
      <div class="field ${field.full ? "full" : ""}">
        <label for="${escapeHtml(field.name)}">${escapeHtml(tf(field.labelKey))}</label>
        <textarea id="${escapeHtml(field.name)}" name="${escapeHtml(field.name)}" data-help-key="forms.${escapeHtml(state.currentModule)}.${escapeHtml(field.name)}" ${field.required ? "required" : ""}></textarea>
      </div>
    `;
  }

  return `
    <div class="field ${field.full ? "full" : ""}">
      <label for="${escapeHtml(field.name)}">${escapeHtml(tf(field.labelKey))}</label>
      <input
        id="${escapeHtml(field.name)}"
        name="${escapeHtml(field.name)}"
        type="${escapeHtml(field.type)}"
        data-help-key="forms.${escapeHtml(state.currentModule)}.${escapeHtml(field.name)}"
        ${field.required ? "required" : ""}
        ${attrs}
      />
    </div>
  `;
}

function getDynamicOptions(source) {
  if (!state.dashboard) {
    return [];
  }

  if (source === "works") {
    return state.dashboard.works.map((item) => ({
      value: item.id,
      label: `${item.title} · ${item.artist_name || (state.locale === "en" ? "no artist" : "sans artiste")}`
    }));
  }

  if (source === "recordings") {
    return state.dashboard.recordings.map((item) => ({
      value: item.id,
      label: `${item.title} · ${item.isrc || (state.locale === "en" ? "missing ISRC" : "ISRC manquant")}`
    }));
  }

  return [];
}

function fillDefaults(key) {
  if (!els.moduleForm.elements.locale) {
    const hiddenLocale = document.createElement("input");
    hiddenLocale.type = "hidden";
    hiddenLocale.name = "locale";
    hiddenLocale.value = state.locale;
    els.moduleForm.appendChild(hiddenLocale);
  }

  if (key === "settings") {
    const { label } = state.dashboard;
    els.moduleForm.elements.manager.value = label.manager;
    els.moduleForm.elements.agentStatus.value = label.agentStatus;
    els.moduleForm.elements.model.value = label.model;
    els.moduleForm.elements.modeBanner.value = label.modeBanner;
  }

  if (key === "task") {
    els.moduleForm.elements.priority.value = "medium";
    els.moduleForm.elements.status.value = "open";
    els.moduleForm.elements.source.value = "agent";
  }

  if (key === "campaign") {
    els.moduleForm.elements.status.value = "scheduled";
    els.moduleForm.elements.dspDeliveryStatus.value = "pending";
  }

  if (key === "grant") {
    els.moduleForm.elements.status.value = "identified";
    els.moduleForm.elements.score.value = 50;
    els.moduleForm.elements.awardedAmount.value = 0;
  }

  if (key === "claim") {
    els.moduleForm.elements.status.value = "open";
    els.moduleForm.elements.qualification.value = "review";
  }

  if (key === "finance") {
    els.moduleForm.elements.currency.value = "EUR";
    els.moduleForm.elements.status.value = "expected";
  }

  if (key === "work") {
    els.moduleForm.elements.workType.value = "musical";
    els.moduleForm.elements.status.value = "draft";
    els.moduleForm.elements.society.value = "SACEM";
    els.moduleForm.elements.publishingShare.value = 100;
  }

  if (key === "recording") {
    els.moduleForm.elements.recordingType.value = "master";
  }
}

function closeModal() {
  state.currentModule = null;
  els.overlay.classList.remove("show");
  els.moduleForm.reset();
}

async function submitCurrentModule(formData) {
  const module = MODULES[state.currentModule];
  const payload = Object.fromEntries(formData.entries());
  payload.locale = state.locale;
  await request(module.endpoint, {
    method: "POST",
    body: JSON.stringify(payload)
  });
  closeModal();
  await loadDashboard();
  showToast(t("toast.moduleSaved", { module: moduleText(module.title) }));
}

function claudeChromePrompt() {
  return t("agentic.chrome.promptTemplate", {
    origin: window.location.origin
  });
}

async function updateClaudeChromeCompanion(payload) {
  const current = state.auth || {};
  const next = {
    claudeChromeEnabled: payload.claudeChromeEnabled ?? current.claude_chrome_enabled,
    claudeChromeAcknowledged: payload.claudeChromeAcknowledged ?? current.claude_chrome_acknowledged,
    claudeChromeSiteApproved: payload.claudeChromeSiteApproved ?? current.claude_chrome_site_approved,
    claudeChromeModel: payload.claudeChromeModel ?? current.claude_chrome_model ?? "sonnet-4.6",
    claudeChromePermissionMode:
      payload.claudeChromePermissionMode ?? current.claude_chrome_permission_mode ?? "ask_before_acting"
  };

  if (next.claudeChromeEnabled && !next.claudeChromeAcknowledged) {
    showToast(t("toast.chromeNeedsAcknowledge"), true);
    return;
  }

  if (next.claudeChromeEnabled && !next.claudeChromeSiteApproved) {
    showToast(t("toast.chromeNeedsApprovedSite"), true);
    return;
  }

  await saveUserPreferenceFields(next, "toast.chromeCompanionUpdated");
}

function setCopilotContext(entity) {
  if (sameContext(state.copilotContextEntity, entity)) {
    state.copilotContextEntity = null;
    renderApp();
    showToast(t("toast.copilotContextCleared"));
    return;
  }

  state.copilotContextEntity = entity;
  renderApp();
  showToast(t("toast.copilotContext", { label: contextEntityLabel(entity) }));
}

function clearCopilotContext() {
  if (!state.copilotContextEntity) {
    return;
  }
  state.copilotContextEntity = null;
  renderApp();
  showToast(t("toast.copilotContextCleared"));
}

async function copyClaudeChromePrompt() {
  await navigator.clipboard.writeText(claudeChromePrompt());
  showToast(t("toast.chromePromptCopied"));
}

async function sendCopilotMessage(message) {
  const input = message || els.copilotInput.value.trim();
  if (!input || state.copilotBusy) {
    return;
  }

  if (!message) {
    els.copilotInput.value = "";
    els.copilotInput.style.height = "38px";
  }

  state.copilotMessages.push({ role: "user", content: input });
  state.copilotBusy = true;
  renderCopilot();

  try {
    const response = await request("/api/copilot/messages", {
      method: "POST",
      body: JSON.stringify({
        locale: state.locale,
        section: state.currentSection,
        contextEntity: state.copilotContextEntity,
        history: state.copilotMessages.slice(-8).map((item) => ({
          role: item.role === "assistant" ? "assistant" : "user",
          content: item.content
        })),
        message: state.copilotMode !== "standard"
          ? `[Mode: ${state.copilotMode === "search" ? "Recherche web" : state.copilotMode === "deep" ? "Recherche approfondie" : state.copilotMode}] ${input}`
          : input
      })
    });

    state.copilotMessages.push({ role: "assistant", content: response.reply });
    if (response.taskCreatedId) {
      await loadDashboard();
    }
  } finally {
    state.copilotBusy = false;
    renderCopilot();
  }
}

function renderCopilot() {
  const messages = state.copilotBusy
    ? [...state.copilotMessages, { role: "assistant", content: t("copilot.thinking"), pending: true }]
    : state.copilotMessages;

  els.copilotContext.innerHTML = state.copilotContextEntity
    ? `
      <span class="copilot-context-label">${escapeHtml(t("copilot.context"))}</span>
      <span class="copilot-context-value">${escapeHtml(contextEntityLabel(state.copilotContextEntity))}</span>
      <button class="copilot-context-clear" type="button" data-action="clear-context">${escapeHtml(t("copilot.contextClear"))}</button>
    `
    : "";
  els.copilotContext.classList.toggle("hidden", !state.copilotContextEntity);

  els.copilotMessages.innerHTML = messages
    .map(
      (item) => `
        <div class="message ${item.role === "assistant" ? "aria" : "user"}">
          <div class="message-icon">${item.role === "assistant" ? "A" : "U"}</div>
          <div class="message-bubble ${item.pending ? "pending" : ""}">${escapeHtml(item.content)}</div>
          ${item.role === "assistant" && !item.pending ? '<button class="copilot-tts-btn" onclick="speakText(this.previousElementSibling.textContent)" title="Écouter">\uD83D\uDD0A</button>' : ""}
        </div>
      `
    )
    .join("");

  els.copilotQuick.innerHTML = [
    { key: "copilot.quick.works" },
    { key: "copilot.quick.contracts" },
    { key: "copilot.quick.grants" },
    { key: "copilot.quick.claims" }
  ]
    .map(
      (entry) => `
        <button class="quick-chip" type="button" data-action="copilot-quick" data-prompt="${escapeHtml(t(entry.key))}">
          ${escapeHtml(t(entry.key))}
        </button>
      `
    )
    .join("");

  els.copilotInput.disabled = state.copilotBusy;
  els.copilotSend.disabled = state.copilotBusy;
  els.copilotMessages.scrollTop = els.copilotMessages.scrollHeight;
}

function clearCopilot() {
  state.copilotMessages = [{ role: "assistant", content: t("copilot.welcome") }];
  renderCopilot();
}

// ===== CLAUDE IN CHROME INTEGRATION =====

function buildAriaContext() {
  if (!state.dashboard || !state.auth) return null;
  const { kpis, works, tasks, contracts, grants, claims, recordings } = state.dashboard;
  return {
    app: "ARIA Label Manager",
    version: "2.0",
    user: { name: state.auth.full_name, role: state.auth.role },
    section: state.currentSection,
    locale: state.locale,
    kpis: {
      works: works.length,
      openTasks: kpis.openTasks,
      urgentTasks: tasks.filter(t => t.priority === "urgent").length,
      claimsToReview: kpis.claimsToReview,
      expectedRoyalties: kpis.expectedRoyalties,
      receivedRoyalties: kpis.receivedRoyalties
    },
    urgentItems: [
      ...tasks.filter(t => t.priority === "urgent" && t.status !== "done").slice(0,3).map(t => ({type:"task", title: t.title, priority: t.priority})),
      ...contracts.filter(c => c.status === "pending_signature").slice(0,2).map(c => ({type:"contract", title: c.title, status: c.status})),
      ...claims.filter(c => c.qualification === "unauthorized" && c.status !== "resolved").slice(0,2).map(c => ({type:"claim", platform: c.platform, qualification: c.qualification}))
    ],
    instructions: state.locale === "fr"
      ? `Tu es l'assistant IA de ${state.auth.full_name} sur ARIA Label Manager. Tu peux aider à gérer le catalogue musical, les contrats, les déclarations SACEM/SACD, les campagnes marketing et les royalties. Réponds en français sauf si demandé autrement.`
      : `You are the AI assistant for ${state.auth.full_name} on ARIA Label Manager. You can help manage the music catalog, contracts, SACEM/SACD declarations, marketing campaigns and royalties. Reply in English unless asked otherwise.`,
    timestamp: new Date().toISOString()
  };
}

function injectContextForChromeExtension() {
  const ctx = buildAriaContext();
  if (!ctx) return false;

  // Méthode 1: window variable (lue par l'extension via executeScript)
  window[CHROME_EXTENSION_CONTEXT_KEY] = ctx;

  // Méthode 2: meta tag lisible par l'extension
  let metaTag = document.querySelector('meta[name="aria-context"]');
  if (!metaTag) {
    metaTag = document.createElement("meta");
    metaTag.name = "aria-context";
    document.head.appendChild(metaTag);
  }
  metaTag.content = JSON.stringify(ctx);

  // Méthode 3: postMessage pour les extensions qui écoutent
  window.postMessage({ type: "ARIA_CONTEXT_UPDATE", payload: ctx }, window.location.origin);

  // Méthode 4: custom event
  document.dispatchEvent(new CustomEvent("aria:context", { detail: ctx, bubbles: true }));

  return true;
}

function detectChromeExtension() {
  // Détection via attribut DOM injecté par l'extension Claude
  const hasAttr = document.documentElement.hasAttribute("data-claude-chrome") ||
    document.documentElement.hasAttribute("data-claude-extension");

  // Détection via window global (injected by extension)
  const hasWindow = typeof window.__claude_chrome__ !== "undefined" ||
    typeof window.__claude_extension__ !== "undefined";

  // Détection via présence du side panel
  const hasSidePanel = Boolean(document.querySelector('[data-claude-panel]') ||
    document.querySelector('.claude-panel') ||
    document.querySelector('#claude-side-panel'));

  return hasAttr || hasWindow || hasSidePanel;
}

function updateChromeIndicator() {
  const indicator = document.getElementById("chrome-indicator");
  const textEl = document.getElementById("chrome-indicator-text");
  if (!indicator || !textEl) return;

  const enabled = Boolean(state.auth?.claude_chrome_enabled);
  const detected = chromeExtensionDetected;

  if (enabled || detected) {
    indicator.style.display = "flex";
    if (detected) {
      indicator.classList.add("active");
      textEl.textContent = t("agentic.chrome.extensionDetected");
    } else {
      indicator.classList.remove("active");
      textEl.textContent = enabled ? "Claude in Chrome activé" : "Claude in Chrome";
    }
  } else {
    indicator.style.display = "none";
  }
}

function startChromeExtensionDetection() {
  if (chromeExtensionCheckInterval) return;

  // Check immédiat
  chromeExtensionDetected = detectChromeExtension();
  updateChromeIndicator();

  // Polling toutes les 3 secondes
  chromeExtensionCheckInterval = setInterval(() => {
    const wasDetected = chromeExtensionDetected;
    chromeExtensionDetected = detectChromeExtension();

    if (chromeExtensionDetected !== wasDetected) {
      updateChromeIndicator();
      if (chromeExtensionDetected) {
        showToast(t("agentic.chrome.extensionDetected"));
        // Auto-injecter le contexte quand l'extension est détectée
        injectContextForChromeExtension();
      }
    }

    // Toujours mettre à jour le contexte si l'extension est active
    if (chromeExtensionDetected && state.dashboard) {
      injectContextForChromeExtension();
    }
  }, 3000);
}

function stopChromeExtensionDetection() {
  if (chromeExtensionCheckInterval) {
    clearInterval(chromeExtensionCheckInterval);
    chromeExtensionCheckInterval = null;
  }
}

// Écouter les messages de l'extension Chrome
window.addEventListener("message", (event) => {
  if (event.origin !== window.location.origin) return;

  if (event.data?.type === "CLAUDE_CHROME_READY") {
    chromeExtensionDetected = true;
    updateChromeIndicator();
    injectContextForChromeExtension();
    showToast(t("agentic.chrome.extensionDetected"));
  }

  if (event.data?.type === "CLAUDE_CHROME_ACTION") {
    // L'extension demande une action
    const action = event.data.action;
    if (action === "navigate" && event.data.section) {
      switchSection(event.data.section);
    }
    if (action === "open_module" && event.data.module) {
      openModule(event.data.module);
    }
  }
});

async function bypassLogin() {
  const data = await request("/api/auth/bypass", { method: "POST" });
  state.auth = data.user;
  state.csrfToken = data.csrfToken;
  applyPreferences({
    locale: data.user.preferred_locale || state.locale,
    theme: data.user.preferred_theme || state.theme
  });
  els.authShell.classList.add("hidden");
  els.appShell.classList.remove("hidden");
  await loadDashboard();
  showToast(t("toast.bypassSuccess"));
  startChromeExtensionDetection();
  injectContextForChromeExtension();
}

function showChromeToast(message) {
  const toastEl = document.getElementById("chrome-toast");
  const textEl = document.getElementById("chrome-toast-text");
  if (!toastEl || !textEl) return;
  textEl.textContent = message;
  toastEl.style.display = "flex";
  toastEl.classList.add("show");
  setTimeout(() => {
    toastEl.classList.remove("show");
    setTimeout(() => { toastEl.style.display = "none"; }, 400);
  }, 3000);
}

async function showHealth() {
  const health = await request("/api/health");
  showToast(t("toast.health", { service: health.service, mode: health.mode }));
}

document.addEventListener("mouseover", (event) => {
  const target = event.target.closest("[data-help-key]");
  if (!target) {
    hideTooltip();
    return;
  }
  showTooltip(target.dataset.helpKey, event);
});

document.addEventListener("mousemove", (event) => {
  if (els.tooltip.classList.contains("on")) {
    moveTooltip(event);
  }
});

document.addEventListener("mouseout", (event) => {
  if (event.target.closest("[data-help-key]")) {
    hideTooltip();
  }
});

document.addEventListener("focusin", (event) => {
  const target = event.target.closest("[data-help-key]");
  if (!target) {
    return;
  }
  showTooltipAtElement(target.dataset.helpKey, target);
});

document.addEventListener("focusout", (event) => {
  if (event.target.closest("[data-help-key]")) {
    hideTooltip();
  }
});

function setCopilotMode(mode) {
  state.copilotMode = mode;
  const badge = document.getElementById("copilot-mode-badge");
  const labels = {
    standard: "Standard",
    search: "🌐 Recherche web",
    deep: "🔬 Approfondie",
    "generate-article": "✍ Article",
    social: "📱 Réseaux"
  };
  if (badge) badge.textContent = labels[mode] || mode;
  const menu = document.getElementById("copilot-menu");
  if (menu) menu.style.display = "none";
  state.copilotMenuOpen = false;
  if (mode === "search") {
    showToast("Mode : Recherche web activé");
  } else if (mode === "deep") {
    showToast("Mode : Recherche approfondie activée");
  } else if (mode === "generate-article") {
    switchSection("marketing-editor");
  } else if (mode === "social") {
    switchSection("social-media");
  }
}

function toggleCopilotMenu() {
  const menu = document.getElementById("copilot-menu");
  if (!menu) return;
  state.copilotMenuOpen = !state.copilotMenuOpen;
  menu.style.display = state.copilotMenuOpen ? "block" : "none";
}

async function generateArticle() {
  const type = document.getElementById("editor-article-type")?.value || "article";
  const topic = document.getElementById("editor-topic")?.value || "";
  const editor = document.getElementById("article-editor");
  if (!editor) return;
  if (!topic.trim()) { showToast("Entrez un sujet d'article.", true); return; }

  const typeLabels = { article: "article de blog", newsletter: "newsletter", press: "communiqué de presse", bio: "biographie" };
  const prompt = `Rédige un ${typeLabels[type] || type} complet et professionnel en français sur le sujet suivant pour un label de musique : "${topic}". Inclus un titre accrocheur, une introduction, des sections structurées, et une conclusion.`;

  editor.value = "Génération en cours...";
  try {
    const csrfToken = state.auth?.csrfToken || state.csrfToken || document.querySelector('meta[name="csrf-token"]')?.content || "";
    const resp = await fetch("/api/copilot/messages", {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-csrf-token": csrfToken },
      body: JSON.stringify({ message: prompt, context: null, history: [], locale: state.locale, section: "marketing-editor", contextEntity: null })
    });
    if (!resp.ok) throw new Error("Erreur API");
    const data = await resp.json();
    editor.value = data.reply || data.message || "Aucun contenu généré.";
  } catch (e) {
    editor.value = `# ${topic}\n\nContenu généré localement.\n\n[Connectez le backend pour la génération AI complète]`;
  }
}

async function generateSocialPosts() {
  const topic = document.getElementById("social-topic")?.value || "";
  const grid = document.getElementById("social-posts-grid");
  if (!grid) return;
  if (!topic.trim()) { showToast("Entrez un sujet.", true); return; }

  const checkedPlatforms = Array.from(document.querySelectorAll(".social-check input:checked")).map(i => i.value);
  if (checkedPlatforms.length === 0) { showToast("Sélectionnez au moins une plateforme.", true); return; }

  grid.innerHTML = '<div class="social-empty">Génération en cours...</div>';

  const platformPrompts = {
    instagram: "Post Instagram (max 150 mots, emojis, hashtags)",
    twitter: "Tweet (max 280 caractères, percutant, hashtags)",
    facebook: "Post Facebook (3-5 phrases, engageant, lien implicite)",
    linkedin: "Post LinkedIn (professionnel, 100-150 mots, secteur musical)",
    tiktok: "Caption TikTok (court, accrocheur, 50 mots max, emojis)"
  };

  const csrfToken = state.auth?.csrfToken || state.csrfToken || "";
  const results = {};

  for (const platform of checkedPlatforms) {
    const prompt = `Génère un ${platformPrompts[platform]} en français pour le sujet : "${topic}". Label de musique.`;
    try {
      const resp = await fetch("/api/copilot/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json", "x-csrf-token": csrfToken },
        body: JSON.stringify({ message: prompt, context: null, history: [], locale: state.locale, section: "social-media", contextEntity: null })
      });
      if (resp.ok) {
        const data = await resp.json();
        results[platform] = data.reply || data.message || "";
      }
    } catch {
      results[platform] = `Post ${platform} pour : ${topic}`;
    }
  }

  grid.innerHTML = checkedPlatforms.map(p => `
    <div class="social-post-card">
      <div class="social-post-header">
        <span class="social-platform-tag">${p.charAt(0).toUpperCase() + p.slice(1)}</span>
        <button class="btn-ghost mini-btn" onclick="navigator.clipboard.writeText(this.closest('.social-post-card').querySelector('.social-post-text').value)">Copier</button>
      </div>
      <textarea class="social-post-text" rows="5">${escapeHtml(results[p] || "")}</textarea>
    </div>
  `).join("");
}

function copyArticle() {
  const editor = document.getElementById("article-editor");
  if (!editor) return;
  navigator.clipboard.writeText(editor.value).then(() => showToast("Article copié."));
}

function exportArticle() {
  const editor = document.getElementById("article-editor");
  if (!editor || !editor.value) return;
  const blob = new Blob([editor.value], { type: "text/plain" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "article-aria.txt";
  a.click();
  URL.revokeObjectURL(url);
}

document.addEventListener("click", async (event) => {
  const target = event.target.closest("[data-action], .auth-tab, .nav-sub-item[data-section]");
  if (!target) {
    if (event.target === els.overlay) {
      closeModal();
    }
    if (!event.target.closest(".lang-selector")) {
      closeLocaleMenus();
    }
    return;
  }

  if (target.classList.contains("auth-tab")) {
    const showBootstrap = target.dataset.authTab === "bootstrap";
    document.querySelectorAll(".auth-tab").forEach((node) => node.classList.toggle("active", node === target));
    els.bootstrapPanel.classList.toggle("hidden", !showBootstrap);
    els.loginPanel.classList.toggle("hidden", showBootstrap);
    return;
  }

  try {
    switch (target.dataset.action) {
      case "toggle-theme":
        await updatePreference({ theme: state.theme === "light" ? "dark" : "light" });
        break;
      case "toggle-locale-menu":
        closeLocaleMenus();
        target.closest(".lang-selector")?.querySelector(".lang-menu")?.classList.toggle("open");
        break;
      case "set-locale":
        closeLocaleMenus();
        await updatePreference({ locale: target.dataset.locale });
        break;
      case "reload":
        await loadDashboard();
        showToast(t("toast.reloaded"));
        break;
      case "show-health":
        await showHealth();
        break;
      case "switch-group":
        switchGroup(target.dataset.group);
        break;
      case "open-module":
        openModule(target.dataset.module);
        break;
      case "toggle-chrome-ack":
        await updateClaudeChromeCompanion({
          claudeChromeAcknowledged: !state.auth.claude_chrome_acknowledged,
          claudeChromeEnabled: state.auth.claude_chrome_enabled && !state.auth.claude_chrome_acknowledged
            ? false
            : state.auth.claude_chrome_enabled
        });
        break;
      case "toggle-chrome-site":
        await updateClaudeChromeCompanion({
          claudeChromeSiteApproved: !state.auth.claude_chrome_site_approved,
          claudeChromeEnabled: state.auth.claude_chrome_enabled && !state.auth.claude_chrome_site_approved
            ? false
            : state.auth.claude_chrome_enabled
        });
        break;
      case "toggle-chrome-companion":
        await updateClaudeChromeCompanion({
          claudeChromeEnabled: !state.auth.claude_chrome_enabled
        });
        break;
      case "copy-chrome-prompt":
        await copyClaudeChromePrompt();
        break;
      case "open-chrome-product":
        window.open(CLAUDE_CHROME_PRODUCT_URL, "_blank", "noopener");
        showToast(t("toast.chromeOpenDocs"));
        break;
      case "open-chrome-docs":
        window.open(CLAUDE_CHROME_HELP_URL, "_blank", "noopener");
        showToast(t("toast.chromeOpenDocs"));
        break;
      case "close-modal":
        closeModal();
        break;
      case "logout":
        await logout();
        break;
      case "clear-copilot":
        clearCopilot();
        break;
      case "send-copilot":
        await sendCopilotMessage();
        break;
      case "copilot-quick":
        await sendCopilotMessage(target.dataset.prompt);
        break;
      case "select-context":
        setCopilotContext({
          type: target.dataset.entityType,
          id: target.dataset.entityId
        });
        break;
      case "clear-context":
        clearCopilotContext();
        break;
      case "bypass-login":
        await bypassLogin();
        break;
      case "inject-chrome-context":
        injectContextForChromeExtension();
        showToast(t("toast.contextInjected"));
        break;
      case "open-chrome-panel":
        // Ouvre le side panel Claude via keyboard shortcut
        document.dispatchEvent(new KeyboardEvent("keydown", { key: "e", metaKey: true, bubbles: true }));
        showToast(t("agentic.chrome.openPanel"));
        break;
      case "rail-nav": {
        const railGroup = target.dataset.group;
        const railSection = target.dataset.section;
        openSubpanel(railGroup);
        if (railSection) {
          switchSection(railSection);
        } else {
          const preferred = GROUP_SECTIONS[railGroup]?.[0];
          if (preferred) switchSection(preferred);
        }
        break;
      }
      case "toggle-nav-group":
        toggleNavGroup(target.dataset.group);
        break;
      case "toggle-sidebar":
        toggleSidebar();
        break;
      case "nav-section":
        switchSection(target.dataset.section);
        break;
      case "toggle-copilot":
        toggleCopilot();
        break;
      case "toggle-copilot-menu":
        toggleCopilotMenu();
        break;
      case "set-copilot-mode":
        setCopilotMode(target.dataset.mode);
        break;
      case "generate-article":
        await generateArticle();
        break;
      case "generate-social-all":
        await generateSocialPosts();
        break;
      case "copy-article":
        copyArticle();
        break;
      case "export-article":
        exportArticle();
        break;
      case "open-add-contact":
        openAddContact();
        break;
      case "show-import-contacts":
        showImportContacts();
        break;
      case "open-new-campaign":
        openNewCampaign();
        break;
      case "open-new-invoice":
        openNewInvoice();
        break;
      case "open-add-memory":
        openAddMemory();
        break;
      case "open-add-skill":
        openAddSkill();
        break;
      case "open-add-declaration":
        openDeclarationModal();
        break;
      default:
        // Fallback: elements with data-section but no specific action handler
        if (target.dataset.section) switchSection(target.dataset.section);
        break;
    }
  } catch (error) {
    showToast(error.message, true);
  }
});

document.addEventListener("change", async (event) => {
  const target = event.target.closest("[data-action-change]");
  if (!target) {
    return;
  }

  try {
    switch (target.dataset.actionChange) {
      case "chrome-model":
        await updateClaudeChromeCompanion({
          claudeChromeModel: target.value
        });
        break;
      case "chrome-permission":
        await updateClaudeChromeCompanion({
          claudeChromePermissionMode: target.value
        });
        break;
      default:
        break;
    }
  } catch (error) {
    showToast(error.message, true);
  }
  // Media upload handler
  if (event.target.id === "media-upload") {
    const preview = document.getElementById("media-preview-row");
    if (!preview) return;
    const files = Array.from(event.target.files);
    files.forEach(file => {
      const reader = new FileReader();
      reader.onload = (e) => {
        const div = document.createElement("div");
        div.className = "media-preview-item";
        div.innerHTML = file.type.startsWith("image/")
          ? `<img src="${e.target.result}" style="max-height:80px;border-radius:6px"><span style="font-size:10px">${escapeHtml(file.name)}</span>`
          : `<div style="font-size:24px">🎥</div><span style="font-size:10px">${escapeHtml(file.name)}</span>`;
        preview.appendChild(div);
      };
      reader.readAsDataURL(file);
    });
  }
});

els.loginForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  try {
    await login(new FormData(event.currentTarget));
  } catch (error) {
    showToast(error.message, true);
  }
});

els.bootstrapForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  try {
    await bootstrapAdmin(new FormData(event.currentTarget));
  } catch (error) {
    showToast(error.message, true);
  }
});

els.moduleForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  try {
    await submitCurrentModule(new FormData(event.currentTarget));
  } catch (error) {
    showToast(error.message, true);
  }
});

els.copilotInput.addEventListener("keydown", async (event) => {
  if (event.key === "Enter" && !event.shiftKey) {
    event.preventDefault();
    try {
      await sendCopilotMessage();
    } catch (error) {
      showToast(error.message, true);
    }
  }
});

els.copilotInput.addEventListener("input", () => {
  els.copilotInput.style.height = "38px";
  els.copilotInput.style.height = `${Math.min(els.copilotInput.scrollHeight, 120)}px`;
});

window.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && els.overlay.classList.contains("show")) {
    closeModal();
  }

  const targetCard = event.target.closest(".list-card.selectable");
  if (targetCard && (event.key === "Enter" || event.key === " ")) {
    event.preventDefault();
    setCopilotContext({
      type: targetCard.dataset.entityType,
      id: targetCard.dataset.entityId
    });
  }
});

// ─── API HELPERS ────────────────────────────────────────────
async function apiGet(url) {
  return request(url);
}

async function apiRequest(method, url, body) {
  return request(url, { method, body: JSON.stringify(body) });
}

// ─── CONTACTS ───────────────────────────────────────────────
async function loadContacts() {
  const search = document.getElementById("contacts-search")?.value || "";
  const tag = document.getElementById("contacts-tag-filter")?.value || "";
  const params = new URLSearchParams({ limit: 100 });
  if (search) params.set("search", search);
  if (tag) params.set("tag", tag);
  try {
    const data = await apiGet(`/api/contacts?${params}`);
    renderContactsList(data.contacts || [], data.total || 0);
    const statsEl = document.getElementById("contacts-stats");
    if (statsEl) {
      const total = data.total || 0;
      const newsletter = (data.contacts || []).filter(c => c.subscribed_newsletter).length;
      statsEl.innerHTML = `
        <div class="report-stat" style="padding:8px 14px"><div class="report-stat-value">${total}</div><div class="report-stat-label">Total</div></div>
        <div class="report-stat" style="padding:8px 14px"><div class="report-stat-value">${newsletter}</div><div class="report-stat-label">Newsletter</div></div>
      `;
    }
  } catch (e) { /* silent */ }
}

function renderContactsList(contacts, total) {
  const list = document.getElementById("contacts-list");
  const count = document.getElementById("contacts-count");
  if (!list) return;
  if (count) count.textContent = `${total} contact${total > 1 ? "s" : ""}`;
  if (!contacts.length) {
    list.innerHTML = `<p class="empty-state">Aucun contact. Importez un CSV ou ajoutez manuellement.</p>`;
    return;
  }
  list.innerHTML = contacts.map(c => `
    <div class="contact-row" data-id="${escapeHtml(c.id)}">
      <div class="contact-avatar">${escapeHtml((c.first_name||"?")[0])}${escapeHtml((c.last_name||"")[0])}</div>
      <div class="contact-info">
        <div class="contact-name">${escapeHtml(c.first_name||"")} ${escapeHtml(c.last_name||"")}</div>
        <div class="contact-meta">${escapeHtml(c.email || "")}${c.company ? " · " + escapeHtml(c.company) : ""}${c.role ? " · " + escapeHtml(c.role) : ""}</div>
        <div class="contact-tags">${JSON.parse(c.tags||"[]").map(t => `<span class="contact-tag">${escapeHtml(t)}</span>`).join("")}</div>
      </div>
      <div class="contact-actions">
        ${c.subscribed_newsletter ? '<span class="contact-badge-newsletter">Newsletter</span>' : ""}
        <button class="icon-btn" title="Éditer" onclick="openEditContact('${escapeHtml(c.id)}')">&#x270F;</button>
        <button class="icon-btn" title="Supprimer" onclick="deleteContact('${escapeHtml(c.id)}')">&#x1F5D1;</button>
      </div>
    </div>
  `).join("");
}

function openAddContact() {
  document.getElementById("cf-id").value = "";
  document.getElementById("cf-first-name").value = "";
  document.getElementById("cf-last-name").value = "";
  document.getElementById("cf-email").value = "";
  document.getElementById("cf-phone").value = "";
  document.getElementById("cf-company").value = "";
  document.getElementById("cf-role").value = "";
  document.getElementById("cf-tags").value = "";
  document.getElementById("cf-notes").value = "";
  document.getElementById("cf-newsletter").checked = true;
  document.getElementById("contact-modal-title").textContent = "Nouveau contact";
  document.getElementById("contact-modal").classList.remove("hidden");
}

async function openEditContact(id) {
  const c = await apiGet(`/api/contacts/${id}`);
  if (!c || c.error) return;
  document.getElementById("cf-id").value = c.id;
  document.getElementById("cf-first-name").value = c.first_name;
  document.getElementById("cf-last-name").value = c.last_name;
  document.getElementById("cf-email").value = c.email;
  document.getElementById("cf-phone").value = c.phone;
  document.getElementById("cf-company").value = c.company;
  document.getElementById("cf-role").value = c.role;
  document.getElementById("cf-tags").value = JSON.parse(c.tags||"[]").join(", ");
  document.getElementById("cf-notes").value = c.notes;
  document.getElementById("cf-newsletter").checked = c.subscribed_newsletter;
  document.getElementById("contact-modal-title").textContent = "Modifier le contact";
  document.getElementById("contact-modal").classList.remove("hidden");
}

function closeContactModal() { document.getElementById("contact-modal").classList.add("hidden"); }

async function submitContactForm(e) {
  e.preventDefault();
  const id = document.getElementById("cf-id").value;
  const tags = document.getElementById("cf-tags").value.split(",").map(t => t.trim()).filter(Boolean);
  const payload = {
    firstName: document.getElementById("cf-first-name").value,
    lastName: document.getElementById("cf-last-name").value,
    email: document.getElementById("cf-email").value,
    phone: document.getElementById("cf-phone").value,
    company: document.getElementById("cf-company").value,
    role: document.getElementById("cf-role").value,
    tags,
    notes: document.getElementById("cf-notes").value,
    subscribedNewsletter: document.getElementById("cf-newsletter").checked
  };
  try {
    if (id) {
      await apiRequest("PUT", `/api/contacts/${id}`, payload);
      showToast("Contact mis à jour.");
    } else {
      await apiRequest("POST", "/api/contacts", payload);
      showToast("Contact ajouté.");
    }
    closeContactModal();
    loadContacts();
  } catch (err) { showToast(err.message || "Erreur", true); }
}

async function deleteContact(id) {
  if (!confirm("Supprimer ce contact ?")) return;
  await apiRequest("DELETE", `/api/contacts/${id}`, {});
  loadContacts();
}

function searchContacts(_val) { clearTimeout(window._csTimer); window._csTimer = setTimeout(loadContacts, 300); }
function applyContactFilter() { loadContacts(); }

function showImportContacts() { document.getElementById("import-contacts-modal").classList.remove("hidden"); }
function closeImportModal() { document.getElementById("import-contacts-modal").classList.add("hidden"); }

async function importContactsFromCSV() {
  const file = document.getElementById("csv-file-input").files[0];
  if (!file) return;
  const text = await file.text();
  const sep = text.includes(";") ? ";" : ",";
  const lines = text.trim().split("\n");
  const headers = lines[0].split(sep).map(h => h.trim().toLowerCase().replace(/[^a-z_]/g,""));
  const rows = lines.slice(1).map(line => {
    const vals = line.split(sep);
    const obj = {};
    headers.forEach((h, i) => { obj[h] = (vals[i]||"").trim().replace(/^"|"$/g,""); });
    return {
      firstName: obj.firstname || obj.prenom || obj.first_name || "",
      lastName: obj.lastname || obj.nom || obj.last_name || "",
      email: obj.email || obj.mail || "",
      phone: obj.phone || obj.telephone || obj.tel || "",
      company: obj.company || obj.societe || obj.organisation || "",
      role: obj.role || obj.fonction || "",
      tags: (obj.tags || "").split("|").map(t => t.trim()).filter(Boolean)
    };
  }).filter(r => r.email);
  document.getElementById("csv-preview").textContent = `${rows.length} contacts détectés avec email valide.`;
  if (!rows.length) return;
  const result = await apiRequest("POST", "/api/contacts/import", { rows });
  showToast(`Import : ${result.imported} ajoutés, ${result.skipped} ignorés.`);
  closeImportModal();
  loadContacts();
}

// ─── MAILING ────────────────────────────────────────────────
async function loadCampaigns() {
  const data = await apiGet("/api/mailing/campaigns");
  const list = document.getElementById("email-campaigns-list");
  if (!list) return;
  const statsEl = document.getElementById("mailing-stats");
  if (statsEl && Array.isArray(data)) {
    const sent = data.filter(c => c.status === "sent").length;
    const totalSent = data.reduce((s, c) => s + (c.sent_count || 0), 0);
    statsEl.innerHTML = `
      <div class="report-stat" style="padding:8px 14px"><div class="report-stat-value">${data.length}</div><div class="report-stat-label">Campagnes</div></div>
      <div class="report-stat" style="padding:8px 14px"><div class="report-stat-value">${sent}</div><div class="report-stat-label">Envoyées</div></div>
      <div class="report-stat" style="padding:8px 14px"><div class="report-stat-value">${totalSent}</div><div class="report-stat-label">Emails</div></div>
    `;
  }
  if (!data.length) { list.innerHTML = `<p class="empty-state">Aucune campagne.</p>`; return; }
  list.innerHTML = data.map(c => `
    <div class="contact-row">
      <div class="contact-info">
        <div class="contact-name">${escapeHtml(c.subject)}</div>
        <div class="contact-meta">${escapeHtml(c.status)} · ${c.sent_count || 0} envoyés · ${new Date(c.created_at).toLocaleDateString("fr")}</div>
      </div>
      <div class="contact-actions">
        ${c.status === "draft" ? `<button class="btn-ghost" style="font-size:11px" onclick="sendCampaign('${escapeHtml(c.id)}')">Envoyer</button>` : ""}
      </div>
    </div>
  `).join("");
}

function openNewCampaign() { document.getElementById("campaign-modal").classList.remove("hidden"); }
function closeCampaignModal() { document.getElementById("campaign-modal").classList.add("hidden"); }

async function submitCampaignForm(e) {
  e.preventDefault();
  const tags = (document.getElementById("camp-tags").value||"").split(",").map(t=>t.trim()).filter(Boolean);
  const payload = {
    subject: document.getElementById("camp-subject").value,
    bodyHtml: document.getElementById("camp-body").value,
    fromName: document.getElementById("camp-from-name").value,
    fromEmail: document.getElementById("camp-from-email").value,
    targetTags: tags
  };
  await apiRequest("POST", "/api/mailing/campaigns", payload);
  showToast("Campagne sauvegardée.");
  closeCampaignModal();
  loadCampaigns();
}

async function previewCampaignRecipients() {
  const tags = (document.getElementById("camp-tags").value||"").split(",").map(t=>t.trim()).filter(Boolean);
  const preview = document.getElementById("camp-recipients-preview");
  if (!preview) return;
  const qs = new URLSearchParams({ limit: 1 });
  if (tags.length) qs.set("tag", tags[0]);
  const data = await apiGet(`/api/contacts?${qs}`);
  preview.textContent = `${data.total ?? 0} destinataire(s) correspondant(s).`;
}

async function sendCampaign(id) {
  if (!confirm("Envoyer cette campagne à tous les contacts abonnés ?")) return;
  const r = await apiRequest("POST", `/api/mailing/campaigns/${id}/send`, {});
  showToast(r.simulated
    ? `Simulation : ${r.sent} envois. Configurer SMTP dans Société pour l'envoi réel.`
    : `${r.sent}/${r.total} emails envoyés.`);
  loadCampaigns();
}

// ─── FACTURES ───────────────────────────────────────────────
let invoiceLineCount = 0;

async function loadInvoices() {
  const data = await apiGet("/api/invoices");
  const list = document.getElementById("invoices-list");
  if (!list) return;
  const rows = Array.isArray(data) ? data : [];
  const statsEl = document.getElementById("invoices-stats");
  if (statsEl) {
    const totalAmount = rows.reduce((s, r) => s + Number(r.total || 0), 0);
    const paidAmount = rows.filter(r => r.status === "paid").reduce((s, r) => s + Number(r.total || 0), 0);
    statsEl.innerHTML = `
      <div class="report-stat" style="padding:8px 14px"><div class="report-stat-value">${rows.length}</div><div class="report-stat-label">Factures</div></div>
      <div class="report-stat" style="padding:8px 14px"><div class="report-stat-value">${totalAmount.toFixed(0)}€</div><div class="report-stat-label">Total</div></div>
      <div class="report-stat" style="padding:8px 14px"><div class="report-stat-value">${paidAmount.toFixed(0)}€</div><div class="report-stat-label">Payé</div></div>
    `;
  }
  if (!rows.length) { list.innerHTML = `<p class="empty-state">Aucune facture.</p>`; return; }
  const statusColor = { draft:"#a1a1a5", sent:"#2a63a8", paid:"#1a7a5e", overdue:"#c44b30", cancelled:"#6b6b6f" };
  list.innerHTML = rows.map(inv => `
    <div class="contact-row">
      <div class="contact-info">
        <div class="contact-name">${escapeHtml(inv.invoice_number)} — ${escapeHtml(inv.contact_name||"Sans contact")}</div>
        <div class="contact-meta">${new Date(inv.issue_date).toLocaleDateString("fr")} · Total : ${Number(inv.total).toFixed(2)} €</div>
      </div>
      <div class="contact-actions">
        <span style="font-size:11px;color:${statusColor[inv.status]||"#a1a1a5"}">${escapeHtml((inv.status||"").toUpperCase())}</span>
        ${inv.status==="draft"?`<button class="btn-ghost" style="font-size:11px" onclick="markInvoiceSent('${escapeHtml(inv.id)}')">Marquer envoyée</button>`:""}
        ${inv.status==="sent"?`<button class="btn-ghost" style="font-size:11px" onclick="markInvoicePaid('${escapeHtml(inv.id)}')">Marquer payée</button>`:""}
      </div>
    </div>
  `).join("");
}

function openNewInvoice() {
  invoiceLineCount = 0;
  document.getElementById("invoice-lines").innerHTML = "";
  document.getElementById("inv-notes").value = "";
  document.getElementById("inv-vat").value = "20";
  document.getElementById("inv-total-preview").textContent = "0,00 €";
  const today = new Date().toISOString().split("T")[0];
  document.getElementById("inv-issue-date").value = today;
  const due = new Date(); due.setDate(due.getDate() + 30);
  document.getElementById("inv-due-date").value = due.toISOString().split("T")[0];
  addInvoiceLine();
  apiGet("/api/contacts?limit=200").then(data => {
    const sel = document.getElementById("inv-contact");
    sel.innerHTML = `<option value="">— Sans contact —</option>` +
      (data.contacts||[]).map(c => `<option value="${c.id}">${c.first_name} ${c.last_name}${c.company ? " ("+c.company+")" : ""}</option>`).join("");
  });
  document.getElementById("invoice-modal").classList.remove("hidden");
}

function closeInvoiceModal() { document.getElementById("invoice-modal").classList.add("hidden"); }

function addInvoiceLine() {
  invoiceLineCount++;
  const i = invoiceLineCount;
  const lines = document.getElementById("invoice-lines");
  const div = document.createElement("div");
  div.id = `inv-line-${i}`;
  div.style = "display:grid;grid-template-columns:3fr 1fr 1fr auto;gap:6px;align-items:center";
  div.innerHTML = `
    <input type="text" placeholder="Description" class="editor-input" id="inv-desc-${i}">
    <input type="number" placeholder="Qté" class="editor-input" value="1" min="0" step="0.01" id="inv-qty-${i}" oninput="calcInvoiceTotal()">
    <input type="number" placeholder="PU HT €" class="editor-input" value="0" min="0" step="0.01" id="inv-pu-${i}" oninput="calcInvoiceTotal()">
    <button type="button" class="icon-btn" onclick="removeInvoiceLine(${i})" title="Supprimer">&#x2715;</button>
  `;
  lines.appendChild(div);
}

function removeInvoiceLine(i) {
  const el = document.getElementById(`inv-line-${i}`);
  if (el) el.remove();
  calcInvoiceTotal();
}

function calcInvoiceTotal() {
  let sub = 0;
  for (let i = 1; i <= invoiceLineCount; i++) {
    const qty = parseFloat(document.getElementById(`inv-qty-${i}`)?.value) || 0;
    const pu = parseFloat(document.getElementById(`inv-pu-${i}`)?.value) || 0;
    sub += qty * pu;
  }
  const vat = parseFloat(document.getElementById("inv-vat")?.value) || 0;
  const total = sub + sub * vat / 100;
  const el = document.getElementById("inv-total-preview");
  if (el) el.textContent = total.toLocaleString("fr-FR", { style:"currency", currency:"EUR" });
}

async function submitInvoiceForm(e) {
  e.preventDefault();
  const lines = [];
  for (let i = 1; i <= invoiceLineCount; i++) {
    const desc = document.getElementById(`inv-desc-${i}`)?.value;
    const qty = parseFloat(document.getElementById(`inv-qty-${i}`)?.value) || 0;
    const pu = parseFloat(document.getElementById(`inv-pu-${i}`)?.value) || 0;
    if (desc && qty) lines.push({ description: desc, quantity: qty, unit_price: pu });
  }
  if (!lines.length) { showToast("Ajouter au moins une ligne.", true); return; }
  const payload = {
    contactId: document.getElementById("inv-contact").value,
    issueDate: document.getElementById("inv-issue-date").value,
    dueDate: document.getElementById("inv-due-date").value,
    vatRate: parseFloat(document.getElementById("inv-vat").value) || 20,
    lines,
    notes: document.getElementById("inv-notes").value
  };
  const r = await apiRequest("POST", "/api/invoices", payload);
  showToast(`Facture ${r.invoiceNumber} créée — ${Number(r.total).toFixed(2)} € TTC`);
  closeInvoiceModal();
  loadInvoices();
}

async function markInvoiceSent(id) {
  await apiRequest("PATCH", `/api/invoices/${id}/status`, { status: "sent" });
  loadInvoices();
}
async function markInvoicePaid(id) {
  await apiRequest("PATCH", `/api/invoices/${id}/status`, { status: "paid" });
  loadInvoices();
}

// ─── SOCIÉTÉ ────────────────────────────────────────────────
async function loadCompanyProfile() {
  const p = await apiGet("/api/company");
  const fields = {
    "cp-name": p.name, "cp-legal-form": p.legal_form, "cp-siret": p.siret,
    "cp-siren": p.siren, "cp-vat": p.vat_number, "cp-address": p.address,
    "cp-zip": p.zip_code, "cp-city": p.city, "cp-country": p.country,
    "cp-email": p.email, "cp-phone": p.phone, "cp-website": p.website, "cp-logo": p.logo_url,
    "cp-iban": p.bank_iban, "cp-bic": p.bank_bic,
    "smtp-host": p.smtp?.smtp_host, "smtp-port": p.smtp?.smtp_port,
    "smtp-user": p.smtp?.smtp_user
  };
  Object.entries(fields).forEach(([id, val]) => {
    const el = document.getElementById(id);
    if (el && val != null) el.value = val;
  });
}

async function saveCompanyProfile() {
  const g = id => document.getElementById(id)?.value || "";
  const payload = {
    name: g("cp-name"), legalForm: g("cp-legal-form"), siret: g("cp-siret"),
    siren: g("cp-siren"), vatNumber: g("cp-vat"), address: g("cp-address"),
    zipCode: g("cp-zip"), city: g("cp-city"), country: g("cp-country"),
    email: g("cp-email"), phone: g("cp-phone"), website: g("cp-website"),
    logoUrl: g("cp-logo"), bankIban: g("cp-iban"), bankBic: g("cp-bic"),
    smtp: {
      smtpHost: g("smtp-host"),
      smtpPort: Number(g("smtp-port")) || 587,
      smtpUser: g("smtp-user"),
      smtpPass: g("smtp-pass"),
      smtpSecure: false
    }
  };
  await apiRequest("POST", "/api/company", payload);
  showToast("Profil société enregistré.");
}

// ─── MÉMOIRE ────────────────────────────────────────────────
async function loadMemory() {
  const [entries, skills] = await Promise.all([
    apiGet("/api/memory/entries"),
    apiGet("/api/memory/skills")
  ]);
  renderMemoryList(entries);
  renderSkillsList(skills);
}

function renderMemoryList(entries) {
  const list = document.getElementById("memory-list");
  if (!list) return;
  if (!entries.length) { list.innerHTML = `<p class="empty-state">Aucune entrée mémorisée.</p>`; return; }
  const catColors = { general:"#a1a1a5", artist:"#c49840", finance:"#1a7a5e", legal:"#6b48b8", contact:"#2a63a8", process:"#b04898" };
  list.innerHTML = entries.map(m => `
    <div class="contact-row" style="padding:10px 12px">
      <div class="contact-info">
        <div style="display:flex;gap:6px;align-items:center">
          <span style="font-size:10px;font-family:var(--font-mono);color:${catColors[m.category]||"#a1a1a5"};text-transform:uppercase">${escapeHtml(m.category)}</span>
          <span class="contact-name" style="font-size:13px">${escapeHtml(m.title)}</span>
        </div>
        <div class="contact-meta" style="font-size:12px;margin-top:2px">${escapeHtml((m.content||"").substring(0,100))}${(m.content||"").length>100?"...":""}</div>
      </div>
      <button class="icon-btn" onclick="deleteMemoryEntry('${escapeHtml(m.id)}')" title="Supprimer">&#x1F5D1;</button>
    </div>
  `).join("");
}

function renderSkillsList(skills) {
  const list = document.getElementById("skills-list");
  if (!list) return;
  if (!skills.length) { list.innerHTML = `<p class="empty-state">Aucune compétence configurée.</p>`; return; }
  list.innerHTML = skills.map(s => `
    <div class="contact-row" style="padding:10px 12px">
      <div class="contact-info">
        <div style="display:flex;gap:6px;align-items:center">
          <div class="contact-name" style="font-size:13px">${escapeHtml(s.name)}</div>
          ${s.is_active ? '<span style="font-size:10px;color:#1a7a5e">Actif</span>' : '<span style="font-size:10px;color:#a1a1a5">Inactif</span>'}
        </div>
        <div class="contact-meta" style="font-size:12px">${escapeHtml(s.description)}</div>
      </div>
      <div style="display:flex;gap:4px">
        <button class="icon-btn" onclick="toggleSkill('${escapeHtml(s.id)}',${!s.is_active})" title="${s.is_active?"Désactiver":"Activer"}">${s.is_active?"&#x23F8;":"&#x25B6;"}</button>
        <button class="icon-btn" onclick="deleteSkill('${escapeHtml(s.id)}')" title="Supprimer">&#x1F5D1;</button>
      </div>
    </div>
  `).join("");
}

function openAddMemory() { document.getElementById("memory-modal").classList.remove("hidden"); }
function closeMemoryModal() { document.getElementById("memory-modal").classList.add("hidden"); }

async function submitMemoryForm(e) {
  e.preventDefault();
  const tags = (document.getElementById("mem-tags").value||"").split(",").map(t=>t.trim()).filter(Boolean);
  await apiRequest("POST", "/api/memory/entries", {
    category: document.getElementById("mem-category").value,
    title: document.getElementById("mem-title").value,
    content: document.getElementById("mem-content").value,
    tags
  });
  showToast("Mémorisé.");
  closeMemoryModal();
  loadMemory();
}

async function deleteMemoryEntry(id) {
  await apiRequest("DELETE", `/api/memory/entries/${id}`, {});
  loadMemory();
}

function openAddSkill() { document.getElementById("skill-modal").classList.remove("hidden"); }
function closeSkillModal() { document.getElementById("skill-modal").classList.add("hidden"); }

async function submitSkillForm(e) {
  e.preventDefault();
  await apiRequest("POST", "/api/memory/skills", {
    name: document.getElementById("skill-name").value,
    description: document.getElementById("skill-desc").value,
    promptFragment: document.getElementById("skill-prompt").value
  });
  showToast("Compétence ajoutée.");
  closeSkillModal();
  loadMemory();
}

async function toggleSkill(id, active) {
  await apiRequest("PATCH", `/api/memory/skills/${id}`, { isActive: active });
  loadMemory();
}

async function deleteSkill(id) {
  await apiRequest("DELETE", `/api/memory/skills/${id}`, {});
  loadMemory();
}

// ─── VISUELS & SMART URL ────────────────────────────────────
function previewVisual(input) {
  const preview = document.getElementById("visual-preview");
  if (!preview || !input.files[0]) return;
  const url = URL.createObjectURL(input.files[0]);
  preview.innerHTML = `<img src="${url}" style="width:100%;height:200px;object-fit:cover;border-radius:8px">`;
}

async function generateSmartUrl() {
  const title = document.getElementById("smart-title")?.value.trim();
  if (!title) { showToast("Saisis un titre de sortie.", true); return; }
  const spotify = document.getElementById("smart-spotify")?.value.trim();
  const youtube = document.getElementById("smart-youtube")?.value.trim();
  const apple = document.getElementById("smart-apple")?.value.trim();
  const deezer = document.getElementById("smart-deezer")?.value.trim();
  const sourceUrl = spotify || youtube || apple || deezer;
  if (!sourceUrl) { showToast("Ajoute au moins un lien de plateforme.", true); return; }

  showToast("Recherche en cours...");
  try {
    const resp = await fetch(`https://api.song.link/v1-alpha.1/links?url=${encodeURIComponent(sourceUrl)}`);
    if (!resp.ok) throw new Error("Odesli API error");
    const data = await resp.json();

    const result = document.getElementById("smart-url-result");
    const output = document.getElementById("smart-url-output");
    const pageTitle = document.getElementById("smart-page-title");
    const pageLinks = document.getElementById("smart-page-links");

    output.value = data.pageUrl || `https://song.link/s/${sourceUrl}`;
    pageTitle.textContent = title;

    const platformNames = {
      spotify: "🎵 Spotify", youtube: "▶️ YouTube", youtubeMusic: "🎶 YouTube Music",
      appleMusic: "🍎 Apple Music", deezer: "💜 Deezer", tidal: "🌊 Tidal",
      amazonMusic: "📦 Amazon Music", soundcloud: "☁️ SoundCloud"
    };
    const links = Object.entries(data.linksByPlatform || {})
      .filter(([, v]) => v.url)
      .map(([k, v]) => `<a href="${v.url}" target="_blank" style="color:var(--gold);text-decoration:none;font-size:12px">${platformNames[k] || k}</a>`)
      .join("");
    pageLinks.innerHTML = links || "Aucun lien trouvé";
    result.style.display = "block";
    showToast("Smart URL générée !");
  } catch(e) {
    // Fallback si API échoue
    const result = document.getElementById("smart-url-result");
    const output = document.getElementById("smart-url-output");
    const pageTitle = document.getElementById("smart-page-title");
    const pageLinks = document.getElementById("smart-page-links");
    output.value = `https://song.link/${encodeURIComponent(sourceUrl)}`;
    pageTitle.textContent = title;
    const links = [
      { label: "🎵 Spotify", url: spotify },
      { label: "▶️ YouTube", url: youtube },
      { label: "🍎 Apple Music", url: apple },
      { label: "💜 Deezer", url: deezer }
    ].filter(l => l.url);
    pageLinks.innerHTML = links.map(l => `<a href="${l.url}" target="_blank" style="color:var(--gold);text-decoration:none;font-size:12px">${l.label}</a>`).join("");
    result.style.display = "block";
    showToast("Smart URL générée (mode hors-ligne).");
  }
}

function copySmartUrl() {
  const val = document.getElementById("smart-url-output")?.value;
  if (!val) return;
  navigator.clipboard.writeText(val).then(() => showToast("URL copiée !"));
}

// ─── RAPPORTS ────────────────────────────────────────────────
async function generateReport(type) {
  const output = document.getElementById("report-output");
  const content = document.getElementById("report-content");
  const title = document.getElementById("report-title");
  if (!output || !content) return;

  const titles = { summary: "Rapport global du label", financial: "Rapport financier", catalogue: "Rapport catalogue", activity: "Rapport d'activité" };
  title.textContent = titles[type] || "Rapport";
  content.innerHTML = '<div style="text-align:center;padding:30px;color:var(--text-faint)">Génération en cours...</div>';
  output.style.display = "block";

  try {
    const data = await apiGet(`/api/reports/${type}`);
    const date = new Date(data.generatedAt).toLocaleString("fr-FR");
    let html = `<div style="margin-bottom:16px;font-size:11px;color:var(--text-faint)">Généré le ${date}</div>`;

    if (type === "summary") {
      const totalWorks = data.works.reduce((s, r) => s + Number(r.total), 0);
      const totalRecordings = data.recordings.reduce((s, r) => s + Number(r.total), 0);
      const totalContracts = data.contracts.reduce((s, r) => s + Number(r.total), 0);
      const totalCampaigns = data.campaigns.reduce((s, r) => s + Number(r.total), 0);
      const totalContacts = Number(data.contacts?.total || 0);
      const totalTasks = data.tasks.reduce((s, r) => s + Number(r.total), 0);
      const invoiceRevenue = data.invoices.filter(r => r.status === "paid").reduce((s, r) => s + Number(r.revenue || 0), 0);
      const grantAwarded = data.grants.filter(r => r.status === "won").reduce((s, r) => s + Number(r.awarded || 0), 0);

      html += `<div style="display:flex;flex-wrap:wrap;gap:12px;margin-bottom:20px">`;
      html += `<div class="report-stat"><div class="report-stat-value">${totalWorks}</div><div class="report-stat-label">Œuvres</div></div>`;
      html += `<div class="report-stat"><div class="report-stat-value">${totalRecordings}</div><div class="report-stat-label">Masters</div></div>`;
      html += `<div class="report-stat"><div class="report-stat-value">${totalContracts}</div><div class="report-stat-label">Contrats</div></div>`;
      html += `<div class="report-stat"><div class="report-stat-value">${totalCampaigns}</div><div class="report-stat-label">Campagnes</div></div>`;
      html += `<div class="report-stat"><div class="report-stat-value">${totalContacts}</div><div class="report-stat-label">Contacts</div></div>`;
      html += `<div class="report-stat"><div class="report-stat-value">${totalTasks}</div><div class="report-stat-label">Tâches</div></div>`;
      html += `<div class="report-stat"><div class="report-stat-value">${invoiceRevenue.toFixed(0)}€</div><div class="report-stat-label">Facturé (payé)</div></div>`;
      html += `<div class="report-stat"><div class="report-stat-value">${grantAwarded.toFixed(0)}€</div><div class="report-stat-label">Subventions</div></div>`;
      html += `</div>`;

      if (data.works.length) {
        html += `<h3 style="font-size:13px;margin:16px 0 8px;color:var(--text)">Œuvres par statut</h3>`;
        html += `<table class="report-table"><tr><th>Statut</th><th>Type</th><th>Nombre</th></tr>`;
        data.works.forEach(r => { html += `<tr><td>${r.status}</td><td>${r.work_type||""}</td><td>${r.total}</td></tr>`; });
        html += `</table>`;
      }
      if (data.tasks.length) {
        html += `<h3 style="font-size:13px;margin:16px 0 8px;color:var(--text)">Tâches par statut et priorité</h3>`;
        html += `<table class="report-table"><tr><th>Statut</th><th>Priorité</th><th>Nombre</th></tr>`;
        data.tasks.forEach(r => { html += `<tr><td>${r.status}</td><td>${r.priority||""}</td><td>${r.total}</td></tr>`; });
        html += `</table>`;
      }
    }

    else if (type === "financial") {
      if (data.invoices.length) {
        const totalInvoices = data.invoices.reduce((s, r) => s + Number(r.total || 0), 0);
        html += `<h3 style="font-size:13px;margin:8px 0;color:var(--text)">Factures (${data.invoices.length}) — Total: ${totalInvoices.toFixed(2)}€</h3>`;
        html += `<table class="report-table"><tr><th>N°</th><th>Statut</th><th>Date</th><th>HT</th><th>TVA</th><th>TTC</th></tr>`;
        data.invoices.forEach(r => {
          html += `<tr><td>${r.invoice_number||""}</td><td>${r.status}</td><td>${r.issue_date||""}</td><td>${Number(r.subtotal||0).toFixed(2)}€</td><td>${Number(r.vat_amount||0).toFixed(2)}€</td><td>${Number(r.total||0).toFixed(2)}€</td></tr>`;
        });
        html += `</table>`;
      }
      if (data.grants.length) {
        html += `<h3 style="font-size:13px;margin:16px 0 8px;color:var(--text)">Subventions</h3>`;
        html += `<table class="report-table"><tr><th>Nom</th><th>Organisme</th><th>Statut</th><th>Demandé</th><th>Obtenu</th></tr>`;
        data.grants.forEach(r => {
          html += `<tr><td>${r.name}</td><td>${r.organization}</td><td>${r.status}</td><td>${Number(r.requested_amount||0).toFixed(0)}€</td><td>${Number(r.awarded_amount||0).toFixed(0)}€</td></tr>`;
        });
        html += `</table>`;
      }
      if (data.royalties.length) {
        html += `<h3 style="font-size:13px;margin:16px 0 8px;color:var(--text)">Royalties</h3>`;
        html += `<table class="report-table"><tr><th>Plateforme</th><th>Territoire</th><th>Période</th><th>Attendu</th><th>Reçu</th><th>Statut</th></tr>`;
        data.royalties.forEach(r => {
          html += `<tr><td>${r.platform}</td><td>${r.territory}</td><td>${r.period_start||""} → ${r.period_end||""}</td><td>${Number(r.expected_amount||0).toFixed(2)}€</td><td>${Number(r.received_amount||0).toFixed(2)}€</td><td>${r.status}</td></tr>`;
        });
        html += `</table>`;
      }
      if (!data.invoices.length && !data.grants.length && !data.royalties.length) {
        html += `<p style="color:var(--text-faint)">Aucune donnée financière pour le moment. Ajoutez des factures, subventions ou royalties.</p>`;
      }
    }

    else if (type === "catalogue") {
      if (data.works.length) {
        html += `<h3 style="font-size:13px;margin:8px 0;color:var(--text)">Œuvres (${data.works.length})</h3>`;
        html += `<table class="report-table"><tr><th>Titre</th><th>Artiste</th><th>Type</th><th>Statut</th><th>Société</th><th>ISWC</th><th>Part édition</th></tr>`;
        data.works.forEach(r => {
          html += `<tr><td>${r.title}</td><td>${r.artist_name}</td><td>${r.work_type}</td><td>${r.status}</td><td>${r.society||""}</td><td>${r.iswc||""}</td><td>${r.publishing_share||0}%</td></tr>`;
        });
        html += `</table>`;
      }
      if (data.recordings.length) {
        html += `<h3 style="font-size:13px;margin:16px 0 8px;color:var(--text)">Masters (${data.recordings.length})</h3>`;
        html += `<table class="report-table"><tr><th>Titre</th><th>ISRC</th><th>Type</th><th>Label</th><th>Distributeur</th></tr>`;
        data.recordings.forEach(r => {
          html += `<tr><td>${r.title}</td><td>${r.isrc||""}</td><td>${r.recording_type}</td><td>${r.label_name||""}</td><td>${r.distributor||""}</td></tr>`;
        });
        html += `</table>`;
      }
      if (!data.works.length && !data.recordings.length) {
        html += `<p style="color:var(--text-faint)">Le catalogue est vide. Ajoutez des œuvres et masters.</p>`;
      }
    }

    else if (type === "activity") {
      if (data.recentWorks.length) {
        html += `<h3 style="font-size:13px;margin:8px 0;color:var(--text)">Dernières œuvres</h3>`;
        html += `<table class="report-table"><tr><th>Titre</th><th>Artiste</th><th>Statut</th><th>Date</th></tr>`;
        data.recentWorks.forEach(r => { html += `<tr><td>${r.title}</td><td>${r.artist_name}</td><td>${r.status}</td><td>${r.created_at ? new Date(r.created_at).toLocaleDateString("fr-FR") : ""}</td></tr>`; });
        html += `</table>`;
      }
      if (data.recentTasks.length) {
        html += `<h3 style="font-size:13px;margin:16px 0 8px;color:var(--text)">Dernières tâches</h3>`;
        html += `<table class="report-table"><tr><th>Titre</th><th>Catégorie</th><th>Priorité</th><th>Statut</th><th>Échéance</th></tr>`;
        data.recentTasks.forEach(r => { html += `<tr><td>${r.title}</td><td>${r.category}</td><td>${r.priority}</td><td>${r.status}</td><td>${r.due_date||""}</td></tr>`; });
        html += `</table>`;
      }
      if (data.recentContracts.length) {
        html += `<h3 style="font-size:13px;margin:16px 0 8px;color:var(--text)">Derniers contrats</h3>`;
        html += `<table class="report-table"><tr><th>Titre</th><th>Artiste</th><th>Type</th><th>Statut</th></tr>`;
        data.recentContracts.forEach(r => { html += `<tr><td>${r.title}</td><td>${r.artist_name}</td><td>${r.contract_type}</td><td>${r.status}</td></tr>`; });
        html += `</table>`;
      }
      if (!data.recentWorks.length && !data.recentTasks.length && !data.recentContracts.length) {
        html += `<p style="color:var(--text-faint)">Aucune activité récente. Commencez à créer du contenu.</p>`;
      }
    }

    content.innerHTML = html;
  } catch(e) {
    content.innerHTML = `<div style="color:var(--red);padding:20px">Erreur lors de la génération : ${e.message}</div>`;
  }
}

function exportReportCSV() {
  const table = document.querySelector("#report-content .report-table");
  if (!table) { showToast("Aucune donnée à exporter.", true); return; }
  const rows = Array.from(table.querySelectorAll("tr"));
  const csv = rows.map(row =>
    Array.from(row.querySelectorAll("th, td")).map(cell => `"${cell.textContent.replace(/"/g, '""')}"`).join(";")
  ).join("\n");
  const blob = new Blob(["\uFEFF" + csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url; a.download = `rapport_aria_${new Date().toISOString().slice(0,10)}.csv`; a.click();
  URL.revokeObjectURL(url);
  showToast("CSV exporté !");
}

function printReport() {
  const content = document.getElementById("report-content");
  if (!content) return;
  const win = window.open("", "_blank");
  win.document.write(`<html><head><title>Rapport ARIA</title><style>body{font-family:system-ui;padding:30px;color:#1a1612}table{width:100%;border-collapse:collapse;font-size:12px;margin:12px 0}th{text-align:left;padding:8px;border-bottom:2px solid #e4ddd2;font-size:10px;text-transform:uppercase;color:#5c4f3e}td{padding:6px 8px;border-bottom:1px solid #ede8df}h3{margin:16px 0 6px;font-size:14px}.report-stat{display:inline-flex;flex-direction:column;align-items:center;padding:12px 20px;background:#f8f5ef;border-radius:10px;margin:4px}.report-stat-value{font-size:22px;font-weight:700;color:#8b5e00}.report-stat-label{font-size:10px;color:#5c4f3e;text-transform:uppercase}</style></head><body><h1 style="color:#8b5e00">ARIA Label Manager — Rapport</h1>${content.innerHTML}</body></html>`);
  win.document.close();
  win.print();
}

// ─── AGENT VOCAL IA — STT / TTS BIDIRECTIONNEL ─────────────
let voiceRecognition = null;
let voiceIsRecording = false;
let voiceSynthesis = window.speechSynthesis;

function toggleVoiceInput() {
  if (voiceIsRecording) {
    stopVoiceInput();
  } else {
    startVoiceInput();
  }
}

function startVoiceInput() {
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SpeechRecognition) {
    showToast("La reconnaissance vocale n'est pas supportée par ce navigateur. Utilisez Chrome ou Edge.", true);
    return;
  }
  voiceRecognition = new SpeechRecognition();
  voiceRecognition.lang = state.locale === "fr" ? "fr-FR" : "en-US";
  voiceRecognition.continuous = true;
  voiceRecognition.interimResults = true;

  const btn = document.getElementById("voice-btn");
  const input = document.getElementById("copilot-input");

  voiceRecognition.onstart = () => {
    voiceIsRecording = true;
    if (btn) btn.classList.add("recording");
    showToast("\uD83C\uDF99\uFE0F Écoute en cours... Parlez à ARIA");
  };

  voiceRecognition.onresult = (event) => {
    let transcript = "";
    for (let i = event.resultIndex; i < event.results.length; i++) {
      transcript += event.results[i][0].transcript;
    }
    if (input) input.value = transcript;
  };

  voiceRecognition.onerror = (event) => {
    console.error("Voice error:", event.error);
    if (event.error === "not-allowed") {
      showToast("Accès au micro refusé. Autorisez le micro dans les paramètres du navigateur.", true);
    }
    stopVoiceInput();
  };

  voiceRecognition.onend = () => {
    if (voiceIsRecording) {
      // Si on était en mode continu et ça s'arrête, on envoie le message
      const input = document.getElementById("copilot-input");
      if (input && input.value.trim()) {
        // Soumettre automatiquement le message après fin de la dictée
        const sendBtn = document.querySelector('[data-action="send-copilot"]');
        if (sendBtn) sendBtn.click();
      }
    }
    stopVoiceInput();
  };

  voiceRecognition.start();
}

function stopVoiceInput() {
  voiceIsRecording = false;
  const btn = document.getElementById("voice-btn");
  if (btn) btn.classList.remove("recording");
  if (voiceRecognition) {
    try { voiceRecognition.stop(); } catch(_) {}
    voiceRecognition = null;
  }
}

function speakText(text) {
  if (!voiceSynthesis) { showToast("Synthèse vocale non supportée.", true); return; }
  // Stopper toute lecture en cours
  voiceSynthesis.cancel();

  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = state.locale === "fr" ? "fr-FR" : "en-US";
  utterance.rate = 1.0;
  utterance.pitch = 1.0;

  // Chercher une voix française naturelle
  const voices = voiceSynthesis.getVoices();
  const frVoice = voices.find(v => v.lang.startsWith("fr") && v.name.includes("Google"))
    || voices.find(v => v.lang.startsWith("fr"))
    || voices[0];
  if (frVoice) utterance.voice = frVoice;

  utterance.onstart = () => {
    document.querySelectorAll(".copilot-tts-btn.speaking").forEach(b => b.classList.remove("speaking"));
  };

  voiceSynthesis.speak(utterance);
}

function stopSpeaking() {
  if (voiceSynthesis) voiceSynthesis.cancel();
}

// ════════════════════════════════════════════════════
//  DÉCLARATIONS D'ŒUVRES
// ════════════════════════════════════════════════════

function declStatusLabel(s) {
  return { draft: "Brouillon", submitted: "Soumise", accepted: "Acceptée", rejected: "Rejetée" }[s] || s;
}
function declStatusColor(s) {
  return { draft: "#888", submitted: "#1a6fb5", accepted: "#27ae60", rejected: "#c0392b" }[s] || "#888";
}

async function loadDeclarations() {
  const society = document.getElementById("decl-filter-society")?.value || "";
  const status  = document.getElementById("decl-filter-status")?.value  || "";
  const qs = new URLSearchParams();
  if (society) qs.set("society", society);
  if (status)  qs.set("status",  status);

  try {
    const [items, stats] = await Promise.all([
      request(`/api/declarations?${qs}`),
      request("/api/declarations/stats")
    ]);
    renderSocietiesGrid(stats);
    renderDeclPortals();
    renderDeclarations(items);
  } catch (e) {
    const el = document.getElementById("declarations-list");
    if (el) el.innerHTML = `<div class="empty-state" style="color:var(--red)">${escapeHtml(e.message)}</div>`;
  }
}

function renderSocietiesGrid(stats) {
  const grid = document.getElementById("decl-societies-grid");
  if (!grid) return;
  // Build count map
  const counts = {};
  for (const row of stats) {
    if (!counts[row.target_org]) counts[row.target_org] = { total: 0, accepted: 0, submitted: 0, draft: 0, rejected: 0 };
    counts[row.target_org][row.status] = (counts[row.target_org][row.status] || 0) + row.count;
    counts[row.target_org].total += row.count;
  }
  grid.innerHTML = SOCIETIES.map(s => {
    const c = counts[s.id] || { total: 0, accepted: 0, submitted: 0 };
    return `
      <div class="decl-society-card" style="--soc-color:${s.color}" onclick="document.getElementById('decl-filter-society').value='${s.id}';loadDeclarations()">
        <div class="decl-soc-header">
          <span class="decl-soc-name">${escapeHtml(s.name)}</span>
          ${c.total > 0 ? `<span class="decl-soc-badge">${c.total}</span>` : ""}
        </div>
        <div class="decl-soc-type">${escapeHtml(s.type)} · ${escapeHtml(s.scope)}</div>
        ${c.total > 0 ? `
          <div class="decl-soc-stats">
            ${c.accepted ? `<span style="color:#27ae60">✓ ${c.accepted}</span>` : ""}
            ${c.submitted ? `<span style="color:#1a6fb5">↑ ${c.submitted}</span>` : ""}
            ${c.draft ? `<span style="color:#888">✎ ${c.draft}</span>` : ""}
            ${c.rejected ? `<span style="color:#c0392b">✕ ${c.rejected}</span>` : ""}
          </div>
        ` : `<div class="decl-soc-stats" style="color:var(--text-faint);font-size:11px">Aucune déclaration</div>`}
      </div>
    `;
  }).join("");
}

function renderDeclPortals() {
  const grid = document.getElementById("decl-portals-grid");
  if (!grid) return;
  grid.innerHTML = SOCIETIES.map(s => `
    <div class="decl-portal-card">
      <div class="decl-portal-name" style="color:${s.color}">${escapeHtml(s.name)}</div>
      <div class="decl-portal-full">${escapeHtml(s.full)}</div>
      <div class="decl-portal-scope">${escapeHtml(s.scope)}</div>
      <div class="decl-portal-links">
        <a href="${s.portal}" target="_blank" rel="noopener noreferrer" class="decl-portal-link">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="12" height="12"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"></path><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"></path></svg>
          Portail
        </a>
        ${s.search !== s.portal ? `
          <a href="${s.search}" target="_blank" rel="noopener noreferrer" class="decl-portal-link">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="12" height="12"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
            Répertoire
          </a>
        ` : ""}
      </div>
    </div>
  `).join("");
}

function renderDeclarations(items) {
  const el = document.getElementById("declarations-list");
  if (!el) return;
  if (!items || items.length === 0) {
    el.innerHTML = `<div class="empty-state">Aucune déclaration. Cliquez sur "Déclarer une œuvre" pour commencer.</div>`;
    return;
  }
  el.innerHTML = items.map(d => {
    const soc = SOCIETIES.find(s => s.id === d.target_org) || { color: "#888", name: d.target_org };
    return `
      <div class="decl-row">
        <div class="decl-row-soc" style="background:${soc.color}22;color:${soc.color};border-color:${soc.color}44">${escapeHtml(d.target_org)}</div>
        <div class="decl-row-info">
          <div class="decl-row-work">${escapeHtml(d.work_title || "Œuvre inconnue")}</div>
          <div class="decl-row-meta">
            ${d.artist_name ? escapeHtml(d.artist_name) + " · " : ""}
            ${d.iswc ? "ISWC: " + escapeHtml(d.iswc) + " · " : ""}
            ${d.reference ? "Réf: " + escapeHtml(d.reference) + " · " : ""}
            ${d.submitted_at ? "Soumis le " + formatDate(d.submitted_at) : ""}
          </div>
          ${d.notes ? `<div class="decl-row-notes">${escapeHtml(d.notes)}</div>` : ""}
        </div>
        <div class="decl-row-status">
          <span class="decl-status-badge" style="background:${declStatusColor(d.status)}22;color:${declStatusColor(d.status)};border-color:${declStatusColor(d.status)}44">
            ${declStatusLabel(d.status)}
          </span>
        </div>
        <div class="decl-row-actions">
          <select class="decl-status-select" onchange="updateDeclarationStatus('${escapeHtml(d.id)}',this.value)" title="Changer le statut">
            <option value="draft"     ${d.status==="draft"     ?"selected":""}>Brouillon</option>
            <option value="submitted" ${d.status==="submitted" ?"selected":""}>Soumise</option>
            <option value="accepted"  ${d.status==="accepted"  ?"selected":""}>Acceptée</option>
            <option value="rejected"  ${d.status==="rejected"  ?"selected":""}>Rejetée</option>
          </select>
          <button class="icon-btn" onclick="editDeclaration(${JSON.stringify(d)})" title="Modifier">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="14" height="14"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path></svg>
          </button>
          <button class="icon-btn" style="color:var(--red)" onclick="deleteDeclaration('${escapeHtml(d.id)}')" title="Supprimer">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="14" height="14"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6l-1 14H6L5 6"></path><path d="M10 11v6"></path><path d="M14 11v6"></path></svg>
          </button>
        </div>
      </div>
    `;
  }).join("");
}

function openDeclarationModal(prefillWorkId = "") {
  document.getElementById("decl-edit-id").value = "";
  document.getElementById("decl-modal-title").textContent = "Déclarer une œuvre";
  document.getElementById("decl-reference").value = "";
  document.getElementById("decl-submitted-at").value = "";
  document.getElementById("decl-notes").value = "";
  document.getElementById("decl-status").value = "draft";
  // Populate works dropdown
  const sel = document.getElementById("decl-work-id");
  const works = state.dashboard?.works || [];
  sel.innerHTML = `<option value="">Sélectionner une œuvre...</option>` +
    works.map(w => `<option value="${escapeHtml(w.id)}" ${w.id === prefillWorkId ? "selected" : ""}>${escapeHtml(w.title)}${w.artist_name ? " — " + escapeHtml(w.artist_name) : ""}</option>`).join("");
  document.getElementById("declaration-modal").classList.remove("hidden");
}

function editDeclaration(d) {
  document.getElementById("decl-edit-id").value = d.id;
  document.getElementById("decl-modal-title").textContent = "Modifier la déclaration";
  // Populate works
  const sel = document.getElementById("decl-work-id");
  const works = state.dashboard?.works || [];
  sel.innerHTML = `<option value="">Sélectionner une œuvre...</option>` +
    works.map(w => `<option value="${escapeHtml(w.id)}" ${w.id === d.work_id ? "selected" : ""}>${escapeHtml(w.title)}${w.artist_name ? " — " + escapeHtml(w.artist_name) : ""}</option>`).join("");
  document.getElementById("decl-society").value = d.target_org || "";
  document.getElementById("decl-status").value = d.status || "draft";
  document.getElementById("decl-reference").value = d.reference || "";
  document.getElementById("decl-submitted-at").value = d.submitted_at ? d.submitted_at.substring(0,10) : "";
  document.getElementById("decl-notes").value = d.notes || "";
  document.getElementById("declaration-modal").classList.remove("hidden");
}

async function saveDeclaration(e) {
  e.preventDefault();
  const editId = document.getElementById("decl-edit-id").value;
  const body = {
    workId:      document.getElementById("decl-work-id").value,
    targetOrg:   document.getElementById("decl-society").value,
    status:      document.getElementById("decl-status").value,
    reference:   document.getElementById("decl-reference").value,
    submittedAt: document.getElementById("decl-submitted-at").value || "",
    notes:       document.getElementById("decl-notes").value
  };
  try {
    if (editId) {
      await request(`/api/declarations/${editId}`, { method: "PATCH", body: JSON.stringify(body) });
    } else {
      await request("/api/declarations", { method: "POST", body: JSON.stringify(body) });
    }
    closeDeclarationModal();
    showToast(editId ? "Déclaration mise à jour" : "Déclaration enregistrée");
    loadDeclarations();
  } catch (err) {
    showToast(err.message, true);
  }
}

async function updateDeclarationStatus(id, status) {
  try {
    await request(`/api/declarations/${id}`, { method: "PATCH", body: JSON.stringify({ status }) });
    showToast("Statut mis à jour");
    loadDeclarations();
  } catch (err) {
    showToast(err.message, true);
  }
}

async function deleteDeclaration(id) {
  if (!confirm("Supprimer cette déclaration ?")) return;
  try {
    await request(`/api/declarations/${id}`, { method: "DELETE" });
    showToast("Déclaration supprimée");
    loadDeclarations();
  } catch (err) {
    showToast(err.message, true);
  }
}

function closeDeclarationModal() {
  const m = document.getElementById("declaration-modal");
  if (m) m.classList.add("hidden");
}

function searchPerformances() {
  const q = (document.getElementById("perf-search-input")?.value || "").toLowerCase().trim();
  const el = document.getElementById("perf-search-results");
  if (!el) return;
  if (!q) { el.innerHTML = ""; return; }
  const works = state.dashboard?.works || [];
  const recordings = state.dashboard?.recordings || [];
  const matchW = works.filter(w =>
    w.title?.toLowerCase().includes(q) ||
    w.artist_name?.toLowerCase().includes(q) ||
    w.iswc?.toLowerCase().includes(q)
  );
  const matchR = recordings.filter(r =>
    r.title?.toLowerCase().includes(q) ||
    r.isrc?.toLowerCase().includes(q)
  );
  if (matchW.length === 0 && matchR.length === 0) {
    el.innerHTML = `<div class="empty-state">Aucun résultat local pour « ${escapeHtml(q)} »</div>`;
    return;
  }
  const rows = [
    ...matchW.map(w => `
      <div class="decl-row">
        <div class="decl-row-soc" style="background:rgba(166,124,46,0.12);color:var(--gold);border-color:rgba(166,124,46,0.3)">Œuvre</div>
        <div class="decl-row-info">
          <div class="decl-row-work">${escapeHtml(w.title)}</div>
          <div class="decl-row-meta">${w.artist_name ? escapeHtml(w.artist_name) + " · " : ""}ISWC: ${w.iswc || "N/A"} · ${w.society}</div>
        </div>
        <div class="decl-row-actions">
          <button class="btn-ghost" style="font-size:11px;padding:4px 8px" onclick="openDeclarationModal('${escapeHtml(w.id)}')">Déclarer</button>
        </div>
      </div>
    `),
    ...matchR.map(r => `
      <div class="decl-row">
        <div class="decl-row-soc" style="background:rgba(176,72,152,0.12);color:#B04898;border-color:rgba(176,72,152,0.3)">Master</div>
        <div class="decl-row-info">
          <div class="decl-row-work">${escapeHtml(r.title)}</div>
          <div class="decl-row-meta">ISRC: ${r.isrc || "N/A"} · ${r.distributor || ""}</div>
        </div>
      </div>
    `)
  ];
  el.innerHTML = rows.join("");
}

// Fermeture des modales par ESC
document.addEventListener("keydown", (e) => {
  if (e.key !== "Escape") return;
  const closers = [
    closeContactModal, closeImportModal, closeCampaignModal,
    closeInvoiceModal, closeMemoryModal, closeSkillModal, closeDeclarationModal
  ];
  closers.forEach(fn => { try { fn(); } catch(_) {} });
});

bootstrapAuthState().catch((error) => {
  showToast(error.message, true);
});
