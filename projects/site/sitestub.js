<script>(function(){
/* 금솔 순위판 웹사이트: Claude db 대신 Supabase(docs 표)를 쓰는 연결부. 팀 비밀번호(sha256)를 x-team-key 머리말로 보냄. */
var CFG=window.__SITE||{};var URL0=CFG.url,KEY=CFG.publishableKey,BUCKET="files";
var TK="gs-team-key",team=null;try{team=localStorage.getItem(TK)}catch(e){}
function H(x){var h={apikey:KEY,"x-team-key":team||"","Content-Type":"application/json"};if(x)for(var k in x)h[k]=x[k];return h}
function rest(p,o){o=o||{};return fetch(URL0+"/rest/v1/"+p,{method:o.method||"GET",headers:H(o.headers),body:o.body}).then(function(r){if(!r.ok)return r.text().then(function(t){throw {code:r.status===401||r.status===403?"not_granted":"failed",message:t}});return r.status===204?null:r.text().then(function(t){return t?JSON.parse(t):null})})}
async function sha(s){var b=await crypto.subtle.digest("SHA-256",new TextEncoder().encode(s));return Array.from(new Uint8Array(b)).map(function(x){return x.toString(16).padStart(2,"0")}).join("")}
async function teamOk(){try{return (await rest("rpc/team_ok",{method:"POST",body:"{}"}))===true}catch(e){return false}}
function gate(){return new Promise(function(done){var d=document.createElement("div");d.className="gate";
  d.innerHTML='<form class="gate-box"><div class="gate-logo">금솔</div><h1>금솔 블로그 순위판</h1><p>팀 비밀번호를 넣어 주세요. 한 번 넣으면 이 기기에서는 다시 묻지 않아요.</p><input type="password" id="gate-pw" placeholder="팀 비밀번호" autocomplete="current-password" aria-label="팀 비밀번호"><button class="btn primary" type="submit">들어가기</button><p class="gate-err" id="gate-err" hidden>비밀번호가 맞지 않아요. 다시 넣어 주세요.</p></form>';
  document.body.appendChild(d);var i=d.querySelector("#gate-pw");setTimeout(function(){i.focus()},50);
  d.querySelector("form").addEventListener("submit",async function(e){e.preventDefault();var b=d.querySelector("button");b.disabled=true;team=await sha(i.value.trim());
    if(await teamOk()){try{localStorage.setItem(TK,team)}catch(_){}d.remove();done()}else{d.querySelector("#gate-err").hidden=false;b.disabled=false;i.select()}});})}
/* in-memory mirror + polling */
var ST={},L=[],last="",ready;
function cl(v){return v==null?v:JSON.parse(JSON.stringify(v))}
function put(r){(ST[r.coll]=ST[r.coll]||{})[r.id]=r.data;if(r.updated_at>last)last=r.updated_at}
async function pullAll(){var all=[],off=0;for(;;){var rows=await rest("docs?select=coll,id,data,updated_at&order=coll,id&limit=1000&offset="+off);all=all.concat(rows);if(rows.length<1000)break;off+=1000}
  ST={};last="";all.forEach(put);fire()}
async function pullNew(){if(!last)return pullAll();var rows=await rest("docs?select=coll,id,data,updated_at&updated_at=gt."+encodeURIComponent(last)+"&order=updated_at&limit=1000");if(rows.length){rows.forEach(put);fire()}}
var ft=null;function fire(){clearTimeout(ft);ft=setTimeout(function(){L.slice().forEach(function(f){try{f()}catch(e){console.warn(e)}})},10)}
function startPoll(){var n=0;setInterval(function(){if(document.hidden)return;n++;(n%8===0?pullAll():pullNew()).catch(function(){})},15000);
  document.addEventListener("visibilitychange",function(){if(!document.hidden)pullNew().catch(function(){})})}
async function write(c,id,data){var row={coll:c,id:id,data:data};var r=await rest("docs?on_conflict=coll,id",{method:"POST",headers:{Prefer:"resolution=merge-duplicates,return=representation"},body:JSON.stringify(row)});if(r&&r[0])put(r[0]);else (ST[c]=ST[c]||{})[id]=data;fire()}
function snap(c,id){var v=(ST[c]||{})[id];return {exists:!!v,id:id,data:function(){return v?cl(v):undefined}}}
function dobj(c,id){return {id:id,path:c+"/"+id,
  onSnapshot:function(f,err){var g=function(){f(snap(c,id))};L.push(g);ready.then(g,err);return function(){var i=L.indexOf(g);if(i>=0)L.splice(i,1)}},
  get:function(){return ready.then(function(){return snap(c,id)})},
  set:function(v){return write(c,id,cl(v))},
  update:function(v){var cur=(ST[c]||{})[id];if(!cur)return Promise.reject({code:"not_found",message:"없는 문서"});return write(c,id,Object.assign(cl(cur),cl(v)))},
  delete:function(){return rest("docs?coll=eq."+encodeURIComponent(c)+"&id=eq."+encodeURIComponent(id),{method:"DELETE"}).then(function(){if(ST[c])delete ST[c][id];fire()})}}}
function newId(){return Date.now().toString(36)+Math.random().toString(36).slice(2,10)}
function coll(n){var q={onSnapshot:function(f,err){var g=function(){var m=ST[n]||{};f({docs:Object.keys(m).map(function(id){return {id:id,exists:true,data:function(){return cl(m[id])}}})})};L.push(g);ready.then(g,err);return function(){var i=L.indexOf(g);if(i>=0)L.splice(i,1)}},
  get:function(){return ready.then(function(){var m=ST[n]||{};return {docs:Object.keys(m).map(function(id){return {id:id,exists:true,data:function(){return cl(m[id])}}})}})},
  doc:function(id){return dobj(n,id||newId())},where:function(){return q},orderBy:function(){return q},limit:function(){return q},
  add:function(v){var id=newId();return write(n,id,cl(v)).then(function(){return {id:id}})}};return q}
var db={collection:coll,doc:function(p){var a=p.split("/");return dobj(a[0],a[1])}};
var user={isOwner:function(){return true},canEdit:function(){return Promise.resolve(true)},can:function(){return Promise.resolve(true)},id:function(){return "team"},me:function(){return Promise.resolve({id:"team",name:""})},profiles:function(){return Promise.resolve({})}};
/* storage: captures + uploaded images */
var PUB=URL0+"/storage/v1/object/public/"+BUCKET+"/";
function up(path,blob,type){return fetch(URL0+"/storage/v1/object/"+BUCKET+"/"+path,{method:"POST",headers:{apikey:KEY,"x-team-key":team||"","Content-Type":type||blob.type||"application/octet-stream"},body:blob}).then(function(r){if(!r.ok)return r.text().then(function(t){throw {code:"failed",message:t}})})}
var files={read:function(p){var nm=p.split("/").pop().replace(/\.[a-z]+$/i,".jpg"),dm=p.match(/(\d{4}-\d{2}-\d{2})\//);var get=function(u){return fetch(PUB+u).then(function(r){if(!r.ok)throw {code:"not_found"};return r.arrayBuffer()})};return (dm?get("shots/"+dm[1]+"/"+encodeURIComponent(nm)).catch(function(){return get("shots/"+encodeURIComponent(nm))}):get("shots/"+encodeURIComponent(nm))).then(function(b){return {bytes:new Uint8Array(b)}})},
  download:function(p){return files.read(p).then(function(r){save(p.split("/").pop(),new Blob([r.bytes],{type:"image/jpeg"}))})}};
var assets={upload:async function(f,o){var id=newId()+newId().slice(0,6);var type=(o&&o.type)||f.type||"image/jpeg";await up("blob/"+id,f,type);return {id:id,url:PUB+"blob/"+id,sizeBytes:f.size,contentType:type}},
  delete:function(id){return fetch(URL0+"/storage/v1/object/"+BUCKET+"/blob/"+id,{method:"DELETE",headers:{apikey:KEY,"x-team-key":team||""}}).then(function(){})},
  list:function(){return Promise.resolve({assets:[],usage:{}})}};
function save(name,blob){var a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download=name;document.body.appendChild(a);a.click();setTimeout(function(){URL.revokeObjectURL(a.href);a.remove()},2000)}
var downloads={save:function(o){var d=o.data;var b=d instanceof Blob?d:new Blob([d],{type:o.type||(typeof d==="string"?"text/plain;charset=utf-8":"application/octet-stream")});save(o.filename||"download",b);return Promise.resolve({saved:true})}};
window.__BLOBP=PUB+"blob/";
ready=(async function(){/* 팀 비밀번호를 끈 뒤에는(team_ok가 늘 true) 바로 열려요 */if(!(await teamOk())){try{localStorage.removeItem(TK)}catch(_){}await new Promise(function(r){if(document.body)r();else document.addEventListener("DOMContentLoaded",r)});await gate()}await pullAll();startPoll()})();
window.__view={use:function(n){return Promise.resolve(n==="db"?db:n==="user"?user:n==="files"?files:n==="assets"?assets:n==="downloads"?downloads:null)}};
window.__siteLogout=function(){try{localStorage.removeItem(TK)}catch(_){}location.reload()};
})();</script>
<style>[data-autochk]{display:none!important}
.gate{position:fixed;inset:0;z-index:100;display:flex;align-items:center;justify-content:center;padding:16px;background:radial-gradient(circle at 30% 20%,#e9f3ec,#f3f5f2 60%)}
.gate-box{width:100%;max-width:380px;background:#fff;border:1px solid #e0e5dd;border-radius:20px;padding:30px 26px;box-shadow:0 20px 50px rgba(20,60,40,.12);display:flex;flex-direction:column;gap:12px;text-align:center}
.gate-logo{width:56px;height:56px;margin:0 auto 4px;border-radius:16px;background:#17784a;color:#fff;font-weight:800;font-size:17px;display:flex;align-items:center;justify-content:center}
.gate-box h1{font-size:21px;margin:0}.gate-box p{margin:0;color:#6b7468;font-size:14px;line-height:1.5}
.gate-box input{height:46px;border:1px solid #cdd5c9;border-radius:12px;padding:0 14px;font:inherit;font-size:16px}
.gate-box .btn{height:46px;justify-content:center;font-size:15px}.gate-err{color:#c0392b!important}
@media (prefers-color-scheme:dark){.gate{background:#0f1712}.gate-box{background:#17211b;border-color:#2a3a30}.gate-box input{background:#0f1712;color:#e8efe9;border-color:#2a3a30}}</style>
