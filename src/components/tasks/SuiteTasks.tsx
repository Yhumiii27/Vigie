'use client';
// « Mes tâches » et « Mes approbations » de Norma (charte/ds/MyTasks.tsx, MyApprovals.tsx ; COQUE.md § 2 bis.4 et .5) avec
// l'état dans l'URL : vue (`?vue=liste|kanban|calendrier`), portée (`?portee=suite`), mode et jour du calendrier. Lignes
// fournies par la page (src/lib/data/my-tasks.ts). Phase 1 du contrat taches-v1 : aucune décision ni aucun déplacement
// ici — une ligne s'ouvre dans son outil (lien profond), celles de Vigie dans leur écran, où se prennent les décisions.
import { MyApprovals, MyTasks } from '@/components/coque';
import type { CalendarMode, TaskRow, TaskView } from '@/lib/suite-tasks';
import { tasksHref } from './href';

export function SuiteTasksView({ items, today, view, mode, date, unavailable }: {
  items: TaskRow[]; today: string; view: TaskView; mode: CalendarMode; date: string; unavailable: string[];
}) {
  return (
    <MyTasks
      tool="vigie"
      items={items}
      today={today}
      view={view}
      viewHref={(v) => tasksHref({ view: v })}
      unavailable={unavailable}
      calendar={{ mode, date, href: (m, d) => tasksHref({ view: 'calendrier', mode: m, date: d }) }}
    />
  );
}

export function SuiteApprovalsView({ items, today, unavailable }: { items: TaskRow[]; today: string; unavailable: string[] }) {
  return <MyApprovals tool="vigie" items={items} today={today} unavailable={unavailable} />;
}
