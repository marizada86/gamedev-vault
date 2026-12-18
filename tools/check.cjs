#!/usr/bin/env node
'use strict';
// Hygiene check for every source under sources/ plus repository-level files. Exit code 1 on any ERROR.
//   node tools/check.cjs [--source roblox|godot]
const fs = require('node:fs'), path = require('node:path'), crypto = require('node:crypto');
const REPO = path.resolve(__dirname, '..');
const k = process.argv.indexOf('--source');
const names = k < 0 ? fs.readdirSync(path.join(REPO, 'sources')).filter(n => fs.statSync(path.join(REPO, 'sources', n)).isDirectory()).sort() : [process.argv[k + 1]];
const errors = [];
const sha256 = b => crypto.createHash('sha256').update(b).digest('hex');
function walk(d) { return fs.existsSync(d) ? fs.readdirSync(d, { withFileTypes: true }).flatMap(e => e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]) : []; }
const LICENSE_CHECK = { roblox: [['LICENSE', /^Attribution 4\.0 International/, 'CC BY 4.0'], ['LICENSE-CODE', /Copyright \(c\) 2023 Roblox Corporation/, 'upstream MIT text']], luau: [['LICENSE', /^MIT License/, 'MIT text']], rojo: [['LICENSE', /Permission is hereby granted/, 'MIT text']], godot: [['LICENSE', /Attribution 3\.0 Unported/, 'CC BY 3.0'], ['LICENSE-CODE', /^MIT License|Permission is hereby granted/m, 'MIT text']] };
const summary = {};

for (const name of names) {
  const ROOT = path.join(REPO, 'sources', name);
  const tag = `[${name}] `;
  const m = JSON.parse(fs.readFileSync(path.join(ROOT, 'manifest.json'), 'utf8'));
  const rel = f => path.relative(ROOT, f).split(path.sep).join('/');
  const onDisk = new Set([...walk(path.join(ROOT, 'docs')), ...walk(path.join(ROOT, 'curated')), ...walk(path.join(ROOT, 'maps')), ...(fs.existsSync(path.join(ROOT, 'INDEX.md')) ? [path.join(ROOT, 'INDEX.md')] : [])].map(rel));
  const inManifest = new Set(m.files.map(x => x.path));
  for (const p of onDisk) if (!inManifest.has(p)) errors.push(tag + 'on disk but not in manifest: ' + p);
  for (const x of m.files) {
    if (!onDisk.has(x.path)) { errors.push(tag + 'in manifest but missing: ' + x.path); continue; }
    if (sha256(fs.readFileSync(path.join(ROOT, x.path))) !== x.output_sha256) errors.push(tag + 'hash mismatch (edited by hand?): ' + x.path);
  }
  const REQ = ['title', 'roles', 'vault_kind', 'vault_source_path', 'vault_source_url', 'vault_commit', 'vault_license', 'vault_upstream_sha256', 'vault_modified', 'vault_unofficial'];
  for (const x of m.files) {
    const t = fs.readFileSync(path.join(ROOT, x.path), 'utf8');
    if (!t.startsWith('---\n')) { errors.push(tag + 'no frontmatter: ' + x.path); continue; }
    const fm = t.slice(4, t.indexOf('\n---\n', 3));
    const need = x.kind === 'curated' ? ['title', 'roles', 'vault_kind', 'vault_status'] : x.kind === 'map' ? ['title', 'vault_kind'] : [...REQ, 'tags'];
    for (const key of need) if (!new RegExp('^' + key + ':', 'm').test(fm)) errors.push(`${tag}missing ${key}: ${x.path}`);
    if (x.kind !== 'curated' && x.kind !== 'map' && !fm.includes(m.upstream.commit)) errors.push(tag + 'commit not pinned in frontmatter: ' + x.path);
    if (!/^# /m.test(t)) errors.push(tag + 'no H1: ' + x.path);
  }
  for (const p of ['INDEX.md', 'README.md', 'NOTICE.md', 'LICENSE', ...(['luau', 'rojo'].includes(name) ? [] : ['LICENSE-CODE']), 'manifest.json', 'vault.config.json']) if (!fs.existsSync(path.join(ROOT, p))) errors.push(`${tag}required file missing: ${p}`);
  for (const [f, re, what] of LICENSE_CHECK[name] || []) if (fs.existsSync(path.join(ROOT, f)) && !re.test(fs.readFileSync(path.join(ROOT, f), 'utf8'))) errors.push(`${tag}${f} is not the ${what}`);
  let docLinks = 0, docMissing = 0;
  for (const p of onDisk) {
    const t = fs.readFileSync(path.join(ROOT, p), 'utf8');
    for (const L of t.matchAll(/\]\((\.{1,2}\/[^)#\s]*)(#[^)]*)?\)/g)) {
      const ok = fs.existsSync(path.normalize(path.join(path.dirname(path.join(ROOT, p)), L[1])));
      if (!p.startsWith('docs/')) { if (!ok) errors.push(`${tag}broken link in ${p}: ${L[1]}`); } else { docLinks++; if (!ok) docMissing++; }
    }
    if (!p.endsWith('.md')) errors.push(tag + 'non-markdown file: ' + p);
  }
  const kinds = {}; for (const x of m.files) kinds[x.kind] = (kinds[x.kind] || 0) + 1;
  summary[name] = { commit: m.upstream.commit.slice(0, 10), files: m.files.length, kinds, docRelativeLinks: docLinks, docLinksOutsideScope: docMissing };
}

// Repository-level: privacy markers and required files
const PRIV = /(D:\\|C:\\Users|\/c\/Users|gui-m|guimariz|marizverso|\.atena[\\/]state)/i;
const PRIV_OWN = /(abyss|nottgard|nottblox|nottcard|megablox|portifolio|\bdocas\b|3746209927|2123578635)/i;
const ALLOWED = /github\.com\/guimariz\/atena-driven-development/g;
const SKIP = new Set(['.git', '.cache', '.test-project', '.atena', 'node_modules']);
const walkAll = d => fs.readdirSync(d, { withFileTypes: true }).flatMap(e => SKIP.has(e.name) ? [] : e.isDirectory() ? walkAll(path.join(d, e.name)) : [path.join(d, e.name)]);
const all = walkAll(REPO).map(f => path.relative(REPO, f).split(path.sep).join('/'));
for (const p of all) {
  if (p === 'tools/check.cjs') continue;
  const txt = fs.readFileSync(path.join(REPO, p), 'utf8');
  if (PRIV.test(txt.replace(ALLOWED, '').replace(/C:\\Users\\<[^>]+>/g, ''))) errors.push('private marker in: ' + p);
  if (!/^sources\/[^/]+\/docs\//.test(p) && PRIV_OWN.test(txt)) errors.push('own-project marker in: ' + p);
}
for (const p of ['README.md', 'NOTICE.md', 'LICENSE-TOOLS', 'INDEX.md']) if (!all.includes(p)) errors.push('required repository file missing: ' + p);
console.log(JSON.stringify({ sources: summary, publishableFiles: all.length, errors: errors.length }, null, 1));
for (const e of errors.slice(0, 40)) console.log('ERROR ' + e);
process.exit(errors.length ? 1 : 0);
