import { fetchText, parseFeed, discoverFeeds, stripHtml, toISO, truncate } from './lib.js';
import { COUNTRIES, MENA_CODES } from './gazetteer.js';

const FALLBACK_PATHS = ['/feed/', '/rss.xml', '/feed', '/feed.xml', '/rss', '/atom.xml', '/index.xml'];

/* ------- RSS / Atom: explicit feeds, else autodiscovery, else common paths ------- */
export async function fetchFeedSource(src) {
  const health = { id: src.id, name: src.name, type: 'feed', ok: false, items: 0, feedUrl: null, error: null };
  const raws = [];
  const tryFeed = async url => {
    try {
      const its = parseFeed(await fetchText(url));
      if (its.length) return its;
      health.error = `no items at ${url}`;
    } catch (e) { health.error = `${url}: ${e.message}`; }
    return [];
  };
  const maxFeeds = src.maxFeeds || 2, used = [];
  let candidates = [...(src.feeds || [])];
  if (!candidates.length && src.home) {
    try { candidates = discoverFeeds(await fetchText(src.home), src.home); }
    catch (e) { health.error = `home: ${e.message}`; }
  }
  const pools = [candidates];
  if (src.home) pools.push(FALLBACK_PATHS.map(p => new URL(p, src.home).href));
  for (const pool of pools) {
    for (const url of [...new Set(pool)]) {
      if (used.length >= maxFeeds) break;
      const its = await tryFeed(url);
      if (its.length) {
        used.push(url); raws.push(...its);
        if (src.pages > 1 && /\/feed\/?$/.test(url)) {           // WordPress-style paging for first-run history
          for (let p = 2; p <= src.pages; p++) { const more = await tryFeed(`${url.replace(/\/$/, '')}/?paged=${p}`); if (!more.length) break; raws.push(...more); }
        }
      }
    }
    if (used.length) break;
  }
  if (used.length) { health.ok = true; health.error = null; health.feedUrl = used.join(' , '); }
  health.items = raws.length;
  return { raws, health };
}

/* ------- GDELT DOC 2.0 (free, no key): news articles matching TNR queries ------- */
const gdeltDate = s => /^\d{8}T\d{6}Z$/.test(s || '') ? `${s.slice(0, 4)}-${s.slice(4, 6)}-${s.slice(6, 8)}T${s.slice(9, 11)}:${s.slice(11, 13)}:${s.slice(13, 15)}Z` : toISO(s);
export async function fetchGdelt(src) {
  const health = { id: src.id, name: src.name, type: 'gdelt', ok: false, items: 0, feedUrl: src.endpoint || 'api.gdeltproject.org', error: null };
  const raws = [], endpoint = src.endpoint || 'https://api.gdeltproject.org/api/v2/doc/doc';
  let okQueries = 0, lastErr = null;
  for (const q of src.queries || []) {
    const url = `${endpoint}?query=${encodeURIComponent(q)}&mode=ArtList&format=json&maxrecords=${src.maxrecords || 75}&timespan=${src.timespan || '7d'}&sort=DateDesc`;
    try {
      const body = await fetchText(url, { api: true });
      let j; try { j = JSON.parse(body); } catch { throw new Error('non-JSON response: ' + truncate(body, 80)); }
      okQueries++;
      for (const a of j.articles || []) {
        if (!a.url || !a.title) continue;
        raws.push({ title: stripHtml(a.title), link: a.url, date: gdeltDate(a.seendate), summary: '', sourceName: a.domain || 'news', lang: /arab/i.test(a.language) ? 'ar' : /fren/i.test(a.language) ? 'fr' : 'en' });
      }
    } catch (e) { lastErr = e.message; }
    if (!process.env.AGG_TEST) await new Promise(r => setTimeout(r, 5500));   // GDELT asks for ~1 request / 5 s
  }
  health.ok = okQueries > 0; health.items = raws.length; health.error = health.ok ? null : lastErr;
  return { raws, health };
}

/* ------- ReliefWeb API v2 (optional; needs an approved appname in RELIEFWEB_APPNAME) ------- */
export async function fetchReliefWeb(src) {
  const health = { id: src.id, name: src.name, type: 'reliefweb', ok: false, items: 0, feedUrl: 'api.reliefweb.int', error: null };
  const appname = process.env.RELIEFWEB_APPNAME;
  if (!appname) { health.error = 'skipped: RELIEFWEB_APPNAME not set'; health.skipped = true; return { raws: [], health }; }
  const iso3 = MENA_CODES.map(c => COUNTRIES[c].iso3);
  const body = JSON.stringify({
    limit: src.limit || 100, sort: ['date.created:desc'],
    fields: { include: ['title', 'url_alias', 'url', 'date.original', 'date.created', 'source.name', 'country.name', 'country.iso3', 'body'] },
    filter: { operator: 'AND', conditions: [
      { field: 'country.iso3', value: iso3, operator: 'OR' },
      { field: 'theme.name', value: src.themes || ['Protection and Human Rights'], operator: 'OR' } ] }
  });
  try {
    const txt = await fetchText(`${src.endpoint || 'https://api.reliefweb.int/v2/reports'}?appname=${encodeURIComponent(appname)}`, { api: true, method: 'POST', body, headers: { 'Content-Type': 'application/json' } });
    const j = JSON.parse(txt), raws = [];
    for (const d of j.data || []) {
      const f = d.fields || {}; if (!f.title) continue;
      const link = f.url || (f.url_alias ? `https://reliefweb.int${f.url_alias}` : null); if (!link) continue;
      const src0 = Array.isArray(f.source) ? f.source[0] : f.source;
      raws.push({ title: stripHtml(f.title), link, date: toISO(f.date && (f.date.original || f.date.created)), summary: truncate(stripHtml(f.body || ''), 600), sourceName: (src0 && src0.name) || 'ReliefWeb' });
    }
    health.ok = true; health.items = raws.length;
    return { raws, health };
  } catch (e) { health.error = e.message; return { raws: [], health }; }
}

export const FETCHERS = { feed: fetchFeedSource, gdelt: fetchGdelt, reliefweb: fetchReliefWeb };
