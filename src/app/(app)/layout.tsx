import type { Metadata } from 'next';
import { AppShell } from '@/components/AppShell';
import { Bootstrap } from '@/components/Bootstrap';
import type { BaseNavModel, NavSection } from '@/components/Sidebar';
import { ROLE_KEYS, SCREENS, canApprove, initials } from '@/lib/domain';
import { BASE_SCREENS, hiddenBaseEntries, railSectionsFor } from '@/lib/rail';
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
import { navPrefFromCookies } from '@/components/coque';
import { NAV_SECTION_EN, RAIL_ITEM_EN, SCREEN_LABEL_EN } from '@/i18n/nav';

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
  // Comportement de la barre latérale (Norma 3.3) : cookie commun atrium-nav, lu comme le thème.
  const navPref = navPrefFromCookies((n) => jar.get(n)?.value);
  const tr = (en: string | undefined, fr: string) => (en ? t(en) : fr);
  // Tronc commun des menus (Norma 2.4, COQUE.md § 2 bis) : Accueil (tableau de bord), Mes tâches (route de l'ancien « À
  // faire »), Mes approbations, puis Événements et Plan d'actions ; ces écrans quittent les sections par thème.
  const hidden: string[] = hiddenBaseEntries(role);
  const base: BaseNavModel = {
    paths: Object.fromEntries(Object.entries(BASE_SCREENS).map(([id, k]) => [id, SCREENS[k].path])),
    counts: { tasks: baseCounts.tasks, approvals: baseCounts.approvals, events: counters.badges.events ?? 0, actions: counters.badges.actions ?? 0 },
    hidden,
    pages: [
      { href: '/', label: t('Home') },
      { href: SCREENS.todo.path, label: t('My tasks'), badge: baseCounts.tasks },
      { href: SCREENS.approvals.path, label: t('My approvals'), badge: baseCounts.approvals },
      ...TOOL_BASE.vigie.extras.filter((e) => !hidden.includes(e.id)).map((e) => {
        const k = BASE_SCREENS[e.id as keyof typeof BASE_SCREENS];
        return { href: SCREENS[k].path, label: t(e.label), badge: counters.badges[k] };
      }),
    ],
  };
  // Barre à un niveau (Norma 3.4, COQUE.md § 2 quater) : une icône par section (src/lib/rail.ts), pages traduites.
  const nav: NavSection[] = railSectionsFor(role).map((sec) => ({
    key: sec.key,
    label: tr(NAV_SECTION_EN[sec.key], sec.key),
    items: sec.items.map((it) => ({
      key: it.key, href: it.href, icon: it.icon,
      label: tr(it.screen ? SCREEN_LABEL_EN[it.screen] : RAIL_ITEM_EN[it.key], it.label),
      badge: it.screen ? counters.badges[it.screen] : undefined,
    })),
  }));

  // Coque commune (Norma 3.3) : barre latérale en verre (rail d'icônes au-delà de 1024 px), et jusqu'à 1024 px barre supérieure et tiroir de navigation (UX-01).
  return (
    <AppShell sidebar={{ nav, site, sites: siteOptions, user: { name: user.name, initials: initials(user.name) }, role, demo, roles: demo ? ROLE_KEYS : [], siteAdmin, base }} lang={lang} theme={theme} nav={navPref}>
      {children}
    </AppShell>
  );
}
