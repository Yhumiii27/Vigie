// Messages du serveur et des règles (VG-N01) : table et dictionnaire, sans import (le dictionnaire est lu par ../fr.ts, que
// ../translate.ts importe). Principe et traducteur : ../messages.ts.

/** Message français du serveur ou d'une règle → chaîne source anglaise (sans contexte, sauf pour départager). */
export const MESSAGE_EN: Record<string, string> = {
  'Carte inconnue : choisissez dans le catalogue.':
    'Unknown card: choose from the catalogue.',
  'Indiquez la fin de validité du certificat':
    'State the end of validity of the certificate',
  '« all » est réservé à « Tous les sites ».':
    '“all” is reserved for “All sites”.',
  'Absence de déclaration déjà motivée.':
    'Reason for not declaring already given.',
  'Accès refusé par l\'API Anthropic pour cette clé.':
    'Access refused by the Anthropic API for this key.',
  'Accident basculé en déclaration CPAM : la blessure ne revient pas aux premiers soins.':
    'Accident switched to a CPAM declaration: the injury is not limited to first aid.',
  'Accident bénin : inscrivez-le au registre des accidents bénins, ou indiquez pourquoi il n\'est pas déclaré, avant la clôture.':
    'Minor accident: record it in the minor accidents register, or state why it is not declared, before closing.',
  'Accident déjà basculé en déclaration CPAM.':
    'Accident already switched to a CPAM declaration.',
  'Accident déjà déclaré à la CPAM : il ne s’inscrit pas au registre.':
    'Accident already declared to the CPAM: it does not go into the register.',
  'Accident non inscrit au registre des accidents bénins.':
    'Accident not recorded in the minor accidents register.',
  'Accueil sécurité des intervenants : donnée indisponible (Cursus), à vérifier.':
    'Safety induction of the workers: data unavailable (Cursus), to be checked.',
  'Action abandonnée : consultation seule.':
    'Abandoned action: read-only.',
  'Action abandonnée : elle ne peut pas entrer au programme.':
    'Abandoned action: it cannot enter the programme.',
  'Action abandonnée : les preuves ne peuvent plus être jointes.':
    'Abandoned action: evidence can no longer be attached.',
  'Action abandonnée.':
    'Action abandoned.',
  'Action absente du programme.':
    'Action not in the programme.',
  'Action déjà abandonnée.':
    'Action already abandoned.',
  'Action déjà au programme.':
    'Action already in the programme.',
  'Action introuvable.':
    'Action not found.',
  'Action sans risque du DUERP en vigueur : rattachez-la d\'abord à un risque.':
    'Action without a risk of the DUERP in force: link it to a risk first.',
  'Action vérifiée : rouvrez-la avant de l\'abandonner.':
    'Verified action: reopen it before abandoning it.',
  'Action vérifiée ou abandonnée : les preuves ne peuvent plus être retirées.':
    'Verified or abandoned action: evidence can no longer be removed.',
  'Actions liées d’un autre site.':
    'Linked actions of another site.',
  'Activité annulée : elle ne se modifie plus.':
    'Cancelled activity: it can no longer be changed.',
  'Activité introuvable.':
    'Activity not found.',
  'Activités de la carte en cours ou à venir rattachées au plan : retirez ou modifiez les activités de la carte rattachées avant d\'annuler le plan.':
    'Current or upcoming map activities are linked to the plan: remove or change the linked map activities before cancelling the plan.',
  'Adresse e-mail invalide.':
    'Invalid e-mail address.',
  'Adresse https attendue.':
    'https address expected.',
  'Adresse invalide : collez le lien complet du texte (https://www.legifrance.gouv.fr/…).':
    'Invalid address: paste the full link to the text (https://www.legifrance.gouv.fr/…).',
  'Alerte de plus d’un an : à consigner sur le registre papier de l’époque.':
    'Alert more than one year old: to be recorded in the paper register of the time.',
  'Analyse introuvable.':
    'Analysis not found.',
  'Annulez d\'abord l\'inscription au registre des accidents bénins.':
    'First cancel the entry in the minor accidents register.',
  'Antérieure à la demande.':
    'Earlier than the request.',
  'API Anthropic injoignable : vérifiez la connexion du serveur à Internet.':
    'Anthropic API unreachable: check the server\'s Internet connection.',
  'Article déjà au catalogue (archivé) : restaurez-le.':
    'Part already in the catalogue (archived): restore it.',
  'Article déjà au catalogue.':
    'Part already in the catalogue.',
  'Article Keystone obligatoire pour une demande sur un article.':
    'Keystone part required for a request on a part.',
  'Atelier interne : pas une entreprise extérieure.':
    'Internal workshop: not an external company.',
  'Au moins un site doit rester actif.':
    'At least one site must remain active.',
  'Au plus 90 jours à l’avance.':
    'At most 90 days ahead.',
  'Aucun autre enregistrement : état du contrôle à corriger dans la fiche.':
    'No other record: correct the inspection\'s state in its sheet.',
  'Aucun champ à enregistrer dans le modèle.':
    'No field to save in the template.',
  'Aucun constat sans audit sous ce libellé.':
    'No finding without an audit under this label.',
  'Aucun document maîtrisé de cette référence.':
    'No controlled document with this reference.',
  'Aucun message à envoyer pour l’instant.':
    'No message to send for now.',
  'Aucun participant inscrit.':
    'No participant registered.',
  'Aucun plan de prévention n\'est rattaché à l\'intervention de l\'entreprise extérieure.':
    'No prevention plan is linked to the external company\'s work.',
  'Aucun plan de prévention n\'est rattaché au permis de feu de l\'entreprise extérieure (travaux dangereux, arrêté du 19 mars 1993 : plan écrit obligatoire).':
    'No prevention plan is linked to the external company\'s hot work permit (dangerous work, order of 19 March 1993: written plan mandatory).',
  'Aucun plan de prévention ni permis de cette référence.':
    'No prevention plan or permit with this reference.',
  'Aucun site n\'est encore configuré dans Vigie : le signalement ne peut pas être enregistré.':
    'No site is configured in Vigie yet: the report cannot be saved.',
  'Aucun veto en cours sur cet intervenant.':
    'No current veto on this worker.',
  'Aucune absence de déclaration motivée sur cet accident.':
    'No reason for not declaring on this accident.',
  'Aucune case à cocher détectée : vérifiez que les cases du formulaire sont des contrôles Word ou des caractères ☐ / ☒.':
    'No checkbox detected: check that the form\'s boxes are Word controls or ☐ / ☒ characters.',
  'Aucune case à cocher ni aucun champ détecté dans ce document Word : saisissez le plan à partir du fichier.':
    'No checkbox or field detected in this Word document: enter the plan from the file.',
  'Aucune case ni aucun champ lu dans ce scan : saisissez le plan à partir du fichier.':
    'No box or field read in this scan: enter the plan from the file.',
  'Aucune demande à traiter.':
    'No request to handle.',
  'Aucune exigence à évaluer.':
    'No requirement to assess.',
  'Aucune exigence au catalogue de ce référentiel.':
    'No requirement in this standard\'s catalogue.',
  'Aucune filière ni enlèvement de cette référence.':
    'No waste stream or removal with this reference.',
  'Aucune référence Keystone transmise.':
    'No Keystone reference sent.',
  'Aucune responsabilité ouverte à réaffecter.':
    'No open responsibility to reassign.',
  'Aucune sortie déclarée pour ce salarié.':
    'No departure recorded for this employee.',
  'Aucune version du DUERP en vigueur : ouvrez d\'abord une version.':
    'No version of the DUERP in force: open a version first.',
  'Audit annulé : choisissez un autre audit.':
    'Cancelled audit: choose another audit.',
  'Audit annulé au programme : le constat ne peut pas être rétabli.':
    'Audit cancelled in the programme: the finding cannot be restored.',
  'Audit introuvable.':
    'Audit not found.',
  'Auditeur introuvable.':
    'Auditor not found.',
  'Auditeur sorti de l\'effectif : choisissez une personne présente.':
    'Auditor has left the workforce: choose a present person.',
  'Avis annulé : il reste au registre en consultation seule.':
    'Cancelled notice: it stays in the register, read-only.',
  'Avis annulé.':
    'Notice cancelled.',
  'Avis clos : il reste au registre en consultation seule.':
    'Closed notice: it stays in the register, read-only.',
  'Avis clos.':
    'Notice closed.',
  'Avis consigné : à signer par un membre du CSE.':
    'Notice recorded: to be signed by a member of the works council.',
  'Avis consigné et signé.':
    'Notice recorded and signed.',
  'Avis consigné par un membre du CSE (ou recopié par l’animateur QHSE).':
    'Notice recorded by a member of the works council (or copied by the QHSE coordinator).',
  'Avis déjà signé.':
    'Notice already signed.',
  'Avis introuvable.':
    'Notice not found.',
  'Avis non signé par le représentant du CSE : faites-le signer avant de le clore.':
    'Notice not signed by the works council representative: have it signed before closing it.',
  'Avis signé par un représentant du personnel au CSE.':
    'Notice signed by a staff representative on the works council.',
  'Avis signé.':
    'Notice signed.',
  'Campagne annulée : consultation seule.':
    'Cancelled campaign: read-only.',
  'Campagne annulée.':
    'Campaign cancelled.',
  'Campagne clôturée : elle est figée (seuls des actions et des commentaires s’y ajoutent).':
    'Closed campaign: it is frozen (only actions and comments can be added).',
  'Campagne clôturée.':
    'Campaign closed.',
  'Campagne d’auto-évaluation annulée : rattachement impossible.':
    'Self-assessment campaign cancelled: linking impossible.',
  'Campagne d’auto-évaluation introuvable.':
    'Self-assessment campaign not found.',
  'Campagne enregistrée.':
    'Campaign saved.',
  'Campagne ouverte.':
    'Campaign opened.',
  'Causerie annulée : consultation seule.':
    'Cancelled talk: read-only.',
  'Causerie annulée.':
    'Talk cancelled.',
  'Causerie de plus d’un an : non saisie.':
    'Talk more than one year old: not entered.',
  'Causerie introuvable.':
    'Talk not found.',
  'Ce constat n\'est pas annulé.':
    'This finding is not cancelled.',
  'Ce document concerne un autre site.':
    'This document concerns another site.',
  'Ce document ne ressemble pas à un plan de prévention : vérifiez le fichier importé.':
    'This document does not look like a prevention plan: check the imported file.',
  'Ce fichier n\'est pas un document Word (.docx) valide.':
    'This file is not a valid Word document (.docx).',
  'Ce fichier n\'est pas un PDF valide.':
    'This file is not a valid PDF.',
  'Ce numéro de version existe déjà.':
    'This version number already exists.',
  'Ce permis concerne un autre site.':
    'This permit concerns another site.',
  'Ce permis concerne une autre entreprise.':
    'This permit concerns another company.',
  'Ce permis est clos ou annulé.':
    'This permit is closed or cancelled.',
  'Ce permis est déjà clos ou annulé.':
    'This permit is already closed or cancelled.',
  'Ce plan concerne un autre site.':
    'This plan concerns another site.',
  'Ce plan concerne une autre entreprise extérieure.':
    'This plan concerns another external company.',
  'Ce plan est annulé.':
    'This plan is cancelled.',
  'Ce plan est clos.':
    'This plan is closed.',
  'Ce poste a reçu trop de signalements sans compte depuis une heure : l\'animateur QHSE est prévenu. Connectez-vous à Vigie pour signaler, ou prévenez-le directement.':
    'This post has received too many reports without an account in the last hour: the QHSE coordinator has been notified. Sign in to Vigie to report, or tell them directly.',
  'Ce poste n\'existe plus : choisissez le lieu.':
    'This post no longer exists: choose the location.',
  'Ce QR code a été remplacé : scannez l\'étiquette actuelle du poste, ou prévenez l\'animateur QHSE.':
    'This QR code has been replaced: scan the post\'s current label, or tell the QHSE coordinator.',
  'Ce QR code n\'est pas reconnu : scannez l\'étiquette du poste, ou prévenez l\'animateur QHSE.':
    'This QR code is not recognised: scan the post\'s label, or tell the QHSE coordinator.',
  'Ce risque concerne une unité de travail d\'un autre site.':
    'This risk concerns a work unit of another site.',
  'Ce site est déjà archivé.':
    'This site is already archived.',
  'Ce site n\'a pas de plan schématique par défaut.':
    'This site has no default schematic plan.',
  'Ce titre est déjà suivi.':
    'This title is already tracked.',
  'Ce titre n\'est déjà plus suivi.':
    'This title is already no longer tracked.',
  'Ce type d\'élément ne donne pas lieu à une action QSE.':
    'This type of item does not give rise to a QSE action.',
  'Certains champs sont à corriger.':
    'Some fields need correcting.',
  'Certificat déjà suspendu.':
    'Certificate already suspended.',
  'Certificat suspendu : levez la suspension avant de le renouveler.':
    'Suspended certificate: lift the suspension before renewing it.',
  'Certification inconnue.':
    'Unknown certification.',
  'Cet audit n\'est pas réalisé : déclarez-le réalisé dans le programme avant d\'en saisir les constats.':
    'This audit is not done: mark it done in the programme before entering its findings.',
  'Cet audit porte des constats ou un rapport : il ne peut pas devenir une revue de direction (ligne ou intitulé « revue de direction »).':
    'This audit carries findings or a report: it cannot become a management review (line or title “management review”).',
  'Cet élément appartient à un autre site que celui sélectionné : changez de site pour le modifier.':
    'This item belongs to a site other than the one selected: change site to edit it.',
  'Cet élément appartient à un site hors de votre périmètre.':
    'This item belongs to a site outside your scope.',
  'Cet élément figure déjà dans la check-list de la revue.':
    'This item is already in the review\'s checklist.',
  'Cet élément porte des pièces jointes : retirez-les d\'abord (motif conservé à l\'historique).':
    'This item has attachments: remove them first (reason kept in the history).',
  'Cet enlèvement est déjà annulé.':
    'This removal is already cancelled.',
  'Cet équipement relève d\'un autre site.':
    'This equipment belongs to another site.',
  'Cette activité est déjà annulée.':
    'This activity is already cancelled.',
  'Cette décision figure déjà dans la revue.':
    'This decision is already in the review.',
  'Cette entreprise est déjà archivée.':
    'This company is already archived.',
  'Cette entreprise existe déjà.':
    'This company already exists.',
  'Cette entreprise n\'est pas archivée.':
    'This company is not archived.',
  'Cette fiche a été modifiée entre-temps par quelqu\'un d\'autre : fermez la fenêtre et rechargez la page pour voir la version à jour, puis refaites votre modification.':
    'This record was changed meanwhile by someone else: close the window and reload the page to see the up-to-date version, then make your change again.',
  'Cette filière est déjà archivée.':
    'This waste stream is already archived.',
  'Cette filière n\'est pas archivée.':
    'This waste stream is not archived.',
  'Cette ligne n\'est pas masquée.':
    'This line is not hidden.',
  'Cette maîtrise est déjà levée.':
    'This control is already lifted.',
  'Cette personne est encore à l\'effectif : ses responsabilités se modifient fiche par fiche.':
    'This person is still in the workforce: their responsibilities are changed record by record.',
  'Cette personne n\'est pas suivie dans la matrice des habilitations (personnel hors matrice).':
    'This person is not tracked in the qualifications matrix (staff outside the matrix).',
  'Cette recommandation n’est pas une réserve bloquante.':
    'This recommendation is not a blocking reservation.',
  'Cette situation de coactivité n\'est plus détectée : rechargez la carte.':
    'This co-activity situation is no longer detected: reload the map.',
  'Cette situation est déjà marquée maîtrisée.':
    'This situation is already marked as controlled.',
  'Cette zone appartient à la carte d\'un autre site.':
    'This zone belongs to the map of another site.',
  'Cette zone est déjà archivée.':
    'This zone is already archived.',
  'Champ obligatoire.':
    'Required field.',
  'Changement d\'avancement non permis.':
    'Progress change not allowed.',
  'Changement mis en œuvre : il reste au registre.':
    'Change implemented: it stays in the register.',
  'Chaque « pourquoi » est limité à 300 caractères.':
    'Each “why” is limited to 300 characters.',
  'Chaque ligne de l\'arbre est limitée à 300 caractères.':
    'Each line of the tree is limited to 300 characters.',
  'Chaque note est limitée à 1 000 caractères.':
    'Each note is limited to 1,000 characters.',
  'Choisissez au moins un fichier.':
    'Choose at least one file.',
  'Choisissez des personnes de la liste.':
    'Choose people from the list.',
  'Choisissez l\'entreprise extérieure.':
    'Choose the external company.',
  'Choisissez la certification dont l’exigence reprend l’état.':
    'Choose the certification whose state the requirement takes.',
  'Choisissez la conclusion de l’étude.':
    'Choose the study\'s conclusion.',
  'Choisissez le type de signalement.':
    'Choose the type of report.',
  'Choisissez un audit du programme.':
    'Choose an audit of the programme.',
  'Choisissez un audit réalisé.':
    'Choose a completed audit.',
  'Choisissez un autre site que celui que vous archivez.':
    'Choose a site other than the one you are archiving.',
  'Choisissez un fichier à importer.':
    'Choose a file to import.',
  'Choisissez un objectif décidé en revue de direction.':
    'Choose an objective decided in the management review.',
  'Choisissez un référentiel de la liste.':
    'Choose a standard from the list.',
  'Choisissez un site : une action porte un seul site.':
    'Choose a site: an action concerns a single site.',
  'Choisissez une autre date ou un autre mois.':
    'Choose another date or another month.',
  'Choisissez une autre personne que la personne sortie.':
    'Choose a person other than the one who left.',
  'Choisissez une évaluation de conformité.':
    'Choose a conformity evaluation.',
  'Choisissez une image ou un PDF.':
    'Choose an image or a PDF.',
  'Choisissez une ligne d’audit.':
    'Choose an audit line.',
  'Choisissez une personne de la liste.':
    'Choose a person from the list.',
  'Choix obligatoire.':
    'Choice required.',
  'Cible introuvable.':
    'Target not found.',
  'Clé d\'API Anthropic absente : définir ANTHROPIC_API_KEY sur le serveur.':
    'Anthropic API key missing: set ANTHROPIC_API_KEY on the server.',
  'Clé d\'API Anthropic invalide : vérifiez ANTHROPIC_API_KEY sur le serveur.':
    'Invalid Anthropic API key: check ANTHROPIC_API_KEY on the server.',
  'Clé d\'approbation (approvalKey) ou décision (decision) absente.':
    'Approval key (approvalKey) or decision (decision) missing.',
  'Clé décidée entre-temps dans Vigie.':
    'Key decided meanwhile in Vigie.',
  'Clé déjà décidée.':
    'Key already decided.',
  'Client de l\'API Anthropic mal configuré sur le serveur (identifiants, profil) : consultez le journal du serveur.':
    'Anthropic API client misconfigured on the server (credentials, profile): see the server log.',
  'Clôture d\'un accident du travail : réservée à l\'animateur QHSE et à la direction, qui contrôlent sa déclaration.':
    'Closing a work accident: reserved for the QHSE coordinator and management, who check its declaration.',
  'Coactivité sans plan de prévention : aucune fiche source.':
    'Co-activity without a prevention plan: no source record.',
  'Cochez « Réalisé » pour enregistrer cette date, ou effacez-la.':
    'Tick “Done” to save this date, or clear it.',
  'Code à 6 chiffres de la liste européenne, suivi de * si dangereux (ex. 13 01 10*).':
    '6-digit code of the European list, followed by * if hazardous (e.g. 13 01 10*).',
  'Code attendu en minuscules, chiffres et soulignés, une lettre en premier (2 à 32 caractères), comme dans Matrix.':
    'Code expected in lowercase letters, digits and underscores, starting with a letter (2 to 32 characters), as in Matrix.',
  'Code CAPEX attendu au format « CPX-APM-2026-01 » (majuscules, chiffres et tirets).':
    'CAPEX code expected in the format “CPX-APM-2026-01” (capitals, digits and hyphens).',
  'Code de 2 à 32 caractères.':
    'Code of 2 to 32 characters.',
  'Code projet attendu en majuscules, chiffres, points, tirets ou barres (2 à 40 caractères).':
    'Project code expected in capitals, digits, dots, hyphens or slashes (2 to 40 characters).',
  'Code projet invalide.':
    'Invalid project code.',
  'Commentaire ajouté.':
    'Comment added.',
  'Commentaire déjà retiré.':
    'Comment already removed.',
  'Commentaire introuvable.':
    'Comment not found.',
  'Conclusion réservée à une étude validée.':
    'Conclusion reserved for a validated study.',
  'Consignation annulée : consultation seule.':
    'Cancelled lockout: read-only.',
  'Consignation annulée.':
    'Lockout cancelled.',
  'Consignation déjà annulée.':
    'Lockout already cancelled.',
  'Consignation déjà levée.':
    'Lockout already removed.',
  'Consignation déjà vérifiée.':
    'Lockout already checked.',
  'Consignation enregistrée.':
    'Lockout saved.',
  'Consignation introuvable.':
    'Lockout not found.',
  'Consignation posée : levez-la plutôt que de l’annuler.':
    'Lockout in place: remove it rather than cancel it.',
  'Consignation préparée.':
    'Lockout prepared.',
  'Consignez les mesures prises par l’employeur avant de clore l’avis.':
    'Record the measures taken by the employer before closing the notice.',
  'Constat annulé : il ne peut plus être modifié.':
    'Cancelled finding: it can no longer be changed.',
  'Constat annulé : rattachement impossible.':
    'Cancelled finding: linking impossible.',
  'Constat introuvable ou déjà annulé.':
    'Finding not found or already cancelled.',
  'Constat introuvable.':
    'Finding not found.',
  'Contenu de la demande invalide.':
    'Invalid request content.',
  'Contour de zone invalide : au moins trois sommets sur le plan.':
    'Invalid zone outline: at least three vertices on the plan.',
  'Contour de zone invalide.':
    'Invalid zone outline.',
  'Contributeur introuvable.':
    'Contributor not found.',
  'Contrôle archivé : restaurez-le pour le modifier.':
    'Archived inspection: restore it to edit it.',
  'Contrôle archivé (équipement réformé) : rattachement impossible.':
    'Archived inspection (equipment scrapped): linking impossible.',
  'Contrôle déjà archivé.':
    'Inspection already archived.',
  'Contrôle enregistré · équipement commun à tous les sites : déclarez la non-conformité depuis l’écran Événements.':
    'Inspection saved · equipment common to all sites: report the nonconformity from the Events screen.',
  'Contrôle introuvable.':
    'Inspection not found.',
  'Contrôle périodique inconnu.':
    'Unknown periodic inspection.',
  'Correspondance invalide : rechargez la page puis recommencez.':
    'Invalid mapping: reload the page and start again.',
  'Créez la maladie professionnelle par « Nouvel événement ».':
    'Create the occupational disease through “New event”.',
  'Date à venir : saisissez la campagne une fois l’évaluation commencée.':
    'Future date: enter the campaign once the assessment has started.',
  'Date d\'application requise pour calculer les projets concernés.':
    'Application date required to compute the projects concerned.',
  'Date d\'émission future.':
    'Future issue date.',
  'Date de réalisation à venir : pas encore réalisée.':
    'Completion date in the future: not done yet.',
  'Date de réalisation future.':
    'Future completion date.',
  'Date de réception postérieure à aujourd’hui.':
    'Receipt date later than today.',
  'Date de remise déjà passée.':
    'Hand-in date already past.',
  'Date de validation réservée à une étude validée.':
    'Validation date reserved for a validated study.',
  'Date déjà occupée.':
    'Date already taken.',
  'Date du constat future.':
    'Future finding date.',
  'Date et heure des faits invalides.':
    'Invalid date and time of the facts.',
  'Date et heure invalides.':
    'Invalid date and time.',
  'Date et heure obligatoires.':
    'Date and time required.',
  'Date et heure postérieures à maintenant.':
    'Date and time later than now.',
  'Date future.':
    'Future date.',
  'Date invalide.':
    'Invalid date.',
  'Date obligatoire : planifiez la vérification.':
    'Date required: schedule the verification.',
  'Date obligatoire.':
    'Date required.',
  'Date passée : enregistrez plutôt l’exercice tenu.':
    'Past date: record the drill held instead.',
  'Date postérieure à aujourd\'hui.':
    'Date later than today.',
  'Date postérieure à aujourd’hui.':
    'Date later than today.#msgb',
  'Date requise pour la mise en avant sur le tableau de bord.':
    'Date required to feature it on the dashboard.',
  'Décision abandonnée : consultation seule.':
    'Abandoned decision: read-only.',
  'Décision abandonnée : rattachement impossible.':
    'Abandoned decision: linking impossible.',
  'Décision de vérification (decision) absente.':
    'Verification decision (decision) missing.',
  'Décision déjà abandonnée.':
    'Decision already abandoned.',
  'Décision déjà enregistrée dans Vigie : aucun changement.':
    'Decision already recorded in Vigie: no change.',
  'Décision déjà prise sur cette demande.':
    'Decision already taken on this request.',
  'Décision enregistrée : ordre libéré.':
    'Decision recorded: order released.',
  'Décision enregistrée : ordre rejeté.':
    'Decision recorded: order rejected.',
  'Décision enregistrée dans Vigie.':
    'Decision recorded in Vigie.',
  'Décision introuvable.':
    'Decision not found.',
  'Décision modifiée entre-temps : rechargez la page.':
    'Decision changed meanwhile: reload the page.',
  'Décrivez ce qui s\'est passé.':
    'Describe what happened.',
  'Demande annulée : elle ne peut plus être modifiée.':
    'Cancelled request: it can no longer be changed.',
  'Demande annulée : elle reste consultable avec son historique.':
    'Cancelled request: it stays viewable with its history.',
  'Demande de changement introuvable.':
    'Change request not found.',
  'Demande de Codex : elle se décide dans Vigie et se modifie dans Codex.':
    'Codex request: it is decided in Vigie and edited in Codex.',
  'Demande de Codex : sa mise en œuvre est constatée par Codex (révision ouverte).':
    'Codex request: its implementation is recorded by Codex (revision opened).',
  'Demande de modification introuvable.':
    'Engineering change request not found.',
  'Demande déjà annulée ou décidée.':
    'Request already cancelled or decided.',
  'Demande déjà annulée.':
    'Request already cancelled.',
  'Demande introuvable.':
    'Request not found.',
  'Des audits du programme ou un certificat sont rattachés à ce référentiel.':
    'Programme audits or a certificate are linked to this standard.',
  'Des constats ou un rapport sont rattachés à cet audit : l\'audit a eu lieu, déclarez-le réalisé.':
    'Findings or a report are linked to this audit: the audit took place, mark it done.',
  'Dessinez le contour de la zone sur la carte.':
    'Draw the outline of the zone on the map.',
  'Disposition illisible.':
    'Unreadable layout.',
  'Disposition par défaut d’un rôle tenue par l’animateur QHSE.':
    'A role\'s default layout is kept by the QHSE coordinator.',
  'Disposition par défaut rétablie.':
    'Default layout restored.',
  'Document de Codex obligatoire pour une demande sur un document.':
    'Codex document required for a request on a document.',
  'Document inconnu dans Codex.':
    'Document unknown in Codex.',
  'Document inconnu de Codex.':
    'Document unknown to Codex.',
  'Document refusé par l\'API Anthropic (fichier trop volumineux, protégé ou illisible).':
    'Document refused by the Anthropic API (file too large, protected or unreadable).',
  'Document retiré de la diffusion dans Codex.':
    'Document withdrawn from distribution in Codex.',
  'Document Word endommagé : contenu XML illisible.':
    'Damaged Word document: unreadable XML content.',
  'Document Word endommagé : ouvrez-le dans Word, enregistrez-le à nouveau puis importez-le.':
    'Damaged Word document: open it in Word, save it again, then import it.',
  'Document Word illisible : contenu principal absent ou trop volumineux.':
    'Unreadable Word document: main content missing or too large.',
  'Document Word non conforme (déclarations XML non autorisées).':
    'Non-compliant Word document (XML declarations not allowed).',
  'Document Word protégé par mot de passe ou au format .doc : enregistrez-le en .docx, sans mot de passe, puis importez-le à nouveau.':
    'Word document protected by a password or in .doc format: save it as .docx, without a password, then import it again.',
  'Document Word vide ou non conforme.':
    'Empty or non-compliant Word document.',
  'Écart R. 4512-6 : décrivez les mesures immédiates prises avant de clore le plan.':
    'R. 4512-6 gap: describe the immediate measures taken before closing the plan.',
  'Échéance d\'une revue de direction : annulez la revue depuis sa carte.':
    'Deadline of a management review: cancel the review from its card.',
  'Échéance d\'une revue de direction : reportez la revue depuis sa carte.':
    'Deadline of a management review: postpone the review from its card.',
  'Échéance d\'une revue de direction : sa date et sa réalisation suivent la revue (carte Revue de direction).':
    'Deadline of a management review: its date and completion follow the review (Management review card).',
  'Échéance déjà passée.':
    'Due date already past.',
  'Effectivité proposée d’après Keystone.':
    'Effectivity proposed from Keystone.',
  'Élément annulé : il ne peut plus être modifié.':
    'Cancelled item: it can no longer be changed.',
  'Élément annulé : il ne se reporte plus.':
    'Cancelled item: it can no longer be postponed.',
  'Élément annulé ou rattaché à une revue entre-temps : rechargez la page.':
    'Item cancelled or linked to a review meanwhile: reload the page.',
  'Élément archivé : il ne se modifie plus.':
    'Archived item: it can no longer be changed.',
  'Élément calculé par Vigie.':
    'Item computed by Vigie.',
  'Élément commun à tous les sites : réservé à la direction et à l’animateur QHSE.':
    'Item common to all sites: reserved for management and the QHSE coordinator.',
  'Élément déjà annulé.':
    'Item already cancelled.',
  'Élément déjà lié à ce risque.':
    'Item already linked to this risk.',
  'Élément du programme d\'audit annulé : rattachement impossible.':
    'Audit programme item cancelled: linking impossible.',
  'Élément du programme introuvable.':
    'Programme item not found.',
  'Élément inconnu, retiré ou d’un autre site.':
    'Unknown item, withdrawn or of another site.',
  'Élément introuvable : le rattachement est impossible.':
    'Item not found: linking is impossible.',
  'Élément introuvable ou déjà archivé.':
    'Item not found or already archived.',
  'Élément introuvable.':
    'Item not found.',
  'Élément modifié entre-temps : rechargez la page.':
    'Item changed meanwhile: reload the page.',
  'Élément réalisé : il ne se reporte pas.':
    'Completed item: it cannot be postponed.',
  'Élément réalisé : il reste au programme.':
    'Completed item: it stays in the programme.',
  'Élément réalisé, annulé ou rattaché à une revue entre-temps : rechargez la page.':
    'Item completed, cancelled or linked to a review meanwhile: reload the page.',
  'Empreinte invalide.':
    'Invalid fingerprint.',
  'Enlèvement annulé : il n\'est plus modifiable.':
    'Cancelled removal: it can no longer be changed.',
  'Enlèvement annulé : rattachement impossible.':
    'Cancelled removal: linking impossible.',
  'Enlèvement annulé : ses pièces sont conservées pour la trace.':
    'Cancelled removal: its documents are kept for the record.',
  'Enlèvement annulé entre-temps : rouvrez le registre.':
    'Removal cancelled meanwhile: reopen the register.',
  'Enlèvement introuvable.':
    'Removal not found.',
  'Enregistrement annulé : ses pièces jointes sont conservées pour la trace.':
    'Cancelled record: its attachments are kept for the record.',
  'Enregistrement déjà annulé.':
    'Record already cancelled.',
  'Enregistrement effectué.':
    'Saved.',
  'Enregistrement introuvable.':
    'Record not found.',
  'Enregistrez la séance une fois tenue (date future).':
    'Record the meeting once held (future date).',
  'Enregistrez le contrôle une fois réalisé (date future).':
    'Record the inspection once done (future date).',
  'Entreprise archivée : réactivez-la dans l’onglet Entreprises extérieures.':
    'Archived company: reactivate it in the External companies tab.',
  'Entreprise archivée sous ce nom : réactivez-la dans l’onglet Entreprises extérieures.':
    'Company archived under this name: reactivate it in the External companies tab.',
  'Entreprise introuvable.':
    'Company not found.',
  'Envoi à Codex non configuré (VIGIE_CODEX_URL et jeton ou secret du webhook) : messages laissés à envoyer.':
    'Sending to Codex not configured (VIGIE_CODEX_URL and webhook token or secret): messages left to send.',
  'Équipement inconnu sur ce site.':
    'Unknown equipment on this site.',
  'Équipement réformé : choisissez un contrôle en service.':
    'Scrapped equipment: choose an inspection in service.',
  'Équipement réformé : choisissez un équipement en service.':
    'Scrapped equipment: choose equipment in service.',
  'Étape de départ (fromStatus) absente.':
    'Starting step (fromStatus) missing.',
  'Étape demandée (targetStatus) absente.':
    'Requested step (targetStatus) missing.',
  'Étude annulée : elle reste consultable avec son historique.':
    'Cancelled study: it stays viewable with its history.',
  'Étude de sécurité annulée : rattachement impossible.':
    'Safety study cancelled: linking impossible.',
  'Étude de sécurité introuvable.':
    'Safety study not found.',
  'Étude déjà validée : rouvrez-la (motif) pour changer sa conclusion.':
    'Study already validated: reopen it (reason) to change its conclusion.',
  'Évaluation annulée : ses preuves sont conservées telles quelles.':
    'Cancelled evaluation: its evidence is kept as is.',
  'Évaluation déjà annulée.':
    'Evaluation already cancelled.',
  'Évaluation introuvable.':
    'Evaluation not found.',
  'Évaluer la validité des mesures réalisées depuis le dernier étalonnage conforme et décider du traitement (ISO 9001 §7.1.5.2).':
    'Assess the validity of the measurements made since the last compliant calibration and decide on the treatment (ISO 9001 §7.1.5.2).',
  'Événement classé sans suite : annulez d\'abord le classement.':
    'Dismissed event: cancel the dismissal first.',
  'Événement classé sans suite : annulez le classement (animateur QHSE ou direction) pour le modifier.':
    'Dismissed event: cancel the dismissal (QHSE coordinator or management) to edit it.',
  'Événement classé sans suite : aucune action ne peut lui être ajoutée.':
    'Dismissed event: no action can be added to it.',
  'Événement classé sans suite : rattachement impossible.':
    'Dismissed event: linking impossible.',
  'Événement classé sans suite.':
    'Event dismissed.',
  'Événement clôturé : rouvrez-le (animateur QHSE ou direction) pour le modifier.':
    'Closed event: reopen it (QHSE coordinator or management) to edit it.',
  'Événement clôturé ou classé sans suite.':
    'Event closed or dismissed.',
  'Événement d\'un autre site que la filière.':
    'Event of a site other than the waste stream\'s.',
  'Événement déjà classé sans suite.':
    'Event already dismissed.',
  'Événement déjà clôturé.':
    'Event already closed.',
  'Événement introuvable ou hors du site sélectionné.':
    'Event not found or outside the selected site.',
  'Événement introuvable sur ce site.':
    'Event not found on this site.',
  'Événement introuvable.':
    'Event not found.',
  'Événement obligatoire pour une demande née d’un événement.':
    'Event required for a request arising from an event.',
  'Exercice à venir : planifiez-le dans la fiche de la situation.':
    'Upcoming drill: schedule it in the situation\'s sheet.',
  'Exercice déjà annulé.':
    'Drill already cancelled.',
  'Exercice introuvable.':
    'Drill not found.',
  'Exigence ajoutée au catalogue.':
    'Requirement added to the catalogue.',
  'Exigence archivée : choisissez une exigence en vigueur.':
    'Archived requirement: choose a requirement in force.',
  'Exigence archivée : restaurez-la pour la modifier.':
    'Archived requirement: restore it to edit it.',
  'Exigence archivée (texte abrogé) : rattachement impossible.':
    'Archived requirement (repealed text): linking impossible.',
  'Exigence archivée.':
    'Requirement archived.',
  'Exigence déjà archivée.':
    'Requirement already archived.',
  'Exigence déjà au catalogue.':
    'Requirement already in the catalogue.',
  'Exigence enregistrée.':
    'Requirement saved.',
  'Exigence inconnue.':
    'Unknown requirement.',
  'Exigence introuvable.':
    'Requirement not found.',
  'Exigence restaurée.':
    'Requirement restored.',
  'Feuille d’émargement déjà signée.':
    'Attendance sheet already signed.',
  'Feuille d’émargement signée.':
    'Attendance sheet signed.',
  'Fiche déjà rattachée à Cursus.':
    'Record already linked to Cursus.',
  'Fiche introuvable.':
    'Record not found.#msgb',
  'Fiche non accessible : seules vos habilitations sont affichées.':
    'Record not accessible: only your qualifications are shown.',
  'Fiche rattachée à Cursus.':
    'Record linked to Cursus.',
  'Fiche remplacée par une autre lors d’un rattachement : rien à rattacher.':
    'Record replaced by another one during a linking: nothing to link.',
  'Fiche tenue par Cursus : la sortie de l’effectif se déclare dans Cursus (RH), Vigie la reprend au rafraîchissement.':
    'Record kept by Cursus: leaving the workforce is declared in Cursus (HR), Vigie takes it on refresh.',
  'Fichier importé manquant : recommencez l’import.':
    'Imported file missing: start the import again.',
  'Fichier introuvable.':
    'File not found.',
  'Fichier non enregistré.':
    'File not saved.',
  'Filière archivée : réactivez-la ou choisissez une filière en service.':
    'Archived waste stream: reactivate it or choose a waste stream in service.',
  'Filière archivée : réactivez-la pour la modifier.':
    'Archived waste stream: reactivate it to edit it.',
  'Filière d\'un site archivé : choisissez une filière d\'un site en service.':
    'Waste stream of an archived site: choose a waste stream of a site in service.',
  'Filière inconnue.':
    'Unknown waste stream.',
  'Filière introuvable.':
    'Waste stream not found.',
  'Format attendu : AAAA.n (ex. 2026.2).':
    'Expected format: YYYY.n (e.g. 2026.2).',
  'Formulaire trop long pour être lu en une fois : importez-le en plusieurs fichiers de quelques pages.':
    'Form too long to be read in one go: import it as several files of a few pages.',
  'Fournisseur Keystone inconnu.':
    'Unknown Keystone supplier.',
  'Grille du formulaire invalide : recommencez l’import.':
    'Invalid form grid: start the import again.',
  'Habilitations et accueil sécurité à jour : aucun veto à poser sur cet intervenant.':
    'Qualifications and safety induction up to date: no veto to place on this worker.',
  'Heure invalide (HH:MM).':
    'Invalid time (HH:MM).',
  'Historique introuvable.':
    'History not found.',
  'Identifiant invalide : SIRET (14 chiffres) ou n° de TVA intracommunautaire d\'une entreprise étrangère.':
    'Invalid identifier: SIRET (14 digits) or intra-community VAT number of a foreign company.',
  'Identifiant réservé.':
    'Reserved identifier.',
  'Image PNG, JPEG ou WebP attendue (un PDF est converti automatiquement).':
    'PNG, JPEG or WebP image expected (a PDF is converted automatically).',
  'Image trop lourde pour la lecture automatique (5 Mo au maximum) : réduisez sa résolution ou numérisez-la en PDF.':
    'Image too heavy for automatic reading (5 MB at most): reduce its resolution or scan it as a PDF.',
  'Indiquez au compte rendu les participants de l\'entreprise.':
    'State the company\'s participants in the minutes.',
  'Indiquez au moins un point d’isolement (un par ligne).':
    'State at least one isolation point (one per line).',
  'Indiquez la date de réalisation de l’audit.':
    'State the audit\'s completion date.',
  'Indiquez la date de séance (prévue ou tenue).':
    'State the meeting date (planned or held).',
  'Indiquez la date de validation.':
    'State the validation date.',
  'Indiquez le code CAPEX ou le code du projet Keystone (au moins un).':
    'State the CAPEX code or the Keystone project code (at least one).',
  'Indiquez le déclarant externe, ou choisissez une personne.':
    'State the external reporter, or choose a person.',
  'Indiquez le traitement prévu (actions, maîtrise, surveillance).':
    'State the planned treatment (actions, control, monitoring).',
  'Indiquez quand le questionnaire a été reçu.':
    'State when the questionnaire was received.',
  'Indiquez qui a accordé la dérogation (client, donneur d’ordre) et ses conditions.':
    'State who granted the waiver (customer, principal) and its conditions.',
  'Indiquez une date d\'échéance ou une note (ex. Permanent).':
    'State a due date or a note (e.g. Permanent).',
  'Indiquez votre nom, ou choisissez de rester anonyme.':
    'State your name, or choose to remain anonymous.',
  'Inscription annulée.':
    'Entry cancelled.',
  'Inscription au registre introuvable.':
    'Register entry not found.',
  'Inscrit au registre des accidents bénins : annulez d\'abord l\'inscription.':
    'Recorded in the minor accidents register: cancel the entry first.',
  'Inscrit au registre des accidents bénins : utilisez « Basculer en déclaration CPAM », ou annulez l’inscription.':
    'Recorded in the minor accidents register: use “Switch to a CPAM declaration”, or cancel the entry.',
  'Inscrit au registre des accidents bénins : utilisez « Basculer en déclaration CPAM ».':
    'Recorded in the minor accidents register: use “Switch to a CPAM declaration”.',
  'Interchangeabilité à évaluer avant la soumission à l’approbation.':
    'Interchangeability to assess before submitting for approval.',
  'Intervenant déjà inscrit sur ce plan.':
    'Worker already registered on this plan.',
  'Intervenant introuvable.':
    'Worker not found.',
  'Intervenant retiré du plan.':
    'Worker removed from the plan.',
  'Journal des consultations introuvable.':
    'Access log not found.',
  'Justifiez la non-applicabilité de l’exigence.':
    'Justify why the requirement does not apply.',
  'Justifiez la non-conformité (écart constaté).':
    'Justify the nonconformity (gap found).',
  'L\'action a changé entre-temps : la fiche est actualisée.':
    'The action changed meanwhile: the sheet is refreshed.',
  'L\'analyse antivirus des fichiers est momentanément indisponible : réessayez dans quelques minutes.':
    'The antivirus scan of files is temporarily unavailable: try again in a few minutes.',
  'L\'enregistrement n\'a pas abouti (connexion ou serveur indisponible). Réessayez.':
    'The save did not go through (connection or server unavailable). Try again.',
  'L’étude porte des recommandations : elle ne change plus de site.':
    'The study carries recommendations: it no longer changes site.',
  'L\'événement n\'est pas classé sans suite.':
    'The event is not dismissed.',
  'L\'événement ou l\'audit d\'une action est fixé à sa création.':
    'The event or audit of an action is set at its creation.',
  'L\'événement vient d\'être modifié dans Vigie : demande à renvoyer d\'après son nouvel état.':
    'The event has just been changed in Vigie: request to be resent according to its new state.',
  'L\'événement vient d\'être modifié par ailleurs : rechargez la page.':
    'The event has just been changed elsewhere: reload the page.',
  'L\'exigence n\'est pas archivée.':
    'The requirement is not archived.',
  'L\'inspection commune doit avoir lieu au plus tard le dernier jour de l\'intervention.':
    'The joint inspection must take place at the latest on the last day of the work.',
  'L\'inspection commune préalable doit avoir lieu au plus tard le premier jour de l\'intervention.':
    'The prior joint inspection must take place at the latest on the first day of the work.',
  'L’ordre est en approbation : il est libéré d’office quand toutes les approbations et dispositions sont acquises.':
    'The order is in approval: it is released automatically when all approvals and dispositions are obtained.',
  'L’ordre n’est pas en approbation.':
    'The order is not in approval.',
  'L\'ordre vient d\'être modifié dans Vigie : demande à renvoyer d\'après son nouvel état.':
    'The order has just been changed in Vigie: request to be resent according to its new state.',
  'L\'origine d\'une action est fixée à sa création : elle ne se rattache ni ne se détache ensuite.':
    'The origin of an action is set at its creation: it is neither linked nor detached afterwards.',
  'L\'unité n\'est pas archivée.':
    'The unit is not archived.',
  'La check-list doit comporter entre 1 et 30 points.':
    'The checklist must have between 1 and 30 points.',
  'La check-list est figée une fois le permis délivré.':
    'The checklist is frozen once the permit is issued.',
  'La clôture passe par une vérification (proposée au QHSE de Vigie), jamais par un passage d’étape.':
    'Closure goes through a verification (proposed to Vigie\'s QHSE), never through a step change.',
  'La consignation doit être posée avant d’être vérifiée.':
    'The lockout must be in place before it is checked.',
  'La date cible ne peut pas être dans le passé.':
    'The target date cannot be in the past.',
  'La date de signature ne peut pas être future.':
    'The signature date cannot be in the future.',
  'La date de sortie ne peut pas remonter à plus d\'un an.':
    'The departure date cannot go back more than one year.',
  'La date de vérification ne peut pas être dans le futur.':
    'The verification date cannot be in the future.',
  'La date des faits ne peut pas être postérieure à maintenant.':
    'The date of the facts cannot be later than now.',
  'La date effective ne peut pas être dans le futur.':
    'The effective date cannot be in the future.',
  'La date ne peut pas être postérieure à aujourd\'hui.':
    'The date cannot be later than today.',
  'La date ne peut pas être postérieure à maintenant.':
    'The date cannot be later than now.',
  'La date ne peut pas précéder l\'accident.':
    'The date cannot precede the accident.',
  'La date ne peut pas précéder les soins inscrits au registre.':
    'The date cannot precede the care recorded in the register.',
  'La déclaration ne peut pas précéder l\'accident.':
    'The declaration cannot precede the accident.',
  'La description est limitée à 4 000 caractères.':
    'The description is limited to 4,000 characters.',
  'La disposition par défaut s’applique déjà.':
    'The default layout already applies.',
  'La feuille d’émargement s’envoie une fois la causerie tenue.':
    'The attendance sheet is sent once the talk is held.',
  'La feuille d’émargement se signe une fois la causerie tenue.':
    'The attendance sheet is signed once the talk is held.',
  'La fin de validité doit suivre la date d\'émission.':
    'The end of validity must follow the issue date.',
  'La fin de validité doit suivre le début.':
    'The end of validity must follow the start.',
  'La fin ne peut pas précéder le début.':
    'The end cannot precede the start.',
  'La ligne des revues de direction ne se renomme pas.':
    'The management reviews line cannot be renamed.',
  'La mise en œuvre suit la décision.':
    'The implementation follows the decision.',
  'La nouvelle version prend effet aujourd\'hui : date au plus tôt aujourd\'hui.':
    'The new version takes effect today: date today at the earliest.',
  'La période de validité est dépassée : modifiez les dates ou annulez le permis.':
    'The validity period is exceeded: change the dates or cancel the permit.',
  'La prochaine revue doit suivre celle-ci.':
    'The next review must follow this one.',
  'La réalisation se constate une fois l’ordre libéré.':
    'Completion is recorded once the order is released.',
  'La réponse ne peut pas être attendue avant le constat.':
    'The response cannot be due before the finding.',
  'La réponse suit la réception.':
    'The response follows the receipt.',
  'La revue n\'a pas encore eu lieu.':
    'The review has not taken place yet.',
  'La signature de l\'entreprise extérieure est déjà enregistrée.':
    'The external company\'s signature is already recorded.',
  'La signature ne peut pas précéder l\'inspection commune.':
    'The signature cannot precede the joint inspection.',
  'La surveillance doit se terminer après la fin des travaux.':
    'Monitoring must end after the end of the work.',
  'La vérification planifiée ne peut pas être dans le passé.':
    'The planned verification cannot be in the past.',
  'Le certificat n\'est pas suspendu.':
    'The certificate is not suspended.',
  'Le contrôle n\'est pas archivé.':
    'The inspection is not archived.',
  'Le délai de réponse suit la réception.':
    'The response time follows the receipt.',
  'Le dernier contrôle ne peut pas être postérieur à aujourd\'hui.':
    'The last inspection cannot be later than today.',
  'Le fichier importé n\'a pas pu être enregistré : réessayez.':
    'The imported file could not be saved: try again.',
  'Le formulaire importé reste attaché au plan.':
    'The imported form stays attached to the plan.',
  'Le plan est déjà signé par l\'entreprise utilisatrice.':
    'The plan is already signed by the host company.',
  'Le plan n\'a pas pu être créé (enregistrement concurrent ?) : réessayez.':
    'The plan could not be created (concurrent save?): try again.',
  'Le plan schématique est déjà affiché.':
    'The schematic plan is already displayed.',
  'Le poseur ne vérifie pas sa propre consignation.':
    'The installer does not check their own lockout.',
  'Le prochain contrôle doit suivre le dernier.':
    'The next inspection must follow the last one.',
  'Le registre consigne les déchets sortis : date postérieure à aujourd\'hui.':
    'The register records waste that has left: date later than today.',
  'Le retour ne peut pas précéder la réception.':
    'The return cannot precede the receipt.',
  'Le rétrofit ne vaut que pour une machine du parc installé.':
    'A retrofit only applies to a machine of the installed base.',
  'Le risque n\'est pas archivé.':
    'The risk is not archived.',
  'Le signalement est enregistré, mais une photo n\'a pas pu l\'être : transmettez-la à l\'animateur QHSE.':
    'The report is saved, but a photo could not be: send it to the QHSE coordinator.',
  'Le type d\'un permis ne change pas après sa création.':
    'A permit\'s type does not change after its creation.',
  'Le vérificateur doit être une autre personne que le poseur.':
    'The checker must be a person other than the installer.',
  'Lecture automatique refusée par le service pour ce document.':
    'Automatic reading refused by the service for this document.',
  'Lecture du fichier impossible : fichier endommagé ou format non reconnu.':
    'Cannot read the file: damaged file or format not recognised.',
  'Lecture du scan impossible : réessayez.':
    'Cannot read the scan: try again.',
  'Lecture trop longue : délai dépassé, réessayez.':
    'Reading too long: time limit exceeded, try again.',
  'Les actions QSE sont créées par le service QHSE.':
    'QSE actions are created by the QHSE department.',
  'Les données de santé d\'un accident du travail sont réservées à l\'animateur QHSE et à la direction.':
    'The health data of a work accident are reserved for the QHSE coordinator and management.',
  'Les maladies professionnelles sont réservées à l\'animateur QHSE et à la direction (données de santé).':
    'Occupational diseases are reserved for the QHSE coordinator and management (health data).',
  'Les personnes se créent dans Cursus (RH), intérimaires et extérieurs compris : Vigie les reprend au rafraîchissement (décision CV-10).':
    'People are created in Cursus (HR), temporary and external workers included: Vigie takes them on refresh (decision CV-10).',
  'Les photos sont trop lourdes : retirez-en une.':
    'The photos are too heavy: remove one.',
  'Les réserves ne peuvent pas précéder la déclaration.':
    'Reservations cannot precede the declaration.',
  'Les soins ne peuvent pas précéder l\'accident.':
    'Care cannot precede the accident.',
  'Les travaux n\'ont pas commencé : annulez le permis plutôt que de le clore.':
    'The work has not started: cancel the permit rather than close it.',
  'Les visas ne peuvent pas précéder les soins.':
    'Sign-offs cannot precede the care.',
  'Lettres majuscules, chiffres et tirets seulement, sans tiret au début ni à la fin (ex. PDE-PIL).':
    'Capital letters, digits and hyphens only, no hyphen at the start or end (e.g. PDE-PIL).',
  'Lettres, chiffres et tirets (ex. BSD-20260312-7KQ4P2XR).':
    'Letters, digits and hyphens (e.g. BSD-20260312-7KQ4P2XR).',
  'Libellé d\'une unité archivée : restaurez-la plutôt (filtre « Archivés »).':
    'Label of an archived unit: restore it instead (“Archived” filter).',
  'Libellé de 200 caractères et identifiant de 64 au plus.':
    'Label of 200 characters and identifier of 64 at most.',
  'Libellé déjà utilisé sur ce site.':
    'Label already used on this site.',
  'Lien attendu vers Légifrance (legifrance.gouv.fr) ou EUR-Lex (eur-lex.europa.eu).':
    'Link expected to Légifrance (legifrance.gouv.fr) or EUR-Lex (eur-lex.europa.eu).',
  'Lieu inconnu sur ce site : choisissez-le dans la liste, ou décrivez-le.':
    'Location unknown on this site: choose it from the list, or describe it.',
  'Ligne déjà masquée.':
    'Line already hidden.',
  'Ligne introuvable.':
    'Line not found.',
  'Limite d\'utilisation de l\'API Anthropic atteinte : réessayez dans une minute.':
    'Anthropic API usage limit reached: try again in a minute.',
  'Limite de 100 fichiers joints par heure atteinte : réessayez plus tard.':
    'Limit of 100 attached files per hour reached: try again later.',
  'Limite de 500 Mo de fichiers joints par jour atteinte : réessayez demain, ou contactez l’administrateur de Vigie.':
    'Limit of 500 MB of attached files per day reached: try again tomorrow, or contact Vigie\'s administrator.',
  'Limite de 60 analyses de fichiers par heure atteinte : réessayez plus tard.':
    'Limit of 60 file scans per hour reached: try again later.',
  'Maîtrise introuvable.':
    'Control not found.',
  'Matricule absent de Cursus.':
    'Employee number not in Cursus.',
  'Maximum 100 000 m.':
    'Maximum 100,000 m.',
  'Message automatique de Vigie, envoyé chaque mercredi aux responsables d’actions QSE en cours.':
    'Automatic message from Vigie, sent every Wednesday to the owners of open QSE actions.',
  'Mesure déjà retirée.':
    'Measure already removed.',
  'Mesure introuvable.':
    'Measure not found.',
  'Mesures consignées.':
    'Measures recorded.',
  'Méthode d\'analyse inconnue.':
    'Unknown analysis method.',
  'Modalité obligatoire une fois le DUERP communiqué.':
    'Method required once the DUERP has been communicated.',
  'Modèle d\'import introuvable : il a peut-être été supprimé.':
    'Import template not found: it may have been deleted.',
  'Modèle d\'import introuvable.':
    'Import template not found.',
  'Modèle de lecture indisponible pour cette clé d\'API Anthropic.':
    'Reading model unavailable for this Anthropic API key.',
  'Modèle trop volumineux (1 000 champs au maximum).':
    'Template too large (1,000 fields at most).',
  'Modifié par « Enregistrer un contrôle » (ou l’annulation d’un enregistrement) : le changement est alors tracé dans l’historique.':
    'Changed by “Record an inspection” (or the cancellation of a record): the change is then traced in the history.',
  'Mois à venir : saisissez les relevés une fois le mois commencé.':
    'Upcoming month: enter the readings once the month has started.',
  'Mois invalide.':
    'Invalid month.',
  'Montant trop élevé.':
    'Amount too high.',
  'Motif du refus indiqué par l\'installation de destination : obligatoire.':
    'Reason for refusal given by the destination facility: required.',
  'Motif du refus obligatoire.':
    'Reason for refusal required.',
  'Motif obligatoire.':
    'Reason required.',
  'NC introuvable.':
    'NC not found.',
  'Nom déjà utilisé.':
    'Name already used.',
  'Nom réservé aux revues de direction (ligne « Revues de direction »).':
    'Name reserved for management reviews (line “Management reviews”).',
  'Nombre attendu.':
    'Number expected.',
  'Nombre entier attendu.':
    'Whole number expected.',
  'Numéro d’article attendu, ex. 6.1.2.':
    'Clause number expected, e.g. 6.1.2.',
  'Numéro du bordereau requis pour indiquer son statut.':
    'Note number required to give its status.',
  'Objectif archivé : il ne se modifie plus.':
    'Archived objective: it can no longer be changed.',
  'Objectif déjà archivé.':
    'Objective already archived.',
  'Objectif introuvable.':
    'Objective not found.',
  'Observation annulée : elle reste au registre en consultation seule.':
    'Cancelled observation: it stays in the register, read-only.',
  'Observation introuvable.':
    'Observation not found.',
  'Ordre annulé : il reste consultable avec son historique.':
    'Cancelled order: it stays viewable with its history.',
  'Ordre de modification introuvable.':
    'Engineering change order not found.',
  'Ordre de modification rejeté ou annulé : rattachement impossible.':
    'Engineering change order rejected or cancelled: linking impossible.',
  'Ordre déjà annulé ou modifié entre-temps.':
    'Order already cancelled or changed meanwhile.',
  'Ordre introuvable, rejeté ou hors du site sélectionné.':
    'Order not found, rejected or outside the selected site.',
  'Ordre libéré : la disposition d’une cible ne change plus (échéance et réalisation seulement).':
    'Released order: a target\'s disposition no longer changes (due date and completion only).',
  'Ordre libéré ou rejeté : il ne change plus d’étape.':
    'Released or rejected order: it no longer changes step.',
  'Ordre libéré ou rejeté : il ne s’annule plus.':
    'Released or rejected order: it can no longer be cancelled.',
  'Ordre libéré ou rejeté : son effectivité ne change plus.':
    'Released or rejected order: its effectivity no longer changes.',
  'Ordre rejeté : son effectivité ne change plus.':
    'Rejected order: its effectivity no longer changes.',
  'Participant inconnu ou sorti de l’effectif.':
    'Participant unknown or has left the workforce.',
  'Participant introuvable.':
    'Participant not found.',
  'Pas plus que la gravité brute.':
    'No more than the gross severity.',
  'Pas plus que la probabilité brute.':
    'No more than the gross likelihood.',
  'PDF endommagé ou illisible : ouvrez-le puis enregistrez-le à nouveau (ou imprimez-le en PDF) avant de l’importer.':
    'Damaged or unreadable PDF: open it and save it again (or print it to PDF) before importing it.',
  'PDF protégé (chiffré) : ses champs ne peuvent pas être lus directement. Enregistrez une copie sans protection pour une lecture exacte des champs.':
    'Protected (encrypted) PDF: its fields cannot be read directly. Save an unprotected copy for an exact reading of the fields.',
  'PDF protégé par un mot de passe d\'ouverture : il ne peut pas être lu. Importez une copie enregistrée sans mot de passe, ou saisissez le plan à partir du fichier.':
    'PDF protected by an opening password: it cannot be read. Import a copy saved without a password, or enter the plan from the file.',
  'Permis annulé : rattachement impossible.':
    'Cancelled permit: linking impossible.',
  'Permis clos ou annulé : consignation impossible.':
    'Closed or cancelled permit: lockout impossible.',
  'Permis clos ou annulé : la consignation ne se pose plus.':
    'Closed or cancelled permit: the lockout can no longer be put in place.',
  'Permis d\'une intervention interne : indiquez l\'entreprise extérieure en modifiant la demande.':
    'Permit for internal work: state the external company by editing the request.',
  'Permis inconnu.':
    'Unknown permit.',
  'Permis introuvable sur ce site.':
    'Permit not found on this site.',
  'Permis introuvable.':
    'Permit not found.',
  'Personne inconnue ou sortie de l’effectif.':
    'Person unknown or has left the workforce.',
  'Personne inconnue.':
    'Unknown person.',
  'Personne introuvable.':
    'Person not found.',
  'Personne sortie de l\'effectif : choisissez un responsable présent.':
    'Person has left the workforce: choose a present owner.',
  'Personne sortie de l\'effectif : choisissez un validateur présent.':
    'Person has left the workforce: choose a present validator.',
  'Personne sortie de l\'effectif : choisissez une personne présente.':
    'Person has left the workforce: choose a present person.',
  'Personne sortie de l\'effectif à la date de l\'accident.':
    'Person had left the workforce at the date of the accident.',
  'Personne sortie de l\'effectif.':
    'Person has left the workforce.',
  'Photo HEIC (iPhone) non lue par ce navigateur : sur l’iPhone, choisissez Réglages > Appareil photo > Formats > « Le plus compatible », ou exportez la photo en JPEG, puis déposez-la de nouveau.':
    'HEIC photo (iPhone) not read by this browser: on the iPhone, choose Settings > Camera > Formats > “Most Compatible”, or export the photo as JPEG, then drop it again.',
  'Pièce déjà classée en pièce médicale.':
    'Document already classed as a medical document.',
  'Pièce jointe introuvable.':
    'Attachment not found.',
  'Pièces médicales : réservées aux accidents du travail et aux maladies professionnelles.':
    'Medical documents: reserved for work accidents and occupational diseases.',
  'Pilote inconnu.':
    'Unknown owner.',
  'Pilote introuvable.':
    'Owner not found.',
  'Pilote sorti de l\'effectif : choisissez une personne présente.':
    'Owner has left the workforce: choose a present person.',
  'Plafond mensuel de consommation de la lecture automatique atteint (VIGIE_AI_MONTHLY_TOKENS) : saisissez le plan à partir du fichier, ou demandez à l’administrateur de relever le plafond.':
    'Monthly usage ceiling of automatic reading reached (VIGIE_AI_MONTHLY_TOKENS): enter the plan from the file, or ask the administrator to raise the ceiling.',
  'Plan de prévention annulé : rattachement impossible.':
    'Cancelled prevention plan: linking impossible.',
  'Plan de prévention inconnu.':
    'Unknown prevention plan.',
  'Plan de prévention introuvable sur ce site.':
    'Prevention plan not found on this site.',
  'Plan de prévention introuvable sur le site du permis.':
    'Prevention plan not found on the permit\'s site.',
  'Plan de prévention introuvable.':
    'Prevention plan not found.',
  'Plan signé : complétez les mesures de prévention.':
    'Signed plan: complete the prevention measures.',
  'Plan signé : renseignez la date de l\'inspection commune préalable.':
    'Signed plan: enter the date of the prior joint inspection.',
  'Planification inchangée.':
    'Schedule unchanged.',
  'Plusieurs fichiers : déposez les photos des pages d’un même formulaire (JPG, PNG, WEBP), ou un seul fichier PDF ou Word.':
    'Several files: drop the photos of the pages of a single form (JPG, PNG, WEBP), or a single PDF or Word file.',
  'Plusieurs pages : import d’un scan seulement, recommencez l’import.':
    'Several pages: import of a scan only, start the import again.',
  'Point de contrôle introuvable.':
    'Checkpoint not found.',
  'Position invalide.':
    'Invalid position.',
  'Position sur la carte invalide.':
    'Invalid position on the map.',
  'Poste introuvable : la zone a peut-être été supprimée du plan de site.':
    'Post not found: the zone may have been removed from the site plan.',
  'Pourcentage : 100 au plus.':
    'Percentage: 100 at most.',
  'Précisez la référence d\'origine : aucun élément lié.':
    'State the origin reference: no linked item.',
  'Précisez les réserves émises.':
    'State the reservations made.',
  'Prochaine revue déjà planifiée.':
    'Next review already scheduled.',
  'Programme arrêté : rouvrez-le pour le modifier.':
    'Programme adopted: reopen it to edit it.',
  'Programme déjà arrêté.':
    'Programme already adopted.',
  'Programme en préparation : rien à rouvrir.':
    'Programme in preparation: nothing to reopen.',
  'Programme introuvable.':
    'Programme not found.',
  'Programme vide : ajoutez au moins une action.':
    'Empty programme: add at least one action.',
  'Projet Keystone inconnu.':
    'Unknown Keystone project.',
  'Projet Keystone obligatoire pour une demande sur un projet.':
    'Keystone project required for a request on a project.',
  'Quantité refusée comprise entre 0 et la quantité enlevée (refus total : statut « Refusé »).':
    'Refused quantity between 0 and the quantity removed (full refusal: status “Refused”).',
  'Quantité refusée obligatoire pour une acceptation partielle.':
    'Refused quantity required for a partial acceptance.',
  'Quantité strictement positive attendue (0,01 minimum).':
    'Strictly positive quantity expected (0.01 minimum).',
  'Quantité trop élevée.':
    'Quantity too high.',
  'Rattachez le constat à un audit : un audit hors programme s\'enregistre d\'abord (« Audit hors programme »), avec sa date et son auditeur.':
    'Link the finding to an audit: an audit outside the programme is recorded first (“Audit outside the programme”), with its date and its auditor.',
  'Recommandation introuvable.':
    'Recommendation not found.',
  'Rédigez la synthèse de la séance au compte rendu.':
    'Write the meeting\'s summary in the minutes.',
  'Référence d’article invalide.':
    'Invalid part reference.',
  'Références déjà enregistrées dans Vigie : aucun changement.':
    'References already recorded in Vigie: no change.',
  'Référentiel certifié : il reste suivi. Passez-le en « Non engagé » pour arrêter la certification.':
    'Certified standard: it stays tracked. Set it to “Not committed” to stop the certification.',
  'Référentiel introuvable.':
    'Standard not found.',
  'Référentiel non certifié : enregistrez d’abord le certificat (Modifier).':
    'Uncertified standard: record the certificate first (Edit).',
  'Refus déjà pris en compte.':
    'Refusal already taken into account.',
  'Refus pris en compte.':
    'Refusal taken into account.',
  'Registre annuel des déchets : aucune fiche source.':
    'Annual waste register: no source record.',
  'Registre réservé à l’animateur QHSE, à la direction et aux membres du CSE.':
    'Register reserved for the QHSE coordinator, management and the members of the works council.',
  'Réponse illisible du service de lecture : réessayez.':
    'Unreadable response from the reading service: try again.',
  'Requis pour un événement qualifié.':
    'Required for a qualified event.',
  'Réservé à l\'animateur QHSE et à la direction.':
    'Reserved for the QHSE coordinator and management.',
  'Réservé à l\'animateur QHSE.':
    'Reserved for the QHSE coordinator.',
  'Réserve déjà bloquante.':
    'Reservation already blocking.',
  'Réserves saisies : choisissez « Favorable avec réserves », ou retirez les réserves.':
    'Reservations entered: choose “Favourable with reservations”, or remove the reservations.',
  'Responsable inconnu.':
    'Unknown person in charge.',
  'Responsable introuvable.':
    'Person in charge not found.',
  'Responsable sorti de l\'effectif : choisissez une personne présente.':
    'Person in charge has left the workforce: choose a present person.',
  'Révision close dans Codex (en vigueur, remplacée ou annulée) : rattachement impossible.':
    'Revision closed in Codex (in force, superseded or cancelled): linking impossible.',
  'Revue annulée : décisions figées.':
    'Cancelled review: decisions frozen.',
  'Revue annulée : pièces jointes figées.':
    'Cancelled review: attachments frozen.',
  'Revue clôturée : abandon d’une décision réservé à la direction.':
    'Closed review: abandoning a decision is reserved for management.',
  'Revue clôturée : dossier figé au visa, pièces jointes comprises.':
    'Closed review: file frozen at sign-off, attachments included.',
  'Revue clôturée : rattachement impossible.':
    'Closed review: linking impossible.',
  'Revue clôturée : son dossier est figé, le rattachement ne change plus.':
    'Closed review: its file is frozen, the link no longer changes.',
  'Revue clôturée ou annulée : check-list figée.':
    'Closed or cancelled review: checklist frozen.',
  'Revue clôturée ou annulée : compte rendu figé.':
    'Closed or cancelled review: minutes frozen.',
  'Revue clôturée ou annulée : décisions figées.':
    'Closed or cancelled review: decisions frozen.',
  'Revue de ce type déjà planifiée cette année.':
    'Review of this type already scheduled this year.',
  'Revue introuvable.':
    'Review not found.',
  'Revue modifiée entre-temps : rechargez la page.':
    'Review changed meanwhile: reload the page.',
  'Revue pas encore tenue : retirez le projet de décision.':
    'Review not held yet: remove the draft decision.',
  'Revue tenue : la check-list est conservée telle quelle.':
    'Review held: the checklist is kept as is.',
  'Revue tenue : les décisions du compte rendu sont conservées (reformulez-les, ou déclarez-les abandonnées avec un motif).':
    'Review held: the decisions of the minutes are kept (reword them, or declare them abandoned with a reason).',
  'Risque archivé : choisissez un risque du DUERP en vigueur.':
    'Archived risk: choose a risk of the DUERP in force.',
  'Risque archivé : rattachement impossible.':
    'Archived risk: linking impossible.',
  'Risque archivé : restaurez-le pour le modifier.':
    'Archived risk: restore it to edit it.',
  'Risque archivé : restaurez-le pour modifier ses justificatifs.':
    'Archived risk: restore it to change its supporting documents.',
  'Risque déjà archivé.':
    'Risk already archived.',
  'Risque inconnu.':
    'Unknown risk.',
  'Risque introuvable.':
    'Risk not found.',
  'Rôle inconnu.':
    'Unknown role.',
  'Saisissez au moins un relevé.':
    'Enter at least one reading.',
  'Saisissez la date de déclaration à la CPAM, ou indiquez pourquoi l\'entreprise ne la déclare pas, avant la clôture.':
    'Enter the date of declaration to the CPAM, or state why the company does not declare it, before closing.',
  'Saisissez le plan à partir du fichier, qui sera joint au plan.':
    'Enter the plan from the file, which will be attached to the plan.',
  'Saisissez un autre nom.':
    'Enter another name.',
  'Salarié déjà sorti de l\'effectif.':
    'Employee already left the workforce.',
  'Salarié introuvable ou hors de votre périmètre.':
    'Employee not found or outside your scope.',
  'Salarié introuvable.':
    'Employee not found.',
  'Salarié ou titre introuvable.':
    'Employee or title not found.',
  'Salarié rattaché à un autre site que celui sélectionné : changez de site pour afficher sa ligne.':
    'Employee attached to a site other than the one selected: change site to show their line.',
  'Salarié sorti de l\'effectif : réintégrez-le pour modifier sa fiche.':
    'Employee has left the workforce: reinstate them to edit their record.',
  'Salarié sorti de l\'effectif.':
    'Employee has left the workforce.',
  'Sans titre de secouriste du travail (SST) valide à la date des soins sur ce site.':
    'No valid workplace first-aider (SST) certificate at the date of care on this site.',
  'Scannez le QR code du poste pour signaler sans compte, ou connectez-vous à Vigie.':
    'Scan the post\'s QR code to report without an account, or sign in to Vigie.',
  'Séance à venir : l’étude ne peut pas encore être validée.':
    'Upcoming meeting: the study cannot be validated yet.',
  'Séance à venir : l’étude reste planifiée.':
    'Upcoming meeting: the study stays planned.',
  'Séance déjà annulée.':
    'Meeting already cancelled.',
  'Séance introuvable.':
    'Meeting not found.',
  'Sélectionnez « Tous les sites » : le dossier archivé couvre tout le périmètre.':
    'Select “All sites”: the archived file covers the whole scope.',
  'Sélectionnez « Tous les sites » : le dossier de séance, figé à la saisie du compte rendu, couvre tout le périmètre.':
    'Select “All sites”: the meeting file, frozen when the minutes are entered, covers the whole scope.',
  'Sélectionnez « Tous les sites » : les lignes et la reconduction valent pour tout le programme.':
    'Select “All sites”: the lines and the renewal apply to the whole programme.',
  'Sens inconnu.':
    'Unknown direction.',
  'Service de lecture momentanément indisponible : réessayez dans quelques minutes.':
    'Reading service temporarily unavailable: try again in a few minutes.',
  'Seul l’approbateur désigné (ou le service QHSE) décide cette clé.':
    'Only the designated approver (or the QHSE department) decides this key.',
  'Seul l\'auteur de l\'envoi, responsable de l\'action, ou le service QHSE peut retirer cette preuve.':
    'Only the author of the upload, the action\'s owner, or the QHSE department can remove this evidence.',
  'Seul le refus d’une demande se prend en compte.':
    'Only the refusal of a request is acknowledged.',
  'Seul le service QHSE ou la personne qui a joint ce fichier peut le retirer.':
    'Only the QHSE department or the person who attached this file can remove it.',
  'Seul un accident du travail s\'inscrit au registre des accidents bénins.':
    'Only a work accident goes into the minor accidents register.',
  'Seul un accident du travail se déclare à la CPAM.':
    'Only a work accident is declared to the CPAM.',
  'Seul un accident sans arrêt ni soins médicaux (premiers soins) s’inscrit au registre des accidents bénins.':
    'Only an accident without lost time or medical care (first aid) goes into the minor accidents register.',
  'Seul un changement accepté se déclare mis en œuvre.':
    'Only an accepted change is declared implemented.',
  'Seul un événement environnemental peut être lié.':
    'Only an environmental event can be linked.',
  'Seul un permis délivré peut être clos.':
    'Only an issued permit can be closed.',
  'Seul un permis demandé peut être délivré.':
    'Only a requested permit can be issued.',
  'Seule une consignation posée se lève.':
    'Only a lockout in place can be removed.',
  'Seule une consignation préparée se modifie : levez-la ou annulez-la.':
    'Only a prepared lockout can be changed: remove it or cancel it.',
  'Seule une consignation préparée se pose.':
    'Only a prepared lockout can be put in place.',
  'Seule une demande acceptée se constate mise en œuvre.':
    'Only an accepted request is recorded as implemented.',
  'Seule une demande encore à décider s’annule.':
    'Only a request still to be decided can be cancelled.',
  'Seule une étude validée se rouvre.':
    'Only a validated study can be reopened.',
  'Seule une revue clôturée reçoit un rectificatif : avant le visa, corrigez le compte rendu.':
    'Only a closed review receives a correction: before sign-off, correct the minutes.',
  'Seule une revue planifiée peut être annulée.':
    'Only a scheduled review can be cancelled.',
  'Seule une revue planifiée peut être reportée.':
    'Only a scheduled review can be postponed.',
  'Seuls l\'animateur QHSE et la direction requalifient un accident du travail.':
    'Only the QHSE coordinator and management requalify a work accident.',
  'SIRET invalide : 14 chiffres, clé de contrôle incorrecte.':
    'Invalid SIRET: 14 digits, incorrect check digit.',
  'Site archivé : réactivez-le pour modifier sa règle.':
    'Archived site: reactivate it to change its rule.',
  'Site archivé ou inconnu : choisissez un site actif.':
    'Archived or unknown site: choose an active site.',
  'Site de destination archivé ou inconnu : choisissez un site actif.':
    'Destination site archived or unknown: choose an active site.',
  'Site déjà suivi par Vigie.':
    'Site already tracked by Vigie.',
  'Site déjà suivi, archivé : réactivez-le.':
    'Site already tracked, archived: reactivate it.',
  'Site différent de celui de l’élément lié.':
    'Site different from the linked item\'s.',
  'Site fermé dans Matrix.':
    'Site closed in Matrix.',
  'Site inconnu de Matrix.':
    'Site unknown to Matrix.',
  'Site inconnu ou archivé.':
    'Unknown or archived site.',
  'Site inconnu.':
    'Unknown site.',
  'Site non autorisé.':
    'Site not allowed.',
  'Sites concernés : réservés à la direction et à l’animateur QHSE (périmètre complet).':
    'Sites concerned: reserved for management and the QHSE coordinator (full scope).',
  'Situation archivée : elle reste consultable avec son historique.':
    'Archived situation: it stays viewable with its history.',
  'Situation d\'urgence introuvable.':
    'Emergency situation not found.',
  'Situation de coactivité introuvable.':
    'Co-activity situation not found.',
  'Situation déjà archivée.':
    'Situation already archived.',
  'Source incompatible avec l\'élément lié.':
    'Source incompatible with the linked item.',
  'Tableau de bord configurable par l’animateur QHSE et la direction.':
    'Dashboard configurable by the QHSE coordinator and management.',
  'Tableau de bord enregistré.':
    'Dashboard saved.',
  'Titre absent du catalogue de Cursus.':
    'Title not in Cursus\'s catalogue.',
  'Titre introuvable : la ligne du salarié est mise en évidence.':
    'Title not found: the employee\'s line is highlighted.',
  'Titre introuvable ou archivé.':
    'Title not found or archived.',
  'Titre introuvable.':
    'Title not found.',
  'Titre qui n\'est plus suivi : suivez-le à nouveau pour le modifier.':
    'Title no longer tracked: track it again to edit it.',
  'Titre qui n\'est plus suivi : suivez-le à nouveau pour modifier ses exigences.':
    'Title no longer tracked: track it again to change its requirements.',
  'Titre qui n’est plus suivi : suivez-le à nouveau.':
    'Title no longer tracked: track it again.',
  'Titres suivis communs à tous les sites : réservés à l\'animateur QHSE et à la direction.':
    'Tracked titles common to all sites: reserved for the QHSE coordinator and management.',
  'Tous les participants ont déjà signé.':
    'All participants have already signed.',
  'Tous les points de la check-list doivent être vérifiés avant la délivrance.':
    'Every point of the checklist must be checked before issue.',
  'Tracé de voie invalide : au moins deux points sur le plan.':
    'Invalid route path: at least two points on the plan.',
  'Tracé de voie invalide.':
    'Invalid route path.',
  'Tracez la voie sur la carte.':
    'Draw the route on the map.',
  'Trop de signalements envoyés depuis ce poste ou ce réseau : réessayez dans une heure, ou prévenez directement l\'animateur QHSE.':
    'Too many reports sent from this post or this network: try again in an hour, or tell the QHSE coordinator directly.',
  'Type de permis inconnu.':
    'Unknown permit type.',
  'Type de rattachement inconnu.':
    'Unknown link type.',
  'Un audit hors programme ne porte pas de revue de direction : planifiez la revue depuis sa carte.':
    'An audit outside the programme does not carry a management review: schedule the review from its card.',
  'Un certificat vaut au plus 3 ans après son émission (cycle de certification, ISO/IEC 17021-1).':
    'A certificate is valid at most 3 years after its issue (certification cycle, ISO/IEC 17021-1).',
  'Un champ sans libellé lisible (nom technique générique) : nommez-le à l\'étape Correspondance, puis enregistrez le modèle.':
    'A field without a readable label (generic technical name): name it at the Mapping step, then save the template.',
  'Un événement qualifié garde un pilote désigné.':
    'A qualified event keeps a designated owner.',
  'Un modèle porte déjà ce nom.':
    'A template already has this name.',
  'Un permis délivré, clos ou annulé ne se modifie plus.':
    'An issued, closed or cancelled permit can no longer be changed.',
  'Un plan clos ou annulé ne peut plus être modifié.':
    'A closed or cancelled plan can no longer be changed.',
  'Un plan de prévention concerne une entreprise extérieure : choisissez « Entreprise extérieure ».':
    'A prevention plan concerns an external company: choose “External company”.',
  'Un programme existe déjà pour cette année.':
    'A programme already exists for this year.',
  'Un veto est déjà en cours sur cet intervenant.':
    'A veto is already in progress on this worker.',
  'Une activité ne change pas de site : annulez-la et créez-la sur l\'autre site.':
    'An activity does not change site: cancel it and create it on the other site.',
  'Une autre fiche porte déjà cet e-mail.':
    'Another record already has this e-mail.',
  'Une filière porte déjà ce libellé sur ce site.':
    'A waste stream already has this label on this site.',
  'Une maladie professionnelle garde son type.':
    'An occupational disease keeps its type.',
  'Une opération d\'élimination (D) se qualifie « Élimination ».':
    'A disposal operation (D) is qualified “Disposal”.',
  'Une opération de valorisation (R) ne peut pas être qualifiée « Élimination ».':
    'A recovery operation (R) cannot be qualified “Disposal”.',
  'Une personne de l’effectif ou un intervenant extérieur, pas les deux.':
    'A person of the workforce or an external worker, not both.',
  'Une revue de direction ne porte pas de rapport d\'audit.':
    'A management review does not carry an audit report.',
  'Une unité archivée porte déjà ce nom sur ce site.':
    'An archived unit already has this name on this site.',
  'Une unité de travail porte déjà ce nom sur ce site.':
    'A work unit already has this name on this site.',
  'Une version archivée ne peut plus être modifiée.':
    'An archived version can no longer be changed.',
  'Une voie ne change pas de site.':
    'A route does not change site.',
  'Une zone ne change pas de site.':
    'A zone does not change site.',
  'Unité archivée : choisissez une unité en vigueur.':
    'Archived unit: choose a unit in force.',
  'Unité de travail archivée : restaurez-la pour la modifier.':
    'Archived work unit: restore it to edit it.',
  'Unité de travail déjà archivée.':
    'Work unit already archived.',
  'Unité de travail introuvable.':
    'Work unit not found.',
  'Unité introuvable.':
    'Unit not found.',
  'Valeur attendue.':
    'Value expected.',
  'Valeur non autorisée.':
    'Value not allowed.',
  'Valeur trop élevée.':
    'Value too high.',
  'Validation antérieure à la séance.':
    'Validation earlier than the meeting.',
  'Vérification planifiée avant la date cible.':
    'Verification planned before the target date.',
  'Vérification réservée au vérificateur désigné ou à l’animateur QHSE.':
    'Verification reserved for the designated checker or the QHSE coordinator.',
  'Version inconnue.':
    'Unknown version.',
  'Version introuvable.':
    'Version not found.',
  'Version validée par le CSE : son contenu est figé. Ajoutez un commentaire à la version.':
    'Version validated by the works council: its content is frozen. Add a comment to the version.',
  'Veto du service QHSE en cours : il doit être levé avant de retirer l’intervenant.':
    'QHSE department veto in progress: it must be lifted before removing the worker.',
  'Veto enregistré : signature du plan et délivrance des permis bloquées.':
    'Veto recorded: plan signature and permit issue blocked.',
  'Veto levé.':
    'Veto lifted.',
  'Victime extérieure : l\'accident relève du registre ou de la déclaration de son employeur.':
    'External victim: the accident belongs to their employer\'s register or declaration.',
  'Victime extérieure : son employeur déclare l\'accident ; indiquez-le (motif) avant la clôture.':
    'External victim: their employer declares the accident; state it (reason) before closing.',
  'Victime intérimaire : l\'accident ne s\'inscrit pas au registre de l\'entreprise ; informez l\'entreprise de travail temporaire, qui le déclare (R. 412-2 CSS).':
    'Temporary worker victim: the accident does not go into the company\'s register; inform the temporary work agency, which declares it (R. 412-2 CSS).',
  'Victime intérimaire : l\'entreprise de travail temporaire déclare l\'accident ; indiquez quand elle a été informée (motif) avant la clôture.':
    'Temporary worker victim: the temporary work agency declares the accident; state when it was informed (reason) before closing.',
  'Visa réservé à la direction.':
    'Sign-off reserved for management.',
  'Voie inconnue sur ce site.':
    'Unknown route on this site.',
  'Voie introuvable.':
    'Route not found.',
  'Votre rôle ne permet pas cette modification.':
    'Your role does not allow this change.',
  'Vous avez enregistré beaucoup de signalements en une heure : réessayez plus tard, ou prévenez l’animateur QHSE.':
    'You have saved many reports within an hour: try again later, or tell the QHSE coordinator.',
  'Zone archivée : choisissez une zone de la carte.':
    'Archived zone: choose a zone of the map.',
  'Zone archivée : elle ne se modifie plus.':
    'Archived zone: it can no longer be changed.',
  'Zone archivée de la carte : son QR code ne se régénère plus.':
    'Zone archived from the map: its QR code can no longer be regenerated.',
  'Zone inconnue sur ce site.':
    'Unknown zone on this site.',
  'Zone inconnue, archivée ou d\'un autre site que celui de l\'unité.':
    'Zone unknown, archived or of a site other than the unit\'s.',
  'Zone inconnue.':
    'Unknown zone.',
  'Zone introuvable.':
    'Zone not found.',
  // Clôture ou annulation d'un plan de prévention (planEndIssue, gapMeasuresError, src/lib/rules/prevention.ts)
  'Intervention en cours avec un plan obligatoire non signé : enregistrez les signatures des deux entreprises avant de clore le plan.':
    'Work in progress with an unsigned mandatory plan: record the signatures of both companies before closing the plan.',
  "Intervention en cours avec un plan obligatoire non signé : enregistrez les signatures des deux entreprises avant d'annuler le plan.":
    'Work in progress with an unsigned mandatory plan: record the signatures of both companies before cancelling the plan.',
  'Mesures immédiates : 4000 caractères au plus.':
    'Immediate measures: 4000 characters at most.',
};

