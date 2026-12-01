/* v5 layouts (nw:4, shown first): the loud Naver-blog look — outlined/3D lettering, dark photo fades, stickers, ribbons, tape frames */
function ndA(c,a){return `rgba(${c.map(v=>Math.round(v)).join(",")},${a})`;}
function ndBurstBadge(x,cx,cy,r,bg,fg,text,ft){x.save();x.translate(cx,cy);x.rotate(-.18);x.shadowColor="rgba(0,0,0,.28)";x.shadowBlur=r*.25;x.shadowOffsetY=r*.08;x.fillStyle=bg;x.beginPath();const n=18;for(let i=0;i<n*2;i++){const rr=i%2?r*.84:r,an=i*Math.PI/n;x.lineTo(Math.cos(an)*rr,Math.sin(an)*rr);}x.closePath();x.fill();x.shadowColor="transparent";
  x.strokeStyle="rgba(255,255,255,.85)";x.lineWidth=r*.05;x.setLineDash([r*.08,r*.06]);x.beginPath();x.arc(0,0,r*.68,0,7);x.stroke();x.setLineDash([]);
  const L=String(text).split("\n");x.fillStyle=fg;x.textAlign="center";x.textBaseline="middle";const z=r*(L.length>1?.36:.44);x.font=`900 ${z}px "${ft}"`;L.forEach((l,i)=>{const w=x.measureText(l).width,s=w>r*1.3?r*1.3/w:1;x.save();x.scale(s,1);x.fillText(l,0,(i-(L.length-1)/2)*z*1.1);x.restore();});x.restore();}
function ndChips(x,items,cx,cy,h,bg,fg,ft,maxw){if(!items||!items.length)return;x.save();x.font=`900 ${h*.48}px "${ft}"`;const gap=h*.3,ws=items.map(t=>x.measureText(t).width+h*.9);let tot=ws.reduce((a,b)=>a+b,0)+gap*(items.length-1);const k=tot>maxw?maxw/tot:1;x.translate(cx,cy);x.scale(k,k);let lx=-tot/2;
  items.forEach((t,i)=>{x.fillStyle=bg;ndRound(x,lx,-h/2,ws[i],h,h/2);x.fill();x.fillStyle=fg;x.textAlign="center";x.textBaseline="middle";x.fillText(t,lx+ws[i]/2,h*.03);lx+=ws[i]+gap;});x.restore();}
