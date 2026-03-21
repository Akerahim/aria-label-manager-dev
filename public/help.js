function tip(titleFr, bodyFr, titleEn, bodyEn) {
  return {
    title: { fr: titleFr, en: titleEn || titleFr },
    body: { fr: bodyFr, en: bodyEn || bodyFr }
  };
}

window.ARIA_HELP = {
  controls: {
    theme: tip(
      "Theme",
      "Bascule entre theme clair et sombre. La preference est persistante pour l'utilisateur connecte.",
      "Theme",
      "Switch between light and dark themes. The preference is persisted for the signed-in user."
    ),
    locale: tip(
      "Langue",
      "Change la langue de l'interface et du copilote. Le fallback reste le francais.",
      "Language",
      "Change the UI and copilote language. French remains the fallback locale."
    ),
    refresh: tip(
      "Actualisation",
      "Recharge le dashboard, les priorites et les listes metier depuis le backend securise.",
      "Refresh",
      "Reload the dashboard, priorities, and business lists from the secure backend."
    ),
    health: tip(
      "Sante service",
      "Verifie la disponibilite du service applicatif et le mode courant.",
      "Service health",
      "Checks application service availability and current mode."
    )
  },
  sidebar: {
    logo: tip(
      "ARIA",
      "Retour au tableau de bord et actualisation du cockpit operationnel.",
      "ARIA",
      "Return to the dashboard and refresh the operational cockpit."
    )
  },
  topbar: {
    agentStatus: tip(
      "Statut ARIA",
      "Indique le statut agent, le role utilisateur et le mode d'execution courant.",
      "ARIA status",
      "Shows the agent status, current user role, and execution mode."
    )
  },
  sections: {
    dashboard: { nav: tip("Dashboard", "Vue consolidee du label: KPI, activite recente, priorites agentiques et synthese.", "Dashboard", "Consolidated label view: KPIs, recent activity, agent priorities, and summary.") },
    works: { nav: tip("Oeuvres", "Catalogue publishing: statuts de declaration, references organismes, ISWC et pieces jointes.", "Works", "Publishing catalog: declaration status, society references, ISWC, and attachments.") },
    recordings: { nav: tip("Masters", "Catalogue master distinct des oeuvres, avec ISRC, versions et distributeurs.", "Masters", "Master catalog separated from works, with ISRCs, versions, and distributors.") },
    tasks: { nav: tip("Taches", "Centre de pilotage des relances, echeances et actions suggerees par ARIA.", "Tasks", "Control center for follow-ups, deadlines, and actions suggested by ARIA.") },
    contracts: { nav: tip("Contrats", "Suivi des templates, versions, signatures et relances contractuelles.", "Contracts", "Tracking templates, versions, signatures, and contract follow-ups.") },
    marketing: { nav: tip("Marketing", "Planification des sorties, budgets, DSP delivery et calendrier editorial.", "Marketing", "Release planning, budgets, DSP delivery, and editorial calendar.") },
    grants: { nav: tip("Subventions", "Pipeline d'aides avec score, checklist documentaire et dates limites.", "Grants", "Grant pipeline with score, documentary checklist, and deadlines.") },
    claims: { nav: tip("Claims", "Usages detectes, qualification, preuves et action suivante.", "Claims", "Detected usages, qualification, evidence, and next action.") },
    finance: { nav: tip("Finance", "Royalties attendues vs recues, par periode, plateforme et territoire.", "Finance", "Expected vs received royalties, by period, platform, and territory.") },
    settings: { nav: tip("Parametres", "Regle les metadonnees d'interface du label. Reserve aux roles manager/admin.", "Settings", "Adjust label interface metadata. Reserved to manager/admin roles.") },
    logout: { nav: tip("Deconnexion", "Ferme la session et protege les ecritures ulterieures par une nouvelle authentification.", "Logout", "Closes the session and protects later writes behind a new authentication flow.") }
  },
  modules: {
    work: {
      primaryAction: tip(
        "Nouvelle oeuvre",
        "Cree une oeuvre publishing avec etat metier, organisme, reference et eventuelle piece jointe.",
        "New work",
        "Create a publishing work with workflow state, society, reference, and optional attachment."
      )
    },
    task: {
      primaryAction: tip(
        "Nouvelle tache IA",
        "Transforme une intention operationnelle en tache suivable avec priorite et recommandation.",
        "New AI task",
        "Turn an operational intent into a tracked task with priority and recommendation."
      )
    }
  },
  copilot: {
    clear: tip(
      "Effacer copilote",
      "Reinitialise la conversation locale sans toucher aux donnees metier.",
      "Clear copilote",
      "Reset the local conversation without changing business data."
    ),
    send: tip(
      "Envoyer",
      "Envoie la demande au copilote backend avec la section courante et l'historique recent.",
      "Send",
      "Send the request to the backend copilote with the current section and recent history."
    )
  },
  agentic: {
    chromeCompanion: tip(
      "Claude in Chrome",
      "Mode compagnon utilisateur pour preparer Claude dans Chrome sur le domaine ARIA, avec garde-fous et actions de mise en route.",
      "Claude in Chrome",
      "User companion mode that prepares Claude in Chrome for the ARIA domain, with setup actions and guardrails."
    ),
    chromeAcknowledged: tip(
      "Accuse de risque",
      "Confirme que l'utilisateur accepte les risques specifiques de la beta avant activation.",
      "Risk acknowledgement",
      "Confirms the user accepts the beta-specific risks before activation."
    ),
    chromeApprovedSite: tip(
      "Site approuve",
      "Permet de memoriser que le domaine ARIA a ete autorise dans les reglages Claude in Chrome.",
      "Approved site",
      "Stores that the ARIA domain has been approved in Claude in Chrome settings."
    ),
    chromeEnable: tip(
      "Activer le compagnon",
      "Active seulement l'etat de preparation dans ARIA. L'installation et l'autorisation restent gerees dans Claude in Chrome.",
      "Enable companion",
      "Enables only the readiness state in ARIA. Installation and permissions are still managed in Claude in Chrome."
    ),
    chromePrompt: tip(
      "Prompt de depart",
      "Copie un prompt de cadrage pour limiter Claude au contexte ARIA visible et reduire les actions non desirees.",
      "Starter prompt",
      "Copies a framing prompt that limits Claude to the visible ARIA context and reduces unwanted actions."
    )
  },
  kpis: {
    works: tip(
      "KPI Oeuvres",
      "Mesure le volume du catalogue publishing et sa part deja soumise aux organismes.",
      "Works KPI",
      "Measures publishing catalog volume and the share already submitted to collecting societies."
    ),
    recordings: tip(
      "KPI Masters",
      "Mesure le catalogue master et la maturite metadata ISRC.",
      "Masters KPI",
      "Measures the master catalog and ISRC metadata maturity."
    ),
    tasks: tip(
      "KPI Taches",
      "Compte les priorites ouvertes que le label doit traiter pour garder le flux sous controle.",
      "Tasks KPI",
      "Counts open priorities the label must process to keep operations under control."
    ),
    claims: tip(
      "KPI Claims",
      "Met en avant les usages detectes qui doivent encore etre qualifies ou resolus.",
      "Claims KPI",
      "Highlights detected usages that still require qualification or resolution."
    )
  },
  forms: {
    work: {
      title: tip("Titre oeuvre", "Nom exact de l'oeuvre tel qu'il sera repris dans le catalogue publishing et les declarations.", "Work title", "Exact work name as it will appear in the publishing catalog and declaration workflow."),
      artistName: tip("Artiste principal", "Nom de scene ou nom de reference principal lie a l'oeuvre.", "Primary artist", "Main stage or reference name attached to the work."),
      workType: tip("Type oeuvre", "Distingue musique pure et oeuvre audiovisuelle pour orienter l'organisme et le workflow.", "Work type", "Separates pure music from audiovisual works to drive the target society and workflow."),
      status: tip("Statut declaration", "Etat metier interne: brouillon, a valider, soumis, accepte ou rejete.", "Declaration status", "Internal workflow state: draft, under review, submitted, accepted, or rejected."),
      society: tip("Organisme", "Societe cible pour la declaration ou le suivi de droits: SACEM, SACD, SCPP ou SPPF.", "Society", "Target collecting society for declaration or rights tracking: SACEM, SACD, SCPP, or SPPF."),
      societyReference: tip("Reference organisme", "Numero ou reference fournie par l'organisme une fois le dossier depose ou accepte.", "Society reference", "Identifier provided by the collecting society once the filing is submitted or accepted."),
      iswc: tip("ISWC", "Code de l'oeuvre publishing. Laisser vide si la reference n'est pas encore attribuee.", "ISWC", "Publishing work code. Leave blank if the identifier has not been assigned yet."),
      releaseDate: tip("Date sortie", "Date de premiere mise a disposition utile pour le suivi marketing, finance et chronologie des droits.", "Release date", "First availability date used for marketing, finance, and rights chronology."),
      publishingShare: tip("Part publishing", "Pourcentage des droits publishing geres par le label sur cette oeuvre. Doit rester coherent avec les splits.", "Publishing share", "Percentage of publishing rights managed by the label on this work. Must stay aligned with contributor splits."),
      attachmentUrl: tip("URL piece jointe", "Lien vers la piece justificative ou le document source archive hors base.", "Attachment URL", "Link to the supporting file or source document archived outside the database."),
      attachmentName: tip("Nom piece jointe", "Nom lisible du document pour audit, controle et relance ulterieure.", "Attachment name", "Readable document name for audit, review, and later follow-up."),
      notes: tip("Notes oeuvre", "Contexte libre utile au legal, au publishing ou a l'equipe catalogue.", "Work notes", "Free context useful for legal, publishing, or catalog teams.")
    },
    recording: {
      workId: tip("Oeuvre liee", "Rattache le master a une oeuvre publishing. Laisser vide seulement si le lien n'est pas encore confirme.", "Linked work", "Links the master to a publishing work. Leave blank only when the relationship is not confirmed yet."),
      title: tip("Titre master", "Titre de l'enregistrement exploite commercialement.", "Master title", "Commercial title of the recording."),
      versionName: tip("Version", "Permet de distinguer radio edit, live, remix, acoustic ou toute autre declinaison du master.", "Version", "Distinguishes radio edit, live, remix, acoustic, or any other master variation."),
      isrc: tip("ISRC", "Identifiant international du master. Champ prioritaire pour DSP, claims et finance.", "ISRC", "International identifier of the master. Priority field for DSP, claims, and finance."),
      recordingType: tip("Type enregistrement", "Nature du master pour filtrer les analyses catalogue et les obligations de metadata.", "Recording type", "Nature of the recording to filter catalog analysis and metadata requirements."),
      releaseDate: tip("Date sortie master", "Date de commercialisation de cet enregistrement precis.", "Recording release date", "Commercial release date for this specific recording."),
      labelName: tip("Label", "Entite de commercialisation ou de production affichee sur les plateformes.", "Label", "Commercial or production entity displayed on platforms."),
      distributor: tip("Distributeur", "Partenaire de livraison DSP ou de distribution physique associe a ce master.", "Distributor", "DSP delivery or physical distribution partner attached to this master."),
      notes: tip("Notes master", "Informations de suivi interne sur les fichiers, versions ou choix d'exploitation.", "Recording notes", "Internal notes about files, versions, or exploitation choices.")
    },
    task: {
      title: tip("Titre tache", "Intitule actionnable et court pour faciliter la priorisation quotidienne.", "Task title", "Short actionable title that supports daily prioritization."),
      category: tip("Categorie", "Classe la tache par domaine: catalogue, contrat, marketing, aide, claim, finance ou ops.", "Category", "Classifies the task by domain: catalog, contract, marketing, grant, claim, finance, or ops."),
      priority: tip("Priorite", "Niveau d'urgence de traitement. Utiliser urgent seulement pour un risque reel ou une echeance proche.", "Priority", "Processing urgency level. Use urgent only for real risk or near deadlines."),
      status: tip("Statut tache", "Etat d'avancement de l'action: ouverte, en cours, terminee ou bloquee.", "Task status", "Progress state of the action: open, in progress, done, or blocked."),
      dueDate: tip("Echeance", "Date limite attendue pour eviter un retard contractuel, financier ou administratif.", "Due date", "Expected deadline to avoid contractual, financial, or administrative slippage."),
      relatedType: tip("Type lie", "Nature de l'entite metier rattachee a la tache, par exemple work, contract ou grant.", "Related type", "Business entity type linked to the task, such as work, contract, or grant."),
      relatedId: tip("ID lie", "Identifiant interne de l'entite cible pour retrouver rapidement le dossier associe.", "Related ID", "Internal identifier of the target entity for quick file retrieval."),
      source: tip("Source", "Origine de la tache: saisie manuelle ou suggestion agentique.", "Source", "Task origin: manual entry or agent suggestion."),
      recommendation: tip("Recommandation", "Instruction de traitement, contexte de relance ou prochaine etape proposee.", "Recommendation", "Execution guidance, follow-up context, or suggested next step.")
    },
    contract: {
      title: tip("Titre interne", "Nom court du dossier contractuel utilise par l'equipe juridique et ops.", "Internal title", "Short contract dossier name used by legal and operations."),
      artistName: tip("Partie / artiste", "Contrepartie principale du contrat: artiste, producteur, ayant droit ou partenaire.", "Party / artist", "Main counterparty: artist, producer, rights holder, or partner."),
      contractType: tip("Type contrat", "Cadre juridique principal: edition, cession, licence sync ou licence master.", "Contract type", "Main legal frame: publishing, assignment, sync license, or master license."),
      templateName: tip("Template", "Nom du modele contractuel versionne utilise comme base documentaire.", "Template", "Name of the versioned contract template used as documentary basis."),
      templateVersion: tip("Version template", "Version du modele pour tracer les changements juridiques et operationnels.", "Template version", "Template version used to track legal and operational changes."),
      status: tip("Statut contrat", "Etat du contrat dans le cycle complet: brouillon, revue, envoye, signature en attente, signe ou rejete.", "Contract status", "Contract lifecycle state: draft, review, sent, pending signature, signed, or rejected."),
      deadlineDate: tip("Date limite", "Date de retour attendue ou date critique pour signature et execution.", "Deadline", "Expected return date or critical deadline for signature and execution."),
      rightsSummary: tip("Resume droits", "Synthese exploitable des droits cedes, reserves, territoires et usages autorises.", "Rights summary", "Operational summary of granted, reserved, territorial, and usage rights."),
      variables: tip("Variables / notes", "Valeurs dynamiques, points de negociation ou clauses a controler avant envoi.", "Variables / notes", "Dynamic values, negotiation points, or clauses to verify before sending.")
    },
    campaign: {
      releaseTitle: tip("Sortie", "Nom du projet ou de la sortie autour duquel la campagne est organisee.", "Release", "Project or release name around which the campaign is organized."),
      launchDate: tip("Date lancement", "Point de depart de la campagne et reference pour les jalons D-30, D-15, D, D+7.", "Launch date", "Campaign start reference for D-30, D-15, D, and D+7 milestones."),
      objective: tip("Objectif", "But principal mesurable: pre-save, reach, conversion, presse ou streams.", "Objective", "Primary measurable goal: pre-save, reach, conversion, press, or streams."),
      channels: tip("Canaux", "Liste des reseaux, DSP ou canaux media actives pour cette campagne.", "Channels", "List of networks, DSPs, or media channels active for this campaign."),
      budget: tip("Budget", "Montant engage ou previsionnel pour arbitrer ads, creatifs et prestataires.", "Budget", "Committed or forecast amount used to arbitrate ads, creative work, and vendors."),
      status: tip("Statut campagne", "Etat de la campagne: brouillon, planifiee, active ou terminee.", "Campaign status", "Campaign state: draft, scheduled, active, or completed."),
      dspDeliveryStatus: tip("Livraison DSP", "Niveau de preparation ou validation de la livraison aux plateformes.", "DSP delivery", "Preparation or validation status of delivery to streaming platforms.")
    },
    grant: {
      name: tip("Nom aide", "Nom exact du dispositif de financement a suivre.", "Grant name", "Exact name of the funding program being tracked."),
      organization: tip("Organisme", "Institution porteuse du dispositif, utile pour le calendrier et les criteres.", "Organization", "Institution running the program, used for schedule and criteria tracking."),
      amount: tip("Montant cible", "Montant potentiel maximal ou attendu du dispositif.", "Target amount", "Potential maximum or expected amount of the program."),
      deadline: tip("Date limite", "Derniere date recevable pour le depot complet du dossier.", "Deadline", "Final acceptable date for submitting the full application."),
      status: tip("Statut aide", "Avancement du dossier: identifie, redaction, soumis, gagne ou perdu.", "Grant status", "Application progress: identified, drafting, submitted, won, or lost."),
      requestedAmount: tip("Montant demande", "Somme effectivement sollicitee dans le dossier depose.", "Requested amount", "Amount actually requested in the filed application."),
      awardedAmount: tip("Montant obtenu", "Somme attribuee apres decision. Laisser a zero si la decision n'est pas connue.", "Awarded amount", "Amount awarded after decision. Keep at zero if no decision is known yet."),
      score: tip("Score eligibilite", "Score interne de priorisation du dossier selon adequation, effort et probabilite.", "Eligibility score", "Internal prioritization score based on fit, effort, and probability."),
      eligibility: tip("Eligibilite", "Justification argumentee des criteres remplis ou des points de vigilance.", "Eligibility", "Reasoned justification of matched criteria and watch points."),
      checklist: tip("Checklist", "Pieces et actions a reunir avant depot final du dossier.", "Checklist", "Documents and actions to gather before final submission.")
    },
    claim: {
      recordingId: tip("Enregistrement lie", "Master auquel rattacher l'usage detecte pour faciliter preuve, suivi et recouvrement.", "Linked recording", "Master to attach the detected usage to for proof, tracking, and enforcement."),
      platform: tip("Plateforme", "Service sur lequel l'usage a ete detecte ou signale.", "Platform", "Service where the usage was detected or reported."),
      sourceUrl: tip("URL source", "Lien direct vers la preuve exploitable par l'equipe juridique ou rights management.", "Source URL", "Direct link to the evidence usable by legal or rights management."),
      qualification: tip("Qualification", "Classe l'usage comme autorise, non autorise ou a verifier avant action.", "Qualification", "Classifies the usage as authorized, unauthorized, or pending review before action."),
      status: tip("Statut claim", "Etat de traitement du dossier: ouvert, en investigation ou resolu.", "Claim status", "Processing state of the case: open, investigating, or resolved."),
      evidence: tip("Preuve", "Reference courte vers capture, export ou note de preuve disponible hors du formulaire.", "Evidence", "Short reference to a screenshot, export, or proof note stored outside the form."),
      nextAction: tip("Action suivante", "Etape immediate attendue: relance, retrait, qualification, ou demande d'information.", "Next action", "Immediate next step: follow-up, takedown, qualification, or request for information.")
    },
    finance: {
      workId: tip("Oeuvre", "Rattache la ligne de royalties a l'oeuvre publishing lorsque l'information est disponible.", "Work", "Links the royalty line to the publishing work when available."),
      recordingId: tip("Enregistrement", "Rattache la ligne au master pour faciliter le rapprochement DSP et reporting.", "Recording", "Links the line to the master for easier DSP reconciliation and reporting."),
      platform: tip("Plateforme", "Source de revenus ou de reporting: DSP, reseau social, distrib, etc.", "Platform", "Revenue or reporting source: DSP, social platform, distributor, and so on."),
      territory: tip("Territoire", "Zone geographique du relevé ou de l'exploitation monetaire.", "Territory", "Geographic territory of the statement or monetized exploitation."),
      periodStart: tip("Periode debut", "Date de debut de la periode de reporting ou de perception.", "Period start", "Start date of the reporting or collection period."),
      periodEnd: tip("Periode fin", "Date de fin de la periode couverte par la ligne financiere.", "Period end", "End date of the period covered by the finance line."),
      expectedAmount: tip("Montant attendu", "Projection ou montant theorique avant reception effective.", "Expected amount", "Projection or theoretical amount before actual receipt."),
      receivedAmount: tip("Montant recu", "Montant reellement encaisse sur la periode pour cette ligne.", "Received amount", "Amount effectively received for this line and period."),
      currency: tip("Devise", "Devise d'origine de la ligne pour eviter les erreurs de conversion et de consolidation.", "Currency", "Source currency of the line to avoid conversion and consolidation mistakes."),
      status: tip("Statut finance", "Etat de rapprochement: attendu, partiel, paye ou reconcilie.", "Finance status", "Reconciliation state: expected, partial, paid, or reconciled.")
    },
    settings: {
      manager: tip("Manager", "Nom affiche du responsable label dans l'interface operative.", "Manager", "Displayed name of the label manager in the operational interface."),
      agentStatus: tip("Statut agent", "Texte court expose dans la topbar pour signaler l'etat de service.", "Agent status", "Short text shown in the top bar to signal service state."),
      model: tip("Modele affiche", "Nom commercial du moteur ou de la couche agent mise en avant dans l'UI.", "Displayed model", "Commercial name of the engine or agent layer shown in the UI."),
      modeBanner: tip("Banniere mode", "Mention visible permettant de distinguer demo securisee et environnement connecte.", "Mode banner", "Visible label used to distinguish secure demo mode from connected mode.")
    }
  }
};
