'use strict';
// Usage: node sources/godot/eval/run.cjs <test-project> <atena-add.cjs>
const { execFileSync } = require('node:child_process');
const fs = require('node:fs'), path = require('node:path');
const [proj, cli] = process.argv.slice(2);
const qs = JSON.parse(fs.readFileSync(path.join(__dirname, 'questions.json'), 'utf8'));
const prefix = '.atena/vault/research/godot/';
const rows = [];
for (const x of qs) {
  const out = JSON.parse(execFileSync('node', [cli, 'search', proj, x.q, '--top', '5', '--json'], { encoding: 'utf8' }));
  const paths = out.results.map(r => r.path.replace(prefix, '').replace(/^docs\//, ''));
  const rank = paths.findIndex(p => x.expect.includes(p));
  rows.push({ id: x.id, lang: x.lang, rank: rank < 0 ? null : rank + 1, top: paths.slice(0, 3), hint: !!out.hint });
}
for (const lang of ['en', 'pt']) {
  const r = rows.filter(x => x.lang === lang);
  const p3 = r.filter(x => x.rank && x.rank <= 3).length, p5 = r.filter(x => x.rank).length;
  console.log(`${lang}: n=${r.length} pass@3=${p3} (${Math.round(100 * p3 / r.length)}%) pass@5=${p5} (${Math.round(100 * p5 / r.length)}%)`);
}
for (const x of rows) console.log(`${x.id} rank=${x.rank ?? '-'} hint=${x.hint}${x.rank && x.rank <= 3 ? '' : '  top: ' + x.top.join(' | ')}`);
