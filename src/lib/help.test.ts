import { describe, expect, it } from 'vitest';
import { GLOSSARY, SCREEN_HELP, helpScreenOf } from './help';
import { NAV } from './domain';
import { makeT } from '@/i18n/translate';
import frenchBefore from '../../test/fixtures/french/help.json';

const fr = makeT('fr');

// UX-16 : aide en ligne — contenu statique par écran et glossaire.

describe('aide en ligne (UX-16)', () => {
  it('chaque écran de la navigation a son aide', () => {
    for (const key of NAV.flatMap((s) => s.items)) {
      expect(SCREEN_HELP[key]?.intro, key).toBeTruthy();
      expect(SCREEN_HELP[key]!.tips.length, key).toBeGreaterThan(0);
    }
  });

  it('glossaire : TF1 et TG définis, termes uniques', () => {
    const terms = GLOSSARY.map((g) => g.term);
    expect(new Set(terms).size).toBe(terms.length);
    expect(new Set(terms.map(fr)).size).toBe(terms.length);
    expect(fr(GLOSSARY.find((g) => g.term === 'TF1')!.definition)).toMatch(/1 000 000/);
    expect(fr(GLOSSARY.find((g) => g.term === 'TG')!.definition)).toMatch(/1 000/);
  });

  // VG-N01 : aide écrite en chaînes sources anglaises ; rendue en français, elle redonne mot pour mot le texte d'avant la
  // traduction (test/fixtures/french/help.json, relevé le 30/11/2026), et chaque chaîne a sa propre entrée française.
  it('rendue en français, l’aide est identique au texte d’avant la traduction', () => {
    const rendered = {
      screens: Object.fromEntries(Object.entries(SCREEN_HELP).map(([k, h]) => [k, { intro: fr(h!.intro), tips: h!.tips.map(fr) }])),
      glossary: GLOSSARY.map((g) => ({ term: fr(g.term), definition: fr(g.definition) })),
    };
    expect(rendered).toEqual(frenchBefore);
    const english = [...Object.values(SCREEN_HELP).flatMap((h) => [h!.intro, ...h!.tips]), ...GLOSSARY.flatMap((g) => [g.definition])];
    expect(english.filter((en) => fr(en) === en)).toEqual([]);
  });

  it('écran d’une page : chemin le plus long, sous-pages comprises', () => {
    expect(helpScreenOf('/')).toBe('dashboard');
    expect(helpScreenOf('/evenements')).toBe('events');
    expect(helpScreenOf('/prevention/carte')).toBe('prevention');
    expect(helpScreenOf('/audits/contributions')).toBe('contributions');
    expect(helpScreenOf('/revue-de-direction')).toBe('audits');
    expect(helpScreenOf('/veille/')).toBe('watch');
    expect(helpScreenOf('/inconnu')).toBeNull();
  });
});
