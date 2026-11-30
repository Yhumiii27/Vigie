import { readFileSync, writeFileSync } from 'node:fs';
import { LABEL_EN } from '../src/i18n/labels';
const rows = readFileSync('/tmp/claude-0/msgs2.tsv', 'utf8').trim().split('\n').map((l) => l.split('\t'));
const skip = /pp-import\/scan|src\/lib\/env\.ts|dashboard-cards|integration-labels|audit-report-pdf/;
const english = new Set(['Carrier receipt no.', 'No finding recorded for this audit.']);
const keep = rows.filter(([t, f]) => !f.split(',').every((x) => skip.test(x)) && !Object.hasOwn(LABEL_EN, t) && !/^Reprise des liens/.test(t) && !english.has(t));
writeFileSync('/tmp/claude-0/fr.txt', keep.map(([t]) => t).join('\n') + '\n');
writeFileSync('/tmp/claude-0/fr-files.tsv', keep.map((r) => r.join('\t')).join('\n') + '\n');
console.log(keep.length);
