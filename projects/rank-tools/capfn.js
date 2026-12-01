const fs = require('fs');
// Capture style approved by the user: search header on top, the result section below, a red box around the clinic card(s).
// j: {url, urls?, out}. Every clinic card gets a red box and every boxed card is in the picture: cards within FAR css px
// of each other share one crop (1 card above the first to 1 card below the last); groups further apart get their own
// crop, stitched under the header with a "중간 생략" divider. A lone card keeps the single-card section crop.
const FAR = 2500;
async function capture(page, ctx, j) {
      const urls = (j.urls && j.urls.length ? j.urls : [j.url]);
      const sels = urls.map(u => { const m = u.match(/naver\.com\/([^/]+)\/(\d+)/); return `a[href*="${m[1]}/${m[2]}"]`; });
      let ok = false;
      for (let i = 0; i < 15 && !ok; i++) { ok = await page.evaluate(s => !!document.querySelector(s), sels[0]); if (!ok) { await page.evaluate(() => scrollBy(0, 1500)); await page.waitForTimeout(600); } }
      if (!ok) throw new Error('card not found');
      for (let i = 0; i < 10; i++) { const miss = await page.evaluate(ss => ss.filter(s => !document.querySelector(s)).length, sels); if (!miss) break; await page.evaluate(() => scrollBy(0, 1500)); await page.waitForTimeout(500); }
      const g = await page.evaluate(({ sels, FAR }) => {
        // hide banners/popups and sticky bits
        window.scrollTo(0, 0);
        const qEl = document.querySelector('#nx_query') || document.querySelector('input[name=query]');
        for (const x of document.querySelectorAll('*')) { const ps = getComputedStyle(x).position; if (ps !== 'fixed' && ps !== 'sticky') continue; if (qEl && x.contains(qEl)) { x.style.setProperty('position', 'static', 'important'); continue; } if (ps === 'fixed') x.style.setProperty('display', 'none', 'important'); else x.style.setProperty('position', 'static', 'important'); }
        document.querySelectorAll('[class*="whale"]:not(:has(input)), [class*="ban_"]:not(:has(input))').forEach(x => x.style.setProperty('display', 'none', 'important'));
        const MK = '.sds-comps-profile';
        // card = nearest .sc_new ancestor if it's not huge, else profile-based block
        const cardOf = a => {
          let card = a.closest('.sc_new');
          if (!card || card.querySelectorAll(MK).length > 1 || card.getBoundingClientRect().height > 700) {
            let e = a;
            while (e.parentElement && e.parentElement.querySelectorAll(MK).length <= 1) e = e.parentElement;
            card = e;
          }
          return card;
        };
        const R = el => { const r = el.getBoundingClientRect(); return { x: r.left + scrollX, y: r.top + scrollY, w: r.width, h: r.height }; };
        const box = card => {
          const cr = card.getBoundingClientRect();
          const ov = document.createElement('div');
          Object.assign(ov.style, { position: 'absolute', left: (cr.left + scrollX + 4) + 'px', top: (cr.top + scrollY + 2) + 'px', width: (cr.width - 8) + 'px', height: (cr.height - 4) + 'px', border: '3px solid #ff0000', boxSizing: 'border-box', zIndex: 99999, pointerEvents: 'none', borderRadius: '6px' });
          document.body.appendChild(ov);
        };
        const cards = [];
        for (const s of sels) { const a = document.querySelector(s); if (!a) continue; const c = cardOf(a); const r = c.getBoundingClientRect(); if (r.height > 0 && !cards.includes(c)) cards.push(c); }
        cards.sort((x, y) => R(x).y - R(y).y);
        const first = cards.find(c => c.contains(document.querySelector(sels[0]))) || cards[0];
        cards.forEach(box);
        const hdrEl = (document.querySelector('#nx_query') || document.querySelector('input[name=query]')).closest('form') || document.querySelector('#header');
        const h = R(hdrEl);
        const mainEl = document.querySelector('#main_pack');
        const root = mainEl || document.body;
        mainR = R(root);
        const tops = [...root.querySelectorAll(MK)].map(p => p.getBoundingClientRect().top + scrollY).sort((x, y) => x - y);
        // single card: its section, trimmed to ~2 cards above / below (the approved single-card style)
        const single = card => {
          let sec = card.parentElement;
          while (sec && sec !== document.body && !(sec.matches('.spw_fsolid, .sp_nreview, .api_subject_bx, section') && sec.querySelectorAll(MK).length > 1)) sec = sec.parentElement;
          if (!sec || sec === document.body) sec = card.parentElement;
          const s = R(sec), c = R(card);
          const sibs = [...sec.querySelectorAll(MK)].map(p => p.getBoundingClientRect().top + scrollY).sort((x, y) => x - y);
          const idx = sibs.findIndex(t => t >= c.y - 2);
          let y0 = s.y, y1 = s.y + s.h;
          if (idx > 2) y0 = sibs[idx - 2] - 20;
          if (idx >= 0 && idx + 3 < sibs.length) y1 = sibs[idx + 3] - 20;
          y0 = Math.min(y0, c.y - 20); y1 = Math.max(y1, c.y + c.h + 20);
          if (y1 - y0 > 1600) { y0 = Math.max(y0, c.y - 500); y1 = Math.min(y1, c.y + c.h + 500); }
          return [y0, y1];
        };
        // several cards: from 1 card above the first to 1 card below the last
        const multi = (ca, cb) => {
          const a = R(ca), b = R(cb);
          const i0 = tops.findIndex(t => t >= a.y - 2), i1 = tops.findIndex(t => t >= b.y + b.h - 2);
          let y0 = i0 > 0 ? tops[i0 - 1] - 20 : a.y - 20;
          let y1 = i1 >= 0 && i1 + 1 < tops.length ? tops[i1 + 1] - 20 : b.y + b.h + 200;
          y0 = Math.max(Math.min(y0, a.y - 20), a.y - 600); y1 = Math.min(Math.max(y1, b.y + b.h + 20), b.y + b.h + 600);
          return [y0, y1];
        };
        // group cards whose span stays within FAR px; each group becomes one crop
        const groups = [];
        for (const c of cards) { const g = groups[groups.length - 1]; if (g && R(c).y + R(c).h - R(g[0]).y <= FAR) g.push(c); else groups.push([c]); }
        let segs = groups.map(g => g.length === 1 ? single(g[0]) : multi(g[0], g[g.length - 1]));
        segs.sort((x, y) => x[0] - y[0]);
        const merged = [];
        for (const sg of segs) { const l = merged[merged.length - 1]; if (l && sg[0] <= l[1] + 40) l[1] = Math.max(l[1], sg[1]); else merged.push(sg.slice()); }
        const W = mainR.x + mainR.w;
        return { boxes: cards.length, hdr: { x: 0, y: Math.max(0, h.y - 14), w: W, h: h.h + 28 }, secs: merged.map(([y0, y1]) => ({ x: 0, y: y0 - 12, w: W, h: (y1 - y0) + 24 })) };
      }, { sels, FAR });
      await page.waitForTimeout(800);
      const clip = r => ({ x: r.x, y: r.y, width: r.w, height: r.h });
      const h = await page.screenshot({ clip: clip(g.hdr), fullPage: true });
      const ss = []; for (const r of g.secs) ss.push(await page.screenshot({ clip: clip(r), fullPage: true }));
      const W = Math.round(g.hdr.w);
      const gap = '<div style="height:34px;background:#f1f3f5;border-top:1px solid #dfe3e8;border-bottom:1px solid #dfe3e8;color:#868e96;font:600 15px sans-serif;display:flex;align-items:center;justify-content:center">⋯ 중간 생략 ⋯</div>';
      const comp = await ctx.newPage();
      await comp.setViewportSize({ width: W, height: 400 });
      await comp.setContent(`<html><body style="margin:0;background:#fff"><img src="data:image/png;base64,${h.toString('base64')}" style="display:block;width:${g.hdr.w}px"><div style="height:1px;background:#e3e5e8"></div>${ss.map((b, i) => `<img src="data:image/png;base64,${b.toString('base64')}" style="display:block;width:${g.secs[i].w}px">`).join(gap)}</body></html>`);
      await comp.waitForTimeout(300);
      await comp.screenshot({ path: j.out, fullPage: true });
      await comp.close();
      return g.boxes;
}
module.exports = { capture };
