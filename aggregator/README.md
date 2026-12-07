# Safety Compass — regional reports aggregator
# أداة تجميع التقارير الحقوقية الإقليمية

**ما تفعله / What it does** — Every run it visits the public feeds of ~30 human rights organisations (HRW, Amnesty, OHCHR, Freedom House, Front Line Defenders, Citizen Lab, CPJ, regional and national groups…), plus the GDELT news index (and optionally ReliefWeb), keeps items about the MENA region, tags each by **country** and **topic** (Arabic / English / French), flags **transnational repression**, de-duplicates, accumulates history, and writes static JSON into `../data/`. The tool pages (`en.html`, `ar.html`) and `monitor.html` read those files. No server or database is needed.

## Output (`data/`)
| File | Purpose |
|---|---|
| `reports.json` | newest ≤2,500 items (title, link, source, date, countries, topics, TNR flag) |
| `by-country/XX.json` | newest 120 items per country — used by the results page |
| `stats.json` | counts by country / topic / month / source and TNR co-mention pairs |
| `health.json` | which sources responded, how many items, last success, error text |
| `meta.json` | last update time, country and topic names |
| `tnr-cases.json` | **EHRF's own verified cases** (from `import-tnr.js`) — shown above automated reports |

## Option A — fully automatic (recommended)
1. Put this whole folder in a GitHub repository.
2. In Netlify: *Add new site → Import from Git* and pick the repository (publish directory: the repository root).
3. In GitHub: *Settings → Secrets → Actions* add `AGG_CONTACT` (an EHRF contact email — it is sent in the crawler's User-Agent so site owners can reach you). Optional: `RELIEFWEB_APPNAME`.
4. *Actions → Aggregate MENA human rights reports → Run workflow*. After that it runs daily and Netlify redeploys on every update.

## Option B — manual
```
cd aggregator
npm install
AGG_CONTACT=you@example.org node run.js      # writes ../data
```
Then drag the folder onto Netlify Drop as before (you can leave out `aggregator/` and `.github/`).

## Import EHRF's verified TNR cases
Export the TNR workbook sheet to CSV (UTF-8) and run: `node import-tnr.js cases.csv --require-verified`.
Headers are recognised in Arabic or English (title/العنوان, date/التاريخ, origin/بلد الأصل, host/الدولة المضيفة, type/نوع الانتهاك, source/المصدر, url/الرابط, verified/تم التحقق). Rows with unrecognised country names are listed so you can fix the spelling.

## Adding / removing sources
Edit `sources.json`. Give a `home` URL and the feed is auto-discovered, or list `feeds` explicitly. `scope: "intl"` keeps only items that mention a MENA country; `"region"` keeps everything on rights topics; `focus: ["EG"]` adds a default country. **Check `data/health.json` after the first run** — some sites may not publish a feed or may block automated access; failed sources are reported, never hidden.

## Good practice built in
robots.txt is respected · one request per host per ~1.2 s · GDELT queries spaced 5.5 s · identifying User-Agent · only titles + ≤280-char excerpts are stored, with a link to the original · if every source fails the previous data is kept · `npm test` runs offline tests with fictional fixtures.

## Limits you should know
* Tags come from keyword matching: expect some misses and false hits. Bare "عمان" is deliberately ignored (Oman vs Amman).
* "Pairs" in `stats.json` are *co-mentions* of two countries, not a verified origin → destination direction.
* Items are **leads, not verified facts**. Anything shown as "EHRF verified" comes only from `tnr-cases.json`.
* ReliefWeb and some feed addresses were written without live access to those services — confirm them from the first `health.json`.

## Reviewing new cases (review.html)

Each daily run also writes `data/candidates.json`: possible new transnational-repression cases that are not yet in `evidence.js` and have not been decided. Nothing in it affects risk scores.

1. Open `https://<your-site>/review.html` (not linked from the public pages, and marked noindex).
2. For each item: **Turn into a case** (check the source, write a short summary in English and Arabic, approve) or **Not relevant**.
3. Paste the weekly research drafts into the **Weekly drafts** tab and check them the same way.
4. Click **Export updated files**. Upload `evidence.js` to the main folder and `review-decisions.json` to `data/` in the GitHub repository. Netlify republishes and the new cases start counting in assessments.
