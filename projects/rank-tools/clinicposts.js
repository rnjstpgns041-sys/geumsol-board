const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const RT = '/mnt/project-files/rank-tools', OUT = '/mnt/project-files/clinic-info';
const src = fs.readFileSync(RT + '/rank.js', 'utf8');
const EXTRACT = eval('(' + src.slice(src.indexOf('const EXTRACT = ') + 16, src.indexOf('\nasync function runTab')).trim().replace(/;\s*$/, '') + ')');
const C = JSON.parse(fs.readFileSync(process.argv[2]));
const sleep = ms => new Promise(r => setTimeout(r, ms));
const TOPICS = ['교통사고', '추나', '다이어트', '디스크', '허리', '목', '어깨', '무릎', '관절', '통증', '입원', '재활', '암', '항암', '면역', '고주파', '온열', '요양', '성장', '성조숙증', '산후', '보약', '공진단', '비염', '여드름', '피부', '두통', '어지럼', '불면', '갱년기', '소화', '수술후', '뇌졸중', '뇌병변', '도수치료', '체외충격파', '약침', '한약', '다한증', '유방암', '갑상선', '안면마비', '척추'];
function dateOf(t) {
  const now = Date.now(); let m;
  if ((m = t.match(/(\d+)\s*(분|시간) 전/))) return now - (+m[1]) * (m[2] === '분' ? 6e4 : 36e5);
  if ((m = t.match(/(\d+)\s*일 전/))) return now - (+m[1]) * 864e5;
  if ((m = t.match(/(\d+)\s*주 전/))) return now - (+m[1]) * 7 * 864e5;
  if (/어제/.test(t)) return now - 864e5;
  if ((m = t.match(/(20\d\d)\.\s*(\d{1,2})\.\s*(\d{1,2})\./))) return Date.UTC(+m[1], m[2] - 1, +m[3]);
  return 0;
}
(async () => {
  const b = await chromium.launch(); const ctx = await b.newContext({ viewport: { width: 1280, height: 900 }, locale: 'ko-KR' }); const page = await ctx.newPage();
  for (const c of C) {
    const f = path.join(OUT, c.cid + '.json'); const rec = JSON.parse(fs.readFileSync(f));
    const names = [c.name, rec.placeName, c.alias].filter(Boolean).map(s => s.replace(/\s/g, '')).filter(s => s.length >= 3);
    const pool = new Map();
    for (const q of [c.name, c.name + ' ' + c.region].filter(x => x.trim())) {
      for (const sort of ['', '&nso=so%3Add%2Cp%3Aall']) {
        await page.goto('https://search.naver.com/search.naver?ssc=tab.blog.all&query=' + encodeURIComponent(q.trim()) + sort, { waitUntil: 'domcontentloaded', timeout: 30000 }); await sleep(1800);
        for (let i = 0; i < 5; i++) { await page.mouse.wheel(0, 1500); await sleep(350); }
        const cards = await page.evaluate(EXTRACT, 'blog').catch(() => []);
        const tmap = await page.evaluate(() => { const m = {}; for (const a of document.querySelectorAll('#main_pack a[href*="blog.naver.com"]')) { const x = a.href.match(/blog\.naver\.com\/([A-Za-z0-9_-]+)\/(\d+)/); if (!x) continue; const k = 'https://blog.naver.com/' + x[1] + '/' + x[2]; const t = (a.innerText || '').trim().split('\n')[0]; if (t.length < 8 || /새 창/.test(t)) continue; if (!m[k] || t.length < m[k].length) m[k] = t; } return m; });
        for (const k of cards) if (k.t === 'blog' && !k.skip && k.url && !pool.has(k.url)) { if (tmap[k.url]) k.title = tmap[k.url]; pool.set(k.url, k); }
      }
    }
    const official = ((rec.officialBlog || '').match(/blog\.naver\.com\/([A-Za-z0-9_-]+)/) || [])[1] || '';
    const norm = s => (s || '').replace(/\s/g, '');
    const req = c.req ? new RegExp(c.req) : null;
    const hits = [...pool.values()].filter(k => names.some(n => norm(k.title).includes(n) || norm(k.text).includes(n)) && (!req || req.test(k.text)))
      .map(k => ({ title: k.title.split('\n')[0].slice(0, 120), url: k.url, own: (!!official && k.url.includes('/' + official + '/')) || names.some(n => norm(k.author).includes(n)), d: dateOf(k.text), tx: k.text }))
      .sort((x, y) => y.d - x.d).slice(0, 10);
    rec.posts = hits.map(({ d, tx, ...p }) => ({ ...p, date: d ? new Date(d).toISOString().slice(0, 10) : '' }));
    const cnt = {}; for (const p of hits) for (const t of TOPICS) if ((p.title + ' ' + p.tx).includes(t)) cnt[t] = (cnt[t] || 0) + 1;
    rec.topics = Object.entries(cnt).sort((a, b) => b[1] - a[1]).slice(0, 6).map(x => x[0]);
    rec.note = (rec.note || '').split(' / ').filter(s => s && !/^블로그:/.test(s)).concat(hits.length < 10 ? ['블로그: 업체명이 제목/본문 요약에 들어간 글이 ' + hits.length + '개만 찾힘'] : [], ['posts.own: 공식 블로그 링크 또는 블로그 이름에 업체명이 있으면 true']).join(' / ');
    fs.writeFileSync(f, JSON.stringify(rec, null, 1));
    console.log(c.cid, hits.length, 'own', hits.filter(h => h.own).length, rec.topics.join(','), '|', hits.slice(0, 2).map(h => h.title.slice(0, 30)).join(' / '));
  }
  await b.close();
})();
