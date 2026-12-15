import 'server-only';
import { asc, ne, or, sql } from 'drizzle-orm';
import { addDays, dedupe, rowProblems, type TaskRow } from '@/lib/suite-tasks';
import type { DbOrTx } from '@/db';
import { pubTaches, pubTachesSources } from '@/db/foreign';
import type { SuiteTasksMode } from '@/lib/env';
import { readSource } from '../source';

// Tâches et approbations de toute la suite (tronc commun des menus, Norma 2.4 ; contrat norma/contrats/taches-v1.md § 4) :
// lignes de matrix.pub_taches de la personne connectée (`personne_id` = identifiant Clavis, `oid` ; `pour_le_compte_de` pour
// ses suppléances), et matrix.pub_taches_sources pour le bandeau « <outil> : source indisponible ». VIGIE_SUITE_TASKS :
// `views` (lien de lecture vigie_app accordé par Matrix), `simulation` (lignes fictives des autres outils, démonstration),
// `off`. Jamais d'exception : une vue absente ou illisible donne le bandeau « Matrix : source indisponible » (Norma § 5).
// Lecture seule (décision M-17 de Matrix) ; une décision se prend dans l'outil propriétaire (lien profond, phase 1).

export type SuiteTasks = {
  rows: TaskRow[];
  /** Outils dont la publication n'a pas pu être lue (bandeau). */
  unavailable: string[];
  /** Lignes de la simulation (démonstration). */
  simulated: boolean;
};

const iso = (v: unknown) => (v instanceof Date ? v.toISOString() : typeof v === 'string' ? v : null);
const day = (v: unknown) => (v instanceof Date ? v.toISOString().slice(0, 10) : typeof v === 'string' ? v.slice(0, 10) : null);

/** Ligne de matrix.pub_taches telle que la lisent les composants de la charte ; null si elle sort du contrat (ignorée). */
export function taskRowOf(r: Record<string, unknown>): TaskRow | null {
  const row = {
    ...r,
    echeance: day(r.echeance),
    cree_le: iso(r.cree_le) ?? undefined,
    maj_le: iso(r.maj_le) ?? '',
    personne_id: r.personne_id == null ? '' : String(r.personne_id),
    pour_le_compte_de: r.pour_le_compte_de == null ? null : String(r.pour_le_compte_de),
    actions: Array.isArray(r.actions) ? r.actions : [],
    version: r.version == null ? '' : String(r.version),
  } as unknown as TaskRow;
  return rowProblems(row).length ? null : row;
}

/**
 * Lignes fictives des autres outils (simulation de démonstration), datées d'après le jour métier `today` : jamais une
 * personne, une entreprise ni un projet réels (codes de projet du jeu de démonstration de Keystone). Les échéances de Vigie
 * n'y sont pas : Vigie lit les siennes elle-même.
 */
export function simulatedSuiteTasks(personId: string, today: string, now = new Date()): TaskRow[] {
  const at = now.toISOString();
  const base = {
    personne_id: personId, pour_le_compte_de: null, resultat: null, sensible: false, decision_a_distance: false, site: null, filiale: null,
    cree_le: at, maj_le: at,
  } as const;
  return [
    { ...base, outil: 'keystone', tache_id: 'activity:HLT-026-HSE-04', nature: 'tache', type: 'activity', type_libelle: 'Activité du planning', type_libelle_en: 'Planning activity', objet_ref: 'HLT-026', titre: 'Plan de prévention du chantier, mise à jour avant montage', etat: 'en_cours', echeance: addDays(today, 3), priorite: 'haute', actions: ['ouvrir', 'commenter'], projet: 'HLT-026', lien: 'https://keystone.example/projects/HLT-026/schedule', version: '4' },
    { ...base, outil: 'keystone', tache_id: 'punch:NDC-031-17', nature: 'tache', type: 'punch', type_libelle: 'Réserve de la liste de levée', type_libelle_en: 'Punch item', objet_ref: 'NDC-031', titre: 'Garde-corps de la passerelle à reprendre', etat: 'a_faire', echeance: addDays(today, -2), priorite: 'normale', actions: ['ouvrir'], projet: 'NDC-031', lien: 'https://keystone.example/projects/NDC-031/punch', version: '2' },
    { ...base, outil: 'codex', tache_id: 'step:PRO-QUA-0007-C-2', nature: 'approbation', type: 'circuit_step', type_libelle: 'Étape de circuit', type_libelle_en: 'Approval step', objet_ref: 'PRO-QUA-0007', titre: 'Procédure de consignation, révision C — vérification', etat: 'a_faire', echeance: addDays(today, 1), priorite: 'normale', actions: ['ouvrir', 'approuver', 'refuser'], projet: null, lien: 'https://codex.example/documents/PRO-QUA-0007', version: '7' },
    { ...base, outil: 'arche', tache_id: 'step:G3-CPX-APM-2026-02-4', nature: 'approbation', type: 'step', type_libelle: 'Étape de circuit', type_libelle_en: 'Approval step', objet_ref: 'CPX-APM-2026-02', titre: 'G3 — quitus de la revue de sécurité avant démarrage', etat: 'a_faire', echeance: addDays(today, 6), priorite: 'haute', actions: ['ouvrir', 'approuver', 'refuser'], projet: null, lien: 'https://arche.example/capex/CPX-APM-2026-02/gates', version: '3' },
    { ...base, outil: 'cursus', tache_id: 'absence:A-2026-0412', nature: 'approbation', type: 'absence', type_libelle: 'Demande d’absence', type_libelle_en: 'Leave request', objet_ref: null, titre: 'Demande d’absence', sensible: true, etat: 'a_faire', echeance: addDays(today, 4), priorite: 'normale', actions: ['ouvrir', 'approuver', 'refuser'], projet: null, lien: 'https://cursus.example/absences', version: '1' },
    { ...base, outil: 'codex', tache_id: 'review:FOR-HSE-0012', nature: 'tache', type: 'review', type_libelle: 'Revue de document', type_libelle_en: 'Document review', objet_ref: 'FOR-HSE-0012', titre: 'Revue périodique du formulaire d’accueil sécurité', etat: 'en_attente', echeance: addDays(today, 12), priorite: 'normale', actions: ['ouvrir'], projet: null, lien: 'https://codex.example/documents/FOR-HSE-0012', version: '3' },
    { ...base, outil: 'keystone', tache_id: 'activity:EWA-051-HSE-02', nature: 'tache', type: 'activity', type_libelle: 'Activité du planning', type_libelle_en: 'Planning activity', objet_ref: 'EWA-051', titre: 'Analyse de risques de la mise en service', etat: 'faite', echeance: addDays(today, -6), priorite: 'normale', actions: ['ouvrir'], projet: 'EWA-051', lien: 'https://keystone.example/projects/EWA-051/schedule', version: '5' },
  ];
}