/**
 * Messages composés par le serveur (une valeur dans le texte) : forme française (groupes dans l'ordre de `keys`) → chaîne source anglaise
 * aux mêmes paramètres. `fr` est aussi le modèle français de la chaîne source (MESSAGES_FR), à garder mot pour mot.
 */
export const MESSAGE_PATTERNS: readonly { re: RegExp; keys: readonly string[]; fr: string; en: string }[] = [
  { re: /^(\d+) caractères au maximum\.$/, keys: ['n'], fr: '{n} caractères au maximum.', en: '{n} characters at most.' },
  { re: /^(\d+) décimales au maximum\.$/, keys: ['n'], fr: '{n} décimales au maximum.', en: '{n} decimal places at most.' },
  { re: /^(\d+) décimale au maximum\.$/, keys: ['n'], fr: '{n} décimale au maximum.', en: '{n} decimal place at most.' },
  { re: /^« (.+) » dépasse (\d+) Mo\.$/, keys: ['name', 'n'], fr: '« {name} » dépasse {n} Mo.', en: '“{name}” exceeds {n} MB.' },
  { re: /^« (.+) » est vide\.$/, keys: ['name'], fr: '« {name} » est vide.', en: '“{name}” is empty.' },
  { re: /^« (.+) » n'est pas une photo\.$/, keys: ['name'], fr: '« {name} » n\'est pas une photo.', en: '“{name}” is not a photo.' },
  { re: /^Permis rattachés encore actifs \((.+)\) : clôturez-les ou annulez-les avant de clore le plan\.$/, keys: ['ids'], fr: 'Permis rattachés encore actifs ({ids}) : clôturez-les ou annulez-les avant de clore le plan.', en: 'Linked permits still active ({ids}): close or cancel them before closing the plan.' },
  { re: /^Permis rattachés encore actifs \((.+)\) : clôturez-les ou annulez-les avant d'annuler le plan\.$/, keys: ['ids'], fr: "Permis rattachés encore actifs ({ids}) : clôturez-les ou annulez-les avant d'annuler le plan.", en: 'Linked permits still active ({ids}): close or cancel them before cancelling the plan.' },
  { re: /^Plans ou permis en cours \((.+)\) : clôturez-les ou annulez-les avant d'archiver\.$/, keys: ['ids'], fr: "Plans ou permis en cours ({ids}) : clôturez-les ou annulez-les avant d'archiver.", en: 'Plans or permits in progress ({ids}): close or cancel them before archiving.' },
];

/** Chaîne source d'un message : contexte `#msg` ajouté, sauf contexte propre (`#msgb` pour départager deux français). */
export const messageKey = (en: string) => (/#[a-z]+$/.test(en) ? en : `${en}#msg`);

/** Dictionnaire français des messages (inversion de MESSAGE_EN et des modèles). */
export const MESSAGES_FR: Record<string, string> = {
  ...Object.fromEntries(Object.entries(MESSAGE_EN).map(([fr, en]) => [messageKey(en), fr])),
  ...Object.fromEntries(MESSAGE_PATTERNS.map((p) => [messageKey(p.en), p.fr])),
};

