'use strict';
// Shared helpers to read a pinned commit of a public GitHub repository, verifying every blob's Git SHA-1.
const fs = require('node:fs'), path = require('node:path'), crypto = require('node:crypto');
const sha1 = b => crypto.createHash('sha1').update(b).digest('hex');
const sha256 = b => crypto.createHash('sha256').update(b).digest('hex');
const gitBlobSha = b => sha1(Buffer.concat([Buffer.from(`blob ${b.length}\0`), b]));
const UA = { 'User-Agent': 'gamedev-vault-sync' };
async function getJson(url) { const r = await fetch(url, { headers: { ...UA, Accept: 'application/vnd.github+json' } }); if (!r.ok) throw new Error(`${url}: HTTP ${r.status}`); return r.json(); }
function blobReader(repo, commit, cacheDir) {
  return async function getBlob(entry) {
    const cached = path.join(cacheDir, commit, entry.path);
    if (fs.existsSync(cached)) { const b = fs.readFileSync(cached); if (gitBlobSha(b) === entry.sha) return b; }
    const url = `https://raw.githubusercontent.com/${repo}/${commit}/${entry.path}`;
    let lastErr;
    for (let attempt = 0; attempt < 4; attempt++) {
      try {
        const r = await fetch(url, { headers: UA }); if (!r.ok) throw new Error(`HTTP ${r.status}`);
        const b = Buffer.from(await r.arrayBuffer());
        if (gitBlobSha(b) !== entry.sha) throw new Error('blob SHA mismatch (possible LFS pointer or tampering)');
        fs.mkdirSync(path.dirname(cached), { recursive: true }); fs.writeFileSync(cached, b); return b;
      } catch (e) { lastErr = e; await new Promise(r => setTimeout(r, 400 * (attempt + 1))); }
    }
    throw new Error(`${entry.path}: ${lastErr.message}`);
  };
}
async function pool(items, n, fn) { const res = new Array(items.length); let next = 0; await Promise.all(Array.from({ length: n }, async () => { while (next < items.length) { const k = next++; res[k] = await fn(items[k], k); } })); return res; }
async function loadTree(repo, commit, cacheDir) {
  const f = path.join(cacheDir, commit, '_tree.json');
  if (fs.existsSync(f)) return JSON.parse(fs.readFileSync(f, 'utf8'));
  const t = await getJson(`https://api.github.com/repos/${repo}/git/trees/${commit}?recursive=1`);
  if (t.truncated) throw new Error('upstream tree truncated');
  fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, JSON.stringify(t)); return t;
}
module.exports = { sha1, sha256, gitBlobSha, getJson, blobReader, pool, loadTree };
