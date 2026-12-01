// Thumbnail matching for 금솔: is any image of a post one of the clinic's stored thumbnails?
// Images are compared as 24x24 greyscale grids with the clinic-name box masked out (the box carries
// different keyword text in each post). Score = Pearson correlation over the unmasked cells.
// Images are decoded in the run's Chromium (setDecoder(page)), so no extra npm package is needed.
let DEC = null;
function setDecoder(page) { DEC = page; }
const fs = require('fs'), path = require('path');
const { execFile } = require('child_process');
const N = 24, THRESH = +(process.env.THUMB_THRESH || 0.9);
const DIR = path.join(__dirname, 'thumbs');
function curlBuf(url) {
  return new Promise(res => execFile('curl', ['-s', '--max-time', '20', '-H', 'Referer: https://blog.naver.com/', url], { encoding: 'buffer', maxBuffer: 50e6 }, (e, out) => res(e || !out || out.length < 200 ? null : out)));
}
async function grid(buf) {
  if (!DEC) throw new Error('thumbmatch: setDecoder(page) was not called');
  const r = await DEC.evaluate(async ({ b64, N }) => {
    const img = new Image(); img.src = 'data:image/*;base64,' + b64; await img.decode();
    const w = img.naturalWidth, h = img.naturalHeight;
    // two-step downscale (to 8N, then N) to avoid aliasing on large images
    const c1 = document.createElement('canvas'); c1.width = c1.height = N * 8; const x1 = c1.getContext('2d');
    x1.fillStyle = '#fff'; x1.fillRect(0, 0, N * 8, N * 8); x1.imageSmoothingQuality = 'high'; x1.drawImage(img, 0, 0, N * 8, N * 8);
    const c2 = document.createElement('canvas'); c2.width = c2.height = N; const x2 = c2.getContext('2d');
    x2.imageSmoothingQuality = 'high'; x2.drawImage(c1, 0, 0, N, N);
    const d = x2.getImageData(0, 0, N, N).data, g = [];
    for (let i = 0; i < d.length; i += 4) g.push(Math.round(0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2]));
    return { g, ar: w / h };
  }, { b64: buf.toString('base64'), N });
  return r;
}
function maskOf(box) {
  const m = new Array(N * N).fill(true);
  if (!box) return m;
  const x0 = Math.floor(box.x * N) - 1, x1 = Math.ceil((box.x + box.w) * N) + 1, y0 = Math.floor(box.y * N) - 1, y1 = Math.ceil((box.y + box.h) * N) + 1;
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) if (x >= x0 && x < x1 && y >= y0 && y < y1) m[y * N + x] = false;
  return m;
}
function corr(a, b, m) {
  let n = 0, sa = 0, sb = 0;
  for (let i = 0; i < a.length; i++) if (m[i]) { n++; sa += a[i]; sb += b[i]; }
  const ma = sa / n, mb = sb / n; let num = 0, da = 0, db = 0;
  for (let i = 0; i < a.length; i++) if (m[i]) { const x = a[i] - ma, y = b[i] - mb; num += x * y; da += x * x; db += y * y; }
  return da && db ? num / Math.sqrt(da * db) : 0;
}
let THUMBS = null;
async function loadThumbs() {
  if (THUMBS) return THUMBS;
  THUMBS = {};
  const idxf = path.join(DIR, 'index.json');
  if (!fs.existsSync(idxf)) return THUMBS;
  const idx = JSON.parse(fs.readFileSync(idxf));
  for (const [cid, list] of Object.entries(idx)) {
    THUMBS[cid] = [];
    for (const t of list) { const f = path.join(DIR, t.file); if (!fs.existsSync(f)) continue; const { g, ar } = await grid(fs.readFileSync(f)); THUMBS[cid].push({ asset: t.asset, g, ar, mask: maskOf(t.box), price: t.price || null }); }
    if (!THUMBS[cid].length) delete THUMBS[cid];
  }
  return THUMBS;
}
const hasThumbs = cid => !!(THUMBS && THUMBS[cid]);
// small variant of a pstatic image url (blurred 80px is plenty for a 24x24 grid)
function smallUrl(u) {
  const base = u.split('?')[0];
  if (/mblogthumb-phinf|postfiles\.pstatic|blogpfthumb/.test(base)) return base + '?type=w80_blur';
  if (/cafeptthumb-phinf/.test(base)) return base + '?type=w800'; // cafe has no small unblurred-aspect variant
  return u;
}
// imgCache: url -> {g, ar} | null, shared across the run (saved by the caller)
async function gridOf(u, imgCache) {
  if (imgCache[u]) return imgCache[u];
  let buf = await curlBuf(smallUrl(u));
  if (!buf && smallUrl(u) !== u) buf = await curlBuf(u);
  if (!buf) { await new Promise(r => setTimeout(r, 800)); buf = await curlBuf(smallUrl(u)); } // one retry
  let r = null; if (buf) try { r = await grid(buf); } catch (e) { r = null; }
  if (r) imgCache[u] = r; // a failed fetch is not cached, so the next run tries again
  return r;
}
// best match of the post images against the clinic's thumbnails: {score, asset, img} (score -1 when nothing compared)
async function matchPost(cid, imgUrls, imgCache, maxImgs = 40) {
  const ts = THUMBS && THUMBS[cid]; let best = { score: -1, fails: 0 };
  if (!ts) return best;
  const items = imgUrls.map(x => typeof x === 'string' ? { u: x } : x).filter(x => !x.ar || ts.some(t => Math.abs(Math.log(x.ar / t.ar)) <= 0.15));
  const urls = items.slice(0, maxImgs).map(x => x.u);
  for (let i = 0; i < urls.length && best.score < THRESH; i += 8) {
    const gs = await Promise.all(urls.slice(i, i + 8).map(u => gridOf(u, imgCache)));
    gs.forEach((g, k) => {
      if (!g) { best.fails++; return; }
      for (const t of ts) {
        if (Math.abs(Math.log(g.ar / t.ar)) > 0.15) continue;
        const sc = corr(g.g, t.g, t.mask);
        if (sc > best.score) best = { score: +sc.toFixed(3), asset: t.asset, img: urls[i + k], fails: best.fails };
      }
    });
  }
  return best;
}
const thumbSig = cid => (THUMBS && THUMBS[cid] || []).map(t => t.asset).sort().join(',');
// image urls in a mobile blog page / cafe article json
function blogImgs(html) {
  const b = html.indexOf('se-main-container') >= 0 ? html.slice(html.indexOf('se-main-container')) : '';
  const out = [], seen = new Set();
  for (const tag of b.match(/<img[^>]+>/g) || []) {
    const m = tag.match(/(?:data-lazy-src|src)="(https:\/\/(?:postfiles|mblogthumb-phinf)\.pstatic\.net[^"?]+)/); if (!m || seen.has(m[1])) continue;
    seen.add(m[1]);
    const w = +(tag.match(/data-width="(\d+)"/) || [])[1], h = +(tag.match(/data-height="(\d+)"/) || [])[1];
    out.push(w && h ? { u: m[1], ar: w / h } : { u: m[1] });
  }
  return out;
}
function cafeImgs(contentHtml) {
  const out = [];
  for (const m of (contentHtml || '').matchAll(/src=\\?"(https:\/\/cafeptthumb-phinf\.pstatic\.net[^"\\]+)/g)) { const u = m[1].split('?')[0]; if (!out.includes(u)) out.push(u); }
  return out;
}
// "노출 판매" thumbnails (e.g. 여기노출 30만): thumbs docs with clientId "_promo", matched against the card's rendered
// search-result thumbnail (an element screenshot), with the price box masked so 30만 / 5만 variants of a design match.
const PROMO_THRESH = +(process.env.PROMO_THRESH || 0.85);
const hasPromo = () => !!(THUMBS && THUMBS._promo);
// the screenshot's crop can sit a few px off the template's, so the card image is tried at small shifts and scales
async function gridVariants(buf) {
  return DEC.evaluate(async ({ b64, N }) => {
    const img = new Image(); img.src = 'data:image/*;base64,' + b64; await img.decode();
    const M = N * 8, out = [];
    for (const sc of [0.94, 1, 1.06]) for (const dy of [-0.03, 0, 0.03]) for (const dx of [-0.03, 0, 0.03]) {
      const c1 = document.createElement('canvas'); c1.width = c1.height = M; const x1 = c1.getContext('2d');
      x1.fillStyle = '#fff'; x1.fillRect(0, 0, M, M); x1.imageSmoothingQuality = 'high';
      const w = M * sc; x1.drawImage(img, (M - w) / 2 + dx * M, (M - w) / 2 + dy * M, w, w);
      const c2 = document.createElement('canvas'); c2.width = c2.height = N; const x2 = c2.getContext('2d');
      x2.imageSmoothingQuality = 'high'; x2.drawImage(c1, 0, 0, N, N);
      const d = x2.getImageData(0, 0, N, N).data, g = [];
      for (let i = 0; i < d.length; i += 4) g.push(Math.round(0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2]));
      out.push(g);
    }
    return out;
  }, { b64: buf.toString('base64'), N });
}
async function promoMatch(buf) {
  const ts = THUMBS && THUMBS._promo; if (!ts || !buf) return null;
  // cheap first pass on the plain grid; only a near miss pays for the shifted/scaled variants
  let g0; try { g0 = (await grid(buf)).g; } catch (e) { return null; }
  let best = { score: -1 };
  for (const t of ts) { const sc = corr(g0, t.g, t.mask); if (sc > best.score) best = { score: +sc.toFixed(3), asset: t.asset }; }
  if (best.score < 0.55) return best;
  if (best.score >= PROMO_THRESH) { const b = withPrice(best, [g0]); if (b.price) return b; try { return withPrice(best, await gridVariants(buf)); } catch (e) { return b; } }
  let gs; try { gs = await gridVariants(buf); } catch (e) { return best; }
  for (const g of gs) for (const t of ts) { const sc = corr(g, t.g, t.mask); if (sc > best.score) best = { score: +sc.toFixed(3), asset: t.asset }; }
  return best.score >= PROMO_THRESH ? withPrice(best, gs) : best;
}
// price label: the priced template whose WHOLE image (price included) matches best, if it matches closely
const FULL = new Array(N * N).fill(true);
function withPrice(best, gs) {
  let p = null, ps = 0.93;
  for (const t of THUMBS._promo) if (t.price) for (const g of gs) { const sc = corr(g, t.g, FULL); if (sc > ps) { ps = sc; p = t.price; } }
  return p ? { ...best, price: p } : best;
}
module.exports = { grid, corr, maskOf, setDecoder, loadThumbs, hasThumbs, matchPost, blogImgs, cafeImgs, thumbSig, THRESH, hasPromo, promoMatch, PROMO_THRESH };
