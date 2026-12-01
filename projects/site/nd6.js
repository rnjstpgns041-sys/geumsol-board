/* v6 layouts (nw:5, shown first): modelled on the top Naver posts in design-ref/ — text that fills the frame, character tiles, info bars, question headlines, sparkle stickers */
const NDQ=[[/교통사고|자동차/,["사고 후 며칠 지나","더 아프다면?"]],[/암|요양/,["암 치료 중","체력이 떨어진다면?"]],[/다이어트|비만|감량/,["굶어도 안 빠지는","이유가 있어요"]],[/산후|출산/,["출산 후 몸이","예전 같지 않다면?"]],[/성장|키/,["우리 아이 키,","지금이 중요해요"]],[/비염|축농|코막/,["코막힘이","계속된다면?"]],[/뇌졸중|중풍|재활/,["일상으로 돌아가는","집중 재활"]],[/추나|허리|디스크|척추|도수/,["허리 통증,","참지 마세요"]],[/목|어깨|무릎|관절|통증|정형외과/,["통증이","계속된다면?"]],[/한방병원|입원/,["입원 치료가","필요할 때"]],[/한의원|침/,["가까운 한의원,","어디로 갈까요?"]]];
function ndQ(cid){const ks=kwsOf(cid).map(([,k])=>k.keyword),n=new Map();for(const k of ks)for(const [re,q] of NDQ)if(re.test(k)){n.set(q,(n.get(q)||0)+1);break;}return ([...n].sort((a,b)=>b[1]-a[1])[0]||[])[0]||["이런 증상,","그냥 두지 마세요"];}
function ndTiles(x,text,cx,cy,maxw,h,bg1,bg2,fg,ft){const ch=[...String(text).replace(/\s+/g,"")].slice(0,8);if(!ch.length)return;const gap=h*.12;let s=h;if(ch.length*s+(ch.length-1)*gap>maxw)s=(maxw-(ch.length-1)*gap)/ch.length;const tot=ch.length*s+(ch.length-1)*gap;x.save();x.textAlign="center";x.textBaseline="middle";x.font=`900 ${s*.68}px "${ft}"`;
  ch.forEach((c,i)=>{const lx=cx-tot/2+i*(s+gap);x.fillStyle=i%2?bg2:bg1;ndRound(x,lx,cy-s/2,s,s,s*.14);x.fill();x.fillStyle=fg;x.fillText(c,lx+s/2,cy+s*.04);});x.restore();}
