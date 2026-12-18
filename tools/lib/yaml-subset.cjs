'use strict';
// Minimal YAML-subset parser for the Roblox creator-docs API reference files.
// Supports: block maps/lists, plain/quoted scalars (incl. multi-line), block scalars (| >),
// simple flow collections, comments. No anchors, tags or multi-documents.
// Validated against PyYAML on the full reference tree (tools/dev/compare-yaml.py).

const KEY = /^("(?:[^"\\]|\\.)*"|'[^']*'|[^\s'"#\[\]{}!&*|>%@`,-][^:]*?)\s*:(?:\s+(.*))?$/;

function indentOf(s) { return s.length - s.trimStart().length; }
function isBlank(s) { const t = s.trim(); return t === '' || t[0] === '#'; }
function isItem(t) { return t === '-' || t.startsWith('- '); }

function resolve(s) {
  if (s === '~' || /^(null|Null|NULL)$/.test(s)) return null;
  if (/^(true|True|TRUE)$/.test(s)) return true;
  if (/^(false|False|FALSE)$/.test(s)) return false;
  if (/^[-+]?\d+$/.test(s) && Math.abs(Number(s)) <= Number.MAX_SAFE_INTEGER) return Number(s);
  if (/^[-+]?(\d+\.\d*|\.\d+)([eE][-+]?\d+)?$/.test(s)) return Number(s);
  return s;
}

function unescapeDouble(s) {
  return s.replace(/\\(x[0-9a-fA-F]{2}|u[0-9a-fA-F]{4}|.)/g, (_, e) => {
    if (e[0] === 'x' || e[0] === 'u') return String.fromCharCode(parseInt(e.slice(1), 16));
    return ({ n: '\n', t: '\t', r: '\r', '0': '\0', '"': '"', '\\': '\\', '/': '/', ' ': ' ' })[e] ?? e;
  });
}

