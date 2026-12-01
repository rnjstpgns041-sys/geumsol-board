"""Daily automatic backup of the 순위판 db (user ask 2026-10-21: 매일 자동 백업).
usage: python3 backup.py <dump dir> [--date=YYYY-MM-DD] [--root=/mnt/project-files/백업/auto]
<dump dir> is an ArtifactData out_dir holding every collection: clients keywords thumbs plans drafts posts contracts timelog settings.
Writes <root>/daily/금솔_순위판_백업_<YYYYMMDD>.json in the board's own backup format ({app, at, counts, docs:[{coll,id,data}]}),
so 운영 · 백업 > '백업 파일 열기' can compare and restore it. Keeps 30 daily files, a weekly copy (Mondays, 52 kept) and a month-end copy (kept forever).
Prints the settings/autobak doc to write (also saved as <root>/autobak.json)."""
import json, os, sys, glob, shutil, datetime
A = dict(a[2:].split('=', 1) for a in sys.argv[2:] if a.startswith('--') and '=' in a)
src = sys.argv[1]
D = A.get('date') or datetime.datetime.now(datetime.timezone.utc).replace(tzinfo=None).strftime('%Y-%m-%d')
root = A.get('root', '/mnt/project-files/백업/auto')
COLL = ["clients", "keywords", "thumbs", "plans", "drafts", "posts", "contracts", "timelog"]
SETS = ["share", "report", "blogs", "cafes", "autocheck", "ops", "backup", "health"]
docs, counts = [], {}
for c in COLL:
    fs = sorted(glob.glob(f'{src}/{c}/*.json'))
    counts[c] = len(fs)
    for f in fs: docs.append({'coll': c, 'id': os.path.basename(f)[:-5], 'data': json.load(open(f, encoding='utf8'))})
ns = 0
for k in SETS:
    f = f'{src}/settings/{k}.json'
    if os.path.exists(f): docs.append({'coll': 'settings', 'id': k, 'data': json.load(open(f, encoding='utf8'))}); ns += 1
counts['settings'] = ns
if counts['clients'] == 0 or counts['keywords'] == 0: sys.exit('dump looks empty (clients/keywords missing) - not writing a backup')
at = datetime.datetime.now(datetime.timezone.utc).replace(tzinfo=None).replace(microsecond=0).isoformat() + 'Z'
body = json.dumps({'app': 'geumsol-board', 'at': at, 'auto': True, 'counts': counts, 'docs': docs}, ensure_ascii=False)
stamp = D.replace('-', '')
for sub in ('daily', 'weekly', 'monthly'): os.makedirs(f'{root}/{sub}', exist_ok=True)
name = f'금솔_순위판_백업_{stamp}.json'
open(f'{root}/daily/{name}', 'w', encoding='utf8').write(body)
d = datetime.date.fromisoformat(D)
if d.weekday() == 0: shutil.copy(f'{root}/daily/{name}', f'{root}/weekly/{name}')
if (d + datetime.timedelta(days=1)).day == 1: shutil.copy(f'{root}/daily/{name}', f'{root}/monthly/{name}')
def prune(sub, keep):
    fs = sorted(glob.glob(f'{root}/{sub}/금솔_순위판_백업_*.json'))
    for f in fs[:-keep]: os.remove(f)
prune('daily', 30); prune('weekly', 52)
n = {sub: len(glob.glob(f'{root}/{sub}/*.json')) for sub in ('daily', 'weekly', 'monthly')}
doc = {'at': at, 'd': D, 'file': f'백업/auto/daily/{name}', 'bytes': len(body.encode()), 'counts': counts, 'kept': n, 'rule': '매일 30개 · 매주 월요일 52개 · 월말 영구'}
json.dump(doc, open(f'{root}/autobak.json', 'w', encoding='utf8'), ensure_ascii=False)
print(json.dumps(doc, ensure_ascii=False))
