'use strict';
// Adapter: pinned commit of luau-lang/site (Markdown with YAML frontmatter) -> vault pages + INDEX + manifest.
// Body text is kept verbatim; only the frontmatter is replaced by the vault's provenance block. .mdx, images and site code are not included.
const fs = require('node:fs'), path = require('node:path');
const { sha256, blobReader, pool, loadTree } = require('../lib/upstream.cjs');
const q = v => JSON.stringify(v);

function splitFm(text) {
  const t = text.replace(/\r\n/g, '\n');
  if (!t.startsWith('---\n')) return { fm: {}, body: t };
  const end = t.indexOf('\n---\n', 3);
  const raw = t.slice(4, end), fm = {};
  for (const l of raw.split('\n')) { const m = /^([A-Za-z_]+):\s*(.*)$/.exec(l); if (m) fm[m[1]] = m[2].replace(/^"(.*)"$/, '$1').replace(/^'(.*)'$/, '$1'); }
  return { fm, body: t.slice(end + 5).replace(/^\n+/, '') };
}

module.exports = async function run({ ROOT, REPO, cfg, scopeName, opt }) {
  const scope = cfg.scopes[scopeName];
  const { repo, commit, pageBase, blobBase, contentRoot } = cfg.upstream;
  const cacheDir = path.resolve(REPO, opt('cache', '.cache'));
  const getBlob = blobReader(repo, commit, cacheDir);
  const tree = await loadTree(repo, commit, cacheDir);
  const picked = tree.tree.filter(e => e.type === 'blob' && (scope.extensions || ['.md']).some(x => e.path.endsWith(x)) && scope.prefixes.some(p => e.path.startsWith(p))).sort((a, b) => (a.path < b.path ? -1 : 1));
  console.error(`scope=${scopeName} commit=${commit.slice(0, 10)} selected ${picked.length} files`);
  const failures = [], raw = [];
  await pool(picked, 8, async e => { try { raw.push({ e, buf: await getBlob(e) }); } catch (err) { failures.push(err.message); } });
  if (failures.length) { console.error('FAILURES:\n  ' + failures.slice(0, 20).join('\n  ')); process.exit(1); }
  raw.sort((a, b) => (a.e.path < b.e.path ? -1 : 1));

  fs.rmSync(path.join(ROOT, 'docs'), { recursive: true, force: true });
  const manifest = [], groups = { docs: [], news: [] };
  for (const { e, buf } of raw) {
    const sub = e.path.slice(contentRoot.length);              // docs/types/generics.md | news/2023-...md
    const kindDir = sub.split('/')[0];                          // docs | news
    const rel = 'docs/' + (kindDir === 'news' ? sub : sub.slice('docs/'.length));
    const parsed = splitFm(buf.toString('utf8')), fm = parsed.fm;
    // Local images cannot be mirrored: keep the alt text as a marker and unlink targets under /images/.
    const body = parsed.body
      .replace(/\[(!\[[^\]]*\]\([^)]*\))\]\(\/images\/[^)]*\)/g, '$1')
      .replace(/!\[([^\]]*)\]\((?!https?:)[^)]*\)/g, '*(image omitted: $1)*');
    const base = path.basename(e.path, '.md');
    const title = fm.title || base;
    const pageUrl = kindDir === 'news' ? `${pageBase}news/${base}` : `${pageBase}${(fm.slug || sub.slice('docs/'.length).replace(/\.md$/, '')).replace(/^\/+/, '')}`;
    const head = ['---', `title: ${q(title)}`, 'tags:', '  - luau', `  - luau/${kindDir === 'news' ? 'news' : 'docs'}`, 'roles:', ...cfg.roles.map(r => `  - ${r}`),
      `vault_kind: ${kindDir === 'news' ? 'news' : 'guide'}`, ...(fm.date ? [`vault_date: ${fm.date}`] : []), `vault_source: ${repo}`, `vault_source_path: ${e.path}`, `vault_source_url: ${blobBase}${commit}/${e.path}`,
      `vault_page_url: ${pageUrl}`, `vault_commit: ${commit}`, `vault_license: ${q(cfg.licenseProse)}`, `vault_attribution: ${q(cfg.attribution)}`,
      `vault_retrieved: ${cfg.retrieved}`, `vault_upstream_sha256: ${sha256(buf)}`, 'vault_modified: "frontmatter replaced by provenance block; body kept verbatim except local image links, replaced by an image-omitted marker"',
      'vault_unofficial: "Unofficial derivative; not affiliated with or endorsed by Roblox Corporation or the Luau project."', '---', ''].join('\n');
    const text = head + (/^# /m.test(body) ? '' : `# ${title}\n\n`) + body.replace(/\s*$/, '\n');
    const f = path.join(ROOT, rel); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, text);
    manifest.push({ path: rel, upstream: e.path, blob_sha1: e.sha, upstream_sha256: sha256(buf), output_sha256: sha256(Buffer.from(text)), kind: kindDir === 'news' ? 'news' : 'guide', modified: true });
    groups[kindDir === 'news' ? 'news' : 'docs'].push({ rel, title, fm });
  }
  const mapPaths = [];
  const lines = g => g.map(x => `- [${x.title}](${x.rel})`);
  const idx = ['---', 'title: "Luau docs vault — start here"', 'tags:', '  - luau', '  - luau/map', 'vault_kind: map', 'vault_status: "generated index; not Luau content"', '---', '', '# Luau docs vault — start here', '',
    'Unofficial snapshot of the Luau website content (see [NOTICE](NOTICE.md) and [README](README.md)).', '', '## Curated notes', '', '- [Read me first](curated/README.md)', '', '## Language documentation', '', ...lines(groups.docs), '', '## News (release recaps)', '', ...lines(groups.news.slice().reverse()), ''].join('\n');
  fs.writeFileSync(path.join(ROOT, 'INDEX.md'), idx); mapPaths.push(['INDEX.md', idx]);
  for (const [p, body] of mapPaths) manifest.push({ path: p, upstream: null, blob_sha1: null, upstream_sha256: null, output_sha256: sha256(Buffer.from(body)), kind: 'map', modified: false });
  const curDir = path.join(ROOT, 'curated');
  if (fs.existsSync(curDir)) for (const n of fs.readdirSync(curDir).filter(x => x.endsWith('.md')).sort()) manifest.push({ path: 'curated/' + n, upstream: null, blob_sha1: null, upstream_sha256: null, output_sha256: sha256(fs.readFileSync(path.join(curDir, n))), kind: 'curated', modified: false });
  manifest.sort((a, b) => (a.path < b.path ? -1 : 1));
  fs.writeFileSync(path.join(ROOT, 'manifest.json'), JSON.stringify({ upstream: { repo, commit, studio_version: null }, retrieved: cfg.retrieved, scope: scopeName, license: cfg.licenseProse, generator: 'tools/sync.cjs (adapter luau-md)', file_count: manifest.length, files: manifest }, null, 2) + '\n');
  console.error(`wrote ${manifest.length} files`);
};
