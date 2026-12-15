import '../next-mocks';
import { describe, expect, it } from 'vitest';
import { eq, sql } from 'drizzle-orm';
import { actAs, freshDemoDatabase } from '../helpers';
import { getDb, schema as t } from '@/db';
import { installForeignSubstitutes, substituteTable } from '@/db/foreign-substitutes';
import { resetConfig } from '@/lib/env';
import { baseNav, baseNavProblems, rowProblems } from '@/lib/suite-tasks';
import { readSuiteTasks, simulatedSuiteTasks } from '@/server/integrations/matrix/tasks';

// Tronc commun des menus (Norma 2.4, COQUE.md § 2 bis ; contrat taches-v1 § 4) : lecture de matrix.pub_taches filtrée sur la
// personne (et ses suppléances), bandeau « source indisponible » sans erreur, échéances de Vigie toujours montrées.

freshDemoDatabase();

const ME = '11111111-1111-4111-8111-111111111111';
const OTHER = '22222222-2222-4222-8222-222222222222';
const exec = async (q: string) => (await getDb()).execute(sql.raw(q));
const reinstall = async () => installForeignSubstitutes(await getDb(), { engine: 'pglite', demo: true });
const today = '2026-10-09';

const row = (id: string, person: string, extra = '') => `('keystone', '${id}', 'tache', 'activity', 'Activité du planning', null, 'HLT-026',
  'Titre ${id}', '${person}', ${extra || 'null'}, 'a_faire', null, '2026-10-12', 'normale', array['ouvrir'], false, false, 'HLT-026', null, null,
  'https://keystone.example/projects/HLT-026', '1', now(), now())`;

describe('lecture de matrix.pub_taches (VIGIE_SUITE_TASKS)', () => {
  it('off : rien ; simulation : lignes fictives conformes au contrat, sans ligne de Vigie', async () => {
    const db = await getDb();
    expect(await readSuiteTasks(db, { mode: 'off', personId: ME, today })).toEqual({ rows: [], unavailable: [], simulated: false });
    const sim = await readSuiteTasks(db, { mode: 'simulation', personId: ME, today });
    expect(sim.simulated).toBe(true);
    expect(sim.rows.length).toBeGreaterThan(3);
    for (const r of simulatedSuiteTasks(ME, today)) expect(rowProblems(r), r.tache_id).toEqual([]);
    expect(sim.rows.some((r) => r.outil === 'vigie')).toBe(false);
    expect(sim.rows.every((r) => r.personne_id === ME)).toBe(true);
  });

  it('views : lignes de la personne et de ses suppléances seulement ; ligne hors contrat ignorée ; outils indisponibles signalés', async () => {
    const table = `matrix.${substituteTable('pub_taches')}`;
    await exec(`insert into ${table} values ${row('a:1', ME)}, ${row('a:2', OTHER)}, ${row('a:3', OTHER, `'${ME}'`)},
      ('codex', 'bad:1', 'tache', 'review', 'Revue', null, null, 'Lien relatif', '${ME}', null, 'a_faire', null, null, 'normale', array['ouvrir'],
       false, false, null, null, null, '/documents/X', '1', now(), now())`);
    await exec(`insert into matrix.${substituteTable('pub_taches_sources')} values ('keystone', 'ok', now(), null), ('cursus', 'absente', now(), 'Vue absente')`);
    const r = await readSuiteTasks(await getDb(), { mode: 'views', personId: ME, today });
    expect(r.rows.map((x) => x.tache_id).sort()).toEqual(['a:1', 'a:3']);
    expect(r.rows[0]).toMatchObject({ echeance: '2026-10-12', actions: ['ouvrir'] });
    expect(r.unavailable).toEqual(['cursus']);
    expect(r.simulated).toBe(false);
    // Personne jamais connectée par Clavis : rien à lire.
    expect((await readSuiteTasks(await getDb(), { mode: 'views', personId: null, today })).rows).toEqual([]);
  });

  it('vue absente : bandeau « Matrix : source indisponible », jamais une exception', async () => {
    await exec('drop view matrix.pub_taches');
    const r = await readSuiteTasks(await getDb(), { mode: 'views', personId: ME, today });
    expect(r).toEqual({ rows: [], unavailable: ['matrix'], simulated: false });
    await reinstall();
  });
});

describe('Mes tâches et tronc commun des menus', () => {
  it('bloc de Vigie conforme : Accueil, Mes tâches, Mes approbations, Événements, Plan d’actions (routes gardées)', () => {
    const items = baseNav('vigie', { paths: { tasks: '/a-faire', approvals: '/mes-approbations' } });
    expect(baseNavProblems(items)).toEqual([]);
    expect(items.map((i) => [i.id, i.href])).toEqual([
      ['home', '/'], ['tasks', '/a-faire'], ['approvals', '/mes-approbations'], ['events', '/evenements'], ['actions', '/actions'],
    ]);
  });

  it('échéances de Vigie de la personne et tâches de la suite, chacune une fois ; Vigie montrée même si Matrix est illisible', async () => {
    actAs('Animateur QHSE', 'site_a');
    const { loadMyTasks, loadOwnTaskRows } = await import('@/lib/data/my-tasks');
    const own = await loadOwnTaskRows();
    expect(own.length).toBeGreaterThan(0);
    expect(own.every((r) => r.outil === 'vigie' && r.lien.startsWith('/') && r.decision_a_distance === false)).toBe(true);
    // Démonstration : simulation des autres outils.
    const all = await loadMyTasks();
    expect(all.simulated).toBe(true);
    expect(all.rows.filter((r) => r.outil === 'vigie')).toHaveLength(own.length);
    expect(all.rows.some((r) => r.outil !== 'vigie')).toBe(true);
    expect(new Set(all.rows.map((r) => `${r.outil}:${r.tache_id}`)).size).toBe(all.rows.length);
  });

  it('views sans réunion lisible : les seules échéances de Vigie et le bandeau', async () => {
    const db = await getDb();
    const [person] = await db.select({ id: t.people.id }).from(t.people).where(eq(t.people.id, 'clefevre'));
    expect(person).toBeDefined();
    process.env.VIGIE_SUITE_TASKS = 'views';
    resetConfig();
    await exec('drop view matrix.pub_taches');
    await db.update(t.people).set({ entraObjectId: ME }).where(eq(t.people.id, 'clefevre'));
    try {
      actAs('Animateur QHSE', 'site_a');
      const { loadMyTasks } = await import('@/lib/data/my-tasks');
      const r = await loadMyTasks();
      expect(r.unavailable).toEqual(['matrix']);
      expect(r.rows.length).toBeGreaterThan(0);
      expect(r.rows.every((x) => x.outil === 'vigie')).toBe(true);
    } finally {
      delete process.env.VIGIE_SUITE_TASKS;
      resetConfig();
      await db.update(t.people).set({ entraObjectId: null }).where(eq(t.people.id, 'clefevre'));
      await reinstall();
    }
  });
});
