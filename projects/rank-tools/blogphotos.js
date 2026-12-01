// collect in-post photos from clinics' own Naver blogs -> clinic-photos/<cid>/raw/NN.jpg + index.json
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const { execFile } = require('child_process');
const OUT = '/mnt/project-files/clinic-photos';
const MUA = 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1';
const C = JSON.parse(fs.readFileSync(process.argv[2]));
const get = (u, ref, bin) => new Promise(res => execFile('curl', ['-s', '--max-time', '25', '-A', MUA, '-H', 'Referer: ' + ref, u], { encoding: bin ? 'buffer' : 'utf8', maxBuffer: 80e6 }, (e, o) => res(e || !o || o.length < 200 ? null : o)));
const MAXP = 8, MAXI = 40;
function imgsOf(html) {
  const i = html.indexOf('se-main-container'); const b = i >= 0 ? html.slice(i) : html.slice(Math.max(0, html.indexOf('post_ct')));
  const body = b.split(/class="(?:post_tag|wrap_postcomment|comment_area)/)[0];
  const out = [], seen = new Set();
  for (const tag of body.match(/<img[^>]+>/g) || []) {
    if (/se-sticker|se-map|storep-phinf|sticker|static\.map|simg\.pstatic/.test(tag)) continue;
    const m = tag.match(/(?:data-lazy-src|src)="(https:\/\/(?:postfiles|mblogthumb-phinf|blogfiles)\.pstatic\.net[^"?]+)/); if (!m) continue;
    const u = m[1]; if (seen.has(u) || /\.gif$/i.test(u)) continue; seen.add(u);
    const w = +(tag.match(/data-width="(\d+)"/) || [])[1] || 0;
    out.push(u);
  }
  return out;
}
(async () => {
  const b = await chromium.launch(); const dec = await (await b.newContext()).newPage(); await dec.setContent('<html><body></body></html>');
  const counts = {}, notes = {};
  for (const c of C) {
    const dir = path.join(OUT, c.cid, 'raw'); fs.mkdirSync(dir, { recursive: true });
    const nt = []; let posts = [];
    for (const id of c.blogs) {
      const j = await get(`https://m.blog.naver.com/api/blogs/${id}/post-list?categoryNo=0&itemCount=${MAXP}&page=1`, `https://m.blog.naver.com/${id}`);
      let items = []; try { items = JSON.parse(j).result.items || []; } catch (e) { nt.push(id + ': 글 목록을 못 받음'); continue; }
      if (!items.length) nt.push(id + ': 공개 글 없음');
      for (const it of items) posts.push({ id, logNo: String(it.logNo), t: +it.addDate || 0, title: it.titleWithInspectMessage || '' });
    }
    posts.sort((x, y) => y.t - x.t); posts = posts.slice(0, MAXP);
    const idx = []; let n = 0;
    for (const p of posts) {
      if (n >= MAXI) break;
      const url = `https://blog.naver.com/${p.id}/${p.logNo}`;
      const html = await get(`https://m.blog.naver.com/${p.id}/${p.logNo}`, 'https://m.blog.naver.com/');
      if (!html) { nt.push(url + ': 본문을 못 받음'); continue; }
      for (const u of imgsOf(html)) {
        if (n >= MAXI) break;
        let buf = null, src = '';
        for (const s of [u + '?type=w966', u + '?type=w2', u]) { buf = await get(s, 'https://m.blog.naver.com/', true); if (buf) { src = s; break; } }
        if (!buf) continue;
        if (buf.slice(0, 3).toString() === 'GIF') continue;
        const r = await dec.evaluate(async b64 => { const img = new Image(); img.src = 'data:image/*;base64,' + b64; await img.decode(); const W = img.naturalWidth, H = img.naturalHeight; if (W < 500) return { small: W }; const cv = document.createElement('canvas'); cv.width = W; cv.height = H; const x = cv.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, W, H); x.drawImage(img, 0, 0); return { d: cv.toDataURL('image/jpeg', 0.92).split(',')[1], w: W, h: H }; }, buf.toString('base64')).catch(() => null);
        if (!r || r.small) continue;
        n++; const file = String(n).padStart(2, '0') + '.jpg'; fs.writeFileSync(path.join(dir, file), Buffer.from(r.d, 'base64'));
        idx.push({ file, post: url, postTitle: p.title, src, w: r.w, h: r.h });
      }
    }
    fs.writeFileSync(path.join(OUT, c.cid, 'index.json'), JSON.stringify(idx, null, 1));
    counts[c.cid] = n; if (c.note) nt.unshift(c.note); if (nt.length) notes[c.cid] = nt.join(' / ');
    console.log(c.cid, 'posts', posts.length, 'imgs', n, nt.join(' / ').slice(0, 150));
  }
  fs.writeFileSync(path.join(process.argv[3] || '.', 'part.json'), JSON.stringify({ counts, notes }));
  await b.close();
})();
