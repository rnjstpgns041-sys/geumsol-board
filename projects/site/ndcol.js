/* auto colours follow the clinic's own uploaded template: its keyword colour is the brand colour, its other strong colour the accent */
function ndTplPal(t,base){const o=t&&t.made==="new"&&t.from&&S.thumbs.get(t.from)||t||{};const sat=c=>{const [,s2,l]=ndHsl(c);return l>.92||l<.06?0:s2*(1-Math.abs(l-.5)*1.2);};
  const W=48,H=Math.max(1,Math.round(48*base.height/base.width)),c=document.createElement("canvas");c.width=W;c.height=H;const x=c.getContext("2d",{willReadFrequently:true});x.drawImage(base,0,0,W,H);const d=x.getImageData(0,0,W,H).data;
  const bins=new Map();for(let q=0;q<d.length;q+=4){const k=(d[q]>>4)<<8|(d[q+1]>>4)<<4|(d[q+2]>>4);let e=bins.get(k);if(!e){e={n:0,s:[0,0,0]};bins.set(k,e);}e.n++;e.s[0]+=d[q];e.s[1]+=d[q+1];e.s[2]+=d[q+2];}
  const cols=[...bins.values()].map(e=>({c:e.s.map(v=>v/e.n),n:e.n})).filter(e=>sat(e.c)>.18).sort((a,b)=>b.n*sat(b.c)-a.n*sat(a.c));
  const hd=(a,b)=>{const d2=Math.abs(ndHsl(a)[0]-ndHsl(b)[0]);return Math.min(d2,1-d2);};
  const tc=[hex2(o.c1),hex2(o.c2),o.sw>0?hex2(o.stroke):null].filter(Boolean);
  let main=tc.find(v=>sat(v)>.25)||(cols[0]&&cols[0].c);
  const darkT=tc.find(v=>ndLum(v)<90);
  if(!main){main=darkT||[40,90,160];}
  const P=ndPal(main,false);if(darkT&&hd(darkT,main)<.08)P.dark=darkT;
  const tot=W*H,acc=[...tc,...cols.filter(e=>e.n>=tot*.04).map(e=>e.c)].find(v=>sat(v)>.3&&hd(v,main)>.1&&ndLum(v)>110);if(acc)P.acc=ndLum(acc)<150?ndMix(acc,[255,255,255],.25):acc;
  return P;}