/**
 * Tâches et approbations de la personne dans toute la suite (dédoublonnées). `personId` : identifiant Clavis (`oid`) de la
 * personne, ou null (jamais connectée par Clavis ni Entra : rien à lire). Les lignes de Vigie publiées dans la réunion sont
 * rendues aussi : l'appelant les fusionne avec les siennes (`dedupe`).
 */
export async function readSuiteTasks(db: DbOrTx, opts: { mode: SuiteTasksMode; personId: string | null; today: string }): Promise<SuiteTasks> {
  if (opts.mode === 'off') return { rows: [], unavailable: [], simulated: false };
  if (opts.mode === 'simulation') {
    return { rows: dedupe(simulatedSuiteTasks(opts.personId ?? '00000000-0000-4000-8000-000000000001', opts.today)), unavailable: [], simulated: true };
  }
  if (!opts.personId) return { rows: [], unavailable: [], simulated: false };
  const personId = opts.personId;
  const read = await readSource(db, 'tasks', () => db.select().from(pubTaches)
    .where(or(sql`${pubTaches.personneId}::text = ${personId}`, sql`${pubTaches.pourLeCompteDe}::text = ${personId}`)));
  if (!read.ok) return { rows: [], unavailable: ['matrix'], simulated: false };
  const rows = dedupe(read.rows.map((r) => taskRowOf({
    outil: r.outil, tache_id: r.tacheId, nature: r.nature, type: r.type, type_libelle: r.typeLibelle, type_libelle_en: r.typeLibelleEn,
    objet_ref: r.objetRef, titre: r.titre, personne_id: r.personneId, pour_le_compte_de: r.pourLeCompteDe, etat: r.etat, resultat: r.resultat,
    echeance: r.echeance, priorite: r.priorite, actions: r.actions, decision_a_distance: r.decisionADistance, sensible: r.sensible,
    projet: r.projet, site: r.site, filiale: r.filiale, lien: r.lien, version: r.version, cree_le: r.creeLe, maj_le: r.majLe,
  })).filter((x): x is TaskRow => !!x));
  const sources = await readSource(db, 'taskSources', () => db.select({ outil: pubTachesSources.outil }).from(pubTachesSources)
    .where(ne(pubTachesSources.etat, 'ok')).orderBy(asc(pubTachesSources.outil)));
  return { rows, unavailable: sources.ok ? sources.rows.map((s) => s.outil) : [], simulated: false };
}

/** Contrôle de la lecture (onglet « Connecteurs », sync_runs) : nombre de lignes de la réunion, sans les lire. */
export function readSuiteTaskCount(db: DbOrTx) {
  return readSource(db, 'tasks', () => db.select({ n: sql<number>`count(*)::int` }).from(pubTaches).then((r) => r));
}

/** Contrôle de la lecture de matrix.pub_taches_sources : une ligne par outil du registre. */
export function readSuiteTaskSources(db: DbOrTx) {
  return readSource(db, 'taskSources', () => db.select({ outil: pubTachesSources.outil, etat: pubTachesSources.etat }).from(pubTachesSources));
}
