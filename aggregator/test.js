// Offline tests. All content below is FICTIONAL test fixture data served from localhost —
// it is never written to the real data/ folder.  Run:  npm test
process.env.AGG_TEST = '1';
import assert from 'node:assert/strict';
import http from 'node:http';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const lib = await import('./lib.js');
const { main } = await import('./run.js');
const tnr = await import('./import-tnr.js');

let passed = 0, failed = 0;
const t = async (name, fn) => { try { await fn(); passed++; console.log('  PASS', name); } catch (e) { failed++; console.log('  FAIL', name, '\n      ', e.message); } };

/* ---------------- fixtures ---------------- */
let BASE = '';
const rss = () => `<?xml version="1.0"?><rss version="2.0" xmlns:content="http://purl.org/rss/1.0/modules/content/"><channel><title>Test intl</title>
<item><title><![CDATA[Egypt: Journalist arbitrarily detained after deportation from Jordan]]></title><link>${BASE}/a/1</link><pubDate>Tue, 04 Mar 2025 10:00:00 GMT</pubDate><description><![CDATA[<p>An Interpol notice was cited. Egyptian and Jordanian authorities...</p>]]></description></item>
<item><title>Colombia: Peasant leaders threatened</title><link>${BASE}/a/2</link><pubDate>Mon, 03 Mar 2025 10:00:00 GMT</pubDate><description>Unrelated to the region.</description></item>
<item><title>Saudi Arabia: Executions surge, torture alleged</title><link>${BASE}/a/3</link><pubDate>Sun, 02 Mar 2025 10:00:00 GMT</pubDate><description>Report.</description></item>
</channel></rss>`;
const atom = () => `<?xml version="1.0"?><feed xmlns="http://www.w3.org/2005/Atom"><title>Test region</title>
<entry><title>اعتقال صحفي مصري في تركيا بعد ترحيله</title><link rel="alternate" href="${BASE}/b/1"/><published>2025-03-05T08:00:00Z</published><summary>تفاصيل الواقعة</summary></entry>
<entry><title>تقرير عن أوضاع السجون</title><link rel="alternate" href="${BASE}/b/2"/><published>2025-03-01T08:00:00Z</published><summary>سجن وتعذيب</summary></entry>
<entry><title>اجتماع في عمان</title><link rel="alternate" href="${BASE}/b/3"/><published>2025-03-01T08:00:00Z</published><summary>لا علاقة</summary></entry>
</feed>`;
const rss2 = () => `<?xml version="1.0"?><rss version="2.0"><channel><title>Dup</title>
<item><title>Egypt: Journalist arbitrarily detained after deportation from Jordan</title><link>${BASE}/a/1?utm_source=rss</link><pubDate>Tue, 04 Mar 2025 10:00:00 GMT</pubDate><description>dup</description></item></channel></rss>`;
const gdelt = () => JSON.stringify({ articles: [
  { url: `${BASE}/n/1`, title: 'Egyptian activist deported from Turkey, rights group says', seendate: '20250306T120000Z', domain: 'example.org', language: 'English' },
  { url: `${BASE}/n/2`, title: 'Local football results', seendate: '20250306T120000Z', domain: 'example.org', language: 'English' } ] });

const server = http.createServer((req, res) => {
  const u = req.url.split('?')[0];
  const send = (code, type, body) => { res.writeHead(code, { 'Content-Type': type }); res.end(body); };
  if (u === '/robots.txt') return send(200, 'text/plain', 'User-agent: *\nDisallow: /private/\n');
  if (u === '/') return send(200, 'text/html', `<html><head><link rel="alternate" type="application/rss+xml" href="/intl.xml"><link rel="alternate" type="application/rss+xml" href="/comments/feed"></head></html>`);
  if (u === '/intl.xml') return send(200, 'application/rss+xml', rss());
  if (u === '/dup.xml') return send(200, 'application/rss+xml', rss2());
  if (u === '/b/') return send(200, 'text/html', '<html>no link tags</html>');
  if (u === '/feed/') return send(200, 'application/atom+xml', atom());   // found via fallback path
  if (u === '/private/feed.xml') return send(200, 'application/rss+xml', rss());
  if (u === '/boom.xml') return send(500, 'text/plain', 'boom');
  if (u === '/gdelt') return send(200, 'application/json', gdelt());
  send(404, 'text/plain', 'nf');
});
await new Promise(r => server.listen(0, '127.0.0.1', r));
BASE = `http://127.0.0.1:${server.address().port}`;

