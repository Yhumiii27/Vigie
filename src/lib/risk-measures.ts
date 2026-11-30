// Mesures de maîtrise d'un risque du DUERP liées à un élément de Vigie (DUE-19) — règles pures, sans import serveur :
// validité calculée à l'affichage (fiche du risque, échéances), jamais stockée.

import { fmtDate } from './dates';
import { CONTROL_RESULTS, isBlockingControlResult, type ControlResult, type MeasureLinkKind, type Tone } from './domain';
import { labelMsg } from '@/i18n/labels';
import { composed, type Msg } from '@/i18n/msg';

/** Faits nécessaires au calcul, selon l'élément lié. */
export type MeasureFacts =
  | { kind: 'control'; archived: boolean; nextOn: string; lastResult: string | null }
  /** inForce null : Codex indisponible (lot 4 de M-02) — jamais signalée à tort. */
  | { kind: 'document'; inForce: boolean | null; nextReviewOn: string | null }
  | { kind: 'title'; archived: boolean; required: number; lapsed: number };

/**
 * État d'une mesure liée : `valid` = false la signale (fiche du risque, échéance au responsable QHSE du site) —
 * - contrôle : équipement réformé, contrôle dépassé, ou dernier résultat défavorable / mise à l'arrêt / hors tolérance ;
 * - document (lu dans Codex) : plus aucune révision en vigueur (retiré, jamais approuvé) ; Codex indisponible : état
 *   « donnée indisponible », sans invalider ; une revue périodique dépassée est signalée sans
 *   invalider la mesure (le document reste applicable, son échéance est portée par l'écran Documents) ;
 * - habilitation : titre retiré du suivi, ou titre requis expiré, jamais suivi ou sans prérequis valide chez un salarié du
 *   site de l'unité (aucun salarié ne le détient comme exigence : signalé sans invalider).
 */
export function measureState(f: MeasureFacts, now: string): { valid: boolean; label: string; text: Msg; tone: Tone } {
  if (f.kind === 'control') {
    if (f.archived) return { valid: false, ...composed('Equipment scrapped'), tone: 'danger' };
    if (isBlockingControlResult(f.lastResult)) {
      return { valid: false, ...composed('Last inspection: {result}', { result: { ...labelMsg(CONTROL_RESULTS[f.lastResult as ControlResult].label), lower: true } }), tone: 'danger' };
    }
    if (f.nextOn < now) return { valid: false, ...composed('Inspection overdue since {date}', { date: fmtDate(f.nextOn) }), tone: 'danger' };
    return { valid: true, ...composed('Up to date · next inspection on {date}', { date: fmtDate(f.nextOn) }), tone: 'ok' };
  }
  if (f.kind === 'document') {
    if (f.inForce === null) return { valid: true, ...composed('Codex data unavailable'), tone: 'warn' };
    if (!f.inForce) return { valid: false, ...composed('No version in force any more'), tone: 'danger' };
    if (f.nextReviewOn && f.nextReviewOn < now) return { valid: true, ...composed('In force · periodic review overdue since {date}', { date: fmtDate(f.nextReviewOn) }), tone: 'warn' };
    return { valid: true, ...composed('Version in force'), tone: 'ok' };
  }
  if (f.archived) return { valid: false, ...composed('Title no longer tracked'), tone: 'danger' };
  if (f.lapsed > 0) return { valid: false, ...composed(f.lapsed > 1 ? '{n} employees of the site without a valid title' : '{n} employee of the site without a valid title', { n: f.lapsed }), tone: 'danger' };
  if (!f.required) return { valid: true, ...composed('Required of no employee of the site'), tone: 'warn' };
  return { valid: true, ...composed(f.required > 1 ? '{n} employees of the site up to date' : '{n} employee of the site up to date', { n: f.required }), tone: 'ok' };
}

/** Liaison en cours d'un risque à un élément (cible selon le type), pour la fiche du risque. */
export type MeasureView = {
  id: number;
  kind: MeasureLinkKind;
  targetId: string;
  label: string;
  /** Lien vers l'élément (null : écran fermé au rôle). */
  href: string | null;
  valid: boolean;
  state: string;
  /** État composé, rendu par msgT à l'affichage (`state` en est le français). */
  stateText: Msg;
  tone: Tone;
};
