// Tiles every 통합 blog/cafe card thumbnail of a run into numbered contact sheets, so the checking session can look at them
// and note which ones show a sale price ("30만", "5만원", "여기노출 ..."), whatever the design (user ask 2026-10-02).
// usage: node cardsheet.js --results=results.json --date=YYYY-MM-DD [--per=48]
//        node cardsheet.js --clean --date=YYYY-MM-DD --vision=vision.json   (after prep.py)
// writes rank-shots/<date>/sheets/sheet_<n>.png and rank-shots/<date>/sheets/sheets.json {date, sheets:[path], tiles:{"<n>":[{kwId,kw,pos,url,author,img}]}}
const fs = require('fs'), path = require('path');
const { chromium } = require('playwright');
const A = {}; for (const a of process.argv.slice(2)) { const m = a.match(/^--([^=]+)(?:=(.*))?$/); if (m) A[m[1]] = m[2] === undefined ? true : m[2]; }
const ROOT = '/mnt/project-files', date = A.date, PER = +(A.per || 48), COLS = 6, TW = 180;
if (A.clean && date) { // after prep.py: keep only the thumbnails that were read as a price, drop the rest and the sheets
  const dir = path.join(ROOT, 'rank-shots', date), sj = path.join(dir, 'sheets', 'sheets.json');
  const keep = new Set(); if (A.vision && fs.existsSync(sj)) { const S = JSON.parse(fs.readFileSync(sj)), V = JSON.parse(fs.readFileSync(A.vision)); for (const n of Object.keys(V)) for (const h of S.tiles[n] || []) keep.add(path.basename(h.img)); }
  let n = 0; const cd = path.join(dir, 'cards'); if (fs.existsSync(cd)) for (const f of fs.readdirSync(cd)) if (!keep.has(f)) { fs.unlinkSync(path.join(cd, f)); n++; }
  fs.rmSync(path.join(dir, 'sheets'), { recursive: true, force: true }); console.log(`removed ${n} card thumbnails, kept ${keep.size}`); process.exit(0); }
if (!A.results || !date) { console.error('need --results and --date'); process.exit(1); }
const R = JSON.parse(fs.readFileSync(A.results));
// one tile per distinct thumbnail (the same post shows up under many keywords)
const tiles = [], bySrc = new Map();
for (const [kwId, x] of Object.entries(R)) for (const c of (x.total && x.total.cards) || []) {
  if (!c.img || !fs.existsSync(path.join(ROOT, c.img))) continue;
  const key = c.url || c.src || c.img; let t = bySrc.get(key);
  if (!t) { t = { img: c.img, hits: [] }; bySrc.set(key, t); tiles.push(t); }
  t.hits.push({ kwId, kw: x.kw, pos: c.pos, url: c.url, author: c.author, img: c.img });
}
(async () => {
  const dir = path.join(ROOT, 'rank-shots', date, 'sheets'); fs.mkdirSync(dir, { recursive: true });
  for (const f of fs.readdirSync(dir)) if (/^sheet_\d+\.png$/.test(f)) fs.unlinkSync(path.join(dir, f));
  const b = await chromium.launch({ executablePath: process.env.CHROMIUM || '/opt/pw-browsers/chromium' });
  const p = await b.newPage({ viewport: { width: COLS * (TW + 8) + 8, height: 800 } });
  const out = { date, sheets: [], tiles: {} };
  for (let s = 0; s * PER < tiles.length; s++) {
    const part = tiles.slice(s * PER, (s + 1) * PER);
    const html = `<html><body style="margin:0;background:#fff;font:bold 18px sans-serif"><div style="display:grid;grid-template-columns:repeat(${COLS},${TW}px);gap:8px;padding:8px">` +
      part.map((t, i) => { const n = s * PER + i + 1; out.tiles[n] = t.hits;
        return `<div style="position:relative;border:1px solid #ccc"><img src="data:image/jpeg;base64,${fs.readFileSync(path.join(ROOT, t.img)).toString('base64')}" style="width:${TW}px;height:${TW}px;object-fit:contain;display:block;background:#f4f4f4"><span style="position:absolute;left:0;top:0;background:#1a56db;color:#fff;padding:1px 6px">${n}</span></div>`; }).join('') + '</div></body></html>';
    await p.setContent(html); const f = path.join(dir, `sheet_${s + 1}.png`);
    await p.screenshot({ path: f, fullPage: true }); out.sheets.push(path.relative(ROOT, f));
  }
  await b.close();
  fs.writeFileSync(path.join(dir, 'sheets.json'), JSON.stringify(out));
  console.log(`${tiles.length} distinct thumbnails in ${out.sheets.length} sheets -> ${dir}`);
})();
