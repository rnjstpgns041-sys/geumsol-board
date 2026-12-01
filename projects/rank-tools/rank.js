// Naver rank + capture runner for 금솔. See README.md in this folder.
let chromium; try { ({ chromium } = require('playwright')); } catch (e) { console.error('playwright not found: npm i playwright@1.56 in a work dir and set NODE_PATH=<dir>/node_modules'); process.exit(1); }
const fs = require('fs');
const path = require('path');
const { execFile } = require('child_process');
const { capture } = require('./capfn.js');
const TM = require('./thumbmatch.js');
const PT = {}; const pt = (k, t0) => { PT[k] = (PT[k] || 0) + Date.now() - t0; };
const A = {}; for (let i = 2; i < process.argv.length; i++) { const m = process.argv[i].match(/^--([^=]+)(?:=(.*))?$/); if (m) A[m[1]] = m[2] === undefined ? true : m[2]; }
const jobsFile = A.jobs, outFile = A.out;
if (!jobsFile || !outFile) { console.error('usage: node rank.js --jobs=jobs.json --out=results.json [--date=YYYY-MM-DD] [--conc=4] [--gap=700] [--bodyconc=8] [--noshots] [--only=키워드] [--limit=N] [--fresh] [--cache=bodycache.json]'); process.exit(1); }
const today = A.date || new Date(Date.now() + 9 * 3600e3).toISOString().slice(0, 10);
const CONC = +(A.conc || 6), GAP = +(A.gap || 700), BODYCONC = +(A.bodyconc || 8);
// --slow: old page handling (networkidle, full scroll). --block: block images/fonts in the ranking pass and reload for captures (measured slower).
const FAST = !A.slow, BLOCK = !!A.block, DPR = +(A.dpr || 1.5);
const SHOTS = !A.noshots, SHOTDIR = A.shotdir || today, SHOTROOT = '/mnt/project-files';
const bodyCachePath = A.cache || path.join(path.dirname(path.resolve(outFile)), 'bodycache.json');
const bodyCache = fs.existsSync(bodyCachePath) ? JSON.parse(fs.readFileSync(bodyCachePath)) : {};
// per-post thumbnail verdicts, keyed "<thumb assets>|<post url>" so new thumbnails re-check old posts
const thumbCachePath = bodyCachePath.replace(/(\.json)?$/, '.thumbs.json');
const thumbCache = fs.existsSync(thumbCachePath) ? JSON.parse(fs.readFileSync(thumbCachePath)) : {};
const imgCache = {};
const MUA = 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.5 Mobile/15E148 Safari/604.1';
const ns = s => (s || '').replace(/\s+/g, '');
const sleep = ms => new Promise(r => setTimeout(r, ms));
// global pacing: at least GAP ms between any two Naver search page loads, across all workers
let nextSlot = 0;
async function gate() { const now = Date.now(); const t = Math.max(now, nextSlot); nextSlot = t + GAP; if (t > now) await sleep(t - now); }
// body fetches: shared cache, de-duplicated in flight, at most BODYCONC curl at once
const inflight = {}; let running = 0; const waiters = [];
async function slot() { if (running < BODYCONC) { running++; return; } await new Promise(r => waiters.push(r)); running++; }
function release() { running--; const w = waiters.shift(); if (w) w(); }
function fetchBody(url) {
  if (bodyCache[url] !== undefined) return Promise.resolve(bodyCache[url]);
  if (inflight[url]) return inflight[url];
  const m = url.match(/blog\.naver\.com\/([^/]+)\/(\d+)/);
  if (!m) return Promise.resolve('');
  return inflight[url] = (async () => { await slot(); try { await sleep(150); return await fetchBodyRaw(m); } finally { release(); delete inflight[url]; } })();
}
function fetchBodyRaw(m) {
  const url = 'https://blog.naver.com/' + m[1] + '/' + m[2];
  return new Promise(res => execFile('curl', ['-s', '--max-time', '25', '-A', MUA, `https://m.blog.naver.com/${m[1]}/${m[2]}`], { maxBuffer: 20e6 }, (e, out) => {
    let t = out || '';
    const title = (t.match(/og:title" content="([^"]*)"/) || [, ''])[1];
    let b = t.indexOf('se-main-container') >= 0 ? t.slice(t.indexOf('se-main-container')) : '';
    b = b.split(/class="(?:post_tag|wrap_postcomment|comment_area)/)[0].replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/g, '').replace(/<[^>]+>/g, ' ');
    const txt = (title + ' ' + b).replace(/&[a-z#0-9]+;/g, ' ');
    const r = txt.length > 200 ? ns(txt).slice(0, 20000) : '';
    if (r) bodyCache[url] = r;
    res(r);
  }));
}
const CLINIC_RE = /[가-힣A-Za-z0-9]{1,15}(?:한의원|한방병원|요양병원|병원|정형외과|의원|클리닉)/g;
function otherClinicInTitle(title, names, kw) {
  const toks = (title || '').match(CLINIC_RE) || [];
  const kwn = ns(kw);
  return toks.some(t => !names.some(n => t.includes(n) || n.includes(t)) && !kwn.includes(t) && !t.endsWith(kwn) && !(t.length <= 4) && !genericClinic(t, kw));
}
// "익산한의원", "익산교통사고한의원" etc: region (from the keyword) + generic words + category is not another clinic's name
const GENERIC = ['교통사고', '자동차사고', '사고', '추나', '산후', '산후보약', '입원', '야간', '여성', '다이어트', '한방', '근처', '추천', '잘하는', '잘하는곳', '유명한', '좋은', '전문', '통증', '허리', '목', '어깨', '무릎', '구안와사', '안면마비', '역', '시', '동', '구'];
function genericClinic(t, kw) {
  const m = t.match(/^(.*?)(한의원|한방병원|요양병원|병원|정형외과|의원|클리닉)$/); if (!m) return false;
  let pre = m[1];
  const words = (kw || '').split(/\s+/).filter(w => w.length >= 2).map(w => w.replace(/(한의원|한방병원|요양병원|병원|정형외과|의원|클리닉)$/, '')).filter(w => w.length >= 2);
  for (const w of words.sort((a, b) => b.length - a.length)) if (pre.startsWith(w)) { pre = pre.slice(w.length); break; }
  if (pre.length === m[1].length) return false;
  return pre === '' || GENERIC.includes(pre);
}
// thumbnail rule: the post (blog or cafe) carries one of the clinic's stored thumbnails
const MUA_T = 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.5 Mobile/15E148 Safari/604.1';
function curlText(args) { return new Promise(res => execFile('curl', ['-s', '--max-time', '25', ...args], { maxBuffer: 50e6 }, (e, o) => res(o || ''))); }
async function postImgs(url) {
  let m = url.match(/blog\.naver\.com\/([^/]+)\/(\d+)/);
  if (m) return TM.blogImgs(await curlText(['-A', MUA_T, `https://m.blog.naver.com/${m[1]}/${m[2]}`]));
  m = url.match(/cafe\.naver\.com\/([^/?]+)\/(\d+)/);
  if (m) { const t = await curlText(['-A', MUA_T, '-H', 'Referer: https://cafe.naver.com/', `https://article.cafe.naver.com/gw/v4/cafes/${m[1]}/articles/${m[2]}?useCafeId=false`]); let j = {}; try { j = JSON.parse(t); } catch (e) {} return TM.cafeImgs(((j.result || {}).article || {}).contentHtml || ''); }
  return [];
}
const thumbInflight = {};
function thumbVerdict(cid, url) {
  const key = TM.thumbSig(cid) + '|' + url;
  if (thumbCache[key]) return Promise.resolve(thumbCache[key]);
  if (thumbInflight[key]) return thumbInflight[key];
  return thumbInflight[key] = (async () => { await slot(); try {
    const imgs = await postImgs(url);
    const r = await TM.matchPost(cid, imgs, imgCache);
    const v = { ok: r.score >= TM.THRESH, score: r.score, n: imgs.length, img: r.img || null };
    if (imgs.length && (v.ok || !r.fails)) thumbCache[key] = v; // never cache a 'no' that came from a failed image download
    return v;
  } finally { release(); delete thumbInflight[key]; } })();
}
async function isClinic(card, names, kw) {
  const txt = (card.t === 'blog' || card.t === 'cafe' || card.keys.length <= 3) ? ns(card.text) : ns(card.title + ' ' + card.author);
  const titleOther = otherClinicInTitle(card.title, names, kw);
  if (names.some(n => txt.includes(n))) return !titleOther || names.some(n => ns(card.title).includes(n));
  if (titleOther) return false;
  if (card.t === 'blog') { const b = await fetchBody(card.url); return names.some(n => b.includes(n)); }
  if (card.t === 'cafe') { const b = await fetchCafeBody(card.url); return names.some(n => b.includes(n)); }
  return false;
}
// cafe article body via the cafe article API (needs article.cafe.naver.com allowed by the env network policy).
// Returns '' when blocked or unreadable, so the cafe card is then judged on its card text only.
let cafeBlocked = false;
function fetchCafeBody(url) {
  if (bodyCache[url] !== undefined) return Promise.resolve(bodyCache[url]);
  if (inflight[url]) return inflight[url];
  const m = url.match(/cafe\.naver\.com\/([^/?]+)\/(\d+)/);
  if (!m || cafeBlocked) return Promise.resolve('');
  return inflight[url] = (async () => { await slot(); try {
    await sleep(150);
    const out = await new Promise(res => execFile('curl', ['-s', '--max-time', '20', '-w', '\n%{http_code}', '-A', MUA, '-H', 'Referer: https://cafe.naver.com/', `https://article.cafe.naver.com/gw/v4/cafes/${m[1]}/articles/${m[2]}?useCafeId=false`], { maxBuffer: 20e6 }, (e, o) => res(e && !o ? '' : o || '')));
    const code = out.slice(out.lastIndexOf('\n') + 1);
    if (code === '000') { if (!cafeBlocked) console.log('cafe body: article.cafe.naver.com unreachable (network policy?) - cafe cards judged on card text only'); cafeBlocked = true; return ''; }
    let j = {}; try { j = JSON.parse(out.slice(0, out.lastIndexOf('\n'))); } catch (e) {}
    const a = (j.result && j.result.article) || {};
    const txt = ((a.subject || '') + ' ' + (a.contentHtml || '')).replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/g, '').replace(/<[^>]+>/g, ' ').replace(/&[a-z#0-9]+;/g, ' ');
    const r = txt.length > 100 ? ns(txt).slice(0, 20000) : '';
    if (r) bodyCache[url] = r;
    return r;
  } finally { release(); delete inflight[url]; } })();
}
// only cards whose verdict depends on the body (same pre-checks as isClinic)
const needsBody = (c, names, kw) => (c.t === 'blog' || c.t === 'cafe') && !names.some(n => ns(c.text).includes(n)) && !otherClinicInTitle(c.title, names, kw);
async function prefetch(cards, names, kw) {
  await Promise.all(cards.filter(c => needsBody(c, names, kw)).map(c => c.t === 'blog' ? fetchBody(c.url) : fetchCafeBody(c.url)));
}
const EXTRACT = (mode) => {
  const info = a => {
    const u = a.href;
    if (!/^https?:/.test(u)) return null;
    if (/ader\.naver|adcr\.naver|searchad|saedu\.naver|ads\.naver|mkt\.naver/.test(u)) return { t: 'ad', key: 'ad', author: 'ad' };
    let m = u.match(/(?:m\.)?blog\.naver\.com\/([A-Za-z0-9_-]+)\/(\d+)/) || u.match(/blogId=([A-Za-z0-9_-]+).*logNo=(\d+)/);
    if (m) return { t: 'blog', key: 'b:' + m[1] + '/' + m[2], author: 'b:' + m[1], url: 'https://blog.naver.com/' + m[1] + '/' + m[2] };
    m = u.match(/cafe\.naver\.com\/(?:ca-fe\/web\/cafes\/)?([A-Za-z0-9_.-]+)\/(?:articles\/)?(\d+)/);
    if (m) return { t: 'cafe', key: 'c:' + m[1] + '/' + m[2], author: 'c:' + m[1], url: 'https://cafe.naver.com/' + m[1] + '/' + m[2] };
    if (/kin\.naver\.com\/qna\/(detail|dirs)/.test(u)) { const k = 'k:' + u.replace(/[?#].*/, '') + (u.match(/docId=\d+/) || [''])[0]; return { t: 'kin', key: k, author: 'kin', url: u }; }
    if (/n\.news\.naver\.com|news\.naver\.com\/.*article|m\.news\.naver/.test(u)) return { t: 'news', key: 'n:' + u.replace(/[?#].*/, ''), author: 'news', url: u };
    if (/tv\.naver\.com\/(v|l)\/|naver\.me|clip\.naver|shortform/.test(u) && !/search\.naver/.test(u)) return { t: 'video', key: 'v:' + u.replace(/[?#].*/, ''), author: 'video', url: u };
    if (/in\.naver\.com\/[^/]+\/contents/.test(u)) return { t: 'influencer', key: 'i:' + u.replace(/[?#].*/, ''), author: 'inf', url: u };
    if (/m\.post\.naver\.com|post\.naver\.com\/viewer/.test(u)) return { t: 'post', key: 'p:' + u.replace(/[?#].*/, ''), author: 'post', url: u };
    if (/place\.naver|map\.naver|booking\.naver|pcmap/.test(u)) return { t: 'place', key: 'pl', author: 'place' };
    if (/naver\.com|naver\.net|pstatic/.test(u)) return null;
    // YouTube card (channel, video, shorts) = one video card; not counted since 2026-10-21 (user)
    if (/^https?:\/\/([a-z]+\.)?(youtube\.com|youtu\.be)\//.test(u)) { const yv = (u.match(/[?&]v=([\w-]+)/) || [])[1]; const k = 'y:' + u.replace(/[?#].*/, '').replace(/\/(videos|featured|shorts)?$/, '') + (yv ? '?v=' + yv : ''); return { t: 'video', key: k, author: 'video', url: u }; }
    const U = new URL(u);
    return { t: 'site', key: 's:' + U.host + U.pathname, author: 's:' + U.host, url: u };
  };
  const links = [];
  for (const a of document.querySelectorAll('#main_pack a[href], #content a[href]')) {
    const r = a.getBoundingClientRect(); if (r.height === 0 || r.width === 0) continue;
    const i = info(a); if (!i) continue;
    if (i.t === 'ad') { const bx = a.closest('.api_subject_bx'); const h = bx && bx.querySelector('h2'); if (h && /브랜드 ?콘텐츠/.test(h.textContent)) { i.t = 'brand'; i.key = 'br:' + a.href.replace(/[?#].*/, ''); i.author = i.key; i.url = a.href; } }
    if (i.t === 'site' && a.closest('[class*="news"]')) { i.t = 'news'; i.author = 'news'; }
    links.push({ a, ...i });
  }
  const MK = '.sds-comps-profile';
  const nMk = e => e.querySelectorAll(MK).length + (e.matches && e.matches(MK) ? 1 : 0);
  const cardOf = l => {
    let e = l.a, hasMk = false;
    while (e.parentElement && e.parentElement !== document.body) {
      const p = e.parentElement; const n = nMk(p);
      if (n > 1) { if (hasMk || nMk(e) >= 1) return e; break; }
      if (n === 1) hasMk = true;
      e = p;
    }
    e = l.a;
    while (e.parentElement && e.parentElement !== document.body) {
      const p = e.parentElement;
      if (links.some(o => o !== l && p.contains(o.a) && o.author !== l.author)) return e;
      e = p;
    }
    return e;
  };
  const cards = []; const seen = new Set();
  document.querySelectorAll('img[data-rkth]').forEach(x => x.removeAttribute('data-rkth'));
  for (const l of links) {
    const c = cardOf(l); if (seen.has(c)) continue; seen.add(c);
    const inCard = links.filter(o => c.contains(o.a)); const main = inCard[0];
    const titleA = inCard.filter(o => o.key === main.key).map(o => o.a.textContent.trim()).sort((x, y) => y.length - x.length)[0] || '';
    const prof = c.querySelector(MK);
    // the card's biggest rendered image outside the author profile = its search-result thumbnail (for the 노출 판매 check)
    let th = null, ta = 0;
    for (const im of c.querySelectorAll('img')) { if (im.closest(MK)) continue; const r = im.getBoundingClientRect(); if (r.width < 50 || r.height < 50) continue; if (r.width * r.height > ta) { ta = r.width * r.height; th = im; } }
    let thId = null; if (th) { thId = String(cards.length); th.setAttribute('data-rkth', thId); }
    cards.push({ th: thId, t: main.t, key: main.key, url: main.url, top: c.getBoundingClientRect().top + scrollY, keys: inCard.map(o => o.key), text: c.innerText.slice(0, 800), title: titleA.slice(0, 120), author: prof ? (prof.innerText.split('\n').map(x => x.trim()).filter(x => x && !/새 창/.test(x))[0] || '').slice(0, 40) : '' });
  }
  cards.sort((x, y) => x.top - y.top);
  const counted = new Set(); const out = [];
  for (const c of cards) {
    // user rule 2026-10-21 (수원한방병원 4, 6위; "유튜브도 빼줘"): news cards and video cards (Naver clip/tv/shortform and YouTube) are not counted
    if (['ad', 'place', 'site', 'news', 'video'].includes(c.t)) { out.push({ ...c, skip: c.t }); continue; }
    if (mode === 'blog' && c.t !== 'blog') { out.push({ ...c, skip: 'nonblog' }); continue; }
    if (c.keys.some(k => counted.has(k))) { out.push({ ...c, skip: 'dup' }); continue; }
    c.keys.forEach(k => counted.add(k)); out.push(c);
  }
  return out;
};

async function runTab(ctx, j, tab) {
  let cards = null, rec = null;
  for (let attempt = 0; attempt < 3; attempt++) {
    const page = await ctx.newPage();
    if (BLOCK) await page.route('**/*', r => ['image', 'media', 'font'].includes(r.request().resourceType()) ? r.abort() : r.continue());
    try {
      const q = encodeURIComponent(j.kw);
      const url = tab === 'blog' ? `https://search.naver.com/search.naver?ssc=tab.blog.all&query=${q}` : `https://search.naver.com/search.naver?query=${q}`;
      let t0 = Date.now(); await gate(); pt('gate', t0); t0 = Date.now();
      if (FAST) { await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 45000 }).catch(() => {}); await page.waitForSelector('#main_pack', { timeout: 15000 }).catch(() => {}); }
      else await page.goto(url, { waitUntil: 'networkidle', timeout: 45000 }).catch(() => {});
      pt('goto', t0); t0 = Date.now();
      const LIM = tab === 'blog' ? 30 : 20;
      for (let y = 0; y < (tab === 'blog' ? 8 : 6); y++) {
        await page.evaluate(() => window.scrollBy(0, 1500)); await page.waitForTimeout(FAST ? 250 : 400);
        // stop once the counted cards reach the scan limit plus one screen of margin
        if (FAST && y >= 1) { const cs = await page.evaluate(EXTRACT, tab); if (cs.filter(c => !c.skip).length >= LIM + 3) break; }
      }
      pt('scroll', t0); t0 = Date.now(); cards = await page.evaluate(EXTRACT, tab); pt('extract', t0); t0 = Date.now();
      if (!cards.length) { await page.close(); await sleep(4000); continue; }
      const counted = cards.filter(c => !c.skip).slice(0, tab === 'blog' ? 30 : 20);
      // user choice 2026-10-01 09:40 ("썸네일만"): only posts carrying the clinic's uploaded thumbnails count; a clinic with
      // no thumbnails gets no hits (미노출) until thumbnails are uploaded. --namerule restores the old name/alias fallback.
      const by = TM.hasThumbs(j.cid) ? 'thumb' : A.namerule ? 'name' : 'none';
      const hits = [];
      if (by === 'thumb') {
        const vs = await Promise.all(counted.map(c => (c.t === 'blog' || c.t === 'cafe') && c.url ? thumbVerdict(j.cid, c.url) : null));
        vs.forEach((v, i) => { if (v && v.ok) hits.push({ pos: i + 1, url: counted[i].url, author: counted[i].author, t: counted[i].t, score: v.score }); });
      } else if (by === 'name') {
        await prefetch(counted, j.names, j.kw);
        for (let i = 0; i < counted.length; i++) if (await isClinic(counted[i], j.names, j.kw)) hits.push({ pos: i + 1, url: counted[i].url, author: counted[i].author, t: counted[i].t });
      }
      pt('match', t0); t0 = Date.now(); const hit = hits[0];
      // 노출 판매 thumbnails (user ask 2026-10-01 09:20): which counted 통합 cards show a "여기노출 N만" style thumbnail
      // Every blog/cafe card thumbnail on 통합 is also kept (rank-shots/<date>/cards/) so a price text like "30만" can be read on any design (user ask 2026-10-02): cardsheet.js tiles them for reading
      let promo = null, cardsOut = null;
      if (tab === 'total' && (TM.hasPromo() || !A.nocards)) {
        promo = []; cardsOut = [];
        for (let i = 0; i < counted.length; i++) {
          const c = counted[i]; if (c.th == null || (c.t !== 'blog' && c.t !== 'cafe')) continue;
          try {
            const el = await page.$(`img[data-rkth="${c.th}"]`); if (!el) continue;
            await el.scrollIntoViewIfNeeded({ timeout: 2000 }).catch(() => {});
            if (!(await el.evaluate(e => e.complete && e.naturalWidth > 0))) await page.waitForFunction(e => e.complete && e.naturalWidth > 0, el, { timeout: 700 }).catch(() => {});
            const buf = await el.screenshot({ type: 'jpeg', quality: 80, scale: 'css', timeout: 3000 });
            if (!A.nocards) try { const rel = `rank-shots/${SHOTDIR}/cards/${j.id}_${i + 1}.jpg`; fs.mkdirSync(SHOTROOT + '/rank-shots/' + SHOTDIR + '/cards', { recursive: true }); fs.writeFileSync(SHOTROOT + '/' + rel, buf);
              const src = await el.evaluate(e => e.currentSrc || e.src || '').catch(() => ''); cardsOut.push({ pos: i + 1, url: c.url || null, author: c.author, t: c.t, img: rel, src: String(src) }); } catch (e) {}
            const v = TM.hasPromo() ? await TM.promoMatch(buf) : null;
            if (v && v.score >= TM.PROMO_THRESH) {
              const h = { pos: i + 1, url: c.url || null, author: c.author, t: c.t, score: v.score, price: v.price || null };
              // keep the seller thumbnail itself so the board can show its price history
              try { const rel = `rank-shots/${SHOTDIR}/promo/${j.id}_${i + 1}.jpg`; fs.mkdirSync(SHOTROOT + '/rank-shots/' + SHOTDIR + '/promo', { recursive: true }); fs.writeFileSync(SHOTROOT + '/' + rel, buf); h.img = rel; } catch (e) {}
              promo.push(h);
            }
          } catch (e) {}
        }
        pt('promo', t0); t0 = Date.now();
      }
      rec = { by, r: hit ? hit.pos : null, url: hit ? hit.url : null, author: hit ? hit.author : null, type: hit ? hit.t : null, n: counted.length, list: cards.slice(0, 45).map(c => (c.skip ? c.skip + ' ' : '') + c.t + ' ' + (c.url || c.key).replace('https://', '').slice(0, 60) + ' | ' + c.author) };
      if (hits.length > 1) { rec.all = hits.map(h => h.pos); rec.hits = hits; }
      // every counted card's link, so prep.py can find posts on the user's registered blogs/cafes (report counts only those, user ask 2026-10-02)
      rec.urls = counted.map(c => c.url || null);
      if (promo && TM.hasPromo()) rec.promo = promo;
      if (cardsOut) rec.cards = cardsOut;
      // who holds the top 10 (competitor view on the board); ours = a clinic hit at that position
      const hp = new Set(hits.map(h => h.pos));
      rec.top = counted.slice(0, 10).map((c, i) => ({ pos: i + 1, t: c.t, author: (c.author || '').slice(0, 40), title: (c.title || '').slice(0, 80), url: c.url || null, ours: hp.has(i + 1) }));
      const shotUrls = hits.map(h => h.url).filter(u => /naver\.com\/[^/]+\/\d+/.test(u || ''));
      if (SHOTS && shotUrls.length) {
        const shot = `rank-shots/${SHOTDIR}/${j.id}_${tab}.png`;
        try { let cp = page;
          if (BLOCK) { cp = await ctx.newPage(); await gate(); await cp.goto(page.url(), { waitUntil: 'load', timeout: 45000 }).catch(() => {}); const y = await page.evaluate(() => document.documentElement.scrollHeight); for (let k = 0; k < Math.min(12, Math.ceil(y / 1500)); k++) { await cp.evaluate(() => window.scrollBy(0, 1500)); await cp.waitForTimeout(150); } await cp.waitForLoadState('networkidle', { timeout: 5000 }).catch(() => {}); }
          await capture(cp, ctx, { kw: j.kw, tab, url: shotUrls[0], urls: shotUrls, out: SHOTROOT + '/' + shot }); if (cp !== page) await cp.close(); rec.shot = shot; } catch (e) { rec.capErr = e.message.slice(0, 80); }
      }
      pt('capture', t0); await page.close();
      return rec;
    } catch (e) { rec = { err: String(e.message).slice(0, 100) }; await page.close().catch(() => {}); }
  }
  return rec || { err: 'empty page' };
}
(async () => {
  const T0 = Date.now();

  let jobs = JSON.parse(fs.readFileSync(jobsFile));
  if (A.only) { const only = new Set(String(A.only).split(',').map(x => x.trim()).filter(Boolean)); jobs = jobs.filter(j => only.has(j.kw) || only.has(j.id)); }
  if (A.limit) jobs = jobs.slice(0, +A.limit);
  const out = (!A.fresh && fs.existsSync(outFile)) ? JSON.parse(fs.readFileSync(outFile)) : {};
  const queue = jobs.filter(j => !out[j.id] || out[j.id].blog?.err || out[j.id].total?.err);
  if (SHOTS) fs.mkdirSync(SHOTROOT + '/rank-shots/' + SHOTDIR, { recursive: true });
  const b = await chromium.launch({ executablePath: process.env.CHROMIUM || '/opt/pw-browsers/chromium', proxy: process.env.HTTPS_PROXY ? { server: process.env.HTTPS_PROXY } : undefined });
  // image decoder page for thumbnail matching (no network needed: images arrive as data URLs)
  const decCtx = await b.newContext(); const decPage = await decCtx.newPage(); await decPage.setContent('<html><body></body></html>'); TM.setDecoder(decPage);
  const TH = await TM.loadThumbs(); console.log('thumbnail rule for:', Object.keys(TH).filter(k => k !== '_promo').join(',') || '(none)', '| 노출 판매 templates:', (TH._promo || []).length);
  let done = 0; const times = [];
  const save = () => { fs.writeFileSync(outFile, JSON.stringify(out)); fs.writeFileSync(bodyCachePath, JSON.stringify(bodyCache)); fs.writeFileSync(thumbCachePath, JSON.stringify(thumbCache)); };
  async function worker(w) {
    const ctx = await b.newContext({ userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/129.0 Safari/537.36', locale: 'ko-KR', viewport: { width: 1160, height: 1000 }, deviceScaleFactor: DPR, extraHTTPHeaders: { 'Accept-Language': 'ko-KR,ko;q=0.9' } });
    while (queue.length) {
      const j = queue.shift(); const t = Date.now();
      const [blog, total] = [await runTab(ctx, j, 'blog'), await runTab(ctx, j, 'total')];
      out[j.id] = { kw: j.kw, cid: j.cid, blog, total, sec: Math.round((Date.now() - t) / 1000) };
      times.push(Date.now() - t); done++;
      console.log(`[${done}/${jobs.length}] w${w} ${j.kw} blog ${(blog.all || [blog.r ?? '-']).join(',')} total ${(total.all || [total.r ?? '-']).join(',')}${total.promo && total.promo.length ? ' 판매썸네일 ' + total.promo.map(p => p.pos).join(',') : ''} ${out[j.id].sec}s ${blog.err || total.err || blog.capErr || total.capErr || ''}`);
      save();
    }
    await ctx.close();
  }
  await Promise.all(Array.from({ length: Math.min(CONC, queue.length) }, (_, i) => worker(i + 1)));
  await b.close(); save();
  const wall = (Date.now() - T0) / 1000;
  console.log('PROFILE (ms summed over workers)', JSON.stringify(PT));
  console.log(`DONE ${done} keywords in ${wall.toFixed(0)}s wall (${(wall / Math.max(done, 1)).toFixed(1)}s per keyword overall, conc ${CONC})`);
})();
