# data/sync/*.json -> Supabase docs table (upsert by coll,id).
# Each file is a list of {"coll","id","data"} rows, the same format as import.html's docs.json.
# Claude sessions can't reach Supabase, so they commit a file here and this runs on GitHub.
import json, os, sys, urllib.request

URL = 'https://vuzmkesfympppxpfogsj.supabase.co'
KEY = 'sb_publishable_xdXfzN9rtRgxNZZa1kksqQ_PcUkyZ62'  # public key, same as index.html
HEAD = {'apikey': KEY, 'x-team-key': 'none',
        'Content-Type': 'application/json', 'Prefer': 'resolution=merge-duplicates,return=minimal'}
DROP = {'clients': ['memo'], 'contracts': ['amount', 'memo']}  # never sent to the site

def post(rows):
    body = json.dumps(rows, ensure_ascii=False).encode()
    req = urllib.request.Request(URL + '/rest/v1/docs?on_conflict=coll,id', data=body, method='POST', headers=HEAD)
    with urllib.request.urlopen(req, timeout=60) as r:
        return r.status

total = 0
for path in sys.argv[1:]:
    rows = json.load(open(path, encoding='utf-8'))
    for r in rows:
        for k in DROP.get(r['coll'], []):
            r['data'].pop(k, None)
    for i in range(0, len(rows), 200):
        post(rows[i:i + 200])
    print(path, len(rows), 'rows')
    total += len(rows)
print('done', total)
