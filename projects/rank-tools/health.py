"""수집 이상 점검 (user ask 2026-10-21): checks a rank.js results file for signs that Naver changed its page or blocked us.
usage: python3 health.py <results.json> [--date=YYYY-MM-DD] [--out=health.json] [--prev=/mnt/project-files/rank-tools/health-last.json]
A keyword tab is "empty" when it errored or read too few cards (blog < 5, 통합 < 3) — a normal search page has 30 blog / 20 통합 cards.
alert = in either tab more than 20% of checked keywords are empty (at least 3), or the average card count fell below half of the previous run's.
Writes the settings/health doc to --out and prints it; on a normal run --prev is updated as the next baseline."""
import json, sys, os, datetime
A = dict(a[2:].split('=', 1) for a in sys.argv[2:] if a.startswith('--') and '=' in a)
R = json.load(open(sys.argv[1], encoding='utf8'))
D = A.get('date') or datetime.datetime.now(datetime.timezone.utc).replace(tzinfo=None).strftime('%Y-%m-%d')
prevf = A.get('prev', '/mnt/project-files/rank-tools/health-last.json')
MIN = {'blog': 5, 'total': 3}
tabs = {t: {'checked': 0, 'empty': 0, 'err': 0, 'cards': 0} for t in MIN}
bad = []
for kid, j in R.items():
    for t in MIN:
        rec = j.get(t)
        if not isinstance(rec, dict): continue
        s = tabs[t]; s['checked'] += 1
        n = rec.get('n') or 0; s['cards'] += n
        if rec.get('err') or n < MIN[t]:
            s['empty'] += 1; s['err'] += 1 if rec.get('err') else 0
            bad.append({'id': kid, 'kw': j.get('kw', ''), 'tab': t, 'n': n, 'err': str(rec.get('err') or '')[:120]})
chk = sum(s['checked'] for s in tabs.values()); emp = sum(s['empty'] for s in tabs.values())
for s in tabs.values(): s['avg'] = round(s['cards'] / s['checked'], 1) if s['checked'] else 0
prev = json.load(open(prevf, encoding='utf8')) if os.path.exists(prevf) else None
why = []
NM = {'blog': '블로그탭', 'total': '통합검색'}
for t, s in tabs.items():
    if s['checked'] and s['empty'] >= 3 and s['empty'] / s['checked'] > 0.2: why.append(f"{NM[t]} 키워드 {s['empty']}/{s['checked']}개에서 검색 결과를 거의 못 읽었어요")
if prev:
    for t in MIN:
        pa = (prev.get('tabs') or {}).get(t, {}).get('avg') or 0
        if pa and tabs[t]['checked'] >= 5 and tabs[t]['avg'] < pa / 2: why.append(f"{NM[t]} 글 수가 평소 {pa}개 → {tabs[t]['avg']}개로 줄었어요")
doc = {'d': D, 'at': datetime.datetime.now(datetime.timezone.utc).replace(tzinfo=None).replace(microsecond=0).isoformat() + 'Z', 'checked': chk, 'empty': emp,
       'ratio': round(emp / chk, 3) if chk else 0, 'tabs': tabs, 'alert': bool(why), 'why': why, 'route': 'PC 검색 화면', 'bad': bad[:30]}
json.dump(doc, open(A.get('out', 'health.json'), 'w', encoding='utf8'), ensure_ascii=False)
if not why and chk >= 20 and emp / chk <= 0.05: json.dump(doc, open(prevf, 'w', encoding='utf8'), ensure_ascii=False)
print(json.dumps({k: doc[k] for k in ('d', 'checked', 'empty', 'ratio', 'alert', 'why')}, ensure_ascii=False))
