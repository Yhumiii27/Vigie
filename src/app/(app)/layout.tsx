import type { Metadata } from 'next';
import { AppShell } from '@/components/AppShell';
import { Bootstrap } from '@/components/Bootstrap';
import type { BaseNavModel, NavSection } from '@/components/Sidebar';
import { NAV, ROLE_KEYS, SCREENS, canApprove, canSee, initials, type ScreenKey } from '@/lib/domain';
import { loadCounters } from '@/lib/data/counters';
import { loadBaseCounts } from '@/lib/data/my-tasks';
import { TOOL_BASE } from '@/lib/suite-tasks';
import { loadConnectors } from '@/lib/data/connectors';
import { loadInboundOverview } from '@/lib/data/inbound';
import { loadOutboundOverview } from '@/lib/data/engineering';
import { loadMatrixSiteChoices, loadQhseLeadOptions, loadSiteAdmin } from '@/lib/data/sites';
import { getSession } from '@/lib/session';
import { cookies } from 'next/headers';
import { getI18n } from '@/i18n/server';
import { themeFromCookies } from '@/lib/theme';
import { NAV_COOKIE, navClosedOf } from '@/lib/nav-state';
import { navPrefFromCookies } from '@/components/coque';
import { NAV_SECTION_EN, SCREEN_LABEL_EN } from '@/i18n/nav';

// Manifeste du signalement installable (EVT-20) lié aux seules pages /signaler : l'application ne s'installe pas d'ici.
export const metadata: Metadata = { manifest: null };

export default async function AppLayout({ children }: LayoutProps<'/'>) {
  const session = await getSession();
  const { role, user, site, siteOptions, demo } = session;
  // Base sans site (première mise en service en production) : écran d'amorçage à la place de l'application.
  if (session.bootstrap) {
    const [leadOptions, matrix] = canApprove(role) ? await Promise.all([loadQhseLeadOptions(), loadMatrixSiteChoices()]) : [[], { choices: [], message: null }];
    return <Bootstrap session={session} leadOptions={leadOptions} matrix={matrix} />;
  }
  // Gestion des sites (suivi d'un site de Matrix, responsable QHSE, « ne plus suivre », connecteurs) : animateur QHSE et direction.
  const [counters, baseCounts, siteAdmin] = await Promise.all([
    loadCounters(),
    loadBaseCounts(),
    canApprove(role)
      ? Promise.all([loadSiteAdmin(), loadQhseLeadOptions(), loadMatrixSiteChoices(), loadConnectors(), loadInboundOverview(), loadOutboundOverview()])
        .then(([sites, leadOptions, matrix, connectors, inbound, outbound]) => ({ sites, leadOptions, matrix, connectors, inbound, outbound }))
      : null,
  ]);
  // Libellés de navigation : chaînes sources anglaises traduites (VG-N01), le libellé français de domain.ts à défaut.
  const { t, lang } = await getI18n();
  const jar = await cookies();
  const theme = themeFromCookies((n) => jar.get(n)?.value);
  const closed = navClosedOf(jar.get(NAV_COOKIE)?.value);
  // Comportement de la barre latérale (Norma 3.3) : cookie commun atrium-nav, lu comme le thème.
  const navPref = navPrefFromCookies((n) => jar.get(n)?.value);
  const tr = (en: string | undefined, fr: string) => (en ? t(en) : fr);
  // Tronc commun des menus (Norma 2.4, COQUE.md § 2 bis) : Accueil (tableau de bord), Mes tâches (route de l'ancien « À
  // faire »), Mes approbations, puis Événements et Plan d'actions ; ces écrans quittent les sections par thème.
  const baseScreens: Record<string, ScreenKey> = { home: 'dashboard', tasks: 'todo', approvals: 'approvals', events: 'events', actions: 'actions' };
  const covered = new Set(Object.values(baseScreens));
  const hidden = TOOL_BASE.vigie.extras.filter((e) => !canSee(role, baseScreens[e.id])).map((e) => e.id);
  const base: BaseNavModel = {
    paths: Object.fromEntries(Object.entries(baseScreens).map(([id, k]) => [id, SCREENS[k].path])),
    counts: { tasks: baseCounts.tasks, approvals: baseCounts.approvals, events: counters.badges.events ?? 0, actions: counters.badges.actions ?? 0 },
    hidden,
    pages: [
      { href: '/', label: t('Home') },
      { href: SCREENS.todo.path, label: t('My tasks'), badge: baseCounts.tasks },
      { href: SCREENS.approvals.path, label: t('My approvals'), badge: baseCounts.approvals },
      ...TOOL_BASE.vigie.extras.filter((e) => !hidden.includes(e.id)).map((e) => ({ href: SCREENS[baseScreens[e.id]].path, label: t(e.label), badge: counters.badges[baseScreens[e.id]] })),
    ],
  };
  const nav: NavSection[] = NAV.map((sec) => ({
    key: sec.label,
    label: tr(NAV_SECTION_EN[sec.label], sec.label),
    items: sec.items.filter((k) => canSee(role, k) && !covered.has(k)).map((k) => ({ key: k, href: SCREENS[k].path, label: tr(SCREEN_LABEL_EN[k], SCREENS[k].label), icon: SCREENS[k].icon, badge: counters.badges[k] })),
  })).filter((s) => s.items.length);

  // Coque commune (Norma 3.3) : barre latérale en verre (rail d'icônes au-delà de 1024 px), et jusqu'à 1024 px barre supérieure et tiroir de navigation (UX-01).
  return (
    <AppShell sidebar={{ nav, site, sites: siteOptions, user: { name: user.name, initials: initials(user.name) }, role, demo, roles: demo ? ROLE_KEYS : [], siteAdmin, closed, base }} lang={lang} theme={theme} nav={navPref}>
      {children}
    </AppShell>
  );
}
