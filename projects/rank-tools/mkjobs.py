#!/usr/bin/env python3
"""Build jobs.json for rank.js from a db dump.
usage: python3 mkjobs.py <dbdir> jobs.json
<dbdir> holds keywords/*.json and clients/*.json (ArtifactData list with out_dir)."""
import json, glob, os, sys, re
db, out = sys.argv[1], sys.argv[2]
ns = lambda s: re.sub(r'\s+', '', s or '')
cl = {os.path.basename(f)[:-5]: json.load(open(f)) for f in glob.glob(db + '/clients/*.json')}
jobs = []
for f in sorted(glob.glob(db + '/keywords/*.json')):
    kid = os.path.basename(f)[:-5]; k = json.load(open(f)); c = cl.get(k.get('clientId'), {})
    if c.get('status') == '종료': continue  # ended clinics are not checked (2026-11-30)
    al = c.get('aliases') or []
    if isinstance(al, str): al = re.split(r'[,\n/]+', al)
    names = [n for n in dict.fromkeys(ns(x) for x in [c.get('name')] + list(al)) if n]
    if not names: print('skip (no clinic name):', k.get('keyword')); continue
    jobs.append({'id': kid, 'kw': k['keyword'], 'cid': k.get('clientId'), 'names': names})
json.dump(jobs, open(out, 'w'), ensure_ascii=False)
print(len(jobs), 'jobs ->', out)
