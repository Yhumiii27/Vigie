# Tâches publiées — `vigie.pub_taches` (contrat commun taches-v1 de Norma 2.4)

*Rédigée le 03/12/2026. Statut : **construite côté Vigie** (migration `0036_published_tasks`) ; la vue est à appliquer par
Matrix (§ 6). Décision du propriétaire du 27/11/2026 (TA-1 à TA-16) : dans chaque outil, « Mes tâches » et « Mes
approbations » montrent toutes les tâches de la personne, même venues d'un autre outil ; chaque outil publie les siennes
dans `<outil>.pub_taches` (contrat `norma/contrats/taches-v1.md` du dépôt Norma), que Matrix réunit dans `matrix.pub_taches`.*

## 1. Ce que Vigie publie

Aucune règle métier nouvelle : les tâches de Vigie sont **ses échéances par personne** (`computePersonTodo`,
`src/lib/data/person-todo.ts`, PRD-12) — celles que chaque responsable désigné (`ownerIds` des `load<Domaine>Signals`) voit
déjà dans « À faire », la cloche et le tableau de bord, filtrées par son rôle (`visibleTodo`), sur tout son périmètre, dans
les horizons des domaines (`src/lib/horizons.ts`). Une ligne par échéance et par responsable.

| Colonne du contrat | Vigie |
|---|---|
| `tache_id` | clé explicite de l'échéance (`revue-decision|12`, `eco-approbation|ECO-2026-004|pm`…), sinon `<type>:<empreinte>` de sa clé par défaut (type, lien, intitulé) |
| `nature` | `approbation` pour une clé d'approbation d'un ordre de modification (`eco-approbation|…`) et une décision sur une demande de modification (`ecr-decision|…`) ; `tache` sinon |
| `type`, `type_libelle`, `type_libelle_en` | code stable tiré du type de l'échéance (« Revue documentaire » → `revue_documentaire`), son libellé français, son anglais (`LABEL_EN`), sinon nul |
| `objet_ref`, `pour_le_compte_de`, `resultat`, `projet`, `filiale` | nuls (pas de suppléance dans Vigie ; échéances ouvertes seulement) |
| `titre` | intitulé français de l'échéance (jamais de donnée de santé, ci-dessous) |
| `personne_id` | identifiant Clavis de la personne (`people.entra_object_id`, posé à sa première connexion) ; une personne jamais connectée n'est pas publiée |
| `etat` | `a_faire` (une échéance traitée disparaît de la projection ; l'historique reste dans le journal de la fiche) |
| `echeance` | date d'échéance réelle (`dueOn`), sinon nulle |
| `priorite` | `haute` pour un retard ou une échéance en danger, `normale` sinon |
| `actions` | `{ouvrir}` : phase 1, aucune décision depuis un autre outil (Vigie n'a pas encore l'API `/api/v1/taches/…`, TA-12) |
| `decision_a_distance` | `false` (phase 1 ; signatures et constats de terrain exclus en tout état de cause, contrat § 3) |
| `sensible` | `true` pour « Revue documentaire » et « Validation documentaire » (l'intitulé peut citer le titre d'un document de Codex, confidentiel compris) |
| `site` | code de Matrix du site de l'échéance (D14), nul pour une échéance commune à l'entreprise |
| `lien` | `VIGIE_PUBLIC_URL` + lien de l'échéance (vue en lecture pour un rôle sans accès à l'écran), sinon la page À faire |
| `version` | empreinte de la clé d'état (`todoKey` : gravité et date d'échéance) |

**Données de santé** : une échéance qui en révèle une (`health: true` : déclaration AT à la CPAM, information de l'ETT,
registre des accidents bénins, questionnaire de maladie professionnelle, réévaluation du DUERP après un arrêt) n'est
**jamais** publiée, même pour les rôles habilités (Norma § 5, contrat § 3).

## 2. Projection (`published_tasks`, `src/db/schema.ts`)

Règle pure `publishedTaskRows` (`src/lib/rules/published-tasks.ts`) ; écriture `rebuildPublishedTasks`
(`src/lib/data/published-tasks.ts`) : lignes nouvelles insérées, changées mises à jour (`updated_at`), disparues retirées.
Contraintes de format en base (domaines de `nature`, `state`, `priority`, de chaque action ; `type` en code ; lien absolu).

