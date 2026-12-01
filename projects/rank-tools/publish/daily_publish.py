#!/usr/bin/env python3
"""Daily refresh builder (rebuilt 2026-10-30 after scratchpad loss).
usage: python3 daily_publish.py <dump_dir> <YYYY-MM-DD> <out_dir>
dump_dir: ArtifactData list dumps (keywords posts clients settings thumbs plans contracts, one json per doc)
out_dir/board: data.json + pack*.jpg (board snapshot: no 업체 메모, no 계약 금액/메모)
out_dir/pub:   data.json + pack*.jpg + index.html (public 8mcRB: keeps 계약 금액, strips memos)
out_dir/client/<cid>: index.html + s/*.jpg ; out_dir/jobs.json
/mnt/project-files/site/금솔_사이트_<M>월<D>일_순위.zip (docs.json keywords+posts + today's shots)
"""
import sys,os,json,glob,io,re,zipfile,copy,html
from PIL import Image
HERE=os.path.dirname(os.path.abspath(__file__))
dump,day,out=sys.argv[1],sys.argv[2],sys.argv[3]
PF='/mnt/project-files/'
CACHE=os.path.join(out,'..','shotcache'); os.makedirs(CACHE,exist_ok=True)
COLLS=['clients','keywords','posts','settings','thumbs','plans','contracts']
D={c:{os.path.basename(f)[:-5]:json.load(open(f)) for f in sorted(glob.glob(f'{dump}/{c}/*.json'))} for c in COLLS}
print({c:len(v) for c,v in D.items()})

def jpg(path):
    key=path.replace('/','__').replace('.png','.jpg')
    cp=os.path.join(CACHE,key)
    if not os.path.exists(cp):
        im=Image.open(PF+path).convert('RGB')
        if im.width>900: im=im.resize((900,round(im.height*900/im.width)),Image.LANCZOS)
        im.save(cp,'JPEG',quality=82,optimize=True)
    return cp

shots={}  # name -> (file, d, r, kid, tab)
for kid,k in D['keywords'].items():
    for t,s in (k.get('shots') or {}).items():
        if s and s.get('path') and os.path.exists(PF+s['path']):
            shots[f'{kid}_{t}.jpg']=(jpg(s['path']),s.get('d'),s.get('r'),kid,t)
print('shots',len(shots))

def packs(dst):
    os.makedirs(dst,exist_ok=True)
    idx={};i=0;buf=bytearray();LIM=15_000_000
    for nm,(f,*_) in shots.items():
        b=open(f,'rb').read()
        if len(buf)+len(b)>LIM:
            open(f'{dst}/pack{i}.jpg','wb').write(buf);i+=1;buf=bytearray()
        idx[nm]=[i,len(buf),len(b)];buf+=b
    open(f'{dst}/pack{i}.jpg','wb').write(buf)
    return idx

def strip(keep_amount):
    d=copy.deepcopy(D)
    for c in d['clients'].values(): c.pop('memo',None)
    for c in d['contracts'].values():
        c.pop('memo',None)
        if not keep_amount: c.pop('amount',None)
    return d

idx=packs(f'{out}/board')
for name,keep in (('board',False),('pub',True)):
    os.makedirs(f'{out}/{name}',exist_ok=True)
    d=strip(keep);d['_shots']=idx;d['_at']=day
    json.dump(d,open(f'{out}/{name}/data.json','w'),ensure_ascii=False,separators=(',',':'))
    if name=='pub':
        for f in glob.glob(f'{out}/board/pack*.jpg'):
            dst=f'{out}/pub/'+os.path.basename(f)
            if os.path.exists(dst): os.remove(dst)
            os.link(f,dst)
mon,dd=int(day[5:7]),int(day[8:10])
t=open(f'{HERE}/pub_index_tpl.html').read()
t=re.sub(r'\(\d+월 \d+일 순위 확인 기준\)',f'({mon}월 {dd}일 순위 확인 기준)',t)
open(f'{out}/pub/index.html','w').write(t)

# client pages
tpl=open(f'{HERE}/client_tpl.html').read()
links=(D['settings'].get('share') or {}).get('links',{})
jobs=[]
def ent(x): return {'d':x.get('d'),'r':x.get('r'),'all':x.get('all') if x.get('all') else None}
for cid,c in D['clients'].items():
    if cid not in links: continue
    kws=sorted([(k.get('createdAt') and int(k['createdAt']) or 0,kid,k) for kid,k in D['keywords'].items() if k.get('clientId')==cid],key=lambda x:x[0])
    root=f'{out}/client/{cid}';os.makedirs(root+'/s',exist_ok=True);files=['index.html']
    rows=[]
    for _,kid,k in kws:
        s={}
        for tab in ('blog','total'):
            nm=f'{kid}_{tab}.jpg'
            if nm in shots:
                f,sd,sr,_,_=shots[nm]
                dst=f'{root}/s/{nm}'
                if os.path.exists(dst): os.remove(dst)
                os.link(f,dst);files.append('s/'+nm)
                s[tab]={'f':'s/'+nm,'d':sd,'r':sr}
        rows.append({'k':k.get('keyword'),'b':[ent(x) for x in (k.get('ranks') or [])[-10:]],'t':[ent(x) for x in (k.get('ranksT') or [])[-10:]],'s':s})
    cons=sorted([x for x in D['contracts'].values() if x.get('clientId')==cid],key=lambda x:x.get('start') or '')
    con=None
    if cons:
        x=cons[-1];con={'start':x.get('start'),'end':x.get('end'),'total':x.get('total'),'done':x.get('done',0)}
    data={'name':c.get('name'),'rows':rows,'con':con}
    h=re.sub(r'const DATA=.*?;\nconst esc',lambda m:'const DATA='+json.dumps(data,ensure_ascii=False)+';\nconst esc',tpl,count=1,flags=re.S)
    nm=html.escape(c.get('name') or '')
    h=re.sub(r'<title>.*?</title>',f'<title>{nm} 블로그 순위</title>',h,count=1)
    h=re.sub(r'<h1>.*?</h1>',f'<h1>{nm}</h1>',h,count=1)
    open(root+'/index.html','w').write(h)
    jobs.append({'cid':cid,'url':links[cid],'file_path':root+'/index.html','root':root,'files':files})
json.dump(jobs,open(f'{out}/jobs.json','w'),ensure_ascii=False,indent=1)
print('clients',len(jobs))

# site zip
docs=[{'coll':c,'id':i,'data':v} for c in ('keywords','posts') for i,v in D[c].items()]
zp=f'{PF}site/금솔_사이트_{mon}월{dd}일_순위.zip'
with zipfile.ZipFile(zp,'w',zipfile.ZIP_STORED) as z:
    z.writestr('docs.json',json.dumps(docs,ensure_ascii=False))
    n=0
    for nm,(f,sd,*_) in shots.items():
        if sd==day: z.write(f,f'shots/{day}/{nm}');n+=1
print('site',len(docs),'shots',n,zp)