const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'agg-'));
const srcFile = path.join(tmp, 'sources.json');
const sources = [
  { id: 'a', name: 'Intl A', home: BASE + '/', scope: 'intl', kind: 'report' },
  { id: 'dup', name: 'Intl Dup', feeds: [BASE + '/dup.xml'], scope: 'intl', kind: 'report' },
  { id: 'b', name: 'Region B', home: BASE + '/b/', scope: 'region', kind: 'report', focus: ['SY'] },
  { id: 'c', name: 'Blocked C', feeds: [BASE + '/private/feed.xml'], scope: 'intl', kind: 'report' },
  { id: 'd', name: 'Broken D', feeds: [BASE + '/boom.xml'], scope: 'intl', kind: 'report' },
  { id: 'g', name: 'GDELT test', type: 'gdelt', endpoint: BASE + '/gdelt', queries: ['x'], scope: 'intl', kind: 'news' }
];
fs.writeFileSync(srcFile, JSON.stringify({ sources }));
const out = path.join(tmp, 'data');

console.log('\nTagging');
await t('English country + demonym tagging', () => assert.deepEqual(lib.tagCountries('Egypt: Egyptian journalist held in Jordan', ''), ['EG', 'JO']));
await t('Arabic tagging with prefixes (وبمصر / للمصريين)', () => {
  assert.ok(lib.tagCountries('اعتقال وبمصر', '').includes('EG'));
  assert.ok(lib.tagCountries('حقوق للمصريين في تركيا', '').includes('EG'));
});
await t('Bare "عمان" is NOT tagged as Oman or Jordan (ambiguous)', () => { assert.deepEqual(lib.tagCountries('اجتماع في عمان', ''), []); });
await t('"سلطنة عمان" is tagged Oman', () => assert.ok(lib.tagCountries('زيارة سلطنة عمان', '').includes('OM')));
await t('Lower-case "turkey" (the bird) is not tagged', () => assert.deepEqual(lib.tagCountries('Roast turkey recipe', ''), []));
await t('Single passing mention in summary only is not enough', () => assert.deepEqual(lib.tagCountries('Report on prisons', 'Visits included Egypt.'), []));
await t('Topics detected in EN/AR/FR', () => {
  assert.ok(lib.detectTopics('Activist deported', '').topics.includes('deportation'));
  assert.ok(lib.detectTopics('ترحيل ناشط', '').topics.includes('deportation'));
  assert.ok(lib.detectTopics('Répression transnationale en Égypte', '').topics.includes('tnr'));
});

