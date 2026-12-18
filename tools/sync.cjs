#!/usr/bin/env node
'use strict';
// Deterministic extraction of a pinned commit of Roblox/creator-docs into a vault tree.
// Node >= 20 built-ins only. Reads public data over HTTPS; sends nothing from this machine.
//
//   node tools/sync.cjs --source roblox|godot --scope pilot [--out docs] [--cache .cache] [--no-write] [--dump parsed.json]
//
// Integrity: every downloaded blob is checked against the git blob SHA-1 of the pinned tree.

const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const { parseYaml } = require('./lib/yaml-subset.cjs');
const { renderApi } = require('./lib/api-to-md.cjs');

const REPO = path.resolve(__dirname, '..');
const sourceName = (() => { const k = process.argv.indexOf('--source'); return k < 0 ? 'roblox' : process.argv[k + 1]; })();
const ROOT = path.join(REPO, 'sources', sourceName);
const cfg = JSON.parse(fs.readFileSync(path.join(ROOT, 'vault.config.json'), 'utf8'));
const args = process.argv.slice(2);
const opt = (name, def) => { const k = args.indexOf('--' + name); return k < 0 ? def : (args[k + 1] && !args[k + 1].startsWith('--') ? args[k + 1] : true); };

const scopeName = opt('scope', 'pilot');
const scope = cfg.scopes[scopeName];
if (!scope) { console.error('Unknown scope: ' + scopeName); process.exit(2); }
const outDir = path.resolve(ROOT, opt('out', 'docs'));
if (cfg.adapter) { const run = require('./adapters/' + cfg.adapter + '.cjs'); run({ ROOT, REPO, cfg, scopeName, opt }).catch(e => { console.error(e.message); process.exit(1); }); return; }
const cacheDir = path.resolve(REPO, opt('cache', '.cache'));
const noWrite = opt('no-write', false) === true || scope.validateOnly === true;
const dumpFile = opt('dump', null);
const { repo, commit, contentRoot, pageBase, blobBase } = cfg.upstream;

const sha1 = b => crypto.createHash('sha1').update(b).digest('hex');
const sha256 = b => crypto.createHash('sha256').update(b).digest('hex');
const gitBlobSha = b => sha1(Buffer.concat([Buffer.from(`blob ${b.length}\0`), b]));

async function getJson(url) {
  const r = await fetch(url, { headers: { 'User-Agent': 'gamedev-vault-sync', Accept: 'application/vnd.github+json' } });
  if (!r.ok) throw new Error(`${url}: HTTP ${r.status}`);
  return r.json();
}

async function getBlob(entry) {
  const cached = path.join(cacheDir, commit, entry.path);
  if (fs.existsSync(cached)) {
    const b = fs.readFileSync(cached);
    if (gitBlobSha(b) === entry.sha) return b;
  }
  const url = `https://raw.githubusercontent.com/${repo}/${commit}/${entry.path}`;
  let lastErr;
  for (let attempt = 0; attempt < 4; attempt++) {
    try {
      const r = await fetch(url, { headers: { 'User-Agent': 'gamedev-vault-sync' } });
      if (!r.ok) throw new Error(`HTTP ${r.status}`);
      const b = Buffer.from(await r.arrayBuffer());
      if (gitBlobSha(b) !== entry.sha) throw new Error('blob SHA mismatch (possible LFS pointer or tampering)');
      fs.mkdirSync(path.dirname(cached), { recursive: true });
      fs.writeFileSync(cached, b);
      return b;
    } catch (e) { lastErr = e; await new Promise(r => setTimeout(r, 400 * (attempt + 1))); }
  }
  throw new Error(`${entry.path}: ${lastErr.message}`);
}

async function pool(items, n, fn) {
  const results = new Array(items.length);
  let next = 0;
  await Promise.all(Array.from({ length: n }, async () => {
    while (next < items.length) { const k = next++; results[k] = await fn(items[k], k); }
  }));
  return results;
}

function select(tree) {
  const want = new Set((scope.files || []).map(f => contentRoot + f));
  const picked = [];
  for (const e of tree) {
    if (e.type !== 'blob' || !e.path.startsWith(contentRoot)) continue;
    const rel = e.path.slice(contentRoot.length);
    if (rel.startsWith('assets/')) continue;
    if (/(^|\/)README\.md$/.test(rel)) continue; // contributor notes, not documentation pages
    if (!/\.(md|yaml)$/.test(rel)) continue;
    const byPrefix = (scope.prefixes || []).some(p => rel.startsWith(p));
    if (byPrefix || want.has(e.path)) picked.push(e);
  }
  const have = new Set(picked.map(e => e.path));
  const missing = [...want].filter(p => !have.has(p));
  return { picked: picked.sort((a, b) => (a.path < b.path ? -1 : 1)), missing };
}

