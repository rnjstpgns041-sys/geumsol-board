#!/usr/bin/env python3
"""Turn rank.js results into ArtifactData batch writes (no db access here).
usage: python3 prep.py --db=<dbdir> --results=results.json --versions=versions.json --date=YYYY-MM-DD --wdir=<dir for doc files> [--bodycache=bodycache.json] [--only=id1,id2] [--sheets=rank-shots/<date>/sheets/sheets.json --vision=vision.json]
<dbdir>: keywords/, posts/, clients/, settings/blogs.json, settings/cafes.json (optional)
versions.json: {"keywords/<id>": n, "posts/<id>": n} = the version each doc had when dumped.
Writes <wdir>/batches.json (lists of <=50 batch entries with file_path + if_version),
<wdir>/summary.json (found, sample, shots, changed, newposts, fit) and <wdir>/fit.json (bodies for the fit check)."""
import json, re, glob, os, sys, datetime
A = dict(a[2:].split('=', 1) for a in sys.argv[1:] if a.startswith('--') and '=' in a)
D, today, W = A['db'], A['date'], os.path.abspath(A['wdir'])
now = datetime.datetime.now(datetime.timezone.utc).strftime('%Y-%m-%dT%H:%M:%SZ')
R = json.load(open(A['results'])); V = json.load(open(A['versions']))
if A.get('only'): ONLY = set(x.strip() for x in A['only'].split(',') if x.strip()); R = {k: v for k, v in R.items() if k in ONLY or v.get('kw') in ONLY}
L = lambda sub: {os.path.basename(f)[:-5]: json.load(open(f)) for f in glob.glob(f'{D}/{sub}/*.json')}
cl, kws, posts = L('clients'), L('keywords'), L('posts')
rd = lambda p, d: json.load(open(p)) if os.path.exists(p) else d
myblogs = set(rd(D + '/settings/blogs.json', {}).get('ids', []))
mycafes = set(rd(D + '/settings/cafes.json', {}).get('ids', []))
body = rd(A.get('bodycache', ''), {})
def norm(u):
    m = re.search(r'(blog|cafe)\.naver\.com/([^/?]+)/(\d+)', u or '')
    return m and m.group(1) + '/' + m.group(2) + '/' + m.group(3) or (u or None)
def upd(arr, r, al=None, by=None, mine=None): return [x for x in (arr or []) if x.get('d') != today] + [dict({'d': today, 'r': r}, **({'all': al} if al and len(al) > 1 else {}), **({'by': by} if by else {}), **({'mine': mine[0], 'mu': mine[1]} if mine and mine[1] else {'mine': mine[0]} if mine else {}))]
def ours(u):
    m = re.search(r'(blog|cafe)\.naver\.com/([^/?]+)/', u or '')
    return m and ((m.group(1) == 'blog' and m.group(2) in myblogs) or (m.group(1) == 'cafe' and m.group(2) in mycafes)) and m
# price text read off the card thumbnails (cardsheet.js tiles + the checker's vision.json {"<tile>": "30만"}), any design
VIS = {}
if A.get('sheets') and A.get('vision'):
    SH, VJ = json.load(open(A['sheets'])), json.load(open(A['vision']))
    for n, price in VJ.items():
        for h in SH['tiles'].get(str(n), []): VIS.setdefault(h['kwId'], {})[h['pos']] = {'pos': h['pos'], 'url': h.get('url'), 'author': h.get('author') or '', 'price': (str(price).strip() or None) if price not in (True, None) else None, 'img': h.get('img'), 'how': 'text'}
