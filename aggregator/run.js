import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { cfg, classify, keep, detectLang, truncate, idFor, cleanUrl, mergeItems, sortKey, buildStats } from './lib.js';
import { FETCHERS } from './fetchers.js';
import { COUNTRIES, TOPIC_LABELS } from './gazetteer.js';

const here = path.dirname(fileURLToPath(import.meta.url));
const readJSON = (p, d) => { try { return JSON.parse(fs.readFileSync(p, 'utf8')); } catch { return d; } };
function writeJSON(p, obj, pretty) {
  fs.mkdirSync(path.dirname(p), { recursive: true });
  const tmp = p + '.tmp'; fs.writeFileSync(tmp, JSON.stringify(obj, null, pretty ? 1 : 0)); fs.renameSync(tmp, p);
}

export async function main(opts = {}) {
  const sourcesPath = opts.sources || path.join(here, 'sources.json');
  const outDir = opts.out || path.join(here, '..', 'data');
  const windowDays = opts.windowDays || 730, maxItems = opts.maxItems || 2500, shardMax = opts.shardMax || 120;
  if (opts.noRobots) cfg.respectRobots = false;
  const now = new Date(), nowISO = now.toISOString();

  const sources = (readJSON(sourcesPath, { sources: [] }).sources || []).filter(s => !opts.only || opts.only.includes(s.id));
  const prior = readJSON(path.join(outDir, 'reports.json'), { items: [] }).items || [];
  const priorHealth = Object.fromEntries((readJSON(path.join(outDir, 'health.json'), { sources: [] }).sources || []).map(h => [h.id, h]));

  const fresh = [], healths = [];
  for (const src of sources) {
    const fetcher = FETCHERS[src.type || 'feed'];
    let health, raws = [];
    if (!fetcher) { healths.push({ id: src.id, name: src.name, ok: false, items: 0, error: 'unknown source type' }); continue; }
    try { ({ raws, health } = await fetcher(src)); }
    catch (e) { health = { id: src.id, name: src.name, type: src.type || 'feed', ok: false, items: 0, error: e.message }; }
    let kept = 0;
    for (const raw of raws) {
      const c = classify(raw, src);
      if (!keep(c, src)) continue;
      let published = raw.date;
      if (published && new Date(published) > new Date(now.getTime() + 86400000)) published = nowISO;   // clip future dates
      fresh.push({
        id: idFor(raw.link), title: truncate(raw.title, 220), url: cleanUrl(raw.link), source: src.id, sourceName: raw.sourceName || src.name,
        kind: src.kind || 'report', published: published || null, lang: raw.lang || detectLang(raw.title + ' ' + (raw.summary || '')),
        summary: truncate(raw.summary || '', 280), countries: c.countries, topics: c.topics, tnr: c.tnr, score: c.score
      });
      kept++;
    }
    health.kept = kept; health.checkedAt = nowISO;
    health.lastOk = health.ok ? nowISO : (priorHealth[src.id] && priorHealth[src.id].lastOk) || null;
    healths.push(health);
    console.log(`${health.ok ? 'OK  ' : health.skipped ? 'SKIP' : 'FAIL'} ${src.id.padEnd(14)} fetched=${String(health.items).padStart(3)} kept=${String(kept).padStart(3)} ${health.error ? '— ' + health.error : ''}`);
  }

  const active = healths.filter(h => !h.skipped);
  const allFailed = active.length > 0 && active.every(h => !h.ok);
  let items;
  if (allFailed && prior.length) { console.warn('All sources failed — keeping previous data untouched.'); items = prior; }
  else {
    const cutoff = new Date(now.getTime() - windowDays * 86400000).toISOString();
    items = mergeItems(prior, fresh, nowISO).filter(i => (i.published || i.firstSeen || nowISO) >= cutoff)
      .sort((a, b) => sortKey(b).localeCompare(sortKey(a))).slice(0, maxItems);
  }

  // outputs
  const stats = buildStats(items, nowISO);
  writeJSON(path.join(outDir, 'reports.json'), { generatedAt: nowISO, items });
  const shardDir = path.join(outDir, 'by-country');
  fs.mkdirSync(shardDir, { recursive: true });
  for (const f of fs.readdirSync(shardDir)) if (f.endsWith('.json')) fs.unlinkSync(path.join(shardDir, f));
  for (const code of Object.keys(COUNTRIES)) {
    const list = items.filter(i => i.countries.includes(code)).slice(0, shardMax);
    if (list.length) writeJSON(path.join(shardDir, code + '.json'), { code, updated: nowISO, items: list });
  }
  writeJSON(path.join(outDir, 'candidates.json'), buildCandidates(items, outDir, nowISO), true);
  writeJSON(path.join(outDir, 'stats.json'), stats, true);
  writeJSON(path.join(outDir, 'health.json'), { generatedAt: nowISO, sources: healths }, true);
  writeJSON(path.join(outDir, 'meta.json'), {
    generatedAt: allFailed && prior.length ? (readJSON(path.join(outDir, 'meta.json'), {}).generatedAt || nowISO) : nowISO,
    windowDays, itemCount: items.length, tnrCount: stats.totals.tnr,
    sourceCount: sources.length, sourcesOk: healths.filter(h => h.ok).length,
    countries: Object.fromEntries(Object.entries(COUNTRIES).map(([k, v]) => [k, { en: v.en, ar: v.ar, region: v.region }])),
    topics: TOPIC_LABELS
  }, true);

  console.log(`\nDone: ${items.length} items (${stats.totals.tnr} TNR-flagged) from ${healths.filter(h => h.ok).length}/${sources.length} sources → ${outDir}`);
  return { items, healths, stats, allFailed };
}

const isCli = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isCli) {
  const a = process.argv.slice(2), get = k => { const i = a.indexOf(k); return i > -1 ? a[i + 1] : undefined; };
  main({
    sources: get('--sources') && path.resolve(get('--sources')), out: get('--out') && path.resolve(get('--out')),
    only: get('--only') && get('--only').split(','), windowDays: get('--window-days') && +get('--window-days'), noRobots: a.includes('--no-robots')
  }).then(r => { if (r.allFailed) process.exitCode = 2; }).catch(e => { console.error(e); process.exit(1); });
}


// Possible new evidence cases for staff review (review.html). Skips anything already in
// evidence.js or already decided (data/review-decisions.json).
export function buildCandidates(items, outDir, nowISO) {
  const root = path.resolve(outDir, '..');
  let known = new Set();
  try { const ev = fs.readFileSync(path.join(root, 'evidence.js'), 'utf8'); for (const m of ev.matchAll(/https?:\/\/[^'"\s]+/g)) known.add(cleanUrl(m[0])); } catch {}
  const dec = readJSON(path.join(outDir, 'review-decisions.json'), { decided: [] });
  const decided = new Set(dec.decided || []);
  const list = items.filter(i => i.tnr && i.countries.length >= 1 && !known.has(i.url) && !decided.has(i.id))
    .sort((a, b) => (b.score - a.score) || String(b.published).localeCompare(String(a.published))).slice(0, 150);
  return { generatedAt: nowISO, items: list };
}
