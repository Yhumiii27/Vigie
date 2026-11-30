// Aide en ligne (UX-16) : aide contextuelle de chaque écran et glossaire des indicateurs — contenu statique (chaînes sources anglaises traduites au rendu, VG-N01 : dictionnaire src/i18n/screens/help.ts),
// versionné dans le dépôt, sans service ni dépendance externe. Module pur (aucun import serveur) : lu par la fenêtre
// d'aide de la barre latérale (src/components/HelpDialog.tsx). Toute nouvelle page d'un écran reprend l'aide de l'écran
// (helpScreenOf : chemin le plus long de SCREENS) ; un nouvel écran ajoute son entrée ici (src/lib/help.test.ts vérifie que chaque écran de la navigation
// en a une).

import { SCREENS, type ScreenKey } from './domain';

export type HelpTopic = {
  /** Ce que l'écran permet, en une phrase. */
  intro: string;
  /** Repères d'utilisation (une idée par puce). */
  tips: readonly string[];
};

export const SCREEN_HELP: Partial<Record<ScreenKey, HelpTopic>> = {
  dashboard: {
    intro: 'Overview of the selected site: safety indicators, deadlines to handle and recent activity.',
    tips: [
      'Each card opens the matching filtered list (events, actions, inspections…).',
      'The LTIFR and the severity rate are computed over the last 12 full months; a month without worked hours is flagged.',
      'The site selector, at the top of the sidebar, changes the scope of every screen.',
      'Under “All sites”, the sites map places each site (coordinates published by Matrix) with its indicators; the table below it shows the same figures.',
      'The “Search” field, under the site selector, searches every module open to you.',
      'QHSE coordination and management: “Customise” chooses the cards (catalogue of Vigie’s indicators), their order, their period and their scope; “Back to the default layout” restores the role’s one.',
    ],
  },
  todo: {
    intro: 'Deadlines that concern you: overdue items first, then what falls due in the next 15 days.',
    tips: [
      'Opening a deadline marks it as read and selects its site.',
      'Computed deadlines disappear by themselves once the situation is settled (action verified, inspection done…).',
    ],
  },
  events: {
    intro: 'Reporting and follow-up of events: accidents, near misses, dangerous situations, nonconformities, complaints, environmental events.',
    tips: [
      'An event goes through the steps Reported → Qualified → Analysed → Actions → Closed; “Dismiss” requires a reason.',
      'Everyone reports an event; its follow-up (changes, steps, closure) is done by the QHSE coordination.',
      'The filters (step, owner, period, severity, age) are kept in the page address: a shared link shows the same list.',
      '“Report an event” from an inspection, a risk, a document, a prevention plan or the environment opens the form prefilled.',
      'The health data of a work accident are visible only to the QHSE coordination and to management.',
      '“Serious and imminent danger register”: register of serious and imminent dangers, open to the QHSE coordination, to management and to the members of the works council (notice signed by the representative, employer’s measures).',
    ],
  },
  actions: {
    intro: 'Single action plan: every corrective, preventive and improvement action, whatever its origin.',
    tips: [
      'The QHSE coordination creates, edits and moves actions forward; the owner comments and attaches evidence.',
      'New actions are numbered AC-YYNNNN (year, then number within the year); the former numbers A-n are kept.',
      'A “Done” action is then verified (effectiveness); “Reopen” and “Abandon” require a reason.',
      'The List, Kanban and Statistics views are reached through the tabs; the filters stay in the address.',
    ],
  },
  prevention: {
    intro: 'Prevention plans of external companies (R. 4512-6 and following), hot work and test permits, co-activity map.',
    tips: [
      'Filter plans and permits by phase, external company or Keystone project.',
      'The company name, in the sheet of a plan or a permit, opens the company sheet.',
      'A written plan is mandatory from 400 h of work over 12 months or for dangerous work (from the first minute on a Seveso site).',
      '“Gatehouse”: upcoming arrivals and departures (1 to 30 days) of the temporary and external workers declared in Cursus and validated by HR, with the plan or permit of the same company; printable list.',
      'Workers of a plan: safety induction and qualifications read in Cursus; an induction not up to date is flagged, the QHSE department’s veto blocks the signature of the plan and the issue of its permits.',
      '“Safety talks”: safety talks and toolbox talks, attendance sheet sent to the participants (bell and e-mail), signed from “My space”; indicators by site and by month.',
      'Lockouts of a permit: energy, isolation points, installer and checker (two different people); the permit is issued only with its lockouts checked and closed only once they are removed.',
      '“Simultaneous operations”: for a day, valid permits (with their lockouts) and map activities by zone, and the hours when several operations overlap.',
    ],
  },
  risks: {
    intro: 'Single occupational risk assessment document (DUERP), by work unit.',
    tips: [
      'Rating severity (1–4) × likelihood (1–4); from 8, a reduction action is mandatory.',
      'A cell of the matrix filters the risk table on that rating; a second click removes the filter.',
      'The “Hazard” field suggests the usual INRS families; another wording remains possible.',
      'Under “All sites”, the site is shown under the name of each unit.',
      'The “Process safety studies” view (except Employee) follows the HazID, HazOp / FMEA, site inspections, PSSR and ASPD audits of CAPEX and projects; their recommendations are QSE actions (source “HAZOP”), including the milestone’s blocking reservations.',
    ],
  },
  skills: {
    intro: 'Matrix of employees × tracked titles (qualifications, CACES, training), with refresher deadlines, read-only: the data are kept by Cursus (HR).',
    tips: [
      'Filter by department, by tracked title or on the employees “To handle”; the employee column stays visible while scrolling.',
      'A cell shows the state of the title according to Cursus (obtained, due date, suspension) and lets you make it required or not for the employee.',
      'Training, qualifications, sessions and certificates are entered in Cursus; a new title is requested from the HR department.',
      '“Tracked titles” (QHSE department and management): track a title of Cursus’s catalogue, stop tracking it, set the order of the columns.',
      'On a phone, “My space” (menu) gathers your actions, your qualifications and your reports.',
      'People come from Cursus (temporary and external workers included): name, position, site and departure are entered there; Vigie keeps the department and the tracking in the matrix. “Staff (Cursus)” (QHSE): former records to link, records missing from Cursus, “Refresh from Cursus”.',
    ],
  },
  watch: {
    intro: 'Regulatory watch (requirements and compliance), periodic inspections of equipment and safety register.',
    tips: [
      'Search a requirement, filter by evaluation, area or owner, and sort by due date.',
      'An inspection is filtered by person in charge and sorted by next due date (next inspection = last + periodicity).',
      'A “Gap” evaluation calls for an action in the single action plan.',
    ],
  },
  audits: {
    intro: 'Annual audit programme, findings, certifications, QHSE objectives, context, changes and management review.',
    tips: [
      'The list of findings is filtered by nature; audits done without findings appear there too.',
      'A link to a standard (certification deadline) opens its sheet directly.',
      'The review file can also be read on a phone: the tables scroll horizontally.',
      '“ISO self-assessment”: ISO 45001, ISO 14001 or ISO 9001 grid by site or for the company; conformity level, finding and evidence per requirement, QSE actions “ISO internal audit”, summary by clause compared with the previous campaign, taken into the review file.',
      'A closed campaign is frozen: only actions and comments can be added to it afterwards.',
    ],
  },
  contributions: {
    intro: 'Your expected contributions to the management review: attendance, items to prepare and decisions entrusted to you.',
    tips: ['The review’s deadlines lead you here when the Audits screen is not open to you for editing.'],
  },
  docs: {
    intro: 'QHSE controlled documents read in Codex (the group’s document management): revision in force, revisions in progress, approval workflow and next review.',
    tips: [
      'Drafting, new revision, approval workflow, review without change and withdrawal are done in Codex (“Open in Codex”).',
      'The actions and events linked to the document and “Report an event” are in its sheet.',
    ],
  },
  env: {
    intro: 'Environment: waste register, waste streams, consignment notes (BSD), consumption and environmental events.',
    tips: [
      '“Report” opens a new event of type Environment (spill, leak, discharge…).',
      'Each removal carries its waste stream, its quantity and its consignment note; what is missing is flagged in the deadlines.',
    ],
  },
  engineering: {
    intro: 'Engineering changes: change requests (ECR) from Codex, Keystone or Vigie, and change orders (ECO) investigated, approved and released by Vigie.',
    tips: [
      'A request is decided (accepted or refused) by the QHSE department; the decision on a Codex document is sent to it automatically (“Connectors” tab of “Manage sites”).',
      'An order goes from “Draft” to “Impact analysis” then “In approval” (interchangeability assessed); it is released automatically when the three keys are approved and each effectivity target has its disposition.',
      '“Propose the effectivity” takes the Keystone projects and machines that use the order’s parts; updates and retrofits have a due date after the release.',
      'A designated approver decides their own key; Keystone sends the decisions of engineering and of the project managers.',
    ],
  },
  search: {
    intro: 'Search in every module open to you, by reference (EV-…, AC-…, PP-…, ECO-…, ES-…, MC-…) or by title.',
    tips: [
      'Each module is searched on the selected site and with your rights, like its own screen: nothing else appears.',
      'At least 2 characters; 20 results per module, “See in the screen” for more when the screen has its own search.',
    ],
  },
  mobile: {
    intro: 'Preview of the field journey (demonstration): report in a few steps and follow-up of “My reports”.',
    tips: ['On a phone, the same journey is reached through “New report”.'],
  },
};

