// 샘플 HTML이 쓰는 CSS와 사진을 내려받아 res/ 에 저장 (map.json = 주소 -> 파일)
const fs = require('fs'), path = require('path'), crypto = require('crypto');
const D = __dirname, R = path.join(D, 'res'); fs.mkdirSync(R, { recursive: true });
const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36';
const map = {}, urls = new Set();
for (const n of fs.readdirSync(D)) {
  for (const f of ['total.html', 'blog.html']) {
    const p = path.join(D, n, f); if (!fs.existsSync(p)) continue;
    const h = fs.readFileSync(p, 'utf8');
    for (const m of h.matchAll(/<link[^>]+href="([^"]+)"[^>]*>/g)) if (/stylesheet/.test(m[0])) urls.add(m[1].replace(/&amp;/g, '&'));
    for (const m of h.matchAll(/(?:src|data-lazysrc|data-src)="(https?:\/\/[^"]+)"/g)) if (/pstatic|naver/.test(m[1]) && !/\.js(\?|$)/.test(m[1])) urls.add(m[1].replace(/&amp;/g, '&'));
  }
}
(async () => {
  const list = [...urls]; let i = 0, ok = 0;
  const cssUrls = new Set();
  async function get(u) {
    try {
      const r = await fetch(u, { headers: { 'User-Agent': UA, Referer: 'https://search.naver.com/' } });
      const buf = Buffer.from(await r.arrayBuffer());
      const f = crypto.createHash('md5').update(u).digest('hex').slice(0, 16);
      fs.writeFileSync(path.join(R, f), buf);
      map[u] = { f, ct: r.headers.get('content-type') || '', st: r.status, acao: r.headers.get('access-control-allow-origin') || '' };
      ok++;
      if (/css/.test(map[u].ct)) for (const m of buf.toString('utf8').matchAll(/url\(["']?([^"')]+)["']?\)/g)) { try { cssUrls.add(new URL(m[1], u).href); } catch {} }
    } catch (e) { map[u] = { err: String(e) }; }
  }
  const run = async (arr) => { let k = 0; await Promise.all(Array.from({ length: 8 }, async () => { while (k < arr.length) await get(arr[k++]); })); };
  await run(list);
  await run([...cssUrls].filter(u => !map[u] && /^https/.test(u)));
  fs.writeFileSync(path.join(R, 'map.json'), JSON.stringify(map, null, 1));
  console.log('saved', ok, 'of', Object.keys(map).length);
})();