function parseYaml(text) {
  const L = text.replace(/\r\n?/g, '\n').split('\n');
  let i = 0;

  function skip() { while (i < L.length && isBlank(L[i])) i++; }

  function parseNode(minIndent) {
    skip();
    if (i >= L.length) return null;
    const ind = indentOf(L[i]);
    if (ind < minIndent) return null;
    const t = L[i].trim();
    if (isItem(t)) return parseList(ind);
    if (KEY.test(t)) return parseMap(ind);
    i++;
    return parseValue(t, ind - 1);
  }

  function parseMap(ind) {
    const o = {};
    for (;;) {
      skip();
      if (i >= L.length) break;
      const line = L[i];
      if (indentOf(line) !== ind) break;
      const t = line.trim();
      if (isItem(t)) break;
      const m = t.match(KEY);
      if (!m) break;
      let key = m[1];
      if (key[0] === '"') key = unescapeDouble(key.slice(1, -1));
      else if (key[0] === "'") key = key.slice(1, -1).replace(/''/g, "'");
      const rest = (m[2] ?? '').trim();
      i++;
      o[key] = parseValue(rest, ind);
    }
    return o;
  }

  function parseList(ind) {
    const a = [];
    for (;;) {
      skip();
      if (i >= L.length) break;
      const line = L[i];
      if (indentOf(line) !== ind) break;
      const t = line.trim();
      if (!isItem(t)) break;
      const rest = t === '-' ? '' : t.slice(2).trimStart();
      const contentInd = ind + (t.length - rest.length);
      if (rest === '' || rest[0] === '#') { i++; a.push(parseValue('', ind)); continue; }
      if (!/^["'\[{|>]/.test(rest) && KEY.test(rest)) {
        L[i] = ' '.repeat(contentInd) + rest;
        a.push(parseMap(contentInd));
      } else {
        i++;
        a.push(parseValue(rest, ind));
      }
    }
    return a;
  }

  // `rest` is the inline text after "key:" or "- "; i already points to the next line.
  function parseValue(rest, ind, standalone) {
    if (rest === '' || rest[0] === '#') {
      let j = i;
      while (j < L.length && isBlank(L[j])) j++;
      if (j >= L.length) return null;
      const ci = indentOf(L[j]);
      const ct = L[j].trim();
      if (ci > ind) { i = j; return parseNode(ci); }
      if (ci === ind && isItem(ct)) { i = j; return parseList(ind); }
      return null;
    }
    if (rest[0] === '|' || rest[0] === '>') return blockScalar(rest, ind);
    if (rest[0] === '"' || rest[0] === "'") return quoted(rest, ind);
    if (rest[0] === '[' || rest[0] === '{') return flow(rest);
    return plain(rest, ind);
  }

  function blockScalar(header, ind) {
    const style = header[0];
    const chomp = header.includes('-') ? 'strip' : header.includes('+') ? 'keep' : 'clip';
    const lines = [];
    let blockInd = null;
    while (i < L.length) {
      const line = L[i];
      if (line.trim() === '') { lines.push(''); i++; continue; }
      const li = indentOf(line);
      if (blockInd === null) { if (li <= ind) break; blockInd = li; }
      if (li < blockInd) break;
      lines.push(line.slice(blockInd));
      i++;
    }
    let trailing = 0;
    while (lines.length && lines[lines.length - 1] === '') { lines.pop(); trailing++; }
    let out = '';
    if (style === '|') out = lines.join('\n');
    else {
      let prevText = false;
      for (const line of lines) {
        if (line === '') { out += '\n'; prevText = false; continue; }
        const more = line[0] === ' ' || line[0] === '\t';
        if (prevText && !more) out += ' ';
        else if (prevText && more) out += '\n';
        out += line;
        prevText = true;
      }
    }
    if (lines.length === 0) return '';
    if (chomp === 'strip') return out;
    if (chomp === 'clip') return out + '\n';
    return out + '\n'.repeat(1 + trailing);
  }

  function quoted(rest, ind) {
    const q = rest[0];
    let buf = rest.slice(1);
    let out = '';
    for (;;) {
      let k = 0;
      let closed = false;
      while (k < buf.length) {
        const c = buf[k];
        if (q === '"' && c === '\\') { out += buf.slice(k, k + 2); k += 2; continue; }
        if (q === "'" && c === "'" && buf[k + 1] === "'") { out += "''"; k += 2; continue; }
        if (c === q) { closed = true; break; }
        out += c; k++;
      }
      if (closed) break;
      // continue on next line(s): newline folds to space, blank line to \n
      let blanks = 0;
      i++;
      while (i < L.length && L[i].trim() === '') { blanks++; i++; }
      if (i >= L.length) break;
      out = out.replace(/[ \t]+$/, '') + (blanks ? '\n'.repeat(blanks) : ' ');
      buf = L[i].trim();
    }
    return q === '"' ? unescapeDouble(out) : out.replace(/''/g, "'");
  }

  function flow(rest) {
    let s = rest;
    // join following lines if brackets are unbalanced
    const bal = x => (x.match(/[\[{]/g) || []).length - (x.match(/[\]}]/g) || []).length;
    while (bal(s) > 0 && i < L.length) { s += ' ' + L[i].trim(); i++; }
    s = s.replace(/\s+#.*$/, '').trim();
    try { return JSON.parse(s); } catch { /* fall through */ }
    const inner = s.slice(1, -1).trim();
    const parts = inner === '' ? [] : inner.split(/\s*,\s*/);
    const unq = v => (/^(["']).*\1$/.test(v) ? v.slice(1, -1) : resolve(v));
    if (s[0] === '[') return parts.map(unq);
    const o = {};
    for (const p of parts) { const k = p.indexOf(':'); o[p.slice(0, k).trim()] = unq(p.slice(k + 1).trim()); }
    return o;
  }

  function plain(rest, ind) {
    let s = rest.replace(/\s+#.*$/, '').trim();
    while (i < L.length && L[i].trim() !== '' && indentOf(L[i]) > ind && L[i].trim()[0] !== '#') {
      s += ' ' + L[i].trim().replace(/\s+#.*$/, '');
      i++;
    }
    return resolve(s);
  }

  const result = parseNode(0);
  return result;
}

module.exports = { parseYaml };