function ndBar(x,items,y,h,W,bg,fg,ft){x.fillStyle=bg;x.fillRect(0,y,W,h);if(!items.length)return;const t=items.join("  |  ");ndName(x,t,W/2,y+h/2,W*.9,h*.42,fg,ft);}
function ndSparkle(x,cx,cy,r,col){x.save();x.fillStyle=col;x.beginPath();x.moveTo(cx,cy-r);x.quadraticCurveTo(cx,cy,cx+r,cy);x.quadraticCurveTo(cx,cy,cx,cy+r);x.quadraticCurveTo(cx,cy,cx-r,cy);x.quadraticCurveTo(cx,cy,cx,cy-r);x.fill();x.restore();}
function ndInfo(p){const it=(p.items&&p.items.length?p.items:String(p.sub||"").split(/[·,|]/).map(v=>v.trim()).filter(Boolean)).slice(0,3);return it;}
function ndTileText(p){const a=ndInfo(p);if(p.items&&p.items.length)return a[0];return a.slice().sort((u,v)=>u.length-v.length)[0]||"";}
NDL.push(
  {n:"꽉 찬 큰 글씨",nw:5,ph:false,f:(x,W,H,ph,bl,p,nm,ft)=>{const lt=ndLum(p.main)>150;x.fillStyle=ndHex(p.main);x.fillRect(0,0,W,H);x.fillStyle=ndHex(p.dark);x.fillRect(0,H*.86,W,H*.14);
    ndName(x,nm,W/2,H*.93,W*.8,H*.05,"#ffffff",ft);
    return {box:{x:.04,y:.05,w:.92,h:.78},look:{...NDK,c1:lt?ndHex(p.dark):"#ffffff",c2:lt?ndHex(p.dark):"#ffffff",l2:lt?"#ffffff":ndHex(p.acc),sw:lt?5:0,stroke:"#ffffff",sd:2,shadow:ndHex(ndMix(p.dark,[0,0,0],.5)),spacing:0,r1:.78}};}},
  {n:"큰 글씨 + 글자 타일",nw:5,ph:false,ok:p=>!!(p.items&&p.items.length)||p.own,f:(x,W,H,ph,bl,p,nm,ft)=>{const g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,ndHex(ndMix(p.dark,[0,0,0],.1)));g.addColorStop(1,ndHex(ndMix(p.dark,[0,0,0],.4)));x.fillStyle=g;x.fillRect(0,0,W,H);
    ndPill(x,nm,W/2,H*.09,H*.07,"rgba(255,255,255,.95)",ndHex(p.dark),ft,W*.7);
    const t=ndTileText(p);ndTiles(x,t,W/2,H*.8,W*.9,H*.14,"#ffffff",ndHex(p.acc),ndHex(p.dark),ft);
    return {box:{x:.05,y:.16,w:.9,h:.52},look:{...NDK,c1:"#ffffff",c2:"#ffffff",l2:ndHex(p.acc),sd:3,shadow:"#000000",spacing:0,r1:.8}};}},
  {n:"사진 + 큰 글씨 + 정보 바",nw:5,ph:true,f:(x,W,H,ph,bl,p,nm,ft)=>{ndPhotoOr(x,ph,p,0,0,W,H,1.04,.4);const g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,"rgba(0,0,0,.55)");g.addColorStop(.5,"rgba(0,0,0,.2)");g.addColorStop(.8,"rgba(0,0,0,.6)");x.fillStyle=g;x.fillRect(0,0,W,H);
    ndBar(x,ndInfo(p),H*.885,H*.115,W,ndHex(p.main),"#ffffff",ft);
    return {box:{x:.04,y:.06,w:.92,h:.74},look:{...NDK,c1:"#ffffff",c2:"#ffffff",l2:ndHex(p.acc),sw:4,stroke:"#000000",sd:4,sdir:80,shadow:"#000000",spacing:0,r1:.75}};}},
  {n:"질문 제목형",nw:5,ph:false,f:(x,W,H,ph,bl,p,nm,ft)=>{x.fillStyle="#f7f2ea";x.fillRect(0,0,W,H);const q=ndQ(p.cid);
    x.save();x.strokeStyle=ndHex(p.dark);x.lineWidth=W*.003;x.beginPath();x.moveTo(W*.12,H*.08);x.lineTo(W*.27,H*.08);x.moveTo(W*.73,H*.08);x.lineTo(W*.88,H*.08);x.stroke();x.restore();ndName(x,nm,W/2,H*.08,W*.42,H*.036,ndHex(p.dark),ft);
    ndName(x,q[0],W/2,H*.62,W*.86,H*.075,"#2a2a2a",ft);ndName(x,q[1],W/2,H*.75,W*.86,H*.09,"#c8331f",ft);
    x.fillStyle=ndHex(p.main);x.fillRect(W*.44,H*.86,W*.12,H*.008);
    return {box:{x:.06,y:.14,w:.88,h:.4},look:{...NDK,c1:ndHex(p.dark),c2:ndHex(p.dark),l2:ndHex(ndLum(p.main)>170?p.dark:p.main),spacing:0,r1:.8}};}},
  {n:"사진 + 노란 외곽 글씨",nw:5,ph:true,f:(x,W,H,ph,bl,p,nm,ft)=>{ndPhotoOr(x,ph,p,0,H*.3,W,H*.7,1.05,.5);const g=x.createLinearGradient(0,0,0,H*.55);g.addColorStop(0,ndHex(ndMix(p.dark,[0,0,0],.4)));g.addColorStop(.75,ndA(ndMix(p.dark,[0,0,0],.4),.9));g.addColorStop(1,ndA(ndMix(p.dark,[0,0,0],.4),0));x.fillStyle=g;x.fillRect(0,0,W,H*.6);
    const q=ndQ(p.cid);ndName(x,q.join(" "),W/2,H*.08,W*.9,H*.055,"#ffffff",ft);ndPill(x,nm,W*.78,H*.93,H*.065,"rgba(255,255,255,.95)",ndHex(p.dark),ft,W*.42);
    return {box:{x:.05,y:.13,w:.9,h:.36},look:{...NDK,c1:"#ffe14d",c2:"#ffe14d",l2:"#ffffff",sw:8,stroke:"#14213d",sd:6,sdir:70,shadow:"#000000",spacing:0,r1:.85}};}},
  {n:"반짝 스티커 글씨",nw:5,ph:false,f:(x,W,H,ph,bl,p,nm,ft)=>{const g=x.createRadialGradient(W/2,H/2,W*.05,W/2,H/2,W*.75);g.addColorStop(0,ndHex(ndMix(p.main,[255,255,255],.35)));g.addColorStop(1,ndHex(p.dark));x.fillStyle=g;x.fillRect(0,0,W,H);ndRays(x,W,H,W/2,H/2,"#ffffff",.08);
    [[.13,.18,.05],[.86,.14,.035],[.9,.72,.05],[.1,.78,.03],[.78,.88,.025]].forEach(([a,b,r])=>ndSparkle(x,W*a,H*b,W*r,"rgba(255,255,255,.9)"));
    ndPill(x,nm,W/2,H*.9,H*.07,"#ffffff",ndHex(p.dark),ft,W*.62);
    return {box:{x:.06,y:.14,w:.88,h:.62},look:{...NDK,c1:"#ffffff",c2:"#ffffff",l2:ndHex(p.acc),sw:10,stroke:ndHex(ndMix(p.dark,[0,0,0],.3)),sd:10,sdir:75,shadow:ndHex(ndMix(p.dark,[0,0,0],.6)),spacing:0,r1:.8}};}});
