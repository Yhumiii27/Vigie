// Adresses de « Mes tâches » (route /a-faire gardée, Norma 2.4) : vue, mode et jour du calendrier ; la portée « Cet outil »
// (`?portee=outil`) est la liste des échéances de Vigie. Valeurs par défaut omises.
import type { CalendarMode, TaskView } from '@/lib/suite-tasks';

export const TASKS_PATH = '/a-faire';

export function tasksHref(o: { view?: TaskView; mode?: CalendarMode; date?: string; scope?: 'suite' | 'outil' }): string {
  const q = new URLSearchParams();
  if (o.scope === 'outil') q.set('portee', 'outil');
  if (o.view && o.view !== 'liste') q.set('vue', o.view);
  if (o.mode && o.mode !== 'mois') q.set('mode', o.mode);
  if (o.date) q.set('date', o.date);
  const s = q.toString();
  return s ? `${TASKS_PATH}?${s}` : TASKS_PATH;
}
