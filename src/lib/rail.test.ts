import { describe, expect, it } from 'vitest';
import { RAIL_MAX_ROWS, railProblem, railRows } from '@norma/charte/ds/coque-rules';
import { ROLE_KEYS, type Role } from './domain';
import { BASE_SCREENS, hiddenBaseEntries, railSectionsFor } from './rail';

// Norma 3.4 (COQUE.md § 2 quater) : la barre de chaque rôle tient sur l'écran de référence 1366 × 768 — tronc commun, site
// choisi (un sélecteur gardé dans le rail), une icône par section (5 au plus), la personne.
const shape = (role: Role) => ({
  base: Object.keys(BASE_SCREENS).length - hiddenBaseEntries(role).length,
  sections: railSectionsFor(role).length,
  selectors: 1,
});

describe('barre latérale à un niveau (Norma 3.4)', () => {
  it.each(ROLE_KEYS)('%s : 12 lignes au plus, 5 sections au plus', (role) => {
    expect(railProblem(shape(role))).toBeNull();
    expect(railRows(shape(role))).toBeLessThanOrEqual(RAIL_MAX_ROWS);
  });

  it('animateur QHSE : Prévention, Système, Mon espace — 10 lignes', () => {
    const sections = railSectionsFor('Animateur QHSE');
    expect(sections.map((s) => s.key)).toEqual(['Prévention', 'Système', 'Mon espace']);
    expect(sections[0].items.map((i) => i.key)).toEqual(['prevention', 'risks', 'skills']);
    expect(sections[1].items.map((i) => i.key)).toEqual(['watch', 'audits', 'docs', 'env', 'engineering']);
    expect(sections[2].items.map((i) => i.href)).toEqual(['/signaler/mon-espace#mes-actions', '/signaler/mon-espace#mes-habilitations', '/audits/contributions']);
    expect(railRows(shape('Animateur QHSE'))).toBe(10);
  });

  it('aucun écran du tronc commun dans une section ; la section Pilotage, vide, disparaît', () => {
    for (const role of ROLE_KEYS) {
      const keys = railSectionsFor(role).flatMap((s) => s.items.map((i) => i.screen));
      for (const k of Object.values(BASE_SCREENS)) expect(keys, role).not.toContain(k);
      expect(railSectionsFor(role).map((s) => s.key), role).not.toContain('Pilotage');
    }
  });

  it('Salarié : Prévention (risques, habilitations), Système (documents), Mon espace', () => {
    expect(railSectionsFor('Salarié').map((s) => [s.key, s.items.map((i) => i.key)])).toEqual([
      ['Prévention', ['risks', 'skills']],
      ['Système', ['docs']],
      ['Mon espace', ['my-actions', 'my-skills', 'contributions']],
    ]);
  });
});