kw, pw, found, sample, fit, shots, changed, promo = [], [], 0, [], [], 0, [], []
for kid, k in sorted(kws.items()):
    if kid not in R: continue
    r = R[kid]; rb, rt = r.get('blog') or {}, r.get('total') or {}
    if rb.get('err') and rt.get('err'): continue  # leave keyword untouched when both tabs failed
    b, t, bu, tu = rb.get('r'), rt.get('r'), rb.get('url'), rt.get('url')
    # positions held by posts on the registered blogs/cafes (the report counts only these); None when the tab has no link list
    def mine(x):
        if x.get('err'): return None
        if 'urls' in x: p = [i + 1 for i, u in enumerate(x['urls']) if ours(u)]; return (p, x['urls'][p[0] - 1] if p else None)
        if not (myblogs or mycafes): return None
        hs = x.get('hits') or ([{'pos': x['r'], 'url': x.get('url')}] if x.get('r') else [])
        hs = [h for h in hs if ours(h.get('url'))]; return ([h['pos'] for h in hs], hs[0]['url'] if hs else None)
    data = {'ranks': upd(k.get('ranks'), b, rb.get('all'), rb.get('by'), mine(rb)), 'ranksT': upd(k.get('ranksT'), t, rt.get('all'), rt.get('by'), mine(rt))}
    st = k.get('stage') or ''
    if b is not None and b <= 30 and st in ('발행 완료', '미노출', ''): data['stage'] = '노출 중'
    if b is None and t is None and st == '노출 중': data['stage'] = '미노출'
    fu = bu or tu; fa = (rb if bu else rt).get('author') if fu else None
    if fu:
        found += 1
        if norm(k.get('postUrl')) != norm(fu):
            data['postUrl'] = fu; changed.append(kid)
            if 'blog.naver.com' in fu and cl.get(k.get('clientId'), {}).get('fields'):
                fit.append({'id': kid, 'kw': k['keyword'], 'cid': k['clientId'], 'fields': cl[k['clientId']]['fields'], 'url': fu, 'version_after': V['keywords/' + kid] + 1, 'body': body.get(fu, '')[:5000]})
        data['found'] = {'url': fu, 'author': fa or '', 'at': now}
    fmt = lambda r, x: ', '.join(map(str, x.get('all') or [r])) + '위' if r else '미노출'
    if len(sample) < 5 and (b or t): sample.append(f"{k['keyword']} 블로그 {fmt(b, rb)} / 통합 {fmt(t, rt)}")
    sh = dict(k.get('shots') or {}); log = list(k.get('shotLog') or [])
    for tab, rr, x in (('blog', b, rb), ('total', t, rt)):
        if rr and x.get('shot'):
            sh[tab] = {'d': today, 'path': x['shot'], 'r': rr, 'at': now}; log.append({'d': today, 'tab': tab, 'path': x['shot'], 'r': rr}); shots += 1
        elif rr is None and not x.get('err'): sh.pop(tab, None)  # now 미노출: drop the stale capture (shotLog keeps history)
    if sh != (k.get('shots') or {}): data['shots'] = sh; data['shotLog'] = log[-60:]
    # 노출 판매 thumbnails on 통합 (rank.js total.promo): {d, r: [positions], items: [{pos, url, author}]}; r == [] clears it
    if ('promo' in rt or ('cards' in rt and A.get('vision'))) and not rt.get('err'):
        pr = {p['pos']: {'pos': p['pos'], 'url': p.get('url'), 'author': p.get('author') or '', 'price': p.get('price'), 'img': p.get('img')} for p in rt.get('promo') or []}
        if not A.get('vision'):  # price text is read once a day: keep today's earlier text hits
            op = k.get('promo') or {}
            if op.get('d') == today:
                for it in op.get('items') or []:
                    if it.get('how') == 'text' and it['pos'] not in pr: pr[it['pos']] = it
        for pos, v in VIS.get(kid, {}).items():
            if pos in pr: pr[pos]['price'] = pr[pos]['price'] or v['price']; pr[pos]['img'] = pr[pos]['img'] or v['img']
            else: pr[pos] = v
        pr = sorted(pr.values(), key=lambda p: p['pos']); items = pr
        data['promo'] = {'d': today, 'at': now, 'r': [p['pos'] for p in pr], 'items': items}
        # history (one entry per day, newest wins), so the board can show how the seller thumbnails / prices change
        plog = [x for x in (k.get('promoLog') or []) if x.get('d') != today] + ([{'d': today, 'r': [p['pos'] for p in pr], 'items': items}] if pr else [])
        if plog != (k.get('promoLog') or []): data['promoLog'] = plog[-60:]
        if pr: promo.append(f"{k['keyword']} {', '.join(str(p['pos']) for p in pr)}위")
    # top 10 of each tab for the competitor view
    tops = {tab: x['top'] for tab, x in (('blog', rb), ('total', rt)) if x.get('top') and not x.get('err')}
    if tops: data['top'] = dict(tops, d=today, at=now)
    kw.append({'op': 'update', 'collection': 'keywords', 'doc_id': kid, 'data': data, 'if_version': V['keywords/' + kid]})
    mine = [(pid, p) for pid, p in posts.items() if p.get('kwId') == kid]
    def pos(x, u):  # this post's own position in a tab (first hit, or any of the extra hits)
        for h in (x.get('hits') or ([{'pos': x.get('r'), 'url': x.get('url')}] if x.get('url') else [])):
            if norm(h['url']) == norm(u): return h['pos']
        return None
    rk = lambda u: (pos(rb, u), pos(rt, u))
    for pid, p in mine:
        x, y = rk(p.get('url'))
        pw.append({'op': 'update', 'collection': 'posts', 'doc_id': pid, 'if_version': V['posts/' + pid], 'data': {'ranks': upd(p.get('ranks'), x), 'ranksT': upd(p.get('ranksT'), y)}})
    # thumbnail-matched posts (any blog/cafe) count as published: one posts doc per url (user 2026-10-07)
    if (rb.get('by') == 'thumb' or rt.get('by') == 'thumb'):
        known = {norm(p.get('url')) for p in posts.values()} | {norm(w['data'].get('url')) for w in pw if w['op'] == 'set'}
        hs = [h.get('url') for x in (rb, rt) for h in (x.get('hits') or ([{'url': x.get('url')}] if x.get('url') else []))]
        for u in dict.fromkeys(h for h in hs if h):
            mm = re.search(r'(blog|cafe)\.naver\.com/([^/?]+)/(\d+)', u)
            if not mm or norm(u) in known: continue
            known.add(norm(u)); x, y = rk(u)
            pw.append({'op': 'set', 'collection': 'posts', 'doc_id': f'th-{mm.group(2)}-{mm.group(3)}', 'data': {'clientId': k['clientId'], 'kwId': kid, 'keyword': k['keyword'], 'url': u, 'blog': mm.group(2) if mm.group(1) == 'blog' else 'cafe:' + mm.group(2), 'date': today, 'auto': True, 'by': 'thumb', 'dateNote': '처음 확인한 날', 'ranks': [{'d': today, 'r': x}], 'ranksT': [{'d': today, 'r': y}], 'createdAt': int(datetime.datetime.now().timestamp() * 1000)}})
    m = fu and ours(fu)
    if m and not any(norm(p.get('url')) == norm(fu) for _, p in mine) and not any(w['op'] == 'set' and norm(w['data'].get('url')) == norm(fu) for w in pw):
        x, y = rk(fu); pid = 'auto-' + kid
        if pid in posts:
            e = [w for w in pw if w['doc_id'] == pid][0]
            e['data'].update({'url': fu, 'blog': m.group(2), 'ranks': upd(posts[pid].get('ranks'), x), 'ranksT': upd(posts[pid].get('ranksT'), y)})
        else:
            pw.append({'op': 'set', 'collection': 'posts', 'doc_id': pid, 'data': {'clientId': k['clientId'], 'kwId': kid, 'keyword': k['keyword'], 'url': fu, 'blog': m.group(2), 'date': today, 'auto': True, 'ranks': [{'d': today, 'r': x}], 'ranksT': [{'d': today, 'r': y}], 'createdAt': int(datetime.datetime.now().timestamp() * 1000)}})
os.makedirs(W + '/docs', exist_ok=True)
allw = kw + pw; batches = []
for i in range(0, len(allw), 50):
    out = []
    for w in allw[i:i + 50]:
        fn = f"{W}/docs/{w['collection']}_{w['doc_id']}.json"; json.dump(w['data'], open(fn, 'w'), ensure_ascii=False)
        e = {'op': w['op'], 'collection': w['collection'], 'doc_id': w['doc_id'], 'file_path': fn}
        if 'if_version' in w: e['if_version'] = w['if_version']
        out.append(e)
    batches.append(out)
json.dump(batches, open(W + '/batches.json', 'w'))
json.dump(fit, open(W + '/fit.json', 'w'), ensure_ascii=False)
summ = {'checked': len(kw), 'found': found, 'sample': sample, 'shots': shots, 'changed': len(changed), 'newposts': [w['doc_id'] for w in pw if w['op'] == 'set'], 'fit': len(fit), 'batches': len(batches), 'writes': len(allw), 'promo': promo}
json.dump(summ, open(W + '/summary.json', 'w'), ensure_ascii=False)
print(json.dumps(summ, ensure_ascii=False))
