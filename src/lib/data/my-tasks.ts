import 'server-only';
import { cache } from 'react';
import { eq } from 'drizzle-orm';
import { getDb, schema as t } from '@/db';
import { LABEL_EN } from '@/i18n/labels';
import { readSuiteTasks, type SuiteTasks } from '@/server/integrations/matrix/tasks';
import { config } from '../config';
import { publishedTaskRows } from '../rules/published-tasks';
import { getSession } from '../session';
import { baseCounts, dedupe, type TaskRow } from '../suite-tasks';
import { today } from '../today';
import { visibleTodo } from '../todo-visibility';
import { loadTodo } from './todo';

// « Mes tâches » et « Mes approbations » (tronc commun des menus, Norma 2.4, COQUE.md § 2 bis ; contrat taches-v1) : les
// échéances de Vigie dont la personne est responsable (mêmes lignes que la projection published_tasks, calculées ici pour
// la personne connectée : rien n'attend le planificateur), réunies avec ses tâches de toute la suite lues dans
// matrix.pub_taches (src/server/integrations/matrix/tasks.ts). Une tâche n'est comptée qu'une fois (`dedupe`) ; les
// échéances de Vigie restent montrées quand Matrix est illisible (bandeau « source indisponible »).

const labelEn = (kind: string) => {
  const en = LABEL_EN[kind];
  return en ? en.replace(/#.*$/, '') : null;
};

/** Identifiant Clavis (`oid`) de la personne connectée, ou null (jamais connectée par Clavis ni Entra). */
const personOid = cache(async (): Promise<string | null> => {
  const { user } = await getSession();
  const [person] = await (await getDb()).select({ oid: t.people.entraObjectId }).from(t.people).where(eq(t.people.id, user.id));
  return person?.oid ?? null;
});

/**
 * Échéances de Vigie de la personne connectée, sous la forme d'une ligne de pub_taches (jamais une échéance de santé) ; lien
 * relatif (« Ouvrir » reste dans Vigie, quelle que soit son adresse).
 */
export const loadOwnTaskRows = cache(async (): Promise<TaskRow[]> => {
  const [{ role, user }, todo, oid] = await Promise.all([getSession(), loadTodo(), personOid()]);
  const items = visibleTodo(todo.filter((i) => i.ownerIds?.includes(user.id)), { role, user, siteId: null });
  const at = new Date().toISOString();
  return publishedTaskRows([{ personId: user.id, items }], { origin: '', oids: new Map([[user.id, oid]]), labelEn })
    .map((r): TaskRow => ({
      outil: 'vigie', tache_id: r.taskId, nature: r.nature, type: r.type, type_libelle: r.typeLabel, type_libelle_en: r.typeLabelEn,
      objet_ref: null, titre: r.title, personne_id: r.personOid ?? r.personId, pour_le_compte_de: null, etat: r.state, resultat: null,
      echeance: r.dueOn, priorite: r.priority, actions: r.actions as TaskRow['actions'], decision_a_distance: false, sensible: r.sensitive,
      projet: null, site: r.siteCode, filiale: null, lien: r.link, version: r.version, cree_le: at, maj_le: at,
    }));
});

/**
 * Toutes les tâches et approbations de la personne : celles de Vigie et celles de toute la suite (VIGIE_SUITE_TASKS),
 * chacune une fois. Jamais d'exception : une source illisible est dans `unavailable`.
 */
export const loadMyTasks = cache(async (): Promise<SuiteTasks> => {
  const [own, oid] = await Promise.all([loadOwnTaskRows(), personOid()]);
  const suite = await readSuiteTasks(await getDb(), { mode: config().suiteTasks, personId: oid, today: today() });
  // Lignes de Vigie publiées dans la réunion : celles calculées ici font foi (plus fraîches que la projection).
  const others = suite.rows.filter((r) => r.outil !== 'vigie');
  return { ...suite, rows: dedupe([...others, ...own]) };
});

/** Pastilles du tronc commun : tâches et approbations ouvertes de la personne dans toute la suite. */
export async function loadBaseCounts(): Promise<{ tasks: number; approvals: number }> {
  return baseCounts((await loadMyTasks()).rows);
}
