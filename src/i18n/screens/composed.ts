// Libellés composés par src/lib (src/i18n/msg.ts, VG-N01) : chaînes sources anglaises → français. Le français est aussi le
// libellé que gardent les règles et le serveur (`msgFr`) : il reprend mot pour mot le texte d'avant la traduction.
export const COMPOSED_FR: Record<string, string> = {
  // Échéance d'une déclaration (deadlineMsg, src/lib/rules/event-deadlines.ts)
  'before the end of {date}': 'avant la fin du {date}',
  'before {date} at {hh}:{mm}': 'avant le {date} à {hh} h {mm}',

  // Déclaration d'un accident du travail (cpamState, src/lib/data/events.ts)
  'Not declared by the company': "Non déclarée par l'entreprise",
  'Declaration by the temporary work agency': "Déclaration par l'entreprise de travail temporaire",
  "Declaration by the victim's employer": "Déclaration par l'employeur de la victime",
  'Not required · entered in the register of minor accidents (no. {n})': 'Non requise · inscrit au registre des accidents bénins (n° {n})',
  'Reasoned reservations sent on {date}': 'Réserves motivées adressées le {date}',
  'Reasoned reservations possible until {date} (10 clear days)': "Réserves motivées possibles jusqu'au {date} (10 jours francs)",
  'Reservation period passed on {date}': 'Délai de réserves dépassé le {date}',
  'Declared on {date}': 'Déclarée le {date}',
  "Declared by the victim's employer: to state (reason) before closure": "Déclarée par l'employeur de la victime : à indiquer (motif) avant la clôture",
  'Temporary work agency to inform {deadline} (copy to CARSAT and labour inspectorate): it declares the accident':
    "ETT à informer {deadline} (copie CARSAT et inspection du travail) : elle déclare l'accident",
  'Minor accident: to enter in the register or to declare {deadline}': 'Accident bénin : à inscrire au registre ou à déclarer {deadline}',
  'To declare {deadline}': 'À déclarer {deadline}',

  // Questionnaire employeur d'une maladie professionnelle (mpQuestionnaireState, src/lib/data/events.ts)
  'Returned on {date}': 'Retourné le {date}',
  'Not received': 'Non reçu',
  'Received on {date} · to return by {due} at the latest': 'Reçu le {date} · à retourner au plus tard le {due}',
  // Texte saisi recopié tel quel dans un libellé composé (jamais traduit)
  '{text}#typed': '{text}',

  // Mesures de maîtrise d'un risque (measureState, src/lib/risk-measures.ts)
  'Equipment scrapped': 'Équipement réformé',
  'Last inspection: {result}': 'Dernier contrôle : {result}',
  'Inspection overdue since {date}': 'Contrôle dépassé depuis le {date}',
  'Up to date · next inspection on {date}': 'À jour · prochain contrôle le {date}',
  'Codex data unavailable': 'Donnée de Codex indisponible',
  'No version in force any more': 'Plus aucune version en vigueur',
  'In force · periodic review overdue since {date}': 'En vigueur · revue périodique dépassée depuis le {date}',
  'Version in force': 'Version en vigueur',
  'Title no longer tracked': 'Titre retiré du suivi',
  '{n} employees of the site without a valid title': '{n} salariés du site sans titre valide',
  '{n} employee of the site without a valid title': '{n} salarié du site sans titre valide',
  'Required of no employee of the site': 'Exigé d’aucun salarié du site',
  '{n} employees of the site up to date': '{n} salariés du site à jour',
  '{n} employee of the site up to date': '{n} salarié du site à jour',

  // Statut d'une certification (certificationStatus, src/lib/queries.ts)
  'audit on {date} to confirm': 'audit du {date} à confirmer',
  'surveillance on {date}': 'suivi le {date}',
  'audit on {date}': 'audit le {date}',
  'Not committed#certification': 'Non engagé',
  'Certification in progress': 'Certification en cours',
  '{status} · {audit}': '{status} · {audit}',
  'Certificate suspended since {date}': 'Certificat suspendu depuis le {date}',
  'Certificate expired since {date}': 'Certificat expiré depuis le {date}',
  'Certified · valid until {date}': "Certifié · valable jusqu'au {date}",
  'Certified · next audit to schedule': 'Certifié · prochain audit à programmer',
  'Certified · {audit}': 'Certifié · {audit}',
  '{standard} · {state}': '{standard} · {state}',
  // Responsabilités ouvertes d'une personne sortie (responsibilitySummaryMsg, src/lib/rules/responsibilities.ts)
  '{a}, {b}': '{a}, {b}',
  '{n} open QSE action (owner)': '{n} action QSE ouverte (responsable)',
  '{n} open QSE actions (owner)': '{n} actions QSE ouvertes (responsable)',
  '{n} event not closed (lead)': '{n} événement non clôturé (pilote)',
  '{n} events not closed (lead)': '{n} événements non clôturés (pilote)',
  '{n} prevention plan in progress (person in charge)': '{n} plan de prévention en cours (responsable)',
  '{n} prevention plans in progress (person in charge)': '{n} plans de prévention en cours (responsable)',
  '{n} audit programme item not done (person in charge)': "{n} élément du programme d'audit non réalisé (responsable)",
  '{n} audit programme items not done (person in charge)': "{n} éléments du programme d'audit non réalisés (responsable)",
  '{n} periodic inspection (person in charge)': '{n} contrôle périodique (responsable)',
  '{n} periodic inspections (person in charge)': '{n} contrôles périodiques (responsable)',
  '{n} watch requirement (lead)': '{n} exigence de veille (pilote)',
  '{n} watch requirements (lead)': '{n} exigences de veille (pilote)',
  "{name} — left the workforce, responsibilities to reassign: {summary}": "{name} — sorti(e) de l'effectif, responsabilités à réaffecter : {summary}",
};

/** Chaînes composées identiques en français (séparateurs seuls). */
export const COMPOSED_SAME: readonly string[] = ['{status} · {audit}', '{standard} · {state}', '{a}, {b}'];