/** Glossaire des indicateurs et sigles employés dans Vigie. */
export const GLOSSARY: readonly { term: string; definition: string }[] = [
  { term: 'TF1', definition: 'Frequency rate: number of work accidents with lost time × 1,000,000 / hours worked, over the last 12 full months (commuting accidents excluded).' },
  { term: 'TG', definition: 'Severity rate: number of days lost × 1,000 / hours worked, over the same period.' },
  { term: 'AT', definition: 'Work accident: declaration to the CPAM within 48 h (Sundays and public holidays not included); by the temporary work agency for a temporary worker.' },
  { term: 'ECR / ECO', definition: 'Engineering Change Request and Engineering Change Order: numbered ECR-YYYY-NNN and ECO-YYYY-NNN by Vigie.' },
  { term: 'MP', definition: 'Occupational disease: file restricted to the QHSE coordination and to management (health data).' },
  { term: 'PSSR', definition: 'Pre-Startup Safety Review of an installation, with the RSPDI; milestone of the DIG-PRODI method before commissioning.' },
  { term: 'HazOp', definition: 'Hazard and operability study of a process (milestone HS 3); its recommendations are followed as QSE actions.' },
  { term: 'DUERP', definition: 'Single occupational risk assessment document (R. 4121-1), updated at least every year.' },
  { term: 'G × P', definition: 'Rating of a risk: severity (1 to 4) multiplied by likelihood (1 to 4); gross before measures, residual after.' },
  { term: 'PP', definition: 'Prevention plan: document drawn up with an external company after the prior joint inspection (R. 4512-6).' },
  { term: 'Bird pyramid', definition: 'Breakdown of events by severity (serious accidents, with lost time, without lost time, near misses, dangerous situations).' },
  { term: 'BSD', definition: 'Hazardous waste consignment note, issued for each removal (Trackdéchets).' },
  { term: 'NC', definition: 'Nonconformity: product, service or process that does not meet a requirement; followed as an event.' },
  { term: 'Major / minor nonconformity', definition: 'Audit findings calling for a response (action plan) within the set time; an observation or an improvement opportunity calls for an optional action.' },
  { term: 'Management review', definition: 'Periodic review of the management system (ISO 9001, 14001, 45001 § 9.3); file frozen at management’s sign-off.' },
  { term: 'SST', definition: 'Workplace first-aider: holders with a valid certificate offered as caregivers in the minor accidents register.' },
];

/**
 * Écran dont relève une page (aide contextuelle) : chemin d'écran (SCREENS) le plus long qui la contient — sous-pages
 * comprises (/prevention/carte, /audits/contributions…) ; la revue de direction relève de l'écran Audits.
 */
export function helpScreenOf(pathname: string): ScreenKey | null {
  const p = pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname;
  if (p === '/revue-de-direction' || p.startsWith('/revue-de-direction/')) return 'audits';
  const keys = (Object.keys(SCREENS) as ScreenKey[])
    .filter((k) => (SCREENS[k].path === '/' ? p === '/' : p === SCREENS[k].path || p.startsWith(`${SCREENS[k].path}/`)))
    .sort((a, b) => SCREENS[b].path.length - SCREENS[a].path.length);
  return keys[0] ?? null;
}