Réécriture :
- **après chaque transaction d'écriture validée** : `db.transaction()` (`src/db/index.ts`) prévient l'abonné
  (`src/db/after-commit.ts`), regroupement sur 3 s, dans le contexte racine du serveur. Les échéances sont calculées par
  les chargements des écrans, qui lisent hors transaction : la réécriture suit donc la validation au lieu d'y prendre part ;
- **à chaque passage du planificateur** (10 min) : tâche « Tâches publiées » de `scheduledTasks` (serveur Next.js
  seulement), pour les échéances qui arrivent avec la date.

## 3. Requête de référence

Noms non qualifiés (schéma `vigie` sur le serveur commun). Testée par `test/integration/published-tasks-contract.test.ts`
(colonnes et types du contrat, lignes conformes à `rowProblems` de `norma/charte/ds/task-rules.ts`, aucune échéance de
santé) et gardée par `test/integration/published-columns-m18.test.ts` (`REFERENCE_QUERIES`).

<!-- requete-reference:debut pub_taches -->
```sql
SELECT 'vigie'::text            AS outil,
       t.task_id                AS tache_id,
       t.nature                 AS nature,
       t.type                   AS type,
       t.type_label             AS type_libelle,
       t.type_label_en          AS type_libelle_en,
       NULL::text               AS objet_ref,
       t.title                  AS titre,
       t.person_oid             AS personne_id,
       NULL::uuid               AS pour_le_compte_de,
       t.state                  AS etat,
       NULL::text               AS resultat,
       t.due_on                 AS echeance,
       t.priority               AS priorite,
       t.actions                AS actions,
       false                    AS decision_a_distance,
       t.sensitive              AS sensible,
       NULL::text               AS projet,
       t.site_code              AS site,
       NULL::text               AS filiale,
       t.link                   AS lien,
       t.version                AS version,
       t.created_at             AS cree_le,
       t.updated_at             AS maj_le
FROM published_tasks t
WHERE t.person_oid IS NOT NULL
```
<!-- requete-reference:fin -->

## 4. Points appliqués par défaut, à confirmer

1. Tâches = échéances par personne (responsables désignés seulement, jamais le repli sur le nom) ; les échéances vues par
   un rôle sans en être responsable (file du QHSE sur le site sélectionné) ne sont pas publiées.
2. Échéance disparue retirée de la projection, sans ligne `faite` pendant 30 jours : Vigie ne sait pas distinguer une
   échéance traitée d'une échéance réaffectée ou sortie de l'horizon.
3. Approbations : clés d'approbation des ordres de modification et décisions sur les demandes de modification ; les
   validations documentaires restent des tâches (la décision est prise dans Codex).
4. Phase 1 : `actions = {ouvrir}`, `decision_a_distance = false` ; l'API `/api/v1/taches/…` de Vigie (TA-12) viendra avec
   l'échange de jeton de Clavis.

## 5. Fichiers

`src/lib/rules/published-tasks.ts` (+ test), `src/lib/data/published-tasks.ts`, `src/db/after-commit.ts`,
`src/db/index.ts` (`wrapTransactions`), `src/db/scheduler.ts` (`publishedTasksTask`), `src/db/schema.ts`
(`publishedTasks`), `src/lib/state-keys.ts` (`TASK_*_CODES`), migration `drizzle/0036_published_tasks.sql`, tests
`test/integration/published-tasks-contract.test.ts`, `test/integration/published-columns-m18.test.ts`.

## 6. Demande à Matrix (brouillon, non envoyée — attend le « validé » du propriétaire)

> **Vigie → Matrix : publication `vigie.pub_taches` et lien de lecture (contrat taches-v1, Norma 2.4).**
> - Publication : créer `vigie.pub_taches` (`WITH (security_barrier)`, propriétaire `matrix_gestion`) d'après la requête de
>   référence de `docs/specs/taches-publiees.md` § 3 du dépôt Vigie (table `vigie.published_tasks`, migration 0036).
> - Lien : lecteur `matrix_app`, objet `vigie.pub_taches`, nature `lecture`, raison : réunion dans `matrix.pub_taches`
>   (Matrix#119, `infra/postgres/partage/97-matrix-taches.sql`).
> - Lien : lecteur `vigie_app`, objet `matrix.pub_taches` (et `matrix.pub_taches_sources`), nature `lecture`, raison :
>   « Mes tâches » et « Mes approbations » de toute la suite dans Vigie (phase 1, lecture).
> - Sans cette publication : les tâches de Vigie n'apparaissent dans aucun autre outil ; Vigie reste « source
>   indisponible » dans les « Mes tâches » des autres outils.
