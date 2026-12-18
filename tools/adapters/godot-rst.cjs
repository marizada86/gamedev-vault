'use strict';
// Adapter: pinned commit of godotengine/godot-docs (reStructuredText) -> Markdown pages + maps + manifest.
const fs = require('node:fs'), path = require('node:path');
const { sha256, blobReader, pool, loadTree } = require('../lib/upstream.cjs');
const { rstToMd, scanLabels } = require('../lib/rst-to-md.cjs');
const q = v => JSON.stringify(v);

module.exports = async function run({ ROOT, REPO, cfg, scopeName, opt }) {
  const scope = cfg.scopes[scopeName];
  const { repo, commit, pageBase, blobBase } = cfg.upstream;
  const cacheDir = path.resolve(REPO, opt('cache', '.cache'));
  const outDir = path.join(ROOT, 'docs');
  const getBlob = blobReader(repo, commit, cacheDir);
  const tree = await loadTree(repo, commit, cacheDir);
  const picked = tree.tree.filter(e => e.type === 'blob' && e.path.endsWith('.rst') && ((scope.prefixes || []).some(p => e.path.startsWith(p)) || (scope.files || []).includes(e.path))).sort((a, b) => (a.path < b.path ? -1 : 1));
  console.error(`scope=${scopeName} commit=${commit.slice(0, 10)} selected ${picked.length} .rst files`);
  const failures = [];
  const raw = new Map();
  await pool(picked, 12, async e => { try { raw.set(e.path, { e, buf: await getBlob(e) }); } catch (err) { failures.push(err.message); } });
  if (failures.length) { console.error('FAILURES:\n  ' + failures.slice(0, 20).join('\n  ')); process.exit(1); }

  const labels = new Map(), pages = new Map();
  for (const [p, { buf }] of raw) {
    const rel = 'docs/' + p.replace(/\.rst$/, '.md');
    const { labels: ls, title } = scanLabels(buf.toString('utf8'));
    pages.set(p.replace(/\.rst$/, ''), { rel, title: title || path.basename(p, '.rst') });
    for (const l of ls) if (!labels.has(l.label)) labels.set(l.label, { rel, title: title || path.basename(p, '.rst') });
  }

  const manifest = [], apiIndex = [], tutorials = [];
  fs.rmSync(outDir, { recursive: true, force: true });
  for (const [p, { e, buf }] of [...raw].sort((a, b) => (a[0] < b[0] ? -1 : 1))) {
    const rel = 'docs/' + p.replace(/\.rst$/, '.md');
    const isClass = p.startsWith('classes/');
    const body = rstToMd(buf.toString('utf8'), { labels, pages, fromRel: rel });
    const title = pages.get(p.replace(/\.rst$/, '')).title;
    const hasH1 = /^# /m.test(body);
    const page = p.replace(/\.rst$/, '').replace(/(^|\/)index$/, '$1');
    const lic = isClass ? cfg.licenseCode : cfg.licenseProse;
    const head = ['---', `title: ${q(title)}`, 'tags:', '  - godot', `  - godot/${isClass ? 'class' : 'manual'}`, 'roles:', ...cfg.roles.map(r => `  - ${r}`),
      `vault_kind: ${isClass ? 'api-reference' : 'guide'}`, `vault_source: ${repo}`, `vault_source_path: ${e.path}`, `vault_source_url: ${blobBase}${commit}/${e.path}`,
      `vault_page_url: ${pageBase}${page}${page && !page.endsWith('/') ? '.html' : ''}`, `vault_commit: ${commit}`, `vault_license: ${q(lic)}`, `vault_attribution: ${q(cfg.attribution)}`,
      `vault_retrieved: ${cfg.retrieved}`, `vault_upstream_sha256: ${sha256(buf)}`, 'vault_modified: "converted from reStructuredText to Markdown (text and code verbatim; Sphinx roles became links or code spans; images omitted)"',
      'vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Godot Foundation or the Godot Engine contributors."', '---', ''].join('\n');
    const text = head + (hasH1 ? '' : `# ${title}\n\n`) + body;
    const f = path.join(ROOT, rel); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, text);
    manifest.push({ path: rel, upstream: e.path, blob_sha1: e.sha, upstream_sha256: sha256(buf), output_sha256: sha256(Buffer.from(text)), kind: isClass ? 'api-reference' : 'guide', modified: true });
    if (isClass) { const m = body.replace(/^# .*\n/, '').split('\n').filter(l => l.trim() && !l.startsWith('**Inherits') && !l.startsWith('**Inherited')); apiIndex.push({ rel, name: title, summary: (m[0] || '').replace(/\s+/g, ' ').slice(0, 160) }); }
    else if (/^(getting_started|tutorials|engine_details)\//.test(p) && !/index$/.test(p)) tutorials.push({ rel, title });
  }
  // Generated navigation (not Godot content)
  const mapPaths = [];
  const mapFile = (title, intro, rows) => ['---', `title: ${q(title)}`, 'tags:', '  - godot', '  - godot/map', 'vault_kind: map', 'vault_status: "generated index; not Godot content"', '---', '', `# ${title}`, '', intro, '', ...rows, ''].join('\n');
  fs.rmSync(path.join(ROOT, 'maps'), { recursive: true, force: true }); fs.mkdirSync(path.join(ROOT, 'maps'), { recursive: true });
  const items = apiIndex.sort((a, b) => a.name.localeCompare(b.name, 'en'));
  const cmap = mapFile('Map: Godot classes (A–Z)', `${items.length} class pages. Generated; each line is the class and the first line of its brief description.`, items.map(x => `- [${x.name}](../${x.rel})${x.summary ? ' — ' + x.summary : ''}`));
  fs.writeFileSync(path.join(ROOT, 'maps/classes.md'), cmap); mapPaths.push(['maps/classes.md', cmap]);
  const idx = mapFile('Godot docs vault — start here', 'Unofficial snapshot of the Godot Engine documentation (see [NOTICE](NOTICE.md) and [README](README.md)). Filter the graph by the tags `godot/manual` and `godot/class`.', [
    '## Curated notes', '', '- [Read me first](curated/README.md)', '',
    '## Manual', '', '- [Introduction](docs/getting_started/introduction/index.md)', '- [First 2D game](docs/getting_started/first_2d_game/index.md)', '- [First 3D game](docs/getting_started/first_3d_game/index.md)', '- [GDScript reference](docs/tutorials/scripting/gdscript/gdscript_basics.md)', '- [Best practices](docs/tutorials/best_practices/index.md)', '- [Physics](docs/tutorials/physics/index.md)', '- [Networking](docs/tutorials/networking/index.md)', '- [Performance](docs/tutorials/performance/index.md)', '', '## Class reference', '', '- [Classes A–Z](maps/classes.md)', '']);
  fs.writeFileSync(path.join(ROOT, 'INDEX.md'), idx); mapPaths.push(['INDEX.md', idx]);
  for (const [p, body] of mapPaths) manifest.push({ path: p, upstream: null, blob_sha1: null, upstream_sha256: null, output_sha256: sha256(Buffer.from(body)), kind: 'map', modified: false });
  const curDir = path.join(ROOT, 'curated');
  if (fs.existsSync(curDir)) for (const n of fs.readdirSync(curDir).filter(x => x.endsWith('.md')).sort()) manifest.push({ path: 'curated/' + n, upstream: null, blob_sha1: null, upstream_sha256: null, output_sha256: sha256(fs.readFileSync(path.join(curDir, n))), kind: 'curated', modified: false });
  manifest.sort((a, b) => (a.path < b.path ? -1 : 1));
  fs.writeFileSync(path.join(ROOT, 'manifest.json'), JSON.stringify({ upstream: { repo, commit, studio_version: null }, retrieved: cfg.retrieved, scope: scopeName, license: `${cfg.licenseProse}; ${cfg.licenseCode}`, generator: 'tools/sync.cjs (adapter godot-rst)', file_count: manifest.length, files: manifest }, null, 2) + '\n');
  console.error(`wrote ${manifest.length} files`);
};
