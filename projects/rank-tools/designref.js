const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const { execFile } = require('child_process');
const RT = '/mnt/project-files/rank-tools';
const TM = require(RT + '/thumbmatch.js');
const src = fs.readFileSync(RT + '/rank.js', 'utf8');
const ex = src.slice(src.indexOf('const EXTRACT = ') + 'const EXTRACT = '.length, src.indexOf('\nasync function runTab'));
const EXTRACT = eval('(' + ex.trim().replace(/;\s*$/, '') + ')');
const OUT = '/mnt/project-files/design-ref';
const KWS = (process.argv[2] || '').split(',').filter(Boolean);
const MAX = 25;
const sleep = ms => new Promise(r => setTimeout(r, ms));
const curl = u => new Promise(res => execFile('curl', ['-s', '--max-time', '20', '-H', 'Referer: https://search.naver.com/', u], { encoding: 'buffer', maxBuffer: 50e6 }, (e, o) => res(e || !o || o.length < 1000 ? null : o)));
function origOf(s) {
  try { const U = new URL(s); const o = U.searchParams.get('src'); if (!o) return [s];
    const b = 'https://search.pstatic.net/common/?src=' + encodeURIComponent(o); return [b, b + '&type=f640_640']; } catch (e) { return [s]; }
}
async function isOurs(buf) {
  let g; try { g = (await TM.grid(buf)).g; } catch (e) { return null; }
  const TH = await TM.loadThumbs(); let best = { s: -1 };
  for (const [cid, ts] of Object.entries(TH)) for (const t of ts) { const sc = TM.corr(g, t.g, t.mask); if (sc > best.s) best = { s: sc, cid }; }
  return best;
}
(async () => {
  const b = await chromium.launch();
  const dec = await (await b.newContext()).newPage(); await dec.setContent('<html><body></body></html>'); TM.setDecoder(dec);
  const TH = await TM.loadThumbs(); console.log('thumb sets:', Object.keys(TH).join(','));
  const ctx = await b.newContext({ viewport: { width: 1280, height: 900 }, deviceScaleFactor: 2, locale: 'ko-KR', userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/141.0.0.0 Safari/537.36' });
  const summary = {};
  for (const kw of KWS) {
    const dir = path.join(OUT, kw); if (fs.existsSync(path.join(dir, 'index.json')) && !process.env.FORCE) { console.log('SKIP', kw); continue; } fs.mkdirSync(dir, { recursive: true });
    const seen = new Set(); const items = []; let skipOurs = 0, skipPromo = 0;
    for (const tab of ['total', 'blog']) {
      if (items.length >= MAX) break;
      const q = encodeURIComponent(kw);
      const url = tab === 'blog' ? `https://search.naver.com/search.naver?ssc=tab.blog.all&query=${q}` : `https://search.naver.com/search.naver?query=${q}`;
      const page = await ctx.newPage();
      try {
        await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 30000 });
        for (let i = 0; i < 12; i++) { await page.mouse.wheel(0, 1500); await sleep(350); }
        await page.evaluate(() => scrollTo(0, 0)); await sleep(300);
        const cards = await page.evaluate(EXTRACT, tab);
        const counted = cards.filter(c => !c.skip && (c.t === 'blog' || c.t === 'cafe') && c.th != null).slice(0, tab === 'blog' ? 30 : 20);
        for (const c of counted) {
          if (items.length >= MAX) break;
          if (seen.has(c.key)) continue; seen.add(c.key);
          const el = await page.$(`img[data-rkth="${c.th}"]`); if (!el) continue;
          await el.scrollIntoViewIfNeeded({ timeout: 2000 }).catch(() => {});
          await page.waitForFunction(e => e.complete && e.naturalWidth > 0, el, { timeout: 1500 }).catch(() => {});
          const s = await el.evaluate(e => e.currentSrc || e.src || '').catch(() => '');
          let buf = null, how = 'shot';
          for (const u of origOf(s)) { buf = await curl(u); if (buf) { how = 'orig'; break; } }
          if (!buf) buf = await el.screenshot({ type: 'jpeg', quality: 90, timeout: 3000 }).catch(() => null);
          if (!buf) continue;
          const m = await isOurs(buf);
          if (m && m.cid === '_promo' && m.s >= TM.PROMO_THRESH) { skipPromo++; continue; }
          if (m && m.cid !== '_promo' && m.s >= TM.THRESH) { skipOurs++; continue; }
          // normalise to jpg through the decoder page
          const jpg = await dec.evaluate(async b64 => { const img = new Image(); img.src = 'data:image/*;base64,' + b64; await img.decode(); const c = document.createElement('canvas'); const k = Math.min(1, 1000 / Math.max(img.naturalWidth, img.naturalHeight)); c.width = Math.round(img.naturalWidth * k); c.height = Math.round(img.naturalHeight * k); const x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height); x.drawImage(img, 0, 0, c.width, c.height); return { d: c.toDataURL('image/jpeg', 0.92).split(',')[1], w: c.width, h: c.height }; }, buf.toString('base64')).catch(() => null);
          if (!jpg) continue;
          const n = items.length + 1; fs.writeFileSync(path.join(dir, n + '.jpg'), Buffer.from(jpg.d, 'base64'));
          items.push({ n, tab, t: c.t, url: c.url, author: c.author, title: c.title, how, w: jpg.w, h: jpg.h });
        }
      } catch (e) { console.log(kw, tab, 'ERR', e.message.slice(0, 120)); }
      await page.close();
    }
    fs.writeFileSync(path.join(dir, 'index.json'), JSON.stringify(items, null, 1));
    // contact sheet: 5 columns, 200px tiles, numbered
    const tiles = items.map(it => `<div class=t><img src="data:image/jpeg;base64,${fs.readFileSync(path.join(dir, it.n + '.jpg')).toString('base64')}"><b>${it.n}</b></div>`).join('');
    const sp = await (await b.newContext({ viewport: { width: 1060, height: 400 } })).newPage();
    await sp.setContent(`<html><body style="margin:0;background:#fff;font-family:sans-serif"><div style="padding:8px 10px;font:bold 18px sans-serif">${kw} (${items.length})</div><div style="display:grid;grid-template-columns:repeat(5,200px);gap:10px;padding:0 10px 10px"><style>.t{position:relative;width:200px;height:200px;border:1px solid #ddd;border-radius:6px;overflow:hidden}.t img{width:100%;height:100%;object-fit:cover}.t b{position:absolute;left:0;top:0;background:#1a56db;color:#fff;padding:2px 6px;font-size:14px}</style>${tiles}</div></body></html>`);
    await sp.waitForFunction(() => [...document.images].every(i => i.complete)).catch(() => {});
    await sp.screenshot({ path: path.join(OUT, `sheet_${kw}.jpg`), type: 'jpeg', quality: 85, fullPage: true });
    await sp.context().close();
    summary[kw] = { saved: items.length, orig: items.filter(i => i.how === 'orig').length, skipOurs, skipPromo };
    console.log(kw, JSON.stringify(summary[kw]));
  }
  { let old = {}; try { old = JSON.parse(fs.readFileSync(path.join(OUT, 'summary.json'))); } catch (e) {} fs.writeFileSync(path.join(OUT, 'summary.json'), JSON.stringify({ ...old, ...summary }, null, 1)); }
  await b.close();
})();
