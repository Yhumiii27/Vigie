import { describe, expect, it } from 'vitest';
import path from 'node:path';
import { ConfigError, entraMissing, isWithinDir, parseConfig, parseStorageConfig, secureCookies } from './env';

describe('parseConfig', () => {
  it('démonstration : PGlite, secret de QR code de repli, VIGIE_TODAY admis', () => {
    const c = parseConfig({ VIGIE_DEMO: '1', VIGIE_TODAY: '2026-10-09' });
    expect(c.demo).toBe(true);
    expect(c.today).toBe('2026-10-09');
    expect(c.databaseUrl).toBeNull();
    expect(c.reportSecret).toBeTruthy();
    expect(c.entra).toBeNull();
  });
  it('application Mac (VIGIE_DESKTOP=1) : démonstration, même sans VIGIE_DEMO', () => {
    expect(parseConfig({ VIGIE_DESKTOP: '1' }).demo).toBe(true);
    expect(() => parseConfig({ VIGIE_DESKTOP: '1', VIGIE_DEMO: '0' })).toThrow(/VIGIE_PUBLIC_URL/);
  });
  it('production : VIGIE_TODAY refusée, VIGIE_PUBLIC_URL obligatoire', () => {
    expect(() => parseConfig({ VIGIE_TODAY: '2026-10-09' })).toThrow(ConfigError);
    try {
      parseConfig({ VIGIE_TODAY: '2026-10-09' });
    } catch (e) {
      expect((e as ConfigError).problems.map((p) => p.split(' :')[0])).toEqual(['VIGIE_TODAY', 'VIGIE_PUBLIC_URL']);
    }
  });
  it('production complète : hôtes admis, Entra, groupes de sites', () => {
    const c = parseConfig({
      VIGIE_PUBLIC_URL: 'https://vigie.exemple.fr/', VIGIE_ALLOWED_HOSTS: 'Vigie.interne:8443',
      DATABASE_URL: 'postgres://vigie@db/vigie', ENTRA_TENANT_ID: 't', ENTRA_CLIENT_ID: 'c', ENTRA_CLIENT_SECRET: 's',
      VIGIE_SESSION_SECRET: 'x'.repeat(32), VIGIE_SITE_GROUPS: 'g1:site_a, g2:site_b', VIGIE_UPLOAD_KEY: 'ab'.repeat(32),
      VIGIE_CSE_GROUP: '3F2C1A00-0000-4000-8000-00000000000A',
    });
    expect(c.publicUrl).toBe('https://vigie.exemple.fr');
    expect(c.allowedHosts).toEqual(['vigie.interne:8443', 'vigie.exemple.fr']);
    expect(c.entra?.issuer).toBe('https://login.microsoftonline.com/t/v2.0');
    expect(c.siteGroups).toEqual([{ groupId: 'g1', siteId: 'site_a' }, { groupId: 'g2', siteId: 'site_b' }]);
    expect(c.cseGroup).toBe('3f2c1a00-0000-4000-8000-00000000000a');
    expect(c.uploadKey?.length).toBe(32);
    expect(c.reportSecret).toBeNull();
    expect(entraMissing(c)).toEqual([]);
  });
  it('valeurs invalides : une ligne par variable', () => {
    expect(() => parseConfig({ VIGIE_DEMO: 'peut-être', VIGIE_UPLOAD_KEY: 'court', ENTRA_TENANT_ID: 't' })).toThrow(/VIGIE_DEMO[\s\S]*VIGIE_UPLOAD_KEY[\s\S]*ENTRA_TENANT_ID/);
  });

  it('ENTRA_ISSUER : https, ou http vers un fournisseur local seulement ; Entra incomplet listé par entraMissing', () => {
    const base = { VIGIE_PUBLIC_URL: 'http://localhost:3291', ENTRA_TENANT_ID: 't', ENTRA_CLIENT_ID: 'c', ENTRA_CLIENT_SECRET: 's' };
    expect(parseConfig({ ...base, ENTRA_ISSUER: 'http://127.0.0.1:55480/t/v2.0/' }).entra?.issuer).toBe('http://127.0.0.1:55480/t/v2.0');
    expect(parseConfig({ ...base, ENTRA_ISSUER: 'https://login.microsoftonline.us/t/v2.0' }).entra?.issuer).toBe('https://login.microsoftonline.us/t/v2.0');
    expect(() => parseConfig({ ...base, ENTRA_ISSUER: 'http://idp.attaquant.example/t/v2.0' })).toThrow(/ENTRA_ISSUER/);
    expect(entraMissing(parseConfig(base))).toEqual(['VIGIE_SESSION_SECRET']);
    expect(entraMissing(parseConfig({ VIGIE_DEMO: '1' }))).toEqual(['ENTRA_TENANT_ID', 'ENTRA_CLIENT_ID', 'ENTRA_CLIENT_SECRET', 'VIGIE_SESSION_SECRET', 'VIGIE_PUBLIC_URL']);
  });

  it('connexion par Clavis : ENTRA_TENANT_ID facultative avec ENTRA_ISSUER ; droits lus dans Clavis sur demande', () => {
    const clavis = { VIGIE_PUBLIC_URL: 'https://vigie.exemple.fr', VIGIE_SESSION_SECRET: 'x'.repeat(32), ENTRA_ISSUER: 'https://clavis.exemple.fr', ENTRA_CLIENT_ID: 'vigie', ENTRA_CLIENT_SECRET: 's' };
    const c = parseConfig(clavis);
    expect(c.entra).toEqual({ tenantId: null, clientId: 'vigie', clientSecret: 's', issuer: 'https://clavis.exemple.fr' });
    expect(entraMissing(c)).toEqual([]);
    // Variable absente : comportement d'avant (rôles du jeton), relecture toutes les 60 s si elle est posée.
    expect([c.accessFromClavis, c.accessFromClavisSeconds]).toEqual([false, 60]);
    expect(parseConfig({ ...clavis, VIGIE_ACCESS_FROM_CLAVIS: 'on', VIGIE_ACCESS_FROM_CLAVIS_SECONDS: '0' })).toMatchObject({ accessFromClavis: true, accessFromClavisSeconds: 0 });
    expect(parseConfig({ ...clavis, VIGIE_ACCESS_FROM_CLAVIS: 'off' }).accessFromClavis).toBe(false);
    expect(parseConfig({ ...clavis, ENTRA_TENANT_ID: 'T-1' }).entra?.tenantId).toBe('T-1');
    // Tâches de toute la suite (Norma 2.4) : off hors démonstration, views sur demande, valeur inconnue refusée.
    expect(c.suiteTasks).toBe('off');
    expect(parseConfig({ ...clavis, VIGIE_SUITE_TASKS: 'views' }).suiteTasks).toBe('views');
    expect(() => parseConfig({ ...clavis, VIGIE_SUITE_TASKS: 'on' })).toThrow(/VIGIE_SUITE_TASKS : valeur attendue : off, simulation, views/);
    expect(() => parseConfig({ ...clavis, VIGIE_ACCESS_FROM_CLAVIS: 'oui' })).toThrow(/VIGIE_ACCESS_FROM_CLAVIS : valeur attendue : on/);
    expect(() => parseConfig({ ...clavis, VIGIE_ACCESS_FROM_CLAVIS_SECONDS: '7200' })).toThrow(/VIGIE_ACCESS_FROM_CLAVIS_SECONDS : au plus 3600/);
    expect(() => parseConfig({ ...clavis, VIGIE_ACCESS_FROM_CLAVIS_SECONDS: '-1' })).toThrow(/VIGIE_ACCESS_FROM_CLAVIS_SECONDS/);
    // Sans émetteur de remplacement, l'annuaire Entra reste à donner ; avec lui, identifiant et secret vont ensemble.
    expect(() => parseConfig({ ...clavis, ENTRA_ISSUER: '' })).toThrow(/ENTRA_TENANT_ID, ENTRA_CLIENT_ID et ENTRA_CLIENT_SECRET : à renseigner ensemble/);
    expect(() => parseConfig({ ...clavis, ENTRA_CLIENT_SECRET: '' })).toThrow(/ENTRA_TENANT_ID facultative avec ENTRA_ISSUER/);
  });

  it('secrets trop courts, adresse publique avec chemin, listes mal formées : refusés', () => {
    const problems = (env: Record<string, string>) => {
      try {
        parseConfig(env);
        return [];
      } catch (e) {
        return (e as ConfigError).problems.map((p) => p.split(' :')[0]);
      }
    };
    expect(problems({ VIGIE_DEMO: '1', VIGIE_SESSION_SECRET: 'court', VIGIE_REPORT_SECRET: 'court' })).toEqual(['VIGIE_SESSION_SECRET', 'VIGIE_REPORT_SECRET']);
    expect(problems({ VIGIE_PUBLIC_URL: 'https://vigie.exemple.fr/vigie' })).toEqual(['VIGIE_PUBLIC_URL']);
    expect(problems({ VIGIE_DEMO: '1', VIGIE_ALLOWED_HOSTS: 'https://vigie.exemple.fr/' })).toEqual(['VIGIE_ALLOWED_HOSTS']);
    expect(problems({ VIGIE_DEMO: '1', VIGIE_SITE_GROUPS: 'groupe-sans-site' })).toEqual(['VIGIE_SITE_GROUPS']);
    expect(problems({ VIGIE_DEMO: '1', VIGIE_CSE_GROUP: 'membres du CSE' })).toEqual(['VIGIE_CSE_GROUP']);
    expect(parseConfig({ VIGIE_DEMO: '1' }).cseGroup).toBeNull();
    expect(problems({ VIGIE_DEMO: '1', VIGIE_TODAY: '2026-02-30' })).toEqual(['VIGIE_TODAY']);
    expect(problems({ VIGIE_DEMO: '1', DATABASE_URL: 'mysql://db/vigie' })).toEqual(['DATABASE_URL']);
    expect(problems({ VIGIE_DEMO: '1', VIGIE_UPLOAD_KEY_PREVIOUS: 'ab'.repeat(32) })).toEqual(['VIGIE_UPLOAD_KEY_PREVIOUS']);
  });

  it('stockage : chemins absolus, base en mémoire, clé base64 ou hexadécimale ; scripts sans Entra ni adresse publique', () => {
    const key = Buffer.alloc(32, 7);
    const s = parseStorageConfig({ VIGIE_DATA_DIR: 'memory://', VIGIE_UPLOAD_DIR: 'donnees/pieces', VIGIE_UPLOAD_KEY: key.toString('base64'), VIGIE_BACKUP_BEFORE_MIGRATE: '0' });
    expect(s.dataDir).toBe('memory://');
    expect(s.uploadDir).toBe(path.resolve('donnees/pieces'));
    expect(path.isAbsolute(s.backupDir)).toBe(true);
    expect(s.uploadKey?.equals(key)).toBe(true);
    expect(s.backupBeforeMigrate).toBe(false);
    expect(parseStorageConfig({ VIGIE_UPLOAD_KEY: key.toString('hex') }).uploadKey?.equals(key)).toBe(true);
    expect(() => parseStorageConfig({ VIGIE_UPLOAD_KEY: Buffer.alloc(16).toString('base64') })).toThrow(/VIGIE_UPLOAD_KEY/);
  });

  it('stockage : pièces jointes et sauvegardes hors de VIGIE_DATA_DIR (vidé par la restauration PGlite)', () => {
    const problems = (env: Record<string, string>) => {
      try {
        parseStorageConfig(env);
        return [];
      } catch (err) {
        return (err as ConfigError).problems.map((p) => p.split(' : ')[0]);
      }
    };
    expect(problems({ VIGIE_DATA_DIR: '/data', VIGIE_UPLOAD_DIR: '/data/uploads', VIGIE_BACKUP_DIR: '/data/backups' })).toEqual(['VIGIE_UPLOAD_DIR', 'VIGIE_BACKUP_DIR']);
    expect(problems({ VIGIE_DATA_DIR: '/data/pglite', VIGIE_UPLOAD_DIR: '/data/pglite', VIGIE_BACKUP_DIR: '/data/backups' })).toEqual(['VIGIE_UPLOAD_DIR']);
    expect(problems({ VIGIE_DATA_DIR: 'donnees', VIGIE_BACKUP_DIR: 'donnees/sauvegardes/../../donnees/s' })).toEqual(['VIGIE_BACKUP_DIR']);
    expect(() => parseConfig({ VIGIE_DEMO: '1', VIGIE_DATA_DIR: '/data', VIGIE_UPLOAD_DIR: '/data/uploads' })).toThrow(/VIGIE_UPLOAD_DIR : à placer hors de VIGIE_DATA_DIR \(\/data\)/);
    // Dossiers voisins (image Docker, défauts), parent commun, nom proche ou base en mémoire : admis.
    expect(problems({ VIGIE_DATA_DIR: '/data/pglite', VIGIE_UPLOAD_DIR: '/data/uploads', VIGIE_BACKUP_DIR: '/data/backups' })).toEqual([]);
    expect(problems({})).toEqual([]);
    expect(problems({ VIGIE_DATA_DIR: '/data/pglite', VIGIE_UPLOAD_DIR: '/data', VIGIE_BACKUP_DIR: '/data/pglite-sauvegardes' })).toEqual([]);
    expect(problems({ VIGIE_DATA_DIR: '/data/pg', VIGIE_UPLOAD_DIR: '/data/pg..pieces' })).toEqual([]);
    expect(problems({ VIGIE_DATA_DIR: 'memory://', VIGIE_UPLOAD_DIR: '/data/uploads' })).toEqual([]);
    expect(isWithinDir('/data', '/data')).toBe(true);
    expect(isWithinDir('/data', '/data/a/b')).toBe(true);
    expect(isWithinDir('/data/a', '/data')).toBe(false);
    expect(isWithinDir('/data', '/data2')).toBe(false);
  });

  it('VIGIE_CODEX_URL : facultative, adresse de Codex sans paramètre (liens profonds des documents, lot 4 de M-02)', () => {
    expect(parseConfig({ VIGIE_DEMO: '1' }).codexUrl).toBeNull();
    expect(parseConfig({ VIGIE_DEMO: '1', VIGIE_CODEX_URL: 'https://codex.exemple.fr/' }).codexUrl).toBe('https://codex.exemple.fr');
    expect(parseConfig({ VIGIE_DEMO: '1', VIGIE_CODEX_URL: 'https://ged.exemple.fr/codex/' }).codexUrl).toBe('https://ged.exemple.fr/codex');
    const refused = (v: string) => {
      try {
        parseConfig({ VIGIE_DEMO: '1', VIGIE_CODEX_URL: v });
        return [];
      } catch (e) {
        return (e as ConfigError).problems.map((p) => p.split(' :')[0]);
      }
    };
    expect(refused('ftp://codex.exemple.fr')).toEqual(['VIGIE_CODEX_URL']);
    expect(refused('https://codex.exemple.fr/?x=1')).toEqual(['VIGIE_CODEX_URL']);
  });

  it('VIGIE_CODEX_WEBHOOK_TOKEN / _SECRET : facultatives, 32 caractères au moins, avec VIGIE_CODEX_URL (lot 5 de M-02)', () => {
    expect(parseConfig({ VIGIE_DEMO: '1' }).codexWebhook).toEqual({ token: null, secret: null });
    const token = 'j'.repeat(40);
    const secretValue = 's'.repeat(48);
    expect(parseConfig({ VIGIE_DEMO: '1', VIGIE_CODEX_URL: 'https://codex.exemple.fr', VIGIE_CODEX_WEBHOOK_TOKEN: token, VIGIE_CODEX_WEBHOOK_SECRET: secretValue }).codexWebhook)
      .toEqual({ token, secret: secretValue });
    const refused = (env: Record<string, string>) => {
      try {
        parseConfig({ VIGIE_DEMO: '1', ...env });
        return [];
      } catch (e) {
        return (e as ConfigError).problems.map((p) => p.split(' :')[0]);
      }
    };
    expect(refused({ VIGIE_CODEX_URL: 'https://codex.exemple.fr', VIGIE_CODEX_WEBHOOK_TOKEN: 'court' })).toEqual(['VIGIE_CODEX_WEBHOOK_TOKEN']);
    expect(refused({ VIGIE_CODEX_URL: 'https://codex.exemple.fr', VIGIE_CODEX_WEBHOOK_TOKEN: `${'a'.repeat(32)} b` })).toEqual(['VIGIE_CODEX_WEBHOOK_TOKEN']);
    expect(refused({ VIGIE_CODEX_WEBHOOK_SECRET: secretValue })).toEqual(['VIGIE_CODEX_URL']);
    // Message sans la valeur du secret (jamais écrite dans une erreur de configuration).
    try {
      parseConfig({ VIGIE_DEMO: '1', VIGIE_CODEX_URL: 'https://codex.exemple.fr', VIGIE_CODEX_WEBHOOK_SECRET: 'secret-trop-court' });
    } catch (e) {
      expect((e as ConfigError).message).not.toContain('secret-trop-court');
    }
  });

  it('VIGIE_PUBLIC_URL : https:// hors démonstration, http:// pour localhost seulement (SEC-05)', () => {
    expect(() => parseConfig({ VIGIE_PUBLIC_URL: 'http://vigie.interne' })).toThrow(/VIGIE_PUBLIC_URL : https:\/\/ obligatoire hors démonstration/);
    expect(parseConfig({ VIGIE_DEMO: '1', VIGIE_PUBLIC_URL: 'http://vigie.interne' }).publicUrl).toBe('http://vigie.interne');
    expect(parseConfig({ VIGIE_PUBLIC_URL: 'http://localhost:3291' }).publicUrl).toBe('http://localhost:3291');
    expect(parseConfig({ VIGIE_PUBLIC_URL: 'http://127.0.0.1' }).publicUrl).toBe('http://127.0.0.1');
    expect(parseConfig({ VIGIE_PUBLIC_URL: 'https://vigie.interne:8443' }).publicUrl).toBe('https://vigie.interne:8443');
  });

  it('VIGIE_EMAIL_DOMAINS : liste de domaines en minuscules, sans « @ » ni doublon ; vide par défaut', () => {
    expect(parseConfig({ VIGIE_DEMO: '1' }).emailDomains).toEqual([]);
    expect(parseConfig({ VIGIE_DEMO: '1', VIGIE_EMAIL_DOMAINS: '@ATRIUM.example, atrium.test,atrium.example' }).emailDomains).toEqual(['atrium.example', 'atrium.test']);
    for (const bad of ['a@b', 'https://x', 'atrium', ',']) {
      expect(() => parseConfig({ VIGIE_DEMO: '1', VIGIE_EMAIL_DOMAINS: bad })).toThrow(/VIGIE_EMAIL_DOMAINS : liste de noms de domaine attendue/);
    }
    // Facultative pour la configuration Entra : sans elle, seules les premières connexions sont refusées.
    expect(entraMissing(parseConfig({ VIGIE_PUBLIC_URL: 'https://vigie.exemple.fr', ENTRA_TENANT_ID: 't', ENTRA_CLIENT_ID: 'c', ENTRA_CLIENT_SECRET: 's', VIGIE_SESSION_SECRET: 'x'.repeat(32) }))).toEqual([]);
  });

  it('VIGIE_TRUSTED_PROXIES : entier de 1 à 10, 1 par défaut', () => {
    expect(parseConfig({ VIGIE_DEMO: '1' }).trustedProxies).toBe(1);
    expect(parseConfig({ VIGIE_DEMO: '1', VIGIE_TRUSTED_PROXIES: '2' }).trustedProxies).toBe(2);
    expect(() => parseConfig({ VIGIE_DEMO: '1', VIGIE_TRUSTED_PROXIES: '0' })).toThrow(/VIGIE_TRUSTED_PROXIES : entre 1 et 10/);
    expect(() => parseConfig({ VIGIE_DEMO: '1', VIGIE_TRUSTED_PROXIES: '11' })).toThrow(/VIGIE_TRUSTED_PROXIES : entre 1 et 10/);
    expect(() => parseConfig({ VIGIE_DEMO: '1', VIGIE_TRUSTED_PROXIES: 'deux' })).toThrow(/VIGIE_TRUSTED_PROXIES : nombre entier attendu \(1 par défaut\)$/m);
  });

  it('tâches planifiées et e-mails (PRD-12, ACT-33) : valeurs par défaut', () => {
    const demo = parseConfig({ VIGIE_DEMO: '1' });
    expect(demo).toMatchObject({ scheduler: true, mailTransport: 'fichier', mailFrom: 'Vigie <vigie@localhost>', reminderTime: { hour: 7, minute: 0 } });
    expect(demo.suiteTasks).toBe('simulation');
    expect(demo.mailDir).toBe(path.resolve('.data/mails'));
    // Hors démonstration : aucun e-mail tant que le compte d'envoi n'est pas branché (ACT-34).
    expect(parseConfig({ VIGIE_PUBLIC_URL: 'https://vigie.exemple.fr' }).mailTransport).toBe('aucun');
    const c = parseConfig({
      VIGIE_PUBLIC_URL: 'https://vigie.exemple.fr', VIGIE_SCHEDULER: '0', VIGIE_MAIL_TRANSPORT: 'fichier', VIGIE_MAIL_DIR: 'courriels',
      VIGIE_MAIL_FROM: 'Vigie QHSE <vigie@atrium.example>', VIGIE_REMINDER_TIME: '7:30',
    });
    expect(c).toMatchObject({ scheduler: false, mailTransport: 'fichier', mailDir: path.resolve('courriels'), mailFrom: 'Vigie QHSE <vigie@atrium.example>', reminderTime: { hour: 7, minute: 30 } });
    expect(parseConfig({ VIGIE_DEMO: '1', VIGIE_MAIL_TRANSPORT: 'aucun', VIGIE_MAIL_FROM: 'vigie@localhost', VIGIE_REMINDER_TIME: '23:59' }))
      .toMatchObject({ mailTransport: 'aucun', mailFrom: 'vigie@localhost', reminderTime: { hour: 23, minute: 59 } });
  });

  it('tâches planifiées et e-mails : valeurs invalides, dossier des e-mails hors de VIGIE_DATA_DIR', () => {
    const problems = (env: Record<string, string>) => {
      try {
        parseConfig({ VIGIE_DEMO: '1', ...env });
        return [];
      } catch (e) {
        return (e as ConfigError).problems;
      }
    };
    expect(problems({ VIGIE_SCHEDULER: 'parfois' })).toEqual(['VIGIE_SCHEDULER : valeur attendue : 1 ou 0']);
    expect(problems({ VIGIE_MAIL_TRANSPORT: 'smtp' })[0]).toMatch(/^VIGIE_MAIL_TRANSPORT : valeur attendue : fichier ou aucun/);
    for (const bad of ['24:00', '07:60', '0700', 'sept heures', '07:00:00']) {
      expect(problems({ VIGIE_REMINDER_TIME: bad }), bad).toEqual(['VIGIE_REMINDER_TIME : heure attendue au format HH:MM, de 00:00 à 23:59 (ex. 07:00)']);
    }
    for (const bad of ['Vigie', 'Vigie <vigie>', 'a b@c.fr', 'Vigie <vigie@atrium.example>\nBcc: x@y.fr', '"Vigie" <vigie@atrium.example>', '<>']) {
      expect(problems({ VIGIE_MAIL_FROM: bad }).map((p) => p.split(' :')[0]), bad).toEqual(['VIGIE_MAIL_FROM']);
    }
    expect(problems({ VIGIE_DATA_DIR: '/data', VIGIE_UPLOAD_DIR: '/srv/uploads', VIGIE_BACKUP_DIR: '/srv/backups', VIGIE_MAIL_DIR: '/data/mails' }))
      .toEqual(['VIGIE_MAIL_DIR : à placer hors de VIGIE_DATA_DIR (/data), dossier réservé à la base PGlite et vidé par sa restauration (ex. /data/mails).']);
    expect(problems({ VIGIE_DATA_DIR: '/data/db', VIGIE_MAIL_DIR: '/data/mails' })).toEqual([]);
    expect(problems({ VIGIE_DATA_DIR: 'memory://', VIGIE_MAIL_DIR: '/data/mails' })).toEqual([]);
  });

  it('cookies Secure dès que l’adresse publique est en HTTPS', () => {
    expect(secureCookies(parseConfig({ VIGIE_DEMO: '1' }))).toBe(false);
    expect(secureCookies(parseConfig({ VIGIE_DEMO: '1', VIGIE_PUBLIC_URL: 'http://localhost:3200' }))).toBe(false);
    expect(secureCookies(parseConfig({ VIGIE_PUBLIC_URL: 'https://vigie.exemple.fr' }))).toBe(true);
  });

  it('Matrix : rien par défaut ; adresse http(s) avec identifiants admise, autre valeur refusée', () => {
    expect(parseConfig({ VIGIE_DEMO: '1' }).matrix).toEqual({ url: null, token: null, declarationsDir: null, version: null });
    const c = parseConfig({ VIGIE_DEMO: '1', MATRIX_URL: 'https://moi:mdp@matrix.exemple.fr', MATRIX_TOKEN: ' jeton ', MATRIX_DECLARATIONS_DIR: '/tmp/decl', APP_VERSION: '1.2.3' });
    expect(c.matrix).toEqual({ url: 'https://moi:mdp@matrix.exemple.fr', token: 'jeton', declarationsDir: path.resolve('/tmp/decl'), version: '1.2.3' });
    expect(() => parseConfig({ VIGIE_DEMO: '1', MATRIX_URL: 'matrix.exemple.fr' })).toThrow(/MATRIX_URL : URL http\(s\) attendue/);
  });
});

