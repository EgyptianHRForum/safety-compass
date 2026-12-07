import crypto from 'node:crypto';
import { XMLParser } from 'fast-xml-parser';
import { COUNTRIES, TOPICS } from './gazetteer.js';

/* ------------------------------------------------------------------ http */
export const cfg = {
  minDelayMs: process.env.AGG_TEST ? 0 : 1200,   // politeness: min gap per host
  timeoutMs: 20000,
  retries: process.env.AGG_TEST ? 0 : 2,
  respectRobots: true
};
const CONTACT = process.env.AGG_CONTACT || 'set AGG_CONTACT';
export const UA = `SafetyCompassAggregator/1.0 (+EHRF; ${CONTACT})`;
const UA_TOKEN = 'safetycompassaggregator';

export const sleep = ms => new Promise(r => setTimeout(r, ms));
const lastHit = new Map();
async function politeWait(url) {
  const host = new URL(url).host;
  const wait = Math.max(0, (lastHit.get(host) || 0) + cfg.minDelayMs - Date.now());
  lastHit.set(host, Date.now() + wait);
  if (wait) await sleep(wait);
}

async function rawFetch(url, opts = {}) {
  const ctl = new AbortController();
  const t = setTimeout(() => ctl.abort(), cfg.timeoutMs);
  try {
    return await fetch(url, {
      method: opts.method || 'GET', body: opts.body, redirect: 'follow', signal: ctl.signal,
      headers: Object.assign({ 'User-Agent': UA, 'Accept': 'application/rss+xml, application/atom+xml, application/xml, text/xml, text/html, application/json;q=0.9, */*;q=0.5' }, opts.headers || {})
    });
  } finally { clearTimeout(t); }
}

