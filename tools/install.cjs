#!/usr/bin/env node
'use strict';
// Copies one source of this vault into an ADD project at .atena/vault/research/<source>/ so `atena-add index/search` can use it.
// Preview by default; --apply writes. Never deletes anything. Node >= 20 built-ins only.
//
//   node tools/install.cjs --source roblox|godot <project> [--apply]

const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');

const REPO = path.resolve(__dirname, '..');
const args = process.argv.slice(2);
const si = args.indexOf('--source');
const source = si < 0 ? null : args[si + 1];
const project = args.find((a, i) => !a.startsWith('--') && i !== si + 1);
if (!source || !fs.existsSync(path.join(REPO, 'sources', source))) { console.error('usage: node tools/install.cjs --source <name> <project> [--apply]   (sources: ' + fs.readdirSync(path.join(REPO, 'sources')).join(', ') + ')'); process.exit(2); }
const ROOT = path.join(REPO, 'sources', source);
const apply = args.includes('--apply');
if (!project) { console.error('usage: node tools/install.cjs --source <name> <project> [--apply]'); process.exit(2); }
const proj = path.resolve(project);
if (!fs.existsSync(path.join(proj, '.atena'))) { console.error(`${proj} has no .atena/ — adopt ADD in that project first.`); process.exit(2); }

const dest = path.join(proj, '.atena', 'vault', 'research', source);
const manifest = JSON.parse(fs.readFileSync(path.join(ROOT, 'manifest.json'), 'utf8'));
const top = ['README.md', 'NOTICE.md', 'LICENSE', 'LICENSE-CODE', 'manifest.json'];
// Navigation maps and INDEX.md are for human readers (Obsidian); they would only add noise to ADD retrieval.
const files = [...manifest.files.filter(f => f.kind !== 'map').map(f => f.path), ...top].filter(p => fs.existsSync(path.join(ROOT, p)));
const sha = f => crypto.createHash('sha256').update(fs.readFileSync(f)).digest('hex');

let created = 0, same = 0, changed = 0;
const changedList = [];
for (const rel of files) {
  const from = path.join(ROOT, rel), to = path.join(dest, rel);
  if (!fs.existsSync(to)) created++;
  else if (sha(from) === sha(to)) same++;
  else { changed++; changedList.push(rel); }
  if (apply) { fs.mkdirSync(path.dirname(to), { recursive: true }); fs.copyFileSync(from, to); }
}
// files already at the destination that this vault does not own (e.g. hand edits or an older version)
const known = new Set(files);
let foreign = 0;
(function walk(d, base) {
  if (!fs.existsSync(d)) return;
  for (const e of fs.readdirSync(d, { withFileTypes: true })) {
    const p = path.join(d, e.name), r = base ? base + '/' + e.name : e.name;
    if (e.isDirectory()) walk(p, r); else if (!known.has(r)) foreign++;
  }
})(dest, '');

console.log(JSON.stringify({ mode: apply ? 'applied' : 'preview', destination: path.relative(proj, dest), files: files.length, created, unchanged: same, overwritten: changed, extraFilesLeftInPlace: foreign }, null, 1));
if (changedList.length && !apply) console.log('would overwrite (first 5): ' + changedList.slice(0, 5).join(', '));
if (!apply) console.log('Preview only. Re-run with --apply, then: atena-add index <project> --apply');
else console.log('Done. Next: atena-add index <project> --apply');
