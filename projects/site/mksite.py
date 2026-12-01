# 금솔 순위판 웹사이트 만들기: 순위판(rank-board.html) + Supabase 연결부 -> build/index.html
import json,re,sys,shutil,os
SP='/tmp/claude-0/-home-claude/41b3084e-4fb8-515b-9e78-55d2a6670170/scratchpad/'
D=os.path.dirname(os.path.abspath(__file__))+'/'
board=sys.argv[1] if len(sys.argv)>1 else SP+'rank-board.html'
cfg=json.load(open(D+'config.json'))
s=open(board).read()
def R(a,b,n=1):
  global s
  assert s.count(a)==n,(a[:60],s.count(a));s=s.replace(a,b)
R('const c=window.claude;','const c=window.__view;')
R('let BLOBP="/_blob/"','let BLOBP=window.__BLOBP||"/_blob/"')
R('const im=new Image();im.onload=()=>ok(im);im.onerror=()=>no(new Error("load"));im.src=BLOBP+asset;','const im=new Image();im.crossOrigin="anonymous";im.onload=()=>ok(im);im.onerror=()=>no(new Error("load"));im.src=BLOBP+asset;')
NC='"Claude가 직접 쓰는 기능은 Claude 순위판(claude.ai)에서만 돼요. 거기서 눌러 주세요."'
for w in ['만들지','쓰지','고치지']:
  a='`'+w+' 못했어요 (${code}). 다시 눌러 주세요`';R(a,'(code==="no_sample"?'+NC+':'+a+')')
R('toast("이 화면에서는 검사를 쓸 수 없어요. claude.ai에서 열어 주세요")','toast("글 분야 검사는 Claude 순위판(claude.ai)에서만 돼요")')
R('toast("이 화면에서는 자동 확인을 쓸 수 없어요. claude.ai에서 열어 주세요")','toast("자동 순위 확인은 Claude 순위판(claude.ai)에서만 돼요")')
# v5 새 디자인 (nw:4) from nd5.js
_nd5=open(D+'nd5.js',encoding='utf-8').read()
_nd6=open(D+'nd6.js',encoding='utf-8').read()
R('/* clinic facts from its Naver place',_nd6+_nd5+'/* clinic facts from its Naver place')
R('by=f=>[...LL.filter(L=>f(L)&&L.nw===3),','by=f=>[...LL.filter(L=>f(L)&&L.nw===5),...LL.filter(L=>f(L)&&L.nw===4),...LL.filter(L=>f(L)&&L.nw===3),')
_ndcol=open(D+'ndcol.js',encoding='utf-8').read()
R('function ndPal(main,gold){',_ndcol+'function ndPal(main,gold){')
R(':ndPal(ndVivid(p0.main));',':ndTplPal(t,base);')
R('async function ndBuild(t,im){','const NDKEEP=["사진 + 큰 글씨 + 정보 바","사진 + 가운데 색 상자","사진 + 검정 띠 글씨","꽉 찬 큰 글씨","질문 제목형","질문 말풍선 + 형광펜"];\nasync function ndBuild(t,im){')
R('const order=ph?[...rot(pp,ND.seed),...rot(pl,ND.seed).slice(0,6)]:rot(pl,ND.seed);','/* only the few strongest layouts unless the user asks for all of them */const kp=A=>ND.all?A:NDKEEP.map(n=>A.find(L=>L.n===n)).filter(Boolean);const order=ND.all?(ph?[...rot(pp,ND.seed),...rot(pl,ND.seed).slice(0,6)]:rot(pl,ND.seed)):(ph?[...rot(kp(pp),ND.seed),...rot(kp(pl),ND.seed).slice(0,2)]:rot(kp(pl),ND.seed));')
R('<button class="btn small" data-nd="more">순서 바꿔 다시 보기</button>','<button class="btn small" data-nd="more">순서 바꿔 다시 보기</button><button class="btn small ghost" data-nd="all">${ND.all?"좋은 틀만 보기":"다른 틀도 모두 보기"}</button>')
R('if(a==="make"||a==="more"){if(a==="more")ND.seed++;await ndRemake();return;}','if(a==="make"||a==="more"){if(a==="more")ND.seed++;await ndRemake();return;}if(a==="all"){ND.all=!ND.all;await ndRemake();return;}')
R(' 등 20가지가 넘게)의 새 썸네일을 만들어요.',' 등)의 새 썸네일을 만들어요. 잘 나오는 5가지만 먼저 보여 주고, 나머지는 "다른 틀도 모두 보기"로 볼 수 있어요.')
R('p.icon=ndIconFor(t.clientId);','p.icon=ndIconFor(t.clientId);p.cid=t.clientId;')
assert s.count('<title>금솔 키워드 순위판</title>')==1
s=s.replace('<title>금솔 키워드 순위판</title>','<title>금솔 블로그 순위판</title>')
head='<!doctype html><html lang="ko"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><link rel="icon" href="data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 64 64%22%3E%3Crect width=%2264%22 height=%2264%22 rx=%2216%22 fill=%22%2317784a%22/%3E%3Ctext x=%2232%22 y=%2242%22 font-size=%2228%22 text-anchor=%22middle%22 fill=%22white%22 font-family=%22sans-serif%22 font-weight=%22800%22%3E%EA%B8%88%3C/text%3E%3C/svg%3E"><script>window.__SITE='+json.dumps({'url':cfg['url'],'publishableKey':cfg['publishableKey']})+'</script>'
s=head+open(D+'sitestub.js').read()+'</head><body>'+s+'</body></html>'
os.makedirs(D+'build',exist_ok=True)
open(D+'build/index.html','w').write(s)
shutil.copy(SP+'pptxgen.bundle.js',D+'build/pptxgen.bundle.js')
open(D+'build/.nojekyll','w').write('')
print('built',len(s))
