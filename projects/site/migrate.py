# Claude 순위판 데이터 -> Supabase 옮기기.
# 사용: TEAM_PW='팀비밀번호' python3 migrate.py <dump_dir> <shots_dir> <blob_dir>
#  dump_dir: ArtifactData 덤프 (collection/<id>.json, {"data":...} 또는 값 그대로)
#  계약 금액/메모, 업체 메모는 넣지 않음 (사용자 기본값 2026-10-08).
import json,os,sys,glob,hashlib,urllib.request,urllib.error
D=os.path.dirname(os.path.abspath(__file__))+'/'
cfg=json.load(open(D+'config.json'));U=cfg['url'];K=cfg['publishableKey']
TK=hashlib.sha256(os.environ['TEAM_PW'].encode()).hexdigest()
def req(path,method='GET',body=None,headers=None,raw=False):
  h={'apikey':K,'x-team-key':TK}
  if not raw:h['Content-Type']='application/json'
  h.update(headers or {})
  data=body if raw else (json.dumps(body,ensure_ascii=False).encode() if body is not None else None)
  r=urllib.request.Request(U+path,data=data,method=method,headers=h)
  with urllib.request.urlopen(r,timeout=60) as x:return x.status,x.read()
def clean(c,v):
  v=dict(v)
  if c=='clients':v.pop('memo',None)
  if c=='contracts':v.pop('amount',None);v.pop('memo',None)
  if c=='keywords':v.pop('shotLog',None)
  return v
dump,shots,blobs=sys.argv[1:4]
st,b=req('/rest/v1/rpc/team_ok','POST',{});assert json.loads(b) is True,'팀 비밀번호 확인 실패'
rows=[]
for c in ('clients','keywords','posts','settings','thumbs','plans','contracts','drafts'):
  for f in glob.glob(f'{dump}/{c}/*.json'):
    j=json.load(open(f));v=j.get('data',j) if isinstance(j,dict) else j
    rows.append({'coll':c,'id':os.path.basename(f)[:-5],'data':clean(c,v)})
for i in range(0,len(rows),200):
  req('/rest/v1/docs?on_conflict=coll,id','POST',rows[i:i+200],{'Prefer':'resolution=merge-duplicates,return=minimal'})
print('docs',len(rows))
import time
def put(path,fp,ct):
  data=open(fp,'rb').read()
  for t in range(6):
    try:req('/storage/v1/object/files/'+path,'POST',data,{'Content-Type':ct},raw=True);return
    except urllib.error.HTTPError as e:
      body=e.read()
      if e.code==409 or b'Duplicate' in body or b'already exists' in body:return
      if e.code>=500 and t<5:time.sleep(2*(t+1));continue
      sys.exit('파일 올리기 실패 %s %s: %s'%(path,e.code,body[:500].decode('utf-8','replace')))
    except (urllib.error.URLError,TimeoutError,ConnectionError) as e:
      if t<5:time.sleep(2*(t+1));continue
      raise
n=0
for fp in glob.glob(shots+'/**/*.jpg',recursive=True):put('shots/'+os.path.relpath(fp,shots).replace(os.sep,'/'),fp,'image/jpeg');n+=1  # 날짜 폴더(shots/2026-10-08/x.jpg)도 그대로
m=0
for fp in glob.glob(blobs+'/*'):
  with open(fp,'rb') as x:head=x.read(8)
  put('blob/'+os.path.basename(fp),fp,'image/png' if head.startswith(b'\x89PNG') else 'image/jpeg');m+=1
print('shots',n,'blobs',m)