function pageUrl(rel) {
  let p = rel.replace(/\.(md|yaml)$/, '');
  p = p.replace(/(^|\/)index$/, '');
  return pageBase + p;
}

const q = v => JSON.stringify(v);

function tagsFor(rel, kind) {
  if (kind === 'api-reference') { const d = rel.split('/')[2]; return ['roblox', `roblox/api/${({ classes: 'class', enums: 'enum', datatypes: 'datatype', libraries: 'library', globals: 'global' })[d] || 'other'}`]; }
  return rel.startsWith('videos/') ? ['roblox', 'roblox/video'] : ['roblox', 'roblox/guide'];
}

function vaultKeys(rel, e, blobBuf, kind, modified) {
  return [
    'tags:', ...tagsFor(rel, kind).map(t => `  - ${t}`),
    'roles:', ...cfg.roles.map(r => `  - ${r}`),
    `vault_kind: ${kind}`,
    `vault_source: ${repo}`,
    `vault_source_path: ${e.path}`,
    `vault_source_url: ${blobBase}${commit}/${e.path}`,
    `vault_page_url: ${pageUrl(rel)}`,
    `vault_commit: ${commit}`,
    `vault_license: ${q(cfg.license)}`,
    `vault_retrieved: ${cfg.retrieved}`,
    `vault_upstream_sha256: ${sha256(blobBuf)}`,
    `vault_modified: ${q(modified)}`,
    'vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox."',
  ];
}

function splitFrontmatter(text) {
  const t = text.replace(/\r\n?/g, '\n');
  if (!t.startsWith('---\n')) return { fm: null, body: t };
  const end = t.indexOf('\n---\n', 3);
  if (end < 0) return { fm: null, body: t };
  return { fm: t.slice(4, end), body: t.slice(end + 5) };
}

function titleOf(fm, fallback) {
  const m = fm && fm.match(/^title:\s*(.+)$/m);
  if (!m) return fallback;
  let v = m[1].trim();
  if (/^(["']).*\1$/.test(v)) v = v.slice(1, -1);
  return v;
}

function convertMarkdown(rel, e, buf) {
  const { fm, body } = splitFrontmatter(buf.toString('utf8'));
  if (fm && /^(roles|tags):/m.test(fm)) throw new Error(`${e.path}: upstream frontmatter already defines roles or tags`);
  const title = titleOf(fm, rel.replace(/\.md$/, ''));
  const hasH1 = /^\s*# /.test(body);
  const keys = vaultKeys(rel, e, buf, 'guide', hasH1 ? 'frontmatter keys added (vault_*, roles)' : 'frontmatter keys added (vault_*, roles); H1 title heading inserted');
  const head = ['---', ...(fm ? [fm.replace(/\n+$/, '')] : [`title: ${q(title)}`]), ...keys, '---', ''].join('\n');
  const h1 = hasH1 ? '' : `# ${title}\n\n`;
  return head + h1 + body.replace(/^\n+/, '');
}

function convertYaml(rel, e, buf, parsed) {
  const title = parsed && parsed.name ? String(parsed.name) : path.basename(rel, '.yaml');
  const keys = vaultKeys(rel, e, buf, 'api-reference', 'converted from YAML to Markdown (structure only; text fields verbatim)');
  return ['---', `title: ${q(title)}`, ...keys, '---', ''].join('\n') + renderApi(parsed);
}

const REF = /`((?:Class|Enum|Datatype|Library|Global)\.[A-Za-z0-9_.:()\-]+?)(?:\|([^`\n]*))?`/g;
const REFDIR = { Class: 'classes', Enum: 'enums', Datatype: 'datatypes', Library: 'libraries', Global: 'globals' };

// Roblox cross-reference tokens (`Class.X`, `Enum.X.Y|label`) are rendered as links on the official site.
// Here they become relative Markdown links when the target page exists in this vault. <img> tags and local image
// links point at files that are not included; they become a short text placeholder.
function linkify(text, fromRel, has) {
  const fromDir = path.posix.dirname(fromRel);
  const lines = text.split('\n');
  const out = [];
  let fmDone = lines[0] !== '---';
  let fence = false;
  for (const line of lines) {
    if (!fmDone) { out.push(line); if (line === '---' && out.length > 1) fmDone = true; continue; }
    if (/^\s*(```|~~~)/.test(line)) { fence = !fence; out.push(line); continue; }
    if (fence) { out.push(line); continue; }
    let l = line.replace(REF, (m, token, label, off, str) => {
      if (str[off - 1] === '[' && str.slice(off + m.length, off + m.length + 2) === '](') return m;
      const mm = token.match(/^(Class|Enum|Datatype|Library|Global)\.([A-Za-z0-9_]+)/);
      const target = `reference/engine/${REFDIR[mm[1]]}/${mm[2]}.md`;
      if (!has.has(target)) return m;
      const shown = label !== undefined && label !== '' ? label : token;
      return `[\`${shown}\`](${path.posix.relative(fromDir, target)})`;
    });
    l = l.replace(/<img\b[^>]*>/g, tag => { const a = tag.match(/\balt=(?:"([^"]*)"|'([^']*)')/); const alt = a ? (a[1] || a[2] || '').trim() : ''; return `*[image not included${alt ? ': ' + alt : ''}]*`; });
    l = l.replace(/!\[([^\]]*)\]\((?!https?:)[^)]*\)/g, (m, alt) => `*[image not included${alt ? ': ' + alt : ''}]*`);
    out.push(l);
  }
  return out.join('\n');
}

