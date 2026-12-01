#!/usr/bin/env python3
"""Fan-out helpers for rank.js. See README "Fan-out".
  python3 shard.py split <jobs.json> <n>          -> prints n lines of comma-separated keyword ids (round-robin, balanced)
  python3 shard.py merge <out.json> <shard.json>...  -> merges shard result files into one results.json (missing files are reported)
  python3 shard.py mergecache <out.json> <cache.json>... -> merges body caches"""
import json, sys, os
cmd = sys.argv[1]
if cmd == 'split':
    jobs = json.load(open(sys.argv[2])); n = int(sys.argv[3])
    for i in range(n): print(','.join(j['id'] for j in jobs[i::n]))
elif cmd in ('merge', 'mergecache'):
    out, parts = sys.argv[2], sys.argv[3:]; m = {}
    for p in parts:
        if not os.path.exists(p): print('missing', p, file=sys.stderr); continue
        m.update(json.load(open(p)))
    json.dump(m, open(out, 'w'), ensure_ascii=False)
    if cmd == 'merge':
        err = [k for k, v in m.items() if (v.get('blog') or {}).get('err') or (v.get('total') or {}).get('err')]
        print(len(m), 'keywords merged ->', out, '| with errors:', len(err))
    else: print(len(m), 'bodies merged ->', out)
