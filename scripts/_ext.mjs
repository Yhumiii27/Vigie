import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
const files = (d) => readdirSync(d, { withFileTypes: true }).flatMap((e) => { const p = path.join(d, e.name); return e.isDirectory() ? files(p) : /\.tsx?$/.test(e.name) && !/\.test\.tsx?$/.test(e.name) ? [p] : []; });
const all = [...files('src/server'), ...files('src/lib')].filter((f) => !/help\.ts$|domain\.ts$/.test(f));
const RE = /(error:\s*|fail\([^,()]+,\s*|return\s+|throw new \w+\(\s*|message:\s*|\?\?\s*|\?\s*|:\s*|=\s*|\(\s*|,\s*)(['"])((?:\\.|(?!\2).){6,}?)\2/g;
const out = new Map();
for (const f of all) {
  const s = readFileSync(f, 'utf8');
  for (const m of s.matchAll(RE)) {
    const text = m[3].replace(/\\(['"])/g, '$1');
    if (!/^[A-ZÀ-ÜÉ«]/.test(text) || !/[.!?»]$/.test(text) || !/[a-zà-ü]/.test(text) || /\$\{/.test(text)) continue;
    if (/^[A-Z][a-z]+ [a-z]+ [a-z]+ (the|of|is|a) /.test(text)) continue;
    if (!out.has(text)) out.set(text, new Set());
    out.get(text).add(path.relative('.', f));
  }
}
const list = [...out.entries()].sort((a, b) => a[0].localeCompare(b[0], 'fr'));
writeFileSync(process.argv[2], list.map(([t, fs]) => `${t}\t${[...fs].join(',')}`).join('\n') + '\n');
console.log(list.length);
