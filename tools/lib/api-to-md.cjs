'use strict';
// Converts a parsed Roblox engine-reference YAML document (class, enum, datatype, library, global)
// into readable Markdown. Text fields (summary/description) are copied verbatim; only structure changes.

const MEMBER_SECTIONS = [
  ['constructors', 'Constructors'],
  ['properties', 'Properties'],
  ['methods', 'Methods'],
  ['events', 'Events'],
  ['callbacks', 'Callbacks'],
  ['functions', 'Functions'],
  ['items', 'Items'],
  ['math_operations', 'Math operations'],
];
const MEMBER_KEYS = new Set(MEMBER_SECTIONS.map(s => s[0]));
const TOP_HANDLED = new Set(['name', 'summary', 'description', 'type', 'inherits', 'descendants', 'tags',
  'memory_category', 'deprecation_message', 'code_samples', ...MEMBER_KEYS]);
const MEMBER_HANDLED = new Set(['name', 'summary', 'description', 'type', 'default', 'value', 'parameters',
  'returns', 'tags', 'deprecation_message', 'code_samples']);

const isEmpty = v => v === null || v === undefined || v === '' || (Array.isArray(v) && v.length === 0) ||
  (typeof v === 'object' && !Array.isArray(v) && Object.keys(v).length === 0);
const str = v => (typeof v === 'string' ? v.trim() : JSON.stringify(v));
const scalar = v => v === null || ['string', 'number', 'boolean'].includes(typeof v);
const inline = v => (Array.isArray(v) ? v.map(str).join(', ') : str(v));

function demote(text, by) {
  let fence = false;
  return String(text).split('\n').map(line => {
    if (/^\s*(```|~~~)/.test(line)) { fence = !fence; return line; }
    if (fence) return line;
    const m = line.match(/^(#{1,6})(\s.*)$/);
    return m ? '#'.repeat(Math.min(6, m[1].length + by)) + m[2] : line;
  }).join('\n');
}

function extraFacts(obj, handled) {
  const out = [];
  for (const [k, v] of Object.entries(obj)) {
    if (handled.has(k) || isEmpty(v)) continue;
    if (scalar(v) || (Array.isArray(v) && v.every(scalar))) out.push(`- **${k}:** ${inline(v)}`);
    else out.push(`- **${k}:** \`${JSON.stringify(v)}\``);
  }
  return out;
}

function renderMember(m, sectionKey) {
  if (!m || typeof m !== 'object') return [`### ${str(m)}`, ''];
  const out = [`### ${m.name ?? '(unnamed)'}`, ''];
  if (!isEmpty(m.summary)) out.push(demote(str(m.summary), 3), '');
  if (!isEmpty(m.description)) out.push(demote(str(m.description), 3), '');
  const facts = [];
  if (!isEmpty(m.type)) facts.push(`- **Type:** \`${str(m.type)}\``);
  if (m.value !== undefined && m.value !== null) facts.push(`- **Value:** ${str(m.value)}`);
  if (m.default !== undefined && m.default !== null && m.default !== '') facts.push(`- **Default:** \`${str(m.default)}\``);
  if (!isEmpty(m.tags)) facts.push(`- **Tags:** ${inline(m.tags)}`);
  if (!isEmpty(m.deprecation_message)) facts.push(`- **Deprecated:** ${str(m.deprecation_message)}`);
  if (!isEmpty(m.code_samples)) facts.push(`- **Code samples:** ${inline(m.code_samples)}`);
  facts.push(...extraFacts(m, MEMBER_HANDLED));
  if (facts.length) out.push(...facts, '');
  if (Array.isArray(m.parameters) && m.parameters.length) {
    out.push('**Parameters**', '');
    for (const p of m.parameters) {
      if (!p || typeof p !== 'object') { out.push(`- ${str(p)}`); continue; }
      const t = isEmpty(p.type) ? '' : ` (\`${str(p.type)}\`${isEmpty(p.default) ? '' : `, default \`${str(p.default)}\``})`;
      out.push(`- \`${p.name ?? ''}\`${t}${isEmpty(p.summary) ? '' : ` — ${str(p.summary).replace(/\n+/g, ' ')}`}`);
    }
    out.push('');
  }
  if (Array.isArray(m.returns) && m.returns.length) {
    out.push('**Returns**', '');
    for (const r of m.returns) {
      if (!r || typeof r !== 'object') { out.push(`- ${str(r)}`); continue; }
      out.push(`- \`${r.type ?? ''}\`${isEmpty(r.summary) ? '' : ` — ${str(r.summary).replace(/\n+/g, ' ')}`}`);
    }
    out.push('');
  }
  return out;
}

function renderApi(doc) {
  const out = [`# ${doc.name ?? '(unnamed)'}`, ''];
  if (!isEmpty(doc.summary)) out.push(demote(str(doc.summary), 3), '');
  const facts = [];
  if (!isEmpty(doc.type)) facts.push(`- **Kind:** ${str(doc.type)}`);
  if (!isEmpty(doc.memory_category)) facts.push(`- **Memory category:** ${str(doc.memory_category)}`);
  if (!isEmpty(doc.inherits)) facts.push(`- **Inherits:** ${inline(doc.inherits)}`);
  if (!isEmpty(doc.tags)) facts.push(`- **Tags:** ${inline(doc.tags)}`);
  if (!isEmpty(doc.deprecation_message)) facts.push(`- **Deprecated:** ${str(doc.deprecation_message)}`);
  if (!isEmpty(doc.code_samples)) facts.push(`- **Code samples:** ${inline(doc.code_samples)}`);
  if (Array.isArray(doc.descendants) && doc.descendants.length) {
    facts.push(doc.descendants.length <= 80
      ? `- **Descendants:** ${inline(doc.descendants)}`
      : `- **Descendants:** ${doc.descendants.length} classes (list omitted; see the class index)`);
  }
  facts.push(...extraFacts(doc, TOP_HANDLED));
  if (facts.length) out.push(...facts, '');
  if (!isEmpty(doc.description)) out.push('## Description', '', demote(str(doc.description), 2), '');
  for (const [key, title] of MEMBER_SECTIONS) {
    const list = doc[key];
    if (!Array.isArray(list) || !list.length) continue;
    out.push(`## ${title}`, '');
    if (key === 'items' && list.every(m => m && typeof m === 'object' && Object.keys(m).every(k => ['name', 'value', 'summary'].includes(k) || isEmpty(m[k])))) {
      // Compact form: one chunk per enum instead of one tiny chunk per item (keeps lexical ranking sane).
      for (const m of list) {
        const v = m.value !== undefined && m.value !== null ? ` (value ${str(m.value)})` : '';
        out.push(`- **${m.name}**${v}${isEmpty(m.summary) ? '' : ` — ${str(m.summary).replace(/\n+/g, ' ')}`}`);
      }
      out.push('');
      continue;
    }
    for (const m of list) out.push(...renderMember(m, key));
  }
  return out.join('\n').replace(/\n{3,}/g, '\n\n').trimEnd() + '\n';
}

module.exports = { renderApi };
