// Barre latérale à un niveau (Norma 3.4, norma/charte/COQUE.md § 2 quater) : tronc commun (BaseNav), site choisi, puis
// une icône par section (5 au plus), puis la personne. Module pur, partagé par la mise en page et par son essai
// (`rail.test.ts` : 12 lignes au plus pour chaque rôle, `railProblem` de Norma).
import { MY_SPACE_PATH } from './auth/paths';
import { NAV, SCREENS, canSee, type Role, type ScreenKey } from './domain';

/** Tronc commun des menus (Norma 2.4, COQUE.md § 2 bis) : entrée de BaseNav → écran de Vigie. */
export const BASE_SCREENS = { home: 'dashboard', tasks: 'todo', approvals: 'approvals', events: 'events', actions: 'actions' } as const satisfies Record<string, ScreenKey>;
export type BaseEntry = keyof typeof BASE_SCREENS;

/** Entrées métier du tronc (Événements, Plan d'actions) fermées au rôle : BaseNav les masque. */
export const hiddenBaseEntries = (role: Role): BaseEntry[] =>
  (Object.keys(BASE_SCREENS) as BaseEntry[]).filter((id) => !canSee(role, BASE_SCREENS[id]));

/** Une page d'une section (libellé français ; `screen` quand c'est un écran de SCREENS). */
export type RailItem = { key: string; href: string; label: string; icon: string; screen?: ScreenKey };
export type RailSectionModel = { key: string; items: RailItem[] };

export const MY_SPACE_SECTION = 'Mon espace';

/**
 * Sections de la barre pour un rôle : celles de NAV sans les écrans du tronc commun (« Pilotage » disparaît), puis « Mon
 * espace » (ses actions et ses habilitations dans l'espace salarié, ses contributions à la revue de direction), ouverte à
 * tous ; une section vide n'existe pas.
 */
export function railSectionsFor(role: Role): RailSectionModel[] {
  const covered = new Set<ScreenKey>(Object.values(BASE_SCREENS));
  const screen = (k: ScreenKey): RailItem => ({ key: k, href: SCREENS[k].path, label: SCREENS[k].label, icon: SCREENS[k].icon, screen: k });
  const themed = NAV.map((sec) => ({ key: sec.label, items: sec.items.filter((k) => canSee(role, k) && !covered.has(k)).map(screen) }));
  const mine: RailSectionModel = {
    key: MY_SPACE_SECTION,
    items: [
      { key: 'my-actions', href: `${MY_SPACE_PATH}#mes-actions`, label: 'Mes actions', icon: 'ph-list-checks' },
      { key: 'my-skills', href: `${MY_SPACE_PATH}#mes-habilitations`, label: 'Mes habilitations', icon: 'ph-identification-badge' },
      ...(canSee(role, 'contributions') ? [screen('contributions')] : []),
    ],
  };
  return [...themed, mine].filter((s) => s.items.length);
}
