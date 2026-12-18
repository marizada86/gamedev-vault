#!/usr/bin/env node
'use strict';
// Hygiene check for the vault tree. Exit code 1 on any ERROR. No dependencies.
const fs = require('node:fs'), path = require('node:path'), crypto = require('node:crypto');
const ROOT = path.resolve(__dirname, '..');
const m = JSON.parse(fs.readFileSync(path.join(ROOT, 'manifest.json'), 'utf8'));
const errors = [], warns = [];
const sha256 = b => crypto.createHash('sha256').update(b).digest('hex');
function walk(d) { return fs.existsSync(d) ? fs.readdirSync(d, { withFileTypes: true }).flatMap(e => e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]) : []; }
const rel = f => path.relative(ROOT, f).split(path.sep).join('/');

// 1. manifest <-> disk
const onDisk = new Set([...walk(path.join(ROOT, 'docs')), ...walk(path.join(ROOT, 'curated')), ...walk(path.join(ROOT, 'maps')), ...(fs.existsSync(path.join(ROOT, 'INDEX.md')) ? [path.join(ROOT, 'INDEX.md')] : [])].map(rel));
const inManifest = new Set(m.files.map(x => x.path));
for (const p of onDisk) if (!inManifest.has(p)) errors.push('on disk but not in manifest: ' + p);
for (const x of m.files) {
  if (!onDisk.has(x.path)) { errors.push('in manifest but missing: ' + x.path); continue; }
  if (sha256(fs.readFileSync(path.join(ROOT, x.path))) !== x.output_sha256) errors.push('hash mismatch (edited by hand?): ' + x.path);
}
// 2. frontmatter + required keys
const REQ_MIRROR = ['title', 'roles', 'vault_kind', 'vault_source_path', 'vault_source_url', 'vault_commit', 'vault_license', 'vault_upstream_sha256', 'vault_modified', 'vault_unofficial'];
for (const x of m.files) {
  const t = fs.readFileSync(path.join(ROOT, x.path), 'utf8');
  if (!t.startsWith('---\n')) { errors.push('no frontmatter: ' + x.path); continue; }
  const fm = t.slice(4, t.indexOf('\n---\n', 3));
  const need = x.kind === 'curated' ? ['title', 'roles', 'vault_kind', 'vault_status'] : x.kind === 'map' ? ['title', 'vault_kind'] : [...REQ_MIRROR, 'tags'];
  for (const k of need) if (!new RegExp('^' + k + ':', 'm').test(fm)) errors.push(`missing ${k}: ${x.path}`);
  if (x.kind !== 'curated' && x.kind !== 'map' && !fm.includes(m.upstream.commit)) errors.push('commit not pinned in frontmatter: ' + x.path);
  if (!/^# /m.test(t)) errors.push('no H1: ' + x.path);
}
// 3. privacy: no local paths, user names or account names in published files
const PRIV = /(D:\\|C:\\Users|\/c\/Users|gui-m|guimariz|marizverso|\.atena[\\/]state)/i;
// Names of the author's unpublished games and ids: allowed nowhere outside the mirrored upstream text.
const PRIV_OWN = /(abyss|nottgard|nottblox|nottcard|megablox|portifolio|\bdocas\b|3746209927|2123578635)/i;
const ALLOWED = /github\.com\/guimariz\/atena-driven-development/g; // public methodology repository, linked on purpose
const SKIP = new Set(['.git', '.cache', '.test-project', '.atena', 'node_modules']);
function walkAll(d) { return fs.readdirSync(d, { withFileTypes: true }).flatMap(e => SKIP.has(e.name) ? [] : e.isDirectory() ? walkAll(path.join(d, e.name)) : [path.join(d, e.name)]); }
const publishable = walkAll(ROOT).map(rel);
for (const p of publishable) {
  if (p === 'tools/check.cjs') continue;
  const txt = fs.readFileSync(path.join(ROOT, p), 'utf8');
  if (PRIV.test(txt.replace(ALLOWED, ''))) errors.push('private marker in: ' + p);
  if (!p.startsWith('docs/') && PRIV_OWN.test(txt)) errors.push('own-project marker in: ' + p);
}
const MUST = ['INDEX.md', 'README.md', 'NOTICE.md', 'LICENSE', 'LICENSE-CODE', 'LICENSE-TOOLS', 'manifest.json', 'vault.config.json'];
for (const p of MUST) if (!publishable.includes(p)) errors.push('required file missing: ' + p);
if (/Copyright \(c\) 2023 Roblox Corporation/.test(fs.readFileSync(path.join(ROOT, 'LICENSE-CODE'), 'utf8')) === false) errors.push('LICENSE-CODE is not the upstream text');
if (!/^Attribution 4\.0 International/.test(fs.readFileSync(path.join(ROOT, 'LICENSE'), 'utf8'))) errors.push('LICENSE is not CC BY 4.0');
// 4. links: curated must resolve fully; docs report unresolved count
let docLinks = 0, docMissing = 0;
for (const p of onDisk) {
  const t = fs.readFileSync(path.join(ROOT, p), 'utf8');
  for (const L of t.matchAll(/\]\((\.{1,2}\/[^)#\s]*)(#[^)]*)?\)/g)) {
    const tgt = path.normalize(path.join(path.dirname(path.join(ROOT, p)), L[1]));
    const ok = fs.existsSync(tgt);
    if (!p.startsWith('docs/')) { if (!ok) errors.push(`broken link in ${p}: ${L[1]}`); }
    else { docLinks++; if (!ok) docMissing++; }
  }
}
// 5. LFS pointers / binaries must not leak in
for (const p of onDisk) if (!p.endsWith('.md')) errors.push('non-markdown file: ' + p);
const kinds = {}; for (const x of m.files) kinds[x.kind] = (kinds[x.kind] || 0) + 1;
console.log(JSON.stringify({ commit: m.upstream.commit.slice(0, 10), files: m.files.length, publishableFiles: publishable.length, kinds, docRelativeLinks: docLinks, docLinksOutsideScope: docMissing, errors: errors.length }, null, 1));
for (const e of errors.slice(0, 40)) console.log('ERROR ' + e);
process.exit(errors.length ? 1 : 0);
