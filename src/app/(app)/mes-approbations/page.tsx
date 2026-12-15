import { PageHeader } from '@/components/PageHeader';
import { SuiteApprovalsView } from '@/components/tasks/SuiteTasks';
import { loadMyTasks } from '@/lib/data/my-tasks';
import { SCREENS } from '@/lib/domain';
import { guard } from '@/lib/guard';
import { today } from '@/lib/today';
import { getI18n, screenMetadata } from '@/i18n/server';

// TDB-17 : titre d'onglet de la page.
export const generateMetadata = () => screenMetadata('approvals');

/**
 * « Mes approbations » (tronc commun des menus, Norma 2.4, COQUE.md § 2 bis.5) : décisions attendues de la personne dans
 * toute la suite (matrix.pub_taches) et dans Vigie (clés d'un ordre de modification, décision sur une demande), plus celles
 * décidées depuis sept jours. Phase 1 du contrat taches-v1 : chacune s'ouvre et se décide dans son outil (lien profond).
 */
export default async function MyApprovalsPage() {
  await guard('approvals');
  const [{ t }, tasks] = await Promise.all([getI18n(), loadMyTasks()]);
  return (
    <>
      <PageHeader title={SCREENS.approvals.title} sub={t('Decisions expected from you in every tool of the suite; each one is taken in its own tool.')} />
      <div className="vg-page" style={{ gap: 14 }}>
        {tasks.simulated && <span className="vg-muted" style={{ fontSize: 12 }}>{t('Tasks of the other tools simulated (demonstration data set)')}</span>}
        <SuiteApprovalsView items={tasks.rows} today={today()} unavailable={tasks.unavailable} />
      </div>
    </>
  );
}
