// Coque commune de la suite (Norma 2.3, norma/charte/COQUE.md) : composants de norma/charte/ds repris ici pour que
// l'application n'importe la copie de Norma qu'à un seul endroit (comme src/lib/theme.ts). Classes : norma/charte/coque.css.
export { AppShell, MobileTopBar, useCoque } from '@norma/charte/ds/AppShell';
// Comportement de la barre latérale (Norma 3.3, COQUE.md § 2 ter) : rail d'icônes, déploiement au survol, cookie atrium-nav.
export { isNarrow, navPrefFromCookies, type NavPref } from '@norma/charte/ds/nav-mode';
export { Sidebar, PageSearch, type PageHit } from '@norma/charte/ds/Sidebar';
// Barre à un niveau (Norma 3.4, COQUE.md § 2 quater) : une icône par section, volet à côté du rail, accordéon déployée.
export { RailSections, RailSection } from '@norma/charte/ds/RailNav';
export { PageHeader as CoquePageHeader } from '@norma/charte/ds/PageHeader';
export { PrefsStack } from '@norma/charte/ds/HeaderTools';
export { useHeaderMenu } from '@norma/charte/ds/HeaderActions';
export { useIsClient } from '@norma/charte/ds/overlay';
export { ToolLogo } from '@norma/charte/ds/ToolLogo';
// Tronc commun des menus et « Mes tâches » / « Mes approbations » (Norma 2.4, COQUE.md § 2 bis).
export { BaseNav } from '@norma/charte/ds/BaseNav';
export { MyTasks } from '@norma/charte/ds/MyTasks';
export { MyApprovals } from '@norma/charte/ds/MyApprovals';
