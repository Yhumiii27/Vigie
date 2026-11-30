import { readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { LABEL_EN } from './labels';
import { MESSAGE_EN, MESSAGE_PATTERNS, messageKey, messageT } from './messages';
import { makeT } from './translate';

// VG-N01 : messages du serveur et des règles traduits à l'affichage. En français, `messageT` redonne le message du serveur mot
// pour mot (le serveur, les règles, le journal et les essais ne voient jamais que le français) ; en anglais, sa chaîne source.

const fr = messageT(makeT('fr'));
const en = messageT(makeT('en'));

const ROOT = process.cwd();
const files = (dir: string): string[] => readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
  const p = path.join(dir, e.name);
  return e.isDirectory() ? files(p) : /\.tsx?$/.test(e.name) && !/\.test\.tsx?$/.test(e.name) ? [p] : [];
});
// Refus des server actions et des règles : `error: '…'` et `fail(champ, '…')` (littéraux sans paramètre).
const REFUSAL = /(?:\berror:\s*|\bfail\(\s*[^,()]+,\s*)(['"])((?:\\.|(?!\1).)+)\1\s*[,})]/g;
// Hors src/lib/env.ts : erreurs de configuration au démarrage, jamais affichées dans un formulaire.
const refusals = [...files(path.join(ROOT, 'src/server')), ...files(path.join(ROOT, 'src/lib'))].filter((f) => !f.endsWith(path.join('src', 'lib', 'env.ts')))
  .flatMap((f) => [...readFileSync(f, 'utf8').matchAll(REFUSAL)].map((m) => ({ file: path.relative(ROOT, f), text: m[2].replace(/\\(['"])/g, '$1') })));

describe('messages du serveur (VG-N01)', () => {
  it('en français, chaque message s’affiche mot pour mot comme le serveur l’a renvoyé', () => {
    const changed = Object.keys(MESSAGE_EN).filter((m) => fr(m) !== m);
    expect(changed).toEqual([]);
  });

  it('en anglais, chaque message a sa chaîne source, distincte du français, sans contexte affiché', () => {
    for (const [m, source] of Object.entries(MESSAGE_EN)) {
      expect(en(m), m).toBe(source.replace(/#[a-z]+$/, ''));
      expect(en(m), m).not.toBe(m);
    }
    const keys = Object.values(MESSAGE_EN).map(messageKey);
    expect(new Set(keys).size).toBe(keys.length);
  });

  it('messages composés : français inchangé, anglais avec la même valeur', () => {
    const samples: [string, string][] = [
      ['500 caractères au maximum.', '500 characters at most.'],
      ['2 décimales au maximum.', '2 decimal places at most.'],
      ['1 décimale au maximum.', '1 decimal place at most.'],
      ['« plan.pdf » dépasse 15 Mo.', '“plan.pdf” exceeds 15 MB.'],
      ['« vide.jpg » est vide.', '“vide.jpg” is empty.'],
      ["« note.txt » n'est pas une photo.", '“note.txt” is not a photo.'],
      ['Permis rattachés encore actifs (PF-2026-004, PF-2026-007) : clôturez-les ou annulez-les avant de clore le plan.', 'Linked permits still active (PF-2026-004, PF-2026-007): close or cancel them before closing the plan.'],
    ];
    for (const [m, english] of samples) {
      expect(fr(m)).toBe(m);
      expect(en(m)).toBe(english);
    }
    for (const p of MESSAGE_PATTERNS) expect(p.re.test(p.fr.replace('{n}', '3').replace('{name}', 'x').replace('{ids}', 'PF-1')), p.fr).toBe(true);
  });

  it('un libellé de table passe par labelT ; un texte inconnu s’affiche tel quel', () => {
    expect(en('Clôturé')).toBe('Closed');
    expect(fr('Clôturé')).toBe('Clôturé');
    expect(en('Texte saisi par quelqu’un.')).toBe('Texte saisi par quelqu’un.');
  });

  it('chaque refus littéral de src/server et src/lib a son entrée (MESSAGE_EN, ou LABEL_EN)', () => {
    expect(refusals.length).toBeGreaterThan(300);
    const missing = refusals.filter((r) => !Object.hasOwn(MESSAGE_EN, r.text) && !Object.hasOwn(LABEL_EN, r.text)).map((r) => `${r.file} : ${r.text}`);
    expect(missing).toEqual([]);
  });
});