console.log('\nPipeline (run 1)');
const r1 = await main({ sources: srcFile, out, noRobots: false });
const items = r1.items, byUrl = Object.fromEntries(items.map(i => [i.url.replace(BASE, ''), i]));
await t('Irrelevant (Colombia) item dropped', () => assert.ok(!byUrl['/a/2']));
await t('Egypt/Jordan item kept, flagged TNR, tagged EG+JO', () => { const i = byUrl['/a/1']; assert.ok(i); assert.deepEqual(i.countries, ['EG', 'JO']); assert.equal(i.tnr, true); });
await t('Duplicate URL (utm param) merged into one item', () => assert.equal(items.filter(i => i.url.includes('/a/1')).length, 1));
await t('Autodiscovery ignored the comments feed and used the main feed', () => assert.ok(r1.healths.find(h => h.id === 'a').ok));
await t('Fallback path (/feed/) found when homepage has no <link>', () => assert.ok(byUrl['/b/1']));
await t('Arabic item tagged EG+TR; focus country added to region source', () => { assert.deepEqual(byUrl['/b/1'].countries, ['EG', 'SY', 'TR']); assert.deepEqual(byUrl['/b/2'].countries, ['SY']); });
await t('Ambiguous "عمان" item dropped (no topic, no country)', () => assert.ok(!byUrl['/b/3']));
await t('robots.txt Disallow respected and reported in health', () => { const h = r1.healths.find(h => h.id === 'c'); assert.equal(h.ok, false); assert.match(h.error, /robots/); });
await t('HTTP 500 source reported as failed, others unaffected', () => assert.equal(r1.healths.find(h => h.id === 'd').ok, false));
await t('GDELT news kept only when relevant', () => { assert.ok(byUrl['/n/1']); assert.ok(!byUrl['/n/2']); assert.equal(byUrl['/n/1'].kind, 'news'); });
await t('Stats: byCountry, pairs (co-mention) and totals', () => {
  assert.ok(r1.stats.byCountry.EG.total >= 3); assert.ok(r1.stats.pairs.some(p => p[0] === 'EG' && p[1] === 'JO'));
  assert.equal(r1.stats.totals.items, items.length);
});
await t('Output files written (reports, stats, health, meta, shards)', () => {
  for (const f of ['reports.json', 'stats.json', 'health.json', 'meta.json', 'by-country/EG.json']) assert.ok(fs.existsSync(path.join(out, f)), f);
  const meta = JSON.parse(fs.readFileSync(path.join(out, 'meta.json'), 'utf8')); assert.ok(meta.countries.EG && meta.topics.tnr);
});

console.log('\nPipeline (run 2: history, idempotence, safety)');
const firstSeen = byUrl['/a/1'].firstSeen;
await new Promise(r => setTimeout(r, 15));
const r2 = await main({ sources: srcFile, out });
await t('Second run does not duplicate items', () => assert.equal(r2.items.length, items.length));
await t('firstSeen preserved across runs', () => assert.equal(r2.items.find(i => i.url.includes('/a/1')).firstSeen, firstSeen));
fs.writeFileSync(srcFile, JSON.stringify({ sources: [{ id: 'd', name: 'Broken D', feeds: [BASE + '/boom.xml'], scope: 'intl', kind: 'report' }] }));
const r3 = await main({ sources: srcFile, out });
await t('If ALL sources fail, previous data is kept (never wiped)', () => { assert.equal(r3.allFailed, true); assert.equal(r3.items.length, items.length); assert.equal(JSON.parse(fs.readFileSync(path.join(out, 'reports.json'), 'utf8')).items.length, items.length); });

console.log('\nTNR CSV import');
const csv = 'العنوان,التاريخ,بلد الأصل,الدولة المضيفة,نوع الانتهاك,المصدر,الرابط,تم التحقق\n"حالة اختبار 1",2024,مصر,تركيا,ترحيل,تقرير,https://example.org/x?utm_source=a,نعم\n"Test case 2",2023,Syria,Jordan,detention,,,no\n"Bad row",2022,Atlantis,Narnia,x,,,yes\n';
const res = tnr.mapRows(tnr.parseCSV(csv));
await t('Arabic headers recognised', () => assert.deepEqual(Object.keys(res.columns).sort(), ['date', 'host', 'origin', 'source', 'title', 'type', 'url', 'verified']));
await t('Countries mapped (Arabic and English names), bad row skipped', () => { assert.equal(res.items.length, 2); assert.deepEqual([res.items[0].origin, res.items[0].host], ['EG', 'TR']); assert.deepEqual([res.items[1].origin, res.items[1].host], ['SY', 'JO']); assert.equal(res.skipped.length, 1); });
await t('--require-verified drops unverified rows; tracking params stripped', () => { const v = tnr.mapRows(tnr.parseCSV(csv), { requireVerified: true }); assert.equal(v.items.length, 1); assert.ok(!v.items[0].url.includes('utm_')); });

server.close();
console.log(`\n${passed} passed, ${failed} failed`);
process.exit(failed ? 1 : 0);