/* robots.txt (simple, conservative parser) */
const robotsCache = new Map();
function parseRobots(txt) {
  const groups = []; let cur = null, lastWasUA = false;
  for (const raw of txt.split(/\r?\n/)) {
    const line = raw.replace(/#.*/, '').trim(); if (!line) continue;
    const m = line.match(/^([A-Za-z-]+)\s*:\s*(.*)$/); if (!m) continue;
    const k = m[1].toLowerCase(), v = m[2].trim();
    if (k === 'user-agent') { if (!lastWasUA || !cur) { cur = { agents: [], rules: [] }; groups.push(cur); } cur.agents.push(v.toLowerCase()); lastWasUA = true; continue; }
    lastWasUA = false;
    if (cur && (k === 'allow' || k === 'disallow') && v !== '') cur.rules.push({ allow: k === 'allow', path: v });
  }
  const specific = groups.find(g => g.agents.some(a => a.includes(UA_TOKEN)));
  const star = groups.find(g => g.agents.includes('*'));
  return (specific || star || { rules: [] }).rules;
}
function robotsMatch(rules, pathAndQuery) {
  let best = null;
  for (const r of rules) {
    const re = new RegExp('^' + r.path.replace(/[.+?^${}()|[\]\\]/g, '\\$&').replace(/\*/g, '.*').replace(/\\\$$/, '$'));
    if (re.test(pathAndQuery) && (!best || r.path.length > best.path.length)) best = r;
  }
  return best ? best.allow : true;
}
async function robotsAllows(url) {
  if (!cfg.respectRobots) return true;
  const u = new URL(url);
  if (!robotsCache.has(u.origin)) {
    robotsCache.set(u.origin, (async () => {
      try { const r = await rawFetch(u.origin + '/robots.txt'); return r.ok ? parseRobots(await r.text()) : null; } catch { return null; }
    })());
  }
  const rules = await robotsCache.get(u.origin);
  return rules ? robotsMatch(rules, u.pathname + u.search) : true;
}

export async function fetchText(url, { api = false, method, body, headers } = {}) {
  if (!api && !(await robotsAllows(url))) throw new Error('blocked by robots.txt');
  let lastErr;
  for (let i = 0; i <= cfg.retries; i++) {
    try {
      await politeWait(url);
      const r = await rawFetch(url, { method, body, headers });
      if (r.status === 429 || r.status >= 500) throw new Error('HTTP ' + r.status);
      if (!r.ok) throw new Error('HTTP ' + r.status);
      return await r.text();
    } catch (e) {
      lastErr = e;
      if (/HTTP 4\d\d/.test(String(e.message)) && !/429/.test(e.message)) break;
      if (i < cfg.retries) await sleep(1500 * (i + 1));
    }
  }
  throw new Error(lastErr && lastErr.name === 'AbortError' ? 'timeout' : (lastErr && lastErr.message) || 'fetch failed');
}

/* ------------------------------------------------------------ text utils */
const ENT = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ', ndash: '–', mdash: '—', hellip: '…', rsquo: '’', lsquo: '‘', ldquo: '“', rdquo: '”' };
export function stripHtml(s) {
  return String(s || '').replace(/<style[\s\S]*?<\/style>|<script[\s\S]*?<\/script>/gi, ' ').replace(/<[^>]+>/g, ' ')
    .replace(/&(#x?[0-9a-f]+|[a-z]+);/gi, (m, e) => {
      if (e[0] === '#') { const n = e[1].toLowerCase() === 'x' ? parseInt(e.slice(2), 16) : parseInt(e.slice(1), 10); return Number.isFinite(n) ? String.fromCodePoint(n) : m; }
      return ENT[e.toLowerCase()] ?? m;
    }).replace(/\s+/g, ' ').trim();
}
export function truncate(s, n) { s = String(s || ''); return s.length <= n ? s : s.slice(0, n - 1).replace(/\s+\S*$/, '') + '…'; }
export function norm(s) {
  return String(s || '').normalize('NFKC').replace(/[\u064B-\u065F\u0670\u0640]/g, '').replace(/[أإآٱ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه');
}
export function detectLang(text) {
  const t = String(text || ''); if (!t) return 'en';
  const ar = (t.match(/[\u0600-\u06FF]/g) || []).length;
  if (ar / Math.max(1, t.length) > 0.3) return 'ar';
  const fr = (t.toLowerCase().match(/\b(le|la|les|des|une|est|pour|dans|sur|avec|aux|du)\b/g) || []).length;
  return fr >= 3 ? 'fr' : 'en';
}
export function toISO(d) { if (!d) return null; const x = new Date(d); return isNaN(x) ? null : x.toISOString(); }

export function canonicalUrl(u) {
  try {
    const x = new URL(u); x.hash = '';
    for (const k of [...x.searchParams.keys()]) if (/^(utm_|fbclid|gclid|mc_|ref$|source$)/i.test(k)) x.searchParams.delete(k);
    x.hostname = x.hostname.replace(/^www\./, '');
    let s = x.toString(); if (s.endsWith('/')) s = s.slice(0, -1);
    return s;
  } catch { return String(u || ''); }
}
export function cleanUrl(u) {
  try {
    const x = new URL(u); x.hash = '';
    for (const k of [...x.searchParams.keys()]) if (/^(utm_|fbclid|gclid|mc_)/i.test(k)) x.searchParams.delete(k);
    return x.toString();
  } catch { return String(u || ''); }
}
export const idFor = url => crypto.createHash('sha1').update(canonicalUrl(url)).digest('hex').slice(0, 12);

/* ----------------------------------------------------------- feed parsing */
const xp = new XMLParser({ ignoreAttributes: false, attributeNamePrefix: '@_', textNodeName: '#text', trimValues: true, processEntities: true });
const arr = x => x == null ? [] : Array.isArray(x) ? x : [x];
const txt = v => { if (v == null) return ''; if (typeof v === 'object') return txt(v['#text'] ?? ''); return String(v); };

export function parseFeed(xml) {
  let j; try { j = xp.parse(xml); } catch { return []; }
  const out = [];
  if (j && j.rss && j.rss.channel) {
    for (const it of arr(j.rss.channel.item)) {
      let link = txt(it.link); const guid = txt(it.guid);
      if (!link && /^https?:/.test(guid)) link = guid;
      out.push({ title: stripHtml(txt(it.title)), link: link.trim(), date: toISO(txt(it.pubDate) || txt(it['dc:date']) || txt(it.date)), summary: stripHtml(txt(it['content:encoded']) || txt(it.description)) });
    }
  } else if (j && j.feed) {
    for (const it of arr(j.feed.entry)) {
      const links = arr(it.link); const alt = links.find(l => l && (l['@_rel'] === 'alternate' || !l['@_rel'])) || links[0];
      out.push({ title: stripHtml(txt(it.title)), link: alt ? (alt['@_href'] || txt(alt)) : '', date: toISO(txt(it.published) || txt(it.updated)), summary: stripHtml(txt(it.summary) || txt(it.content)) });
    }
  } else if (j && (j['rdf:RDF'] || j.RDF)) {
    const root = j['rdf:RDF'] || j.RDF;
    for (const it of arr(root.item)) out.push({ title: stripHtml(txt(it.title)), link: txt(it.link).trim(), date: toISO(txt(it['dc:date'])), summary: stripHtml(txt(it.description)) });
  }
  return out.filter(i => i.title && /^https?:\/\//.test(i.link));
}

export function discoverFeeds(html, base) {
  const out = [];
  for (const m of String(html).matchAll(/<link\b[^>]*>/gi)) {
    const tag = m[0];
    if (!/rel=["']?alternate["']?/i.test(tag)) continue;
    if (!/type=["']?application\/(rss|atom)\+xml["']?/i.test(tag)) continue;
    const h = tag.match(/href=["']([^"']+)["']/i); if (!h) continue;
    try { const u = new URL(h[1].replace(/&amp;/g, '&'), base).href; if (!/comment/i.test(u)) out.push(u); } catch { /* ignore */ }
  }
  return [...new Set(out)];
}

/* ------------------------------------------------------------- tagging */
const AR_LB = '(?<![\\u0621-\\u064A])', AR_LA = '(?![\\u0621-\\u064A])', AR_PRE = '[وفبلك]{0,2}(?:ال)?';
const esc = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const MATCHERS = Object.entries(COUNTRIES).map(([code, c]) => {
  const latin = [...c.names.en, ...c.names.fr].sort((a, b) => b.length - a.length).map(esc).join('|');
  const arab = c.names.ar.map(norm).sort((a, b) => b.length - a.length).map(esc).join('|');
  return {
    code,
    latin: new RegExp('(?<![\\p{L}\\p{N}])(?:' + latin.replace(/ /g, '[ \\u00a0]') + ')(?![\\p{L}\\p{N}])', 'gu'),
    arab: new RegExp(AR_LB + AR_PRE + '(?:' + arab.replace(/ /g, '[ \\u00a0]') + ')' + AR_LA, 'g')
  };
});
function countMentions(text) {
  const t = String(text || ''), n = norm(t), out = {};
  for (const m of MATCHERS) {
    const c = (t.match(m.latin) || []).length + (n.match(m.arab) || []).length;
    if (c) out[m.code] = c;
  }
  return out;
}
export function tagCountries(title, summary, focus = []) {
  const a = countMentions(title), b = countMentions(summary), set = new Set(focus);
  for (const code of new Set([...Object.keys(a), ...Object.keys(b)])) {
    if ((a[code] || 0) > 0 || (a[code] || 0) + (b[code] || 0) >= 2) set.add(code);
  }
  return [...set].sort();
}

const TOPIC_RE = Object.fromEntries(Object.entries(TOPICS).map(([k, v]) => [k, {
  latin: new RegExp('(?<![\\p{L}])(?:' + [...v.en, ...v.fr].join('|') + ')', 'iu'),
  arab: new RegExp(AR_LB + AR_PRE + '(?:' + v.ar.map(w => esc(norm(w))).join('|') + ')')
}]));
export function detectTopics(title, summary) {
  const t = `${title || ''} ${summary || ''}`, n = norm(t), tt = String(title || ''), tn = norm(tt);
  const topics = [], titleTopics = new Set();
  for (const [k, re] of Object.entries(TOPIC_RE)) {
    const inTitle = re.latin.test(tt) || re.arab.test(tn);
    if (inTitle || re.latin.test(t) || re.arab.test(n)) { topics.push(k); if (inTitle) titleTopics.add(k); }
  }
  return { topics, titleTopics: [...titleTopics] };
}

const TNR_ADJACENT = ['deportation', 'detention', 'surveillance', 'family', 'online'];
export function classify(raw, source) {
  const textCountries = tagCountries(raw.title, raw.summary, []);
  const countries = tagCountries(raw.title, raw.summary, source.focus || []);
  const { topics, titleTopics } = detectTopics(raw.title, raw.summary);
  const mena = countries.filter(c => COUNTRIES[c].region === 'MENA');
  const textMena = textCountries.some(c => COUNTRIES[c].region === 'MENA');
  const tnr = topics.includes('tnr') || (countries.length >= 2 && mena.length >= 1 && topics.some(t => TNR_ADJACENT.includes(t)));
  const score = titleTopics.length * 2 + topics.length + (tnr ? 5 : 0) + (mena.length ? 1 : 0);
  return { countries, topics, tnr, score, mena: mena.length > 0, textMena };
}
export function keep(c, source) {
  if (source.kind === 'news') return c.textMena && c.topics.some(t => ['tnr', ...TNR_ADJACENT].includes(t));
  if (source.scope === 'region') return c.textMena || c.topics.length > 0;
  return c.textMena && c.topics.length > 0;
}

/* ------------------------------------------------------ merge + dedupe */
export function normTitle(t) { return norm(t).toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim(); }
export function mergeItems(prior, fresh, nowISO) {
  const map = new Map();
  for (const it of prior) map.set(it.id, it);
  const seenFresh = new Set();
  for (const it of fresh) {
    if (seenFresh.has(it.id)) continue; seenFresh.add(it.id);
    const old = map.get(it.id);
    map.set(it.id, old ? Object.assign({}, it, { firstSeen: old.firstSeen || nowISO }) : Object.assign({}, it, { firstSeen: nowISO }));
  }
  // title+source+day duplicate (e.g. same article under two URLs)
  const seen = new Map(), out = [];
  for (const it of [...map.values()].sort((a, b) => (b.score - a.score))) {
    const key = it.source + '|' + normTitle(it.title) + '|' + String(it.published || it.firstSeen).slice(0, 10);
    if (seen.has(key)) continue; seen.set(key, 1); out.push(it);
  }
  return out;
}
export const sortKey = it => it.published || it.firstSeen || '';

/* -------------------------------------------------------------- stats */
export function buildStats(items, nowISO) {
  const byCountry = {}, byTopic = {}, bySource = {}, byMonth = {}, pairs = {};
  let tnr = 0;
  const bump = (o, k, f) => { o[k] = o[k] || f(); return o[k]; };
  for (const it of items) {
    const month = String(it.published || it.firstSeen).slice(0, 7);
    const m = bump(byMonth, month, () => ({ all: 0, tnr: 0 })); m.all++; if (it.tnr) { m.tnr++; tnr++; }
    bump(bySource, it.source, () => ({ name: it.sourceName, count: 0 })).count++;
    for (const t of it.topics) byTopic[t] = (byTopic[t] || 0) + 1;
    for (const c of it.countries) {
      const e = bump(byCountry, c, () => ({ total: 0, tnr: 0, topics: {}, months: {} }));
      e.total++; if (it.tnr) e.tnr++;
      for (const t of it.topics) e.topics[t] = (e.topics[t] || 0) + 1;
      e.months[month] = (e.months[month] || 0) + 1;
    }
    if (it.tnr && it.countries.length >= 2) {
      for (let i = 0; i < it.countries.length; i++) for (let j = i + 1; j < it.countries.length; j++) {
        const k = it.countries[i] + '|' + it.countries[j]; pairs[k] = (pairs[k] || 0) + 1;
      }
    }
  }
  return {
    generatedAt: nowISO, totals: { items: items.length, tnr },
    byMonth: Object.fromEntries(Object.entries(byMonth).sort()), byCountry, byTopic, bySource,
    // co-mentions of two countries in TNR-flagged items — NOT a verified origin->destination direction
    pairs: Object.entries(pairs).sort((a, b) => b[1] - a[1]).slice(0, 40).map(([k, n]) => [...k.split('|'), n])
  };
}
