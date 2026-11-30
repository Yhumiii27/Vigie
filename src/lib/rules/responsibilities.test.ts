import { describe, expect, it } from 'vitest';
import { reassignTargetError, responsibilitySummary, responsibilitySummaryMsg, responsibilityTotal } from './responsibilities';
import { msgT } from '@/i18n/msg';
import { makeT } from '@/i18n/translate';

describe('responsabilités d’une personne sortie (HAB-05)', () => {
  const c = { actions: 2, events: 0, plans: 0, audits: 0, controls: 1, requirements: 0 };
  it('décompte et résumé', () => {
    expect(responsibilityTotal(c)).toBe(3);
    expect(responsibilitySummary(c)).toBe('2 actions QSE ouvertes (responsable), 1 contrôle périodique (responsable)');
  });
  it('personne reprenant les responsabilités : connue, présente, autre', () => {
    expect(reassignTargetError('a', undefined)).toMatch(/inconnue/);
    expect(reassignTargetError('a', { id: 'a', left: false })).toMatch(/autre personne/);
    expect(reassignTargetError('a', { id: 'b', left: true })).toMatch(/sortie/);
    expect(reassignTargetError('a', { id: 'b', left: false })).toBeNull();
  });
});

describe('responsibilitySummaryMsg (VG-N01)', () => {
  it('rendu en français, redonne exactement responsibilitySummary ; en anglais, il en diffère', () => {
    const zero = { actions: 0, events: 0, plans: 0, audits: 0, controls: 0, requirements: 0 };
    const cases = [
      { ...zero, actions: 1 }, { ...zero, actions: 2, controls: 1 }, { ...zero, events: 1, plans: 2, audits: 1, requirements: 3 },
      { actions: 2, events: 2, plans: 1, audits: 2, controls: 2, requirements: 1 },
    ];
    for (const c of cases) {
      expect(msgT(makeT('fr'))(responsibilitySummaryMsg(c))).toBe(responsibilitySummary(c));
      expect(msgT(makeT('en'))(responsibilitySummaryMsg(c))).not.toBe(responsibilitySummary(c));
    }
    expect(msgT(makeT('en'))(responsibilitySummaryMsg({ ...zero, actions: 2, controls: 1 }))).toBe('2 open QSE actions (owner), 1 periodic inspection (person in charge)');
  });
});
