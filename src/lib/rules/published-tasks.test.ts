import { describe, expect, it } from 'vitest';
import type { PersonTodo } from './person-todo';
import { clavisOid, publishedTaskRows, taskIdOf, taskTypeCode } from './published-tasks';

type Item = PersonTodo['items'][number];
const item = (x: Partial<Item>): Item => ({
  date: '2026-10-09', kind: 'Action', tone: 'warn', title: 'Action A-1', who: 'C. L.', siteId: 'site_a', href: '/actions?sel=A-1',
  key: 'k', source: 'actions', elsewhere: false, ...x,
});
const person = (items: Item[]): PersonTodo => ({ personId: 'clefevre', name: 'C. L.', email: null, role: 'Animateur QHSE', items, late: 0, notify: 0 });
const opts = { origin: 'https://vigie.exemple.fr/', oids: new Map([['clefevre', 'ABCDEF01-2345-4678-9ABC-DEF012345678']]), labelEn: (k: string) => (k === 'Action' ? 'Action' : null) };

describe('tâches publiées (contrat taches-v1)', () => {
  it('codes de type stables, sans accents', () => {
    expect(taskTypeCode('Déclaration AT à la CPAM')).toBe('declaration_at_a_la_cpam');
    expect(taskTypeCode("Information de l'ETT (AT d'un intérimaire)")).toBe('information_de_l_ett_at_d_un_interimaire');
    expect(taskTypeCode('123')).toMatch(/^type_[0-9a-f]{8}$/);
  });

  it('identifiant : clé explicite, sinon empreinte stable de la clé par défaut', () => {
    expect(taskIdOf({ key: 'revue-decision|12', kind: 'Revue', title: 'x' }, 'revue-decision|12')).toBe('revue-decision|12');
    const a = taskIdOf({ kind: 'Contrôle', title: 'Extincteurs' }, 'Contrôle|/veille|Extincteurs');
    expect(a).toMatch(/^controle:[0-9a-f]{20}$/);
    expect(taskIdOf({ kind: 'Contrôle', title: 'Extincteurs' }, 'Contrôle|/veille|Extincteurs')).toBe(a);
    expect(taskIdOf({ key: 'Certification|/audits|ISO 9001', kind: 'Certification', title: 'x' }, 'Certification|/audits|ISO 9001')).toMatch(/^certification:/);
  });

  it('identifiant Clavis : forme UUID seulement, en minuscules', () => {
    expect(clavisOid('ABCDEF01-2345-4678-9ABC-DEF012345678')).toBe('abcdef01-2345-4678-9abc-def012345678');
    expect(clavisOid('oid-demo')).toBeNull();
    expect(clavisOid(null)).toBeNull();
  });

  it('lignes : santé jamais publiée, approbations, priorité, sensible, lien absolu, version qui suit la gravité', () => {
    const rows = publishedTaskRows([person([
      item({ key: 'a', dueOn: '2026-10-20' }),
      item({ key: 'cpam|EV-1', kind: 'Déclaration AT à la CPAM', health: true }),
      item({ key: 'eco-approbation|ECO-2026-004|pm', kind: 'Modification technique', overdue: true, href: undefined }),
      item({ key: 'revue-documentaire|PRO-QUA-0002', kind: 'Revue documentaire', tone: 'danger' }),
      item({ key: 'a', dueOn: '2026-10-20' }),
    ])], opts);
    expect(rows.map((r) => r.taskId)).toEqual(['a', 'eco-approbation|ECO-2026-004|pm', 'revue-documentaire|PRO-QUA-0002']);
    expect(rows[0]).toMatchObject({
      nature: 'tache', type: 'action', typeLabel: 'Action', typeLabelEn: 'Action', state: 'a_faire', dueOn: '2026-10-20', priority: 'normale',
      actions: ['ouvrir'], sensitive: false, siteCode: 'site_a', link: 'https://vigie.exemple.fr/actions?sel=A-1',
      personOid: 'abcdef01-2345-4678-9abc-def012345678',
    });
    expect(rows[1]).toMatchObject({ nature: 'approbation', priority: 'haute', link: 'https://vigie.exemple.fr/a-faire', typeLabelEn: null });
    expect(rows[2]).toMatchObject({ sensitive: true, priority: 'haute' });
    const [danger] = publishedTaskRows([person([item({ key: 'a', dueOn: '2026-10-20', tone: 'danger' })])], opts);
    expect(danger.version).not.toBe(rows[0].version);
    expect(danger.taskId).toBe(rows[0].taskId);
  });
});
