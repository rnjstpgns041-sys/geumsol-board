const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const { execFile } = require('child_process');
const OUT = '/mnt/project-files/clinic-info';
const C = JSON.parse(fs.readFileSync(process.argv[2]));
const sleep = ms => new Promise(r => setTimeout(r, ms));
const curl = u => new Promise(res => execFile('curl', ['-s', '--max-time', '25', '-H', 'Referer: https://search.naver.com/', u], { encoding: 'buffer', maxBuffer: 80e6 }, (e, o) => res(e || !o || o.length < 1000 ? null : o)));
const TOPICS = ['교통사고', '추나', '다이어트', '디스크', '허리', '목', '어깨', '무릎', '관절', '통증', '입원', '재활', '암', '항암', '면역', '고주파', '온열', '요양', '성장', '성조숙증', '산후', '보약', '공진단', '비염', '여드름', '피부', '두통', '어지럼', '불면', '갱년기', '소화', '수술후', '뇌졸중', '뇌병변', '도수치료', '체외충격파', '침', '약침', '한약', '다한증', '유방암', '갑상선'];
async function place(page, q) {
  await page.goto('https://search.naver.com/search.naver?query=' + encodeURIComponent(q), { waitUntil: 'domcontentloaded', timeout: 30000 }); await page.waitForSelector('#place-app-root', { timeout: 8000 }).catch(() => {}); await sleep(1500);
  return page.evaluate(() => {
    const r = document.querySelector('#place-main-section-root'); if (!r) {
      const root = document.querySelector('#place-app-root'); if (!root) return { list: [] };
      const mk = root.querySelector('mark'); if (!mk) return { list: [(root.innerText || '').slice(0, 200)] };
      let item = mk; while (item.parentElement && item.parentElement !== root && !/주소/.test(item.parentElement.innerText || '')) item = item.parentElement; item = item.parentElement || root;
      const L = item.innerText.split('\n').map(s => s.trim()).filter(Boolean);
      let nm = mk.parentElement; while (nm && !/^(A|DIV)$/.test(nm.tagName)) nm = nm.parentElement;
      const nameT = (nm || mk).innerText.trim(); const cat = ([...(nm || mk).querySelectorAll('span:not(.place_blind)')].find(x => !x.contains(mk) && x.innerText.trim()) || {}).innerText || '';
      const after = k => { const i = L.indexOf(k); return i >= 0 ? L[i + 1] : ''; };
      const tel = (item.innerText.match(/0\d{1,3}-\d{3,4}-\d{4}/) || [''])[0];
      const hi = L.indexOf('영업시간'); const hours = hi >= 0 ? L.slice(hi + 1, hi + 3).join(' ') : '';
      const ai = L.indexOf('주소'); const addr = ai >= 0 ? L[ai + 1] : '';
      const jb = (L.find(x => /^지번/.test(x)) || '').replace(/^지번/, '');
      const pid = ((item.querySelector('a[href*="/place/"]') || {}).href || '').match(/place\/(\d+)/);
      const photos = [...new Set([...item.querySelectorAll('img')].map(i => i.currentSrc || i.src).filter(s => /ldb-phinf|myplace-phinf/.test(decodeURIComponent(s))))];
      return { placeName: mk.innerText.trim(), category: cat, addr: addr + (jb ? ' (지번 ' + jb + ')' : ''), tel, hours, amen: '', notes: [], blog: '', home: '', photos, placeId: pid ? pid[1] : '', listLayout: true };
    }
    const t = r.innerText; const lines = t.split('\n').map(s => s.trim()).filter(Boolean);
    const after = k => { const i = lines.indexOf(k); return i >= 0 ? lines[i + 1] : ''; };
    const cat = (lines[1] || '').replace(/리뷰.*$/, '').trim();
    const hi = lines.indexOf('영업시간'), ti = lines.indexOf('전화번호');
    const hours = hi >= 0 ? lines.slice(hi + 1, ti > hi ? ti : hi + 4).filter(s => s !== '펼쳐보기' && !/^\d+시/.test(s)).join(' ') : '';
    const fi = lines.indexOf('편의');
    const notes = []; for (const k of ['자동차보험진료기관', '실손24 서비스']) if (t.includes(k)) notes.push(k);
    const blog = [...r.querySelectorAll('a[href*="blog.naver.com"]')].map(a => a.href)[0] || '';
    const home = after('홈페이지');
    const photos = [...new Set([...document.querySelectorAll('#place-app-root img')].map(i => i.currentSrc || i.src).filter(s => /ldb-phinf|myplace-phinf/.test(decodeURIComponent(s))).filter(s => !/f84_|type=f54/.test(s)))];
    const pid = ((document.querySelector('#place-app-root a[href*="/place/"]') || {}).href || '').match(/place\/(\d+)/);
    return { placeName: lines[0], category: cat, addr: (after('주소') || '').replace(/지도.*$/, ''), tel: after('전화번호'), hours, amen: fi >= 0 ? lines[fi + 1] : '', notes, blog, home, photos, placeId: pid ? pid[1] : '' };
  });
}
(async () => {
  const b = await chromium.launch();
  const dec = await (await b.newContext()).newPage(); await dec.setContent('<html><body></body></html>');
  const ctx = await b.newContext({ viewport: { width: 1280, height: 900 }, locale: 'ko-KR' });
  const page = await ctx.newPage();
  const done = [], miss = [];
  for (const c of C) {
    const rec = { cid: c.cid, name: c.name, placeName: '', category: '', addr: '', tel: '', hours: '', intro: '', services: [], topics: [], posts: [], photos: [], note: '' };
    const notes = [];
    try {
      let p = null, qUsed = '';
      for (const q of [c.name + ' ' + c.region, c.name]) { p = await place(page, q); qUsed = q; if (p.placeName) break; }
      if (p.placeName) {
        Object.assign(rec, { placeName: p.placeName, category: p.category, addr: p.addr, tel: p.tel, hours: p.hours });
        if (p.listLayout) notes.push('통합검색에 상세 패널 대신 목록형 플레이스만 나옴: 주소는 시/구 없이 표시되고, 영업시간은 오늘 상태, 사진·홈페이지·소개 없음 (지도/플레이스 상세 host 는 막혀 있음)');
        rec.placeId = p.placeId; rec.homepage = p.home || ''; rec.officialBlog = p.blog || ''; rec.query = qUsed;
        rec.services = [...p.notes, ...(p.amen ? ['편의: ' + p.amen] : [])];
        notes.push('intro: 통합검색 플레이스 패널에는 소개 문구가 없음 (상세 페이지 host 가 막혀 있음)');
        if (/^휴게|^진료 (중|종료)|에 진료 시작|에 진료 종료/.test(rec.hours)) notes.push('hours: 패널은 오늘 상태만 보여 주고 요일별 펼치기는 막혀 있음');
        if (!p.listLayout && (!c.region || !rec.addr.includes(c.regionCheck || ''))) notes.push('주소 지역 확인 필요 (' + c.region + ')');
        // photos: originals through the pstatic proxy (no type param), shrunk to <=1200px wide
        const dir = path.join(OUT, 'photos', c.cid); fs.mkdirSync(dir, { recursive: true });
        let n = 0;
        for (const s of p.photos) {
          if (n >= 6) break;
          let o; try { o = new URL(s).searchParams.get('src'); } catch (e) {} if (!o) continue;
          const buf = await curl('https://search.pstatic.net/common/?src=' + encodeURIComponent(o)); if (!buf) continue;
          const j = await dec.evaluate(async b64 => { const img = new Image(); img.src = 'data:image/*;base64,' + b64; await img.decode(); const k = Math.min(1, 1200 / img.naturalWidth); const cv = document.createElement('canvas'); cv.width = Math.round(img.naturalWidth * k); cv.height = Math.round(img.naturalHeight * k); const x = cv.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, cv.width, cv.height); x.drawImage(img, 0, 0, cv.width, cv.height); return cv.toDataURL('image/jpeg', 0.9).split(',')[1]; }, buf.toString('base64')).catch(() => null);
          if (!j) continue; n++; const f = path.join(dir, n + '.jpg'); fs.writeFileSync(f, Buffer.from(j, 'base64')); rec.photos.push({ url: o, file: f });
        }
        if (!n) notes.push('photos: 패널에 사진이 없음');
      } else { notes.push('플레이스 패널 없음: ' + JSON.stringify(p.list || [])); miss.push(c.name); }
      // blog tab, newest first
      const bn = rec.placeName || c.name; const core = c.name.replace(/\s/g, '');
      await page.goto('https://search.naver.com/search.naver?ssc=tab.blog.all&query=' + encodeURIComponent(c.name + (c.blogRegion ? ' ' + c.blogRegion : '')) + '&nso=so%3Add%2Cp%3Aall', { waitUntil: 'domcontentloaded', timeout: 30000 }); await sleep(2000);
      for (let i = 0; i < 4; i++) { await page.mouse.wheel(0, 1500); await sleep(400); }
      const official = ((rec.officialBlog || '').match(/blog\.naver\.com\/([A-Za-z0-9_-]+)/) || [])[1] || '';
      const posts = await page.evaluate(() => { const out = [], seen = new Set(); for (const a of document.querySelectorAll('#main_pack a[href*="blog.naver.com"]')) { const m = a.href.match(/blog\.naver\.com\/([A-Za-z0-9_-]+)\/(\d+)/); if (!m) continue; const t = (a.innerText || '').trim(); const k = m[1] + '/' + m[2]; if (t.length < 8 || seen.has(k)) continue; seen.add(k); out.push({ title: t.split('\n')[0].slice(0, 120), url: 'https://blog.naver.com/' + k, bid: m[1] }); } return out; });
      const norm = s => s.replace(/\s/g, '');
      const pick = posts.filter(p => norm(p.title).includes(core) || norm(p.title).includes(norm(bn).replace(/\s/g, '')));
      rec.posts = (pick.length >= 3 ? pick : posts).slice(0, 10).map(p => ({ title: p.title, url: p.url, own: !!official && p.bid === official }));
      if (pick.length < 3) notes.push('블로그: 제목에 업체명이 든 글이 ' + pick.length + '개뿐이라 검색 결과 상위 글로 채움');
      const cnt = {}; for (const p of rec.posts) for (const t of TOPICS) if (p.title.includes(t)) cnt[t] = (cnt[t] || 0) + 1;
      rec.topics = Object.entries(cnt).sort((a, b) => b[1] - a[1]).slice(0, 6).map(x => x[0]);
    } catch (e) { notes.push('error: ' + e.message.slice(0, 120)); }
    rec.note = notes.join(' / ');
    fs.writeFileSync(path.join(OUT, c.cid + '.json'), JSON.stringify(rec, null, 1));
    console.log(c.cid, rec.placeName || '-', rec.addr.slice(0, 30), 'photos', rec.photos.length, 'posts', rec.posts.length, rec.topics.join(','));
    if (rec.placeName) done.push(c.cid);
  }
  console.log('DONE', done.length, 'MISS', miss.join(','));
  await b.close();
})();
