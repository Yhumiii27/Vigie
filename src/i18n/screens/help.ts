// Aide en ligne (UX-16, src/lib/help.ts) : aide de chaque écran et glossaire (VG-N01). Le français reprend mot pour mot
// le texte d'avant la traduction (contrôlé par src/lib/help.test.ts contre test/fixtures/french/help.json).

export const HELP_FR: Record<string, string> = {
  'Overview of the selected site: safety indicators, deadlines to handle and recent activity.':
    'Vue d’ensemble du site sélectionné : indicateurs de sécurité, échéances à traiter et activité récente.',
  'Each card opens the matching filtered list (events, actions, inspections…).':
    'Chaque carte ouvre la liste filtrée correspondante (événements, actions, contrôles…).',
  'The LTIFR and the severity rate are computed over the last 12 full months; a month without worked hours is flagged.':
    'Le TF1 et le TG sont calculés sur les 12 derniers mois complets ; un mois sans heures travaillées est signalé.',
  'The site selector, at the top of the sidebar, changes the scope of every screen.':
    'Le sélecteur de site, en haut de la barre latérale, change le périmètre de tous les écrans.',
  'Under “All sites”, the sites map places each site (coordinates published by Matrix) with its indicators; the table below it shows the same figures.':
    'Sous « Tous les sites », la carte des sites situe chaque site (coordonnées publiées par Matrix) avec ses indicateurs ; le tableau qui la suit reprend les mêmes chiffres.',
  'The “Search” field, under the site selector, searches every module open to you.':
    'Le champ « Rechercher », sous le sélecteur de site, cherche dans tous les modules qui vous sont ouverts.',
  'QHSE coordination and management: “Customise” chooses the cards (catalogue of Vigie’s indicators), their order, their period and their scope; “Back to the default layout” restores the role’s one.':
    'Animation QHSE et direction : « Personnaliser » choisit les cartes (catalogue des indicateurs de Vigie), leur ordre, leur période et leur périmètre ; « Revenir à la disposition par défaut » rétablit celle du rôle.',
  'Deadlines that concern you: overdue items first, then what falls due in the next 15 days.':
    'Échéances qui vous concernent : retards d’abord, puis ce qui arrive dans les 15 prochains jours.',
  'Opening a deadline marks it as read and selects its site.':
    'Ouvrir une échéance la marque comme lue et sélectionne son site.',
  'Computed deadlines disappear by themselves once the situation is settled (action verified, inspection done…).':
    'Les échéances calculées disparaissent d’elles-mêmes quand la situation est réglée (action vérifiée, contrôle réalisé…).',
  'Reporting and follow-up of events: accidents, near misses, dangerous situations, nonconformities, complaints, environmental events.':
    'Déclaration et suivi des événements : accidents, presque-accidents, situations dangereuses, non-conformités, réclamations, événements environnementaux.',
  'An event goes through the steps Reported → Qualified → Analysed → Actions → Closed; “Dismiss” requires a reason.':
    'Un événement suit les étapes Déclaré → Qualifié → Analysé → Actions → Clos ; « Classer sans suite » demande un motif.',
  'Everyone reports an event; its follow-up (changes, steps, closure) is done by the QHSE coordination.':
    'Chacun déclare un événement ; son suivi (modification, étapes, clôture) est fait par l’animation QHSE.',
  'The filters (step, owner, period, severity, age) are kept in the page address: a shared link shows the same list.':
    'Les filtres (étape, pilote, période, gravité, ancienneté) sont gardés dans l’adresse de la page : un lien partagé montre la même liste.',
  '“Report an event” from an inspection, a risk, a document, a prevention plan or the environment opens the form prefilled.':
    '« Signaler un événement » depuis un contrôle, un risque, un document, un plan de prévention ou l’environnement ouvre le formulaire prérempli.',
  'The health data of a work accident are visible only to the QHSE coordination and to management.':
    'Les données de santé d’un accident du travail ne sont visibles que de l’animation QHSE et de la direction.',
  '“Serious and imminent danger register”: register of serious and imminent dangers, open to the QHSE coordination, to management and to the members of the works council (notice signed by the representative, employer’s measures).':
    '« Registre des DGI » : registre des dangers graves et imminents, ouvert à l’animation QHSE, à la direction et aux membres du CSE (avis signé par le représentant, mesures de l’employeur).',
  'Single action plan: every corrective, preventive and improvement action, whatever its origin.':
    'Plan d’actions unique : toutes les actions correctives, préventives et d’amélioration, quelle que soit leur origine.',
  'The QHSE coordination creates, edits and moves actions forward; the owner comments and attaches evidence.':
    'L’animation QHSE crée, modifie et fait avancer les actions ; le responsable commente et joint ses preuves.',
  'New actions are numbered AC-YYNNNN (year, then number within the year); the former numbers A-n are kept.':
    'Les nouvelles actions sont numérotées AC-AANNNN (année, puis numéro de l’année) ; les anciens numéros A-n sont gardés.',
  'A “Done” action is then verified (effectiveness); “Reopen” and “Abandon” require a reason.':
    'Une action « Terminée » est ensuite vérifiée (efficacité) ; « Rouvrir » et « Abandonner » demandent un motif.',
  'The List, Kanban and Statistics views are reached through the tabs; the filters stay in the address.':
    'Les vues Liste, Kanban et Statistiques sont accessibles par les onglets ; les filtres restent dans l’adresse.',
  'Prevention plans of external companies (R. 4512-6 and following), hot work and test permits, co-activity map.':
    'Plans de prévention des entreprises extérieures (R. 4512-6 et suivants), permis de feu et d’essai, carte de coactivité.',
  'Filter plans and permits by phase, external company or Keystone project.':
    'Filtrez les plans et les permis par phase, entreprise extérieure ou projet Keystone.',
  'The company name, in the sheet of a plan or a permit, opens the company sheet.':
    'Le nom de l’entreprise, dans la fiche d’un plan ou d’un permis, ouvre la fiche de l’entreprise.',
  'A written plan is mandatory from 400 h of work over 12 months or for dangerous work (from the first minute on a Seveso site).':
    'Un plan écrit est obligatoire dès 400 h de travaux sur 12 mois ou pour des travaux dangereux (dès la première minute sur un site Seveso).',
  '“Gatehouse”: upcoming arrivals and departures (1 to 30 days) of the temporary and external workers declared in Cursus and validated by HR, with the plan or permit of the same company; printable list.':
    '« Poste de garde » : arrivées et départs à venir (1 à 30 jours) des intérimaires et extérieurs déclarés dans Cursus et validés par les RH, avec le plan ou le permis de la même entreprise ; liste imprimable.',
  'Workers of a plan: safety induction and qualifications read in Cursus; an induction not up to date is flagged, the QHSE department’s veto blocks the signature of the plan and the issue of its permits.':
    'Intervenants d’un plan : accueil sécurité et habilitations lus dans Cursus ; un accueil non à jour est signalé, le veto du service QHSE bloque la signature du plan et la délivrance de ses permis.',
  '“Safety talks”: safety talks and toolbox talks, attendance sheet sent to the participants (bell and e-mail), signed from “My space”; indicators by site and by month.':
    '« Causeries sécurité » : causeries et quarts d’heure sécurité, feuille d’émargement envoyée aux participants (cloche et e-mail), signée depuis « Mon espace » ; indicateurs par site et par mois.',
  'Lockouts of a permit: energy, isolation points, installer and checker (two different people); the permit is issued only with its lockouts checked and closed only once they are removed.':
    'Consignations d’un permis : énergie, points d’isolement, poseur et vérificateur (deux personnes distinctes) ; le permis ne se délivre qu’avec ses consignations vérifiées et ne se clôt qu’une fois elles levées.',
  '“Simultaneous operations”: for a day, valid permits (with their lockouts) and map activities by zone, and the hours when several operations overlap.':
    '« Opérations simultanées » : pour un jour, permis valables (avec leurs consignations) et activités de la carte par zone, et heures où plusieurs opérations se recouvrent.',
  'Single occupational risk assessment document (DUERP), by work unit.':
    'Document unique d’évaluation des risques professionnels (DUERP), par unité de travail.',
  'Rating severity (1–4) × likelihood (1–4); from 8, a reduction action is mandatory.':
    'Cotation gravité (1–4) × probabilité (1–4) ; à partir de 8, une action de réduction est obligatoire.',
  'A cell of the matrix filters the risk table on that rating; a second click removes the filter.':
    'Une case de la matrice filtre le tableau des risques sur cette cotation ; un second clic retire le filtre.',
  'The “Hazard” field suggests the usual INRS families; another wording remains possible.':
    'Le champ « Danger » propose les familles usuelles de l’INRS ; un autre libellé reste possible.',
  'Under “All sites”, the site is shown under the name of each unit.':
    'Sous « Tous les sites », le site est indiqué sous le nom de chaque unité.',
  'The “Process safety studies” view (except Employee) follows the HazID, HazOp / FMEA, site inspections, PSSR and ASPD audits of CAPEX and projects; their recommendations are QSE actions (source “HAZOP”), including the milestone’s blocking reservations.':
    'La vue « Études de sécurité des procédés » (hors Salarié) suit les HazID, HazOp / AMDEC, contrôles chantier, PSSR et audits ASPD des CAPEX et projets ; leurs recommandations sont des actions QSE (source « HAZOP »), dont les réserves bloquantes du jalon.',
  'Matrix of employees × tracked titles (qualifications, CACES, training), with refresher deadlines, read-only: the data are kept by Cursus (HR).':
    'Matrice salariés × titres suivis (habilitations, CACES, formations), avec échéances de recyclage, en consultation : les données sont tenues par Cursus (RH).',
  'Filter by department, by tracked title or on the employees “To handle”; the employee column stays visible while scrolling.':
    'Filtrez par service, par titre suivi ou sur les salariés « À traiter » ; la colonne des salariés reste visible en faisant défiler.',
  'A cell shows the state of the title according to Cursus (obtained, due date, suspension) and lets you make it required or not for the employee.':
    'Une case montre l’état du titre d’après Cursus (obtention, échéance, suspension) et permet de le rendre requis ou non pour le salarié.',
  'Training, qualifications, sessions and certificates are entered in Cursus; a new title is requested from the HR department.':
    'Formations, habilitations, sessions et attestations se saisissent dans Cursus ; un nouveau titre se demande au service RH.',
  '“Tracked titles” (QHSE department and management): track a title of Cursus’s catalogue, stop tracking it, set the order of the columns.':
    '« Titres suivis » (service QHSE et direction) : suivre un titre du catalogue de Cursus, ne plus le suivre, régler l’ordre des colonnes.',
  'On a phone, “My space” (menu) gathers your actions, your qualifications and your reports.':
    'Sur téléphone, « Mon espace » (menu) rassemble vos actions, vos habilitations et vos signalements.',
  'People come from Cursus (temporary and external workers included): name, position, site and departure are entered there; Vigie keeps the department and the tracking in the matrix. “Staff (Cursus)” (QHSE): former records to link, records missing from Cursus, “Refresh from Cursus”.':
    'Les personnes viennent de Cursus (intérimaires et extérieurs compris) : nom, poste, site et sortie y sont saisis ; Vigie garde le service et le suivi dans la matrice. « Personnel (Cursus) » (QHSE) : fiches anciennes à rattacher, fiches absentes de Cursus, « Actualiser depuis Cursus ».',
  'Regulatory watch (requirements and compliance), periodic inspections of equipment and safety register.':
    'Veille réglementaire (exigences et conformité), contrôles périodiques des équipements et registre de sécurité.',
  'Search a requirement, filter by evaluation, area or owner, and sort by due date.':
    'Recherchez une exigence, filtrez par évaluation, domaine ou pilote, et triez par échéance.',
  'An inspection is filtered by person in charge and sorted by next due date (next inspection = last + periodicity).':
    'Un contrôle se filtre par responsable et se trie par prochaine échéance (prochain contrôle = dernier + périodicité).',
  'A “Gap” evaluation calls for an action in the single action plan.':
    'Une évaluation « Écart » appelle une action dans le plan d’actions unique.',
  'Annual audit programme, findings, certifications, QHSE objectives, context, changes and management review.':
    'Programme annuel d’audits, constats, certifications, objectifs QHSE, contexte, changements et revue de direction.',
  'The list of findings is filtered by nature; audits done without findings appear there too.':
    'La liste des constats se filtre par nature ; les audits réalisés sans constat y figurent aussi.',
  'A link to a standard (certification deadline) opens its sheet directly.':
    'Un lien vers un référentiel (échéance de certification) ouvre directement sa fiche.',
  'The review file can also be read on a phone: the tables scroll horizontally.':
    'Le dossier de revue se consulte aussi sur téléphone : les tableaux défilent horizontalement.',
  '“ISO self-assessment”: ISO 45001, ISO 14001 or ISO 9001 grid by site or for the company; conformity level, finding and evidence per requirement, QSE actions “ISO internal audit”, summary by clause compared with the previous campaign, taken into the review file.':
    '« Auto-évaluation ISO » : grille ISO 45001, ISO 14001 ou ISO 9001 par site ou pour l’entreprise ; niveau de conformité, constat et preuves par exigence, actions QSE « Audit interne ISO », synthèse par article comparée à la campagne précédente, reprise dans le dossier de revue.',
  'A closed campaign is frozen: only actions and comments can be added to it afterwards.':
    'Une campagne clôturée est figée : seuls des actions et des commentaires s’y ajoutent ensuite.',
  'Your expected contributions to the management review: attendance, items to prepare and decisions entrusted to you.':
    'Vos contributions attendues pour la revue de direction : participations, éléments à préparer et décisions qui vous sont confiées.',
  'The review’s deadlines lead you here when the Audits screen is not open to you for editing.':
    'Les échéances de la revue vous mènent ici quand l’écran Audits ne vous est pas ouvert en saisie.',
  'QHSE controlled documents read in Codex (the group’s document management): revision in force, revisions in progress, approval workflow and next review.':
    'Documents maîtrisés QHSE lus dans Codex (GED du groupe) : révision en vigueur, révisions en cours, circuit de validation et prochaine revue.',
  'Drafting, new revision, approval workflow, review without change and withdrawal are done in Codex (“Open in Codex”).':
    'Rédaction, nouvelle révision, circuit de validation, revue sans modification et retrait se font dans Codex (« Ouvrir dans Codex »).',
  'The actions and events linked to the document and “Report an event” are in its sheet.':
    'Les actions et événements liés au document et « Signaler un événement » figurent dans sa fiche.',
  'Environment: waste register, waste streams, consignment notes (BSD), consumption and environmental events.':
    'Environnement : registre des déchets, filières, bordereaux (BSD), consommations et événements environnementaux.',
  '“Report” opens a new event of type Environment (spill, leak, discharge…).':
    '« Signaler » ouvre un nouvel événement de type Environnement (déversement, fuite, rejet…).',
  'Each removal carries its waste stream, its quantity and its consignment note; what is missing is flagged in the deadlines.':
    'Chaque enlèvement porte sa filière, sa quantité et son bordereau ; les manques sont signalés dans les échéances.',
  'Engineering changes: change requests (ECR) from Codex, Keystone or Vigie, and change orders (ECO) investigated, approved and released by Vigie.':
    'Modifications techniques : demandes de modification (ECR) venues de Codex, de Keystone ou de Vigie, et ordres de modification (ECO) instruits, approuvés et libérés par Vigie.',
  'A request is decided (accepted or refused) by the QHSE department; the decision on a Codex document is sent to it automatically (“Connectors” tab of “Manage sites”).':
    'Une demande se décide (acceptée ou refusée) par le service QHSE ; la décision sur un document de Codex lui est transmise d’office (onglet « Connecteurs » de « Gérer les sites »).',
  'An order goes from “Draft” to “Impact analysis” then “In approval” (interchangeability assessed); it is released automatically when the three keys are approved and each effectivity target has its disposition.':
    'Un ordre passe de « Brouillon » à « Analyse d’impact » puis « En approbation » (interchangeabilité évaluée) ; il est libéré d’office quand les trois clés sont approuvées et chaque cible de l’effectivité a sa disposition.',
  '“Propose the effectivity” takes the Keystone projects and machines that use the order’s parts; updates and retrofits have a due date after the release.':
    '« Proposer l’effectivité » reprend les projets et machines de Keystone qui emploient les articles de l’ordre ; les mises à jour et rétrofits ont une échéance après la libération.',
  'A designated approver decides their own key; Keystone sends the decisions of engineering and of the project managers.':
    'Un approbateur désigné décide sa propre clé ; Keystone transmet les décisions de l’ingénierie et des chefs de projet.',
  'Search in every module open to you, by reference (EV-…, AC-…, PP-…, ECO-…, ES-…, MC-…) or by title.':
    'Recherche dans tous les modules qui vous sont ouverts, par référence (EV-…, AC-…, PP-…, ECO-…, ES-…, MC-…) ou par intitulé.',
  'Each module is searched on the selected site and with your rights, like its own screen: nothing else appears.':
    'Chaque module est cherché sur le site sélectionné et avec vos droits, comme son propre écran : rien d’autre n’apparaît.',
  'At least 2 characters; 20 results per module, “See in the screen” for more when the screen has its own search.':
    'Au moins 2 caractères ; 20 résultats par module, « Voir dans l’écran » pour la suite quand l’écran a sa propre recherche.',
  'Preview of the field journey (demonstration): report in a few steps and follow-up of “My reports”.':
    'Aperçu du parcours terrain (démonstration) : signalement en quelques étapes et suivi de « Mes signalements ».',
  'On a phone, the same journey is reached through “New report”.':
    'Sur téléphone, le même parcours est accessible par « Nouveau signalement ».',
  'TF1':
    'TF1',
  'Frequency rate: number of work accidents with lost time × 1,000,000 / hours worked, over the last 12 full months (commuting accidents excluded).':
    'Taux de fréquence : nombre d’accidents du travail avec arrêt × 1 000 000 / heures travaillées, sur les 12 derniers mois complets (accidents de trajet exclus).',
  'TG':
    'TG',
  'Severity rate: number of days lost × 1,000 / hours worked, over the same period.':
    'Taux de gravité : nombre de jours d’arrêt × 1 000 / heures travaillées, sur la même période.',
  'AT':
    'AT',
  'Work accident: declaration to the CPAM within 48 h (Sundays and public holidays not included); by the temporary work agency for a temporary worker.':
    'Accident du travail : déclaration à la CPAM sous 48 h (dimanches et jours fériés non compris) ; par l’entreprise de travail temporaire pour un intérimaire.',
  'ECR / ECO':
    'ECR / ECO',
  'Engineering Change Request and Engineering Change Order: numbered ECR-YYYY-NNN and ECO-YYYY-NNN by Vigie.':
    'Demande de modification (Engineering Change Request) et ordre de modification (Engineering Change Order) : numérotés ECR-AAAA-NNN et ECO-AAAA-NNN par Vigie.',
  'MP':
    'MP',
  'Occupational disease: file restricted to the QHSE coordination and to management (health data).':
    'Maladie professionnelle : dossier réservé à l’animation QHSE et à la direction (données de santé).',
  'PSSR':
    'PSSR',
  'Pre-Startup Safety Review of an installation, with the RSPDI; milestone of the DIG-PRODI method before commissioning.':
    'Revue de sécurité avant démarrage (Pre-Startup Safety Review) d’une installation, avec la RSPDI ; jalon de la méthode DIG-PRODI avant la mise en service.',
  'HazOp':
    'HazOp',
  'Hazard and operability study of a process (milestone HS 3); its recommendations are followed as QSE actions.':
    'Étude de dangers et d’opérabilité d’un procédé (jalon HS 3) ; ses recommandations sont suivies comme actions QSE.',
  'DUERP':
    'DUERP',
  'Single occupational risk assessment document (R. 4121-1), updated at least every year.':
    'Document unique d’évaluation des risques professionnels (R. 4121-1), mis à jour au moins chaque année.',
  'G × P':
    'G × P',
  'Rating of a risk: severity (1 to 4) multiplied by likelihood (1 to 4); gross before measures, residual after.':
    'Cotation d’un risque : gravité (1 à 4) multipliée par la probabilité (1 à 4) ; brute avant mesures, résiduelle après.',
  'PP':
    'PP',
  'Prevention plan: document drawn up with an external company after the prior joint inspection (R. 4512-6).':
    'Plan de prévention : document établi avec une entreprise extérieure après l’inspection commune préalable (R. 4512-6).',
  'Bird pyramid':
    'Pyramide de Bird',
  'Breakdown of events by severity (serious accidents, with lost time, without lost time, near misses, dangerous situations).':
    'Répartition des événements par gravité (accidents graves, avec arrêt, sans arrêt, presque-accidents, situations dangereuses).',
  'BSD':
    'BSD',
  'Hazardous waste consignment note, issued for each removal (Trackdéchets).':
    'Bordereau de suivi des déchets dangereux, émis pour chaque enlèvement (Trackdéchets).',
  'NC':
    'NC',
  'Nonconformity: product, service or process that does not meet a requirement; followed as an event.':
    'Non-conformité : produit, service ou processus qui ne satisfait pas une exigence ; suivie comme un événement.',
  'Major / minor nonconformity':
    'Écart majeur / mineur',
  'Audit findings calling for a response (action plan) within the set time; an observation or an improvement opportunity calls for an optional action.':
    'Constats d’audit appelant une réponse (plan d’actions) dans le délai fixé ; une observation ou une piste de progrès appelle une action facultative.',
  'Management review':
    'Revue de direction',
  'Periodic review of the management system (ISO 9001, 14001, 45001 § 9.3); file frozen at management’s sign-off.':
    'Revue périodique du système de management (ISO 9001, 14001, 45001 § 9.3) ; dossier figé au visa de la direction.',
  'SST':
    'SST',
  'Workplace first-aider: holders with a valid certificate offered as caregivers in the minor accidents register.':
    'Sauveteur secouriste du travail : titulaires en cours de validité proposés comme donneurs de soins du registre des accidents bénins.',
};

/** Termes du glossaire identiques dans les deux langues (sigles). */
export const HELP_SAME: readonly string[] = ['TF1', 'TG', 'AT', 'ECR / ECO', 'MP', 'PSSR', 'HazOp', 'DUERP', 'G × P', 'PP', 'BSD', 'NC', 'SST'];
