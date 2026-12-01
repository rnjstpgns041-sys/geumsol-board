// 블로그 순위 사이트 샘플 수집 (전용 6에서 실행): node grab.js
// 1) 함수와 같은 방식(브라우저 없이 fetch)으로 통합/블로그탭 HTML 저장  2) 실제 브라우저로 같은 페이지의 카운트 카드 목록 + 전체 화면 저장
const fs = require('fs'), path = require('path');
const { chromium } = require('playwright');
const src = fs.readFileSync('/mnt/project-files/rank-tools/rank.js', 'utf8');
const s = src.indexOf('const EXTRACT = (mode) =>'), e = src.indexOf('\nasync function runTab');
const EXTRACT = eval('(' + src.slice(s + 'const EXTRACT = '.length, e).trim().replace(/;$/, '') + ')');
const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36';
const KWS = (process.argv[2] || '수원한방병원,상봉동한의원,이수역한의원').split(',');
const OUT = __dirname;
(async () => {
  const br = await chromium.launch();
  const ctx = await br.newContext({ userAgent: UA, locale: 'ko-KR', viewport: { width: 1280, height: 900 } });
  for (const [i, kw] of KWS.entries()) {
    const d = path.join(OUT, String(i + 1)); fs.mkdirSync(d, { recursive: true });
    fs.writeFileSync(path.join(d, 'kw.txt'), kw);
    for (const tab of ['total', 'blog']) {
      const q = encodeURIComponent(kw);
      const url = tab === 'blog' ? `https://search.naver.com/search.naver?ssc=tab.blog.all&query=${q}` : `https://search.naver.com/search.naver?where=nexearch&query=${q}`;
      const r = await fetch(url, { headers: { 'User-Agent': UA, 'Accept-Language': 'ko-KR,ko;q=0.9' } });
      fs.writeFileSync(path.join(d, tab + '.html'), await r.text());
      const page = await ctx.newPage();
      await page.goto(url, { waitUntil: 'networkidle', timeout: 45000 }).catch(() => {});
      for (let y = 0; y < 6; y++) { await page.evaluate(() => scrollBy(0, 1500)); await page.waitForTimeout(500); }
      const cards = await page.evaluate(EXTRACT, tab);
      fs.writeFileSync(path.join(d, 'live-' + tab + '.json'), JSON.stringify(cards.map(c => ({ t: c.t, skip: c.skip || '', url: c.url, author: c.author, title: c.title, top: Math.round(c.top) })), null, 1));
      fs.writeFileSync(path.join(d, 'live-' + tab + '.html'), await page.content());
      await page.evaluate(() => scrollTo(0, 0));
      await page.screenshot({ path: path.join(d, 'live-' + tab + '.jpg'), fullPage: true, type: 'jpeg', quality: 60 });
      await page.close();
      console.log(kw, tab, 'ok', cards.filter(c => !c.skip).length, 'counted');
    }
  }
  await br.close();
})();
