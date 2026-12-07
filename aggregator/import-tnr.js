// Import EHRF's own verified TNR cases from a CSV export of the TNR database workbook
// (Excel: File > Save As > CSV UTF-8, one sheet at a time) into data/tnr-cases.json.
// Headers are matched flexibly (English or Arabic). Rows whose countries can't be
// recognised are skipped and listed so you can fix the spelling in the sheet.
//   node import-tnr.js path/to/cases.csv [--out ../data] [--require-verified]
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { COUNTRIES } from './gazetteer.js';
import { norm, canonicalUrl } from './lib.js';
import crypto from 'node:crypto';

export function parseCSV(text) {
  const rows = []; let row = [], f = '', q = false;
  text = text.replace(/^\uFEFF/, '');
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (q) { if (c === '"') { if (text[i + 1] === '"') { f += '"'; i++; } else q = false; } else f += c; }
    else if (c === '"') q = true;
    else if (c === ',' || c === ';' || c === '\t') { row.push(f); f = ''; }
    else if (c === '\n' || c === '\r') { if (c === '\r' && text[i + 1] === '\n') i++; row.push(f); f = ''; if (row.some(x => x.trim() !== '')) rows.push(row); row = []; }
    else f += c;
  }
  row.push(f); if (row.some(x => x.trim() !== '')) rows.push(row);
  return rows;
}

const clean = s => norm(String(s || '')).toLowerCase().replace(/[^\p{L}\p{N} ]+/gu, ' ').replace(/\s+/g, ' ').trim();
const ALIASES = {
  title: ['title', 'summary', 'description', 'case', 'case summary', 'العنوان', 'الوصف', 'ملخص', 'الحالة', 'وصف الحالة'],
  date: ['date', 'year', 'date of incident', 'التاريخ', 'السنة', 'تاريخ الواقعة'],
  origin: ['origin', 'origin country', 'perpetrator', 'perpetrator state', 'home state', 'from', 'بلد الأصل', 'الدولة المسؤولة', 'الدولة المنفذة', 'دولة الأصل'],
  host: ['host', 'host country', 'country', 'location', 'destination', 'where', 'دولة الاستضافة', 'الدولة المضيفة', 'البلد', 'مكان الواقعة', 'الدولة'],
  type: ['type', 'violation', 'tactic', 'type of violation', 'نوع الانتهاك', 'نوع الواقعة', 'الانتهاك', 'النوع'],
  source: ['source', 'source name', 'المصدر'],
  url: ['url', 'link', 'source url', 'الرابط', 'رابط المصدر'],
  verified: ['verified', 'status', 'verification', 'التحقق', 'تم التحقق', 'موثق']
};
const YES = ['yes', 'true', '1', 'y', 'verified', 'نعم', 'موثق', 'تم التحقق', 'تم'];

const NAME_INDEX = (() => {
  const m = new Map();
  for (const [code, c] of Object.entries(COUNTRIES)) {
    m.set(code.toLowerCase(), code);
    for (const n of [c.en, c.ar, ...c.names.en, ...c.names.fr, ...c.names.ar]) {
      const k = clean(n).replace(/^ال/, ''); if (k && !m.has(k)) m.set(k, code);
    }
  }
  m.set('united arab emirates', 'AE'); m.set('great britain', 'UK'); m.set('usa', 'US');
  return m;
})();
export function codeFromName(s) {
  const k = clean(s).replace(/^ال/, ''); if (!k) return null;
  return NAME_INDEX.get(k) || null;
}

export function mapRows(rows, { requireVerified = false } = {}) {
  const head = rows[0].map(clean), col = {};
  for (const [field, list] of Object.entries(ALIASES)) {
    const idx = head.findIndex(h => list.map(clean).includes(h));
    if (idx > -1) col[field] = idx;
  }
  const items = [], skipped = [];
  for (let r = 1; r < rows.length; r++) {
    const g = f => (col[f] != null ? String(rows[r][col[f]] || '').trim() : '');
    const origin = codeFromName(g('origin')), host = codeFromName(g('host'));
    if (!origin && !host) { skipped.push({ row: r + 1, reason: 'no recognisable country', origin: g('origin'), host: g('host') }); continue; }
    const verified = col.verified == null ? true : YES.includes(clean(g('verified')));
    if (requireVerified && !verified) { skipped.push({ row: r + 1, reason: 'not verified' }); continue; }
    const type = g('type');
    const title = g('title') || [type, host && COUNTRIES[host].en].filter(Boolean).join(' — ') || '(untitled case)';
    const url = /^https?:\/\//.test(g('url')) ? g('url') : '';
    items.push({
      id: crypto.createHash('sha1').update([title, g('date'), origin, host].join('|')).digest('hex').slice(0, 12),
      title, date: g('date') || null, origin, host, type, source: g('source'), url: url ? canonicalUrl(url) : '', verified
    });
  }
  return { items, skipped, columns: col, unmatchedHeaders: rows[0].filter((h, i) => !Object.values(col).includes(i)) };
}

const isCli = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isCli) {
  const a = process.argv.slice(2), file = a.find(x => !x.startsWith('--') && x !== a[a.indexOf('--out') + 1]);
  const outDir = a.includes('--out') ? path.resolve(a[a.indexOf('--out') + 1]) : path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', 'data');
  if (!file) { console.error('Usage: node import-tnr.js cases.csv [--out ../data] [--require-verified]'); process.exit(1); }
  const res = mapRows(parseCSV(fs.readFileSync(file, 'utf8')), { requireVerified: a.includes('--require-verified') });
  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(path.join(outDir, 'tnr-cases.json'), JSON.stringify({ generatedAt: new Date().toISOString(), count: res.items.length, items: res.items }, null, 1));
  console.log(`Imported ${res.items.length} cases; skipped ${res.skipped.length}.`);
  console.log('Columns recognised:', Object.keys(res.columns).join(', ') || 'NONE — check the header row');
  if (res.unmatchedHeaders.length) console.log('Columns ignored:', res.unmatchedHeaders.join(' | '));
  for (const s of res.skipped.slice(0, 25)) console.log(' skipped row', s.row, '-', s.reason, s.origin || '', s.host || '');
}
