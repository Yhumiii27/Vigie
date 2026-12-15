import '../next-mocks';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { eq, sql } from 'drizzle-orm';
import { rowProblems, type TaskRow } from '@norma/charte/ds/task-rules';
import { freshDemoDatabase } from '../helpers';
import { getDb, schema as t } from '@/db';
import { onCommit } from '@/db/after-commit';
import { DEMO_ROLE_PEOPLE } from '@/lib/demo';
import { computePersonTodo } from '@/lib/data/person-todo';
import { rebuildPublishedTasks } from '@/lib/data/published-tasks';

// Contrat commun taches-v1 de Norma 2.4 (décision du propriétaire du 27/11/2026) : Matrix définit `vigie.pub_taches` d'après
// la requête de référence de docs/specs/taches-publiees.md (décision M-18). Ce test exécute cette requête, lue dans le
// document, sur la projection réécrite à partir du jeu de démonstration : colonnes et types du contrat, lignes conformes
// (rowProblems de la charte), aucune échéance de santé, seules les personnes connues de Clavis. Aucune vue n'est créée.

freshDemoDatabase();

type Row = Record<string, unknown>;
const rows = async (q: ReturnType<typeof sql>) => ((await (await getDb()).execute(q)) as unknown as { rows: Row[] }).rows;

function referenceQuery() {
  const doc = readFileSync(path.join(process.cwd(), 'docs', 'specs', 'taches-publiees.md'), 'utf8');
  const block = /<!-- requete-reference:debut pub_taches -->\s*```sql\n([\s\S]*?)```\s*<!-- requete-reference:fin -->/.exec(doc);
  if (!block) throw new Error('Requête de référence introuvable dans docs/specs/taches-publiees.md');
  return block[1].trim();
}

const CONTRACT: [string, string][] = [
  ['outil', 'text'], ['tache_id', 'text'], ['nature', 'text'], ['type', 'text'], ['type_libelle', 'text'], ['type_libelle_en', 'text'],
  ['objet_ref', 'text'], ['titre', 'text'], ['personne_id', 'uuid'], ['pour_le_compte_de', 'uuid'], ['etat', 'text'], ['resultat', 'text'],
  ['echeance', 'date'], ['priorite', 'text'], ['actions', 'ARRAY'], ['decision_a_distance', 'boolean'], ['sensible', 'boolean'],
  ['projet', 'text'], ['site', 'text'], ['filiale', 'text'], ['lien', 'text'], ['version', 'text'], ['cree_le', 'timestamp with time zone'],
  ['maj_le', 'timestamp with time zone'],
];

const QHSE_OID = '11111111-2222-4333-8444-555555555555';
const DIRECTION_OID = '66666666-7777-4888-9999-aaaaaaaaaaaa';

const published = () => rows(sql.raw(`SELECT tache_id, nature, type, type_libelle, type_libelle_en, titre, personne_id::text AS personne_id,
  etat, resultat, echeance::text AS echeance, priorite, actions, decision_a_distance, sensible, site, lien, version,
  to_char(maj_le, 'YYYY-MM-DD"T"HH24:MI:SS') AS maj_le, outil FROM (${referenceQuery()}) q ORDER BY personne_id, tache_id`));

describe('pub_taches : requête de référence (contrat taches-v1)', () => {
  it('colonnes du contrat dans l’ordre, types attendus ; aucune vue pub_ créée par Vigie', async () => {
    await (await getDb()).execute(sql.raw(`CREATE OR REPLACE TEMP VIEW taches_reference AS ${referenceQuery()}`));
    const cols = await rows(sql`select column_name, data_type from information_schema.columns where table_name = 'taches_reference' order by ordinal_position`);
    expect(cols.map((c) => [c.column_name, c.data_type])).toEqual(CONTRACT);
    const [{ n }] = await rows(sql`select count(*)::int as n from information_schema.views where table_name = 'pub_taches' and table_schema <> 'matrix'`);
    // (matrix.pub_taches : substitut de démonstration de la réunion de Matrix, lue par « Mes tâches », src/db/foreign-substitutes.ts.)
    expect(n).toBe(0);
  });

  it('échéances des personnes connues de Clavis, conformes au contrat, sans donnée de santé', async () => {
    const db = await getDb();
    expect(await rebuildPublishedTasks()).toBeGreaterThan(0);
    // Avant toute connexion : rien n'est publié (personne sans identifiant Clavis).
    expect(await published()).toEqual([]);
    await db.update(t.people).set({ entraObjectId: QHSE_OID }).where(eq(t.people.id, DEMO_ROLE_PEOPLE['Animateur QHSE']));
    await db.update(t.people).set({ entraObjectId: DIRECTION_OID.toUpperCase() }).where(eq(t.people.id, DEMO_ROLE_PEOPLE.Direction));
    await rebuildPublishedTasks();
    const out = await published();
    expect(new Set(out.map((r) => r.personne_id))).toEqual(new Set([QHSE_OID, DIRECTION_OID]));
    for (const r of out) {
      expect(rowProblems(r as Partial<TaskRow>), String(r.tache_id)).toEqual([]);
      expect(r.outil).toBe('vigie');
      expect(r.etat).toBe('a_faire');
      expect(r.decision_a_distance).toBe(false);
      expect(String(r.lien)).toMatch(/^http:\/\/localhost:3200\//);
    }
    // Échéances de santé du responsable QHSE (déclaration CPAM, registre bénin…) jamais publiées, même pour un rôle habilité.
    const digest = await computePersonTodo();
    const qhse = digest.people.find((p) => p.personId === DEMO_ROLE_PEOPLE['Animateur QHSE'])!;
    const health = qhse.items.filter((i) => i.health);
    expect(health.length).toBeGreaterThan(0);
    const titles = new Set(out.map((r) => r.titre));
    for (const h of health) expect(titles.has(h.title), h.title).toBe(false);
    expect(out.filter((r) => r.personne_id === QHSE_OID)).toHaveLength(qhse.items.length - health.length);
    // Types à intitulé possiblement confidentiel : publiés sensibles.
    for (const r of out.filter((x) => x.type === 'revue_documentaire' || x.type === 'validation_documentaire')) expect(r.sensible).toBe(true);
  });

  it('réécriture idempotente : une ligne inchangée garde ses dates ; personne déliée retirée de la publication', async () => {
    const db = await getDb();
    const before = await published();
    await rebuildPublishedTasks(new Date(Date.now() + 60_000));
    expect(await published()).toEqual(before);
    await db.update(t.people).set({ entraObjectId: null }).where(eq(t.people.id, DEMO_ROLE_PEOPLE.Direction));
    await rebuildPublishedTasks();
    expect((await published()).some((r) => r.personne_id === DIRECTION_OID)).toBe(false);
  });

  it('les écritures validées préviennent l’abonné, une seule fois par transaction de premier niveau', async () => {
    const db = await getDb();
    let calls = 0;
    onCommit(() => { calls += 1; });
    try {
      await db.transaction(async (tx) => { await tx.execute(sql`select 1`); });
      expect(calls).toBe(1);
      await expect(db.transaction(async () => { throw new Error('annulée'); })).rejects.toThrow('annulée');
      expect(calls).toBe(1);
      // La réécriture elle-même ne prévient personne (sinon elle se relancerait).
      await rebuildPublishedTasks();
      expect(calls).toBe(1);
    } finally {
      onCommit(null);
    }
  });
});
