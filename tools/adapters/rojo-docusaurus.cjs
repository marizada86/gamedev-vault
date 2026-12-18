'use strict';
// Adapter: pinned commit of rojo-rbx/rojo.space (Docusaurus docs/, .md and .mdx) -> vault pages + INDEX + manifest.
// Text is kept verbatim except Docusaurus/JSX scaffolding (imports, Tabs, TabItem, Link, iframe) and local images.
const fs = require('node:fs'), path = require('node:path');
const { sha256, blobReader, pool, loadTree } = require('../lib/upstream.cjs');
const q = v => JSON.stringify(v);

function splitFm(text) {
  const t = text.replace(/\r\n/g, '\n');
  if (!t.startsWith('---\n')) return { fm: {}, body: t };
  const end = t.indexOf('\n---\n', 3), fm = {};
  for (const l of t.slice(4, end).split('\n')) { const m = /^([A-Za-z_]+):\s*(.*)$/.exec(l); if (m) fm[m[1]] = m[2].replace(/^"(.*)"$/, '$1'); }
  return { fm, body: t.slice(end + 5).replace(/^\n+/, '') };
}
function clean(body) {
  return body
    .replace(/^import .*;\s*$/gm, '')
    .replace(/<iframe[\s\S]*?<\/iframe>/g, '*(embedded video omitted)*')
    .replace(/<Link[^>]*?to="([^"]+)"[^>]*>([^<]*)<\/Link>/g, '[$2]($1)')
    .replace(/^<\/?Tabs[^>]*>\s*$/gm, '')
    .replace(/^<TabItem[^>]*label="([^"]+)"[^>]*>\s*$/gm, '**$1**\n')
    .replace(/^<\/TabItem>\s*$/gm, '')
    .replace(/!\[([^\]]*)\]\((?!https?:)[^)]*\)/g, '*(image omitted: $1)*')
    .replace(/\n{3,}/g, '\n\n').replace(/^\n+/, '');
}

module.exports = async function run({ ROOT, REPO, cfg, scopeName, opt }) {
  const scope = cfg.scopes[scopeName];
  const { repo, commit, pageBase, blobBase, contentRoot } = cfg.upstream;
  const cacheDir = path.resolve(REPO, opt('cache', '.cache'));
  const getBlob = blobReader(repo, commit, cacheDir);
  const tree = await loadTree(repo, commit, cacheDir);
  const picked = tree.tree.filter(e => e.type === 'blob' && scope.extensions.some(x => e.path.endsWith(x)) && scope.prefixes.some(p => e.path.startsWith(p))).sort((a, b) => (a.path < b.path ? -1 : 1));
  console.error(`scope=${scopeName} commit=${commit.slice(0, 10)} selected ${picked.length} files`);
  const failures = [], raw = [];
  await pool(picked, 8, async e => { try { raw.push({ e, buf: await getBlob(e) }); } catch (err) { failures.push(err.message); } });
  if (failures.length) { console.error('FAILURES:\n  ' + failures.slice(0, 20).join('\n  ')); process.exit(1); }
  raw.sort((a, b) => (a.e.path < b.e.path ? -1 : 1));

  fs.rmSync(path.join(ROOT, 'docs'), { recursive: true, force: true });
  const manifest = [], pages = [];
  for (const { e, buf } of raw) {
    const sub = e.path.slice(contentRoot.length).replace(/\.mdx?$/, '');
    const rel = `docs/${sub}.md`;
    const { fm, body: b0 } = splitFm(buf.toString('utf8'));
    const body = clean(b0), title = fm.title || sub;
    const pageUrl = fm.slug === '/' ? pageBase : `${pageBase}${sub}`;
    const head = ['---', `title: ${q(title)}`, 'tags:', '  - rojo', 'roles:', ...cfg.roles.map(r => `  - ${r}`), 'vault_kind: guide', `vault_source: ${repo}`, `vault_source_path: ${e.path}`,
      `vault_source_url: ${blobBase}${commit}/${e.path}`, `vault_page_url: ${pageUrl}`, `vault_commit: ${commit}`, `vault_license: ${q(cfg.licenseProse)}`, `vault_attribution: ${q(cfg.attribution)}`,
      `vault_retrieved: ${cfg.retrieved}`, `vault_upstream_sha256: ${sha256(buf)}`, 'vault_modified: "frontmatter replaced by provenance block; Docusaurus/JSX scaffolding (imports, tabs, embeds) removed or flattened; local images replaced by a marker; prose kept verbatim"',
      'vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by the Rojo project or its maintainers."', '---', ''].join('\n');
    const text = head + (/^# /m.test(body) ? '' : `# ${title}\n\n`) + body.replace(/\s*$/, '\n');
    const f = path.join(ROOT, rel); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, text);
    manifest.push({ path: rel, upstream: e.path, blob_sha1: e.sha, upstream_sha256: sha256(buf), output_sha256: sha256(Buffer.from(text)), kind: 'guide', modified: true });
    pages.push({ rel, title, pos: Number(fm.sidebar_position) || 99 });
  }
  const idx = ['---', 'title: "Rojo docs vault — start here"', 'tags:', '  - rojo', '  - rojo/map', 'vault_kind: map', 'vault_status: "generated index; not Rojo content"', '---', '', '# Rojo docs vault — start here', '',
    'Unofficial snapshot of the current Rojo documentation (see [NOTICE](NOTICE.md) and [README](README.md)).', '', '## Curated notes', '', '- [Read me first](curated/README.md)', '', '## Documentation', '', ...pages.map(x => `- [${x.title}](${x.rel})`), ''].join('\n');
  fs.writeFileSync(path.join(ROOT, 'INDEX.md'), idx);
  manifest.push({ path: 'INDEX.md', upstream: null, blob_sha1: null, upstream_sha256: null, output_sha256: sha256(Buffer.from(idx)), kind: 'map', modified: false });
  const curDir = path.join(ROOT, 'curated');
  if (fs.existsSync(curDir)) for (const n of fs.readdirSync(curDir).filter(x => x.endsWith('.md')).sort()) manifest.push({ path: 'curated/' + n, upstream: null, blob_sha1: null, upstream_sha256: null, output_sha256: sha256(fs.readFileSync(path.join(curDir, n))), kind: 'curated', modified: false });
  manifest.sort((a, b) => (a.path < b.path ? -1 : 1));
  fs.writeFileSync(path.join(ROOT, 'manifest.json'), JSON.stringify({ upstream: { repo, commit, studio_version: null }, retrieved: cfg.retrieved, scope: scopeName, license: cfg.licenseProse, generator: 'tools/sync.cjs (adapter rojo-docusaurus)', file_count: manifest.length, files: manifest }, null, 2) + '\n');
  console.error(`wrote ${manifest.length} files`);
};
