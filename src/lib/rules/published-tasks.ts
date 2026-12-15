// Tâches publiées (contrat commun taches-v1 de Norma 2.4, `norma/contrats/taches-v1.md`, décision du propriétaire du
// 27/11/2026, TA-1 à TA-16) : règle pure qui transforme les échéances par personne (todoByPerson, PRD-12 — les échéances
// que chaque personne voit déjà dans « À faire », la cloche et le tableau de bord) en lignes de la projection
// `published_tasks`, lue par la requête de référence de `vigie.pub_taches` (docs/specs/taches-publiees.md). Aucune règle
// métier nouvelle : le routage est celui des load<Domaine>Signals (ownerIds), filtré par le rôle de chaque personne
// (visibleTodo). Module sans base ni session (src/lib/data/published-tasks.ts fait les lectures et l'écriture).

import { createHash } from 'node:crypto';
import { todoKey } from '../domain';
import type { TASK_NATURE_CODES, TASK_PRIORITY_CODES } from '../state-keys';
import type { PersonTodo } from './person-todo';

/**
 * Échéances qui attendent une décision dans Vigie (approbations) : clé d'approbation d'un ordre de modification et décision
 * sur une demande de modification (D12, loadEngineeringSignals). Les autres échéances sont des tâches.
 */
const APPROVAL_KEY_PREFIXES = ['eco-approbation|', 'ecr-decision|'] as const;

/**
 * Types dont l'intitulé peut citer le titre d'un document de Codex (confidentiel compris) : publiés `sensible` — hors de
 * Vigie, seul le libellé du type s'affiche (contrat § 3).
 */
const SENSITIVE_KINDS = new Set(['Revue documentaire', 'Validation documentaire']);

/** Ligne de la projection (colonnes de `published_tasks`, codes du contrat stockés tels quels). */
export type PublishedTaskRow = {
  taskId: string; personId: string; personOid: string | null; nature: (typeof TASK_NATURE_CODES)[number]; type: string;
  typeLabel: string; typeLabelEn: string | null; title: string; state: 'a_faire'; dueOn: string | null;
  priority: (typeof TASK_PRIORITY_CODES)[number]; actions: string[]; sensitive: boolean; siteCode: string | null; link: string;
  version: string;
};

const hash = (s: string, n: number) => createHash('sha256').update(s).digest('hex').slice(0, n);

/** Code stable du type : libellé de l'échéance sans accents ni ponctuation (« Déclaration … » → `declaration_…`). */
export function taskTypeCode(kind: string): string {
  const slug = kind.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_+|_+$/g, '');
  return /^[a-z]/.test(slug) ? slug.slice(0, 60).replace(/_+$/, '') : `type_${hash(kind, 8)}`;
}

/**
 * Identifiant stable de l'échéance : sa clé explicite quand elle en a une (`revue-decision|12`, `eco-approbation|ECO-2026-004|pm`),
 * sinon une empreinte de la clé par défaut (type, lien, intitulé) — jamais la gravité ni la date, qui font la version.
 */
export function taskIdOf(item: { key?: string; kind: string; href?: string; title: string }, base: string): string {
  if (item.key && item.key.length <= 160 && !/\s/.test(item.key)) return item.key;
  return `${taskTypeCode(item.kind)}:${hash(base, 20)}`;
}

/** Identifiant Clavis (`oid`, forme UUID) d'une personne connectée au moins une fois par Clavis ou Entra, sinon null. */
export const clavisOid = (oid: string | null | undefined) => (oid && /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(oid) ? oid.toLowerCase() : null);

/**
 * Lignes de la projection : une par échéance et par personne responsable (ownerIds), telle que son rôle la voit ;
 * jamais une échéance qui révèle une donnée de santé (`health`, retirée même pour les rôles habilités : rien de médical ne
 * sort de Vigie, Norma § 5) ; lien profond absolu (`origin` + lien de l'échéance, sinon la page À faire) ; échéance réelle
 * (`dueOn`) ; priorité haute pour un retard ou une échéance en danger ; `sensible` pour les types de SENSITIVE_KINDS.
 * Le libellé anglais du type est donné par `labelEn` (LABEL_EN de src/i18n/labels.ts), nul s'il n'y en a pas.
 */
export function publishedTaskRows(
  people: readonly Pick<PersonTodo, 'personId' | 'items'>[],
  opts: { origin: string; oids: ReadonlyMap<string, string | null>; labelEn: (kind: string) => string | null },
): PublishedTaskRow[] {
  const origin = opts.origin.replace(/\/+$/, '');
  const seen = new Set<string>();
  return people.flatMap((p) => p.items.flatMap((item): PublishedTaskRow[] => {
    if (item.health) return [];
    const base = item.key ?? [item.kind, item.href ?? '', item.title].join('|');
    const taskId = taskIdOf(item, base);
    if (seen.has(`${taskId}\u0000${p.personId}`)) return [];
    seen.add(`${taskId}\u0000${p.personId}`);
    const approval = APPROVAL_KEY_PREFIXES.some((x) => item.key?.startsWith(x));
    return [{
      taskId, personId: p.personId, personOid: clavisOid(opts.oids.get(p.personId)),
      nature: approval ? 'approbation' : 'tache', type: taskTypeCode(item.kind), typeLabel: item.kind, typeLabelEn: opts.labelEn(item.kind),
      title: item.title, state: 'a_faire', dueOn: item.dueOn ?? null,
      priority: item.overdue || item.tone === 'danger' ? 'haute' : 'normale', actions: ['ouvrir'], sensitive: SENSITIVE_KINDS.has(item.kind),
      siteCode: item.siteId, link: `${origin}${item.href?.startsWith('/') ? item.href : '/a-faire'}`,
      version: hash(todoKey({ ...item, key: base }), 12),
    }];
  }));
}