function ndRibbon(x,W,H,text,bg,fg,ft){x.save();x.translate(W*.86,H*.14);x.rotate(Math.PI/4);x.shadowColor="rgba(0,0,0,.3)";x.shadowBlur=W*.015;x.fillStyle=bg;x.fillRect(-W*.4,-H*.045,W*.8,H*.09);x.shadowColor="transparent";x.fillStyle=fg;x.font=`900 ${H*.042}px "${ft}"`;x.textAlign="center";x.textBaseline="middle";const w=x.measureText(text).width,s=w>W*.25?W*.25/w:1;x.scale(s,1);x.fillText(text,0,H*.003);x.restore();}
function ndDots(x,W,H,col,a,step){x.save();x.globalAlpha=a;x.fillStyle=col;for(let yy=step/2;yy<H;yy+=step)for(let xx=step/2;xx<W;xx+=step){x.beginPath();x.arc(xx,yy,step*.09,0,7);x.fill();}x.restore();}
NDL.push(
  {n:"사진 + 굵은 테두리 글씨",nw:4,ph:true,f:(x,W,H,ph,bl,p,nm,ft)=>{ndPhotoOr(x,ph,p,0,0,W,H,1.04,.42);
    const g=x.createLinearGradient(0,H*.25,0,H);g.addColorStop(0,"rgba(0,0,0,0)");g.addColorStop(.45,ndA(ndMix(p.dark,[0,0,0],.4),.72));g.addColorStop(1,ndA(ndMix(p.dark,[0,0,0],.55),.95));x.fillStyle=g;x.fillRect(0,0,W,H);
    if(p.sub)ndPill(x,p.sub,W/2,H*.4,H*.068,ndHex(p.acc),"#1d1d1f",ft,W*.86);ndName(x,nm,W/2,H*.93,W*.6,H*.04,"rgba(255,255,255,.85)",ft);
    return {box:{x:.05,y:.47,w:.9,h:.4},look:{...NDK,c1:"#ffffff",c2:"#ffffff",l2:ndHex(p.acc),sw:7,stroke:ndHex(ndMix(p.dark,[0,0,0],.35)),sd:5,sdir:70,shadow:"#000000",r1:.82}};}},
  {n:"사진 + 가운데 색 상자",nw:4,ph:true,f:(x,W,H,ph,bl,p,nm,ft)=>{ndPhotoOr(x,ph,p,0,0,W,H,1.06,.5);x.fillStyle="rgba(0,0,0,.18)";x.fillRect(0,0,W,H);
    x.save();x.shadowColor="rgba(0,0,0,.35)";x.shadowBlur=W*.04;x.shadowOffsetY=W*.012;x.fillStyle=ndA(p.main,.93);ndRound(x,W*.07,H*.27,W*.86,H*.46,W*.04);x.fill();x.restore();
    x.strokeStyle="rgba(255,255,255,.9)";x.lineWidth=W*.007;ndRound(x,W*.095,H*.29,W*.81,H*.42,W*.03);x.stroke();
    if(p.sub)ndPill(x,p.sub,W/2,H*.27,H*.07,"#ffffff",ndHex(p.dark),ft,W*.8);
    x.fillStyle=ndHex(p.dark);x.fillRect(0,H*.88,W,H*.12);ndName(x,nm,W/2,H*.94,W*.66,H*.046,"#ffffff",ft);
    return {box:{x:.12,y:.33,w:.76,h:.36},look:{...NDK,c1:"#ffffff",c2:"#ffffff",l2:ndHex(p.acc),sd:3,shadow:ndHex(ndMix(p.dark,[0,0,0],.5)),r1:.8}};}},
  {n:"입체 스티커 글씨",nw:4,ph:false,f:(x,W,H,ph,bl,p,nm,ft)=>{const g=x.createRadialGradient(W/2,H*.5,W*.05,W/2,H*.5,W*.8);g.addColorStop(0,"#ffffff");g.addColorStop(1,ndHex(ndMix(p.light,p.main,.25)));x.fillStyle=g;x.fillRect(0,0,W,H);
    ndRays(x,W,H,W/2,H*.52,ndHex(p.main),.07);
    if(p.sub)ndPill(x,p.sub,W/2,H*.13,H*.075,ndHex(p.dark),"#ffffff",ft,W*.74);ndBurstBadge(x,W*.84,H*.8,W*.12,"#e8402f","#ffffff","꼭\n확인!",ft);ndName(x,nm,W*.42,H*.9,W*.6,H*.045,ndHex(p.dark),ft);
    return {box:{x:.06,y:.22,w:.88,h:.5},look:{...NDK,c1:ndHex(p.dark),c2:ndHex(p.dark),l2:ndHex(ndLum(p.main)>170?ndMix(p.main,[0,0,0],.3):p.main),sw:11,stroke:"#ffffff",sd:9,sdir:60,shadow:ndHex(ndMix(p.dark,[0,0,0],.35)),r1:.8}};}},
  {n:"질문 말풍선 + 형광펜",nw:4,ph:false,ok:p=>!!p.sub,f:(x,W,H,ph,bl,p,nm,ft)=>{const g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,ndHex(ndMix(p.main,[0,0,0],.05)));g.addColorStop(1,ndHex(p.dark));x.fillStyle=g;x.fillRect(0,0,W,H);ndDots(x,W,H,"#ffffff",.08,W*.05);
    const bw=W*.8,bh=H*.15,bx=W*.1,by=H*.07;x.save();x.shadowColor="rgba(0,0,0,.25)";x.shadowBlur=W*.02;x.fillStyle="#ffffff";ndRound(x,bx,by,bw,bh,bh*.5);x.fill();x.beginPath();x.moveTo(W*.42,by+bh-2);x.lineTo(W*.5,by+bh+H*.05);x.lineTo(W*.54,by+bh-2);x.closePath();x.fill();x.restore();
    ndName(x,p.sub,W/2,by+bh/2,bw*.86,bh*.36,ndHex(p.dark),ft);
    ndName(x,nm,W/2,H*.92,W*.6,H*.045,"rgba(255,255,255,.88)",ft);
    return {box:{x:.06,y:.33,w:.88,h:.5},look:{...NDK,c1:"#ffffff",c2:"#ffffff",l2:"#1d1d1f",hl:ndHex(p.acc),sd:2,shadow:ndHex(ndMix(p.dark,[0,0,0],.5)),r1:.85}};}},
  {n:"사진 액자 + 테이프",nw:4,ph:true,f:(x,W,H,ph,bl,p,nm,ft)=>{x.fillStyle="#f6f1e7";x.fillRect(0,0,W,H);ndDots(x,W,H,ndHex(p.main),.06,W*.04);
    x.save();x.translate(W/2,H*.3);x.rotate(-.035);x.shadowColor="rgba(0,0,0,.25)";x.shadowBlur=W*.03;x.shadowOffsetY=W*.012;x.fillStyle="#ffffff";x.fillRect(-W*.4,-H*.22,W*.8,H*.44);x.shadowColor="transparent";ndPhotoOr(x,ph,p,-W*.37,-H*.195,W*.74,H*.39,1.04,.5);
    x.fillStyle="rgba(255,226,120,.82)";for(const [tx,ty,ta] of [[-W*.38,-H*.205,-.62],[W*.38,-H*.205,.62]]){x.save();x.translate(tx,ty);x.rotate(ta);x.fillRect(-W*.08,-H*.022,W*.16,H*.044);x.restore();}x.restore();
    if(p.sub)ndName(x,p.sub,W/2,H*.585,W*.84,H*.04,ndHex(p.main),ft);x.fillStyle=ndHex(p.main);x.fillRect(0,H*.94,W,H*.06);ndName(x,nm,W/2,H*.9,W*.6,H*.04,ndHex(p.dark),ft);
    return {box:{x:.06,y:.62,w:.88,h:.26},look:{...NDK,c1:"#1d1d1f",c2:"#1d1d1f",l2:ndHex(ndLum(p.main)>170?p.dark:p.main),hl:ndA(p.acc,.85),r1:.8}};}},
  {n:"사진 + 리본 배지",nw:4,ph:true,f:(x,W,H,ph,bl,p,nm,ft)=>{ndPhotoOr(x,ph,p,0,0,W,H*.6,1.05,.45);x.fillStyle="#ffffff";x.fillRect(0,H*.6,W,H*.4);x.fillStyle=ndHex(p.main);x.fillRect(0,H*.6,W,H*.012);x.fillRect(0,H*.975,W,H*.025);
    ndRibbon(x,W,H,(p.items&&p.items[0])||p.sub.split(/[,·]/)[0]||nm,ndHex(p.acc),"#1d1d1f",ft);ndPill(x,nm,W/2,H*.6,H*.07,ndHex(p.dark),"#ffffff",ft,W*.7);
    return {box:{x:.05,y:.66,w:.9,h:.28},look:{...NDK,c1:"#1d1d1f",c2:"#1d1d1f",l2:ndHex(ndLum(p.main)>170?p.dark:p.main),r1:.82}};}},
  {n:"유리 카드 그라데이션",nw:4,ph:false,f:(x,W,H,ph,bl,p,nm,ft)=>{const g=x.createLinearGradient(0,0,W,H);g.addColorStop(0,ndHex(ndMix(p.main,[255,255,255],.1)));g.addColorStop(1,ndHex(ndMix(p.dark,[0,0,0],.45)));x.fillStyle=g;x.fillRect(0,0,W,H);
    x.save();x.filter=`blur(${Math.round(W*.04)}px)`;x.fillStyle=ndA(p.acc,.55);x.beginPath();x.arc(W*.85,H*.18,W*.25,0,7);x.fill();x.fillStyle=ndA(ndMix(p.main,[255,255,255],.4),.5);x.beginPath();x.arc(W*.12,H*.86,W*.3,0,7);x.fill();x.restore();
    x.save();x.fillStyle="rgba(255,255,255,.12)";ndRound(x,W*.07,H*.22,W*.86,H*.5,W*.05);x.fill();x.strokeStyle="rgba(255,255,255,.45)";x.lineWidth=W*.004;x.stroke();x.restore();
    x.save();x.strokeStyle="rgba(255,255,255,.6)";x.lineWidth=W*.003;x.beginPath();x.moveTo(W*.2,H*.12);x.lineTo(W*.32,H*.12);x.moveTo(W*.68,H*.12);x.lineTo(W*.8,H*.12);x.stroke();x.restore();ndName(x,nm,W/2,H*.12,W*.34,H*.042,"#ffffff",ft);
    if(p.items&&p.items.length)ndChips(x,p.items.slice(0,3),W/2,H*.84,H*.065,"rgba(255,255,255,.92)",ndHex(p.dark),ft,W*.88);else if(p.sub)ndPill(x,p.sub,W/2,H*.84,H*.068,"rgba(255,255,255,.92)",ndHex(p.dark),ft,W*.86);
    return {box:{x:.11,y:.27,w:.78,h:.4},look:{...NDK,c1:"#ffffff",c2:"#ffffff",l2:ndHex(p.acc),sd:4,sdir:80,shadow:"rgba(0,0,0,.45)",r1:.8}};}},
  {n:"반반 사진 + 숫자 포인트",nw:4,ph:true,ok:p=>p.items&&p.items.length>=2,f:(x,W,H,ph,bl,p,nm,ft)=>{x.fillStyle=ndHex(ndMix(p.light,[255,255,255],.3));x.fillRect(0,0,W,H);ndPhotoOr(x,ph,p,W*.5,0,W*.5,H*.55,1.05,.5);
    x.fillStyle=ndHex(p.main);x.fillRect(0,0,W*.5,H*.55);ndLeft(x,"POINT",W*.06,H*.08,W*.4,H*.035,ndA(ndMix(p.main,[255,255,255],.75),1),ft);
    p.items.slice(0,3).forEach((t,i)=>{const cy=H*(.17+i*.12);x.fillStyle="#ffffff";x.beginPath();x.arc(W*.1,cy,H*.035,0,7);x.fill();x.fillStyle=ndHex(p.main);x.font=`900 ${H*.04}px "${ft}"`;x.textAlign="center";x.textBaseline="middle";x.fillText(String(i+1),W*.1,cy+H*.002);ndLeft(x,t,W*.16,cy,W*.32,H*.036,"#ffffff",ft);});
    x.fillStyle=ndHex(p.dark);x.fillRect(0,H*.93,W,H*.07);ndName(x,nm,W/2,H*.965,W*.6,H*.036,"#ffffff",ft);
    return {box:{x:.06,y:.6,w:.88,h:.3},look:{...NDK,c1:"#1d1d1f",c2:"#1d1d1f",l2:ndHex(ndLum(p.main)>170?p.dark:p.main),r1:.82}};}});