describe('paquet 8 : journal, antivirus, plafonds de la lecture des scans', () => {
  it('valeurs par défaut', () => {
    const demo = parseConfig({ VIGIE_DEMO: '1' });
    expect(demo.log).toEqual({ level: 'info', format: 'texte' });
    expect(parseConfig({ VIGIE_PUBLIC_URL: 'https://vigie.exemple.fr' }).log).toEqual({ level: 'info', format: 'json' });
    expect(demo.clamav).toBeNull();
    expect(demo.aiLimits).toEqual({ dailyScansPerPerson: 20, monthlyTokens: 2_000_000 });
    expect(demo.aiScan).toEqual({ model: 'claude-opus-5-5', timeoutMs: 600_000 });
  });
  it('valeurs saisies', () => {
    const c = parseConfig({
      VIGIE_DEMO: '1', VIGIE_LOG_LEVEL: 'warn', VIGIE_LOG_FORMAT: 'json', VIGIE_CLAMAV: 'clamav:3310',
      VIGIE_AI_DAILY_SCANS: '5', VIGIE_AI_MONTHLY_TOKENS: '0',
    });
    expect(c.log).toEqual({ level: 'warn', format: 'json' });
    expect(c.clamav).toEqual({ host: 'clamav', port: 3310 });
    expect(c.aiLimits).toEqual({ dailyScansPerPerson: 5, monthlyTokens: 0 });
    expect(parseConfig({ VIGIE_DEMO: '1', VIGIE_CLAMAV: 'unix:/run/clamav/clamd.ctl' }).clamav).toEqual({ socket: '/run/clamav/clamd.ctl' });
    expect(parseConfig({ VIGIE_DEMO: '1', VIGIE_CLAMAV: '[::1]:3310' }).clamav).toEqual({ host: '::1', port: 3310 });
  });
  it('valeurs invalides : une ligne par variable', () => {
    try {
      parseConfig({ VIGIE_DEMO: '1', VIGIE_LOG_LEVEL: 'bavard', VIGIE_LOG_FORMAT: 'xml', VIGIE_CLAMAV: 'clamav', VIGIE_AI_DAILY_SCANS: '-1', VIGIE_AI_MONTHLY_TOKENS: 'beaucoup' });
      expect.unreachable();
    } catch (e) {
      expect((e as ConfigError).problems.map((p) => p.split(' :')[0])).toEqual(['VIGIE_LOG_LEVEL', 'VIGIE_LOG_FORMAT', 'VIGIE_CLAMAV', 'VIGIE_AI_DAILY_SCANS', 'VIGIE_AI_MONTHLY_TOKENS']);
    }
  });
});

describe('paquet 15 : appel de lecture des scans (INT-13)', () => {
  it('modèle et délai configurables', () => {
    expect(parseConfig({ VIGIE_DEMO: '1', VIGIE_AI_MODEL: 'claude-sonnet-5-5', VIGIE_AI_TIMEOUT: '1200' }).aiScan)
      .toEqual({ model: 'claude-sonnet-5-5', timeoutMs: 1_200_000 });
  });
  it('valeurs invalides : une ligne par variable', () => {
    try {
      parseConfig({ VIGIE_DEMO: '1', VIGIE_AI_MODEL: 'claude opus', VIGIE_AI_TIMEOUT: '10' });
      expect.unreachable();
    } catch (e) {
      expect((e as ConfigError).problems.map((p) => p.split(' :')[0])).toEqual(['VIGIE_AI_MODEL', 'VIGIE_AI_TIMEOUT']);
    }
    expect(() => parseConfig({ VIGIE_DEMO: '1', VIGIE_AI_TIMEOUT: '7200' })).toThrow(ConfigError);
  });
});
