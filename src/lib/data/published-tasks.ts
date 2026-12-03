import 'server-only';
import { and, eq, isNotNull } from 'drizzle-orm';
import { getDb, schema as t } from '@/db';
import { onCommit, withoutCommitNotice } from '@/db/after-commit';
import { LABEL_EN } from '@/i18n/labels';
import { config } from '../config';
import { log } from '../log';
import { inRootContext, serverRuntime } from '../server-runtime';
import { publishedTaskRows, type PublishedTaskRow } from '../rules/published-tasks';
import { computePersonTodo } from './person-todo';

// Projection des tâches publiées (contrat commun taches-v1 de Norma 2.4, § 1 : `taches_publiees`) : réécrite d'après les
// échéances par personne (computePersonTodo, PRD-12 — mêmes règles de routage que « À faire », la cloche et le tableau de
// bord), après chaque transaction d'écriture validée (src/db/after-commit.ts, regroupées sur quelques secondes) et à chaque
// passage du planificateur (tâche « Tâches publiées », src/db/scheduler.ts : au plus toutes les 10 minutes, pour les
// échéances qui arrivent avec la date). Lue seulement par la requête de référence de vigie.pub_taches
// (docs/specs/taches-publiees.md) ; jamais relue pour décider.

/** Origine des liens profonds : VIGIE_PUBLIC_URL, sinon (démonstration) l'adresse locale de Vigie. */
const origin = () => config().publicUrl ?? 'http://localhost:3200';

const labelEn = (kind: string) => {
  const en = LABEL_EN[kind];
  return en ? en.replace(/#.*$/, '') : null;
};

const sameRow = (a: typeof t.publishedTasks.$inferSelect, b: PublishedTaskRow) =>
  a.personOid === b.personOid && a.nature === b.nature && a.type === b.type && a.typeLabel === b.typeLabel && a.typeLabelEn === b.typeLabelEn
  && a.title === b.title && a.state === b.state && a.dueOn === b.dueOn && a.priority === b.priority && a.actions.join() === b.actions.join()
  && a.sensitive === b.sensitive && a.siteCode === b.siteCode && a.link === b.link && a.version === b.version;

/**
 * Réécrit la projection : lignes nouvelles insérées, lignes changées mises à jour (`updated_at`), lignes disparues retirées ;
 * une ligne inchangée garde ses dates. Renvoie le nombre de lignes. La transaction ne prévient pas les abonnés (sinon la
 * réécriture se relancerait elle-même).
 */
export async function rebuildPublishedTasks(now = new Date()): Promise<number> {
  const db = await getDb();
  const digest = await computePersonTodo(now);
  const people = await db.select({ id: t.people.id, oid: t.people.entraObjectId }).from(t.people).where(isNotNull(t.people.entraObjectId));
  const rows = publishedTaskRows(digest.people, { origin: origin(), oids: new Map(people.map((p) => [p.id, p.oid])), labelEn });
  await withoutCommitNotice(() => db.transaction(async (tx) => {
    const current = new Map((await tx.select().from(t.publishedTasks)).map((r) => [`${r.taskId}\u0000${r.personId}`, r]));
    const keep = new Set<string>();
    for (const r of rows) {
      const key = `${r.taskId}\u0000${r.personId}`;
      keep.add(key);
      const prev = current.get(key);
      if (prev && sameRow(prev, r)) continue;
      const { taskId, personId, ...values } = r;
      if (prev) {
        await tx.update(t.publishedTasks).set({ ...values, updatedAt: now })
          .where(and(eq(t.publishedTasks.taskId, taskId), eq(t.publishedTasks.personId, personId)));
      } else {
        await tx.insert(t.publishedTasks).values({ ...r, createdAt: now, updatedAt: now });
      }
    }
    for (const [key, r] of current) {
      if (keep.has(key)) continue;
      await tx.delete(t.publishedTasks).where(and(eq(t.publishedTasks.taskId, r.taskId), eq(t.publishedTasks.personId, r.personId)));
    }
  }));
  return rows.length;
}

/** Délai de regroupement des écritures avant la réécriture. */
const DEBOUNCE_MS = 3_000;
let timer: ReturnType<typeof setTimeout> | null = null;
let running = false;
let again = false;

function schedule() {
  if (timer) return;
  // Contexte racine du serveur : jamais la session ni les cookies de la requête qui a écrit.
  timer = inRootContext(() => setTimeout(() => {
    timer = null;
    if (running) { again = true; return; }
    running = true;
    rebuildPublishedTasks()
      .catch((error) => log.error('published-tasks.rebuild', 'Réécriture des tâches publiées en erreur', { error }))
      .finally(() => {
        running = false;
        if (again) { again = false; schedule(); }
      });
  }, DEBOUNCE_MS));
  timer.unref?.();
}

/**
 * Abonne la projection aux écritures validées (serveur Next.js seulement : jamais dans les scripts ni les tests, qui
 * appellent rebuildPublishedTasks eux-mêmes). Appelé par la tâche planifiée à son premier passage.
 */
export function followCommits(): void {
  if (serverRuntime()) onCommit(schedule);
}
