// HAB-05 (réponse du service QHSE du 09/11/2026 : « proposer de les réaffecter en masse ») : responsabilités ouvertes d'une
// personne sortie de l'effectif (sortie lue dans Cursus), signalées puis réaffectées en une fois à une personne présente.
import type { Msg } from '@/i18n/msg';

/** Types de responsabilités ouvertes couverts (colonne de la personne désignée). */
export const RESPONSIBILITY_KINDS = ['actions', 'events', 'plans', 'audits', 'controls', 'requirements'] as const;
export type ResponsibilityKind = (typeof RESPONSIBILITY_KINDS)[number];
export type ResponsibilityCounts = Record<ResponsibilityKind, number>;

/** Libellés (singulier, pluriel) et rôle tenu. */
export const RESPONSIBILITY_LABELS: Record<ResponsibilityKind, [string, string]> = {
  actions: ['action QSE ouverte (responsable)', 'actions QSE ouvertes (responsable)'],
  events: ['événement non clôturé (pilote)', 'événements non clôturés (pilote)'],
  plans: ['plan de prévention en cours (responsable)', 'plans de prévention en cours (responsable)'],
  audits: ["élément du programme d'audit non réalisé (responsable)", "éléments du programme d'audit non réalisés (responsable)"],
  controls: ['contrôle périodique (responsable)', 'contrôles périodiques (responsable)'],
  requirements: ['exigence de veille (pilote)', 'exigences de veille (pilote)'],
};

export const responsibilityTotal = (c: ResponsibilityCounts) => RESPONSIBILITY_KINDS.reduce((n, k) => n + c[k], 0);

/** « 2 actions QSE ouvertes (responsable), 1 contrôle périodique (responsable) » ; vide sans responsabilité. */
export function responsibilitySummary(c: ResponsibilityCounts): string {
  return RESPONSIBILITY_KINDS.filter((k) => c[k] > 0).map((k) => `${c[k]} ${RESPONSIBILITY_LABELS[k][c[k] > 1 ? 1 : 0]}`).join(', ');
}

/** Chaînes sources anglaises des libellés (singulier, pluriel), avec le nombre (VG-N01 ; français : RESPONSIBILITY_LABELS). */
const RESPONSIBILITY_EN: Record<ResponsibilityKind, [string, string]> = {
  actions: ['{n} open QSE action (owner)', '{n} open QSE actions (owner)'],
  events: ['{n} event not closed (lead)', '{n} events not closed (lead)'],
  plans: ['{n} prevention plan in progress (person in charge)', '{n} prevention plans in progress (person in charge)'],
  audits: ['{n} audit programme item not done (person in charge)', '{n} audit programme items not done (person in charge)'],
  controls: ['{n} periodic inspection (person in charge)', '{n} periodic inspections (person in charge)'],
  requirements: ['{n} watch requirement (lead)', '{n} watch requirements (lead)'],
};

/** Liste en un libellé composé : « {a}, {b} » imbriqués, dans l'ordre. */
export const joinedMsg = (items: readonly Msg[]): Msg =>
  items.length ? items.slice(1).reduce((a: Msg, b) => ({ en: '{a}, {b}', values: { a, b } }), items[0]) : { en: '{text}#typed', values: { text: '' } };

/** responsibilitySummary en libellé composé, rendu par msgT à l'affichage (son français est responsibilitySummary). */
export function responsibilitySummaryMsg(c: ResponsibilityCounts): Msg {
  return joinedMsg(RESPONSIBILITY_KINDS.filter((k) => c[k] > 0).map((k) => ({ en: RESPONSIBILITY_EN[k][c[k] > 1 ? 1 : 0], values: { n: c[k] } })));
}

/** Refus de la personne choisie pour reprendre les responsabilités, ou null : personne connue, présente, autre que la sortante. */
export function reassignTargetError(fromId: string, target: { id: string; left: boolean } | undefined): string | null {
  if (!target) return 'Personne inconnue.';
  if (target.id === fromId) return 'Choisissez une autre personne que la personne sortie.';
  return target.left ? "Personne sortie de l'effectif : choisissez une personne présente." : null;
}