function firstSentence(v) {
  const s = String(v || '').replace(/\s+/g, ' ').trim();
  const m = s.match(/^(.{20,200}?[.!?])(\s|$)/);
  return m ? m[1] : s.slice(0, 160);
}

function mapFile(title, intro, rows) {
  return ['---', `title: ${q(title)}`, 'tags:', '  - roblox', '  - roblox/map', 'vault_kind: map', 'vault_status: "generated index; not Roblox content"', '---', '', `# ${title}`, '', intro, '', ...rows, ''].join('\n');
}

(async () => {
  console.error(`scope=${scopeName} commit=${commit.slice(0, 10)} out=${noWrite ? '(none)' : path.relative(ROOT, outDir)}`);
  const treeUrl = `https://api.github.com/repos/${repo}/git/trees/${commit}?recursive=1`;
  const treeCache = path.join(cacheDir, commit, '_tree.json');
  let tree;
  if (fs.existsSync(treeCache)) tree = JSON.parse(fs.readFileSync(treeCache, 'utf8'));
  else {
    tree = await getJson(treeUrl);
    if (tree.truncated) throw new Error('upstream tree truncated');
    fs.mkdirSync(path.dirname(treeCache), { recursive: true });
    fs.writeFileSync(treeCache, JSON.stringify(tree));
  }
  const { picked, missing } = select(tree.tree);
  if (missing.length) { console.error('MISSING from pinned tree:\n  ' + missing.join('\n  ')); process.exitCode = 3; }
  console.error(`selected ${picked.length} files`);

  const parsedDump = {};
  const failures = [];
  const manifest = [];
  const outputs = new Map();
  const apiIndex = [];

  await pool(picked, 12, async e => {
    const rel = e.path.slice(contentRoot.length);
    let buf;
    try { buf = await getBlob(e); } catch (err) { failures.push(err.message); return; }
    try {
      if (rel.endsWith('.yaml')) {
        const parsed = parseYaml(buf.toString('utf8'));
        if (dumpFile) parsedDump[rel] = parsed;
        if (noWrite) { renderApi(parsed); return; }
        const outRel = rel.replace(/\.yaml$/, '.md');
        const text = convertYaml(rel, e, buf, parsed);
        outputs.set(outRel, { text, e, buf, kind: 'api-reference' });
        apiIndex.push({ rel: outRel, name: parsed && parsed.name ? String(parsed.name) : path.basename(rel, '.yaml'), summary: parsed && parsed.summary });
      } else {
        if (noWrite) return;
        const text = convertMarkdown(rel, e, buf);
        outputs.set(rel, { text, e, buf, kind: 'guide' });
      }
    } catch (err) { failures.push(`${e.path}: ${err.message}`); }
  });

  if (dumpFile) fs.writeFileSync(path.resolve(ROOT, dumpFile), JSON.stringify(parsedDump));
  if (failures.length) { console.error(`FAILURES (${failures.length}):\n  ` + failures.slice(0, 20).join('\n  ')); process.exitCode = 1; }

  if (!noWrite && !failures.length) {
    const has = new Set(outputs.keys());
    fs.rmSync(outDir, { recursive: true, force: true });
    for (const [rel, o] of [...outputs].sort((a, b) => (a[0] < b[0] ? -1 : 1))) {
      const text = linkify(o.text, rel, has);
      const f = path.join(outDir, rel);
      fs.mkdirSync(path.dirname(f), { recursive: true });
      fs.writeFileSync(f, text);
      manifest.push({ path: 'docs/' + rel, upstream: o.e.path, blob_sha1: o.e.sha, upstream_sha256: sha256(o.buf), output_sha256: sha256(Buffer.from(text)), kind: o.kind, modified: true });
    }
    // Generated navigation maps (not Roblox content): A-Z lists with the first sentence of each summary.
    const mapsDir = path.join(ROOT, 'maps');
    fs.rmSync(mapsDir, { recursive: true, force: true });
    fs.mkdirSync(mapsDir, { recursive: true });
    const groups = [['classes', 'Classes'], ['enums', 'Enums'], ['datatypes', 'Datatypes'], ['libraries', 'Libraries'], ['globals', 'Globals']];
    const mapPaths = [];
    for (const [dir, label] of groups) {
      const items = apiIndex.filter(x => x.rel.startsWith(`reference/engine/${dir}/`)).sort((a, b) => a.name.localeCompare(b.name, 'en'));
      if (!items.length) continue;
      const rows = items.map(x => `- [${x.name}](../docs/${x.rel})${x.summary ? ' — ' + firstSentence(x.summary) : ''}`);
      const body = mapFile(`Map: engine ${label.toLowerCase()} (A–Z)`, `${items.length} pages. Generated from the mirrored API pages; each line is the page title and the first sentence of its summary.`, rows);
      fs.writeFileSync(path.join(mapsDir, dir + '.md'), body);
      mapPaths.push(['maps/' + dir + '.md', body]);
    }
    const idx = mapFile('Roblox docs vault — start here', 'Unofficial snapshot of the Roblox Creator Documentation (see [NOTICE](NOTICE.md) and [README](README.md)). Open the notes below; the graph view is more useful when filtered by the tags `roblox/guide`, `roblox/api/class` and `roblox/video`.', [
      '## Curated notes (written for this vault)', '',
      '- [Read me first](curated/README.md)', '- [Glossary PT → EN](curated/glossario-pt-en.md)',
      '- [Map: client, server and security](curated/mapa-cliente-servidor-e-seguranca.md)', '- [Map: data and persistence](curated/mapa-dados-e-persistencia.md)',
      ...fs.readdirSync(path.join(ROOT, 'curated')).filter(n => n.startsWith('licoes-')).sort().map(n => { const t = (fs.readFileSync(path.join(ROOT, 'curated', n), 'utf8').match(/^title:\s*"?(.+?)"?\s*$/m) || [])[1] || n; return `- [${t}](curated/${n})`; }), '',
      '## Guides', '',
      '- [Scripting](docs/scripting/index.md) · [Script locations](docs/scripting/locations.md) · [Events](docs/scripting/events/index.md) · [Security](docs/scripting/security/security-tactics.md)',
      '- [Luau](docs/luau/index.md)', '- [Data stores](docs/cloud-services/data-stores/index.md)', '- [Performance optimization](docs/performance-optimization/index.md)', '- [Get started](docs/get-started/index.md)', '- [Video captions](docs/videos/index.md)', '',
      '## API reference (generated maps)', '',
      ...groups.filter(([d]) => mapPaths.some(p => p[0] === 'maps/' + d + '.md')).map(([d, l]) => `- [Engine ${l.toLowerCase()}](maps/${d}.md)`), '',
    ]);
    fs.writeFileSync(path.join(ROOT, 'INDEX.md'), idx);
    mapPaths.push(['INDEX.md', idx]);
    for (const [p, body] of mapPaths) manifest.push({ path: p, upstream: null, blob_sha1: null, upstream_sha256: null, output_sha256: sha256(Buffer.from(body)), kind: 'map', modified: false });
    const studio = tree.tree.find(x => x.path === contentRoot + 'reference/engine/STUDIO_VERSION');
    let studioVersion = null;
    if (studio) studioVersion = (await getBlob(studio)).toString('utf8').trim();
    const curDir = path.join(ROOT, 'curated');
    if (fs.existsSync(curDir)) for (const n of fs.readdirSync(curDir).filter(x => x.endsWith('.md')).sort()) {
      const b = fs.readFileSync(path.join(curDir, n));
      manifest.push({ path: 'curated/' + n, upstream: null, blob_sha1: null, upstream_sha256: null, output_sha256: sha256(b), kind: 'curated', modified: false });
    }
    manifest.sort((a, b) => (a.path < b.path ? -1 : 1));
    const m = { upstream: { repo, commit, studio_version: studioVersion }, retrieved: cfg.retrieved, scope: scopeName, license: cfg.license, generator: 'tools/sync.cjs', file_count: manifest.length, files: manifest };
    fs.writeFileSync(path.join(ROOT, 'manifest.json'), JSON.stringify(m, null, 2) + '\n');
    console.error(`wrote ${manifest.length} files, studio_version=${studioVersion}`);
  }
})().catch(e => { console.error(e.message); process.exit(1); });
