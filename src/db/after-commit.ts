// Écritures validées (contrat commun taches-v1 de Norma 2.4) : db.transaction() (src/db/index.ts) prévient les abonnés après
// chaque transaction validée de premier niveau. Seul abonné : la projection des tâches publiées
// (src/lib/data/published-tasks.ts), réécrite juste après l'écriture qui ouvre, ferme ou réaffecte une échéance. Les
// échéances de Vigie sont calculées sur tout le périmètre par les chargements des écrans (loadTodo), qui lisent la base hors
// transaction : la réécriture suit donc la validation au lieu d'y prendre part (PGlite n'a qu'une connexion). Une
// transaction marquée par `withoutCommitNotice` (la réécriture elle-même) ne prévient personne. Module sans 'server-only' ni
// dépendance.

import { AsyncLocalStorage } from 'node:async_hooks';

type Listener = () => void;
const KEY = Symbol.for('vigie.afterCommit');
const store = globalThis as unknown as Record<symbol, Listener | undefined>;
const quiet = new AsyncLocalStorage<true>();
const depth = new AsyncLocalStorage<true>();

/** Abonne `listener` aux transactions validées (un seul abonné ; null le retire). */
export function onCommit(listener: Listener | null): void {
  store[KEY] = listener ?? undefined;
}

/** Exécute `fn` sans prévenir les abonnés des transactions qu'il valide. */
export function withoutCommitNotice<T>(fn: () => Promise<T>): Promise<T> {
  return quiet.run(true, fn);
}

/** Enveloppe d'une transaction : prévient l'abonné après sa validation, sauf transaction imbriquée ou marquée. */
export async function notifyingCommit<T>(run: () => Promise<T>): Promise<T> {
  if (depth.getStore()) return run();
  const result = await depth.run(true, run);
  if (!quiet.getStore()) {
    try { store[KEY]?.(); } catch { /* jamais bloquant pour l'écriture */ }
  }
  return result;
}
