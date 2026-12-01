const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const { execFile } = require('child_process');
const RT = '/mnt/project-files/rank-tools', OUT = process.env.OUT || '/mnt/project-files/design-ref/posts', MINW = +(process.env.MINW || 100);
const TM = require(RT + '/thumbmatch.js');
const src = fs.readFileSync(RT + '/rank.js', 'utf8');
const EXTRACT = eval('(' + src.slice(src.indexOf('const EXTRACT = ') + 16, src.indexOf('\nasync function runTab')).trim().replace(/;\s*$/, '') + ')');
const MUA = 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1';
const KWS = process.argv[2].split(',');
// OUT=<dir> MINW=300 node postref.js '<kw>,<kw>' (posts2: MINW=300; stickers on storep-phinf are never collected)
const sleep = ms => new Promise(r => setTimeout(r, ms));
const get = (u, ref, bin) => new Promise(res => execFile('curl', ['-s', '--max-time', '25', '-A', MUA, '-H', 'Referer: ' + ref, u], { encoding: bin ? 'buffer' : 'utf8', maxBuffer: 80e6 }, (e, o) => res(e || !o || o.length < 200 ? null : o)));
(async () => {
  const b = await chromium.launch();
  const dec = await (await b.newContext()).newPage(); await dec.setContent('<html><body></body></html>');
  const ctx = await b.newContext({ viewport: { width: 1280, height: 900 }, locale: 'ko-KR' }); const page = await ctx.newPage();
  const sum = {};
  for (const kw of KWS) {
    const dir = path.join(OUT, kw); if (fs.existsSync(path.join(dir, 'index.json')) && !process.env.FORCE) { console.log('SKIP', kw); continue; } fs.mkdirSync(dir, { recursive: true });
    let cards = [];
    for (let t = 0; t < 3 && cards.length < 10; t++) {
      await page.goto('https://search.naver.com/search.naver?ssc=tab.blog.all&query=' + encodeURIComponent(kw), { waitUntil: 'domcontentloaded', timeout: 30000 }); await sleep(2000);
      for (let i = 0; i < 5; i++) { await page.mouse.wheel(0, 1500); await sleep(350); }
      const tmap = await page.evaluate(() => { const m = {}; for (const a of document.querySelectorAll('#main_pack a[href*="blog.naver.com"]')) { const x = a.href.match(/blog\.naver\.com\/([A-Za-z0-9_-]+)\/(\d+)/); if (!x) continue; const k = 'https://blog.naver.com/' + x[1] + '/' + x[2]; const t = (a.innerText || '').trim().split('\n')[0]; if (t.length < 8 || /새 창/.test(t)) continue; if (!m[k] || t.length < m[k].length) m[k] = t; } return m; });
      cards = (await page.evaluate(EXTRACT, 'blog')).filter(c => !c.skip && c.t === 'blog').slice(0, 10).map(c => ({ ...c, title: tmap[c.url] || c.title }));
    }
    const idx = []; let tot = 0;
    for (let r = 0; r < cards.length; r++) {
      const c = cards[r]; const m = c.url.match(/blog\.naver\.com\/([^/]+)\/(\d+)/);
      const html = await get(`https://m.blog.naver.com/${m[1]}/${m[2]}`, 'https://m.blog.naver.com/');
      const title = html ? ((html.match(/og:title" content="([^"]*)"/) || [])[1] || c.title) : c.title;
      const imgs = html ? TM.blogImgs(html) : [];
      let n = 0;
      for (const im of imgs) {
        if (n >= 15) break;
        let buf = null; for (const u of [im.u + '?type=w966', im.u + '?type=w773', im.u]) { buf = await get(u, 'https://m.blog.naver.com/', true); if (buf) break; }
        if (!buf) continue;
        const j = await dec.evaluate(async ([b64, MINW]) => { const img = new Image(); img.src = 'data:image/*;base64,' + b64; await img.decode(); const W = img.naturalWidth, H = img.naturalHeight; if (W < MINW || H < 100) return { small: 1 }; const k = Math.min(1, 1000 / Math.max(W, H)); const cv = document.createElement('canvas'); cv.width = Math.round(W * k); cv.height = Math.round(H * k); const x = cv.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, cv.width, cv.height); x.drawImage(img, 0, 0, cv.width, cv.height); return { d: cv.toDataURL('image/jpeg', 0.9).split(',')[1], w: cv.width, h: cv.height }; }, [buf.toString('base64'), MINW]).catch(() => null);
        if (!j || j.small) continue;
        n++; const file = `${r + 1}_${n}.jpg`; fs.writeFileSync(path.join(dir, file), Buffer.from(j.d, 'base64'));
        idx.push({ file, rank: r + 1, postTitle: title.replace(/&quot;/g, '"').replace(/&amp;/g, '&').replace(/&#39;/g, "'").replace(/&middot;/g, '·').replace(/&lt;/g, '<').replace(/&gt;/g, '>'), url: c.url, author: c.author, w: j.w, h: j.h });
      }
      tot += n; console.log(kw, r + 1, n, title.slice(0, 40), c.author);
    }
    fs.writeFileSync(path.join(dir, 'index.json'), JSON.stringify(idx, null, 1));
    // contact sheet: one row per post, 160px tiles, numbered rank_n
    const rows = [...new Set(idx.map(i => i.rank))].map(rk => { const its = idx.filter(i => i.rank === rk); return `<div class=r><div class=h>${rk}. ${its[0].postTitle.replace(/</g, '&lt;').slice(0, 70)} <i>${its[0].author.replace(/</g, '&lt;')}</i></div><div class=g>${its.map(i => `<div class=t><img src="data:image/jpeg;base64,${fs.readFileSync(path.join(dir, i.file)).toString('base64')}"><b>${i.file.replace('.jpg', '')}</b></div>`).join('')}</div></div>`; }).join('');
    const sp = await (await b.newContext({ viewport: { width: 2700, height: 400 } })).newPage();
    await sp.setContent(`<html><body style="margin:0;background:#fff;font-family:sans-serif"><style>.r{padding:6px 10px;border-bottom:1px solid #eee}.h{font:bold 15px sans-serif;margin:4px 0}.h i{font-weight:normal;color:#666}.g{display:flex;gap:6px}.t{position:relative;width:160px;height:160px;flex:none;border:1px solid #ddd;overflow:hidden;border-radius:4px}.t img{width:100%;height:100%;object-fit:cover}.t b{position:absolute;left:0;top:0;background:#1a56db;color:#fff;font-size:12px;padding:1px 4px}</style><div style="padding:8px 10px;font:bold 20px sans-serif">${kw} (${idx.length}장)</div>${rows}</body></html>`);
    await sp.waitForFunction(() => [...document.images].every(i => i.complete)).catch(() => {});
    const w = await sp.evaluate(() => Math.max(...[...document.querySelectorAll('.g')].map(g => g.scrollWidth)) + 30);
    await sp.setViewportSize({ width: Math.max(800, w), height: 400 });
    await sp.screenshot({ path: path.join(OUT, `sheet_${kw}.jpg`), type: 'jpeg', quality: 82, fullPage: true });
    await sp.context().close();
    sum[kw] = { posts: cards.length, images: tot }; console.log('SUM', kw, JSON.stringify(sum[kw]));
  }
  await b.close();
})();
