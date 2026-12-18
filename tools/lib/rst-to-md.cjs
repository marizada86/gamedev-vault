'use strict';
// Small reStructuredText -> Markdown converter for the Sphinx dialect used by godot-docs.
// Covers what that corpus uses (titles, literal/code blocks, admonitions, grid tables, :ref:/:doc: roles,
// external links). Anything it does not understand is kept as text or dropped with its block; code is never altered.
const path = require('node:path');

const UNDER = /^([=\-~^"'`#*+<>_.:])\1{2,}\s*$/;
const ADMON = { note: 'Note', warning: 'Warning', tip: 'Tip', important: 'Important', seealso: 'See also', danger: 'Danger', caution: 'Caution', attention: 'Attention', hint: 'Hint', error: 'Error' };
const indentOf = l => l.match(/^ */)[0].length;
const dedent = ls => { const nz = ls.filter(l => l.trim()); const n = nz.length ? Math.min(...nz.map(indentOf)) : 0; return ls.map(l => l.slice(Math.min(n, indentOf(l)))); };

// Pass 1: labels (`.. _label:`) and the title that follows each, to resolve :ref: roles across pages.
function scanLabels(text) {
  const lines = text.replace(/\r\n?/g, '\n').split('\n');
  const labels = []; let title = null;
  for (let i = 0; i < lines.length; i++) {
    const m = lines[i].match(/^\.\. _([^:]+):\s*$/);
    if (m) labels.push({ label: m[1].trim().toLowerCase(), title: null });
    if (!title && lines[i].trim() && i + 1 < lines.length && UNDER.test(lines[i + 1]) && !UNDER.test(lines[i])) title = lines[i].trim();
  }
  let first = null;
  for (let i = 0; i < lines.length; i++) if (lines[i].trim() && i + 1 < lines.length && UNDER.test(lines[i + 1]) && !UNDER.test(lines[i])) { first = lines[i].trim(); break; }
  return { labels, title: first };
}

function inline(s, ctx) {
  const codes = [];
  s = s.replace(/``([^`]+?)``/g, (m, c) => { codes.push(c); return `\u0000${codes.length - 1}\u0000`; });
  s = s.replace(/\\ /g, '').replace(/\\([*`_])/g, '$1');
  const link = (target, label) => {
    const t = ctx.labels.get(String(target).trim().toLowerCase());
    if (!t) return label ? '`' + label.replace(/`/g, '') + '`' : null;
    const href = path.posix.relative(path.posix.dirname(ctx.fromRel), t.rel);
    return `[${(label || t.title || target).replace(/\s+/g, ' ')}](${href})`;
  };
  s = s.replace(/:ref:`([^`<]*?)\s*<([^>`]+)>`/g, (m, text, label) => link(label, text.trim()) || '`' + (text.trim() || label) + '`');
  s = s.replace(/:ref:`([^`<>]+)`/g, (m, label) => link(label, null) || '`' + label + '`');
  s = s.replace(/:doc:`([^`<]*?)\s*<([^>`]+)>`/g, (m, text, p) => docLink(p, text.trim(), ctx) || '`' + (text.trim() || p) + '`');
  s = s.replace(/:doc:`([^`<>]+)`/g, (m, p) => docLink(p, null, ctx) || '`' + p + '`');
  s = s.replace(/:abbr:`([^`]+)`/g, '$1');
  s = s.replace(/:[a-z]+:`([^`]+)`/g, (m, c) => '`' + c.replace(/\s*<[^>]*>$/, '') + '`');
  s = s.replace(/`([^`<]+?)\s*<([^>`\s]+)>`_{1,2}/g, (m, t, u) => `[${t.replace(/\s+/g, ' ').trim()}](${u})`);
  s = s.replace(/`([^`<>]+)`_{1,2}(?!\w)/g, '$1');
  return s.replace(/\u0000(\d+)\u0000/g, (m, k) => '`' + codes[+k] + '`');
}
function docLink(p, text, ctx) {
  let target = p.trim();
  target = target.startsWith('/') ? target.slice(1) : path.posix.join(path.posix.dirname(ctx.fromRel.replace(/^docs\//, '')), target);
  target = target.replace(/\.rst$/, '').replace(/^\.\//, '');
  const t = ctx.pages.get(target);
  if (!t) return null;
  return `[${(text || t.title || target)}](${path.posix.relative(path.posix.dirname(ctx.fromRel), t.rel)})`;
}

function grid(ls, ctx) {
  const seps = []; ls.forEach((l, i) => { if (/^\+[-=+]+\+\s*$/.test(l.trim())) seps.push(i); });
  if (seps.length < 2) return ls.map(l => '    ' + l);
  const cols = []; const sep = ls[seps[0]].trim();
  for (let k = 0; k < sep.length; k++) if (sep[k] === '+') cols.push(k);
  const rows = []; let headerAfter = -1;
  for (let a = 0; a + 1 < seps.length; a++) {
    const cells = new Array(cols.length - 1).fill('');
    for (let i = seps[a] + 1; i < seps[a + 1]; i++) for (let c = 0; c + 1 < cols.length; c++) cells[c] += ' ' + (ls[i].trim().slice(cols[c], cols[c + 1] + 1) || '').replace(/^\||\|$/g, '').trim();
    rows.push(cells.map(x => inline(x.trim(), ctx).replace(/\|/g, '\\|')));
    if (/=/.test(ls[seps[a + 1]])) headerAfter = rows.length - 1;
  }
  const head = rows[0];
  const body = rows.slice(1);
  return [`| ${head.join(' | ')} |`, `| ${head.map(() => '---').join(' | ')} |`, ...body.map(r => `| ${r.join(' | ')} |`)];
}

function convert(lines, ctx, state) {
  state = state || { sections: new Map(), top: true };
  const out = []; let i = 0; let literalNext = false;
  const emitBlock = (body, lang) => { out.push('```' + (lang || ''), ...dedent(body).map(l => l.replace(/\s+$/, '')), '```'); };
  const takeIndented = start => { let j = start; const blk = []; while (j < lines.length && (!lines[j].trim() || indentOf(lines[j]) > 0)) { blk.push(lines[j]); j++; } while (blk.length && !blk[blk.length - 1].trim()) blk.pop(); return { blk, next: j }; };
  while (i < lines.length) {
    const line = lines[i];
    if (!line.trim()) { out.push(''); i++; continue; }
    // field list at top (":github_url: hide")
    if (/^:[A-Za-z_]+:( .*)?$/.test(line) && !out.some(l => l.trim())) { i++; continue; }
    // explicit markup
    if (/^\.\. /.test(line) || line === '..') {
      const dm = line.match(/^\.\. ([A-Za-z-]+)::\s*(.*)$/);
      if (/^\.\. _[^:]+:/.test(line) || (/^\.\. \|/.test(line) && !dm)) { const { next } = takeIndented(i + 1); i = next; continue; }
      if (!dm) { const { next } = takeIndented(i + 1); i = next; continue; } // comment
      const name = dm[1].toLowerCase(), arg = dm[2].trim();
      const { blk, next } = takeIndented(i + 1); i = next;
      const opts = {}; let k = 0; const bodyLines = dedent(blk);
      while (k < bodyLines.length && (/^:[A-Za-z-]+:/.test(bodyLines[k]) || !bodyLines[k].trim() && k === 0)) { const om = bodyLines[k].match(/^:([A-Za-z-]+):\s*(.*)$/); if (om) opts[om[1]] = om[2]; k++; }
      const body = bodyLines.slice(k);
      if (['code-block', 'code', 'sourcecode', 'code-tab'].includes(name)) { out.push(''); emitBlock(body, (arg.split(/\s+/)[0] || '').toLowerCase()); out.push(''); }
      else if (ADMON[name]) { const inner = convert([...(arg ? [arg, ''] : []), ...body], ctx, { sections: new Map(), top: false }); out.push('', `> **${ADMON[name]}**`, ...inner.map(l => l ? '> ' + l : '>'), ''); }
      else if (name === 'image' || name === 'figure') out.push('', `*[image not included${opts.alt ? ': ' + opts.alt : ''}]*`, '');
      else if (name === 'table') out.push('', ...grid(body.filter(l => /^[+|]/.test(l.trim())), ctx), '');
      else if (name === 'versionadded' || name === 'versionchanged' || name === 'deprecated') out.push('', `*${name.replace('version', 'Version ')} ${arg}*`.replace('deprecated', 'Deprecated'), '');
      else if (name === 'tabs' || name === 'tab') out.push(...convert(body, ctx, { sections: new Map(), top: false }));
      else if (['toctree', 'rst-class', 'only', 'youtube', 'video', 'raw', 'meta', 'include', 'index', 'highlight', 'contents', 'figure'].includes(name)) { /* dropped */ }
      else out.push(...convert([...(arg ? [arg, ''] : []), ...body], ctx, { sections: new Map(), top: false }));
      continue;
    }
    // grid table
    if (/^\+[-=+]+\+\s*$/.test(line.trim())) { const t = []; while (i < lines.length && /^[+|]/.test(lines[i].trim())) t.push(lines[i++]); out.push('', ...grid(t, ctx), ''); continue; }
    // literal block marker
    if (line.trim() === '::') { literalNext = true; i++; continue; }
    // titles
    if (i + 1 < lines.length && lines[i + 1] && UNDER.test(lines[i + 1]) && !UNDER.test(line) && indentOf(line) === 0 && line.trim().length > 0) {
      const ch = lines[i + 1][0]; if (!state.sections.has(ch)) state.sections.set(ch, state.sections.size + 1);
      out.push('', '#'.repeat(Math.min(6, state.sections.get(ch))) + ' ' + inline(line.trim(), ctx), ''); i += 2; continue;
    }
    if (UNDER.test(line) && i + 2 < lines.length && UNDER.test(lines[i + 2]) && lines[i + 2][0] === line[0]) { const ch = 'o' + line[0]; if (!state.sections.has(ch)) state.sections.set(ch, state.sections.size + 1); out.push('', '#'.repeat(Math.min(6, state.sections.get(ch))) + ' ' + inline(lines[i + 1].trim(), ctx), ''); i += 3; continue; }
    // literal block after a paragraph ending with "::"
    if (literalNext) {
      literalNext = false;
      if (indentOf(line) > 0) { const { blk, next } = takeIndented(i); out.push(''); emitBlock(blk, ''); out.push(''); i = next; continue; }
    }
    // paragraph / list chunk
    const chunk = [];
    while (i < lines.length && lines[i].trim() && !/^\.\. /.test(lines[i]) && !(i + 1 < lines.length && UNDER.test(lines[i + 1]) && !UNDER.test(lines[i]) && indentOf(lines[i]) === 0 && chunk.length)) chunk.push(lines[i++]);
    let text = chunk.join('\n');
    if (/::\s*$/.test(text)) { text = text.replace(/\s*::\s*$/, m => (/^\s+::/.test(m) ? '' : ':')); literalNext = true; }
    out.push(...inline(text, ctx).split('\n'));
    if (literalNext && i < lines.length && !lines[i].trim()) { /* blank handled by loop */ }
  }
  return out;
}

function rstToMd(text, ctx) {
  const lines = text.replace(/\r\n?/g, '\n').replace(/\t/g, '    ').split('\n');
  const md = convert(lines, ctx).join('\n').replace(/\n{3,}/g, '\n\n').replace(/^\n+/, '');
  return md.endsWith('\n') ? md : md + '\n';
}
module.exports = { rstToMd, scanLabels };
