# 금솔 키워드 순위판

Claude 아티팩트 [금솔 키워드 순위판](https://claude.ai/artifact/SfU5eVrxmYXkEx1VaNrUxY)의 화면 코드 전체예요 (2026-12-01 기준).

- 데이터(순위, 계약 금액, 메모, 사진)는 코드에 들어 있지 않고 Claude 공유 DB에 있어요.
- 세션 주소는 `<순위판 세션>`으로 가렸어요.

~~~~html
<!doctype html><html><head><meta charset=utf8><meta name=viewport content="width=device-width,initial-scale=1,viewport-fit=cover"><style>:root{color-scheme:light;box-sizing:border-box;padding-top:env(safe-area-inset-top,0px);padding-bottom:env(safe-area-inset-bottom,0px)}html{scroll-padding-top:env(safe-area-inset-top,0px)}body{margin:0;padding:0;font:14px -apple-system,BlinkMacSystemFont,sans-serif;background:#fff;color:#000}img{max-width:100%}[hidden]:not([hidden=until-found i]){display:none!important}</style></head><body>
<title>금솔 키워드 순위판</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+KR:wght@400;500;600;700&family=Noto+Sans+KR:wght@900&family=Gothic+A1:wght@900&family=Black+Han+Sans&family=Do+Hyeon&family=Nanum+Myeongjo:wght@800&family=IBM+Plex+Mono:wght@500;600&display=swap">
<style>
/* Layout: 왼쪽 고정 사이드바(워크스페이스 메뉴 + 오늘 확인 진행률) + 오른쪽 작업 영역(대시보드 / 업체 관리 / 순위 입력). 900px 아래에서는 사이드바가 상단 바로 바뀜. */
:root{
  --bg:#f3f5f2; --surface:#ffffff; --sunk:#eef1ec; --line:#e0e5dd; --line-strong:#cdd5c9;
  --fg:#17211b; --muted:#65736a; --faint:#98a49c;
  --accent:#1d6b48; --accent-2:#2f8f63; --accent-soft:#e2efe7; --gold:#b8862a; --gold-soft:#f6ecd6;
  --side:#10231a; --side-fg:#dbe7df; --side-muted:#8fa699; --side-hover:#1a3326; --side-active:#244633;
  --r1:#17784a; --r2:#1d6f9c; --r3:#f2c055; --r4:#d8594b; --r0:#c9d0c6;
  --good:#1a7a4b; --good-bg:#e0f2e7; --warn:#9a6700; --warn-bg:#fbf0d2; --bad:#b83a2e; --bad-bg:#fbe3df; --info:#2a6f8f; --info-bg:#e0eff6;
  --shadow:0 1px 2px rgba(20,40,28,.05),0 4px 14px rgba(20,40,28,.05);
  --sans:"IBM Plex Sans KR",system-ui,-apple-system,"Apple SD Gothic Neo","Malgun Gothic",sans-serif;
  --mono:"IBM Plex Mono",ui-monospace,SFMono-Regular,Menlo,monospace;
}
@media (prefers-color-scheme: dark){:root:not([data-theme="light"]){
  --bg:#0f1512; --surface:#171f1b; --sunk:#1d2722; --line:#26312b; --line-strong:#34423a;
  --fg:#e6ede8; --muted:#9aaba1; --faint:#6d7d73;
  --accent:#5fc493; --accent-2:#7fd3a9; --accent-soft:#1b3428; --gold:#e0b45a; --gold-soft:#3a3019;
  --side:#0a110d; --side-fg:#d5e2da; --side-muted:#7d9387; --side-hover:#15241c; --side-active:#1e3a2b;
  --r1:#1f8a55; --r2:#2a7fb0; --r3:#f2c055; --r4:#f07a6c; --r0:#3a463f;
  --good:#79d6a2; --good-bg:#1a3a29; --warn:#e8bf5c; --warn-bg:#3a3017; --bad:#f28b7f; --bad-bg:#42221e; --info:#82c6e6; --info-bg:#183240;
  --shadow:0 1px 2px rgba(0,0,0,.3); color-scheme:dark}}
:root[data-theme="dark"]{
  --bg:#0f1512; --surface:#171f1b; --sunk:#1d2722; --line:#26312b; --line-strong:#34423a;
  --fg:#e6ede8; --muted:#9aaba1; --faint:#6d7d73;
  --accent:#5fc493; --accent-2:#7fd3a9; --accent-soft:#1b3428; --gold:#e0b45a; --gold-soft:#3a3019;
  --side:#0a110d; --side-fg:#d5e2da; --side-muted:#7d9387; --side-hover:#15241c; --side-active:#1e3a2b;
  --r1:#1f8a55; --r2:#2a7fb0; --r3:#f2c055; --r4:#f07a6c; --r0:#3a463f;
  --good:#79d6a2; --good-bg:#1a3a29; --warn:#e8bf5c; --warn-bg:#3a3017; --bad:#f28b7f; --bad-bg:#42221e; --info:#82c6e6; --info-bg:#183240;
  --shadow:0 1px 2px rgba(0,0,0,.3); color-scheme:dark}
*{box-sizing:border-box}
[hidden]{display:none!important}
html,body{min-height:100%}
body{background:var(--bg);color:var(--fg);font-family:var(--sans);font-size:14px;line-height:1.5}
h1,h2,h3,p{margin:0}
h1,h2,h3{text-wrap:balance}
button,input,select,textarea{font:inherit;color:inherit}
button{cursor:pointer}
:focus-visible{outline:2px solid var(--accent);outline-offset:2px}
.num{font-family:var(--mono);font-variant-numeric:tabular-nums}
.eyebrow{font-size:11px;font-weight:600;letter-spacing:.14em;text-transform:uppercase;color:var(--accent)}

/* ---- shell ---- */
.app{display:grid;grid-template-columns:236px minmax(0,1fr);min-height:100vh}
.side{background:var(--side);color:var(--side-fg);padding:22px 14px;display:flex;flex-direction:column;gap:22px;position:sticky;top:0;height:100vh;overflow:auto}
.logo{display:flex;align-items:center;gap:10px;padding:0 6px}
.logo-mark{width:34px;height:34px;border-radius:9px;background:linear-gradient(145deg,var(--gold),#8a6418);display:grid;place-items:center;color:#10231a;font-weight:700;font-size:16px;flex:none}
.logo b{display:block;font-size:15px;letter-spacing:-.01em;color:#fff}
.logo span{display:block;font-size:10.5px;letter-spacing:.16em;color:var(--side-muted)}
.nav-group{display:flex;flex-direction:column;gap:2px}
.nav-label{font-size:10.5px;letter-spacing:.14em;color:var(--side-muted);padding:0 10px 6px;font-weight:600}
.nav{display:flex;flex-direction:column;gap:2px}
.nav button{display:flex;align-items:center;gap:10px;width:100%;border:0;background:transparent;color:var(--side-fg);padding:9px 10px;border-radius:8px;text-align:left;font-weight:500}
.nav button:hover{background:var(--side-hover)}
.nav button[aria-current="true"]{background:var(--side-active);color:#fff;font-weight:600}
.nav svg{width:17px;height:17px;flex:none;opacity:.85}
.nav .badge{margin-left:auto;font-family:var(--mono);font-size:11px;background:var(--gold);color:#10231a;border-radius:999px;padding:0 7px;font-weight:600}
.side-card{margin-top:auto;background:var(--side-hover);border-radius:12px;padding:14px;display:flex;flex-direction:column;gap:8px}
.side-card .k{font-size:12px;color:var(--side-muted)}
.side-card .v{font-family:var(--mono);font-size:26px;font-weight:600;color:#fff;line-height:1}
.side-card .v small{font-size:13px;color:var(--side-muted);margin-left:3px}
.side-card .bar{height:6px;border-radius:99px;background:rgba(255,255,255,.1);overflow:hidden}
.side-card .bar i{display:block;height:100%;background:var(--gold);border-radius:99px}
.side-card .s{font-size:12px;color:var(--side-muted)}

.main{min-width:0;display:flex;flex-direction:column}
.topbar{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:14px 28px;border-bottom:1px solid var(--line);background:var(--surface);position:sticky;top:0;z-index:5}
.crumb{font-size:13px;color:var(--muted)}
.crumb b{color:var(--fg)}
.topbar .right{display:flex;align-items:center;gap:10px}
.date-chip{font-family:var(--mono);font-size:12px;color:var(--muted);background:var(--sunk);padding:4px 10px;border-radius:999px}
.content{padding:26px 28px 56px;display:flex;flex-direction:column;gap:20px;max-width:1320px;width:100%}

@media (max-width:900px){
  .app{grid-template-columns:minmax(0,1fr)}
  .side{position:sticky;top:0;z-index:10;height:auto;flex-direction:row;align-items:center;padding:10px 16px;gap:12px;overflow-x:auto}
  .logo span,.logo b,.nav-label,.side-card{display:none}
  .nav{flex-direction:row}
  .nav button{white-space:nowrap;padding:7px 10px}
  .topbar{display:none}
  .content{padding:18px 16px 48px}
}

/* ---- buttons, chips ---- */
.btn{border:1px solid var(--line-strong);background:var(--surface);padding:8px 14px;border-radius:9px;font-weight:600;white-space:nowrap;display:inline-flex;align-items:center;gap:6px}
.btn:hover{background:var(--sunk)}
.btn.primary{background:var(--accent);border-color:var(--accent);color:var(--surface)}
.btn.primary:hover{filter:brightness(1.07);background:var(--accent)}
.btn.small{padding:5px 10px;font-size:12.5px;border-radius:8px}
.btn.ghost{border-color:transparent;background:transparent;color:var(--muted)}
.btn.ghost:hover{background:var(--sunk);color:var(--fg)}
.btn.danger{color:var(--bad)}
.link{color:var(--accent);font-weight:600;text-decoration:none;white-space:nowrap}
.link:hover{text-decoration:underline}
.pill{display:inline-flex;align-items:center;gap:5px;font-size:12px;font-weight:600;padding:2px 9px;border-radius:999px;white-space:nowrap}
.pill::before{content:"";width:6px;height:6px;border-radius:50%;background:currentColor}
.pill.plain::before{display:none}
.t-good{background:var(--good-bg);color:var(--good)} .t-warn{background:var(--warn-bg);color:var(--warn)} .t-bad{background:var(--bad-bg);color:var(--bad)} .t-info{background:var(--info-bg);color:var(--info)} .t-neutral{background:var(--sunk);color:var(--muted)} .t-accent{background:var(--accent-soft);color:var(--accent)}
select.pill-select{appearance:none;-webkit-appearance:none;border:0;border-radius:999px;padding:3px 24px 3px 10px;font-size:12px;font-weight:600;background-image:linear-gradient(45deg,transparent 50%,currentColor 50%),linear-gradient(135deg,currentColor 50%,transparent 50%);background-position:calc(100% - 12px) 55%,calc(100% - 8px) 55%;background-size:4px 4px;background-repeat:no-repeat}
select{padding:7px 10px;border:1px solid var(--line-strong);border-radius:9px;background:var(--surface)}
input[type="search"],input[type="text"],input[type="url"],input[type="number"],input[type="date"],textarea{border:1px solid var(--line-strong);border-radius:9px;background:var(--surface);padding:8px 11px}
input::placeholder,textarea::placeholder{color:var(--faint)}

/* ---- hero ---- */
.hero{display:flex;flex-wrap:wrap;align-items:flex-end;justify-content:space-between;gap:16px}
.hero h1{font-size:26px;font-weight:700;letter-spacing:-.02em;margin-top:4px}
.hero p{color:var(--muted);margin-top:4px}
.hero .actions{display:flex;gap:10px;flex-wrap:wrap;align-items:center}

.demo{display:flex;flex-wrap:wrap;align-items:center;gap:10px;justify-content:space-between;background:var(--gold-soft);border:1px dashed var(--gold);color:var(--fg);border-radius:12px;padding:12px 16px}
.demo b{color:var(--gold)}
.fit{display:flex;align-items:flex-start;justify-content:space-between;gap:10px;padding:10px 12px;border-radius:10px;background:var(--sunk)}.fit-b{min-width:0;display:flex;flex-direction:column;gap:4px}.fit-r{display:flex;flex-wrap:wrap;gap:5px;align-items:center}.tag{font-size:12px;padding:1px 7px;border-radius:6px;border:1px solid var(--line)}.tag.ok{color:var(--accent)}.tag.no{color:var(--warn)}.hint.err{color:var(--warn)}
.side-by.three{grid-template-columns:repeat(3,minmax(0,1fr))}@media (max-width:1100px){.side-by.three{grid-template-columns:minmax(0,1fr)}}
.bkpis{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:14px}
.bk{background:var(--surface);border:1px solid var(--line);border-radius:14px;padding:16px 18px;box-shadow:var(--shadow);display:flex;flex-direction:column;gap:4px;border-top:4px solid var(--line)}
.bk.k1{border-top-color:var(--accent)}.bk.k2{border-top-color:var(--r1)}.bk.k3{border-top-color:var(--r2)}.bk.k4{border-top-color:var(--gold)}
.bk .l{font-size:13px;color:var(--muted);font-weight:600}.bk .v{font-size:30px;font-weight:700;line-height:1.15;font-variant-numeric:tabular-nums}.bk .v small{font-size:14px;color:var(--muted);font-weight:500;margin-left:4px}.bk .s{font-size:12px;color:var(--faint)}
.bk .bar{height:6px;border-radius:99px;background:var(--sunk);margin-top:6px;overflow:hidden}.bk .bar i{display:block;height:100%;background:var(--accent);border-radius:99px}
@media (max-width:900px){.bkpis{grid-template-columns:repeat(2,minmax(0,1fr))}.bk .v{font-size:24px}}
.board .panel-h{flex-wrap:wrap;gap:8px}
.rlegend{display:flex;flex-wrap:wrap;gap:10px;font-size:12px;color:var(--muted)}.rlegend span{display:inline-flex;align-items:center;gap:5px}.rlegend .rt{min-width:14px;height:14px;padding:0;border-radius:4px}
.bgrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(340px,1fr));gap:14px;padding:4px 18px 18px}
@media (max-width:700px){.bgrid{grid-template-columns:minmax(0,1fr);padding:4px 12px 14px}}
.bcard{border:1px solid var(--line);border-radius:12px;background:var(--surface);overflow:hidden;display:flex;flex-direction:column}
.bcard header{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:10px 12px;background:var(--sunk);border-bottom:1px solid var(--line)}
.bcard .nm{font-weight:700;font-size:15px;background:none;border:0;padding:0;color:var(--fg);cursor:pointer;text-align:left;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.bcard .nm:hover{color:var(--accent);text-decoration:underline}
.bmeta{display:flex;align-items:center;gap:8px;font-size:12px;color:var(--muted);white-space:nowrap}
.btab{width:100%;min-width:0;border-collapse:collapse;font-size:13.5px;table-layout:auto}
.btab th{font-size:11.5px;color:var(--faint);font-weight:600;text-align:left;padding:6px 12px 4px}.btab th:nth-child(2),.btab th:nth-child(3){text-align:center;width:84px}
.btab td{padding:5px 12px;border-top:1px solid var(--line);vertical-align:middle}.btab td:nth-child(2),.btab td:nth-child(3){text-align:center}
.btab .kwn{max-width:0;width:100%;min-width:7.5em;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-weight:500}
.btab td:last-child{width:40px;text-align:right;padding-left:0;white-space:nowrap}.glink{font-size:12px;color:var(--accent);text-decoration:none;font-weight:600}
.rt{display:inline-flex;align-items:center;justify-content:center;gap:2px;min-width:68px;height:26px;padding:0 8px;border-radius:7px;font-weight:700;font-size:13.5px;font-variant-numeric:tabular-nums;position:relative;white-space:nowrap}
.rt small{font-size:11px;font-weight:600;opacity:.85}
.rt em{font-style:normal;font-size:10.5px;font-weight:700;margin-left:2px}.rt em.up{color:inherit;opacity:.9}.rt em.dn{opacity:.9}
.rt.g1{background:var(--r1);color:#fff}.rt.g2{background:var(--r2);color:#fff}.rt.g3{background:var(--r3);color:#3a2a00}.rt.g0{background:var(--bad-bg);color:var(--bad);font-weight:600;font-size:12px}.rt.gn{background:transparent;color:var(--faint);border:1px dashed var(--line-strong);font-weight:500}
.bnokw{grid-column:1/-1;display:flex;flex-wrap:wrap;gap:6px;align-items:center;padding:10px 12px;border:1px dashed var(--line-strong);border-radius:12px}.bnokw .lbl{margin-right:4px}.bnokw button{border:0;cursor:pointer}
@media (max-width:700px){.btab .kwn{min-width:5.5em;white-space:normal;word-break:keep-all;line-height:1.3}.btab td,.btab th{padding-left:8px;padding-right:8px}.rt{min-width:58px;padding:0 6px}.btab th:nth-child(2),.btab th:nth-child(3){width:66px}}
.promo{display:inline-block;margin-left:4px;padding:1px 6px;border-radius:999px;background:rgba(253,126,20,.16);color:#e8590c;font-size:11px;font-weight:700;white-space:nowrap;vertical-align:middle}
.prlist{list-style:none;margin:0;padding:0;display:grid;gap:6px}.prlist li{display:flex;gap:8px;align-items:center;flex-wrap:wrap;font-size:13px}.prlist .k{font-weight:700}
.prex{display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin-top:10px}.prex figure{margin:0;position:relative}.prex .pprice{display:block;width:56px;margin-top:4px;font-size:11px;padding:2px 4px;border:1px solid var(--line);border-radius:6px;background:var(--surface);color:inherit}.prex img{width:56px;height:56px;object-fit:cover;border-radius:8px;border:1px solid var(--line,#ddd);display:block}.prex button{position:absolute;top:-6px;right:-6px;width:18px;height:18px;border-radius:50%;border:0;background:#868e96;color:#fff;font-size:11px;line-height:18px;padding:0;cursor:pointer}
.igrid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,260px),1fr));gap:16px}.igrid2{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,320px),1fr));gap:16px}.igrid2>div,.igrid>div{min-width:0;overflow-x:auto}.itab td:last-child{overflow-wrap:anywhere}
.ih{font-size:13px;font-weight:700;margin:0 0 6px}.ih.g{color:var(--accent)}.ih.b{color:#e8590c}
.ilist{list-style:none;margin:0;padding:0;display:flex;flex-direction:column}.ilist li{display:flex;flex-wrap:wrap;gap:6px 8px;align-items:center;padding:7px 0;border-top:1px solid var(--line);font-size:13px}.ilist li:first-child{border-top:0}.ilist li.col{flex-direction:column;align-items:flex-start}
.itab{width:100%;border-collapse:collapse;font-size:13px}.itab th,.itab td{text-align:left;padding:7px 8px;border-bottom:1px solid var(--line);vertical-align:top}.itab th{font-size:11.5px;color:var(--muted);font-weight:600;background:var(--sunk)}.itab tr.ours td{background:rgba(64,192,87,.12)}.itab td a{color:inherit}.itab .bar{height:4px;border-radius:2px;background:var(--line);margin-top:4px;max-width:120px}.itab .bar i{display:block;height:100%;border-radius:2px;background:var(--accent)}
.chips2{display:flex;flex-wrap:wrap;gap:8px}.chips2 button{cursor:pointer;border:0}.lnk{border:0;background:none;padding:0;font-weight:600;cursor:pointer;color:inherit;text-align:left}.lnk:hover{color:var(--accent)}
.phist{display:flex;gap:10px;flex-wrap:wrap}.pday{display:flex;flex-direction:column;gap:4px;padding:6px;border:1px solid var(--line);border-radius:8px}.pit{display:flex;align-items:center;gap:6px;font-size:12px}.pit img{width:44px;height:44px;object-fit:cover;border-radius:6px;border:1px solid var(--line)}
.cam{border:0;background:none;cursor:pointer;font-size:13px;padding:0 0 0 3px;vertical-align:middle;opacity:.85}.cam:hover{opacity:1}
.viewer{position:fixed;inset:0;background:rgba(10,20,15,.6);z-index:50;display:flex;align-items:center;justify-content:center;padding:16px}
.vbox{background:var(--surface);border-radius:14px;max-width:760px;width:100%;max-height:calc(100vh - 32px);display:flex;flex-direction:column;overflow:hidden;box-shadow:var(--shadow)}
.vh{display:flex;justify-content:space-between;align-items:center;gap:10px;padding:12px 14px;border-bottom:1px solid var(--line);flex-wrap:wrap}.vh .lbl{margin-left:8px}
.vimg{overflow:auto;padding:12px;background:var(--sunk);display:flex;justify-content:center}.vimg img{max-width:100%;height:auto;border-radius:8px;box-shadow:var(--shadow)}
.bempty{padding:12px;font-size:13px;color:var(--muted)}
.autoline{font-size:13px;color:var(--muted);padding:2px 2px 0}.autoline.ok{color:var(--accent)}.autoline.busy{color:var(--fg)}.autoline.err{color:var(--warn)}
.btn[disabled]{opacity:.55;cursor:default}
.banner{border-radius:10px;padding:10px 14px;background:var(--warn-bg);color:var(--warn);font-size:13px}

.qform{display:grid;grid-template-columns:220px minmax(0,1fr) auto;gap:10px;align-items:start}
.qform textarea{min-height:40px;height:40px;resize:vertical;width:100%}
.qform select,.qform .btn{height:40px}
.qlist{display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin-top:12px}
.qpanel{border-color:var(--accent);box-shadow:0 0 0 3px var(--accent-soft)}
@media (max-width:700px){.qform{grid-template-columns:minmax(0,1fr)}.qform .btn{justify-content:center}}
/* ---- KPI ---- */
.renew{border:1.5px solid var(--warn);background:var(--warn-bg);border-radius:14px;padding:14px 16px;display:flex;flex-direction:column;gap:10px}
.renew.ok{border:1px dashed var(--line);background:transparent;flex-direction:row;flex-wrap:wrap;gap:8px;align-items:baseline;padding:10px 14px}.renew.ok span{color:var(--muted);font-size:13px}
.renew-h{display:flex;flex-wrap:wrap;gap:8px;align-items:baseline}.renew-h b{color:var(--warn);font-size:16px}.renew-h span{color:var(--muted);font-size:13px}
.renew-l{display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:10px}
.rcard{background:var(--surface);border-radius:10px;padding:10px 12px;display:flex;flex-direction:column;gap:4px;align-items:flex-start;border-left:4px solid var(--warn)}
.rcard.hot{border-left-color:var(--bad)}.rcard.late{border-left-color:var(--bad);opacity:.95}
.rcard .rd{font-weight:700;font-size:18px;color:var(--warn)}.rcard.hot .rd,.rcard.late .rd{color:var(--bad)}
.rcard .nm{font-weight:700;font-size:15px;background:none;border:0;padding:0;color:inherit;cursor:pointer;text-align:left}.rcard .btn{margin-top:4px}
.kpis{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:14px}
@media (max-width:1080px){.kpis{grid-template-columns:repeat(2,minmax(0,1fr))}}
.kpi{background:var(--surface);border:1px solid var(--line);border-radius:14px;padding:16px 18px;box-shadow:var(--shadow);display:flex;flex-direction:column;gap:6px;min-width:0}
.kpi .k{display:flex;align-items:center;gap:8px;font-size:12.5px;color:var(--muted);font-weight:500}
.kpi .ic{width:26px;height:26px;border-radius:8px;display:grid;place-items:center;flex:none}
.kpi .ic svg{width:15px;height:15px}
.kpi .v{font-family:var(--mono);font-size:30px;font-weight:600;letter-spacing:-.02em;line-height:1.1}
.kpi .v small{font-family:var(--sans);font-size:14px;color:var(--muted);font-weight:500;margin-left:3px}
.kpi .s{font-size:12px;color:var(--muted);display:flex;gap:6px;flex-wrap:wrap}
.kpi .s b{color:var(--fg);font-weight:600}
.kpi .bar{height:6px;border-radius:99px;background:var(--sunk);overflow:hidden;margin-top:2px}
.kpi .bar i{display:block;height:100%;background:var(--accent);border-radius:99px}

/* ---- panels ---- */
.grid2{display:grid;grid-template-columns:minmax(0,1.75fr) minmax(0,1fr);gap:16px;align-items:start}
@media (max-width:1080px){.grid2{grid-template-columns:minmax(0,1fr)}}
.stack{display:flex;flex-direction:column;gap:16px;min-width:0}
.panel{background:var(--surface);border:1px solid var(--line);border-radius:14px;box-shadow:var(--shadow);min-width:0}
.panel-h{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:16px 18px 0;flex-wrap:wrap}
.panel-h h2{font-size:15.5px;font-weight:700;display:flex;align-items:center;gap:8px}
.panel-h h2 .cnt{font-family:var(--mono);font-size:12px;color:var(--muted);background:var(--sunk);border-radius:999px;padding:1px 8px;font-weight:600}
.panel-h .sub{font-size:12px;color:var(--muted)}
.panel-b{padding:14px 18px 18px}

.dist{display:flex;height:14px;border-radius:99px;overflow:hidden;background:var(--sunk);gap:2px}
.dist i{display:block;height:100%}
.legend{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:8px;margin-top:12px}
@media (max-width:560px){.legend{grid-template-columns:repeat(3,minmax(0,1fr))}}
.legend div{display:flex;flex-direction:column;gap:1px;padding-left:10px;border-left:3px solid}
.legend .n{font-family:var(--mono);font-size:18px;font-weight:600}
.legend .l{font-size:11.5px;color:var(--muted)}
.chart-title{display:flex;justify-content:space-between;align-items:baseline;margin-top:20px;margin-bottom:8px;gap:8px;flex-wrap:wrap}
.chart-title b{font-size:13px}
.chart-title span{font-size:11.5px;color:var(--muted)}
.chart{overflow-x:auto}
.chart svg{width:100%;min-width:520px;height:170px;display:block}

.alist{list-style:none;margin:0;padding:0;display:flex;flex-direction:column}
.alist li{display:grid;grid-template-columns:26px minmax(0,1fr) auto;gap:10px;align-items:center;padding:10px 0;border-top:1px solid var(--line)}
.alist li:first-child{border-top:0}
.alist .idx{font-family:var(--mono);font-size:12px;color:var(--faint);font-weight:600}
.alist .t{font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.alist .d{font-size:12px;color:var(--muted);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.alist button.t{border:0;background:none;padding:0;text-align:left;width:100%}
.alist button.t:hover{color:var(--accent)}
.mv{font-family:var(--mono);font-weight:600;font-size:13px;white-space:nowrap}
.mv.up{color:var(--good)} .mv.down{color:var(--bad)}
.empty-mini{color:var(--muted);font-size:13px;padding:8px 0}

/* ---- client table (div grid so it reflows on phones) ---- */
.toolbar{display:flex;flex-wrap:wrap;gap:10px;align-items:center;justify-content:space-between;padding:14px 18px;border-bottom:1px solid var(--line)}
.chips{display:flex;gap:6px;flex-wrap:wrap}
.chips button{border:1px solid var(--line-strong);background:var(--surface);border-radius:999px;padding:4px 12px;font-size:12.5px;font-weight:600;color:var(--muted)}
.chips button span{font-family:var(--mono);margin-left:4px;color:var(--faint)}
.chips button[aria-pressed="true"]{background:var(--fg);border-color:var(--fg);color:var(--surface)}
.chips button[aria-pressed="true"] span{color:inherit;opacity:.7}
.toolbar .tools{display:flex;gap:8px;flex-wrap:wrap}
.toolbar input[type="search"]{width:180px}
.addc{display:flex;gap:6px}
.addc input{width:150px}
.ct-head,.crow{display:grid;grid-template-columns:minmax(180px,2fr) 108px 70px minmax(140px,1.6fr) 72px 92px 90px 64px;gap:12px;align-items:center;padding:0 18px}
.ct-head{font-size:11.5px;color:var(--muted);font-weight:600;letter-spacing:.03em;padding-top:10px;padding-bottom:10px;background:var(--sunk);border-bottom:1px solid var(--line)}
.crow{padding-top:12px;padding-bottom:12px;border-bottom:1px solid var(--line)}
.crow:last-child{border-bottom:0}
.crow:hover{background:color-mix(in srgb,var(--sunk) 55%,transparent)}
.who{display:flex;align-items:center;gap:10px;min-width:0}
.ava{width:34px;height:34px;border-radius:10px;display:grid;place-items:center;font-weight:700;font-size:14px;flex:none}
.who .nm{font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;border:0;background:none;padding:0;text-align:left;display:block;max-width:100%}
.who .nm:hover{color:var(--accent)}
.who .memo1{font-size:12px;color:var(--muted);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.who > div{min-width:0}
.minidist{display:flex;height:8px;border-radius:99px;overflow:hidden;background:var(--sunk);gap:1.5px}
.minidist i{display:block;height:100%}
.minidist-l{font-size:11px;color:var(--muted);margin-top:4px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.best{font-family:var(--mono);font-weight:600;font-size:15px}
.best.none{color:var(--faint);font-size:13px;font-family:var(--sans);font-weight:500}
.today{font-family:var(--mono);font-size:13px}
.today .ring{display:inline-block;vertical-align:middle;margin-right:5px}
.lastc{font-size:12.5px;color:var(--muted)}
.lastc.stale{color:var(--warn);font-weight:600}
.ct-empty{padding:32px 18px;text-align:center;color:var(--muted)}
.ct-empty strong{display:block;color:var(--fg);font-size:15px;margin-bottom:4px}
@media (max-width:980px){
  .ct-head{display:none}
  .crow{grid-template-columns:minmax(0,1fr) auto;grid-template-areas:"who status" "dist dist" "best today";row-gap:10px}
  .crow > .c-who{grid-area:who} .crow > .c-status{grid-area:status} .crow > .c-dist{grid-area:dist}
  .crow > .c-best{grid-area:best} .crow > .c-today{grid-area:today;justify-self:end}
  .crow > .c-kw,.crow > .c-last,.crow > .c-go{display:none}
  .toolbar input[type="search"],.addc input{width:100%}
  .toolbar .tools,.addc{width:100%}
}

/* ---- client detail ---- */
.detail-head{display:flex;flex-wrap:wrap;gap:14px;align-items:center;justify-content:space-between}
.detail-head .who .ava{width:46px;height:46px;font-size:19px;border-radius:13px}
.detail-head h1{font-size:22px;font-weight:700;letter-spacing:-.01em}
.detail-head .ctl{display:flex;gap:8px;flex-wrap:wrap;align-items:center}
.mini-kpis{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px}
@media (max-width:700px){.mini-kpis{grid-template-columns:repeat(2,minmax(0,1fr))}}
.mini-kpis .kpi{padding:12px 14px}
.mini-kpis .v{font-size:22px}
.side-by{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:16px}
@media (max-width:760px){.side-by{grid-template-columns:minmax(0,1fr)}}
.memo textarea,.addkw textarea{width:100%;resize:vertical;min-height:84px}
.addkw{display:flex;flex-direction:column;gap:8px}
.addkw .row{justify-content:space-between}
.hint{font-size:12px;color:var(--muted)}
.row{display:flex;gap:8px;align-items:center;flex-wrap:wrap}
.row > .grow{flex:1;min-width:0}

.kwgrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,540px),1fr));gap:14px}
@media (max-width:420px){.kwgrid{grid-template-columns:minmax(0,1fr)}}
.kw{background:var(--surface);border:1px solid var(--line);border-radius:14px;padding:16px;display:flex;flex-direction:column;gap:12px;min-width:0;box-shadow:var(--shadow);position:relative;overflow:hidden}
.kw::before{content:"";position:absolute;left:0;top:0;bottom:0;width:4px;background:var(--band,var(--r0))}
.kw-top{display:flex;justify-content:space-between;gap:8px;align-items:flex-start}
.kw-top h3{font-size:16px;font-weight:700;overflow-wrap:anywhere}
.kw-top .checked{font-size:12px;color:var(--muted);margin-top:2px}
.rankbox{display:flex;align-items:center;gap:14px;background:var(--sunk);border-radius:10px;padding:10px 12px}
.rank{font-family:var(--mono);font-weight:600;font-size:32px;line-height:1;min-width:68px}
.rank small{font-size:13px;margin-left:2px;font-family:var(--sans);font-weight:500;color:var(--muted)}
.rank.none{font-size:17px;color:var(--bad);font-family:var(--sans);font-weight:700}
.rank.empty{font-size:13px;color:var(--muted);font-family:var(--sans);font-weight:500}
.delta{font-family:var(--mono);font-size:12px;font-weight:600;margin-top:4px;display:block}
.delta.up{color:var(--good)} .delta.down{color:var(--bad)} .delta.same{color:var(--muted)}
.spark{flex:1;min-width:0}
.spark svg{width:100%;height:40px;display:block}
.spark .lbl{font-size:11.5px}
.kw input[type="url"]{width:100%;font-size:13px;padding:6px 9px}
.rin{width:76px;font-family:var(--mono);padding:6px 9px}
.lbl{font-size:12px;color:var(--muted)}
details.hist summary{cursor:pointer;font-size:12px;color:var(--muted)}
details.hist ol{list-style:none;margin:6px 0 0;padding:0;display:flex;flex-direction:column;gap:2px;max-height:180px;overflow:auto}
details.hist li{display:flex;justify-content:space-between;align-items:center;font-size:13px;padding:3px 6px;border-radius:6px}
details.hist li:nth-child(odd){background:var(--sunk)}
.x{border:0;background:transparent;color:var(--muted);padding:0 4px;font-size:14px}
.x:hover{color:var(--bad)}
.confirm{display:flex;gap:6px;align-items:center;font-size:12px;color:var(--bad);flex-wrap:wrap}

.rps{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,250px),1fr));gap:10px}
.rp{border:1px solid var(--line);border-radius:12px;padding:10px;display:flex;flex-direction:column;gap:8px;min-width:0}
.rp-h{display:flex;justify-content:space-between;align-items:center;gap:8px;font-size:13px}
.rp .rankbox{padding:8px 10px}
.rule{display:block;font-size:11px;font-weight:500;color:var(--muted);letter-spacing:0}
details.hist li.hh{background:none;font-size:11.5px;color:var(--muted)}
.seg{display:inline-flex;background:var(--sunk);border-radius:10px;padding:3px;gap:2px}
.seg button{border:0;background:transparent;padding:6px 12px;border-radius:8px;font-weight:600;font-size:13px;color:var(--muted)}
.seg button[aria-pressed="true"]{background:var(--surface);color:var(--fg);box-shadow:0 1px 2px rgba(0,0,0,.1)}
table.bulk td{vertical-align:top}
.bcell{display:flex;flex-direction:column;gap:6px}
td.bc.done{background:color-mix(in srgb,var(--good-bg) 45%,transparent)}
.cform{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:10px;align-items:end}
.cform label{display:flex;flex-direction:column;gap:4px;font-size:12px;color:var(--muted);font-weight:600;min-width:0}
.cform label.wide{grid-column:span 2}
.cform input,.cform select{width:100%;color:var(--fg);font-weight:400;font-size:14px}
.cform .btn{height:40px;justify-content:center}
@media (max-width:520px){.cform label.wide{grid-column:auto}}
table.ctable{min-width:980px}
table.ctable td{vertical-align:middle}
table.ctable input{padding:5px 8px;font-size:13px}
table.ctable input[data-cfield="memo"]{width:100%;min-width:140px}
.cform input,.cform select{height:40px}
.dates{display:flex;align-items:center;gap:4px}
.dates input{width:132px}
.prog{display:flex;flex-direction:column;gap:5px;min-width:215px}
.prog .row{flex-wrap:nowrap}
.prog .bar{height:5px;border-radius:99px;background:var(--sunk);overflow:hidden}
.prog .bar i{display:block;height:100%;background:var(--accent)}
.prog input.tot{width:48px;padding:3px 5px;font-family:var(--mono)}
input.amt{width:120px;font-family:var(--mono)}
.rp-grid{display:grid;grid-template-columns:minmax(0,1.1fr) minmax(0,1fr);gap:16px;align-items:start}
@media (max-width:980px){.rp-grid{grid-template-columns:minmax(0,1fr)}}
.rp-list{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:6px}
.rp-list li{display:grid;grid-template-columns:minmax(0,1.2fr) 80px minmax(0,1.6fr);gap:8px;align-items:center;padding:6px 8px;border-radius:9px;border:1px solid var(--line)}
.rp-list li.on{border-color:var(--accent);background:var(--accent-soft)}
.rp-list .chk{min-width:0}.rp-list .chk b{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.rp-list input.rp-r,.rp-list input.rp-u{padding:5px 8px;font-size:13px;width:100%;min-width:0}
@media (max-width:560px){.rp-list li{grid-template-columns:minmax(0,1fr) 80px}.rp-list input.rp-u{grid-column:1/-1}}
.rp-out textarea#rp-text{width:100%;min-height:340px;font-size:14px;line-height:1.6;resize:vertical}
.rp-out{position:sticky;top:80px}
@media (max-width:980px){.rp-out{position:static}}
label.lbl{display:flex;flex-direction:column;gap:4px}label.lbl textarea{width:100%;font-family:var(--mono);font-size:13px}
.blogs{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,240px),1fr));gap:8px;margin-top:12px}
.blogc{display:flex;align-items:center;gap:10px;border:1px solid var(--line);border-radius:10px;padding:8px 10px}
.blogc > div{flex:1;min-width:0;display:flex;flex-direction:column}
.blogc b{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
table.ptable{min-width:1060px}
.cform label.chk{flex-direction:row;align-items:center;white-space:nowrap;height:40px}
.cform label.chk input{width:auto;height:auto}
/* ---- bulk ---- */
.bulk-top{display:flex;flex-wrap:wrap;gap:16px;align-items:center;justify-content:space-between}
.progress-big{flex:1;min-width:240px;display:flex;flex-direction:column;gap:6px}
.progress-big .bar{height:10px;border-radius:99px;background:var(--sunk);overflow:hidden}
.progress-big .bar i{display:block;height:100%;background:linear-gradient(90deg,var(--accent),var(--accent-2));border-radius:99px;transition:width .3s}
.progress-big .lbls{display:flex;justify-content:space-between;font-size:12.5px;color:var(--muted)}
.progress-big .lbls b{font-family:var(--mono);color:var(--fg)}
.tablewrap{overflow-x:auto}
table{width:100%;border-collapse:collapse;min-width:720px}
th,td{text-align:left;padding:10px 18px;border-bottom:1px solid var(--line);vertical-align:middle}
th{font-size:11.5px;color:var(--muted);font-weight:600;background:var(--sunk)}
tr.grp td{background:color-mix(in srgb,var(--sunk) 60%,transparent);font-weight:700;font-size:13px;padding-top:8px;padding-bottom:8px}
tr.grp td .ava{width:22px;height:22px;border-radius:6px;font-size:11px;display:inline-grid;vertical-align:middle;margin-right:8px}
td.kwn{font-weight:600}
tr.done td{opacity:.55}
label.chk{display:flex;gap:6px;align-items:center;font-size:13px}

.toast{position:fixed;left:50%;bottom:calc(env(safe-area-inset-bottom,0px) + 22px);transform:translateX(-50%) translateY(8px);background:var(--fg);color:var(--bg);padding:9px 18px;border-radius:999px;font-size:13px;font-weight:600;opacity:0;transition:opacity .2s,transform .2s;pointer-events:none;z-index:50}
.toast.show{opacity:1;transform:translateX(-50%)}
@media (prefers-reduced-motion:reduce){.toast,.progress-big .bar i{transition:none}}
.alias{width:100%;box-sizing:border-box;margin:4px 0 4px;padding:8px 10px;border:1px solid var(--line,#ddd);border-radius:8px;font:inherit;background:var(--card,#fff);color:inherit}
.rt .more{font-weight:600;font-size:10.5px;opacity:.85;margin-left:3px}.th-grid{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.25fr);gap:16px;align-items:start}@media (max-width:980px){.th-grid{grid-template-columns:minmax(0,1fr)}}
.th-l{display:flex;flex-direction:column;gap:5px;font-size:12px;color:var(--muted);font-weight:600}.th-l select{width:100%}.th-l input[type=color]{width:100%;height:36px;padding:2px;border:1px solid var(--line-strong);border-radius:8px;background:var(--surface)}
.pl-more{margin-top:10px}.pl-more summary,.pl-edit>summary{cursor:pointer;color:var(--muted);font-size:13px}.pl-edit>summary{font-size:14px;font-weight:600;color:var(--fg);padding:10px 2px}.pl-sum ol{margin:8px 0 0 20px;padding:0;display:grid;gap:4px}.pl-sum li span{color:var(--muted)}.pl-quick{display:flex;flex-wrap:wrap;gap:10px;align-items:flex-end}.pl-quick select,.pl-quick input[type=text]{height:40px}.pl-qa{flex:1;min-width:220px}.pl-qa input{width:100%;font-weight:400;color:var(--fg);font-size:14px}.pl-grid{display:grid;grid-template-columns:260px minmax(0,1fr);gap:16px;align-items:start}@media (max-width:980px){.pl-grid{grid-template-columns:minmax(0,1fr)}}.pl-list{display:flex;flex-direction:column;gap:6px}.pl-row{display:flex;flex-direction:column;align-items:flex-start;gap:2px;text-align:left;padding:10px 12px;border:1px solid var(--line);border-radius:10px;background:var(--surface);cursor:pointer}.pl-row[aria-pressed="true"]{border-color:var(--accent);box-shadow:0 0 0 1px var(--accent) inset}.pl-row span{font-size:13px}.pl-row small{font-size:11px;color:var(--muted)}.pl-ta{width:100%;resize:vertical;min-height:60px;font-weight:400;color:var(--fg);font-size:14px;line-height:1.5}.pl-two{display:grid;grid-template-columns:1fr 1fr;gap:12px}@media (max-width:700px){.pl-two{grid-template-columns:1fr}}.pl-item{border:1px solid var(--line);border-radius:12px;padding:12px;background:var(--surface)}.pl-ih{display:flex;justify-content:space-between;align-items:center;margin-bottom:8px}.pl-ib{display:grid;grid-template-columns:minmax(0,1.3fr) minmax(0,1fr);gap:14px}@media (max-width:700px){.pl-ib{grid-template-columns:1fr}}.pl-ib input[type=text]{width:100%;font-weight:400;color:var(--fg);font-size:14px}.pl-refs{display:flex;flex-direction:column;gap:8px}.pl-thumbs{display:flex;flex-wrap:wrap;gap:6px}.pl-ref{position:relative;width:84px;height:84px;border-radius:8px;overflow:hidden;background:var(--sunk)}.pl-ref img{width:100%;height:100%;object-fit:cover;display:block}.pl-x{position:absolute;top:2px;right:2px;width:22px;height:22px;border-radius:11px;border:0;background:rgba(0,0,0,.6);color:#fff;cursor:pointer;line-height:22px;padding:0}.pl-pick{display:grid;grid-template-columns:repeat(auto-fill,minmax(64px,1fr));gap:6px}.pl-pk{padding:0;border:1px solid var(--line);border-radius:8px;overflow:hidden;aspect-ratio:1;background:var(--sunk);cursor:pointer}.pl-pk img{width:100%;height:100%;object-fit:cover;display:block}
.th-tpls{display:grid;grid-template-columns:repeat(auto-fill,minmax(84px,1fr));gap:8px}.th-tpl{padding:0;border:2px solid transparent;border-radius:10px;overflow:hidden;background:var(--sunk);aspect-ratio:1}.th-tpl img{width:100%;height:100%;object-fit:cover;display:block}.th-tpl[aria-pressed="true"]{border-color:var(--accent)}.th-tpl{position:relative}.th-tpl .th-need{position:absolute;left:3px;right:3px;bottom:3px;background:#f2b705;color:#2b2100;font-size:10px;font-weight:700;border-radius:6px;padding:1px 0;text-align:center}.th-l input[type=checkbox]{width:auto;height:auto;display:inline-block;margin:0 6px 0 0;vertical-align:-2px;accent-color:var(--accent)}.th-l input[type=color]:disabled{opacity:.35}.th-warn{background:#fff6d6;border:1px solid #f0d27a;color:#5a4300;border-radius:10px;padding:10px 12px;font-size:13px;line-height:1.5}.th-cmp{display:grid;grid-template-columns:repeat(auto-fill,minmax(180px,1fr));gap:10px}.th-cmp figure{margin:0;border:2px solid transparent;border-radius:12px;overflow:hidden;background:var(--sunk);cursor:pointer}.th-cmp figure[aria-pressed="true"]{border-color:var(--accent)}.th-cmp canvas{width:100%;display:block}.th-cmp figcaption{font-size:12px;padding:4px 8px;color:var(--muted)}
.nd-pick{display:flex;flex-direction:column;gap:6px}.nd-ph{width:44px;height:44px;padding:0;border-radius:8px;overflow:hidden;border:2px solid transparent;background:none;cursor:pointer}.nd-ph img{width:100%;height:100%;object-fit:cover;display:block}.nd-ph[aria-pressed="true"]{border-color:var(--accent)}.nd-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:10px}.nd-col i{display:inline-block;width:12px;height:12px;border-radius:50%;margin-right:5px;vertical-align:-1px}.nd-col[aria-pressed="true"]{border-color:var(--accent);color:var(--accent)}.nd-opts{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:8px}.nd-opts label{display:flex;flex-direction:column;gap:4px}.nd-opts input{width:100%}@media(max-width:560px){.nd-opts{grid-template-columns:1fr}}.nd-card{margin:0;display:flex;flex-direction:column;gap:6px}.nd-card canvas{width:100%;height:auto;border-radius:8px;display:block;border:1px solid var(--line)}.nd-card figcaption{display:flex;flex-direction:column;gap:4px;font-size:12px;color:var(--muted)}.th-up{align-self:flex-start;cursor:pointer}.th-ed canvas{width:100%;height:auto;display:block;border-radius:10px;cursor:crosshair;touch-action:none}.th-chk{display:inline-flex;align-items:center;gap:6px;font-size:13px}.th-looks{display:flex;flex-direction:column;gap:8px;padding-top:4px;border-top:1px solid var(--line)}.th-looks [aria-pressed=true]{border-color:var(--accent);color:var(--accent)}
.th-out{display:grid;grid-template-columns:repeat(auto-fill,minmax(190px,1fr));gap:12px}.th-card{margin:0;border:1px solid var(--line);border-radius:12px;overflow:hidden;background:var(--sunk)}.th-card canvas{width:100%;height:auto;display:block}
.th-card figcaption{display:flex;gap:6px;padding:8px}.th-text{flex:1;min-width:0;padding:5px 8px;font-size:13px;resize:none;font-family:inherit;line-height:1.35}.th-card figcaption{align-items:flex-start}
.rt.multi{font-size:.85em;letter-spacing:-.02em;white-space:nowrap}.rank.multi{font-size:1.5em;white-space:nowrap}
.rchk{margin-left:auto;border-color:var(--accent);color:var(--accent);font-weight:700}.rchk:disabled{opacity:.5}
.bchk{margin-left:6px;font:inherit;font-size:12px;padding:3px 8px;border-radius:999px;border:1px solid var(--line);background:var(--surface);color:var(--fg);cursor:pointer}.bchk:hover{border-color:var(--accent);color:var(--accent)}.bchk:disabled{opacity:.5;cursor:default}
mark.lw2,mark.lw1{color:inherit;border-radius:3px;padding:0 1px;text-decoration:underline wavy;text-decoration-thickness:1.5px;text-underline-offset:3px}mark.lw2{background:var(--bad-bg);text-decoration-color:var(--bad)}mark.lw1{background:var(--warn-bg);text-decoration-color:var(--warn)}
.lw-grid{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:16px;align-items:start}@media (max-width:900px){.lw-grid{grid-template-columns:minmax(0,1fr)}}.lw-sum{display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin-bottom:10px}.lw-list{display:flex;flex-direction:column;gap:6px;margin-bottom:12px}.lw-row{display:flex;flex-wrap:wrap;gap:4px 10px;align-items:baseline;font-size:13px;padding:7px 10px;border-radius:8px;background:var(--sunk)}.lw-to{color:var(--accent);font-weight:600}.lw-prev{line-height:1.85;font-size:14px;padding:12px 14px;border:1px solid var(--line);border-radius:10px;max-height:620px;overflow:auto;overflow-wrap:anywhere}
.scw-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:12px}.scw{border:1px solid var(--line);border-left:4px solid var(--accent);border-radius:12px;padding:12px 14px;background:var(--surface);display:flex;flex-direction:column;gap:6px}.scw.sc-bad{border-left-color:var(--bad)}.scw.sc-warn{border-left-color:var(--warn)}.scw.sc-unk{border-left-color:var(--line-strong)}.scw-top{display:flex;justify-content:space-between;align-items:center;gap:6px}.scw-top .nm{font-weight:700}.scw-top .pill{margin:0;font-size:11px}.scw-n{font-size:34px;font-weight:800;line-height:1;color:var(--accent)}.scw-n small{font-size:14px;font-weight:600;margin-left:2px;color:var(--muted)}.scw.sc-bad .scw-n{color:var(--bad)}.scw-k{display:flex;flex-wrap:wrap;gap:4px;align-items:center}
.chip-k{appearance:none;border:1px solid var(--line);background:var(--bg);border-radius:999px;padding:2px 9px;font:inherit;font-size:12px;color:var(--text);cursor:pointer}.chip-k:hover{border-color:var(--accent);color:var(--accent)}.chip-k b{color:var(--muted);font-weight:600}
.sc-bar{position:relative;height:8px;border-radius:99px;background:var(--line);overflow:visible}.sc-bar i{position:absolute;left:0;top:0;bottom:0;border-radius:99px;background:var(--accent)}.sc-bar em{position:absolute;top:-3px;width:2px;height:14px;background:var(--text);opacity:.55}.sc-bt{font-size:12px;color:var(--muted);margin-top:3px}.sc-bt b{color:var(--text)}
table.sched2{min-width:900px}table.sched2 td,table.sched2 th{vertical-align:middle}table.sched2 th.now,table.sched2 td.now{background:var(--accent-soft)}.sc-row{cursor:pointer}.sc-row:hover td{background:var(--bg)}.sc-row.open td{background:var(--accent-soft)}.sc-car{color:var(--muted);font-size:11px}table.sched2 tr.sc-bad td:first-child{box-shadow:inset 3px 0 0 var(--bad)}table.sched2 tr.sc-warn td:first-child{box-shadow:inset 3px 0 0 var(--warn)}.sc-prog{min-width:170px}.sc-prog .pill{margin-top:4px;font-size:11px}
.sc-cell{display:inline-flex;align-items:center;justify-content:center;min-width:44px;height:34px;padding:0 8px;border-radius:9px;font-weight:800;font-size:16px;background:color-mix(in srgb,var(--accent) var(--a),transparent);color:var(--text)}.sc-cell.off{background:none;color:var(--muted);font-weight:400}
.sc-detail td{background:var(--bg)!important;padding:12px 14px}.sc-dwrap{display:flex;gap:18px;align-items:flex-start;flex-wrap:wrap}.sc-dleft{display:flex;flex-direction:column;gap:5px;min-width:150px}.sc-dweeks{display:grid;grid-template-columns:repeat(auto-fill,minmax(180px,1fr));gap:10px;flex:1}.sc-dw{display:flex;flex-wrap:wrap;gap:4px;align-content:flex-start}.sc-dwh{width:100%;font-size:12px;color:var(--muted)}.sc-dwh b{color:var(--text)}
table.sched{min-width:1040px}table.sched td,table.sched th{vertical-align:top}table.sched th.now,table.sched td.now{background:var(--accent-soft)}table.sched tr.sc-bad td:first-child{box-shadow:inset 3px 0 0 var(--bad)}table.sched tr.sc-bad .nm{color:var(--bad)}table.sched tr.sc-warn td:first-child{box-shadow:inset 3px 0 0 var(--warn)}.sc-kw{font-size:12px;color:var(--muted);line-height:1.45;margin-top:3px}table.sched .pill{margin-top:4px}
.sc-done{display:flex;align-items:center;gap:4px;white-space:nowrap}.sc-done input{width:58px;padding:3px 6px;font-size:14px;font-weight:700}table.sched tr.sc-unk td:first-child{box-shadow:inset 3px 0 0 var(--line-strong)}table.nk{min-width:760px}table.nk td{vertical-align:middle}.share-line{display:flex;flex-wrap:wrap;gap:8px;align-items:center;font-size:13px;padding:10px 12px;border:1px solid var(--line);border-radius:10px;background:var(--surface)}.share-line a{color:var(--accent);word-break:break-all}
/* v68 polish */
.content{gap:22px}
.hero{padding:22px 26px;border-radius:18px;background:linear-gradient(115deg,var(--accent-soft) 0%,var(--surface) 62%);border:1px solid var(--line);box-shadow:var(--shadow);position:relative;overflow:hidden}
.hero::after{content:"";position:absolute;right:-70px;top:-90px;width:260px;height:260px;border-radius:50%;background:radial-gradient(circle,color-mix(in srgb,var(--gold) 20%,transparent),transparent 68%);pointer-events:none}
.hero>*{position:relative;z-index:1}.hero h1{font-size:27px}
.panel{border-radius:16px}
.kpi{transition:transform .15s,box-shadow .15s}.kpi:hover{transform:translateY(-1px);box-shadow:0 2px 4px rgba(20,40,28,.06),0 12px 26px rgba(20,40,28,.08)}
.btn{transition:background .15s,border-color .15s,box-shadow .15s}.btn:hover{border-color:var(--accent)}.btn:active{transform:translateY(1px)}
.btn.primary{background:linear-gradient(180deg,var(--accent-2),var(--accent));box-shadow:0 2px 8px color-mix(in srgb,var(--accent) 28%,transparent)}
.nav-sub{font-size:10.5px;letter-spacing:.12em;color:var(--side-muted);padding:14px 10px 4px;font-weight:600}
.nav button[aria-current="true"]{box-shadow:inset 3px 0 0 var(--gold)}
@media (max-width:900px){.nav-sub{display:none}}
.bgrid{grid-template-columns:repeat(auto-fill,minmax(460px,1fr));gap:16px}
@media (max-width:700px){.bgrid{grid-template-columns:minmax(0,1fr)}}
.btab .kwn{white-space:normal;word-break:keep-all;overflow:visible;line-height:1.35;max-width:none}
.btab th:nth-child(2),.btab th:nth-child(3){width:150px}.btab td:nth-child(2),.btab td:nth-child(3){white-space:nowrap}
.btab tbody tr:hover td{background:color-mix(in srgb,var(--accent-soft) 45%,transparent)}
.bcard{border-radius:14px;transition:box-shadow .15s,border-color .15s}.bcard:hover{border-color:var(--line-strong);box-shadow:var(--shadow)}
.bcard header{background:linear-gradient(90deg,var(--accent-soft),var(--sunk))}
.todo-h{display:flex;align-items:baseline;gap:10px}.todo-h h2{font-size:16px}
.todo{display:grid;grid-template-columns:repeat(auto-fill,minmax(178px,1fr));gap:12px}
.todo button{appearance:none;font:inherit;color:inherit;text-align:left;cursor:pointer;display:flex;flex-direction:column;gap:3px;padding:14px 16px 13px 18px;border-radius:14px;background:var(--surface);border:1px solid var(--line);box-shadow:var(--shadow);position:relative;overflow:hidden;transition:border-color .15s,transform .15s}
.todo button::before{content:"";position:absolute;left:0;top:0;bottom:0;width:4px;background:var(--tc)}
.todo button:hover{border-color:var(--tc);transform:translateY(-1px)}
.todo .tk{font-size:12.5px;color:var(--muted);font-weight:600}.todo .tv{font-size:26px;font-weight:700;font-family:var(--mono);line-height:1.2;color:var(--tc)}.todo .tv small{font-size:13px;color:var(--muted);font-family:var(--sans);margin-left:3px;font-weight:600}.todo .ts{font-size:12px;color:var(--muted)}
.seo{display:flex;gap:16px;align-items:flex-start;margin-bottom:14px;padding:12px 14px;border:1px solid var(--line);border-radius:12px;background:var(--surface)}
.seo-ring{flex:none;width:76px;height:76px;border-radius:50%;display:grid;place-items:center;background:conic-gradient(var(--sc) calc(var(--sv)*1%),var(--sunk) 0)}.seo-ring b{width:60px;height:60px;border-radius:50%;background:var(--surface);display:grid;place-items:center;font-family:var(--mono);font-size:20px;color:var(--sc)}
.seo ul{list-style:none;margin:0;padding:0;display:grid;gap:3px;font-size:13px;flex:1;min-width:0}.seo li{display:flex;gap:6px;align-items:baseline}.seo li i{font-style:normal;font-weight:700;width:14px;flex:none}.seo li.ok i{color:var(--good)}.seo li.no i{color:var(--warn)}.seo li span{color:var(--muted);font-size:12px}
.tideas{display:flex;flex-wrap:wrap;gap:6px;margin-top:6px}.tideas button{font:inherit;font-size:12.5px;padding:4px 10px;border-radius:999px;border:1px solid var(--line);background:var(--sunk);color:var(--fg);cursor:pointer;text-align:left}.tideas button:hover{border-color:var(--accent);color:var(--accent)}
.rw{display:flex;flex-wrap:wrap;gap:6px;align-items:center;padding:10px 0 0;border-top:1px dashed var(--line);margin-top:4px}
.sc-k{appearance:none;background:none;border:0;padding:0;font:inherit;color:inherit;cursor:pointer;text-align:left}.sc-k:hover{color:var(--accent);text-decoration:underline}
.nk-bar{display:flex;flex-wrap:wrap;gap:8px;align-items:center;padding:10px 18px;border-bottom:1px solid var(--line)}table.nk input[type=checkbox]{width:16px;height:16px;accent-color:var(--accent)}
.dr-score{font-family:var(--mono);font-size:11px;font-weight:700;padding:0 6px;border-radius:999px}
/* v71: easier-to-read rank chips */
.rt{font-size:14.5px;height:28px;padding:0 9px;white-space:nowrap}
.rt small{font-size:12px;opacity:1}.rt em{font-size:12px;opacity:1!important;font-weight:800}.rt .more{font-size:12px;opacity:1;font-weight:700}
.rt.multi{font-size:13.5px;letter-spacing:0;white-space:nowrap}
.rt.g3{color:#2b1d00}.rt.g0{font-size:13px;font-weight:700}.rt.g0 em{color:var(--bad)}
.rt.g1 em.up,.rt.g2 em.up{color:#fff}.rt.g1 em.dn,.rt.g2 em.dn{color:#ffe1dc}
.btab td:nth-child(2),.btab td:nth-child(3){white-space:normal}.btab th:nth-child(2),.btab th:nth-child(3){width:auto;min-width:120px}
.btab .kwn{font-size:14.5px;font-weight:600;color:var(--fg);min-width:6em}
.btab th{font-size:12.5px;color:var(--muted)}
.bcard{min-width:0}.bcard .tablewrap,.bcard table{max-width:100%}
body.snap [data-autochk]{display:none!important}

/* v74: quick search, keyword detail, post stats, mobile polish */
.qs-btn{display:inline-flex;align-items:center;gap:8px;height:34px;padding:0 10px 0 11px;border:1px solid var(--line);border-radius:10px;background:var(--surface);color:var(--muted);font:inherit;font-size:13px;cursor:pointer;min-width:220px;transition:border-color .15s}
.qs-btn:hover{border-color:var(--accent);color:var(--fg)}.qs-btn svg{width:16px;height:16px;flex:none}.qs-btn span{flex:1;text-align:left}
.qs-btn kbd,.qs kbd{font-family:var(--mono);font-size:11px;padding:1px 6px;border:1px solid var(--line);border-bottom-width:2px;border-radius:5px;background:var(--sunk);color:var(--muted)}
.topbar .right{display:flex;align-items:center;gap:10px}
.qs{position:fixed;inset:0;z-index:48;background:rgba(10,20,15,.45);display:flex;justify-content:center;align-items:flex-start;padding:10vh 16px 16px}
.qs-box{width:100%;max-width:620px;background:var(--surface);border-radius:16px;box-shadow:0 24px 60px rgba(0,0,0,.28);overflow:hidden;display:flex;flex-direction:column;max-height:76vh}
.qs-in{display:flex;align-items:center;gap:10px;padding:14px 16px;border-bottom:1px solid var(--line)}.qs-in svg{width:20px;height:20px;color:var(--muted);flex:none}
.qs-in input{flex:1;border:0;outline:0;background:transparent;font:inherit;font-size:17px;color:var(--fg);padding:4px 0}
.qs-list{overflow:auto;padding:6px}.qs-sec{font-size:11.5px;font-weight:700;color:var(--muted);letter-spacing:.04em;padding:10px 10px 4px}
.qs-it{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:4px 12px;align-items:center;width:100%;text-align:left;border:0;background:none;font:inherit;color:inherit;padding:9px 10px;border-radius:10px;cursor:pointer}
.qs-it[aria-selected="true"],.qs-it:hover{background:var(--accent-soft,#e3efe7)}
.qs-it b{font-size:14.5px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.qs-it .lbl{font-size:12px}.qs-it .r{display:flex;gap:6px;align-items:center}
.qs-empty{padding:26px;text-align:center;color:var(--muted);font-size:14px}.qs-foot{display:flex;gap:14px;padding:8px 14px;border-top:1px solid var(--line);font-size:12px;color:var(--muted)}
.btab td.kwn[data-kwd]{cursor:pointer}.btab td.kwn[data-kwd]:hover{color:var(--accent);text-decoration:underline;text-underline-offset:3px}
.kwm{position:fixed;inset:0;z-index:47;background:rgba(10,20,15,.5);display:flex;align-items:center;justify-content:center;padding:16px}
.kwm-box{width:100%;max-width:860px;max-height:calc(100vh - 32px);overflow:auto;background:var(--bg);border-radius:18px;box-shadow:0 24px 60px rgba(0,0,0,.3)}
.kwm-h{position:sticky;top:0;z-index:1;display:flex;justify-content:space-between;gap:12px;align-items:flex-start;padding:18px 20px 14px;background:var(--surface);border-bottom:1px solid var(--line)}
.kwm-h h2{font-size:21px;margin:2px 0 0}.kwm-h .lbl{font-size:13px}
.kwm-b{padding:16px 20px 22px;display:flex;flex-direction:column;gap:14px}
.kwm-now{display:grid;grid-template-columns:1fr 1fr;gap:12px}
.kwm-now>div{background:var(--surface);border:1px solid var(--line);border-radius:14px;padding:14px 16px;display:flex;flex-direction:column;gap:6px}
.kwm-now .k{font-size:12.5px;font-weight:700;color:var(--muted)}.kwm-now .v{font-size:30px;font-weight:700;font-family:var(--mono);line-height:1.1}.kwm-now .v small{font-size:14px;margin-left:2px;font-family:var(--sans)}
.kwm-now .v.g1{color:var(--r1)}.kwm-now .v.g2{color:var(--r2)}.kwm-now .v.g3{color:#b7791f}.kwm-now .v.g0{color:var(--danger,#c0392b);font-size:24px}
.kwm-now .acts{display:flex;gap:6px;flex-wrap:wrap;margin-top:4px}
.kwm-card{background:var(--surface);border:1px solid var(--line);border-radius:14px;padding:14px 16px}.kwm-card h3{font-size:14.5px;margin:0 0 8px;display:flex;justify-content:space-between;gap:8px;align-items:baseline}
.kwm-chart svg{width:100%;height:auto;display:block}.kwm-leg{display:flex;gap:14px;font-size:12px;color:var(--muted)}.kwm-leg i{display:inline-block;width:14px;height:3px;border-radius:2px;vertical-align:middle;margin-right:5px}
.kwm-go{display:flex;gap:8px;flex-wrap:wrap}.kwm a.btn{text-decoration:none;color:var(--fg)}
.kwm .itab{font-size:13px}.kwm .tabs2{display:grid;grid-template-columns:minmax(0,1fr);gap:14px}.kwm .tabs2 .itab td:nth-child(2),.kwm .tabs2 .itab th:nth-child(2){white-space:nowrap}
.pstats{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px}
.pstats>div{background:var(--surface);border:1px solid var(--line);border-radius:14px;padding:14px 16px;box-shadow:var(--shadow)}
.pstats .k{font-size:12.5px;color:var(--muted);font-weight:600}.pstats .v{font-size:26px;font-weight:700;font-family:var(--mono);color:var(--accent);line-height:1.25}.pstats .v small{font-size:13px;color:var(--muted);font-family:var(--sans);margin-left:3px}
.pstats .s{font-size:12px;color:var(--muted);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.pstats .bars{display:flex;align-items:flex-end;gap:3px;height:34px;margin-top:6px}.pstats .bars i{flex:1;background:var(--accent);opacity:.75;border-radius:3px 3px 0 0;min-height:2px}
tr.pgrp td{background:var(--sunk);padding:7px 14px;font-size:13px}tr.pgrp td b{margin-right:8px;font-family:var(--mono)}
.pmore{display:flex;justify-content:center;padding:14px}
.prlist{grid-template-columns:repeat(auto-fill,minmax(330px,1fr));gap:8px}
.prlist li{background:var(--sunk);border-radius:10px;padding:8px 12px;display:grid;grid-template-columns:minmax(0,1fr) auto;gap:2px 8px}
.prlist li>.lbl:first-child{grid-column:1/-1;font-size:12px}.prlist li .k{font-size:14px}.prlist li>.lbl:last-child{display:none}
.prlist li .glink{grid-column:1/-1;justify-self:start}
@media (max-width:900px){.qs-btn{min-width:0}.qs-btn span,.qs-btn kbd{display:none}.pstats{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media (max-width:640px){.todo{grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}.todo button{padding:11px 12px 10px 14px}.todo .tv{font-size:22px}.todo .ts{font-size:11.5px;line-height:1.35}
  .kwm-now{grid-template-columns:minmax(0,1fr)}.kwm{padding:0;align-items:stretch}.kwm-box{border-radius:0;max-height:100vh}.qs{padding:0}.qs-box{max-height:100vh;border-radius:0}.prlist{grid-template-columns:minmax(0,1fr)}}
.qs-fab{display:none}
@media (max-width:900px){.qs-fab{display:flex;position:fixed;right:16px;bottom:18px;z-index:40;width:52px;height:52px;border-radius:26px;border:0;background:var(--accent);color:#fff;align-items:center;justify-content:center;box-shadow:0 8px 22px rgba(0,0,0,.25);cursor:pointer}.qs-fab svg{width:22px;height:22px}}
.qs-x{display:none}
@media (max-width:640px){.qs-esc,.qs-foot{display:none}.qs-x{display:inline-flex}.qs-it{grid-template-columns:minmax(0,1fr)}.qs-it .r{justify-content:flex-start}}

.op-run{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:14px;padding:16px 18px;border:1px solid var(--accent);border-radius:14px;background:var(--accent-soft)}.op-clock{font-family:var(--mono);font-size:40px;font-weight:700;color:var(--accent);line-height:1.1}
.op-bk{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,280px),1fr));gap:14px}.op-card{border:1px solid var(--line);border-radius:14px;padding:14px 16px;background:var(--surface);display:flex;flex-direction:column;gap:10px;align-items:flex-start}.op-card h3{margin:0;font-size:15px}.op-card .th-l{width:100%}.op-card input[type=text]{width:100%}
.op-t tr.op-real td:first-child{box-shadow:inset 4px 0 0 var(--good)}.op-t tr.op-half td:first-child{box-shadow:inset 4px 0 0 var(--r3)}.op-t tr.op-base td:first-child{box-shadow:inset 4px 0 0 var(--r0)}.op-t td{vertical-align:middle}.op-bad{color:var(--bad);font-weight:700}
.op-goal{display:grid;gap:6px}.op-goal>div{display:grid;grid-template-columns:minmax(120px,1.4fr) 1fr auto 1fr auto;gap:8px;align-items:center;font-size:13px}.op-goal .og{height:8px;border-radius:5px;background:var(--sunk);overflow:hidden}.op-goal .og i{display:block;height:100%;background:var(--r3)}.op-goal .og.now i{background:var(--good)}.op-goal>div.ok b::after{content:" ✓";color:var(--good)}.op-lim td{vertical-align:top;font-size:13px;line-height:1.55}@media(max-width:640px){.op-goal>div{grid-template-columns:1fr auto;}.op-goal>div b{grid-column:1/-1}}
.op-ol{margin:0;padding-left:20px;display:flex;flex-direction:column;gap:8px;font-size:14px;line-height:1.6}
.op-man{font-size:14px;line-height:1.75}.op-man h2{font-size:18px;margin:0 0 8px}.op-man h3{font-size:15px;margin:16px 0 4px;color:var(--accent)}
#view-ops input[type=text],#view-ops input[type=number]{padding:7px 10px;border:1px solid var(--line-strong);border-radius:8px;background:var(--surface)}
/* v88 자동으로 준비해 둔 일 */
.ap .panel-h{padding-bottom:0}
.ap-tabs{display:flex;gap:6px;flex-wrap:wrap;padding:12px 18px 0}
.ap-tabs button{border:1px solid var(--line-strong);background:var(--surface);border-radius:999px;padding:6px 14px;font-weight:600;font-size:13px;color:var(--muted);display:inline-flex;gap:6px;align-items:center}
.ap-tabs button span{font-family:var(--mono);font-size:12px;background:var(--sunk);border-radius:999px;padding:0 7px;color:var(--fg)}
.ap-tabs button[aria-selected="true"]{background:var(--fg);border-color:var(--fg);color:var(--surface)}.ap-tabs button[aria-selected="true"] span{background:rgba(255,255,255,.18);color:inherit}
.ap-top{display:flex;flex-wrap:wrap;justify-content:space-between;gap:8px 16px;align-items:center;margin-bottom:12px;font-size:13px}.ap-top select{padding:3px 8px}
.ap-today{color:var(--accent);margin-left:6px}
.ap-list{display:flex;flex-direction:column;gap:10px}
.ap-row{display:flex;gap:14px;justify-content:space-between;align-items:flex-start;border:1px solid var(--line);border-radius:12px;padding:12px 14px;background:var(--surface)}
.ap-main{display:flex;flex-direction:column;gap:4px;min-width:0;flex:1}
.ap-act{display:flex;flex-direction:column;gap:6px;align-items:stretch;flex:none}
.ap-pre{margin:4px 0 0;white-space:pre-wrap;font-family:inherit;font-size:12.5px;line-height:1.55;background:var(--sunk);border-radius:8px;padding:8px 10px;color:var(--fg);max-height:220px;overflow:auto;overflow-wrap:anywhere}
.ap-kw{list-style:none;margin:6px 0 0;padding:0;display:flex;flex-direction:column;gap:5px}.ap-kw li{display:flex;gap:8px;align-items:center;flex-wrap:wrap;font-size:13px}.ap-kw .hint{flex:1;min-width:160px}
.ap-kw .pill{border:0;cursor:pointer}
.ap-bad{color:var(--bad)}
.ap-alert{display:flex;flex-direction:column;gap:2px;border:1.5px solid var(--bad);background:var(--bad-bg);color:var(--fg);border-radius:12px;padding:10px 14px;font-size:13px}.ap-alert b{color:var(--bad)}
.ap-auto{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:12px}.ap-auto>div{border:1px solid var(--line);border-radius:12px;padding:12px 14px;display:flex;flex-direction:column;gap:3px}
.ap-auto .k{font-size:12px;color:var(--muted);font-weight:600}.ap-auto .v{font-size:20px;font-weight:700}.ap-auto .v.ok{color:var(--good)}.ap-auto .v.bad{color:var(--bad)}.ap-auto .s{font-size:12px;color:var(--muted);overflow-wrap:anywhere}
@media (max-width:700px){.ap-row{flex-direction:column}.ap-act{flex-direction:row;flex-wrap:wrap}}
.ap-list{max-height:640px;overflow:auto;padding-right:4px}
</style>

<div class="app">
  <aside class="side">
    <div class="nav-group">
      <div class="nav-label">WORKSPACE</div>
      <nav class="nav" aria-label="메뉴">
        <button id="nav-dash" data-view="dash"><svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="3" y="3" width="6" height="7" rx="1.5"/><rect x="11" y="3" width="6" height="4" rx="1.5"/><rect x="11" y="9" width="6" height="8" rx="1.5"/><rect x="3" y="12" width="6" height="5" rx="1.5"/></svg>운영 대시보드</button>
        <button id="nav-insight" data-view="insight"><svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M3 17h14"/><path d="M5 14V9M9 14V5M13 14v-3M17 14V7"/></svg>분석</button>
        <button id="nav-bulk" data-view="bulk"><svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M4 15l4-5 3 3 5-7"/><path d="M13 6h3v3"/></svg>오늘 순위 입력<span class="badge" id="nav-badge" hidden></span></button>
        <div class="nav-sub">업체 · 계약</div>
        <button id="nav-client" data-view="client"><svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M4 17V6l6-3 6 3v11"/><path d="M8 17v-4h4v4M9 8h2"/></svg>업체 관리</button>
        <button id="nav-contract" data-view="contract"><svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M6 3h6l4 4v10H6z"/><path d="M12 3v4h4M8.5 11h5M8.5 14h3"/></svg>계약 관리<span class="badge" id="nav-cbadge" hidden></span></button>
        <button id="nav-posts" data-view="posts"><svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M4 4h12v12H4z"/><path d="M7 8h6M7 11h6M7 14h3"/></svg>발행 기록</button>
        <button id="nav-sched" data-view="sched"><svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="3" y="4.5" width="14" height="12" rx="2"/><path d="M3 8.5h14M7 3v3M13 3v3M6.5 11.5h2M11.5 11.5h2M6.5 14h2"/></svg>발행 일정표</button>
        <button id="nav-report" data-view="report"><svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M4 5h12v8H9l-4 3v-3H4z"/><path d="M7 8.5h6M7 11h4"/></svg>보고서 작성</button>
        <div class="nav-sub">콘텐츠 만들기</div>
        <button id="nav-draft" data-view="draft"><svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M4 16l1-4 8-8 3 3-8 8z"/><path d="M11.5 5.5l3 3M4 16h12"/></svg>원고 초안 쓰기</button>
        <button id="nav-law" data-view="law"><svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M10 3l6 2.5v4c0 3.8-2.6 6.4-6 7.5-3.4-1.1-6-3.7-6-7.5v-4z"/><path d="M7.5 10l2 2 3.5-4"/></svg>원고 검사</button>
        <button id="nav-thumb" data-view="thumb"><svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="3" y="4" width="14" height="12" rx="2"/><path d="M3 13l4-4 3 3 2-2 5 5"/><circle cx="13" cy="8" r="1.3"/></svg>썸네일 만들기</button>
        <button id="nav-plan" data-view="plan"><svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="3" y="3.5" width="14" height="13" rx="2"/><path d="M6 7.5h8M6 10.5h5"/><rect x="11" y="10" width="3.5" height="3.5" rx=".6"/></svg>이미지 기획안</button>
        <button id="nav-video" data-view="video"><svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="3" y="4.5" width="14" height="11" rx="2"/><path d="M8.5 7.6v4.8l4-2.4z"/></svg>영상 만들기</button>
        <button id="nav-blog" data-view="blog"><svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="5" y="2.5" width="10" height="15" rx="1.6"/><path d="M7.5 6h5M7.5 8.5h5"/><rect x="7.5" y="11" width="5" height="3.5" rx=".6"/></svg>블로그 이미지 만들기</button>
        <button id="nav-nkw" data-view="nkw"><svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="8.5" cy="8.5" r="5"/><path d="M12.5 12.5L17 17M8.5 6.5v4M6.5 8.5h4"/></svg>새 키워드 찾기</button>
        <div class="nav-sub">운영</div>
        <button id="nav-ops" data-view="ops"><svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M4 6c0-1.7 2.7-3 6-3s6 1.3 6 3-2.7 3-6 3-6-1.3-6-3z"/><path d="M4 6v4c0 1.7 2.7 3 6 3s6-1.3 6-3V6"/><path d="M4 10v4c0 1.7 2.7 3 6 3s6-1.3 6-3v-4"/></svg>운영 · 백업<span class="badge" id="nav-obadge" hidden></span></button>
      </nav>
    </div>
    <div class="side-card" id="side-card">
      <div class="k">오늘 순위 확인</div>
      <div class="v" id="side-v">0<small>%</small></div>
      <div class="bar"><i id="side-bar" style="width:0%"></i></div>
      <div class="s" id="side-s">키워드를 불러오는 중</div>
    </div>
  </aside>

  <div class="main">
    <div class="topbar">
      <div class="crumb">워크스페이스 · <b id="crumb">운영 대시보드</b></div>
      <div class="right"><button class="qs-btn" id="qs-open" type="button" aria-label="업체나 키워드 찾기"><svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><circle cx="9" cy="9" r="5.5"/><path d="m13.2 13.2 3.8 3.8"/></svg><span>업체·키워드 찾기</span><kbd>/</kbd></button><span class="date-chip" id="date-chip"></span><button class="btn small" id="export" hidden>CSV 내보내기</button></div>
    </div>
    <div class="content">
      <div id="banner" class="banner" hidden></div>
      <div id="demo" class="demo" hidden>
        <div><b>예시 화면입니다.</b> 아직 등록된 키워드가 없어서 가상의 순위로 채워 보여드리고 있어요. 실제 순위가 아니며, 키워드를 하나 등록하면 사라져요.</div>
        <button class="btn small primary" id="demo-go">키워드 입력하기</button>
      </div>
      <section id="view-dash"></section>
      <section id="view-insight" hidden></section>
      <section id="view-client" hidden></section>
      <section id="view-contract" hidden></section>
      <section id="view-posts" hidden></section>
      <section id="view-report" hidden></section>
      <section id="view-thumb" hidden></section>
      <section id="view-plan" hidden></section>
      <section id="view-video" hidden></section>
      <section id="view-blog" hidden></section>
      <section id="vd-frame-wrap" hidden><div class="panel" style="overflow:hidden"><iframe id="vd-frame" title="영상 만들기" style="width:100%;height:1600px;border:0;display:block;background:var(--surface)"></iframe></div></section>
      <section id="view-draft" hidden></section>
      <section id="view-law" hidden></section>
      <section id="view-sched" hidden></section>
      <section id="view-nkw" hidden></section>
      <section id="view-bulk" hidden></section>
      <section id="view-ops" hidden></section>
    </div>
  </div>
</div>
<div class="toast" id="toast" role="status" aria-live="polite"></div>

<script>
(function(){
const CSTATUS=[["진행중","t-good"],["준비중","t-info"],["일시중지","t-warn"],["종료","t-neutral"]];
const KSTAGE=["원고 준비","발행 완료","노출 중","미노출","보류"];
const KSTAGE_TONE={"원고 준비":"t-neutral","발행 완료":"t-info","노출 중":"t-good","미노출":"t-bad","보류":"t-warn"};
const WHERE={blog:"블로그탭",total:"통합검색"};
const RULE={blog:"블로그탭 결과 순서대로",total:"광고·홈페이지 제외, 블로그·카페 글만 세기"};
const BANDS=[["1–5위","var(--r1)"],["6–10위","var(--r2)"],["11위 이하","var(--r3)"],["미노출","var(--r4)"],["기록 없음","var(--r0)"]];
const AVA=[["#e2efe7","#1d6b48"],["#e0eff6","#2a6f8f"],["#f6ecd6","#8a6418"],["#f3e3ee","#8c3f6f"],["#e7e5f6","#4b4596"],["#fbe3df","#a4382d"],["#e4f0ee","#2d6b62"]];

let BLOBP="/_blob/",SNAP=false;
let db=null,canWrite=true,downloads=null,assetsNs=null,commentsNs=null;
const S={clients:new Map(),thumbs:new Map(),real:new Map(),demoK:null,loadedC:false,loadedK:false,demoOff:false,sel:null,view:"dash",q:"",f:"all",confirm:null,qsel:null,tab:"blog",blogs:[],contracts:new Map(),cf:"all",report:{},posts:new Map(),blogNames:{},pf:{cid:"",blog:""},auto:null,bf:"all",bq:"",cafes:[],cafeNames:{}};
const CHECK_SESSION="<순위판 세션>";const CHECK_PROMPT="[지금 순위 자동 확인] 권세훈 pressed the check-now button in the 금솔 키워드 순위판 artifact (https://claude.ai/artifact/SfU5eVrxmYXkEx1VaNrUxY). For every keyword, find where a post about that keyword's CLINIC (업체) ranks on Naver, whoever wrote it, record it, and save red-box captures. Do it all without asking. Today = current date in Asia/Seoul (YYYY-MM-DD). Load ArtifactData via ToolSearch \"select:ArtifactData\" if needed; every call uses the artifact URL above.\nUse the shared tools in /mnt/project-files/rank-tools/: read README.md there and follow its Setup and Run steps exactly (db dump → mkjobs.py → rank.js with --conc=6 and a fresh results-<timestamp>.json (drop to 4 if Naver starts returning empty pages) → prep.py → batch writes → fit check from fit.json → contentCheck writes). For a FULL check (no SCOPE line below), use the README \"Fan-out\" section: split into 3 shards, send shards 2 and 3 to the helpers in helpers.json, run shard 1 yourself, take over any helper silent for ~3 min, merge, then prep.py and the writes. Rules the tools implement: desktop pages; blog tab top 30; 통합검색 counts every content card (YouTube cards count) except ads, place and other non-Naver sites (sub-posts and repeats not counted again), top 20; a clinic WITH stored thumbnails (db thumbs, synced by README step 0) counts only blog/cafe posts carrying one of its thumbnails (thumbmatch.js, by:\"thumb\"); a clinic without uploaded thumbnails gets 미노출 (user choice: thumbnails only; never add designs found in search). Cafe posts count too. Every clinic post's position is recorded: r = the best, all = every position when there is more than one. The capture boxes every clinic post that shows.\n1. curl search.naver.com first. If blocked, set settings/autocheck {state:\"error\", date, at:ISO now, ok:false, error:\"네이버 접속이 막혀 있어요\"} and stop.\n2. Set settings/autocheck {state:\"running\", at:ISO now} before the run.\n3. After the writes, set settings/autocheck {state:\"done\", date, at:ISO now, ok:true, checked, found, error:\"\", sample:[≤5 \"키워드 블로그 N위 / 통합 M위\"]} from summary.json. On an unexpected failure, set state:\"error\" with a short Korean error. If Naver returns empty pages, lower --conc or raise --gap and resume.\n4. Never delete docs. Never touch clients, contracts, settings/report or settings/blogs.\n5. Send a one-paragraph summary to <순위판 세션> via claude-code-remote send_message. Don't post in your thread unless the user must act.";const FIT_HEAD="[분야 검사] 권세훈 pressed the post-fit check in the 금솔 키워드 순위판 artifact (https://claude.ai/artifact/SfU5eVrxmYXkEx1VaNrUxY). Do it all without asking. Load ArtifactData via ToolSearch \"select:ArtifactData\" if needed; writes to existing docs need if_version from your read. For each keyword id listed below: read keywords/<id> (keyword, clientId, postUrl) and clients/<clientId> (name, fields = the clinic's treatment areas the user typed, comma/newline separated). Skip with contentCheck {state:\"error\", note:\"포스팅 주소가 없어요\"} if no postUrl, or note:\"업체 분야가 비어 있어요\" if fields empty. Otherwise fetch the post body: turn blog.naver.com/<id>/<logNo> or PostView?blogId=&logNo= into https://m.blog.naver.com/<id>/<logNo> (mobile UA) and extract title + main text (se-main-container), dropping tags/comments/menus. If curl to blog.naver.com is blocked (proxy 403), fetch the same m.blog URL with the Parallel Search web_fetch tool (load via ToolSearch \"Parallel_Search web_fetch\") instead. Read it as an editor and judge for each field whether the post actually covers it (a real explanation, not just a passing word), and whether the post fits the clinic overall. Write keywords/<id> update {contentCheck:{state:\"done\", at:ISO now, url, score:0-100, verdict:\"적합\"|\"부분 적합\"|\"부적합\", hit:[fields well covered], miss:[fields missing or weak], note:\"<one Korean sentence, ≤80 chars: what to add or fix>\"}} (if_version pinned; touch no other field). If the post can't be fetched, contentCheck {state:\"error\", at, url, note:\"글을 불러오지 못했어요\"}. When done, send a one-line summary to <순위판 세션> via claude-code-remote send_message. Keyword ids: ";let mcp=null,files=null;const shotCache=new Map();
const VIEWS=["dash","insight","client","contract","posts","report","thumb","plan","video","blog","draft","law","sched","nkw","bulk","ops"];
const DEF_HEAD="{날짜}_{업체}_{담당}_({발행}/{계약})]\n\n안녕하세요!\n포스팅 작업내역 보고드립니다.";
const DEF_LINE="✅ {키워드}_{순위}\n{링크}";
const TPLS={basic:{name:"기본",head:DEF_HEAD,line:DEF_LINE},date:{name:"날짜별",head:"안녕하세요!\n포스팅 작업내역 보고 드립니다. ({발행0}/{계약})\n\n{날짜}",line:"{키워드}_{순위}\n{링크}",gap:"\n"},simple:{name:"간단",head:"안녕하세요!\n포스팅 작업내역 보고드립니다. ({발행}/{계약})\n\n{날짜}",line:"{키워드} {순위}\n{링크}",gap:"\n"}};
function rpStyle(){if(RP.style&&TPLS[RP.style])return RP.style;const st=S.report.style;if(st==="mine"&&S.report.head)return"mine";if(st&&TPLS[st])return st;return S.report.head?"mine":"basic";}
function curTpl(){const st=rpStyle();return st==="mine"?{head:S.report.head||DEF_HEAD,line:S.report.line||DEF_LINE}:TPLS[st];}
try{const v=localStorage.getItem("gs-view");if(VIEWS.includes(v))S.view=v;const s=localStorage.getItem("gs-sel");if(s)S.sel=s;S.demoOff=localStorage.getItem("gs-demo-off")==="1";if(localStorage.getItem("gs-tab")==="total")S.tab="total";}catch(e){}

const $=id=>document.getElementById(id);
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
function ymd(d){return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");}
function today(){return ymd(new Date());}
function addDays(n){const d=new Date();d.setDate(d.getDate()+n);return ymd(d);}
function daysAgo(s){if(!s)return Infinity;const [y,m,d]=s.split("-").map(Number);const a=new Date(y,m-1,d),b=new Date();b.setHours(0,0,0,0);return Math.round((b-a)/864e5);}
function agoText(s){const n=daysAgo(s);if(n===Infinity)return"확인 전";if(n<=0)return"오늘";if(n===1)return"어제";return n+"일 전";}
function shortDate(s){return s?s.slice(5).replace("-","."):"";}
function naverUrl(kw,tab){const q=encodeURIComponent(kw);return tab==="total"?"https://search.naver.com/search.naver?where=nexearch&query="+q:"https://search.naver.com/search.naver?ssc=tab.blog.all&query="+q;}
function toast(msg){const t=$("toast");t.textContent=msg;t.classList.add("show");clearTimeout(toast._t);toast._t=setTimeout(()=>t.classList.remove("show"),1900);}
function hash(s){let h=0;for(const ch of String(s))h=(h*31+ch.charCodeAt(0))|0;return Math.abs(h);}
function ava(name,cls){const [bg,fg]=AVA[hash(name)%AVA.length];return `<span class="ava ${cls||""}" style="background:${bg};color:${fg}">${esc(String(name).trim().charAt(0))}</span>`;}

const isDemo=()=>S.loadedK&&S.real.size===0&&!S.demoOff&&S.clients.size>0;
const K=()=>isDemo()?(S.demoK||(S.demoK=makeDemo())):S.real;
const TABS=["blog","total"],FIELD={blog:"ranks",total:"ranksT"};
function ranksOf(k,tab){const a=k[FIELD[tab||S.tab]];return Array.isArray(a)?a.slice().sort((x,y)=>x.d<y.d?-1:1):[];}
function rks(l){return l&&Array.isArray(l.all)&&l.all.length>1?l.all.join(", "):l&&l.r!=null?String(l.r):"";}
function latest(k,tab){const r=ranksOf(k,tab);return r.length?r[r.length-1]:null;}
function prevOf(k,tab){const r=ranksOf(k,tab);return r.length>1?r[r.length-2]:null;}
function doneToday(k){const t=today();return TABS.every(tb=>{const l=latest(k,tb);return l&&l.d===t;});}
function lastCheck(k){let d=null;for(const tb of TABS){const l=latest(k,tb);if(l&&(!d||l.d>d))d=l.d;}return d;}
function band(l){if(!l)return 4;if(l.r==null)return 3;if(l.r<=5)return 0;if(l.r<=10)return 1;return 2;}
function rankTone(r){if(r==null)return"t-bad";if(r<=5)return"t-good";if(r<=10)return"t-info";return"t-warn";}
function statusTone(s){return(CSTATUS.find(x=>x[0]===s)||CSTATUS[0])[1];}
function sortedClients(){return [...S.clients.entries()].sort((a,b)=>(a[1].order??999)-(b[1].order??999)||String(a[1].name).localeCompare(b[1].name,"ko"));}
function kwsOf(cid){return [...K().entries()].filter(([,k])=>k.clientId===cid).sort((a,b)=>(a[1].createdAt||0)-(b[1].createdAt||0));}
const active=c=>c.status!=="종료";
const trackable=(c,k)=>active(c)&&k.stage!=="보류";

/* ---------- example data (memory only, never saved) ---------- */
function makeDemo(){
  const pool=["다이어트 한약","교통사고 한의원","허리디스크 치료","추나요법","비염 한의원","산후보약","목디스크","무릎 통증","불면증 한의원","여드름 한의원","갱년기 한약","수험생 보약","도수치료","어깨 통증","소아 성장"];
  let seed=7;const rnd=()=>{seed=(seed*16807)%2147483647;return seed/2147483647;};
  const m=new Map();let i=0;
  for(const [cid,c] of sortedClients()){
    const n=1+Math.floor(rnd()*3);
    for(let j=0;j<n;j++){
      const kw=pool[(hash(c.name)+j*5)%pool.length];
      let r=Math.ceil(rnd()*18);const ranks=[];
      for(let d=13;d>=0;d-=1+Math.floor(rnd()*2)){
        if(d===0&&rnd()<.45)continue;
        r=Math.max(1,Math.min(28,r+Math.round((rnd()-.58)*5)));
        ranks.push({d:addDays(-d),r:rnd()<.07?null:r});
      }
      const ranksT=ranks.map(x=>({d:x.d,r:x.r==null||rnd()<.12?null:Math.max(1,x.r+Math.round((rnd()-.4)*6))}));
      const l=ranks[ranks.length-1];
      m.set("demo"+(i++),{clientId:cid,keyword:kw,stage:l&&l.r!=null?"노출 중":"발행 완료",postUrl:"",ranks,ranksT,createdAt:i});
    }
  }
  return m;
}

function demoBlock(){if(isDemo()){toast("예시 키워드라 저장되지 않아요. 키워드를 추가하면 예시가 사라져요");return true;}return false;}
async function write(fn,okMsg){
  if(!db){toast("저장소에 연결되어 있지 않습니다");return false;}
  if(!canWrite){toast("이 화면에서는 수정 권한이 없습니다");return false;}
  try{await fn();if(okMsg)toast(okMsg);return true;}
  catch(e){
    if(e&&e.code==="invalid_argument"){canWrite=false;showBanner("이 계정은 보기만 가능해서 변경 내용을 저장할 수 없습니다.");}
    else if(e&&e.code==="quota_exceeded")toast("저장 공간이 가득 찼습니다. 쓰지 않는 키워드를 지워 주세요.");
    else toast("저장하지 못했습니다. 잠시 뒤 다시 눌러 주세요.");
    return false;
  }
}
function showBanner(t){const b=$("banner");b.textContent=t;b.hidden=false;}

/* ---------- derived numbers ---------- */
function summary(){
  const t=today();const out={active:0,byStatus:{},kw:0,top5:0,top10:0,todo:0,done:0,noKw:0,bands:[0,0,0,0,0]};
  for(const [cid,c] of S.clients){out.byStatus[c.status||"진행중"]=(out.byStatus[c.status||"진행중"]||0)+1;if(active(c)){out.active++;if(!kwsOf(cid).length)out.noKw++;}}
  for(const [,k] of K()){const c=S.clients.get(k.clientId);if(!c)continue;out.kw++;const l=latest(k);const b=band(l);out.bands[b]++;
    if(b===0)out.top5++;if(b<=1)out.top10++;
    if(trackable(c,k)){if(doneToday(k))out.done++;else out.todo++;}}
  return out;
}
function clientStats(cid){
  const t=today(),ks=kwsOf(cid);const bands=[0,0,0,0,0];let best=null,done=0,total=0,last=null;
  for(const [,k] of ks){const l=latest(k);bands[band(l)]++;if(l&&l.r!=null&&(best==null||l.r<best))best=l.r;const lc=lastCheck(k);if(lc&&(!last||lc>last))last=lc;
    if(k.stage!=="보류"){total++;if(doneToday(k))done++;}}
  return {ks,bands,best,done,total,last};
}
function movers(){
  const out=[];
  for(const [id,k] of K()){const c=S.clients.get(k.clientId);if(!c)continue;const l=latest(k),p=prevOf(k);if(!l||!p)continue;
    let diff=null;if(l.r!=null&&p.r!=null)diff=p.r-l.r;else if(l.r==null&&p.r!=null)diff=-(31-p.r);else if(l.r!=null&&p.r==null)diff=31-l.r;
    if(diff)out.push({id,k,c,l,p,diff});}
  return out;
}
function attention(){
  const items=[];
  for(const m of movers())if(m.diff<=-3)items.push({sev:m.l.r==null?0:1,cid:m.k.clientId,t:m.c.name,d:`${m.k.keyword} · ${m.p.r==null?"미노출":m.p.r+"위"} → ${m.l.r==null?"미노출":m.l.r+"위"}`,tag:m.l.r==null?["순위 밖","t-bad"]:["하락","t-warn"]});
  for(const [id,k] of K()){const c=S.clients.get(k.clientId);if(!c||!trackable(c,k))continue;const lc=lastCheck(k);const n=lc?daysAgo(lc):Infinity;
    if(n>=7&&n!==Infinity)items.push({sev:2,cid:k.clientId,t:c.name,d:`${k.keyword} · ${n}일째 확인 안 함`,tag:["미확인","t-neutral"]});}
  for(const [,x] of S.contracts){const c=S.clients.get(x.clientId);if(!c)continue;const st=cStatus(x);const left=Math.max(0,(x.total||0)-(x.done||0));
    if((st.key==="soon"||st.key==="over")&&left>0)items.push({sev:st.key==="over"?0:1,cid:x.clientId,t:c.name,d:`계약 ${st.key==="over"?"종료":"종료 "+st.dday} · 남은 발행 ${left}건`,tag:[st.key==="over"?"계약 종료":"종료 임박",st.key==="over"?"t-bad":"t-warn"]});}
  for(const [cid,c] of sortedClients())if(active(c)&&!kwsOf(cid).length)items.push({sev:3,cid,t:c.name,d:"키워드가 아직 없어요",tag:["키워드 없음","t-info"]});
  return items.sort((a,b)=>a.sev-b.sev);
}

/* ---------- sidebar ---------- */
function renderSide(sm){
  const tot=sm.done+sm.todo,p=tot?Math.round(sm.done/tot*100):0;
  $("side-v").innerHTML=p+"<small>%</small>";$("side-bar").style.width=p+"%";
  $("side-s").textContent=tot?`${sm.done} / ${tot}개 키워드 확인`:"확인할 키워드가 없어요";
  const b=$("nav-badge");b.hidden=!sm.todo;b.textContent=sm.todo;
  for(const v of VIEWS)$("nav-"+v).setAttribute("aria-current",S.view===v);
  $("crumb").textContent={dash:"운영 대시보드",insight:"분석",thumb:"썸네일 만들기",plan:"이미지 기획안",video:"영상 만들기",blog:"블로그 이미지 만들기",draft:"원고 초안 쓰기",law:"원고 검사",sched:"발행 일정표",nkw:"새 키워드 찾기",ops:"운영 · 백업",client:"업체 관리",contract:"계약 관리",posts:"발행 기록",report:"보고서 작성",bulk:"오늘 순위 입력"}[S.view];
  const cb=$("nav-cbadge"),soon=renewList().length;cb.hidden=!soon;cb.textContent=soon;
  const ob=$("nav-obadge"),oa=S.loadedC&&!SNAP?opsBackupAge():0;ob.hidden=!(oa==null||oa>7);ob.textContent="!";
  const d=new Date();$("date-chip").textContent=`${d.getFullYear()}.${String(d.getMonth()+1).padStart(2,"0")}.${String(d.getDate()).padStart(2,"0")} (${"일월화수목금토"[d.getDay()]})`;
}

/* ---------- dashboard ---------- */
const ICON={
  biz:'<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 17V6l6-3 6 3v11M8 17v-4h4v4"/></svg>',
  kw:'<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="9" cy="9" r="5"/><path d="M13 13l4 4"/></svg>',
  top:'<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M10 3l2.2 4.5 5 .7-3.6 3.5.9 5-4.5-2.4-4.5 2.4.9-5L2.8 8.2l5-.7z"/></svg>',
  chk:'<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 10.5l4 4 8-9"/></svg>'};
function kpi(icon,tone,k,v,s,bar){return `<div class="kpi"><div class="k"><span class="ic ${tone}">${icon}</span>${k}</div><div class="v">${v}</div>${bar!=null?`<div class="bar"><i style="width:${bar}%"></i></div>`:""}<div class="s">${s}</div></div>`;}

function trendChart(){
  // 최근 14일, 날짜별 10위 안 키워드 수와 확인한 키워드 수
  const days=[];for(let i=13;i>=0;i--)days.push(addDays(-i));
  const rows=days.map(d=>{let chk=0,t10=0;for(const [,k] of K()){if(!S.clients.has(k.clientId))continue;const r=(k[FIELD[S.tab]]||[]).find(x=>x.d===d);if(r){chk++;if(r.r!=null&&r.r<=10)t10++;}}return {d,chk,t10};});
  const max=Math.max(4,...rows.map(r=>r.chk));const step=max<=8?2:max<=20?5:10;const top=Math.ceil(max/step)*step;
  const W=640,H=170,L=30,R=8,T=10,B=24,bw=(W-L-R)/14;
  const y=v=>T+(H-T-B)*(1-v/top);
  let g="";for(let v=0;v<=top;v+=step)g+=`<line x1="${L}" x2="${W-R}" y1="${y(v)}" y2="${y(v)}" stroke="var(--line)" stroke-width="1"/><text x="${L-6}" y="${y(v)+4}" text-anchor="end" font-size="10.5" fill="var(--muted)" font-family="IBM Plex Mono,monospace">${v}</text>`;
  let bars="";rows.forEach((r,i)=>{const x=L+i*bw+bw*.18,w=bw*.64;
    if(r.chk){bars+=`<rect x="${x}" y="${y(r.chk)}" width="${w}" height="${y(0)-y(r.chk)}" rx="3" fill="var(--accent-soft)"/>`;
      if(r.t10)bars+=`<rect x="${x}" y="${y(r.t10)}" width="${w}" height="${y(0)-y(r.t10)}" rx="3" fill="var(--accent)"/>`;
      if(i===13||r.chk===max)bars+=`<text x="${x+w/2}" y="${y(r.chk)-4}" text-anchor="middle" font-size="10.5" fill="var(--fg)" font-family="IBM Plex Mono,monospace" font-weight="600">${r.t10}/${r.chk}</text>`;}
    else bars+=`<rect x="${x}" y="${y(0)-2}" width="${w}" height="2" rx="1" fill="var(--line-strong)"/>`;
    if(i%2===1||i===13)bars+=`<text x="${x+w/2}" y="${H-7}" text-anchor="middle" font-size="10.5" fill="var(--muted)" font-family="IBM Plex Mono,monospace">${i===13?"오늘":shortDate(r.d)}</text>`;});
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="최근 14일 날짜별 10위 안 키워드 수">${g}${bars}</svg>`;
}

function renderDash(){
  const el=$("view-dash");
  if(!S.loadedC){el.innerHTML=`<div class="panel ct-empty"><strong>불러오는 중</strong>업체와 키워드를 가져오고 있어요.</div>`;return;}
  const sm=summary();
  const pct=sm.kw?Math.round(sm.top10/sm.kw*100):0,tot=sm.done+sm.todo,dp=tot?Math.round(sm.done/tot*100):0;
  const att=attention(),mv=movers().filter(m=>m.diff>0).sort((a,b)=>b.diff-a.diff).slice(0,5);
  const counts={all:S.clients.size,att:new Set(att.filter(a=>a.sev<=2).map(a=>a.cid)).size};
  CSTATUS.forEach(([s])=>counts[s]=sm.byStatus[s]||0);
  el.innerHTML=`
  <div class="stack">
    <div class="hero">
      <div><div class="eyebrow">Blog keyword operations</div><h1>오늘의 순위 현황</h1><p>색이 진할수록 순위가 높아요. 업체 이름을 누르면 자세히 볼 수 있어요.</p></div>
      <div class="actions"><div class="seg" role="group" aria-label="순위 기준">${TABS.map(tb=>`<button data-settab="${tb}" aria-pressed="${S.tab===tb}">${WHERE[tb]}</button>`).join("")}</div><button class="btn" data-autochk ${bz()}>${autoBusy()?"확인 중…":"지금 순위 자동 확인"}</button><button class="btn primary" data-go="bulk">오늘 순위 입력 시작</button></div>
    </div>
    ${healthLine()}
    ${autoLine()}
    <div class="todo-h"><h2>오늘 할 일</h2><span class="hint">누르면 그 화면으로 가요</span></div>
    <div class="todo">${todoTiles()}</div>
    ${apPanel()}
    ${boardKpis()}
    ${promoPanel()}
    <div class="panel board">
      <div class="panel-h"><h2>업체별 키워드 순위</h2><div class="rlegend">${[["g1","1~3위"],["g2","4~10위"],["g3","11~30위"],["g0","미노출"],["gn","기록 없음"]].map(([c,l])=>`<span><i class="rt ${c}"></i>${l}</span>`).join("")}</div></div>
      <div class="toolbar">
        <div class="chips" role="group" aria-label="키워드 거르기">${[["all","전체"],["on","노출된 키워드"],["off","미노출"],["new","순위 기록 없음"],["promo","여기노출 30만"]].map(([v,l])=>`<button data-bfilter="${v}" aria-pressed="${S.bf===v}">${l}${v==="promo"?`<span>${[...K().values()].filter(promoOf).length}</span>`:""}</button>`).join("")}</div>
        <div class="tools"><input type="search" id="bsearch" placeholder="업체나 키워드 검색" aria-label="업체나 키워드 검색" value="${esc(S.bq)}"></div>
      </div>
      <div class="bgrid" id="bgrid">${boardCards()}</div>
    </div>
    <div class="grid2">
      <div class="panel">
        <div class="panel-h"><h2>최근 14일 확인 기록 · ${WHERE[S.tab]}</h2><span class="sub"><span style="color:var(--accent)">■</span> 10위 안 &nbsp;<span style="color:var(--accent-soft)">■</span> 확인한 키워드</span></div>
        <div class="panel-b"><div class="chart">${trendChart()}</div></div>
      </div>
      <div class="panel">
        <div class="panel-h"><h2>지금 확인할 곳 <span class="cnt">${att.length}</span></h2></div>
        <div class="panel-b">${att.length?`<ol class="alist">${att.slice(0,6).map((a,i)=>`<li><span class="idx">${String(i+1).padStart(2,"0")}</span><div style="min-width:0"><button class="t" data-open="${esc(a.cid)}">${esc(a.t)}</button><div class="d">${esc(a.d)}</div></div><span class="pill plain ${a.tag[1]}">${a.tag[0]}</span></li>`).join("")}</ol>${att.length>6?`<p class="hint" style="margin-top:6px">외 ${att.length-6}건은 아래 목록의 '주의 필요'에서 볼 수 있어요.</p>`:""}`:`<p class="empty-mini">순위가 크게 떨어지거나 오래 확인 안 한 키워드가 없어요.</p>`}</div>
      </div>
    </div>
    <div class="panel">
      <div class="panel-h"><h2>업체별 진행 현황 <span class="cnt">${S.clients.size}</span></h2></div>
      <div class="toolbar">
        <div class="chips" role="group" aria-label="업체 거르기">
          ${[["all","전체"],...CSTATUS.map(([s])=>[s,s]),["att","주의 필요"]].map(([v,l])=>`<button data-filter="${v}" aria-pressed="${S.f===v}">${l}<span>${counts[v]||0}</span></button>`).join("")}
        </div>
        <div class="tools">
          <input type="search" id="csearch" placeholder="업체 검색" aria-label="업체 검색" value="${esc(S.q)}">
          <form class="addc" id="addc"><input type="text" id="newclient" placeholder="새 업체 이름" aria-label="새 업체 이름"><button class="btn small" type="submit">업체 추가</button></form>
        </div>
      </div>
      <div class="ct-head"><span>업체</span><span>진행 상태</span><span>키워드</span><span>순위 분포</span><span>최고 순위</span><span>오늘 확인</span><span>최근 확인</span><span></span></div>
      <div id="ctable">${clientRows(att)}</div>
    </div>
  </div>`;
}
function promoOf(k){const p=k&&k.promo;return p&&Array.isArray(p.r)&&p.r.length?p:null;}
function promoBadge(k){const p=promoOf(k);return p?`<span class="promo" title="판매 썸네일(여기노출 등)이 통합 ${p.r.join(", ")}위에 떠 있어요 · ${esc(p.d||"")}">판매 ${p.r.join(",")}위</span>`:"";}
function promoPanel(){const ex=thumbsOf("_promo"),rows=[];
  for(const [cid,c] of sortedClients())for(const [id,k] of kwsOf(cid)){const p=promoOf(k);if(p)rows.push({c,k,p});}
  return `<div class="panel"><div class="panel-h"><h2>여기노출 30만 <span class="cnt">${rows.length}</span></h2><span class="sub">'여기노출 30만' 같은 썸네일이 통합검색에 보이는 키워드예요. 순위 확인 때 같이 찾아요.</span></div>
  <div class="panel-b">${rows.length?`<ol class="prlist">${rows.map(({c,k,p})=>`<li><span class="lbl">${esc(c.name)}</span><span class="k">${esc(k.keyword)}</span><span class="promo">통합 ${p.r.join(", ")}위</span>${(p.items||[]).filter(x=>x.url).slice(0,3).map(x=>`<a class="glink" href="${esc(x.url)}" target="_blank" rel="noopener">${x.pos}위${x.price?` ${esc(x.price)}`:""} 글↗</a>`).join(" ")}<span class="lbl">${esc(p.d||"")}</span></li>`).join("")}</ol>`:`<p class="empty-mini">${[...K().values()].some(k=>k.promo)?"지금은 판매 썸네일이 뜬 키워드가 없어요.":"다음 순위 확인부터 찾아서 여기에 보여드려요."}</p>`}
  <div class="prex"><span class="lbl">찾는 썸네일 ${ex.length}개</span>${ex.map(([id,t])=>`<figure><img src="${BLOBP}${esc(t.asset)}" alt="${esc(t.name||"판매 썸네일")}" title="${esc(t.name||"")}"><button data-promodel="${esc(id)}" aria-label="이 판매 썸네일 빼기">×</button><input class="pprice" data-promoprice="${esc(id)}" value="${esc(t.price||"")}" placeholder="가격" aria-label="이 썸네일의 가격 (예: 30만)"></figure>`).join("")}${assetsNs?`<label class="btn small">${TH.pbusy?"올리는 중…":"다른 모양 추가"}<input type="file" id="promo-file" accept="image/png,image/jpeg,image/webp" multiple hidden ${TH.pbusy?"disabled":""}></label><span class="lbl">검색 화면의 썸네일 부분만 잘라서 올려주세요. 가격 숫자는 달라도 같은 모양이면 찾아요. 썸네일 아래 칸에 가격을 적어두면, 같은 가격 썸네일이 뜰 때 가격도 기록해요.</span>`:""}</div></div></div>`;}
async function promoUpload(files){if(!assetsNs||!files.length)return;TH.pbusy=true;render();let ok=0;
  for(const f of files){try{const bmp=await createImageBitmap(f);const w=bmp.width,h=bmp.height;bmp.close&&bmp.close();const type=/png$/i.test(f.name)?"image/png":/webp$/i.test(f.name)?"image/webp":"image/jpeg";const r=await assetsNs.upload(f,f.type?undefined:{type});
    await db.collection("thumbs").doc().set({clientId:"_promo",asset:r.id,name:f.name,w,h,box:{x:.02,y:.42,w:.96,h:.4},createdAt:Date.now()});ok++;}catch(e){console.warn(e);}}
  TH.pbusy=false;toast(ok?`판매 썸네일 ${ok}개를 추가했어요. 다음 순위 확인부터 찾아요`:"올리지 못했어요");render();}
function rt(k,tb){const l=latest(k,tb),p=prevOf(k,tb);
  if(!l)return `<span class="rt gn" title="${WHERE[tb]} 기록 없음">–</span>`;
  const r=l.r,c=r==null?"g0":r<=3?"g1":r<=10?"g2":r<=30?"g3":"g0";
  let mv="";if(p){if(p.r==null&&r!=null)mv=`<em class="up">NEW</em>`;else if(p.r!=null&&r==null)mv=`<em class="dn">OUT</em>`;else if(p.r!=null&&r!=null&&p.r!==r)mv=p.r>r?`<em class="up">▲${p.r-r}</em>`:`<em class="dn">▼${r-p.r}</em>`;}
  const multi=Array.isArray(l.all)&&l.all.length>1;return `<span class="rt ${c}${multi?" multi":""}" title="${WHERE[tb]} ${r==null?"미노출":rks(l)+"위"}${multi?` (업체 글 ${l.all.length}개)`:""} · ${esc(l.d)}">${r==null?"미노출":multi&&l.all.length>3?l.all.slice(0,3).join(", ")+`<small>위</small><b class="more">외 ${l.all.length-3}</b>`:rks(l)+"<small>위</small>"}${mv}</span>`;}
function shotOf(k,tb){const s=k.shots&&k.shots[tb];return s&&s.path?s:null;}
function camBtn(id,k,tb){const s=shotOf(k,tb);return s?`<button class="cam" data-shot="${esc(id)}" data-tab="${tb}" title="${WHERE[tb]} 캡처 보기 (${esc(s.d||"")})" aria-label="${WHERE[tb]} 캡처 보기">📷</button>`:"";}
async function shotURL(path){if(shotCache.has(path))return shotCache.get(path);const r=await files.read(path);const u=URL.createObjectURL(new Blob([r.bytes],{type:"image/png"}));shotCache.set(path,u);return u;}
async function openShot(id,tb){const k=K().get(id);if(!k)return;
  const list=[...(k.shotLog||[])].filter(x=>x&&x.path).sort((a,b)=>a.d<b.d?1:-1);const cur=shotOf(k,tb);if(cur&&!list.some(x=>x.path===cur.path))list.unshift({...cur,tab:tb});
  S.viewer={id,tb,list,idx:Math.max(0,list.findIndex(x=>x.path===(cur&&cur.path)))};renderViewer();}
async function renderViewer(){let v=$("viewer");if(!S.viewer){if(v)v.remove();return;}
  if(!v){v=document.createElement("div");v.id="viewer";v.className="viewer";v.setAttribute("role","dialog");v.setAttribute("aria-modal","true");document.body.appendChild(v);}
  const {id,list,idx}=S.viewer,k=K().get(id)||{},it=list[idx];
  v.innerHTML=`<div class="vbox"><div class="vh"><div><b>${esc(k.keyword||"")}</b><span class="lbl">${it?`${WHERE[it.tab]||""} · ${esc(it.d||"")}${it.r!=null?` · ${it.r}위`:it.r===null?" · 미노출":""}`:""}</span></div><div class="row">${list.length>1?`<select id="vsel" aria-label="캡처 날짜">${list.map((x,i)=>`<option value="${i}" ${i===idx?"selected":""}>${esc(x.d)} ${WHERE[x.tab]||""}</option>`).join("")}</select>`:""}<button class="btn small" data-vdl>내려받기</button><button class="btn small" data-vclose>닫기</button></div></div><div class="vimg">${!files?`<p class="hint">이 화면에서는 캡처를 불러올 수 없어요. claude.ai에서 열어 주세요.</p>`:it?`<p class="hint">불러오는 중…</p>`:`<p class="hint">캡처가 없어요.</p>`}</div></div>`;
  if(files&&it){try{const u=await shotURL(it.path);const b=v.querySelector(".vimg");if(b&&S.viewer&&S.viewer.list[S.viewer.idx]===it)b.innerHTML=`<img src="${u}" alt="${esc(k.keyword||"")} 네이버 검색 캡처">`;}catch(e){const b=v.querySelector(".vimg");if(b)b.innerHTML=`<p class="hint err">캡처 파일을 불러오지 못했어요.</p>`;}}}
function isOn(k){return TABS.some(tb=>{const l=latest(k,tb);return l&&l.r!=null;});}
function bestOf(k){let b=999;for(const tb of TABS){const l=latest(k,tb);if(l&&l.r!=null)b=Math.min(b,l.r);}return b;}
function boardCards(){
  const q=S.bq.trim().toLowerCase();
  const cards=[],empty=[];
  for(const [cid,c] of sortedClients()){
    if((c.status||"진행중")==="종료")continue;
    let ks=kwsOf(cid);const all=ks.length,on=ks.filter(([,k])=>isOn(k)).length;
    if(!all){if(!q||c.name.toLowerCase().includes(q))empty.push([cid,c]);continue;}
    const nameHit=!q||c.name.toLowerCase().includes(q);
    ks=ks.filter(([,k])=>(nameHit||k.keyword.toLowerCase().includes(q))&&(S.bf==="all"||(S.bf==="promo"?!!promoOf(k):S.bf==="on"?isOn(k):S.bf==="off"?(!isOn(k)&&TABS.some(tb=>latest(k,tb))):!TABS.some(tb=>latest(k,tb)))));
    if(!ks.length&&(S.bf!=="all"||!nameHit))continue;
    ks.sort((a,b)=>bestOf(a[1])-bestOf(b[1]));
    const ct=activeContract(cid);
    cards.push(`<section class="bcard">
      <header><button class="nm" data-open="${esc(cid)}">${esc(c.name)}</button><span class="bmeta">${ct?`<span>발행 ${ct.done||0}/${ct.total||0}</span>`:""}<span class="pill plain ${on?"t-good":"t-neutral"}">노출 ${on}/${all}</span>${all?`<button class="bchk" data-autochk="${esc(cid)}" ${bz(cid)} title="${esc(c.name)} 키워드만 지금 순위 확인">순위 확인</button>`:""}</span></header>
      ${ks.length?`<table class="btab"><thead><tr><th>키워드</th><th>블로그탭</th><th>통합검색</th><th></th></tr></thead><tbody>${ks.map(([id,k])=>`<tr><td class="kwn" title="${esc(k.keyword)} · 누르면 자세히" data-kwd="${esc(id)}" tabindex="0" role="button">${esc(k.keyword)}</td><td>${rt(k,"blog")}${camBtn(id,k,"blog")}</td><td>${rt(k,"total")}${camBtn(id,k,"total")}${promoBadge(k)}${k.top?`<button class="cam" data-comp="${esc(id)}" title="이 키워드 상위 글 보기" aria-label="${esc(k.keyword)} 경쟁 글 보기">👥</button>`:""}</td><td>${k.postUrl&&/^https?:\/\//.test(k.postUrl)?`<a class="glink" href="${esc(k.postUrl)}" target="_blank" rel="noopener" aria-label="${esc(k.keyword)} 글 열기">글↗</a>`:""}</td></tr>`).join("")}</tbody></table>`:`<p class="bempty">키워드가 없어요. <button class="link" data-open="${esc(cid)}">추가하기 →</button></p>`}
    </section>`);
  }
  const emp=S.bf==="all"&&empty.length?`<div class="bnokw"><span class="lbl">키워드 없는 업체 ${empty.length}곳</span>${empty.map(([cid,c])=>`<button class="pill plain t-neutral" data-open="${esc(cid)}">${esc(c.name)} +</button>`).join("")}</div>`:"";
  return (cards.join("")||`<div class="ct-empty"><strong>조건에 맞는 키워드가 없어요</strong>거르기나 검색어를 바꿔 보세요.</div>`)+emp;
}
function boardKpis(){
  const ks=[...K().values()].filter(k=>{const c=S.clients.get(k.clientId);return c&&(c.status||"진행중")!=="종료";});
  const n=ks.length,on=ks.filter(isOn).length;
  const t3=ks.filter(k=>{const l=latest(k,"total");return l&&l.r!=null&&l.r<=3;}).length;
  const b10=ks.filter(k=>{const l=latest(k,"blog");return l&&l.r!=null&&l.r<=10;}).length;
  const a=S.auto&&S.auto.state==="done"?S.auto:null;const lastT=a?new Date(autoShownAt()).toLocaleString("ko-KR",{month:"numeric",day:"numeric",hour:"2-digit",minute:"2-digit"}):null;
  const tile=(cls,label,val,sub,bar)=>`<div class="bk ${cls}"><div class="l">${label}</div><div class="v">${val}</div><div class="s">${sub}</div>${bar!=null?`<div class="bar"><i style="width:${bar}%"></i></div>`:""}</div>`;
  return `<div class="bkpis">
    ${tile("k1","노출된 키워드",`${on}<small>/ ${n}개</small>`,"블로그탭이나 통합검색에 업체 글이 보이는 키워드",n?Math.round(on/n*100):0)}
    ${tile("k2","통합검색 1~3위",`${t3}<small>개</small>`,"통합검색 맨 위에 보이는 키워드")}
    ${tile("k3","블로그탭 10위 안",`${b10}<small>개</small>`,"블로그탭 첫 화면에 보이는 키워드")}
    ${(()=>{const lr=lastRankInfo();return a||!lr.d?tile("k4","마지막 자동 확인",lastT?esc(lastT):"–",a?`키워드 ${a.checked||0}개 확인`:"지금 순위 자동 확인을 눌러 보세요"):tile("k4","마지막 순위 확인",esc(shortDate(lr.d)),`키워드 ${lr.n}개 기록 · ${agoText(lr.d)}`);})()}
  </div>`;
}
function qlist(){
  const cid=S.qsel&&S.clients.has(S.qsel)?S.qsel:sortedClients()[0]?.[0];if(!cid)return"";
  const ks=[...S.real.values()].filter(k=>k.clientId===cid).sort((a,b)=>(a.createdAt||0)-(b.createdAt||0));
  return ks.length?`<span class="lbl">등록된 키워드</span>${ks.map(k=>`<span class="pill plain t-accent">${esc(k.keyword)}</span>`).join("")}<button class="btn small ghost" data-open="${esc(cid)}">순위·진행상황 관리 →</button>`:`<span class="lbl">이 업체에는 아직 등록된 키워드가 없어요.</span>`;
}
function ring(done,total){const p=total?done/total:0,r=7,c=2*Math.PI*r;return `<svg class="ring" width="18" height="18" viewBox="0 0 18 18"><circle cx="9" cy="9" r="${r}" fill="none" stroke="var(--sunk)" stroke-width="3"/><circle cx="9" cy="9" r="${r}" fill="none" stroke="${p>=1?"var(--good)":"var(--accent)"}" stroke-width="3" stroke-dasharray="${(c*p).toFixed(2)} ${c.toFixed(2)}" transform="rotate(-90 9 9)" stroke-linecap="round"/></svg>`;}
function clientRows(att){
  const attSet=new Set((att||attention()).filter(a=>a.sev<=2).map(a=>a.cid));
  const list=sortedClients().filter(([id,c])=>(!S.q||c.name.toLowerCase().includes(S.q.toLowerCase()))&&(S.f==="all"||(S.f==="att"?attSet.has(id):(c.status||"진행중")===S.f)));
  if(!S.clients.size)return `<div class="ct-empty"><strong>등록된 업체가 없습니다</strong>오른쪽 위 칸에 업체 이름을 넣고 '업체 추가'를 누르세요.</div>`;
  if(!list.length)return `<div class="ct-empty">조건에 맞는 업체가 없어요.</div>`;
  return list.map(([id,c])=>{const st=clientStats(id);const n=st.ks.length;
    const lbl=n?BANDS.map(([l],i)=>st.bands[i]?`${l} ${st.bands[i]}`:"").filter(Boolean).join(" · "):"키워드 없음";
    const stale=st.last&&daysAgo(st.last)>=7;
    return `<div class="crow">
      <div class="c-who who"><div><button class="nm" data-open="${esc(id)}">${esc(c.name)}</button><div class="memo1">${contractLine(id)||esc((c.memo||"").split("\n")[0])||"메모 없음"}</div></div></div>
      <div class="c-status"><select class="pill-select ${statusTone(c.status)}" data-status="${esc(id)}" aria-label="${esc(c.name)} 진행 상태">${CSTATUS.map(([s])=>`<option ${s===(c.status||"진행중")?"selected":""}>${s}</option>`).join("")}</select></div>
      <div class="c-kw num">${n}개</div>
      <div class="c-dist"><div class="minidist">${n?st.bands.map((v,i)=>v?`<i style="flex:${v};background:${BANDS[i][1]}"></i>`:"").join(""):""}</div><div class="minidist-l">${lbl}</div></div>
      <div class="c-best">${st.best!=null?`<span class="best" style="color:${st.best<=5?"var(--good)":"var(--fg)"}">${st.best}위</span>`:`<span class="best none">–</span>`}</div>
      <div class="c-today today">${st.total?ring(st.done,st.total)+st.done+"/"+st.total:'<span class="lbl">–</span>'}</div>
      <div class="c-last lastc ${stale?"stale":""}">${st.last?agoText(st.last):"–"}</div>
      <div class="c-go"><button class="btn small ghost" data-open="${esc(id)}">관리 →</button></div>
    </div>`;}).join("");
}

/* ---------- client detail ---------- */
function spark(k,tab){
  const r=ranksOf(k,tab).slice(-14);if(r.length<2)return '<span class="lbl">두 번 이상 기록하면 추이가 보여요</span>';
  const nums=r.filter(x=>x.r!=null).map(x=>x.r);const max=Math.max(10,...nums,1);
  const W=160,H=40,px=4,py=5;const x=i=>px+i*(W-2*px)/(r.length-1);const y=v=>py+(v-1)*(H-2*py)/(max-1);
  let path="",area="",pts="",started=false,seg=[];
  const flush=()=>{if(seg.length>1)area+=`<path d="M${seg[0][0]} ${H}L${seg.map(p=>p.join(" ")).join("L")}L${seg[seg.length-1][0]} ${H}Z" fill="var(--accent)" opacity=".12"/>`;seg=[];};
  r.forEach((p,i)=>{if(p.r==null){started=false;flush();pts+=`<circle cx="${x(i)}" cy="${H-py}" r="2.5" fill="var(--surface)" stroke="var(--bad)" stroke-width="1.2"/>`;return;}
    const X=x(i).toFixed(1),Y=y(p.r).toFixed(1);path+=(started?"L":"M")+X+" "+Y;seg.push([X,Y]);started=true;});flush();
  const last=r[r.length-1];if(last.r!=null)pts+=`<circle cx="${x(r.length-1)}" cy="${y(last.r)}" r="3.2" fill="var(--accent)" stroke="var(--surface)" stroke-width="1.5"/>`;
  return `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" role="img" aria-label="최근 순위 추이, 위로 갈수록 상위">
    <line x1="0" x2="${W}" y1="${y(Math.min(5,max))}" y2="${y(Math.min(5,max))}" stroke="var(--r1)" stroke-dasharray="3 3" stroke-width="1" vector-effect="non-scaling-stroke" opacity=".6"/>
    ${area}<path d="${path}" fill="none" stroke="var(--accent)" stroke-width="1.8" stroke-linejoin="round" vector-effect="non-scaling-stroke"/>${pts}</svg>`;
}
function rankHTML(k,tab){
  const l=latest(k,tab),p=prevOf(k,tab);
  if(!l)return '<div class="rank empty">아직<br>기록 없음</div>';
  let d="";
  if(p&&l.r!=null&&p.r!=null){const diff=p.r-l.r;d=diff>0?`<span class="delta up">▲ ${diff}</span>`:diff<0?`<span class="delta down">▼ ${-diff}</span>`:`<span class="delta same">변동 없음</span>`;}
  else if(p&&l.r!=null&&p.r==null)d='<span class="delta up">새로 노출</span>';
  else if(p&&l.r==null&&p.r!=null)d='<span class="delta down">순위 밖</span>';
  if(l.r==null)return `<div><div class="rank none">미노출</div>${d}</div>`;
  return `<div><div class="rank${Array.isArray(l.all)&&l.all.length>1?" multi":""}">${rks(l)}<small>위</small></div>${d}</div>`;
}
function renderClient(){
  const el=$("view-client");
  if(!S.loadedC){el.innerHTML="";return;}
  if(!S.sel||!S.clients.has(S.sel)){S.sel=sortedClients()[0]?.[0]||null;}
  if(!S.sel){el.innerHTML=`<div class="panel ct-empty"><strong>등록된 업체가 없습니다</strong>대시보드의 '업체 추가'로 먼저 업체를 넣어 주세요.</div>`;return;}
  const c=S.clients.get(S.sel),st=clientStats(S.sel),kws=st.ks,t=today();
  const confirmC=S.confirm==="client:"+S.sel;
  const top5=st.bands[0];
  el.innerHTML=`<div class="stack">
    <div class="detail-head">
      <div class="who"><div><div class="eyebrow">업체 관리</div><h1>${esc(c.name)}</h1></div></div>
      <div class="ctl">
        <select id="csel" aria-label="다른 업체 보기">${sortedClients().map(([id,x])=>`<option value="${esc(id)}" ${id===S.sel?"selected":""}>${esc(x.name)}</option>`).join("")}</select>
        <span class="lbl" title="업체 관리 상태예요. 순위 확인이 끝났는지와는 상관없어요">업체 상태</span><select id="cstatus" title="업체 관리 상태 (순위 확인 상태 아님)" class="pill-select ${statusTone(c.status)}" aria-label="진행 상태" style="padding-top:6px;padding-bottom:6px">${CSTATUS.map(([s])=>`<option ${s===(c.status||"진행중")?"selected":""}>${s}</option>`).join("")}</select>
        ${confirmC?`<span class="confirm">업체와 키워드 ${kws.length}개를 모두 지울까요? <button class="btn small danger" data-act="delclient-yes">삭제</button><button class="btn small" data-act="cancel">취소</button></span>`:`${(()=>{const nw=kws.filter(([,k])=>!lastCheck(k)).map(([id])=>id);return nw.length?`<button class="btn small primary" data-autochk="${esc(S.sel)}" data-autokw="${esc(nw.join(","))}" ${bz(S.sel)} title="순위 기록이 아직 없는 키워드만 확인해요">새 키워드 ${nw.length}개 확인</button>`:"";})()}<button class="btn small" data-autochk="${esc(S.sel)}" ${!kws.length?"disabled":bz(S.sel)}>${busyFor(S.sel)?"이 업체 확인 중…":"이 업체 순위 확인"}</button><button class="btn small ghost danger" data-act="delclient">업체 삭제</button>`}
      </div>
    </div>
    ${S.auto&&S.auto.scope===S.sel?autoLine():busyFor(S.sel)?`<div class="autoline busy">이 업체 순위 확인을 요청했어요. 끝나면 여기와 표에 바로 보여요.</div>`:""}
    <div class="mini-kpis">
      ${kpi(ICON.kw,"t-info","키워드",`${kws.length}<small>개</small>`,`<span>보류 제외 <b>${st.total}</b>개</span>`)}
      ${kpi(ICON.top,"t-good","상위 5위",`${top5}<small>개</small>`,`<span>10위 안 <b>${st.bands[0]+st.bands[1]}</b>개</span>`)}
      ${kpi(ICON.biz,"t-accent","최고 순위",st.best!=null?`${st.best}<small>위</small>`:"–",`<span>최근 기록 기준</span>`)}
      ${kpi(ICON.chk,"t-warn","오늘 확인",`${st.done}<small>/ ${st.total}</small>`,`<span>마지막 확인 <b>${st.last?agoText(st.last):"없음"}</b></span>`,st.total?Math.round(st.done/st.total*100):0)}
    </div>
    ${S.share&&S.share[S.sel]?`<div class="share-line"><b>사장님께 보낼 공유 링크</b><a href="${esc(S.share[S.sel])}" target="_blank" rel="noopener">${esc(S.share[S.sel])}</a><button class="btn small" data-copylink="${esc(S.share[S.sel])}">링크 복사</button><span class="hint">이 업체 순위·캡처만 보이고, 계약 금액과 메모는 빠져 있어요.</span></div>`:""}
    <div class="side-by three">
      <div class="panel"><div class="panel-h"><h2>업체 정보</h2><span class="sub">쉼표로 구분</span></div><div class="panel-b memo">
        <label class="hint" for="calias">순위 찾을 때 쓸 다른 이름 (지점명, 영문 등)</label><input id="calias" class="alias" placeholder="예: 숨쉬는한의원 시흥점, 숨쉬는 한의원" value="${esc(c.aliases||"")}">
        <label class="hint" for="cfields" style="margin-top:8px;display:block">진료 분야</label>
        <textarea id="cfields" aria-label="진료 분야" placeholder="예: 교통사고 치료, 추나요법, 다이어트 한약, 수술 후 재활">${esc(c.fields||"")}</textarea>
        <div class="row" style="justify-content:space-between;margin-top:8px"><span class="hint">${fitSummary(kws)}</span><button class="btn small" data-fitall ${c.fields&&kws.some(([,k])=>k.postUrl)?"":"disabled"}>이 업체 글 모두 검사</button></div></div></div>
      <div class="panel"><div class="panel-h"><h2>메모</h2><span class="sub">칸을 벗어나면 저장돼요</span></div><div class="panel-b memo">
        <textarea id="cmemo" aria-label="메모" placeholder="예: 10월 계약, 월 8건 발행. 다이어트 한약 키워드 우선.">${esc(c.memo||"")}</textarea></div></div>
      <div class="panel"><div class="panel-h"><h2>키워드 추가</h2><span class="sub">쉼표나 줄바꿈으로 여러 개</span></div><div class="panel-b">
        <form class="addkw" id="addkw"><textarea id="newkw" aria-label="새 키워드" placeholder="예: 부산 다이어트한약, 해운대 교통사고한의원"></textarea>
        <div class="row"><span class="hint">추가하면 '원고 준비' 상태로 시작해요.</span><button class="btn primary small" type="submit">키워드 추가</button></div></form></div></div>
    </div>
    ${kws.length?`<div class="kwgrid">${kws.map(([id,k])=>kwCard(id,k,t)).join("")}</div>`:
     `<div class="panel ct-empty"><strong>아직 키워드가 없어요</strong>위 '키워드 추가' 칸에 이 업체의 홍보 키워드를 넣어 주세요.</div>`}
  </div>`;
}
function rankPanel(id,k,tb){
  return `<div class="rp" data-tab="${tb}">
    <div class="rp-h"><span><b>${WHERE[tb]}</b><span class="rule">${RULE[tb]}</span></span><span class="row" style="gap:6px">${shotOf(k,tb)?`<button class="btn small" data-shot="${esc(id)}" data-tab="${tb}">📷 캡처</button>`:""}<a class="link" href="${naverUrl(k.keyword,tb)}" target="_blank" rel="noopener">네이버에서 보기 ↗</a></span></div>
    <div class="rankbox">${rankHTML(k,tb)}<div class="spark">${spark(k,tb)}</div></div>
    <div class="row">
      <input class="rin num" id="rin-${tb}-${esc(id)}" type="number" min="1" max="999" inputmode="numeric" placeholder="순위" aria-label="${WHERE[tb]} 오늘 순위">
      <button class="btn small primary" data-act="rank">기록</button>
      <button class="btn small" data-act="none">미노출</button>
      ${canWrite?`<button class="btn small rchk" data-autochk="${esc(k.clientId)}" data-autokw="${esc(id)}" ${bz(k.clientId)} title="Claude가 네이버에서 이 키워드 순위를 찾아 기록해요 (블로그탭·통합 같이)">🔍 순위 확인</button>`:""}
    </div>
  </div>`;
}
function histRows(k){
  const m=new Map();for(const tb of TABS)for(const x of ranksOf(k,tb)){if(!m.has(x.d))m.set(x.d,{});m.get(x.d)[tb]=x;}
  return [...m.entries()].sort((a,b)=>a[0]<b[0]?1:-1);
}
function fitBusy(k){const f=k.contentCheck;return !!f&&f.state==="requested"&&Date.now()-new Date(f.at).getTime()<15*60e3;}
function fitBox(id,k){const f=k.contentCheck,c=S.clients.get(k.clientId)||{};
  const can=!!(k.postUrl&&c.fields),btn=`<button class="btn small" data-act="fit" ${can&&!fitBusy(k)?"":"disabled"} title="${can?"":"포스팅 주소와 업체 진료 분야가 있어야 검사할 수 있어요"}">${fitBusy(k)?"검사 중…":f&&f.state==="done"?"다시 검사":"분야 검사"}</button>`;
  let body;
  if(!f)body=`<span class="hint">${can?"글에 진료 분야가 잘 들어갔는지 검사해요.":!k.postUrl?"포스팅 주소가 있으면 글 내용을 검사할 수 있어요.":"업체의 진료 분야를 적으면 글 내용을 검사할 수 있어요."}</span>`;
  else if(fitBusy(k))body=`<span class="hint">글을 읽고 분야를 확인하는 중이에요.</span>`;
  else if(f.state==="done"){const tone=f.verdict==="적합"?"t-good":f.verdict==="부분 적합"?"t-warn":"t-bad";
    body=`<div class="fit-r"><span class="pill ${tone}">${esc(f.verdict||"")} ${f.score!=null?esc(String(f.score))+"점":""}</span>${(f.hit||[]).map(x=>`<span class="tag ok">✓ ${esc(x)}</span>`).join("")}${(f.miss||[]).map(x=>`<span class="tag no">✗ ${esc(x)}</span>`).join("")}</div>${f.note?`<div class="hint">${esc(f.note)}</div>`:""}`;}
  else body=`<span class="hint err">${esc(f.note||"검사하지 못했어요")}</span>`;
  return `<div class="fit"><div class="fit-b">${body}</div>${btn}</div>`;}
function fitSummary(kws){const d=kws.filter(([,k])=>k.contentCheck&&k.contentCheck.state==="done");if(!d.length)return"아직 검사한 글이 없어요";
  const bad=d.filter(([,k])=>k.contentCheck.verdict!=="적합").length;return `검사한 글 ${d.length}개 · 보완 필요 ${bad}개`;}
async function fitCheck(ids){
  if(!canWrite){toast("보기 전용이라 검사를 요청할 수 없어요");return;}
  if(!mcp){toast("이 화면에서는 검사를 쓸 수 없어요. claude.ai에서 열어 주세요");return;}
  ids=ids.filter(id=>{const k=S.real.get(id);return k&&k.postUrl&&(S.clients.get(k.clientId)||{}).fields&&!fitBusy(k);});
  if(!ids.length){toast("검사할 글이 없어요");return;}
  const at=new Date().toISOString();
  try{for(const id of ids)await db.collection("keywords").doc(id).update({contentCheck:{state:"requested",at}});}catch(_){}
  try{await mcp.callTool("Claude Code Remote","send_message",{session_id:CHECK_SESSION,message:FIT_HEAD+ids.join(", ")},{cache:false});toast(`글 ${ids.length}개 검사를 시작했어요`);}
  catch(e){const note=e&&e.code==="not_in_manifest"?"연결 허용이 필요해요. 다시 눌러서 허용해 주세요":"검사 요청을 보내지 못했어요";
    for(const id of ids){try{await db.collection("keywords").doc(id).update({contentCheck:{state:"error",at,note}});}catch(_){}}toast(note);}
}
function rankPill(x){return x?`<span class="pill plain ${rankTone(x.r)}">${x.r==null?"미노출":x.r+"위"}</span>`:'<span class="lbl">–</span>';}
function kwCard(id,k,t){
  const lc=lastCheck(k),dn=doneToday(k),l=latest(k);
  const hist=histRows(k);const confirmK=S.confirm==="kw:"+id;
  return `<article class="kw" data-kid="${esc(id)}" style="--band:${BANDS[band(l)][1]}">
    <div class="kw-top">
      <div style="min-width:0"><h3>${esc(k.keyword)}</h3>
        <div class="checked">${lc?(dn?"오늘 두 탭 모두 확인함":lc===t?"오늘 한 탭만 확인함":"마지막 확인 "+agoText(lc)):"순위 기록 없음"}${canWrite?`<button class="bchk" data-autochk="${esc(k.clientId)}" data-autokw="${esc(id)}" ${bz(k.clientId)}>${busyFor(k.clientId)?"이 업체 확인 중…":"이 키워드만 확인"}</button>`:""}</div></div>
      <select id="stage-${esc(id)}" class="pill-select ${KSTAGE_TONE[k.stage||"원고 준비"]}" data-field="stage" aria-label="키워드 진행상황">${KSTAGE.map(s=>`<option ${s===(k.stage||"원고 준비")?"selected":""}>${s}</option>`).join("")}</select>
    </div>
    <div class="rps">${TABS.map(tb=>rankPanel(id,k,tb)).join("")}</div>
    <div class="row">
      <input class="grow" id="url-${esc(id)}" data-field="postUrl" type="url" placeholder="내 포스팅 주소 (blog.naver.com/...)" value="${esc(k.postUrl||"")}" aria-label="포스팅 주소">
      ${k.postUrl&&/^https?:\/\//.test(k.postUrl)?`<a class="link" href="${esc(k.postUrl)}" target="_blank" rel="noopener">글 ↗</a>`:""}
    </div>
    ${fitBox(id,k)}
    <div class="row" style="justify-content:space-between">
      <details class="hist" id="hist-${esc(id)}"><summary>순위 기록 ${hist.length}일</summary>
        ${hist.length?`<ol><li class="hh"><span>날짜</span><span>블로그탭 · 통합검색</span></li>${hist.map(([d,v])=>`<li><span class="num">${esc(d)}</span><span>${rankPill(v.blog)} ${rankPill(v.total)}<button class="x" data-act="delrank" data-d="${esc(d)}" aria-label="${esc(d)} 기록 삭제">×</button></span></li>`).join("")}</ol>`:`<p class="hint">아직 기록이 없어요.</p>`}
      </details>
      ${confirmK?`<span class="confirm">지울까요? <button class="btn small danger" data-act="delkw-yes">삭제</button><button class="btn small" data-act="cancel">취소</button></span>`:`<button class="btn small ghost danger" data-act="delkw">키워드 삭제</button>`}
    </div>
  </article>`;
}

/* ---------- contracts ---------- */
function dday(end){if(!end)return null;return -daysAgo(end);}
function cStatus(x){
  const t=today(),left=(x.total||0)-(x.done||0),dd=dday(x.end);
  const ddTxt=dd==null?"":dd===0?"D-DAY":dd>0?"D-"+dd:"D+"+(-dd);
  if(x.total&&left<=0)return {key:"done",label:"발행 완료",tone:"t-good",dday:ddTxt};
  if(x.start&&x.start>t)return {key:"wait",label:"시작 전",tone:"t-neutral",dday:ddTxt};
  if(dd!=null&&dd<0)return {key:"over",label:"기간 종료",tone:"t-bad",dday:ddTxt};
  if(dd!=null&&dd<=14)return {key:"soon",label:"종료 임박",tone:"t-warn",dday:ddTxt};
  return {key:"run",label:"진행 중",tone:"t-info",dday:ddTxt};
}
function renewList(){
  const t=today(),out=[];
  for(const [id,x] of S.contracts.entries()){
    if(!S.clients.has(x.clientId)||!x.end)continue;const dd=dday(x.end);
    if(dd==null||dd>14||dd<-14)continue;
    if([...S.contracts.values()].some(y=>y!==x&&y.clientId===x.clientId&&(y.end||"")>x.end))continue;
    out.push([id,x,dd]);}
  return out.sort((a,b)=>a[2]-b[2]);
}
function shiftDay(s,n){const d=new Date(s+"T00:00:00");d.setDate(d.getDate()+n);return ymd(d);}
function contractsOf(cid){return [...S.contracts.entries()].filter(([,x])=>x.clientId===cid).sort((a,b)=>(b[1].start||"").localeCompare(a[1].start||""));}
function contractLine(cid){
  const cs=contractsOf(cid).filter(([,x])=>["run","soon","wait","over"].includes(cStatus(x).key));if(!cs.length)return"";
  const x=cs[0][1],st=cStatus(x);return `계약 ${x.done||0}/${x.total||0}건${st.dday?" · "+st.dday:""}`;
}
const won=n=>n?Number(n).toLocaleString("ko-KR")+"원":"–";
function renderContract(){
  const el=$("view-contract");if(!S.loadedC){el.innerHTML="";return;}
  const all=[...S.contracts.entries()].filter(([,x])=>S.clients.has(x.clientId));
  const live=all.filter(([,x])=>["run","soon","wait"].includes(cStatus(x).key));
  const left=live.reduce((a,[,x])=>a+Math.max(0,(x.total||0)-(x.done||0)),0);
  const soon=all.filter(([,x])=>cStatus(x).key==="soon").length;
  const amt=live.reduce((a,[,x])=>a+(Number(x.amount)||0),0);
  const counts={all:all.length};for(const [,x] of all){const k=cStatus(x).key;counts[k]=(counts[k]||0)+1;}
  const FILT=[["all","전체"],["run","진행 중"],["soon","종료 임박"],["over","기간 종료"],["done","발행 완료"],["wait","시작 전"]];
  const rows=all.filter(([,x])=>S.cf==="all"||cStatus(x).key===S.cf).sort((a,b)=>(a[1].end||"9").localeCompare(b[1].end||"9"));
  const t=today(),plus3=(()=>{const d=new Date();d.setMonth(d.getMonth()+3);return ymd(d);})();
  el.innerHTML=`<div class="stack">
    <div class="hero"><div><div class="eyebrow">Contracts</div><h1>계약 관리</h1><p>업체별 계약 기간과 발행 건수를 기록하고, 끝나 가는 계약을 먼저 챙기세요.</p></div></div>
    ${(()=>{const rl=renewList();if(!rl.length)return `<div class="renew ok"><b>연장 확인할 계약이 없어요</b><span>종료 2주 전부터 여기에 따로 떠요.</span></div>`;
      return `<div class="renew"><div class="renew-h"><b>연장 확인 필요 <span class="num">${rl.length}</span>건</b><span>종료 2주 전부터, 연장 계약을 넣기 전까지 여기에 떠요.</span></div><div class="renew-l">${rl.map(([id,x,dd])=>{const c=S.clients.get(x.clientId);
        return `<div class="rcard ${dd<0?"late":dd<=7?"hot":""}"><div class="rd num">${dd===0?"D-DAY":dd>0?"D-"+dd:"종료 "+(-dd)+"일 지남"}</div><button class="nm" data-open="${esc(x.clientId)}">${esc(c.name)}</button><div class="lbl num">${esc(x.end)} 종료 · 발행 ${x.done||0}/${x.total||0}건${x.amount?" · "+Math.round(x.amount/10000).toLocaleString("ko-KR")+"만원":""}</div><div class="row" style="gap:6px"><button class="btn small primary" data-renew="${esc(id)}">연장 계약 넣기</button><button class="btn small" data-aprenew="${esc(id)}">안내 문구 복사</button></div></div>`;}).join("")}</div></div>`;})()}
    <div class="kpis">
      ${kpi(ICON.biz,"t-accent","진행 중 계약",`${live.length}<small>건</small>`,`<span>전체 <b>${all.length}</b>건</span>`)}
      ${kpi(ICON.kw,"t-info","남은 발행",`${left}<small>건</small>`,`<span>진행 중 계약 기준</span>`)}
      ${kpi(ICON.chk,"t-warn","연장 확인",`${renewList().length}<small>건</small>`,`<span>종료 2주 전 ~ 종료 후 2주</span>`)}
      ${kpi(ICON.top,"t-good","진행 중 계약 금액",`${amt?Math.round(amt/10000).toLocaleString("ko-KR"):0}<small>만원</small>`,`<span>금액을 넣은 계약만 합산</span>`)}
    </div>
    <div class="panel qpanel">
      <div class="panel-h"><h2>계약 등록</h2><span class="sub">연장하면 새 계약으로 한 줄 더 넣으면 돼요.</span></div>
      <div class="panel-b"><form id="cform" class="cform">
        <label>업체<select id="cf-client">${sortedClients().map(([id,c])=>`<option value="${esc(id)}" ${id===S.sel?"selected":""}>${esc(c.name)}</option>`).join("")}</select></label>
        <label>시작일<input type="date" id="cf-start" value="${t}"></label>
        <label>종료일<input type="date" id="cf-end" value="${plus3}"></label>
        <label>계약 건수<input type="number" id="cf-total" min="1" inputmode="numeric" placeholder="예: 10"></label>
        <label>금액 (원)<input type="number" id="cf-amount" min="0" inputmode="numeric" placeholder="선택"></label>
        <label class="wide">메모<input type="text" id="cf-memo" placeholder="예: 월 2건, 다이어트 위주"></label>
        <button class="btn primary" type="submit">계약 등록</button>
      </form></div>
    </div>
    <div class="panel">
      <div class="panel-h"><h2>계약 목록 <span class="cnt">${all.length}</span></h2><span class="sub">칸을 고치면 바로 저장돼요. 종료일이 가까운 순서예요.</span></div>
      <div class="toolbar"><div class="chips" role="group" aria-label="계약 거르기">${FILT.map(([v,l])=>`<button data-cfilter="${v}" aria-pressed="${S.cf===v}">${l}<span>${counts[v]||0}</span></button>`).join("")}</div></div>
      <div class="tablewrap"><table class="ctable"><thead><tr><th>업체</th><th>상태</th><th>기간</th><th>발행 진행</th><th>금액 (원)</th><th>메모</th><th></th></tr></thead><tbody>
      ${rows.length?rows.map(([id,x])=>{const c=S.clients.get(x.clientId),st=cStatus(x),p=x.total?Math.min(100,Math.round((x.done||0)/x.total*100)):0,cf=S.confirm==="ct:"+id;
        return `<tr data-cid="${esc(id)}">
          <td><div class="who"><button class="nm" data-open="${esc(x.clientId)}">${esc(c.name)}</button></div></td>
          <td><span class="pill plain ${st.tone}">${st.label}</span>${st.dday?`<div class="lbl num" style="margin-top:3px">${st.dday}</div>`:""}</td>
          <td><div class="dates"><input type="date" id="ct-start-${esc(id)}" data-cfield="start" value="${esc(x.start||"")}" aria-label="시작일"><span>~</span><input type="date" id="ct-end-${esc(id)}" data-cfield="end" value="${esc(x.end||"")}" aria-label="종료일"></div></td>
          <td><div class="prog"><div class="row"><button class="btn small" data-cstep="-1" aria-label="발행 1건 빼기">−</button><span class="num"><b>${x.done||0}</b> / <input type="number" id="ct-total-${esc(id)}" data-cfield="total" min="0" value="${x.total||""}" aria-label="계약 건수" class="tot">건</span><button class="btn small" data-cstep="1" aria-label="발행 1건 더하기">+1</button></div><div class="bar"><i style="width:${p}%"></i></div></div></td>
          <td><input type="number" id="ct-amount-${esc(id)}" data-cfield="amount" min="0" value="${x.amount||""}" placeholder="–" aria-label="금액" class="amt"></td>
          <td><input type="text" id="ct-memo-${esc(id)}" data-cfield="memo" value="${esc(x.memo||"")}" placeholder="메모" aria-label="메모"></td>
          <td>${cf?`<span class="confirm">지울까요? <button class="btn small danger" data-act="delct-yes">삭제</button><button class="btn small" data-act="cancel">취소</button></span>`:`<button class="x" data-act="delct" aria-label="계약 삭제">×</button>`}</td>
        </tr>`;}).join(""):`<tr><td colspan="7" class="ct-empty"><strong>${all.length?"조건에 맞는 계약이 없어요":"등록된 계약이 없어요"}</strong>${all.length?"":"위 '계약 등록' 칸에서 첫 계약을 넣어 주세요."}</td></tr>`}
      </tbody></table></div>
    </div>
  </div>`;
}

/* ---------- posts ---------- */
function blogIdOf(url){const m=String(url||"").match(/blog\.naver\.com\/([A-Za-z0-9_-]+)/);return m?m[1]:"";}
function blogLabel(id){return id?(S.blogNames[id]?`${S.blogNames[id]} (${id})`:id):"–";}
function postOk(p){return !p.auto||p.by==="thumb";}
function renderPosts(){
  const el=$("view-posts");if(!S.loadedC){el.innerHTML="";return;}
  const t=today();
  const all=[...S.posts.entries()].filter(([,p])=>S.clients.has(p.clientId)&&postOk(p)).sort((a,b)=>(b[1].date||"").localeCompare(a[1].date||"")||(b[1].createdAt||0)-(a[1].createdAt||0));
  const rows=all.filter(([,p])=>(!S.pf.cid||p.clientId===S.pf.cid)&&(!S.pf.blog||p.blog===S.pf.blog)&&(!S.pf.src||(S.pf.src==="thumb"?p.by==="thumb":p.by!=="thumb")));const nTh=all.filter(([,p])=>p.by==="thumb").length;
  const pc=(S.pf.cid_form&&S.clients.has(S.pf.cid_form)?S.pf.cid_form:null)||S.pf.cid||S.sel||sortedClients()[0]?.[0];
  const byBlog={};for(const [,p] of all)byBlog[p.blog||""]=(byBlog[p.blog||""]||0)+1;
  el.innerHTML=`<div class="stack">
    <div class="hero"><div><div class="eyebrow">Post log</div><h1>발행 기록</h1><p>순위 확인 때 우리 썸네일이 쓰인 글을 찾으면 발행한 글로 저절로 들어와요. 직접 등록한 글도 함께 보여요.</p></div></div>
    <div class="panel">
      <div class="panel-h"><h2>내 블로그 <span class="cnt">${S.blogs.length}</span></h2><span class="sub">포스팅을 발행하는 네이버 블로그예요. 이름은 보고서 담당 칸에도 쓸 수 있어요.</span></div>
      <div class="panel-b">
        <form id="blogf" class="row"><input type="text" id="blogin" class="grow" placeholder="블로그 주소나 아이디 (예: blog.naver.com/harfangek3)" aria-label="블로그 주소나 아이디"><input type="text" id="blogname" placeholder="이름 (선택, 예: 하니탑)" aria-label="블로그 이름" style="width:180px"><button class="btn primary" type="submit">블로그 추가</button></form>
        <div class="blogs">${S.blogs.length?S.blogs.map(b=>`<div class="blogc"><div><b>${esc(S.blogNames[b]||b)}</b><span class="lbl">${esc(b)} · 발행 ${byBlog[b]||0}건</span></div><a class="link" href="https://blog.naver.com/${esc(b)}" target="_blank" rel="noopener">열기 ↗</a><button class="x" data-rmblog="${esc(b)}" aria-label="${esc(b)} 삭제">×</button></div>`).join(""):'<span class="lbl">아직 등록한 블로그가 없어요.</span>'}</div>
      </div>
    </div>
    <div class="panel">
      <div class="panel-h"><h2>내 카페 <span class="cnt">${S.cafes.length}</span></h2><span class="sub">여기 넣은 네이버 카페 글도 내 글로 쳐서 통합검색 순위를 찾아요.</span></div>
      <div class="panel-b">
        <form id="cafef" class="row"><input type="text" id="cafein" class="grow" placeholder="카페 주소나 아이디 (예: cafe.naver.com/mycafe)" aria-label="카페 주소나 아이디"><input type="text" id="cafename" placeholder="이름 (선택)" aria-label="카페 이름" style="width:180px"><button class="btn primary" type="submit">카페 추가</button></form>
        <div class="blogs">${S.cafes.length?S.cafes.map(b=>`<div class="blogc"><div><b>${esc(S.cafeNames[b]||b)}</b><span class="lbl">${esc(b)}</span></div><a class="link" href="https://cafe.naver.com/${esc(b)}" target="_blank" rel="noopener">열기 ↗</a><button class="x" data-rmcafe="${esc(b)}" aria-label="${esc(b)} 삭제">×</button></div>`).join(""):'<span class="lbl">아직 등록한 카페가 없어요.</span>'}</div>
      </div>
    </div>
    <div class="panel qpanel">
      <div class="panel-h"><h2>발행한 글 등록</h2><span class="sub">글 주소를 넣으면 블로그는 자동으로 골라져요.</span></div>
      <div class="panel-b"><form id="pform" class="cform">
        <label>발행일<input type="date" id="pf-date" value="${t}"></label>
        <label>업체<select id="pf-client">${sortedClients().map(([id,c])=>`<option value="${esc(id)}" ${id===pc?"selected":""}>${esc(c.name)}</option>`).join("")}</select></label>
        <label>키워드<input type="text" id="pf-kw" list="pf-kwlist" placeholder="고르거나 새로 입력"><datalist id="pf-kwlist">${kwsOf(pc).map(([,k])=>`<option value="${esc(k.keyword)}"></option>`).join("")}</datalist></label>
        <label class="wide">글 주소<input type="url" id="pf-url" placeholder="https://blog.naver.com/아이디/글번호"></label>
        <label>블로그<select id="pf-blog"><option value="">주소에서 자동</option>${S.blogs.map(b=>`<option value="${esc(b)}">${esc(blogLabel(b))}</option>`).join("")}</select></label>
        <label class="chk" style="flex-direction:row;align-items:center;color:var(--fg)"><input type="checkbox" id="pf-plus" ${activeContract(pc)?"checked":"disabled"}> 계약 발행 +1</label>
        <button class="btn primary" type="submit">글 등록</button>
      </form></div>
    </div>
    <div class="panel">
      <div class="panel-h"><h2>발행한 글 <span class="cnt">${all.length}</span></h2><span class="sub">썸네일로 확인된 글 ${nTh}개 · 직접 등록 ${all.length-nTh}개. 순위를 넣으면 이 글과 해당 키워드에 함께 기록돼요.</span></div>
      <div class="toolbar"><div class="tools">
        <select id="pf-fc" aria-label="업체로 거르기"><option value="">전체 업체</option>${sortedClients().map(([id,c])=>`<option value="${esc(id)}" ${id===S.pf.cid?"selected":""}>${esc(c.name)}</option>`).join("")}</select>
        <select id="pf-fs" aria-label="확인 방법으로 거르기"><option value="">전체</option><option value="thumb" ${S.pf.src==="thumb"?"selected":""}>썸네일로 확인된 글</option><option value="manual" ${S.pf.src==="manual"?"selected":""}>직접 등록한 글</option></select><select id="pf-fb" aria-label="블로그로 거르기"><option value="">전체 블로그</option>${[...new Set([...S.blogs,...Object.keys(byBlog).filter(Boolean)])].map(b=>`<option value="${esc(b)}" ${b===S.pf.blog?"selected":""}>${esc(blogLabel(b))}</option>`).join("")}</select>
      </div></div>
      <div class="tablewrap"><table class="bulk ptable"><thead><tr><th>발행일 · 업체</th><th>키워드 · 글</th><th>블로그탭</th><th>통합검색</th><th>순위 기록</th><th></th></tr></thead><tbody>
      ${rows.length?rows.slice(0,S.pf.lim||40).map(([id,p],i,arr)=>{const c=S.clients.get(p.clientId),h=histRows(p),cf=S.confirm==="post:"+id;const gh=(i===0||arr[i-1][1].date!==p.date)?`<tr class="pgrp"><td colspan="6"><b>${esc(p.date||"날짜 없음")}</b><span class="lbl">${agoText(p.date)} · ${rows.filter(([,x])=>x.date===p.date).length}건</span></td></tr>`:"";
        return gh+`<tr data-pid="${esc(id)}">
          <td><div class="num">${esc(p.date||"")}</div><div class="lbl">${esc(c.name)}</div>${p.by==="thumb"?`<span class="pill t-good" title="${esc(p.dateNote?"날짜는 "+p.dateNote+"이에요":"")}">썸네일 확인</span>`:`<span class="pill t-neutral">직접 등록</span>`}</td>
          <td><b>${esc(p.keyword||"")}</b><div class="lbl">${esc(blogLabel(p.blog))}${p.url?` · <a class="link" href="${esc(p.url)}" target="_blank" rel="noopener">글 ↗</a>`:""}</div></td>
          ${S.pf.edit===id||!p.auto?TABS.map(tb=>bulkCell(id,{...p,keyword:p.keyword||""},tb,t).replace('id="brin-','id="prin-')).join(""):TABS.map(tb=>{const l=latest(p,tb);return `<td><div class="row" style="gap:6px;flex-wrap:nowrap">${l?rankPill(l)+` <span class="lbl">${agoText(l.d)}</span>`:'<span class="lbl">기록 없음</span>'}${tb==="total"&&canWrite?`<button class="btn small ghost" data-pedit="${esc(id)}" title="순위 직접 넣기">✎</button>`:""}</div></td>`;}).join("")}
          <td>${h.length?`<details class="hist" id="phist-${esc(id)}"><summary>${h.length}일 기록</summary><ol><li class="hh"><span>날짜</span><span>블로그탭 · 통합</span></li>${h.map(([d,v])=>`<li><span class="num">${esc(d.slice(5))}</span><span>${rankPill(v.blog)} ${rankPill(v.total)}<button class="x" data-act="delprank" data-d="${esc(d)}" aria-label="${esc(d)} 기록 삭제">×</button></span></li>`).join("")}</ol></details>`:'<span class="lbl">기록 없음</span>'}</td>
          <td>${cf?`<span class="confirm">지울까요? <button class="btn small danger" data-act="delpost-yes">삭제</button><button class="btn small" data-act="cancel">취소</button></span>`:`<button class="x" data-act="delpost" aria-label="글 삭제">×</button>`}</td>
        </tr>`;}).join(""):`<tr><td colspan="6" class="ct-empty"><strong>${all.length?"조건에 맞는 글이 없어요":"등록된 글이 없어요"}</strong>${all.length?"":"위 '발행한 글 등록' 칸에서 발행한 글을 넣어 주세요."}</td></tr>`}
      </tbody></table></div>
      ${rows.length>(S.pf.lim||40)?`<div class="pmore"><button class="btn" data-pmore>더 보기 (${rows.length-(S.pf.lim||40)}건 남음)</button></div>`:""}
    </div>
  </div>`;
  const tbl=el.querySelector('.ptable');if(tbl)tbl.closest('.panel').insertAdjacentHTML('beforebegin',postStats(all));
}
async function recordPostRank(pid,r,tab){
  const p=S.posts.get(pid);if(!p)return;const d=today();
  const ranks=ranksOf(p,tab).filter(x=>x.d!==d);ranks.push({d,r});
  const ok=await write(()=>db.collection("posts").doc(pid).update({[FIELD[tab]]:ranks}),`${p.keyword} ${WHERE[tab]}: ${r==null?"미노출":r+"위"} 기록`);
  if(ok&&p.kwId&&S.real.has(p.kwId))await recordRank(p.kwId,r,tab);
}

/* ---------- report ---------- */
const RP={style:null,plus:false,paste:"",pmsg:"",cid:null,date:null,tab:"blog",picked:new Set(),rank:{},url:{},mgr:null,done:null,total:null,edited:false,showTpl:false};
function activeContract(cid){const cs=contractsOf(cid);return (cs.find(([,x])=>["run","soon","wait"].includes(cStatus(x).key))||cs[0]||[])[1]||null;}
function rpInit(cid){
  RP.cid=cid;RP.order=null;RP.picked=new Set();RP.rank={};RP.url={};RP.edited=false;
  RP.mgr=(S.report.managers||{})[cid]||(()=>{const p=[...S.posts.values()].filter(x=>x.clientId===cid&&S.blogNames[x.blog]).sort((a,b)=>(b.date||"").localeCompare(a.date||""))[0];return p&&S.blogNames[p.blog]||"";})();const ac=activeContract(cid);RP.done=ac?ac.done||0:"";RP.total=ac?ac.total||0:"";
  const t=today();for(const [id,k] of kwsOf(cid)){const l=latest(k,RP.tab),m=myRank(k,RP.tab);if(l&&l.d===t&&m&&m.pos.length)RP.picked.add(id);}
}
/* the report counts only posts on the registered blogs/cafes: positions saved with each check (mine/mu), or found in that day's top 10; null = not known */
function isMine(u){const m=/(blog|cafe)\.naver\.com\/([^/?#]+)\//.exec(u||"");return !!m&&(m[1]==="blog"?S.blogs:S.cafes).includes(m[2]);}
function myRank(k,tab){const l=latest(k,tab);if(!l)return null;if(Array.isArray(l.mine))return {pos:l.mine,url:l.mu||""};const tp=k.top&&k.top.d===l.d&&k.top[tab];if(!tp)return null;const h=tp.filter(e=>isMine(e.url));return {pos:h.map(e=>e.pos),url:h[0]?h[0].url:""};}
/* 보고 순위: 등록 블로그·카페 글(mine)이 없으면 썸네일로 찾은 업체 글(top의 ours, 없으면 기록된 순위)을 쓴다. 간단 틀은 가장 높은 순위 하나와 그 글 주소만 */
function rpMy(k,tab){const m=myRank(k,tab);if(m&&m.pos.length)return m;const l=latest(k,tab);if(!l)return m;
  const tp=k.top&&k.top.d===l.d&&k.top[tab];const o=tp?tp.filter(e=>e.ours):[];if(o.length)return {pos:o.map(e=>e.pos),url:o[0].url||""};
  const all=Array.isArray(l.all)&&l.all.length?l.all:l.r!=null?[l.r]:[];return all.length?{pos:all,url:k.postUrl||""}:m;}
function rpPos(m){return RP.style==="simple"||rpStyle()==="simple"?m.pos.slice(0,1):m.pos;}
/* 키워드로 한 번에: 고른 탭에 내 글이 없으면 다른 탭(블로그/통합) 순위를 쓴다 */
function rpTab(k){if(!RP.plus&&RP.style!=="simple")return RP.tab;const m=rpMy(k,RP.tab);if(m&&m.pos.length)return RP.tab;const o=RP.tab==="blog"?"total":"blog",m2=rpMy(k,o);return m2&&m2.pos.length?o:RP.tab;}
function rpRank(id,k){if(id in RP.rank)return RP.rank[id];const m=rpMy(k,rpTab(k));if(m)return m.pos.length?rpPos(m).join(", "):"미노출";const l=latest(k,RP.tab);return l&&l.r==null?"미노출":"";}
function rpUrl(id,k){if(id in RP.url)return RP.url[id];const m=rpMy(k,rpTab(k));return m&&m.url||k.postUrl||"";}
function fill(tpl,m){return tpl.replace(/\{(날짜|업체|담당|발행0|발행|계약|키워드|순위|링크)\}/g,(_,key)=>m[key]??"");}
function rpPicked(){const o=RP.order||[];return kwsOf(RP.cid).filter(([id])=>RP.picked.has(id)).sort((a,b)=>{const i=o.indexOf(a[0]),j=o.indexOf(b[0]);return (i<0?1e9:i)-(j<0?1e9:j);});}
function rpDone(){return RP.plus&&RP.done!==""?(+RP.done||0)+RP.picked.size:RP.done;}
/* 키워드를 여러 개 붙여 넣으면: 가장 많이 맞는 업체를 고르고 그 키워드들만 체크, 간단 틀 + 키워드 수만큼 발행 더하기 */
function rpPaste(txt){const ws=[...new Set(String(txt||"").split(/[,\n]/).map(x=>x.trim()).filter(Boolean))];if(!ws.length){RP.pmsg="키워드를 붙여 넣어 주세요";return false;}
  const hit=new Map();const miss=[];for(const w of ws){const n=nz(w);const f=[...S.real.entries()].filter(([,k])=>nz(k.keyword)===n);if(!f.length){miss.push(w);continue;}for(const [id,k] of f){if(!hit.has(k.clientId))hit.set(k.clientId,[]);hit.get(k.clientId).push(id);}}
  if(!hit.size){RP.pmsg=`등록된 키워드를 찾지 못했어요: ${miss.join(", ")}`;return false;}
  const [cid,ids]=[...hit.entries()].sort((a,b)=>b[1].length-a[1].length)[0];const others=[...hit.keys()].filter(x=>x!==cid).map(x=>(S.clients.get(x)||{}).name).filter(Boolean);
  RP.tab="total";rpInit(cid);RP.picked=new Set(ids);RP.order=ids;RP.style="simple";RP.plus=true;RP.edited=false;
  RP.pmsg=`${(S.clients.get(cid)||{}).name} 키워드 ${ids.length}개를 골랐어요.`+(miss.length?` 등록 안 된 키워드: ${miss.join(", ")}.`:"")+(others.length?` 다른 업체 키워드도 있어요(${others.join(", ")}). 그 업체는 업체를 바꿔서 한 번 더 넣어 주세요.`:"");return true;}
function rpText(){
  const c=S.clients.get(RP.cid);if(!c)return"";
  const [y,mo,d]=(RP.date||today()).split("-");
  const T=curTpl(),head=fill(T.head,{날짜:`${mo}/${d}`,업체:c.name,담당:RP.mgr,발행:rpDone(),발행0:rpDone()===""?"":String(rpDone()).padStart(2,"0"),계약:RP.total}).replace(/__+/g,"_");
  const lines=rpPicked().map(([id,k])=>{const r=rpRank(id,k).trim();
    return fill(T.line,{키워드:k.keyword,순위:r===""?"":/^[\d, ]+$/.test(r)?r+"위":r,링크:rpUrl(id,k)}).replace(/_\n/,"\n").replace(/ \n/,"\n").replace(/\n$/,"");});
  return head+(lines.length?(T.gap??"\n\n")+lines.join("\n\n"):"");
}
function renderReport(){
  const el=$("view-report");if(!S.loadedC||!S.loadedK){el.innerHTML="";return;}
  if(!RP.cid||!S.clients.has(RP.cid))rpInit(S.sel&&S.clients.has(S.sel)?S.sel:sortedClients()[0]?.[0]);
  if(!RP.date)RP.date=today();
  const c=S.clients.get(RP.cid),kws=kwsOf(RP.cid);
  el.innerHTML=`<div class="stack">
    <div class="hero"><div><div class="eyebrow">Client report</div><h1>보고서 작성</h1><p>업체와 보고할 키워드를 고르면 보고 문구가 만들어져요. 복사해서 카톡에 붙여 넣으면 돼요.</p></div></div>
    <div class="rp-grid">
      <div class="stack">
        <div class="panel qpanel"><div class="panel-h"><h2>키워드로 한 번에</h2><span class="sub">한 줄에 하나씩 붙여 넣으면 업체·키워드가 자동으로 골라져요</span></div><div class="panel-b stack" style="gap:8px">
          <textarea id="rp-paste" rows="4" style="width:100%;resize:vertical" placeholder="예:
봉담교통사고한방병원
호매실동교통사고입원
권선구교통사고한방병원">${esc(RP.paste)}</textarea>
          <div class="row"><button class="btn primary" data-rpact="paste">키워드 고르기</button><button class="btn" data-rpact="both" title="보고 문구를 복사하고 캡처 ZIP을 같이 받아요">문구 복사 + 캡처 받기</button></div>
          ${RP.pmsg?`<p class="hint">${esc(RP.pmsg)}</p>`:`<p class="hint">붙여 넣고 날짜를 맞춘 뒤 "문구 복사 + 캡처 받기"만 눌러도 돼요. 발행 건수는 키워드 개수만큼 더해서 넣어져요.</p>`}
        </div></div>
        <div class="panel"><div class="panel-h"><h2>기본 정보</h2></div><div class="panel-b"><div class="cform">
          <label>업체<select id="rp-client">${sortedClients().map(([id,x])=>`<option value="${esc(id)}" ${id===RP.cid?"selected":""}>${esc(x.name)}</option>`).join("")}</select></label>
          <label>날짜<input type="date" id="rp-date" value="${esc(RP.date)}"></label>
          <label>담당 (업체별로 기억해요)<input type="text" id="rp-mgr" value="${esc(RP.mgr)}" placeholder="예: 하니탑"></label>
          <label>발행 / 계약 건수<span class="row" style="flex-wrap:nowrap"><input type="number" id="rp-done" value="${esc(RP.done)}" min="0" style="width:70px">/<input type="number" id="rp-total" value="${esc(RP.total)}" min="0" style="width:70px"></span></label>
          <label class="chk" style="height:auto"><input type="checkbox" id="rp-plus" ${RP.plus?"checked":""}>고른 키워드 수만큼 발행 더하기 (${esc(RP.done===""?"-":RP.done)} + ${RP.picked.size} = ${esc(rpDone()===""?"-":rpDone())})</label>
        </div><p class="hint" style="margin-top:8px">발행/계약 건수는 계약 관리에 등록된 진행 중 계약에서 가져와요.${activeContract(RP.cid)?` <button class="btn small" data-rpstep="1">계약에 발행 +${RP.plus?Math.max(1,RP.picked.size):1} 반영</button>`:""}</p></div></div>
        <div class="panel"><div class="panel-h"><h2>보고할 키워드 <span class="cnt">${RP.picked.size}</span></h2>
          <div class="seg" role="group" aria-label="순위 기준">${TABS.map(tb=>`<button data-rptab="${tb}" aria-pressed="${RP.tab===tb}">${WHERE[tb]} 순위</button>`).join("")}</div><span class="lbl">순위는 썸네일로 찾은 우리 업체 글 기준이에요</span></div>
          <div class="panel-b">${kws.length?`<ul class="rp-list">${kws.map(([id,k])=>`<li class="${RP.picked.has(id)?"on":""}">
            <label class="chk"><input type="checkbox" data-rppick="${esc(id)}" ${RP.picked.has(id)?"checked":""}><b>${esc(k.keyword)}</b></label>
            <input type="text" id="rp-rank-${esc(id)}" data-rprank="${esc(id)}" value="${esc(rpRank(id,k))}" placeholder="순위" aria-label="순위" class="rp-r">
            <input type="url" id="rp-url-${esc(id)}" data-rpurl="${esc(id)}" value="${esc(rpUrl(id,k))}" placeholder="포스팅 주소" aria-label="포스팅 주소" class="rp-u">
          </li>`).join("")}</ul><p class="hint" style="margin-top:8px">순위는 최근 기록에서 가져와요. 칸에서 고칠 수 있고, 포스팅 주소를 고치면 키워드에도 저장돼요.</p>`:`<p class="empty-mini">${esc(c?c.name:"")}에 등록된 키워드가 없어요.</p>`}</div></div>
      </div>
      <div class="stack">
        <div class="panel rp-out"><div class="panel-h"><h2>보고 문구</h2><div class="row"><button class="btn small ghost" data-rpact="reset">다시 만들기</button><button class="btn small" data-rpact="zip" title="고른 키워드의 빨간 네모 캡처를 한 번에 받아요">캡처 받기</button><button class="btn primary" data-rpact="copy">복사하기</button></div></div>
          <div class="panel-b"><textarea id="rp-text" aria-label="보고 문구">${esc(RP.edited&&RP.text!=null?RP.text:rpText())}</textarea>
          <p class="hint">여기서 직접 고친 뒤 복사해도 돼요. 왼쪽을 바꾸면 다시 만들어져요. "캡처 받기"를 누르면 고른 키워드의 빨간 네모 캡처를 ZIP으로 받아서 카톡에 같이 보낼 수 있어요.</p></div></div>
        <div class="panel"><div class="panel-h" style="${RP.showTpl?"":"padding-bottom:16px"}"><h2>문구 틀</h2><div class="seg" role="group" aria-label="문구 틀 고르기">${[...Object.entries(TPLS).map(([k,v])=>[k,v.name]),...(S.report.head?[["mine","내 틀"]]:[])].map(([k,n])=>`<button data-rpstyle="${k}" aria-pressed="${rpStyle()===k}">${n}</button>`).join("")}</div><button class="btn small ghost" data-rpact="tpl">${RP.showTpl?"접기":"틀 바꾸기"}</button></div>
          ${RP.showTpl?`<div class="panel-b stack" style="gap:10px">
            <p class="hint">쓸 수 있는 칸: {날짜} {업체} {담당} {발행} {발행0}(09처럼 두 자리) {계약} / 키워드마다 {키워드} {순위} {링크}</p>
            <label class="lbl">머리말<textarea id="rp-head" rows="4">${esc(curTpl().head)}</textarea></label>
            <label class="lbl">키워드 한 줄<textarea id="rp-line" rows="2">${esc(curTpl().line)}</textarea></label>
            <div class="row"><button class="btn small primary" data-rpact="savetpl">틀 저장</button><button class="btn small ghost" data-rpact="deftpl">처음 틀로 되돌리기</button></div>
          </div>`:""}</div>
      </div>
    </div>
  </div>`;
}
function rpRefresh(){const ta=$("rp-text");if(ta){RP.edited=false;ta.value=rpText();}}

/* ---------- bulk ---------- */
let onlyTodo=true;
function bulkCell(id,k,tb,t){
  const l=latest(k,tb),done=l&&l.d===t;
  return `<td data-tab="${tb}" class="bc ${done?"done":""}"><div class="bcell">
    <div class="row"><a class="link" href="${naverUrl(k.keyword,tb)}" target="_blank" rel="noopener">보기 ↗</a>${l?`${rankPill(l)} <span class="lbl">${agoText(l.d)}</span>`:'<span class="lbl">기록 없음</span>'}</div>
    <div class="row"><input class="rin num" id="brin-${tb}-${esc(id)}" type="number" min="1" max="999" inputmode="numeric" placeholder="${done&&l.r!=null?l.r:"순위"}" aria-label="${esc(k.keyword)} ${WHERE[tb]} 오늘 순위"><button class="btn small primary" data-act="rank">기록</button><button class="btn small" data-act="none">미노출</button></div>
  </div></td>`;
}
function renderBulk(){
  const el=$("view-bulk");if(!(S.loadedC&&S.loadedK)){el.innerHTML="";return;}
  const t=today(),sm=summary(),tot=sm.done+sm.todo,p=tot?Math.round(sm.done/tot*100):0;
  let rows="",n=0;
  for(const [cid,c] of sortedClients()){if(!active(c))continue;
    const ks=kwsOf(cid).filter(([,k])=>k.stage!=="보류"&&(!onlyTodo||!doneToday(k)));if(!ks.length)continue;
    rows+=`<tr class="grp"><td colspan="3">${esc(c.name)}</td></tr>`;
    for(const [id,k] of ks){n++;
      rows+=`<tr data-kid="${esc(id)}"><td class="kwn">${esc(k.keyword)}</td>${TABS.map(tb=>bulkCell(id,k,tb,t)).join("")}</tr>`;}}
  el.innerHTML=`<div class="stack">
    <div class="hero"><div><div class="eyebrow">Daily rank check</div><h1>오늘 순위 입력</h1><p>키워드마다 블로그탭과 통합검색을 각각 '보기'로 열어 업체 글 위치를 확인하고 숫자를 넣으세요. 통합검색은 광고와 홈페이지를 빼고 블로그·카페 글만 세요. Enter를 누르면 다음 칸으로 넘어가요.</p></div></div>
    <div class="panel"><div class="panel-b bulk-top">
      <div class="progress-big"><div class="lbls"><span>오늘 확인 진행률 (두 탭 모두 기록한 키워드)</span><span><b>${sm.done}</b> / ${tot}개 · ${p}%</span></div><div class="bar"><i style="width:${p}%"></i></div></div>
      <label class="chk"><input type="checkbox" id="onlytodo" ${onlyTodo?"checked":""}> 오늘 다 확인한 키워드 숨기기</label>
    </div>
    <div class="tablewrap"><table class="bulk"><thead><tr><th>키워드</th><th>블로그탭</th><th>통합검색 <span class="rule">광고·사이트·플레이스·뉴스·영상 빼고 블로그·카페 글만 세기</span></th></tr></thead>
    <tbody>${n?rows:`<tr><td colspan="3" class="ct-empty"><strong>${K().size?"오늘 확인할 키워드를 모두 기록했어요":"등록된 키워드가 없어요"}</strong>${K().size?"수고하셨어요.":"대시보드의 키워드 입력 칸에서 먼저 추가해 주세요."}</td></tr>`}</tbody></table></div></div>
  </div>`;
}

/* ---------- render scheduling (keeps typing and clicks intact) ---------- */
let pointerDown=false,pending=false;
document.addEventListener("pointerdown",()=>{pointerDown=true;},true);
const up=()=>{pointerDown=false;if(pending)setTimeout(render,40);};
document.addEventListener("pointerup",up,true);document.addEventListener("pointercancel",up,true);
/* ---------- 분석 (insight) ---------- */
const INS={kw:null};
function bestRank(k,tb){const l=latest(k,tb);return l&&l.r!=null?l.r:null;}
function changeList(){const out={top:[],up:[],down:[],gone:[],fresh:[],skipped:0};let last="";
  for(const [id,k] of K()){const c=S.clients.get(k.clientId);if(!c||!active(c))continue;
    for(const tb of TABS){const l=latest(k,tb),p=prevOf(k,tb);if(!l)continue;if(l.d>last)last=l.d;if(!p)continue;
      // compare only checks made under the same rule (thumbnail / name / no thumbnail); a rule change is not a real move
      if((l.by||"name")!==(p.by||"name")){out.skipped++;continue;}
      const it={id,k,c,tb,l,p,a:p.r==null?"미노출":p.r+"위",b:l.r==null?"미노출":rks(l)+"위"};
      if(l.r!=null&&l.r<=3&&(p.r==null||p.r>3))out.top.push(it);
      else if(l.r==null&&p.r!=null)out.gone.push(it);
      else if(l.r!=null&&p.r==null)out.fresh.push(it);
      else if(l.r!=null&&p.r!=null&&p.r-l.r>=3)out.up.push(it);
      else if(l.r!=null&&p.r!=null&&l.r-p.r>=3)out.down.push(it);}}
  return {...out,last};}
function chgRows(list){return list.length?`<ul class="ilist">${list.slice(0,12).map(x=>`<li><span class="lbl">${esc(x.c.name)}</span><b>${esc(x.k.keyword)}</b><span class="lbl">${WHERE[x.tb]}</span><span>${x.a} → <b>${x.b}</b></span>${camBtn(x.id,x.k,x.tb)}</li>`).join("")}${list.length>12?`<li class="lbl">외 ${list.length-12}개</li>`:""}</ul>`:`<p class="empty-mini">없어요</p>`;}
function noThumbClients(){return sortedClients().filter(([cid,c])=>active(c)&&kwsOf(cid).length&&!thumbsOf(cid).length);}
function perfRows(){return sortedClients().filter(([cid,c])=>active(c)&&(kwsOf(cid).length||contractsOf(cid).length)).map(([cid,c])=>{
  const ks=kwsOf(cid),ac=activeContract(cid),x=ac&&ac[1]?ac[1]:ac;const total=x?x.total||0:0,done=x?x.done||0:0;
  let top10=0,on=0;for(const [,k] of ks){const b=bestOf(k);if(b<=10)top10++;if(isOn(k))on++;}
  const st=x?cStatus(x):null;const conf=[...S.posts.values()].filter(p=>p.clientId===cid&&postOk(p)&&(!x||((!x.start||(p.date||"")>=x.start)&&(!x.end||(p.date||"")<=x.end)))).length;return {cid,c,total,done,kw:ks.length,top10,on,st,end:x?x.end:"",conf};});}
function bigram(s){s=nz(s);const o=new Set();for(let i=0;i<s.length-1;i++)o.add(s.slice(i,i+2));return o;}
function reuseList(){const out=[];
  for(const [cid,c] of sortedClients()){if(!active(c))continue;const ks=kwsOf(cid);
    const good=ks.filter(([,k])=>bestOf(k)<=10&&k.postUrl&&/^https?:/.test(k.postUrl));if(!good.length)continue;
    for(const [id,k] of ks){if(isOn(k)||!TABS.some(tb=>latest(k,tb)))continue;const a=bigram(k.keyword);
      const sc=good.filter(([gid])=>gid!==id).map(([gid,g])=>{const b=bigram(g.keyword);let n=0;for(const x of a)if(b.has(x))n++;return {gid,g,s:n/Math.max(1,a.size+b.size-n),r:bestOf(g)};}).sort((x,y)=>y.s-x.s||x.r-y.r);
      if(sc.length)out.push({id,k,c,pick:sc.slice(0,2)});}}
  return out;}
function compAgg(){const m=new Map();let n=0;
  for(const [id,k] of K()){const c=S.clients.get(k.clientId);if(!c||!active(c)||!k.top)continue;
    for(const tb of TABS){const t=k.top[tb];if(!Array.isArray(t))continue;n++;const our=t.find(x=>x.ours);const lim=our?our.pos:t.length+1;
      for(const x of t){if(x.ours||x.pos>=lim||!x.author||!["blog","cafe"].includes(x.t))continue;const key=x.t+":"+x.author;const e=m.get(key)||{a:x.author,t:x.t,n:0,kws:new Set()};e.n++;e.kws.add(k.keyword);m.set(key,e);}}}
  return {n,list:[...m.values()].sort((a,b)=>b.n-a.n).slice(0,12)};}
const TNAME={blog:"블로그",cafe:"카페",kin:"지식iN",news:"뉴스",video:"영상",influencer:"인플루언서",post:"포스트",brand:"브랜드"};
function topTable(k,tb){const t=k.top&&k.top[tb];if(!Array.isArray(t)||!t.length)return `<p class="empty-mini">${WHERE[tb]} 기록이 아직 없어요. 다음 순위 확인부터 채워져요.</p>`;
  return `<table class="itab"><thead><tr><th>순위</th><th>종류</th><th>작성자</th><th>제목</th></tr></thead><tbody>${t.map(x=>`<tr class="${x.ours?"ours":""}"><td>${x.pos}</td><td>${TNAME[x.t]||esc(x.t)}</td><td>${esc(x.author||"–")}${x.ours?` <span class="pill plain t-good">우리 글</span>`:""}</td><td>${x.url?`<a href="${esc(x.url)}" target="_blank" rel="noopener">${esc(x.title||x.url)}</a>`:esc(x.title||"")}</td></tr>`).join("")}</tbody></table>`;}
function promoHist(){const rows=[];for(const [cid,c] of sortedClients())for(const [id,k] of kwsOf(cid))if(Array.isArray(k.promoLog)&&k.promoLog.length)rows.push({id,k,c});return rows;}
function renderInsight(){
  const el=$("view-insight");if(!S.loadedC||!S.loadedK){el.innerHTML="";return;}
  const ch=changeList(),nt=noThumbClients(),pf=perfRows(),ru=reuseList(),ca=compAgg(),ph=promoHist();
  const allK=[...K().entries()].filter(([,k])=>{const c=S.clients.get(k.clientId);return c&&active(c);});
  if(!INS.kw||!K().has(INS.kw))INS.kw=(allK.find(([,k])=>k.top)||allK[0]||[null])[0];
  const sk=INS.kw?K().get(INS.kw):null;
  el.innerHTML=`<div class="stack">
  <div class="hero"><div><div class="eyebrow">Insights</div><h1>분석</h1><p>순위 변동, 경쟁 글, 계약 성과, 판매 썸네일 기록을 한곳에서 봐요.</p></div></div>
  <div class="panel"><div class="panel-h"><h2>순위 변동 요약</h2><span class="sub">${ch.last?`최근 확인 ${esc(ch.last)} · 바로 전 확인과 비교${ch.skipped?` · 세는 기준(썸네일)이 바뀐 ${ch.skipped}건은 빼고 비교해요`:""}`:"아직 비교할 기록이 없어요"}</span></div>
    <div class="panel-b igrid">
      <div><h3 class="ih g">새로 1~3위 <span class="cnt">${ch.top.length}</span></h3>${chgRows(ch.top)}</div>
      <div><h3 class="ih b">3계단 넘게 떨어짐 <span class="cnt">${ch.down.length}</span></h3>${chgRows(ch.down)}</div>
      <div><h3 class="ih b">순위 밖으로 <span class="cnt">${ch.gone.length}</span></h3>${chgRows(ch.gone)}</div>
      <div><h3 class="ih g">새로 노출 <span class="cnt">${ch.fresh.length}</span></h3>${chgRows(ch.fresh)}</div>
      <div><h3 class="ih g">3계단 넘게 오름 <span class="cnt">${ch.up.length}</span></h3>${chgRows(ch.up)}</div>
    </div></div>
  <div class="panel"><div class="panel-h"><h2>썸네일 없는 업체 <span class="cnt">${nt.length}</span></h2><span class="sub">썸네일이 없으면 순위가 모두 미노출로 나와요.</span></div>
    <div class="panel-b">${nt.length?`<div class="chips2">${nt.map(([cid,c])=>`<button class="pill plain t-warn" data-thgo="${esc(cid)}">${esc(c.name)} · 키워드 ${kwsOf(cid).length}개 · 썸네일 올리기</button>`).join("")}</div>`:`<p class="empty-mini">모든 업체에 썸네일이 있어요.</p>`}</div></div>
  <div class="panel"><div class="panel-h"><h2>계약 대비 성과</h2><span class="sub">진행 중 계약 기준 · 10위 안 = 블로그탭이나 통합 중 더 높은 순위</span></div>
    <div class="tablewrap"><table class="itab"><thead><tr><th>업체</th><th>발행 / 계약</th><th title="썸네일로 찾았거나 직접 등록한 글 중 계약 기간 안에 들어온 글">확인된 글</th><th>키워드</th><th>노출</th><th>10위 안</th><th>계약 상태</th></tr></thead><tbody>${pf.map(r=>{const p=r.total?Math.round(r.done/r.total*100):null;return `<tr><td><button class="lnk" data-open="${esc(r.cid)}">${esc(r.c.name)}</button></td><td>${r.total?`${r.done}/${r.total} <span class="lbl">(${p}%)</span><div class="bar"><i style="width:${Math.min(100,p)}%"></i></div>`:`<span class="lbl">계약 없음</span>`}</td><td>${r.conf?`<b>${r.conf}</b><span class="lbl">건</span>`:'<span class="lbl">0</span>'}</td><td>${r.kw}</td><td>${r.on}${r.kw?` <span class="lbl">(${Math.round(r.on/r.kw*100)}%)</span>`:""}</td><td><b>${r.top10}</b>${r.kw?` <span class="lbl">(${Math.round(r.top10/r.kw*100)}%)</span>`:""}</td><td>${r.st?`<span class="pill plain ${r.st.tone||"t-neutral"}">${esc(r.st.label||r.st.key)}</span>${r.end?` <span class="lbl">~${esc(r.end)}</span>`:""}`:"–"}</td></tr>`;}).join("")}</tbody></table></div></div>
  <div class="panel"><div class="panel-h"><h2>경쟁 글</h2><span class="sub">우리 글보다 위에 있는 블로그·카페 (최근 확인 기준)</span></div>
    <div class="panel-b">${ca.list.length?`<p class="lbl" style="margin-bottom:6px">우리보다 자주 위에 있는 작성자</p><ul class="ilist">${ca.list.map(x=>`<li><b>${esc(x.a)}</b><span class="lbl">${TNAME[x.t]}</span><span>${x.n}번</span><span class="lbl">${esc([...x.kws].slice(0,3).join(", "))}${x.kws.size>3?` 외 ${x.kws.size-3}`:""}</span></li>`).join("")}</ul>`:`<p class="empty-mini">다음 순위 확인부터 키워드별 상위 10개 글이 쌓여요.</p>`}
      <div class="row" style="margin:14px 0 8px;flex-wrap:wrap"><label class="lbl">키워드 <select id="ins-kw">${sortedClients().filter(([,c])=>active(c)).map(([cid,c])=>`<optgroup label="${esc(c.name)}">${kwsOf(cid).map(([id,k])=>`<option value="${esc(id)}" ${id===INS.kw?"selected":""}>${esc(k.keyword)}${k.top?"":" (기록 없음)"}</option>`).join("")}</optgroup>`).join("")}</select></label>${sk&&sk.top?`<span class="lbl">${esc(sk.top.d||"")}</span>`:""}</div>
      ${sk?`<div class="igrid2"><div><h3 class="ih">통합검색 상위 10</h3>${topTable(sk,"total")}</div><div><h3 class="ih">블로그탭 상위 10</h3>${topTable(sk,"blog")}</div></div>`:""}
    </div></div>
  <div class="panel"><div class="panel-h"><h2>다시 쓸 글 추천 <span class="cnt">${ru.length}</span></h2><span class="sub">미노출 키워드마다, 같은 업체에서 비슷한 키워드로 10위 안에 든 글이에요. 그 글 구조로 다시 써 보세요.</span></div>
    <div class="panel-b">${ru.length?`<ul class="ilist">${ru.slice(0,30).map(x=>`<li><span class="lbl">${esc(x.c.name)}</span><b>${esc(x.k.keyword)}</b><span class="lbl">미노출 →</span>${x.pick.map(p=>`<a class="glink" href="${esc(p.g.postUrl)}" target="_blank" rel="noopener">${esc(p.g.keyword)} ${p.r}위 글↗</a>`).join(" ")}</li>`).join("")}${ru.length>30?`<li class="lbl">외 ${ru.length-30}개</li>`:""}</ul>`:`<p class="empty-mini">추천할 글이 없어요. 미노출 키워드가 없거나, 같은 업체에 10위 안 글이 아직 없어요.</p>`}</div></div>
  <div class="panel"><div class="panel-h"><h2>판매 썸네일 기록 <span class="cnt">${ph.length}</span></h2><span class="sub">키워드별로 판매 썸네일이 언제, 몇 위에, 얼마로 떴는지 쌓여요.</span></div>
    <div class="panel-b">${ph.length?`<ul class="ilist">${ph.map(({id,k,c})=>`<li class="col"><div><span class="lbl">${esc(c.name)}</span> <b>${esc(k.keyword)}</b></div><div class="phist">${[...k.promoLog].reverse().slice(0,10).map(e=>`<div class="pday"><span class="lbl">${esc(shortDate(e.d))}</span>${(e.items||[]).map(it=>`<span class="pit">${it.img?`<img data-pimg="${esc(it.img)}" alt="판매 썸네일">`:""}<span>${it.pos}위${it.price?` · <b>${esc(it.price)}</b>`:""}</span></span>`).join("")}</div>`).join("")}</div></li>`).join("")}</ul>`:`<p class="empty-mini">아직 기록이 없어요. 순위 확인 때 판매 썸네일이 보이면 여기에 쌓여요.</p>`}</div></div>
  </div>`;
  if(files)el.querySelectorAll("img[data-pimg]").forEach(async im=>{try{im.src=await shotURL(im.dataset.pimg);}catch(_){im.remove();}});
}
async function rpZip(){if(!downloads){toast("이 화면에서는 파일을 받을 수 없어요");return;}if(!files){toast("캡처 파일을 읽을 수 없어요");return;}
  const items=rpPicked().map(([id,k])=>{const tb0=rpTab(k),tb1=tb0==="blog"?"total":"blog";const tb=shotOf(k,tb0)?tb0:tb1,s=shotOf(k,tb);return s?{k,s,tb}:null;}).filter(Boolean);
  if(!items.length){toast("고른 키워드에 캡처가 없어요");return;}
  toast("캡처 모으는 중…");
  try{if(!window.JSZip)await new Promise((ok,no)=>{const s=document.createElement("script");s.src="https://cdnjs.cloudflare.com/ajax/libs/jszip/3.10.1/jszip.min.js";s.onload=ok;s.onerror=no;document.head.appendChild(s);});
    const c=S.clients.get(RP.cid)||{},z=new JSZip(),used=new Set();let n=0;
    for(const {k,s,tb} of items){try{const r=await files.read(s.path);let nm=`${k.keyword}_${WHERE[tb]}_${s.r!=null?s.r+"위":"캡처"}.png`.replace(/[\\/:*?"<>|\s]+/g,"_"),i=2;while(used.has(nm))nm=nm.replace(/(_\d+)?\.png$/,`_${i++}.png`);used.add(nm);z.file(nm,r.bytes);n++;}catch(_){}}
    if(!n){toast("캡처 파일을 불러오지 못했어요");return;}
    const blob=await z.generateAsync({type:"blob"});await downloads.save({filename:`캡처_${c.name||""}_${RP.date||today()}.zip`,data:blob});toast(`캡처 ${n}장을 내려받았어요`);return n;
  }catch(e){console.warn(e);toast("캡처를 묶지 못했어요");}}
function render(){
  if(pointerDown){pending=true;return;}pending=false;useMark();
  const a=document.activeElement,aid=a&&a.id,aval=a&&("value" in a)?a.value:null;
  let sel=null;try{sel=a&&a.selectionStart!=null?[a.selectionStart,a.selectionEnd]:null;}catch(e){}
  const openHist=[...document.querySelectorAll("details.hist[open]")].map(d=>d.id);
  renderSide(summary());
  $("demo").hidden=!isDemo();
  for(const v of VIEWS)$("view-"+v).hidden=S.view!==v;
  try{const w=$("vd-frame-wrap");if(w)w.hidden=S.view!=="video"||!VD.open;}catch(_){}
  if(S.view==="dash")renderDash();else if(S.view==="insight")renderInsight();else if(S.view==="client")renderClient();else if(S.view==="contract")renderContract();else if(S.view==="report")renderReport();else if(S.view==="posts")renderPosts();else if(S.view==="thumb")renderThumb();else if(S.view==="plan")renderPlan();else if(S.view==="draft")renderDraft();else if(S.view==="law")renderLaw();else if(S.view==="sched")renderSched();else if(S.view==="nkw")renderNk();else if(S.view==="ops")renderOps();else if(S.view==="video")renderVideo();else if(S.view==="blog")renderBlogImg();else renderBulk();
  openHist.forEach(id=>{const d=$(id);if(d)d.open=true;});
  if(aid){const n=$(aid);if(n&&n!==a){if(aval!=null&&n.tagName!=="SELECT")n.value=aval;n.focus();try{if(sel)n.setSelectionRange(sel[0],sel[1]);}catch(e){}}}
}
function go(v,cid){S.view=v;if(cid)S.sel=cid;S.confirm=null;try{localStorage.setItem("gs-view",v);if(S.sel)localStorage.setItem("gs-sel",S.sel);}catch(_){}render();window.scrollTo({top:0});}

/* ---------- actions ---------- */
async function recordRank(kid,r,tab){
  if(demoBlock())return;const k=K().get(kid);if(!k)return;const d=today();
  const ranks=ranksOf(k,tab).filter(x=>x.d!==d);ranks.push({d,r});
  const patch={[FIELD[tab]]:ranks};
  if(r!=null&&r<=30&&(k.stage==="발행 완료"||k.stage==="미노출"||!k.stage))patch.stage="노출 중";
  if(r==null&&k.stage==="노출 중")patch.stage="미노출";
  await write(()=>db.collection("keywords").doc(kid).update(patch),`${k.keyword} ${WHERE[tab]}: ${r==null?"미노출":r+"위"} 기록`);
}
function autoAt(){const a=S.auto&&S.auto.at;const t=a?new Date(a).getTime():NaN;return Number.isFinite(t)?t:0;}
/* 화면에 보이는 시각: 끝난 확인은 끝난 시각(doneAt), 진행 중이면 요청 시각 */
function autoShownAt(){const a=S.auto;if(a&&(a.state==="done"||a.ok)&&a.doneAt){const t=new Date(a.doneAt).getTime();if(Number.isFinite(t))return t;}return autoAt();}
/* 업체마다 따로 확인을 걸 수 있게: 이 브라우저에서 보낸 요청을 업체별로 기억하고(PEND), 그 업체 확인이 끝나면 푼다. 전체 확인 중에는 모두 잠근다 */
const PEND=(()=>{try{return JSON.parse(localStorage.getItem("gs-pend")||"{}")||{};}catch(_){return {};}})();
function pendSave(){try{localStorage.setItem("gs-pend",JSON.stringify(PEND));}catch(_){}}
function pendOn(k){const t=PEND[k]?new Date(PEND[k]).getTime():0;return t>0&&Date.now()-t<20*60e3;}
function pendSync(){const a=S.auto;if(!a||!(a.state==="done"||a.state==="error"||a.ok))return;const k=a.scope||"ALL",t=new Date(a.doneAt||a.at||0).getTime();
  if(PEND[k]&&t>=new Date(PEND[k]).getTime()-1000){delete PEND[k];if(k==="ALL")for(const x in PEND)delete PEND[x];pendSave();}}
function busyFor(cid){if(pendOn("ALL")||(cid&&pendOn(cid)))return true;return autoBusy()&&(!S.auto.scope||S.auto.scope===cid);}
/* 새 키워드는 넣자마자 그 키워드만 순위 확인. 그 업체가 확인 중이면 기다렸다가(AUTOQ) 끝나는 대로 보낸다 */
const AUTOQ=(()=>{try{return JSON.parse(localStorage.getItem("gs-autoq")||"{}")||{};}catch(_){return {};}})();
function autoqSave(){try{localStorage.setItem("gs-autoq",JSON.stringify(AUTOQ));}catch(_){}}
function autoNew(cid,ids){ids=(ids||[]).filter(Boolean);if(!cid||!ids.length||!canWrite||S.limited)return;
  if(busyFor(cid)){AUTOQ[cid]=[...new Set([...(AUTOQ[cid]||[]),...ids])];autoqSave();setTimeout(()=>toast(`지금 확인이 끝나면 새 키워드 ${AUTOQ[cid].length}개 순위를 바로 확인해요`),1800);return;}
  setTimeout(()=>autoCheck(cid,null,ids),600);}
function autoqRun(){for(const cid of Object.keys(AUTOQ)){if(busyFor(cid))continue;const ids=(AUTOQ[cid]||[]).filter(id=>S.real.has(id));delete AUTOQ[cid];autoqSave();if(ids.length){autoCheck(cid,null,ids);return;}}}
function busyAny(){return autoBusy()||Object.keys(PEND).some(pendOn);}
function bz(cid){const b=cid?busyFor(cid):busyAny();if(!b)return "";return `disabled title="${cid?"이 업체 순위 확인이 진행 중이에요. 다른 업체는 지금 눌러도 돼요":"순위 확인이 진행 중이에요. 끝나면 다시 누를 수 있어요"}"`;}
function autoBusy(){const a=S.auto;return !!a&&(a.state==="requested"||a.state==="running")&&Date.now()-autoAt()<15*60e3;}
function autoLine(){const a=S.auto&&(S.auto.state||S.auto.ok!=null)?S.auto:null;if(!a)return `<div class="autoline">지금 순위 자동 확인을 누르면 키워드마다 해당 업체 글이 블로그탭·통합검색 몇 위인지 찾아서 기록해요.</div>`;
  const t=autoShownAt()?new Date(autoShownAt()).toLocaleString("ko-KR",{month:"numeric",day:"numeric",hour:"2-digit",minute:"2-digit"}):"";
  if(autoBusy())return `<div class="autoline busy">${a.scopeName?esc(a.scopeName)+" · ":""}${a.state==="running"?"네이버에서 순위를 확인하는 중이에요.":"확인을 요청했어요. 결과가 들어오면 여기와 표에 바로 보여요."} (${esc(t)})</div>`;
  if(a.state==="done"||a.ok)return `<div class="autoline ok">✓ ${a.scopeName?esc(a.scopeName)+" ":""}순위 확인 완료 (${esc(t)}) · 키워드 ${a.checked||0}개 중 ${a.found||0}개에서 업체 글을 찾았어요.</div>`;
  if(a.state==="requested"||a.state==="running"){const lr=lastRankInfo();if(lr.n&&lr.d>=(a.at||"").slice(0,10))return `<div class="autoline ok">마지막 순위 확인 ${esc(shortDate(lr.d))} · 키워드 ${lr.n}개에 순위가 기록됐어요.</div>`;}
  if(a.state==="requested"||a.state==="running")return `<div class="autoline err">지난 확인 요청(${esc(t)})에 응답이 없었어요. 다시 눌러 주세요.</div>`;
  return `<div class="autoline err">자동 확인 실패 ${esc(t)} · ${esc(a.error||"원인을 알 수 없어요")}</div>`;}
async function autoCheck(cid,btn,only){
  if(!canWrite){toast("보기 전용이라 확인을 요청할 수 없어요");return;}
  if(!mcp&&!commentsNs){toast("이 화면에서는 자동 확인을 쓸 수 없어요. claude.ai에서 열어 주세요");return;}
  if(cid?busyFor(cid):busyAny())return;
  const sc=cid&&S.clients.get(cid);const allKw=sc?kwsOf(cid):[];const pick=Array.isArray(only)&&only.length?allKw.filter(([id])=>only.includes(id)):allKw;const scopeKw=pick.map(([id])=>id),scopeNames=pick.map(([,k])=>k.keyword);if(sc&&!scopeKw.length){toast(only?"확인할 키워드가 없어요":"이 업체에는 키워드가 없어요");return;}
  const part=sc&&only&&scopeKw.length<allKw.length;
  const prev=S.auto;S.auto={state:"requested",at:new Date().toISOString(),...(sc?{scope:cid,scopeName:part?`${sc.name} 키워드 ${scopeKw.length}개`:sc.name,...(part?{scopeKw}:{})}:{})};PEND[sc?cid:"ALL"]=S.auto.at;pendSave();render();
  try{await db.doc("settings/autocheck").set(S.auto);}catch(_){}
  let sent=false,err=null;
  /* 1) a comment sent to Claude (needs no connector permission) */
  if(commentsNs){try{const can=await commentsNs.canSendToClaude();
      if(can==="available"){const el=btn&&btn.isConnected?btn:document.querySelector("#view-dash h1")||document.body;const anchor=await commentsNs.anchorFor(el);
        await commentsNs.sendToClaude({anchor,text:sc?(part?`[순위 확인 요청] ${sc.name} (${cid}) 고른 키워드 ${scopeKw.length}개만 확인해 주세요: ${scopeNames.join(", ")} (rank.js --only=${scopeKw.join(",")})`:`[순위 확인 요청] ${sc.name} (${cid}) 키워드 ${scopeKw.length}개만 확인해 주세요.`):"[순위 확인 요청] 전체 키워드 순위를 확인해 주세요."});sent=true;}
      else err={code:"claude_"+can,message:"comment send unavailable"};}catch(e){err=e;}}
  /* 2) the older direct message to the rank worker */
  if(!sent&&mcp){try{await mcp.callTool("Claude Code Remote","send_message",{session_id:CHECK_SESSION,message:sc?CHECK_PROMPT+`\nSCOPE: check ONLY the ${scopeKw.length} keywords of client ${cid} (${sc.name})${part?" ("+scopeNames.join(", ")+")":""}: run rank.js with --only=${scopeKw.join(",")} in this container only (no fan-out) and write only those keywords. Leave every other keyword untouched. In settings/autocheck, set checked to ${scopeKw.length} and keep scope:"${cid}", scopeName.`:CHECK_PROMPT},{cache:false});sent=true;}catch(e){err=err||e;if(!err||err.code!=="consent_required")err=e;}}
  if(sent){toast(sc?(part?`${sc.name} 키워드 ${scopeKw.length}개 순위 확인을 요청했어요`:`${sc.name} 순위 확인을 요청했어요`):"순위 확인을 요청했어요");return;}
  const e=err||{};const msg=e.code==="consent_required"?"댓글 쓰기를 허용해 주세요":e.code==="claude_no_session"?"지금 받을 Claude가 없어요. 잠시 후 다시 눌러 주세요":e.code==="not_in_manifest"?"연결 허용이 필요해요. 다시 눌러서 허용해 주세요":e.retryable||e.code==="rate_limited"?"잠시 후 다시 눌러 주세요":"확인 요청을 보내지 못했어요";
  delete PEND[sc?cid:"ALL"];pendSave();S.auto={...(prev||{}),state:"error",ok:false,at:new Date().toISOString(),error:msg,errDetail:String((e.code||"")+" "+(e.message||e||"")).slice(0,300)};try{await db.doc("settings/autocheck").set(S.auto);}catch(_){}render();toast(msg);
}
function rankFromInput(inp){const v=parseInt(inp&&inp.value,10);return Number.isFinite(v)&&v>=1&&v<=999?v:NaN;}

document.addEventListener("click",async e=>{
  const nav=e.target.closest("[data-view]");if(nav){go(nav.dataset.view);return;}
  const g=e.target.closest("[data-go]");if(g){go(g.dataset.go);return;}
  {const ab=e.target.closest("[data-autochk]");if(ab){autoCheck(ab.dataset.autochk||null,ab,ab.dataset.autokw?ab.dataset.autokw.split(","):null);return;}}
  if(e.target.closest("[data-fitall]")){fitCheck(kwsOf(S.sel).map(([id])=>id));return;}
  const o=e.target.closest("[data-open]");if(o){go("client",o.dataset.open);return;}
  const rc=e.target.closest("[data-rmcafe]");if(rc){const id=rc.dataset.rmcafe;await write(()=>db.doc("settings/cafes").set({ids:S.cafes.filter(x=>x!==id),names:S.cafeNames}),id+" 삭제");return;}
  const rb=e.target.closest("[data-rmblog]");if(rb){const id=rb.dataset.rmblog;await write(()=>db.doc("settings/blogs").set({ids:S.blogs.filter(x=>x!==id),names:S.blogNames}),id+" 삭제");return;}
  const rsy=e.target.closest("[data-rpstyle]");if(rsy){const st=rsy.dataset.rpstyle;RP.style=null;S.report={...S.report,style:st};RP.edited=false;render();await write(()=>db.doc("settings/report").set({...S.report}),"문구 틀: "+(st==="mine"?"내 틀":TPLS[st].name));return;}
  const rt=e.target.closest("[data-rptab]");if(rt){RP.tab=rt.dataset.rptab;RP.rank={};RP.edited=false;render();return;}
  const rs=e.target.closest("[data-rpstep]");if(rs){const ac=contractsOf(RP.cid).find(([,x])=>["run","soon","wait"].includes(cStatus(x).key))||contractsOf(RP.cid)[0];if(!ac)return;const v=(ac[1].done||0)+(RP.plus?Math.max(1,RP.picked.size):1);
    if(await write(()=>db.collection("contracts").doc(ac[0]).update({done:v}),`발행 ${v}/${ac[1].total||0}건 반영`)){RP.done=v;RP.plus=false;RP.edited=false;}render();return;}
  const ra=e.target.closest("[data-rpact]");if(ra){const a=ra.dataset.rpact;
    if(a==="copy"){const ta=$("rp-text");const txt=ta.value;try{await navigator.clipboard.writeText(txt);toast("보고 문구를 복사했어요");useLog("report",1);}catch(_){ta.focus();ta.select();toast("선택된 문구를 Ctrl+C로 복사해 주세요");}return;}
    if(a==="reset"){RP.edited=false;rpRefresh();return;}
    if(a==="paste"){const ta=$("rp-paste");RP.paste=ta?ta.value:RP.paste;rpPaste(RP.paste);RP.pasted=RP.paste;render();return;}
    if(a==="both"){const pa=$("rp-paste");if(pa)RP.paste=pa.value;
      if(RP.paste.trim()&&(RP.paste!==RP.pasted||!RP.picked.size)){const ok=rpPaste(RP.paste);RP.pasted=RP.paste;render();if(!ok){toast(RP.pmsg);return;}}
      if(!RP.picked.size){toast("보고할 키워드를 먼저 붙여 넣어 주세요");return;}
      const ta=$("rp-text");const txt=RP.edited&&ta?ta.value:rpText();try{await navigator.clipboard.writeText(txt);useLog("report",1);}catch(_){}const n=await rpZip();if(n)toast(`문구를 복사했어요. 캡처 ${n}장도 받았어요`);else setTimeout(()=>toast("문구는 복사했어요. 캡처는 받지 못했어요"),1800);return;}
    if(a==="zip"){await rpZip();return;}
    if(a==="tpl"){RP.showTpl=!RP.showTpl;render();return;}
    if(a==="savetpl"){const head=$("rp-head").value,line=$("rp-line").value;if(await write(()=>db.doc("settings/report").set({...S.report,head,line,style:"mine"}),"내 틀로 저장했어요")){RP.edited=false;}return;}
    if(a==="deftpl"){const r={...S.report};delete r.head;delete r.line;r.style="basic";if(await write(()=>db.doc("settings/report").set(r),"처음 틀로 되돌렸어요")){RP.edited=false;render();}return;}
    return;}
  const rnw=e.target.closest("[data-renew]");if(rnw){const x=S.contracts.get(rnw.dataset.renew);if(x){
    const st=shiftDay(x.end,1);let en=st;if(x.start){const a=new Date(x.start+"T00:00:00"),b=new Date(x.end+"T00:00:00");const m=Math.max(1,Math.round((b-a)/86400000/30.4));const d=new Date(st+"T00:00:00");d.setMonth(d.getMonth()+m);d.setDate(d.getDate()-1);en=ymd(d);}
    $("cf-client").value=x.clientId;$("cf-start").value=st;$("cf-end").value=en;$("cf-total").value=x.total||"";$("cf-amount").value=x.amount||"";$("cf-memo").value=x.memo||"";
    $("cform").scrollIntoView({behavior:"smooth",block:"center"});$("cf-total").focus({preventScroll:true});toast("이전 계약 내용을 채웠어요. 확인하고 '계약 등록'을 누르세요.");}return;}
  const cfl=e.target.closest("[data-cfilter]");if(cfl){S.cf=cfl.dataset.cfilter;render();return;}
  const stp=e.target.closest("[data-cstep]");if(stp){const id=stp.closest("[data-cid]").dataset.cid,x=S.contracts.get(id);if(!x)return;const v=Math.max(0,(x.done||0)+Number(stp.dataset.cstep));
    await write(()=>db.collection("contracts").doc(id).update({done:v}),`발행 ${v}/${x.total||0}건`);return;}
  const st=e.target.closest("[data-settab]");if(st){S.tab=st.dataset.settab;try{localStorage.setItem("gs-tab",S.tab);}catch(_){}render();return;}
  const sh=e.target.closest("[data-shot]");if(sh){openShot(sh.dataset.shot,sh.dataset.tab);return;}
  if(e.target.closest("[data-vclose]")||e.target.id==="viewer"){S.viewer=null;renderViewer();return;}
  if(e.target.closest("[data-vdl]")){const it=S.viewer&&S.viewer.list[S.viewer.idx];if(it&&files){try{await files.download(it.path);}catch(err){if(err&&err.code!=="declined")toast("내려받지 못했어요");}}return;}
  const thg=e.target.closest("[data-thgo]");if(thg){TH.cid=thg.dataset.thgo;TH.tid=null;TH.texts={};go("thumb");return;}
  const cmp=e.target.closest("[data-comp]");if(cmp){INS.kw=cmp.dataset.comp;go("insight");return;}
  const pdl=e.target.closest("[data-promodel]");if(pdl){const t=S.thumbs.get(pdl.dataset.promodel);if(TH.pdel!==pdl.dataset.promodel){TH.pdel=pdl.dataset.promodel;pdl.textContent="?";toast("한 번 더 누르면 빠져요");setTimeout(()=>{TH.pdel=null;},4000);return;}TH.pdel=null;if(await write(()=>db.collection("thumbs").doc(pdl.dataset.promodel).delete(),"판매 썸네일을 뺐어요")&&assetsNs&&t)assetsNs.delete(t.asset).catch(()=>{});return;}
  const bfl=e.target.closest("[data-bfilter]");if(bfl){S.bf=bfl.dataset.bfilter;render();return;}
  const f=e.target.closest("[data-filter]");if(f){S.f=f.dataset.filter;render();return;}
  const b=e.target.closest("[data-act]");if(!b)return;
  const act=b.dataset.act,host=b.closest("[data-kid]"),kid=host&&host.dataset.kid;
  if(act==="cancel"){S.confirm=null;render();return;}
  if(act==="fit"){if(isDemo()){toast("예시 키워드는 검사할 수 없어요");return;}fitCheck([kid]);return;}
  if(act==="delct"){S.confirm="ct:"+b.closest("[data-cid]").dataset.cid;render();return;}
  if(act==="delct-yes"){const id=b.closest("[data-cid]").dataset.cid;S.confirm=null;await write(()=>db.collection("contracts").doc(id).delete(),"계약을 삭제했습니다");render();return;}
  if(act==="delclient"){S.confirm="client:"+S.sel;render();return;}
  if(act==="delclient-yes"){const cid=S.sel;const ks=kwsOf(cid);S.confirm=null;
    if(await write(async()=>{for(const [id] of ks)await db.collection("keywords").doc(id).delete();await db.collection("clients").doc(cid).delete();},"업체를 삭제했습니다")){S.sel=null;go("dash");}
    else render();return;}
  if(["delkw","delkw-yes","delrank"].includes(act)&&demoBlock())return;
  if(act==="delkw"){S.confirm="kw:"+kid;render();return;}
  if(act==="delkw-yes"){S.confirm=null;await write(()=>db.collection("keywords").doc(kid).delete(),"키워드를 삭제했습니다");render();return;}
  if(act==="delrank"){const k=K().get(kid);const d=b.dataset.d;
    await write(()=>db.collection("keywords").doc(kid).update({ranks:ranksOf(k,"blog").filter(x=>x.d!==d),ranksT:ranksOf(k,"total").filter(x=>x.d!==d)}),"기록을 지웠습니다");return;}
  const cell=b.closest("[data-tab]"),tab=cell&&cell.dataset.tab,prow=b.closest("[data-pid]");
  if(prow){const pid=prow.dataset.pid;
    if(act==="delpost"){S.confirm="post:"+pid;render();return;}
    if(act==="delpost-yes"){S.confirm=null;await write(()=>db.collection("posts").doc(pid).delete(),"글을 삭제했습니다");render();return;}
    if(act==="delprank"){const p=S.posts.get(pid),d=b.dataset.d;await write(()=>db.collection("posts").doc(pid).update({ranks:ranksOf(p,"blog").filter(x=>x.d!==d),ranksT:ranksOf(p,"total").filter(x=>x.d!==d)}),"기록을 지웠습니다");return;}
    if(act==="none"&&tab){await recordPostRank(pid,null,tab);return;}
    if(act==="rank"&&tab){const inp=cell.querySelector(".rin");const r=rankFromInput(inp);if(Number.isNaN(r)){toast("순위를 1 이상의 숫자로 넣어 주세요");inp&&inp.focus();return;}inp.value="";await recordPostRank(pid,r,tab);return;}
    return;}
  if(act==="none"&&tab){await recordRank(kid,null,tab);return;}
  if(act==="rank"&&tab){const inp=cell.querySelector(".rin");const r=rankFromInput(inp);
    if(Number.isNaN(r)){toast("순위를 1 이상의 숫자로 넣어 주세요");inp&&inp.focus();return;}
    inp.value="";await recordRank(kid,r,tab);return;}
});
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&S.viewer){S.viewer=null;renderViewer();return;}if(e.key==="Enter"&&!e.shiftKey&&!e.isComposing&&e.target.id==="qwords"){e.preventDefault();$("qkw").requestSubmit();}});
document.addEventListener("keydown",async e=>{
  if(e.key!=="Enter"||!e.target.classList||!e.target.classList.contains("rin"))return;e.preventDefault();
  const prow=e.target.closest("[data-pid]");const host=e.target.closest("[data-kid]");const r=rankFromInput(e.target);
  if(Number.isNaN(r)){toast("순위를 1 이상의 숫자로 넣어 주세요");return;}
  if(prow){const tb=e.target.closest("[data-tab]").dataset.tab;e.target.value="";const all=[...document.querySelectorAll("#view-posts .rin")];const n=all[all.indexOf(e.target)+1];if(n)n.focus();await recordPostRank(prow.dataset.pid,r,tb);return;}
  const kid=host.dataset.kid,tab=e.target.closest("[data-tab]").dataset.tab;e.target.value="";
  const all=[...document.querySelectorAll("#view-"+S.view+" .rin")];const n=all[all.indexOf(e.target)+1];if(n)n.focus();
  await recordRank(kid,r,tab);
});
document.addEventListener("change",async e=>{
  if(e.target.id==="ins-kw"){INS.kw=e.target.value;render();return;}
  if(e.target.dataset&&e.target.dataset.promoprice){const id=e.target.dataset.promoprice,v=e.target.value.trim().slice(0,12);await write(()=>db.collection("thumbs").doc(id).update({price:v||null}),v?`가격을 ${v}로 저장했어요`:"가격을 지웠어요");return;}
  const t=e.target;
  if(t.dataset&&t.dataset.status){const id=t.dataset.status;await write(()=>db.collection("clients").doc(id).update({status:t.value}),"진행 상태를 바꿨습니다");render();return;}
  if(t.id==="vsel"){S.viewer.idx=Number(t.value);renderViewer();return;}
  if(t.id==="csel"){go("client",t.value);return;}
  if(t.id==="qclient"){S.qsel=t.value;const ql=document.querySelector(".qlist");if(ql)ql.innerHTML=qlist();return;}
  if(t.id==="cstatus"){await write(()=>db.collection("clients").doc(S.sel).update({status:t.value}),"진행 상태를 바꿨습니다");render();return;}
  if(t.id==="calias"){const c=S.clients.get(S.sel);const v=t.value.trim();if(c&&(c.aliases||"")===v)return;await write(()=>db.collection("clients").doc(S.sel).update({aliases:v}),"다른 이름을 저장했습니다");render();return;}
  if(t.id==="cfields"){const c=S.clients.get(S.sel);const v=t.value.trim();if(c&&(c.fields||"")===v)return;await write(()=>db.collection("clients").doc(S.sel).update({fields:v}),"진료 분야를 저장했습니다");render();return;}
  if(t.id==="cmemo"){const c=S.clients.get(S.sel);if(c&&(c.memo||"")===t.value)return;await write(()=>db.collection("clients").doc(S.sel).update({memo:t.value}),"메모를 저장했습니다");return;}
  if(t.dataset&&t.dataset.cfield){const id=t.closest("[data-cid]").dataset.cid,f=t.dataset.cfield,x=S.contracts.get(id);if(!x)return;
    let v=t.value.trim();if(["total","amount"].includes(f))v=v===""?0:Math.max(0,Number(v)||0);if((x[f]??(typeof v==="number"?0:""))===v)return;
    await write(()=>db.collection("contracts").doc(id).update({[f]:v}),"저장했습니다");return;}
  if(t.id==="pf-client"){S.pf.cid_form=t.value;const dl=$("pf-kwlist");if(dl)dl.innerHTML=kwsOf(t.value).map(([,k])=>`<option value="${esc(k.keyword)}"></option>`).join("");const pl=$("pf-plus");if(pl){const ac=activeContract(t.value);pl.disabled=!ac;pl.checked=!!ac;}return;}
  if(t.id==="pf-url"){const bid=blogIdOf(t.value),sel=$("pf-blog");if(bid&&sel){if(![...sel.options].some(o=>o.value===bid))sel.add(new Option(bid+" (새 블로그)",bid));sel.value=bid;}return;}
  if(t.id==="pf-fc"){S.pf.cid=t.value;render();return;}
  if(t.id==="pf-fs"){S.pf.src=t.value;render();return;}
  if(t.id==="pf-fb"){S.pf.blog=t.value;render();return;}
  if(t.id==="rp-client"){rpInit(t.value);RP.plus=false;render();return;}
  if(t.id==="rp-plus"){RP.plus=t.checked;RP.edited=false;render();return;}
  if(t.dataset&&t.dataset.rppick){const id=t.dataset.rppick;t.checked?RP.picked.add(id):RP.picked.delete(id);RP.edited=false;render();return;}
  if(t.id==="rp-mgr"){const m={...(S.report.managers||{}),[RP.cid]:t.value.trim()};await write(()=>db.doc("settings/report").set({...S.report,managers:m}));return;}
  if(t.dataset&&t.dataset.rpurl){const id=t.dataset.rpurl,k=K().get(id),v=t.value.trim();if(k&&!isDemo()&&(k.postUrl||"")!==v)await write(()=>db.collection("keywords").doc(id).update({postUrl:v}),"포스팅 주소를 저장했습니다");return;}
  if(t.id==="onlytodo"){onlyTodo=t.checked;render();return;}
  const f=t.dataset&&t.dataset.field,host=t.closest&&t.closest("[data-kid]");
  if(f&&host){if(demoBlock()){render();return;}const val=t.value.trim();const k=K().get(host.dataset.kid);if(!k||(k[f]||"")===val)return;
    await write(()=>db.collection("keywords").doc(host.dataset.kid).update({[f]:val}),"저장했습니다");render();}
});
document.addEventListener("input",e=>{const t=e.target;if(t.id==="bsearch"){S.bq=t.value;const g=$("bgrid");if(g)g.innerHTML=boardCards();return;}if(t.id==="csearch"){S.q=t.value.trim();$("ctable").innerHTML=clientRows();return;}
  if(t.id==="rp-text"){RP.edited=true;RP.text=t.value;return;}
  if(t.id==="rp-paste"){RP.paste=t.value;return;}
  if(t.id==="rp-mgr"){RP.mgr=t.value;rpRefresh();return;}
  if(t.id==="rp-done"){RP.done=t.value;rpRefresh();return;}
  if(t.id==="rp-total"){RP.total=t.value;rpRefresh();return;}
  if(t.id==="rp-date"){RP.date=t.value;rpRefresh();return;}
  if(t.dataset.rprank){RP.rank[t.dataset.rprank]=t.value;rpRefresh();return;}
  if(t.dataset.rpurl){RP.url[t.dataset.rpurl]=t.value;rpRefresh();return;}});
document.addEventListener("submit",async e=>{
  e.preventDefault();
  if(e.target.id==="addc"){const inp=$("newclient");const name=inp.value.trim();if(!name)return;
    if([...S.clients.values()].some(c=>c.name===name)){toast("이미 있는 업체입니다");return;}
    if(!db){toast("저장소에 연결되어 있지 않습니다");return;}
    const order=Math.max(0,...[...S.clients.values()].map(c=>c.order||0))+1;const ref=db.collection("clients").doc();
    if(await write(()=>ref.set({name,status:"진행중",memo:"",order,createdAt:Date.now()}),name+" 추가")){inp.value="";}
    return;}
  if(e.target.id==="pform"){
    const cid=$("pf-client").value,date=$("pf-date").value||today(),keyword=$("pf-kw").value.trim(),url=$("pf-url").value.trim(),blog=$("pf-blog").value||blogIdOf(url),plus=$("pf-plus").checked;
    if(!cid){toast("업체를 골라 주세요");return;}if(!keyword){toast("키워드를 넣어 주세요");$("pf-kw").focus();return;}if(!url){toast("글 주소를 넣어 주세요");$("pf-url").focus();return;}
    if(!db){toast("저장소에 연결되어 있지 않습니다");return;}
    let kwId=kwFind(cid,keyword);
    const ok=await write(async()=>{
      if(!kwId){const ref=db.collection("keywords").doc();await ref.set({clientId:cid,keyword,stage:"발행 완료",postUrl:url,ranks:[],ranksT:[],createdAt:Date.now()});kwId=ref.id;}
      else{const k=S.real.get(kwId);await db.collection("keywords").doc(kwId).update({postUrl:url,...(!k.stage||k.stage==="원고 준비"?{stage:"발행 완료"}:{})});}
      await db.collection("posts").doc().set({clientId:cid,kwId,keyword,url,blog,date,ranks:[],ranksT:[],createdAt:Date.now()});
      if(blog&&!S.blogs.includes(blog))await db.doc("settings/blogs").set({ids:[...S.blogs,blog],names:S.blogNames});
      if(plus){const ac=contractsOf(cid).find(([,x])=>["run","soon","wait"].includes(cStatus(x).key))||contractsOf(cid)[0];if(ac)await db.collection("contracts").doc(ac[0]).update({done:(ac[1].done||0)+1});}
    },`${keyword} 글을 등록했어요${plus?" (계약 발행 +1)":""}`);
    if(ok){$("pf-kw").value="";$("pf-url").value="";}
    return;}
  if(e.target.id==="cform"){const cid=$("cf-client").value,start=$("cf-start").value,end=$("cf-end").value,total=Number($("cf-total").value)||0,amount=Number($("cf-amount").value)||0,memo=$("cf-memo").value.trim();
    if(!cid){toast("업체를 골라 주세요");return;}if(!total){toast("계약 건수를 넣어 주세요");$("cf-total").focus();return;}if(start&&end&&end<start){toast("종료일이 시작일보다 빨라요");return;}
    if(!db){toast("저장소에 연결되어 있지 않습니다");return;}
    if(await write(()=>db.collection("contracts").doc().set({clientId:cid,start,end,total,done:0,amount,memo,createdAt:Date.now()}),`${S.clients.get(cid).name} 계약 등록`)){$("cf-total").value="";$("cf-amount").value="";$("cf-memo").value="";}
    return;}
  if(e.target.id==="cafef"){const inp=$("cafein");
    const ids=inp.value.split(/[,\s]+/).map(v=>{v=v.trim();const m=v.match(/cafe\.naver\.com\/(?:ca-fe\/cafes\/)?([A-Za-z0-9_-]+)/);return m?m[1]:v.replace(/[^A-Za-z0-9_-]/g,"");}).filter(Boolean);
    if(!ids.length){toast("카페 주소나 아이디를 넣어 주세요");return;}
    const next=[...new Set([...S.cafes,...ids])],nm=$("cafename").value.trim(),names={...S.cafeNames};if(nm)for(const id of ids)names[id]=nm;
    if(await write(()=>db.doc("settings/cafes").set({ids:next,names}),`카페 ${Math.max(0,next.length-S.cafes.length)}개 추가`)){inp.value="";$("cafename").value="";}return;}
  if(e.target.id==="blogf"){const inp=$("blogin");
    const ids=inp.value.split(/[,\s]+/).map(v=>{v=v.trim();const m=v.match(/blog\.naver\.com\/([A-Za-z0-9_-]+)/);return m?m[1]:v.replace(/[^A-Za-z0-9_-]/g,"");}).filter(Boolean);
    const next=[...new Set([...S.blogs,...ids])];if(!ids.length){toast("블로그 주소나 아이디를 넣어 주세요");return;}
    const nm=$("blogname")?$("blogname").value.trim():"",names={...S.blogNames};if(nm)for(const id of ids)names[id]=nm;
    if(await write(()=>db.doc("settings/blogs").set({ids:next,names}),nm&&next.length===S.blogs.length?"블로그 이름을 저장했어요":`블로그 ${next.length-S.blogs.length}개 추가`)){inp.value="";if($("blogname"))$("blogname").value="";}return;}
  if(e.target.id==="addkw"||e.target.id==="qkw"){
    const quick=e.target.id==="qkw";const cid=quick?$("qclient").value:S.sel;const inp=$(quick?"qwords":"newkw");
    if(!cid){toast("업체를 먼저 골라 주세요");return;}
    const raw=inp.value.split(/[,\n]/).map(s=>s.trim()).filter(Boolean);
    const words=kwNew(cid,raw),skip=raw.length-words.length;
    if(!words.length){toast(inp.value.trim()?"이미 있는 키워드예요. 같은 키워드는 다시 넣지 않아요":"키워드를 넣어 주세요");return;}
    let now=Date.now();const nids=[];
    if(await write(async()=>{for(const w of words){const ref=db.collection("keywords").doc();await ref.set({clientId:cid,keyword:w,stage:"원고 준비",postUrl:"",ranks:[],ranksT:[],createdAt:now++});nids.push(ref.id);}},`${S.clients.get(cid)?.name||""} 키워드 ${words.length}개 추가${skip?` (이미 있는 ${skip}개는 뺐어요)`:""}`)){inp.value="";render();autoNew(cid,nids);}
  }
});
$("demo-go").onclick=()=>{go("client");setTimeout(()=>{const q=$("newkw");if(q){q.scrollIntoView({behavior:"smooth",block:"center"});q.focus();}},60);};

/* ---------- export ---------- */
$("export").onclick=async()=>{
  if(!downloads)return;if(isDemo()){toast("예시 화면은 내보낼 수 없어요");return;}
  const rows=[["업체","업체 상태","키워드","키워드 상태","포스팅 주소","날짜","블로그탭 순위","통합검색 순위"]];
  const fmt=x=>x?(x.r==null?"미노출":x.r):"";
  for(const [cid,c] of sortedClients())for(const [,k] of kwsOf(cid)){const h=histRows(k).reverse();
    if(!h.length)rows.push([c.name,c.status,k.keyword,k.stage,k.postUrl||"","","",""]);
    for(const [d,v] of h)rows.push([c.name,c.status,k.keyword,k.stage,k.postUrl||"",d,fmt(v.blog),fmt(v.total)]);}
  const csv="﻿"+rows.map(r=>r.map(v=>'"'+String(v??"").replace(/"/g,'""')+'"').join(",")).join("\r\n");
  try{await downloads.save({filename:"키워드순위_"+today()+".csv",data:csv});}catch(e){if(e&&e.code!=="declined")toast("파일을 저장하지 못했습니다");}
};

/* ---------- thumbnails: clinic template + keyword in the name box ---------- */
const TH={cmp:false,cmpk:null,texMin:14,cid:null,tid:null,built:"",texts:{},imgs:new Map(),bases:new Map(),drag:null,busy:false};
const TFONTS=[["Noto Sans KR","900","본고딕 아주 굵게"],["Gothic A1","900","고딕 A1 아주 굵게"],["Black Han Sans","400","검은고딕"],["Do Hyeon","400","도현체"],["Nanum Myeongjo","800","나눔명조 굵게"]];
const PREV=520;
function nz(s){return String(s||"").replace(/\s+/g,"").toLowerCase();}
/* 같은 업체 안에서 띄어쓰기·대소문자만 다른 키워드는 같은 키워드로 본다 */
function kwFind(cid,w){const n=nz(w);for(const [id,k] of S.real)if(k.clientId===cid&&nz(k.keyword)===n)return id;return null;}
function kwNew(cid,ws){const seen=new Set([...S.real.values()].filter(k=>k.clientId===cid).map(k=>nz(k.keyword))),out=[];for(const w of ws){const n=nz(w);if(!n||seen.has(n))continue;seen.add(n);out.push(w);}return out;}
function thumbsOf(cid){return [...S.thumbs.entries()].filter(([,t])=>t.clientId===cid).sort((a,b)=>(a[1].createdAt||0)-(b[1].createdAt||0));}
function matchClient(fname){const f=nz(fname.replace(/\.[a-z0-9]+$/i,""));let best=null,bl=0;
  for(const [id,c] of S.clients){for(const n of [c.name,...String(c.aliases||"").split(/[,\n]/)]){const k=nz(n);if(k.length>=2&&f.includes(k)&&k.length>bl){best=id;bl=k.length;}}}return best;}
function thImg(asset){if(TH.imgs.has(asset))return TH.imgs.get(asset);
  const p=new Promise((ok,no)=>{const im=new Image();im.onload=()=>ok(im);im.onerror=()=>no(new Error("load"));im.src=BLOBP+asset;});TH.imgs.set(asset,p);p.catch(()=>TH.imgs.delete(asset));return p;}
function fontOf(t){const f=TFONTS.find(x=>x[0]===t.font)||TFONTS[0];return f;}
async function fontReady(t,text){const fs=t.mix?TFONTS:[fontOf(t)];for(const [fam,w] of fs){try{await document.fonts.load(`${w} 80px "${fam}"`,text||"가");}catch(_){}}}
/* other looks for the same template: font, letter colours, outline, shadow and a mild tone on the picture */
const LOOKS=[{n:"선명하게",font:"Black Han Sans",c1:"#ffffff",c2:"#ffffff",stroke:"#1b2a4a",sw:10,shadow:"#000000",sd:4,sdir:45,tone:{h:0,s:118,b:102}},
  {n:"따뜻하게",font:"Do Hyeon",c1:"#ff6a00",c2:"#ffb000",stroke:"#ffffff",sw:9,shadow:"#7a3300",sd:0,sdir:45,tone:{h:-8,s:110,b:104}},
  {n:"차분하게",font:"Gothic A1",c1:"#0a3d91",c2:"#1f7ae0",stroke:"#ffffff",sw:7,shadow:"#9db4d6",sd:3,sdir:45,tone:{h:8,s:85,b:104}},
  {n:"강렬하게",font:"Black Han Sans",c1:"#e0201b",c2:"#ff5a1f",stroke:"#ffffff",sw:11,shadow:"#3a0a0a",sd:5,sdir:45,tone:{h:0,s:130,b:98}},
  {n:"자연스럽게",font:"Noto Sans KR",c1:"#2f8f1f",c2:"#6cc24a",stroke:"#ffffff",sw:9,shadow:"#1f3d14",sd:3,sdir:45,tone:{h:5,s:105,b:104}},
  {n:"고급스럽게",font:"Noto Sans KR",c1:"#3a2a12",c2:"#8a6a2a",stroke:"#f6e7c1",sw:8,shadow:"#000000",sd:0,sdir:45,tone:{h:-4,s:78,b:101}}];
const LOOKF=["font","c1","c2","stroke","sw","shadow","sd","sdir","tone"];
/* the look for one keyword: the template itself, or with "키워드마다 다른 느낌" one of the looks picked by the keyword (same keyword = same look) */
const THDEF={x:.05,y:.38,w:.9,h:.15};
function thNeed(t){const b=t&&t.box;return !!t&&t.erase!==false&&!t.made&&(t.boxAuto||!b||["x","y","w","h"].every(k=>Math.abs((b[k]||0)-THDEF[k])<1e-3));}
/* find the name automatically: let the box grow onto the letters it touches until it stops changing */
function thFind(im,box){let b=box||THDEF;for(let k=0;k<5;k++){const nb=thSnap(im,b);if(JSON.stringify(nb)===JSON.stringify(b))break;b=nb;}return b;}
function thL2(t){const c=hex2(t.c1||"#000000")||[0,0,0];return (c[0]*.3+c[1]*.59+c[2]*.11)>150?"#ffd84a":"#d63a2f";}
function thFor(t,id){if(!t.mix||!id)return t;const L=LOOKS[hash(String(id))%LOOKS.length];return {...t,...L};}
/* image + original name erased (each column blends the colour just above the box into the colour just below it) */
const hex2=c=>{const h=String(c||"").replace("#","");return h.length===6?[parseInt(h.slice(0,2),16),parseInt(h.slice(2,4),16),parseInt(h.slice(4,6),16)]:null;};
const rgbHex=a=>"#"+a.map(v=>Math.max(0,Math.min(255,Math.round(v))).toString(16).padStart(2,"0")).join("");
const cdist=(a,b)=>Math.abs(a[0]-b[0])+Math.abs(a[1]-b[1])+Math.abs(a[2]-b[2]);
/* pixels just outside the box: median colour and how busy it is (flat band vs photo) */
function thBorder(d,W,H,x0,y0,w,h){const px=[];const add=(x,y)=>{if(x>=0&&y>=0&&x<W&&y<H){const o=(y*W+x)*4;px.push([d[o],d[o+1],d[o+2]]);}};
  const st=Math.max(1,Math.floor(Math.max(w,h)/150));for(let x=x0;x<x0+w;x+=st){add(x,y0-2);add(x,y0+h+1);}for(let y=y0;y<y0+h;y+=st){add(x0-2,y);add(x0+w+1,y);}
  if(!px.length)return {B:[255,255,255],busy:99};const med=k=>px.map(p=>p[k]).sort((a,b)=>a-b)[px.length>>1],B=[med(0),med(1),med(2)];
  const busy=px.reduce((s,p)=>s+Math.min(150,cdist(p,B)),0)/px.length;return {B,busy};}
/* the original name's look: fill colours (left/right for gradients), outline, offset shadow; ink = colours to erase */
function thStyle(im,box){const W=600,H=Math.round(W*im.naturalHeight/im.naturalWidth),cv=document.createElement("canvas");cv.width=W;cv.height=H;const x=cv.getContext("2d");x.drawImage(im,0,0,W,H);
  const D=x.getImageData(0,0,W,H).data,x0=Math.round(box.x*W),y0=Math.round(box.y*H),w=Math.max(2,Math.round(box.w*W)),h=Math.max(2,Math.round(box.h*H));
  const {B,busy}=thBorder(D,W,H,x0,y0,w,h),flat=busy<18;const P=(i,j)=>((y0+j)*W+x0+i)*4;
  const lab=new Int16Array(w*h).fill(-1),bins=new Map();
  for(let j=0;j<h-1;j++)for(let i=0;i<w-1;i++){const o=P(i,j),r=P(i+1,j),dn=P(i,j+1);if(y0+j+1>=H||x0+i+1>=W)continue;
    const g=Math.max(Math.abs(D[o]-D[r])+Math.abs(D[o+1]-D[r+1])+Math.abs(D[o+2]-D[r+2]),Math.abs(D[o]-D[dn])+Math.abs(D[o+1]-D[dn+1])+Math.abs(D[o+2]-D[dn+2]));
    if(g>40)continue;const p=[D[o],D[o+1],D[o+2]];if(flat&&cdist(p,B)<70)continue;
    const k=(p[0]>>4)<<8|(p[1]>>4)<<4|(p[2]>>4);let e=bins.get(k);if(!e){e={n:0,s:[0,0,0],px:[]};bins.set(k,e);}e.n++;e.s[0]+=p[0];e.s[1]+=p[1];e.s[2]+=p[2];e.px.push(j*w+i);}
  const cl=[];for(const e of [...bins.values()].sort((a,b)=>b.n-a.n)){const c=e.s.map(v=>v/e.n);let t=cl.find(q=>cdist(q.c,c)<60);
    if(!t){if(cl.length>=8)continue;t={c,n:0,s:[0,0,0],px:[]};cl.push(t);}t.n+=e.n;for(let k=0;k<3;k++)t.s[k]+=e.s[k];t.c=t.s.map(v=>v/t.n);for(const q of e.px)t.px.push(q);}
  if(!cl.length)return null;
  /* the letters rarely touch the box edge, the background does: take the biggest cluster that stays off the edge */
  const ring=Math.max(2,Math.round(Math.min(w,h)*.05)),onEdge=q=>{const i=q%w,j=(q/w)|0;return i<ring||j<ring||i>=w-ring||j>=h-ring;};
  for(const c of cl){let e=0;for(const q of c.px)if(onEdge(q))e++;c.edge=e/c.n;}
  cl.sort((a,b)=>b.n-a.n);const big=cl.filter(c=>c.n>=Math.max(w*h*.01,cl[0].n*.25)),pick=big.slice().sort((a,b)=>Math.round(a.edge*50)-Math.round(b.edge*50)||b.n-a.n)[0];if(pick&&pick!==cl[0]){cl.splice(cl.indexOf(pick),1);cl.unshift(pick);}
  if(cl[0].n<w*h*.01)return null;cl.forEach((c,ci)=>{for(const q of c.px)lab[q]=ci;});
  const fill=cl[0];const at=(i,j)=>i<0||j<0||i>=w||j>=h?-2:lab[j*w+i];
  /* boundary of the fill: which sides touch another colour cluster within 4px */
  const bd=[];for(const q of fill.px){const i=q%w,j=(q/w)|0;if(at(i-1,j)!==0||at(i+1,j)!==0||at(i,j-1)!==0||at(i,j+1)!==0)bd.push([i,j]);}
  let stroke=null,shadow=null;
  for(let ci=1;ci<cl.length;ci++){const c=cl[ci];if(c.n<fill.n*.06||cdist(c.c,fill.c)<60)continue;const side={l:0,r:0,u:0,d:0},tot={l:0,r:0,u:0,d:0};
    for(const [i,j] of bd){for(const [k,dx,dy] of [["l",-1,0],["r",1,0],["u",0,-1],["d",0,1]]){if(at(i+dx,j+dy)===0)continue;tot[k]++;for(let s=1;s<=5;s++){if(at(i+dx*s,j+dy*s)===ci){side[k]++;break;}}}}
    const f=k=>tot[k]?side[k]/tot[k]:0,fl=f("l"),fr=f("r"),fu=f("u"),fd=f("d");
    if(!stroke&&Math.min(fl,fr,fu,fd)>.35){/* outline width: run of outline pixels going outward from the fill edge */
      const runs=[];for(const [i,j] of bd)for(const [dx,dy] of [[-1,0],[1,0],[0,-1],[0,1]]){if(at(i+dx,j+dy)===0)continue;let s=1,n=0;while(s<=3&&at(i+dx*s,j+dy*s)!==ci)s++;if(s>3)continue;while(at(i+dx*s,j+dy*s)===ci&&n<40){n++;s++;}if(n)runs.push(n+1);}
      runs.sort((a,b)=>a-b);stroke={c:c.c,ci,n:c.n,px:(runs.length?runs[runs.length>>1]:2)+1.5};continue;}
    if(!shadow&&c.edge<.1){/* a copy of the letters shifted one way = drop shadow */
      const smp=c.px.filter((_,k)=>k%2===0);let best=[0,0,0];for(let dy=-14;dy<=14;dy++)for(let dx=-14;dx<=14;dx++){if(Math.abs(dx)+Math.abs(dy)<2)continue;let hit=0;for(const q of smp){const i=q%w-dx,j=((q/w)|0)-dy;if(at(i,j)===0)hit++;}if(hit>best[0])best=[hit,dx,dy];}
      if(best[0]>smp.length*.4)shadow={c:c.c,ci,dx:best[1],dy:best[2]};}}
  /* glyph height from the fill's row profile (lines separated by empty rows) -> font size */
  const rows=new Int32Array(h);for(const q of fill.px)rows[(q/w)|0]++;let runs=[],st=-1;for(let j=0;j<=h;j++){const on=j<h&&rows[j]>2;if(on&&st<0)st=j;if(!on&&st>=0){if(j-st>3)runs.push(j-st);st=-1;}}
  const gh=runs.length?Math.max(...runs):h*.7,fs=gh/.78;
  const sw=stroke?Math.round(Math.min(20,Math.max(3,stroke.px/fs*100))):0;
  /* fill colours left -> right (gradient text) */
  const tp=[];cl.forEach((c,ci)=>{if(ci===0||(stroke&&ci===stroke.ci)||(shadow&&ci===shadow.ci))return;if(flat&&c.edge<.06&&cdist(c.c,fill.c)<130&&c.n>fill.n*.08)for(const q of c.px)tp.push(q);});for(const q of fill.px)tp.push(q);
  const xs=tp.map(q=>[q%w,q]).sort((a,b)=>a[0]-b[0]),n=Math.max(5,Math.floor(xs.length*.06)),avg=a=>{const s=[0,0,0];for(const [,q] of a){const o=P(q%w,(q/w)|0);s[0]+=D[o];s[1]+=D[o+1];s[2]+=D[o+2];}return rgbHex(s.map(v=>v/a.length));};
  const c1=avg(xs.slice(0,n)),c2=avg(xs.slice(-n));
  const ink=[c1,c2,rgbHex(fill.c)];if(stroke)ink.push(rgbHex(stroke.c));if(shadow)ink.push(rgbHex(shadow.c));
  return {c1,c2,stroke:stroke?rgbHex(stroke.c):"#ffffff",sw,shadow:shadow?rgbHex(shadow.c):"#000000",sd:shadow&&Math.hypot(shadow.dx,shadow.dy)/fs*100<=12?Math.max(1,Math.round(Math.hypot(shadow.dx,shadow.dy)/fs*100)):0,sdir:shadow?Math.round(Math.atan2(shadow.dy,shadow.dx)*180/Math.PI):45,ink};}
/* fill a big hole smoothly: average the known pixels at coarser and coarser scales, then blend back down (no streaks) */
function thFillSmooth(d,w,h,M,X){const L=[];let cw=w,ch=h,v=new Float32Array(w*h*3),wt=new Float32Array(w*h);
  for(let q=0;q<w*h;q++)if(!M[q]&&!(X&&X[q])){wt[q]=1;v[q*3]=d[q*4];v[q*3+1]=d[q*4+1];v[q*3+2]=d[q*4+2];}
  L.push({w:cw,h:ch,v,wt});while(cw>1||ch>1){const nw=Math.max(1,(cw+1)>>1),nh=Math.max(1,(ch+1)>>1),nv=new Float32Array(nw*nh*3),nt=new Float32Array(nw*nh);
    for(let j=0;j<ch;j++)for(let i=0;i<cw;i++){const q=j*cw+i,t=wt[q];if(!t)continue;const p=(j>>1)*nw+(i>>1);nt[p]+=t;nv[p*3]+=v[q*3]*t;nv[p*3+1]+=v[q*3+1]*t;nv[p*3+2]+=v[q*3+2]*t;}
    for(let p=0;p<nw*nh;p++)if(nt[p]){nv[p*3]/=nt[p];nv[p*3+1]/=nt[p];nv[p*3+2]/=nt[p];nt[p]=Math.min(1,nt[p]);}
    cw=nw;ch=nh;v=nv;wt=nt;L.push({w:cw,h:ch,v,wt});}
  for(let l=L.length-2;l>=0;l--){const F=L[l],C=L[l+1];for(let j=0;j<F.h;j++)for(let i=0;i<F.w;i++){const q=j*F.w+i,t=F.wt[q];if(t>=1)continue;
      const x=Math.min(C.w-1,Math.max(0,(i-.5)/2)),y=Math.min(C.h-1,Math.max(0,(j-.5)/2)),x0=Math.floor(x),y0=Math.floor(y),x1=Math.min(C.w-1,x0+1),y1=Math.min(C.h-1,y0+1),fx=x-x0,fy=y-y0;
      for(let k=0;k<3;k++){const c=(C.v[(y0*C.w+x0)*3+k]*(1-fx)+C.v[(y0*C.w+x1)*3+k]*fx)*(1-fy)+(C.v[(y1*C.w+x0)*3+k]*(1-fx)+C.v[(y1*C.w+x1)*3+k]*fx)*fy;F.v[q*3+k]=F.v[q*3+k]*t+c*(1-t);}F.wt[q]=1;}}
  const v0=L[0].v;for(let q=0;q<w*h;q++)if(M[q]){d[q*4]=v0[q*3];d[q*4+1]=v0[q*3+1];d[q*4+2]=v0[q*3+2];d[q*4+3]=255;}}
/* photos: fill the erased patch by copying texture from around it (multi-scale PatchMatch), so trees, sky and walls continue instead of turning into a smooth smear */
/* photo fill: copy a whole nearby piece of the picture into each part of the hole (tile by tile, best-matching surroundings), feather the tile joins, then even out the colour step at the hole's edge */
function thShiftFill(d,w,h,M,X,tc){const N=w*h,K=new Uint8Array(N);for(let q=0;q<N;q++)K[q]=M[q]?0:1;
  const okS=q=>!M[q];let any=0;for(let q=0;q<N;q++)if(M[q]){any=1;break;}if(!any)return true;
  /* hole bounding box, cut into tiles */
  let a=w,b=h,c=-1,e=-1;for(let q=0;q<N;q++)if(M[q]){const i=q%w,j=(q/w)|0;if(i<a)a=i;if(i>c)c=i;if(j<b)b=j;if(j>e)e=j;}
  const T=Math.max(48,Math.round(Math.min(w,h)*.16)),ov=Math.max(4,Math.round(T*.2)),acc=new Float32Array(N*4),filled=new Uint8Array(N),src=new Int32Array(N).fill(-1);
  const out=new Float32Array(N*3);for(let q=0;q<N;q++){out[q*3]=d[q*4];out[q*3+1]=d[q*4+1];out[q*3+2]=d[q*4+2];}
  /* compare pictures by their broad colour (blurred) and how busy they are (texture), not pixel by pixel: pixel matching favours flat, smeary sources */
  const box=(A,nc,r)=>{const t=new Float32Array(N*nc),o=new Float32Array(N*nc);for(let j=0;j<h;j++){for(let k=0;k<nc;k++){let acc=0;for(let i=-r;i<=r;i++)acc+=A[(j*w+Math.min(w-1,Math.max(0,i)))*nc+k];for(let i=0;i<w;i++){t[(j*w+i)*nc+k]=acc/(2*r+1);acc+=A[(j*w+Math.min(w-1,i+r+1))*nc+k]-A[(j*w+Math.max(0,i-r))*nc+k];}}}
    for(let i=0;i<w;i++)for(let k=0;k<nc;k++){let acc=0;for(let j=-r;j<=r;j++)acc+=t[(Math.min(h-1,Math.max(0,j))*w+i)*nc+k];for(let j=0;j<h;j++){o[(j*w+i)*nc+k]=acc/(2*r+1);acc+=t[(Math.min(h-1,j+r+1)*w+i)*nc+k]-t[(Math.max(0,j-r)*w+i)*nc+k];}}return o;};
  /* only known pixels count (the letters must not leak into what the edge looks like) */
  const rb=Math.max(2,Math.round(Math.min(w,h)/150)),Kf=new Float32Array(N),O4=new Float32Array(N*3);for(let q=0;q<N;q++)if(K[q]){Kf[q]=1;O4[q*3]=out[q*3];O4[q*3+1]=out[q*3+1];O4[q*3+2]=out[q*3+2];}
  const Kb=box(Kf,1,rb),Bd=box(O4,3,rb);for(let q=0;q<N;q++){const k=Kb[q]||1;Bd[q*3]/=k;Bd[q*3+1]/=k;Bd[q*3+2]/=k;}
  const En=new Float32Array(N);for(let q=0;q<N;q++)if(K[q])En[q]=Math.abs(out[q*3]-Bd[q*3])+Math.abs(out[q*3+1]-Bd[q*3+1])+Math.abs(out[q*3+2]-Bd[q*3+2]);const Eb=box(En,1,rb*2),Kb2=box(Kf,1,rb*2);for(let q=0;q<N;q++)Eb[q]/=Kb2[q]||1;
  /* distance to the hole (city-block), for the ring around each tile */
  const DH=new Int16Array(N).fill(-1);{let fr=[];for(let q=0;q<N;q++)if(M[q]){DH[q]=0;fr.push(q);}for(let k=1;k<=Math.max(8,Math.round(T*.12))&&fr.length;k++){const nx=[];for(const q of fr){const i=q%w;for(const t of [i>0?q-1:-1,i<w-1?q+1:-1,q-w,q+w])if(t>=0&&t<N&&DH[t]<0){DH[t]=k;nx.push(t);}}fr=nx;}}
  const known=q=>K[q]||filled[q];let hits=0;
  for(let ty=b;ty<=e;ty+=T)for(let tx=a;tx<=c;tx+=T){const hp=[];for(let j=ty;j<Math.min(e+1,ty+T);j++)for(let i=tx;i<Math.min(c+1,tx+T);i++){const q=j*w+i;if(M[q])hp.push(q);}if(!hp.length)continue;
    /* ring: known pixels (original or already filled) within a few px of this tile's hole pixels, plus the overlap band */
    const rd=Math.max(4,Math.round(T*.1)),ring=[],seen=new Uint8Array(0),rs=new Set();const x0=Math.max(0,tx-rd),y0=Math.max(0,ty-rd),x1=Math.min(w,tx+T+rd),y1=Math.min(h,ty+T+rd);
    for(let jj=y0;jj<y1;jj++)for(let ii=x0;ii<x1;ii++){const q=jj*w+ii;if(DH[q]>0&&DH[q]<=rd&&known(q))ring.push(q);}
    const st=Math.max(1,Math.round(hp.length/500)),hs=hp.filter((_,k)=>k%st===0),rst=Math.max(1,Math.round(ring.length/500)),rr=ring.filter((_,k)=>k%rst===0);
    const valid=(dx,dy,H=hs)=>{let nx=0;const lx=H.length*.03;for(const q of H){const i=q%w+dx,j=((q/w)|0)+dy;if(i<0||j<0||i>=w||j>=h)return false;const p=j*w+i;if(M[p])return false;if(X&&X[p]&&++nx>lx)return false;}return true;};
    const score=(dx,dy,lim,RR=rr)=>{let s2=0,n=0;for(const q of RR){const i=q%w+dx,j=((q/w)|0)+dy;if(i<0||j<0||i>=w||j>=h)return 1e30;const p=j*w+i;if(!K[p])continue;const e0=out[q*3]-d[p*4],e1=out[q*3+1]-d[p*4+1],e2=out[q*3+2]-d[p*4+2];s2+=e0*e0+e1*e1+e2*e2;n++;if(s2>lim*RR.length)return 1e30;}return n>=RR.length*.4?s2/n:1e30;};
    /* what the surroundings look like overall (mean colour), so a source whose inside is something else (a building, sky) loses even if its edge happens to fit */
    const rm=[0,0,0,0];{let n=0;const hw=T>>1,sp=Math.max(1,T>>4);for(let j=Math.max(0,ty-hw);j<Math.min(h,ty+T+hw);j+=sp)for(let i=Math.max(0,tx-hw);i<Math.min(w,tx+T+hw);i+=sp){const q=j*w+i;if(!K[q])continue;rm[0]+=Bd[q*3];rm[1]+=Bd[q*3+1];rm[2]+=Bd[q*3+2];rm[3]+=Eb[q];n++;}for(let k=0;k<4;k++)rm[k]/=Math.max(1,n);}
    /* the name's own colours that do not belong here (white outline on a forest): a source holding them is other text (a sign) */
    const md=[0,1,2].map(k=>{const v=rr.map(q=>out[q*3+k]).sort((x,y)=>x-y);return v[v.length>>1]||0;}),tcx=(tc||[]).filter(c=>Math.abs(c[0]-md[0])+Math.abs(c[1]-md[1])+Math.abs(c[2]-md[2])>250),odd=o=>{for(const c of tcx)if(Math.abs(c[0]-d[o])+Math.abs(c[1]-d[o+1])+Math.abs(c[2]-d[o+2])<60)return true;return false;};
    const inside=(dx,dy,H=hs)=>{const m=[0,0,0,0];let v=0,no=0;for(const q of H){const p=(((q/w)|0)+dy)*w+q%w+dx;m[0]+=Bd[p*3];m[1]+=Bd[p*3+1];m[2]+=Bd[p*3+2];m[3]+=Eb[p];if(tcx.length&&odd(p*4))no++;}if(no>H.length*.005)return 1e30;for(let k=0;k<4;k++){m[k]/=H.length;v+=(m[k]-rm[k])**2;}return v+1500*(dy/T)**2;};/* + pictures change from top to bottom (sky, hills, buildings): prefer sources at the same height */
    /* coarse look over a sparse grid with few samples, then refine the best few with all of them */
    const R=Math.round(Math.max(w,h)*.6),gc=Math.max(3,Math.round(R/30)),h2=hs.filter((_,k)=>k%4===0),r2=rr.filter((_,k)=>k%4===0),top=[];
    for(let dy=-R;dy<=R;dy+=gc)for(let dx=-R;dx<=R;dx+=gc){if(Math.abs(dx)<T*.3&&Math.abs(dy)<T*.3)continue;if(!valid(dx,dy,h2))continue;const lim=top.length>=6?top[5][0]:1e30,sc=score(dx,dy,lim,r2)+inside(dx,dy,h2);if(sc>=lim)continue;top.push([sc,dx,dy]);top.sort((u,v)=>u[0]-v[0]);if(top.length>6)top.pop();}
    let best=null,bs=1e30;const tryAt=(X2,Y2)=>{if(!valid(X2,Y2))return;const sc=score(X2,Y2,bs)+inside(X2,Y2);if(sc<bs){bs=sc;best=[X2,Y2];}};
    for(const [,cx,cy] of top){const st2=Math.max(1,gc>>2);for(let dy=-gc;dy<=gc;dy+=st2)for(let dx=-gc;dx<=gc;dx+=st2)tryAt(cx+dx,cy+dy);}
    if(!best)continue;
    {const [bx,by]=best;for(let dy=-2;dy<=2;dy++)for(let dx=-2;dx<=2;dx++)tryAt(bx+dx,by+dy);}
    const [dx,dy]=best;hits++;
    /* copy over the tile plus a band around it, weighted so neighbouring tiles cross-fade (weights of two tiles add up to 1 across their join) */
    for(let j=Math.max(0,ty-ov);j<Math.min(h,ty+T+ov);j++)for(let i=Math.max(0,tx-ov);i<Math.min(w,tx+T+ov);i++){const q=j*w+i;if(!M[q])continue;const si=i+dx,sj=j+dy;if(si<0||sj<0||si>=w||sj>=h)continue;const p=sj*w+si;if(M[p])continue;
      const ix=Math.min(i-tx,tx+T-1-i),iy=Math.min(j-ty,ty+T-1-j),wt=Math.min(1,Math.max(0,.5+ix/(2*ov)))*Math.min(1,Math.max(0,.5+iy/(2*ov)));if(wt<=0)continue;
      acc[q*4]+=d[p*4]*wt;acc[q*4+1]+=d[p*4+1]*wt;acc[q*4+2]+=d[p*4+2]*wt;acc[q*4+3]+=wt;out[q*3]=acc[q*4]/acc[q*4+3];out[q*3+1]=acc[q*4+1]/acc[q*4+3];out[q*3+2]=acc[q*4+2]/acc[q*4+3];
      if(i>=tx&&i<tx+T&&j>=ty&&j<ty+T){filled[q]=1;src[q]=p;}else if(src[q]<0)src[q]=p;}}
  if(!hits)return false;
  /* tiles that found no clean source: smooth fill from what is around */
  let left=0;for(let q=0;q<N;q++)if(M[q]&&!filled[q])left++;
  const D=new Uint8ClampedArray(N*4);for(let q=0;q<N;q++){D[q*4]=out[q*3];D[q*4+1]=out[q*3+1];D[q*4+2]=out[q*3+2];D[q*4+3]=255;}
  if(left){const Z=new Uint8Array(N);for(let q=0;q<N;q++)Z[q]=M[q]&&!filled[q]?1:0;thInpaint(D,w,h,Z);}
  /* colour step at the hole's edge: diffuse (outside - copied) inward at a coarse grid and add it */
  const s=Math.max(4,Math.round(Math.max(w,h)/160)),gw=Math.ceil(w/s),gh=Math.ceil(h/s),G=new Float32Array(gw*gh*3),Gn=new Float32Array(gw*gh),Gm=new Uint8Array(gw*gh);
  for(let j=1;j<h-1;j++)for(let i=1;i<w-1;i++){const q=j*w+i;if(!M[q])continue;const gq=((j/s)|0)*gw+((i/s)|0);Gm[gq]=1;}
  for(let j=1;j<h-1;j++)for(let i=1;i<w-1;i++){const q=j*w+i;if(!M[q])continue;for(const [u0,v0] of [[-1,0],[1,0],[0,-1],[0,1]]){const t1=q+v0*w+u0;if(M[t1])continue;/* a few px outside (past any anti-aliased rim): what the copy would have put there vs what is there */const ti=i+u0*4,tj=j+v0*4;if(ti<0||tj<0||ti>=w||tj>=h)continue;const t=tj*w+ti;if(M[t]||(X&&X[t]))continue;const sp=src[q];if(sp<0)continue;const si=sp%w+(ti-i),sj=((sp/w)|0)+(tj-j);if(si<0||sj<0||si>=w||sj>=h)continue;const p=sj*w+si,gq=((j/s)|0)*gw+((i/s)|0);if(M[p])continue;G[gq*3]+=d[t*4]-d[p*4];G[gq*3+1]+=d[t*4+1]-d[p*4+1];G[gq*3+2]+=d[t*4+2]-d[p*4+2];Gn[gq]++;}}
  const fix=new Uint8Array(gw*gh);for(let g2=0;g2<gw*gh;g2++)if(Gn[g2]){G[g2*3]/=Gn[g2];G[g2*3+1]/=Gn[g2];G[g2*3+2]/=Gn[g2];fix[g2]=1;}
  for(let it=0;it<200;it++){const G2=G.slice();for(let gj=0;gj<gh;gj++)for(let gi=0;gi<gw;gi++){const g2=gj*gw+gi;if(!Gm[g2]||fix[g2])continue;let a0=0,a1=0,a2=0,n=0;for(const [u,v] of [[1,0],[-1,0],[0,1],[0,-1]]){const ii=gi+u,jj=gj+v;if(ii<0||jj<0||ii>=gw||jj>=gh)continue;const t=jj*gw+ii;if(!Gm[t])continue;a0+=G[t*3];a1+=G[t*3+1];a2+=G[t*3+2];n++;}if(n){G2[g2*3]=a0/n;G2[g2*3+1]=a1/n;G2[g2*3+2]=a2/n;}}G.set(G2);}
  const lim=v=>Math.max(-40,Math.min(40,v));
  for(let j=0;j<h;j++)for(let i=0;i<w;i++){const q=j*w+i;if(!M[q])continue;const fx=Math.min(gw-1.001,Math.max(0,i/s-.5)),fy=Math.min(gh-1.001,Math.max(0,j/s-.5)),gi=fx|0,gj=fy|0,u=fx-gi,v=fy-gj;let r=[0,0,0];
    for(const [aa,bb,wt] of [[0,0,(1-u)*(1-v)],[1,0,u*(1-v)],[0,1,(1-u)*v],[1,1,u*v]]){const ii=Math.min(gw-1,gi+aa),jj=Math.min(gh-1,gj+bb),t=jj*gw+ii,t0=gj*gw+gi;const T2=Gm[t]?t:t0;for(let k=0;k<3;k++)r[k]+=G[T2*3+k]*wt;}
    const o=q*4;d[o]=D[o]+(src[q]>=0?lim(r[0]):0);d[o+1]=D[o+1]+(src[q]>=0?lim(r[1]):0);d[o+2]=D[o+2]+(src[q]>=0?lim(r[2]):0);d[o+3]=255;}
  return true;}
/* fill masked pixels from their known neighbours, outside-in, then smooth the patch */
function thInpaint(d,w,h,M){const known=new Uint8Array(w*h);for(let q=0;q<w*h;q++)known[q]=M[q]?0:1;
  let front=[];const N8=[[-1,-1],[0,-1],[1,-1],[-1,0],[1,0],[-1,1],[0,1],[1,1]];
  const isFront=q=>{const i=q%w,j=(q/w)|0;for(const [a,b] of N8){const ii=i+a,jj=j+b;if(ii>=0&&jj>=0&&ii<w&&jj<h&&known[jj*w+ii])return true;}return false;};
  for(let q=0;q<w*h;q++)if(!known[q]&&isFront(q))front.push(q);const inF=new Uint8Array(w*h);for(const q of front)inF[q]=1;
  let guard=0;while(front.length&&guard++<4000){const vals=front.map(q=>{const i=q%w,j=(q/w)|0;let s0=0,s1=0,s2=0,n=0;for(const [a,b] of N8){const ii=i+a,jj=j+b;if(ii<0||jj<0||ii>=w||jj>=h)continue;const p=jj*w+ii;if(!known[p])continue;const o=p*4;s0+=d[o];s1+=d[o+1];s2+=d[o+2];n++;}return n?[s0/n,s1/n,s2/n]:null;});
    const nx=[];front.forEach((q,k)=>{const v=vals[k];if(!v)return;const o=q*4;d[o]=v[0];d[o+1]=v[1];d[o+2]=v[2];d[o+3]=255;known[q]=1;});
    for(const q of front){const i=q%w,j=(q/w)|0;for(const [a,b] of N8){const ii=i+a,jj=j+b;if(ii<0||jj<0||ii>=w||jj>=h)continue;const p=jj*w+ii;if(!known[p]&&!inF[p]){inF[p]=1;nx.push(p);}}}
    front=nx.concat(front.filter(q=>!known[q]));}
  const idx=[];for(let q=0;q<w*h;q++)if(M[q])idx.push(q);
  for(let pass=0;pass<4;pass++){const out=new Float32Array(idx.length*3);idx.forEach((q,k)=>{const i=q%w,j=(q/w)|0;let s0=0,s1=0,s2=0,n=0;for(let b=-2;b<=2;b++)for(let a=-2;a<=2;a++){const ii=i+a,jj=j+b;if(ii<0||jj<0||ii>=w||jj>=h)continue;const o=(jj*w+ii)*4;s0+=d[o];s1+=d[o+1];s2+=d[o+2];n++;}out[k*3]=s0/n;out[k*3+1]=s1/n;out[k*3+2]=s2/n;});
    idx.forEach((q,k)=>{const o=q*4;d[o]=out[k*3];d[o+1]=out[k*3+1];d[o+2]=out[k*3+2];});}}
/* the name's letters around a box: blobs of the box's main colours that sit mostly inside it and don't run off into the background (so a box that cuts the letters still gets all of them) */
function thBlobs(D,W,H,box,ink){const bx=Math.round(box.x*W),by=Math.round(box.y*H),bw=Math.max(2,Math.round(box.w*W)),bh=Math.max(2,Math.round(box.h*H));
  const px=Math.round(bw*.45)+8,py=Math.round(bh*.45)+8,X0=Math.max(0,bx-px),Y0=Math.max(0,by-py),X1=Math.min(W,bx+bw+px),Y1=Math.min(H,by+bh+py),w=X1-X0,h=Y1-Y0;if(w<4||h<4)return null;
  const off=(i,j)=>((Y0+j)*W+X0+i)*4,stp=Math.max(1,Math.round(Math.sqrt(bw*bh)/150));
  const bins=new Map();for(let j=Math.max(0,by-Y0);j<Math.min(h,by-Y0+bh);j+=stp)for(let i=Math.max(0,bx-X0);i<Math.min(w,bx-X0+bw);i+=stp){const o=off(i,j),k=(D[o]>>4)<<8|(D[o+1]>>4)<<4|(D[o+2]>>4);let e=bins.get(k);if(!e){e={n:0,s:[0,0,0]};bins.set(k,e);}e.n++;e.s[0]+=D[o];e.s[1]+=D[o+1];e.s[2]+=D[o+2];}
  let tot=0;const cl=[];for(const e of [...bins.values()].sort((a,b)=>b.n-a.n)){tot+=e.n;const c=e.s.map(v=>v/e.n);let t=cl.find(q=>cdist(q.c,c)<50);if(!t){if(cl.length>=10)continue;t={c,n:0,s:[0,0,0]};cl.push(t);}t.n+=e.n;for(let q=0;q<3;q++)t.s[q]+=e.s[q];t.c=t.s.map(v=>v/t.n);}
  const cols=cl.filter(c=>c.n>=tot*.02).map(c=>c.c);if(!cols.length)return null;
  const sh=Math.round(Math.min(bw,bh)*.05),cx0=bx+sh,cy0=by+sh,cx1=bx+bw-sh,cy1=by+bh-sh;/* inside = the box minus a thin rim, so bits of nearby text the rim grazes stay out */
  const N=w*h,ci=new Int8Array(N).fill(-1);for(let q=0;q<N;q++){const o=off(q%w,(q/w)|0);let b=-1,bd=45;for(let k=0;k<cols.length;k++){const c=cols[k],d=Math.abs(c[0]-D[o])+Math.abs(c[1]-D[o+1])+Math.abs(c[2]-D[o+2]);if(d<bd){bd=d;b=k;}}ci[q]=b;}
  const lab=new Int32Array(N).fill(-1),M=new Uint8Array(N),F=new Uint8Array(N),comps=[],cand=[],edgeC=[];let L=0,u=null;const st=[];
  for(let q0=0;q0<N;q0++){if(ci[q0]<0||lab[q0]>=0)continue;const col=ci[q0],mem=[];let inn=0,edge=false,a=w,b=h,c=-1,d=-1;st.push(q0);lab[q0]=L;
    while(st.length){const q=st.pop(),i=q%w,j=(q/w)|0;mem.push(q);if(i+X0>=cx0&&i+X0<cx1&&j+Y0>=cy0&&j+Y0<cy1)inn++;if(i===0||j===0||i===w-1||j===h-1)edge=true;if(i<a)a=i;if(i>c)c=i;if(j<b)b=j;if(j>d)d=j;
      if(i>0&&lab[q-1]<0&&ci[q-1]===col){lab[q-1]=L;st.push(q-1);}if(i<w-1&&lab[q+1]<0&&ci[q+1]===col){lab[q+1]=L;st.push(q+1);}
      if(j>0&&lab[q-w]<0&&ci[q-w]===col){lab[q-w]=L;st.push(q-w);}if(j<h-1&&lab[q+w]<0&&ci[q+w]===col){lab[q+w]=L;st.push(q+w);}}
    L++;if(mem.length>=12)comps.push({mem,col,inn,edge,bb:[a,b,c,d]});}
  /* background colours: what runs off the search area and still fills a good part of the box (cream band, a photo) */
  const bgIn=new Float64Array(cols.length),core=Math.max(1,(cx1-cx0)*(cy1-cy0));const tl=Math.round(Math.min(bw,bh)*.03),encl=k=>k.bb[0]+X0<=bx+tl&&k.bb[1]+Y0<=by+tl&&k.bb[2]+X0>=bx+bw-1-tl&&k.bb[3]+Y0>=by+bh-1-tl;for(const k of comps)if(k.edge||encl(k)){k.bgish=true;bgIn[k.col]+=k.inn;}const bgc=k=>bgIn[k]>=core*.1;
  for(const k of comps){const {mem,col,inn}=k,n=mem.length;
    if(k.edge){/* letters merged with something that runs off (an arrow, a band): take only the part inside the box */
      if(bgc(col))continue;if(!inn){for(const q of mem)F[q]=1;continue;}edgeC.push(k);continue;}
    if(bgc(col)||k.bgish)continue;/* outline or shadow in the background colour: free to paint over */
    if(inn<n*.35||n>N*.5){for(const q of mem)F[q]=1;continue;}/* other text or picture nearby: keep it */
    cand.push(k);}
  /* letters are the colours with most area; a small blob of another colour (a face, a shirt) is kept unless it is shading that touches the letters */
  /* on a photo the stored letter colours decide: trees, roofs and sky inside the box are not letters */
  const isInk=k=>!ink||!ink.length||ink.some(c=>Math.abs(c[0]-cols[k][0])+Math.abs(c[1]-cols[k][1])+Math.abs(c[2]-cols[k][2])<45);
  if(ink&&ink.length&&cand.some(k=>isInk(k.col))){for(let z=cand.length-1;z>=0;z--)if(!isInk(cand[z].col)){for(const q of cand[z].mem)F[q]=1;cand.splice(z,1);}}
  const area=new Float64Array(cols.length);for(const k of cand)area[k.col]+=k.mem.length;const top=Math.max(0,...area),loose=new Uint8Array(N);
  for(const k of cand){if(area[k.col]>=top*.15){for(const q of k.mem)M[q]=1;const [a,b,c,d]=k.bb;u=u?[Math.min(u[0],a),Math.min(u[1],b),Math.max(u[2],c),Math.max(u[3],d)]:[a,b,c,d];}}
  /* something that runs off (an arrow, a band) in a letter colour: only its part inside the box goes; any other colour (a leaf, a frame) stays */
  for(const k of edgeC){let ib=0;const tk=!!(ink&&ink.length);if(tk)for(const q of k.mem){const i=q%w+X0,j=((q/w)|0)+Y0;if(i>=bx&&i<bx+bw&&j>=by&&j<by+bh)ib++;}if(tk&&ib<k.mem.length*.5){/* mostly outside the box: scenery in a letter-like colour (a forest behind green letters), keep it */for(const q of k.mem)F[q]=1;continue;}if(area[k.col]>=top*.15){for(const q of k.mem){const i=q%w+X0,j=((q/w)|0)+Y0;if(i>=bx&&i<bx+bw&&j>=by&&j<by+bh)M[q]=1;}}else for(const q of k.mem)F[q]=1;}
  if(!u)return null;
  /* within an outline's width of the letters (BFS distance) */
  const RN=Math.max(2,Math.round(Math.min(bw,bh)*.06)),dist=new Uint8Array(N);const mkDist=()=>{dist.fill(255);let f=[];for(let q=0;q<N;q++)if(M[q]){dist[q]=0;f.push(q);}
    for(let s=1;s<=RN&&f.length;s++){const nx=[];for(const q of f){const i=q%w;for(const r of [i>0?q-1:-1,i<w-1?q+1:-1,q-w,q+w])if(r>=0&&r<N&&dist[r]===255){dist[r]=s;nx.push(r);}}f=nx;}};
  const near=q=>dist[q]<=RN;
  let rest=cand.filter(k=>area[k.col]<top*.15);for(let pass=0;pass<3;pass++){mkDist();const nx=[];for(const k of rest){let nn=0;for(const q of k.mem)if(near(q))nn++;if(nn>=k.mem.length*.6){/* hugs the letters (outline shadow, shading), unlike a face next to them */for(const q of k.mem)M[q]=1;const [a,b,c,d]=k.bb;u=[Math.min(u[0],a),Math.min(u[1],b),Math.max(u[2],c),Math.max(u[3],d)];}else nx.push(k);}if(nx.length===rest.length)break;rest=nx;}
  for(const k of rest)for(const q of k.mem)loose[q]=1;
  /* shading in the letters that matched no main colour: spread into it from the letters, inside the box only */
  const root=new Int32Array(N).fill(-1);let fr=[];for(let q=0;q<N;q++)if(M[q]){root[q]=q;fr.push(q);}
  for(let s=0;s<(ink&&ink.length?Math.min(60,RN*2):60)&&fr.length;s++){const nx=[];for(const q of fr){const i=q%w,j=(q/w)|0,ro=off(root[q]%w,(root[q]/w)|0);for(const r of [i>0?q-1:-1,i<w-1?q+1:-1,j>0?q-w:-1,j<h-1?q+w:-1]){if(r<0||M[r]||F[r]||(ci[r]>=0&&!loose[r]))continue;const ri=r%w+X0,rj=((r/w)|0)+Y0;if(ri<bx||ri>=bx+bw||rj<by||rj>=by+bh)continue;
    const o=off(r%w,(r/w)|0);if(Math.abs(D[o]-D[ro])+Math.abs(D[o+1]-D[ro+1])+Math.abs(D[o+2]-D[ro+2])>130)continue;M[r]=1;root[r]=root[q];nx.push(r);}}fr=nx;}
  for(let q=0;q<N;q++)if(loose[q]&&!M[q])F[q]=1;
  /* sizeable patches of other colours the letters didn't reach (a face, hair): keep them */
  mkDist();const seen=new Uint8Array(N),mn=Math.max(30,N*.0005);for(let q0=0;q0<N;q0++){if(seen[q0]||M[q0]||ci[q0]>=0)continue;const g=[q0];seen[q0]=1;for(let t=0;t<g.length;t++){const q=g[t],i=q%w;for(const r of [i>0?q-1:-1,i<w-1?q+1:-1,q-w,q+w])if(r>=0&&r<N&&!seen[r]&&!M[r]&&ci[r]<0){seen[r]=1;g.push(r);}}if(g.length<mn)continue;let nn=0;for(const q of g)if(near(q))nn++;if(nn<g.length*.6)for(const q of g)F[q]=1;}
  const tc=cols.filter((_,k)=>area[k]>=top*.15&&!bgc(k));return {M,F,tc,X0,Y0,w,h,u:[u[0]+X0,u[1]+Y0,u[2]+X0+1,u[3]+Y0+1],bx,by,bw,bh};}
/* grow a hand-drawn box so it holds the whole name */
function thSnap(im,box){const W=600,H=Math.round(W*im.naturalHeight/im.naturalWidth),cv=document.createElement("canvas");cv.width=W;cv.height=H;const x=cv.getContext("2d",{willReadFrequently:true});x.drawImage(im,0,0,W,H);
  const B=thBlobs(x.getImageData(0,0,W,H).data,W,H,box);if(!B)return box;const {bx,by,bw,bh}=B,m=Math.max(3,Math.round(Math.min(bw,bh)*.03)),gx=bw*.2,gy=bh*.2,u=[Math.max(B.u[0],bx-gx),Math.max(B.u[1],by-gy),Math.min(B.u[2],bx+bw+gx),Math.min(B.u[3],by+bh+gy)];/* grow at most 20% a side */
  const nx=Math.max(0,Math.min(bx,u[0]-m)),ny=Math.max(0,Math.min(by,u[1]-m)),ex=Math.min(W,Math.max(bx+bw,u[2]+m)),ey=Math.min(H,Math.max(by+bh,u[3]+m)),r4=v=>Math.round(v*10000)/10000;
  return {x:r4(nx/W),y:r4(ny/H),w:r4((ex-nx)/W),h:r4((ey-ny)/H)};}
/* how much fine texture (leaves, gravel) surrounds the box: median local contrast on a band just outside it */
function thTex(D,W,H,x0,y0,w,h){const g=Math.max(3,Math.round(Math.min(w,h)*.06)),st=Math.max(1,Math.round(Math.sqrt(w*h)/200)),v=[];
  for(let j=Math.max(2,y0-g);j<Math.min(H-2,y0+h+g);j+=st)for(let i=Math.max(2,x0-g);i<Math.min(W-2,x0+w+g);i+=st){if(i>=x0&&i<x0+w&&j>=y0&&j<y0+h)continue;const o=(j*W+i)*4;let s0=0,s1=0,s2=0;for(let b=-2;b<=2;b++)for(let a=-2;a<=2;a++){const p=((j+b)*W+i+a)*4;s0+=D[p];s1+=D[p+1];s2+=D[p+2];}v.push(Math.abs(D[o]-s0/25)+Math.abs(D[o+1]-s1/25)+Math.abs(D[o+2]-s2/25));}
  if(!v.length)return 0;v.sort((a,b)=>a-b);return v[v.length>>1];}
/* image + original name erased: a plain band is bridged top-to-bottom; on a photo only the letters (and their outline/shadow) are painted over */
function thBase(t,im,W){const key=["b19",t.asset,W,t.erase!==false,t.tex===1,JSON.stringify(t.box),(t.ink||[]).join()].join("|");if(TH.bases.has(key))return TH.bases.get(key);
  const H=Math.round(W*im.naturalHeight/im.naturalWidth),c=document.createElement("canvas");c.width=W;c.height=H;const x=c.getContext("2d",{willReadFrequently:true});x.drawImage(im,0,0,W,H);
  if(t.erase!==false){const b=t.box,x0=Math.max(0,Math.round(b.x*W)),y0=Math.max(1,Math.round(b.y*H)),w=Math.min(W-x0,Math.round(b.w*W)),h=Math.min(H-y0-1,Math.round(b.h*H));
    const AD=w>0&&h>0?x.getImageData(0,0,W,H).data:null,pb=AD?((TH.lastTex=thTex(AD,W,H,x0,y0,w,h))>=TH.texMin||t.tex===1):false,B=AD?thBlobs(AD,W,H,b,pb?(t.ink||[]).map(hex2).filter(Boolean):null):null;
    if(B){/* letters found as blobs (even where the box cuts them): grow them over their outline, paint over from outside */
      const BR=thBorder(AD,W,H,B.X0+2,B.Y0+2,B.w-4,B.h-4),photo=BR.busy>=18,r=Math.max(4,Math.round(Math.min(B.bw,B.bh)*(photo?.045:.1))),X0=Math.max(0,B.X0-r),Y0=Math.max(0,B.Y0-r),X1=Math.min(W,B.X0+B.w+r),Y1=Math.min(H,B.Y0+B.h+r),ww=X1-X0,hh=Y1-Y0;
      const img=x.getImageData(X0,Y0,ww,hh),d=img.data;let M=new Uint8Array(ww*hh),F=new Uint8Array(ww*hh);for(let j=0;j<B.h;j++)for(let i=0;i<B.w;i++){const q=j*B.w+i,p=(j+B.Y0-Y0)*ww+i+B.X0-X0;if(B.M[q])M[p]=1;if(B.F[q])F[p]=1;}
      {/* drop hairline slivers from the keep-mask (they would show as thin lines) */const E=new Uint8Array(ww*hh);for(let j=1;j<hh-1;j++)for(let i=1;i<ww-1;i++){const q=j*ww+i;E[q]=F[q]&&F[q-1]&&F[q+1]&&F[q-ww]&&F[q+ww]&&F[q-2]&&F[q+2]&&F[q-2*ww]&&F[q+2*ww]?1:0;}
        const O=new Uint8Array(ww*hh);for(let j=2;j<hh-2;j++)for(let i=2;i<ww-2;i++){const q=j*ww+i;if(E[q]){for(let b=-2;b<=2;b++)for(let a=-2;a<=2;a++)O[q+b*ww+a]=F[q+b*ww+a];}}F=O;}
      for(let s=0;s<2;s++){const G=F.slice();for(let j=1;j<hh-1;j++)for(let i=1;i<ww-1;i++){const q=j*ww+i;if(!F[q]&&(F[q-1]||F[q+1]||F[q-ww]||F[q+ww])&&!M[q])G[q]=1;}F=G;}
      const bxa=B.bx-X0,bya=B.by-Y0,outBox=(i,j)=>i<bxa||j<bya||i>=bxa+B.bw||j>=bya+B.bh,nearTc=q=>{const o=q*4;for(const c of B.tc)if(Math.abs(c[0]-d[o])+Math.abs(c[1]-d[o+1])+Math.abs(c[2]-d[o+2])<120)return true;return false;},bg=BR.B,blend=q=>{/* a mix of a letter colour and the background: anti-aliased edge or the letters' soft shadow */const o=q*4;for(const c of B.tc){const v0=bg[0]-c[0],v1=bg[1]-c[1],v2=bg[2]-c[2],L=v0*v0+v1*v1+v2*v2;if(L<900)continue;const p0=d[o]-c[0],p1=d[o+1]-c[1],p2=d[o+2]-c[2],a=(p0*v0+p1*v1+p2*v2)/L;if(a>.8)continue;const e0=p0-a*v0,e1=p1-a*v1,e2=p2-a*v2;if(e0*e0+e1*e1+e2*e2<1600)return true;}return false;},notBg=q=>{const o=q*4;return Math.abs(d[o]-bg[0])+Math.abs(d[o+1]-bg[1])+Math.abs(d[o+2]-bg[2])>24;};
      /* the usual colour right around the patch: dark letters or shapes nearby that differ a lot from it must not be pulled in */
      const ring=[[],[],[]];{const step=Math.max(1,Math.round(Math.sqrt(ww*hh)/120));for(let j=0;j<hh;j+=step)for(let i=0;i<ww;i+=step){const q=j*ww+i;if(M[q]||F[q])continue;let near=false;for(let k=1;k<=r*2&&!near;k+=Math.max(1,r>>1))for(const [a2,b2] of [[k,0],[-k,0],[0,k],[0,-k]]){const ii=i+a2,jj=j+b2;if(ii>=0&&jj>=0&&ii<ww&&jj<hh&&M[jj*ww+ii]){near=true;break;}}if(!near)continue;const o=q*4;ring[0].push(d[o]);ring[1].push(d[o+1]);ring[2].push(d[o+2]);}}
      const med=ring[0].length>20?ring.map(v=>{v.sort((x,y)=>x-y);return v[v.length>>1];}):bg,far=q=>{const o=q*4;return Math.abs(d[o]-med[0])+Math.abs(d[o+1]-med[1])+Math.abs(d[o+2]-med[2])>(photo?170:110);};
      /* past r, keep growing only while it is still not background (white outline, its soft shadow) */
      for(let s=0;s<r*2;s++){const N=M.slice(),diag=s%2;let grew=0;for(let j=1;j<hh-1;j++)for(let i=1;i<ww-1;i++){const q=j*ww+i;if(M[q]||F[q]||(s>=r&&!(photo||s>=r*1.5?blend(q):notBg(q)||blend(q)))||(outBox(i,j)&&far(q)&&!nearTc(q)))continue;if(M[q-1]||M[q+1]||M[q-ww]||M[q+ww]||(diag&&(M[q-ww-1]||M[q-ww+1]||M[q+ww-1]||M[q+ww+1]))){N[q]=1;grew++;}}M=N;if(!grew)break;}
      /* fill sources: never the letters' own colours or kept pictures (no glow); also skip letter/background blends (soft shadows) and, on flat backgrounds, anything far from the background, unless that leaves too little to fill from */
      const mkXS=lv=>{const Z=new Uint8Array(ww*hh);let n=0;for(let q=0;q<ww*hh;q++){if(F[q]){Z[q]=1;continue;}const o=q*4;let ex=(lv>=2&&(far(q)||(!photo&&Math.abs(d[o]-bg[0])+Math.abs(d[o+1]-bg[1])+Math.abs(d[o+2]-bg[2])>110)))||(lv>=1&&blend(q));if(!ex){const db=Math.abs(d[o]-med[0])+Math.abs(d[o+1]-med[1])+Math.abs(d[o+2]-med[2]);for(const c of B.tc){const dc=Math.abs(c[0]-d[o])+Math.abs(c[1]-d[o+1])+Math.abs(c[2]-d[o+2]);if(dc<70&&dc<db){ex=true;break;}}}if(ex)Z[q]=1;else if(!M[q])n++;}return [Z,n];};
      const [X0s,n0]=mkXS(0);let XS=X0s;for(const lv of [2,1]){const [Z,n]=mkXS(lv);if(n>=n0*.3){XS=Z;break;}}/* never fill from the letters' own colours or from kept pictures and their soft edges (no glow) */
      for(let s=0;s<3;s++){const Z=XS.slice();for(let j=1;j<hh-1;j++)for(let i=1;i<ww-1;i++){const q=j*ww+i;if(!Z[q]&&F[q-1]+F[q+1]+F[q-ww]+F[q+ww]+XS[q-1]+XS[q+1]+XS[q-ww]+XS[q+ww]>0&&!M[q])Z[q]=1;}XS.set(Z);}
      const XP=photo&&pb?(()=>{/* photo sources: anything but leftover letter-coloured pixels */const Z=new Uint8Array(ww*hh);for(let q=0;q<ww*hh;q++){const o=q*4;for(const c of B.tc)if(Math.abs(c[0]-d[o])+Math.abs(c[1]-d[o+1])+Math.abs(c[2]-d[o+2])<60){Z[q]=1;break;}}/* only near the hole: the same green in a forest further away is fine to copy */const dd=new Int16Array(ww*hh).fill(-1);let fr=[];for(let q=0;q<ww*hh;q++)if(M[q]){dd[q]=0;fr.push(q);}for(let s2=1;s2<=r*3&&fr.length;s2++){const nx=[];for(const q of fr){const i=q%ww;for(const t2 of [i>0?q-1:-1,i<ww-1?q+1:-1,q-ww,q+ww])if(t2>=0&&t2<ww*hh&&dd[t2]<0){dd[t2]=s2;nx.push(t2);}}fr=nx;}for(let q=0;q<ww*hh;q++)if(Z[q]&&dd[q]<0)Z[q]=0;return Z;})():null;if(XP){/* swallow the rest of the outline (letter-coloured pixels touching the hole) so it is not copied around */for(let s2=0;s2<r*2;s2++){let g=0;const N2=M.slice();for(let j=1;j<hh-1;j++)for(let i=1;i<ww-1;i++){const q=j*ww+i;if(M[q]||!XP[q])continue;if(M[q-1]||M[q+1]||M[q-ww]||M[q+ww]){N2[q]=1;g++;}}M=N2;if(!g)break;}for(let s2=0;s2<2;s2++){const N2=M.slice();for(let j=1;j<hh-1;j++)for(let i=1;i<ww-1;i++){const q=j*ww+i;if(!M[q]&&!F[q]&&(M[q-1]||M[q+1]||M[q-ww]||M[q+ww]))N2[q]=1;}M=N2;}}if(photo&&pb){/* two more px, kept parts included: the outline's anti-aliased outer rim would show as a thin line */for(let s2=0;s2<2;s2++){const N2=M.slice();for(let j=1;j<hh-1;j++)for(let i=1;i<ww-1;i++){const q=j*ww+i;if(!M[q]&&(M[q-1]||M[q+1]||M[q-ww]||M[q+ww]))N2[q]=1;}M=N2;}}if(!(photo&&pb&&thShiftFill(d,ww,hh,M,XP,B.tc)))thFillSmooth(d,ww,hh,M,XS);x.putImageData(img,X0,Y0);}
    else if(w>0&&h>0){const all=x.getImageData(0,0,W,H).data,{busy}=thBorder(all,W,H,x0,y0,w,h);
      if(busy<18||!(t.ink&&t.ink.length)){const top=x.getImageData(x0,y0-1,w,1).data,bot=x.getImageData(x0,y0+h,w,1).data,out=x.createImageData(w,h),o=out.data;
        for(let j=0;j<h;j++){const a=(j+1)/(h+1);for(let i=0;i<w;i++){const p=i*4,q=(j*w+i)*4;for(let k=0;k<3;k++)o[q+k]=top[p+k]*(1-a)+bot[p+k]*a;o[q+3]=255;}}
        x.putImageData(out,x0,y0);}
      else{const ink=t.ink.map(hex2).filter(Boolean),r=Math.max(2,Math.round(Math.min(w,h)*.02)),pad=r+3,X0=Math.max(0,x0-pad),Y0=Math.max(0,y0-pad),X1=Math.min(W,x0+w+pad),Y1=Math.min(H,y0+h+pad),ww=X1-X0,hh=Y1-Y0;
        const img=x.getImageData(X0,Y0,ww,hh),d=img.data;let M=new Uint8Array(ww*hh);
        for(let j=y0-Y0;j<y0-Y0+h;j++)for(let i=x0-X0;i<x0-X0+w;i++){const o=(j*ww+i)*4,p=[d[o],d[o+1],d[o+2]];if(ink.some(c=>cdist(c,p)<75))M[j*ww+i]=1;}
        for(let s=0;s<r;s++){const N=M.slice();for(let j=1;j<hh-1;j++)for(let i=1;i<ww-1;i++){const q=j*ww+i;if(!M[q]&&(M[q-1]||M[q+1]||M[q-ww]||M[q+ww]))N[q]=1;}M=N;}
        thInpaint(d,ww,hh,M);x.putImageData(img,X0,Y0);}}}
  if(TH.bases.size>40)TH.bases.clear();TH.bases.set(key,c);return c;}
const THSUF=["정형외과","신경외과","한방병원","요양병원","재활병원","한의원","병원","의원","치과","피부과","안과","내과","외과","클리닉","교통사고","입원","치료","추천"];
/* ways to show the text: as typed (Enter = line break), one line, or two lines split at a space / before a clinic word / mid-word */
function thLayouts(text){const raw=String(text||"").replace(/\r/g,"").split("\n").map(x=>x.trim()).filter(Boolean);if(raw.length>1)return [raw];
  const t=raw[0]||"";if(!t)return [];const out=[[t]];
  const sp=[...t.matchAll(/ +/g)].map(m=>[t.slice(0,m.index),t.slice(m.index+m[0].length)]);
  let two=sp.length?sp.sort((a,b)=>Math.abs(a[0].length-a[1].length)-Math.abs(b[0].length-b[1].length))[0]:null;
  if(!two&&t.length>=5){for(const w of THSUF){const k=t.lastIndexOf(w);if(k>=2&&k+w.length===t.length){two=[t.slice(0,k),w];break;}}
    if(!two){for(const w of THSUF){const k=t.indexOf(w);if(k>=2&&t.length-k-w.length>=0&&k<t.length-1){two=[t.slice(0,k),t.slice(k)];break;}}}
    if(!two&&t.length>=6){const h=Math.ceil(t.length/2);two=[t.slice(0,h),t.slice(h)];}}
  if(two&&two[0]&&two[1])out.push(two);return out;}
/* r1: a two-line keyword can show its first part (usually the area) smaller and the second part (the treatment) bigger, as many clinic thumbnails do */
function thKs(t,lines){return lines.length===2&&t.r1&&t.r1<1?[t.r1,1]:lines.map(()=>1);}
function thFit(x,lines,fam,wt,t,bw,bh,sc){const LH=1.18;let size=100;const set=sz=>{x.font=`${wt} ${sz}px "${fam}"`;if("letterSpacing" in x)x.letterSpacing=`${-(t.spacing??3)/100*sz}px`;};
  set(size);const ks=thKs(t,lines),ms=lines.map(l=>x.measureText(l)),tw=Math.max(...ms.map((m,i)=>m.width*ks[i])),asc=Math.max(...ms.map(m=>m.actualBoundingBoxAscent||size*.8)),des=Math.max(...ms.map(m=>m.actualBoundingBoxDescent||size*.15));
  const n=lines.length,th=asc*ks[0]+des*ks[n-1]+ks.slice(1).reduce((a,k)=>a+k*size*LH,0);const f=Math.min(bw*sc/tw,bh*sc/th);return {size:size*f,asc:asc*f,des:des*f,step:size*LH*f,tw:tw*f,th:th*f,set,ks};}
function thDraw(t,im,text,W){const base=thBase(t,im,W),c=document.createElement("canvas");c.width=base.width;c.height=base.height;const x=c.getContext("2d");const tn=t.tone;if(tn&&(tn.h||tn.s!==100||tn.b!==100))x.filter=`hue-rotate(${tn.h||0}deg) saturate(${tn.s??100}%) brightness(${tn.b??100}%)`;x.drawImage(base,0,0);x.filter="none";
  const lays=thLayouts(text);if(!lays.length)return c;
  const [fam,wt]=fontOf(t),b=t.box,bx=b.x*c.width,by=b.y*c.height,bw=b.w*c.width,bh=b.h*c.height,sc=(t.size||92)/100;
  const swp=(t.sw||0)/100,sdp=(t.sd||0)/100,pad=1+2*swp+sdp;
  /* biggest letters wins; a two-line split must be clearly bigger (8%) to beat one line */
  let best=null,bl=null;for(const L of lays){const f=thFit(x,L,fam,wt,t,bw/(1+(2*swp+sdp)*.6),bh/pad,sc);const score=f.size*(L.length>1&&lays.length>1?0.92:1);if(!best||score>best.score){best={...f,score};bl=L;}}
  best.set(best.size);const ks=best.ks||bl.map(()=>1),top=by+(bh-best.th)/2+best.asc*ks[0],ys=[top];for(let i=1;i<bl.length;i++)ys.push(ys[i-1]+best.step*ks[i]);
  const g=x.createLinearGradient(bx+(bw-best.tw)/2,0,bx+(bw+best.tw)/2,0);g.addColorStop(0,t.c1||"#0a5fc8");g.addColorStop(1,t.c2||"#16c0ee");
  const left=t.align==="left";x.textBaseline="alphabetic";x.textAlign=left?"left":"center";x.lineJoin="round";x.miterLimit=2;const cx=left?bx:bx+bw/2,sz=best.size,each=f=>bl.forEach((l,i)=>{if(ks[i]!==1||ks.some(k=>k!==1))best.set(sz*ks[i]);f(l,cx,ys[i],i);});
  /* hl: a marker bar behind the 2nd line (every line with hlAll), the way Naver thumbnails stress a word */
  if(t.hl){x.save();each((l,X,Y,i)=>{if(bl.length>1&&i===0&&!t.hlAll)return;const s2=sz*(ks[i]||1),w=x.measureText(l).width,lx=left?X:X-w/2,px=s2*.16;x.fillStyle=t.hlAll&&i>0&&t.hl2?t.hl2:t.hl;ndRound(x,lx-px,Y-s2*.9,w+px*2,s2*1.06,s2*.08);x.fill();});x.restore();}
  if(sdp>0){const a=(t.sdir??45)*Math.PI/180,dx=Math.cos(a)*sdp*sz,dy=Math.sin(a)*sdp*sz;x.fillStyle=t.shadow||"#000";x.strokeStyle=t.shadow||"#000";x.lineWidth=2*swp*sz;
    each((l,X,Y)=>{if(swp>0)x.strokeText(l,X+dx,Y+dy);x.fillText(l,X+dx,Y+dy);});}
  if(swp>0){x.strokeStyle=t.stroke||"#fff";x.lineWidth=2*swp*sz;each((l,X,Y)=>x.strokeText(l,X,Y));}
  each((l,X,Y,i)=>{x.fillStyle=i>0&&t.l2?t.l2:g;x.fillText(l,X,Y);});return c;}
function thColors(im,box){const st=thStyle(im,box);return st?[st.c1,st.c2]:null;}
const thLook=st=>st?{c1:st.c1,c2:st.c2,stroke:st.stroke,sw:st.sw,shadow:st.shadow,sd:st.sd,sdir:st.sdir,ink:st.ink}:null;
function thName(cid,text){return `${(S.clients.get(cid)||{}).name||"썸네일"}_${String(text).replace(/\s+/g," ").replace(/[\\/:*?"<>|]/g,"").trim()}.jpg`;}
function canvasJpg(c){return new Promise(ok=>c.toBlob(b=>ok(b),"image/jpeg",.92));}
function renderThumb(){
  const el=$("view-thumb");if(!S.loadedC||!S.loadedK){el.innerHTML="";TH.built="";return;}
  if(!TH.cid||!S.clients.has(TH.cid))TH.cid=S.sel&&S.clients.has(S.sel)?S.sel:sortedClients()[0]?.[0];
  const tl=thumbsOf(TH.cid);if(!TH.tid||!tl.some(([id])=>id===TH.tid))TH.tid=tl[0]?.[0]||null;
  const t=TH.tid?S.thumbs.get(TH.tid):null,kws=kwsOf(TH.cid);
  const key=JSON.stringify([TH.cmp,TH.cmpk,TH.cid,TH.tid,t,tl.map(([id,x])=>[id,thNeed(x)]),kws.map(([id,k])=>[id,k.keyword]),!!assetsNs,TH.busy,sortedClients().map(([id,c])=>c.name)]);
  if(key===TH.built)return;TH.built=key;
  const canUp=!!assetsNs&&canWrite;
  el.innerHTML=`<div class="stack">
    <div class="hero"><div><div class="eyebrow">Thumbnails</div><h1>썸네일 만들기</h1><p>업체 썸네일 틀을 올려두면 가운데 업체 이름 자리에 키워드를 넣어서 키워드마다 썸네일을 만들어요.</p></div></div>
    <div class="th-grid">
      <div class="stack">
        <div class="panel"><div class="panel-h"><h2>업체와 틀</h2></div><div class="panel-b stack" style="gap:12px">
          <label class="th-l">업체<select id="th-client">${sortedClients().map(([id,x])=>`<option value="${esc(id)}" ${id===TH.cid?"selected":""}>${esc(x.name)} (${thumbsOf(id).length})</option>`).join("")}</select></label>
          <div class="th-tpls">${tl.map(([id,x],i)=>`<button class="th-tpl" data-thtpl="${esc(id)}" aria-pressed="${id===TH.tid}" title="${esc(x.name||"")}"><img src="${BLOBP}${esc(x.asset)}" alt="틀 ${i+1}" loading="lazy">${thNeed(x)?`<span class="th-need">자리 확인</span>`:""}</button>`).join("")||`<p class="hint">아직 이 업체 틀이 없어요.</p>`}</div>
          ${canUp?`<label class="btn primary th-up">${TH.busy?"올리는 중…":"썸네일 틀 올리기"}<input type="file" id="th-file" accept="image/png,image/jpeg,image/webp" multiple hidden ${TH.busy?"disabled":""}></label>
          <p class="hint">여러 장을 한 번에 올려도 돼요. 파일 이름에 업체 이름이 있으면 (예: 숨쉬는 한의원_02.jpg) 그 업체에 자동으로 넣고, 없으면 지금 고른 업체에 넣어요.</p>`:`<p class="hint">틀을 올리려면 편집 권한이 있는 계정으로 열어 주세요.</p>`}
        </div></div>
        ${t?`<div class="panel"><div class="panel-h"><h2>글자 자리와 모양</h2>${canWrite?`<button class="btn small" data-thdel="${esc(TH.tid)}">이 틀 삭제</button>`:""}</div><div class="panel-b stack" style="gap:12px">
          ${thNeed(t)?`<div class="th-warn">${t.boxAuto?"글자 자리를 자동으로 잡아 둔 틀이에요. 빨간 네모가 업체 이름을 다 덮는지 한 번 봐 주세요. 맞으면 그대로 쓰면 되고, 아니면 이름 위를 드래그하세요.":"아직 글자 자리를 안 잡은 틀이에요. 이대로 두면 원래 글자 조각이 남을 수 있어요. 업체 이름 위를 드래그하거나 자동 찾기를 눌러 주세요."}${canWrite?` <button class="btn small" data-thfind="1">글자 자리 자동 찾기</button>${t.boxAuto?` <button class="btn small" data-thok="1">맞아요</button>`:""}`:""}</div>`:""}
          <p class="hint">업체 이름이 있던 곳을 사진 위에서 드래그해서 대충 지정하세요. 네모가 글자를 다 덮지 않아도 글자 전체를 찾아서 칸을 넓히고, 원래 글자를 지운 뒤 그 자리에 키워드를 넣어요.</p>
          <div class="th-ed"><canvas id="th-edit"></canvas></div>
          <div class="cform">
            <label class="th-l">글꼴<select id="th-font">${TFONTS.map(([f,,n])=>`<option value="${esc(f)}" ${fontOf(t)[0]===f?"selected":""}>${esc(n)}</option>`).join("")}</select></label>
            <label class="th-l">왼쪽 색<input type="color" id="th-c1" value="${esc(t.c1||"#0a5fc8")}"></label>
            <label class="th-l">오른쪽 색<input type="color" id="th-c2" value="${esc(t.c2||"#16c0ee")}"></label>
            <label class="th-l">글자 크기 ${t.size||92}%<input type="range" id="th-size" min="60" max="100" value="${t.size||92}"></label>
            <label class="th-l">자간 ${-(t.spacing??3)}<input type="range" id="th-sp" min="-2" max="10" value="${t.spacing??3}"></label>
            <label class="th-l">테두리 색<input type="color" id="th-stc" value="${esc(t.stroke||"#ffffff")}"></label>
            <label class="th-l">테두리 두께 ${t.sw||0}${t.sw?"":" (없음)"}<input type="range" id="th-sw" min="0" max="20" value="${t.sw||0}"></label>
            <label class="th-l">그림자 색<input type="color" id="th-shc" value="${esc(t.shadow||"#000000")}"></label>
            <label class="th-l">그림자 거리 ${t.sd||0}${t.sd?"":" (없음)"}<input type="range" id="th-sd" min="0" max="15" value="${t.sd||0}"></label>
            <label class="th-l"><span><input type="checkbox" id="th-l2on" ${t.l2?"checked":""}> 두 줄일 때 아랫줄 색 다르게</span><input type="color" id="th-l2" value="${esc(t.l2||thL2(t))}" ${t.l2?"":"disabled"}></label>
            <label class="th-l">두 줄일 때 윗줄 크기 ${t.r1&&t.r1<1?Math.round(t.r1*100)+"%":"(같게)"}<input type="range" id="th-r1" min="55" max="100" step="5" value="${t.r1&&t.r1<1?Math.round(t.r1*100):100}"></label>
          </div>
          <div class="row" style="gap:10px;flex-wrap:wrap"><label class="th-chk"><input type="checkbox" id="th-erase" ${t.erase!==false?"checked":""}> 원래 글자 지우기</label><button class="btn small" data-thcolor="1">원래 글자 모양 가져오기</button></div>
          <div class="th-looks"><span class="th-l">다른 느낌</span><div class="row" style="gap:6px;flex-wrap:wrap">${LOOKS.map((L,i)=>`<button class="btn small" data-thlook="${i}" aria-pressed="${!t.mix&&t.look===i}">${esc(L.n)}</button>`).join("")}${t.orig?`<button class="btn small" data-thlook="orig">처음 모양으로</button>`:""}</div>
            <label class="th-chk"><input type="checkbox" id="th-mix" ${t.mix?"checked":""}> 키워드마다 다른 느낌으로 (같은 틀로 여러 장 올릴 때 서로 달라 보이게)</label></div>
        </div></div>
        <div class="panel"><div class="panel-h"><h2>새 디자인 만들기</h2></div><div class="panel-b" id="th-nd"></div></div>`:""}
      </div>
      <div class="panel"><div class="panel-h"><h2>키워드 썸네일 <span class="cnt">${kws.length}</span></h2><div class="row" style="gap:6px">${t&&kws.length&&tl.length>1?`<button class="btn small" data-thcmp="1" aria-pressed="${TH.cmp}">${TH.cmp?"키워드별로 보기":"틀 비교"}</button>`:""}${t&&kws.length?`<button class="btn primary small" data-thzip="1">전체 받기 (zip)</button>`:""}</div></div><div class="panel-b">
        ${TH.cmp&&t&&kws.length&&tl.length>1?(()=>{const ck=kws.some(([id])=>id===TH.cmpk)?TH.cmpk:kws[0][0];TH.cmpk=ck;return `<p class="hint" style="margin-bottom:10px">한 키워드를 이 업체의 모든 틀에 넣어 봤어요. 마음에 드는 틀을 누르면 그 틀로 바뀌어요.</p><label class="th-l" style="margin-bottom:10px">키워드<select id="th-cmpk">${kws.map(([id,k])=>`<option value="${esc(id)}" ${id===ck?"selected":""}>${esc(k.keyword)}</option>`).join("")}</select></label><div class="th-cmp">${tl.map(([id,x],i)=>`<figure data-thtpl="${esc(id)}" aria-pressed="${id===TH.tid}"><canvas data-thcmpcv="${esc(id)}"></canvas><figcaption>틀 ${i+1}${id===TH.tid?" · 지금 고른 틀":""}${thNeed(x)?" · 자리 확인":""}</figcaption></figure>`).join("")}</div>`;})():""}
        ${TH.cmp&&t&&kws.length&&tl.length>1?"":`
        ${!t?`<p class="hint">왼쪽에서 틀을 올리면 키워드마다 썸네일이 여기에 만들어져요.</p>`:!kws.length?`<p class="hint">이 업체에 키워드가 없어요.</p>`:`<p class="hint" style="margin-bottom:10px">칸 모양에 맞춰 한 줄이나 두 줄로 자동 배치해요. 줄을 직접 나누려면 글자 칸에서 Enter를 누르세요. 고친 글자는 저장되지 않으니 받기 전에 고쳐 주세요.</p><div class="th-out">${kws.map(([id,k])=>`<figure class="th-card"><canvas data-thcv="${esc(id)}"></canvas><figcaption><textarea class="th-text" rows="2" data-thtext="${esc(id)}" aria-label="${esc(k.keyword)} 썸네일 글자" placeholder="${esc(k.keyword)}">${esc(TH.texts[id]??k.keyword)}</textarea><button class="btn small" data-thone="${esc(id)}">받기</button></figcaption></figure>`).join("")}</div>`}`}
      </div></div>
    </div></div>`;
  if(t){thPaint(t);ndShow();}
}
async function thPaint(t){const built=TH.built;let im;try{im=await thImg(t.asset);}catch(_){toast("틀 이미지를 불러오지 못했어요");return;}
  await fontReady(t,kwsOf(TH.cid).map(([id,k])=>TH.texts[id]??k.keyword).join("")+"가");if(built!==TH.built)return;
  thEditor(t,im);document.querySelectorAll("canvas[data-thcv]").forEach(cv=>thCard(cv,t,im));
  const kid=TH.cmpk,k=kid&&K().get(kid);if(TH.cmp&&k){const txt=TH.texts[kid]??k.keyword;for(const cv of document.querySelectorAll("canvas[data-thcmpcv]")){const tt=S.thumbs.get(cv.dataset.thcmpcv);if(!tt)continue;
    try{const im2=await thImg(tt.asset);await fontReady(tt,txt);if(built!==TH.built)return;const c=thDraw(thFor(tt,kid),im2,txt,360);cv.width=c.width;cv.height=c.height;cv.getContext("2d").drawImage(c,0,0);}catch(_){}}}}
function thCard(cv,t,im){const id=cv.dataset.thcv,k=K().get(id);if(!k)return;const c=thDraw(thFor(t,id),im,TH.texts[id]??k.keyword,PREV);cv.width=c.width;cv.height=c.height;cv.getContext("2d").drawImage(c,0,0);}
function thEditor(t,im,box){const cv=$("th-edit");if(!cv)return;const W=PREV,H=Math.round(W*im.naturalHeight/im.naturalWidth);cv.width=W;cv.height=H;const x=cv.getContext("2d");x.drawImage(im,0,0,W,H);
  const b=box||t.box;x.fillStyle="rgba(0,0,0,.35)";x.fillRect(0,0,W,b.y*H);x.fillRect(0,(b.y+b.h)*H,W,H);x.fillRect(0,b.y*H,b.x*W,b.h*H);x.fillRect((b.x+b.w)*W,b.y*H,W,b.h*H);
  x.strokeStyle="#ff2d2d";x.lineWidth=2;x.strokeRect(b.x*W,b.y*H,b.w*W,b.h*H);}
async function thSave(patch,msg){if(!TH.tid)return;await write(()=>db.collection("thumbs").doc(TH.tid).update(patch),msg);}
async function thUpload(files){if(!assetsNs||!files.length)return;TH.busy=true;TH.built="";render();let ok=0,fail=0;const tally={};
  for(const f of files){try{const cid=matchClient(f.name)||TH.cid;const bmp=await createImageBitmap(f);const w=bmp.width,h=bmp.height;bmp.close&&bmp.close();
      const type=/png$/i.test(f.name)?"image/png":/webp$/i.test(f.name)?"image/webp":"image/jpeg";const r=await assetsNs.upload(f,f.type?undefined:{type});
      let box={...THDEF},auto=false;let look={c1:"#0a5fc8",c2:"#16c0ee",sw:0,sd:0,ink:[]};try{const im=await thImg(r.id);const fb=thFind(im,box);if(JSON.stringify(fb)!==JSON.stringify(box)){box=fb;auto=true;}const st=thLook(thStyle(im,box));if(st)look=st;}catch(_){}
      await db.collection("thumbs").doc().set({clientId:cid,asset:r.id,name:f.name,w,h,box,...(auto?{boxAuto:true}:{}),erase:true,...look,font:"Noto Sans KR",size:92,spacing:3,createdAt:Date.now()});
      tally[cid]=(tally[cid]||0)+1;ok++;}catch(e){fail++;console.warn(e);}}
  TH.busy=false;TH.built="";const names=Object.keys(tally).map(id=>(S.clients.get(id)||{}).name).filter(Boolean);
  toast(fail?`${ok}장 올리고 ${fail}장은 실패했어요`:`${names.join(", ")}에 틀 ${ok}장을 넣었어요`);
  const only=Object.keys(tally);if(only.length===1){TH.cid=only[0];TH.tid=null;}render();}
async function thDownload(ids){if(!downloads){toast("이 화면에서는 파일을 받을 수 없어요");return;}const t=S.thumbs.get(TH.tid);if(!t)return;
  let im;try{im=await thImg(t.asset);}catch(_){toast("틀 이미지를 불러오지 못했어요");return;}const W=im.naturalWidth;
  const items=ids.map(id=>[id,TH.texts[id]??(K().get(id)||{}).keyword]).filter(([,s])=>s);await fontReady(t,items.map(x=>x[1]).join(""));
  try{if(items.length===1){const b=await canvasJpg(thDraw(thFor(t,items[0][0]),im,items[0][1],W));await downloads.save({filename:thName(TH.cid,items[0][1]),data:b});useLog("thumb",1);return;}
    toast("썸네일 만드는 중…");if(!window.JSZip)await new Promise((ok,no)=>{const s=document.createElement("script");s.src="https://cdnjs.cloudflare.com/ajax/libs/jszip/3.10.1/jszip.min.js";s.onload=ok;s.onerror=no;document.head.appendChild(s);});
    const z=new JSZip(),used=new Set();for(const [kid,s] of items){let n=thName(TH.cid,s),i=2;while(used.has(n))n=n.replace(/(_\d+)?\.jpg$/,`_${i++}.jpg`);used.add(n);z.file(n,await canvasJpg(thDraw(thFor(t,kid),im,s,W)));}
    const blob=await z.generateAsync({type:"blob"});await downloads.save({filename:`썸네일_${(S.clients.get(TH.cid)||{}).name||""}_${today()}.zip`,data:blob});useLog("thumb",items.length);}
  catch(e){if(e&&e.code==="declined")return;toast("파일을 만들지 못했어요");console.warn(e);}}
/* ---------- new designs: whole new layouts built from a template's picture and colours; saving one adds it as a new template (no text in it), so keyword thumbnails and rank matching work as usual ---------- */
const ND={kw:0,tid:null,list:null,busy:false,seed:0,pick:"auto",file:null,col:"auto",icon:"auto",sub:null,tel:null,phc:null};
const NDC={auto:null,navy:[28,78,168],red:[196,36,52],green:[22,128,82],purple:[108,58,196],orange:[232,106,28],gold:[34,32,30]};
const NDCN={auto:"업체 색",navy:"파랑",red:"빨강",green:"초록",purple:"보라",orange:"주황",gold:"검정+금색"};
function ndOpt(cid){try{return JSON.parse(localStorage.getItem("gs-nd-"+cid)||"{}")}catch(_){return {}}}
function ndOptSave(cid,o){try{localStorage.setItem("gs-nd-"+cid,JSON.stringify(o))}catch(_){}}
function ndHsl(c){const r=c[0]/255,g=c[1]/255,b=c[2]/255,mx=Math.max(r,g,b),mn=Math.min(r,g,b),l=(mx+mn)/2;let h=0,s2=0;if(mx!==mn){const d=mx-mn;s2=l>.5?d/(2-mx-mn):d/(mx+mn);h=mx===r?(g-b)/d+(g<b?6:0):mx===g?(b-r)/d+2:(r-g)/d+4;h/=6;}return [h,s2,l];}
function ndRgb(h,s2,l){const f=n=>{const k=(n+h*12)%12,a=s2*Math.min(l,1-l);return 255*(l-a*Math.max(-1,Math.min(k-3,9-k,1)));};return [f(0),f(8),f(4)];}
/* muddy template colours (greys, browns) make dull designs: keep the hue, lift the saturation and settle the lightness */
function ndVivid(c){const [h,s2,l]=ndHsl(c);if(s2<.08&&Math.abs(l-.5)<.4)return c;return ndRgb(h,Math.max(s2,.5),Math.min(.46,Math.max(.3,l)));}
function ndPal(main,gold){const dark=ndLum(main)>110?ndMix(main,[0,0,0],.5):ndMix(main,[0,0,0],.25),light=ndMix(main,[255,255,255],.88);
  const [h]=ndHsl(main),warm=h<.17||h>.9;return {main,dark,light,ink:dark,gold:!!gold,acc:gold?[232,196,110]:warm?[255,236,150]:[255,214,64]};}
function ndHex(c){return "#"+c.map(v=>Math.max(0,Math.min(255,Math.round(v))).toString(16).padStart(2,"0")).join("");}
function ndMix(a,b,k){return a.map((v,i)=>v*(1-k)+b[i]*k);}
function ndLum(c){return .2126*c[0]+.7152*c[1]+.0722*c[2];}
function ndPalette(t,base){const W=48,H=Math.max(1,Math.round(48*base.height/base.width)),c=document.createElement("canvas");c.width=W;c.height=H;const x=c.getContext("2d",{willReadFrequently:true});x.drawImage(base,0,0,W,H);const d=x.getImageData(0,0,W,H).data;
  const bins=new Map();for(let q=0;q<d.length;q+=4){const k=(d[q]>>5)<<6|(d[q+1]>>5)<<3|(d[q+2]>>5);let e=bins.get(k);if(!e){e={n:0,s:[0,0,0]};bins.set(k,e);}e.n++;e.s[0]+=d[q];e.s[1]+=d[q+1];e.s[2]+=d[q+2];}
  const cols=[...bins.values()].sort((a,b)=>b.n-a.n).map(e=>e.s.map(v=>v/e.n));
  const sat=c=>Math.max(...c)-Math.min(...c);const ink=hex2(t.c1||"")||cols.find(c=>ndLum(c)<110)||[40,40,40];
  let main=cols.slice(0,12).sort((a,b)=>sat(b)-sat(a))[0]||ink;if(sat(main)<40)main=sat(ink)>40?ink:main;
  const dark=ndLum(main)>120?ndMix(main,[0,0,0],.55):main,light=ndMix(main,[255,255,255],.86);return {main,dark,light,ink};}
function ndCover(x,img,dx,dy,dw,dh,zoom,fx,fy){const s=Math.max(dw/img.width,dh/img.height)*(zoom||1),sw=dw/s,sh=dh/s,sx=Math.max(0,Math.min(img.width-sw,(img.width-sw)*(fx??.5))),sy=Math.max(0,Math.min(img.height-sh,(img.height-sh)*(fy??.5)));x.drawImage(img,sx,sy,sw,sh,dx,dy,dw,dh);}
function ndRound(x,a,b,w,h,r){x.beginPath();x.moveTo(a+r,b);x.arcTo(a+w,b,a+w,b+h,r);x.arcTo(a+w,b+h,a,b+h,r);x.arcTo(a,b+h,a,b,r);x.arcTo(a,b,a+w,b,r);x.closePath();}
function ndName(x,name,cx,cy,maxw,size,color,font){x.save();x.font=`900 ${size}px "${font}"`;x.textAlign="center";x.textBaseline="middle";const m=x.measureText(name).width;if(m>maxw)x.font=`900 ${size*maxw/m}px "${font}"`;x.fillStyle=color;x.fillText(name,cx,cy);x.restore();}
/* each layout draws the picture without any keyword and says where the keyword goes and how it looks.
   Modelled on clinic thumbnails that do well on Naver: one huge, very bold keyword (two lines at most), strong contrast, a small clinic-name label, and either a solid colour or a real photo with a solid band */
function ndPhotoOr(x,ph,p,a,b,w,h,zoom,fy){if(ph){x.save();x.filter="saturate(1.18) contrast(1.07) brightness(1.03)";ndCover(x,ph,a,b,w,h,zoom,.5,fy);x.restore();return;}const g=x.createLinearGradient(a,b,a+w,b+h);g.addColorStop(0,ndHex(p.light));g.addColorStop(1,ndHex(ndMix(p.main,[255,255,255],.55)));x.fillStyle=g;x.fillRect(a,b,w,h);
  x.save();x.beginPath();x.rect(a,b,w,h);x.clip();x.globalAlpha=.18;x.fillStyle=ndHex(p.main);x.beginPath();x.arc(a+w*.85,b+h*.3,Math.min(w,h)*.55,0,7);x.fill();x.globalAlpha=.12;x.beginPath();x.arc(a+w*.1,b+h*.95,Math.min(w,h)*.45,0,7);x.fill();x.restore();}
function ndPill(x,text,cx,cy,h,bg,fg,ft,maxw){x.save();x.font=`900 ${h*.52}px "${ft}"`;let tw=x.measureText(text).width;if(maxw&&tw>maxw-h){x.font=`900 ${h*.52*(maxw-h)/tw}px "${ft}"`;tw=maxw-h;}const w=tw+h*1.1;x.fillStyle=bg;ndRound(x,cx-w/2,cy-h/2,w,h,h/2);x.fill();x.fillStyle=fg;x.textAlign="center";x.textBaseline="middle";x.fillText(text,cx,cy+h*.03);x.restore();}
const NDK={font:"Black Han Sans",spacing:2,sw:0,sd:0,sdir:90,shadow:"#000000",stroke:"#ffffff",size:96};
const NDL=[
  {n:"색 배경 큰 글씨",ph:false,f:(x,W,H,ph,bl,p,nm,ft)=>{const g=x.createLinearGradient(0,0,W,H);g.addColorStop(0,ndHex(ndMix(p.main,[0,0,0],.2)));g.addColorStop(1,ndHex(p.dark));x.fillStyle=g;x.fillRect(0,0,W,H);
    x.save();x.globalAlpha=.1;x.fillStyle="#ffffff";x.beginPath();x.arc(W*.92,H*.08,W*.42,0,7);x.fill();x.restore();
    ndName(x,nm,W*.5,H*.87,W*.7,H*.05,"#ffffff",ft);if(p.sub)ndName(x,p.sub,W/2,H*.1,W*.84,H*.045,"rgba(255,255,255,.9)",ft);
    return {box:{x:.08,y:.17,w:.84,h:.56},look:{...NDK,c1:"#ffffff",c2:"#ffffff",l2:ndHex(ndMix(p.main,[255,255,255],.7)),sd:2,shadow:ndHex(ndMix(p.dark,[0,0,0],.5))}};}},
  {n:"사진 + 아래 띠",ph:true,f:(x,W,H,ph,bl,p,nm,ft)=>{ndPhotoOr(x,ph,p,0,0,W,H*.62,1.05,.45);x.fillStyle=ndHex(p.dark);x.fillRect(0,H*.6,W,H*.4);
    ndPill(x,nm,W/2,H*.6,H*.075,ndHex(p.main),"#ffffff",ft,W*.8);
    return {box:{x:.05,y:.67,w:.9,h:.29},look:{...NDK,c1:"#ffffff",c2:"#ffffff",size:98}};}},
  {n:"색 배경 + 흰 카드",ph:false,f:(x,W,H,ph,bl,p,nm,ft)=>{x.fillStyle=ndHex(p.main);x.fillRect(0,0,W,H);x.save();x.globalAlpha=.15;x.fillStyle="#ffffff";for(let k=0;k<6;k++){x.beginPath();x.arc(W*(.1+k*.17),H*.08,W*.02,0,7);x.fill();}x.restore();
    x.save();x.shadowColor="rgba(0,0,0,.22)";x.shadowBlur=W*.03;x.shadowOffsetY=W*.01;x.fillStyle="#ffffff";ndRound(x,W*.07,H*.2,W*.86,H*.56,W*.06);x.fill();x.restore();
    ndPill(x,nm,W/2,H*.2,H*.08,ndHex(p.dark),"#ffffff",ft,W*.7);x.fillStyle=ndHex(p.dark);x.fillRect(0,H*.86,W,H*.14);ndName(x,nm,W/2,H*.93,W*.6,H*.045,"#ffffff",ft);
    return {box:{x:.12,y:.29,w:.76,h:.4},look:{...NDK,c1:ndHex(p.dark),c2:ndHex(p.dark),l2:ndHex(ndLum(p.main)>170?p.dark:p.main)}};}},
  {n:"흰 배경 두 줄",ph:false,f:(x,W,H,ph,bl,p,nm,ft)=>{x.fillStyle="#ffffff";x.fillRect(0,0,W,H);x.fillStyle=ndHex(p.main);ndRound(x,W*.42,H*.04,W*.16,H*.016,H*.008);x.fill();if(p.sub)ndName(x,p.sub,W/2,H*.1,W*.84,H*.042,ndHex(p.dark),ft);
    x.fillStyle=ndHex(p.dark);x.fillRect(0,H*.8,W,H*.2);ndName(x,nm,W*.5,H*.9,W*.7,H*.05,"#ffffff",ft);
    return {box:{x:.07,y:.16,w:.86,h:.56},look:{...NDK,c1:"#1d1d1f",c2:"#1d1d1f",l2:ndHex(ndLum(p.main)>170?p.dark:p.main)}};}},
  {n:"진한 배경 + 테두리",ph:false,f:(x,W,H,ph,bl,p,nm,ft)=>{x.fillStyle=ndHex(p.dark);x.fillRect(0,0,W,H);x.save();x.strokeStyle=ndHex(ndMix(p.main,[255,255,255],.35));x.lineWidth=W*.012;ndRound(x,W*.06,H*.06,W*.88,H*.88,W*.04);x.stroke();x.restore();
    ndPill(x,nm,W/2,H*.82,H*.075,ndHex(ndMix(p.main,[255,255,255],.15)),"#ffffff",ft,W*.7);
    return {box:{x:.11,y:.16,w:.78,h:.54},look:{...NDK,c1:"#ffffff",c2:"#ffffff",l2:ndHex(ndMix(p.main,[255,255,255],.6))}};}},
  {n:"위아래 색 띠",ph:false,f:(x,W,H,ph,bl,p,nm,ft)=>{x.fillStyle=ndHex(ndMix(p.light,[255,255,255],.5));x.fillRect(0,0,W,H);x.fillStyle=ndHex(p.main);x.fillRect(0,0,W,H*.16);x.fillRect(0,H*.9,W,H*.1);
    ndName(x,nm,W/2,H*.08,W*.8,H*.06,"#ffffff",ft);
    return {box:{x:.07,y:.24,w:.86,h:.56},look:{...NDK,c1:"#1d1d1f",c2:"#1d1d1f",l2:ndHex(ndLum(p.main)>170?p.dark:p.main)}};}},
  {n:"사진 + 어둡게",ph:true,f:(x,W,H,ph,bl,p,nm,ft)=>{ndPhotoOr(x,ph,p,0,0,W,H,1.1,.5);const g=x.createLinearGradient(0,H*.3,0,H);g.addColorStop(0,"rgba(0,0,0,0)");g.addColorStop(.45,"rgba(0,0,0,.55)");g.addColorStop(1,"rgba(0,0,0,.82)");x.fillStyle=g;x.fillRect(0,0,W,H);
    ndPill(x,nm,W*.5,H*.1,H*.075,"rgba(255,255,255,.92)",ndHex(p.dark),ft,W*.8);if(p.sub)ndName(x,p.sub,W/2,H*.46,W*.86,H*.045,"#ffffff",ft);
    return {box:{x:.06,y:.5,w:.88,h:.4},look:{...NDK,c1:"#ffffff",c2:"#ffffff",l2:"#ffd84a",sd:2,shadow:"#000000"}};}},
  {n:"위 띠 + 사진",ph:true,f:(x,W,H,ph,bl,p,nm,ft)=>{x.fillStyle="#ffffff";x.fillRect(0,0,W,H);x.fillStyle=ndHex(p.dark);x.fillRect(0,0,W,H*.1);ndName(x,nm,W/2,H*.05,W*.8,H*.045,"#ffffff",ft);
    ndPhotoOr(x,ph,p,0,H*.56,W,H*.44,1.05,.5);x.fillStyle=ndHex(p.main);x.fillRect(0,H*.55,W,H*.012);
    return {box:{x:.06,y:.14,w:.88,h:.38},look:{...NDK,c1:"#1d1d1f",c2:"#1d1d1f",l2:ndHex(ndLum(p.main)>170?p.dark:p.main)}};}}];

function ndTel(x,tel,W,H,ft,fg){if(!tel)return;x.save();const z=H*.042;x.font=`900 ${z}px "${ft}"`;x.textBaseline="middle";x.fillStyle=fg;x.fillText("☎ "+tel,W*.05,H*.06);x.restore();}
function ndRays(x,W,H,cx,cy,col,a){x.save();x.globalAlpha=a;x.fillStyle=col;const n=18,R=Math.max(W,H)*1.2;for(let i=0;i<n;i+=2){const a0=i/n*Math.PI*2,a1=(i+1)/n*Math.PI*2;x.beginPath();x.moveTo(cx,cy);x.lineTo(cx+Math.cos(a0)*R,cy+Math.sin(a0)*R);x.lineTo(cx+Math.cos(a1)*R,cy+Math.sin(a1)*R);x.closePath();x.fill();}x.restore();}
NDL.push(
  {n:"사진 + 사선 색 면",nw:1,ph:true,f:(x,W,H,ph,bl,p,nm,ft)=>{ndPhotoOr(x,ph,p,0,0,W,H*.66,1.08,.45);
    x.save();x.fillStyle=ndHex(p.main);x.beginPath();x.moveTo(0,H*.5);x.lineTo(W,H*.38);x.lineTo(W,H);x.lineTo(0,H);x.closePath();x.fill();
    x.globalAlpha=.9;x.fillStyle=ndHex(p.acc);x.beginPath();x.moveTo(0,H*.485);x.lineTo(W,H*.365);x.lineTo(W,H*.38);x.lineTo(0,H*.5);x.closePath();x.fill();x.restore();
    x.fillStyle=ndHex(p.dark);x.fillRect(0,H*.87,W,H*.13);ndName(x,p.sub||nm,W/2,H*.935,W*.86,H*.05,"#ffffff",ft);
    if(p.sub)ndPill(x,nm,p.tel?W*.74:W*.5,H*.07,H*.07,"rgba(255,255,255,.92)",ndHex(p.dark),ft,p.tel?W*.46:W*.7);ndTel(x,p.tel,W,H,ft,"#ffffff");
    return {box:{x:.06,y:.52,w:.88,h:.32},look:{...NDK,c1:"#ffffff",c2:"#ffffff",l2:ndHex(p.acc),sd:3,r1:.72,shadow:ndHex(ndMix(p.dark,[0,0,0],.5))}};}},
  {n:"사진 + 문구 띠",nw:1,ph:true,f:(x,W,H,ph,bl,p,nm,ft)=>{ndPhotoOr(x,ph,p,0,0,W,H,1.08,.5);x.fillStyle="rgba(12,16,24,.56)";x.fillRect(0,0,W,H);
    x.fillStyle=ndHex(p.main);x.fillRect(0,H*.73,W,H*.15);ndName(x,p.sub||nm,W/2,H*.805,W*.86,H*.062,"#ffffff",ft);
    if(p.sub)ndName(x,nm,W/2,H*.94,W*.6,H*.04,"rgba(255,255,255,.9)",ft);ndTel(x,p.tel,W,H,ft,"#ffffff");
    return {box:{x:.07,y:.1,w:.86,h:.58},look:{...NDK,c1:"#ffffff",c2:"#ffffff",l2:ndHex(ndMix(p.main,[255,255,255],.62)),sd:2,r1:.72,shadow:"#000000"}};}},
  {n:"입체 글씨",nw:1,ph:false,f:(x,W,H,ph,bl,p,nm,ft)=>{const g=x.createRadialGradient(W/2,H*.45,W*.05,W/2,H*.45,W*.8);g.addColorStop(0,ndHex(ndMix(p.main,[255,255,255],.18)));g.addColorStop(1,ndHex(p.dark));x.fillStyle=g;x.fillRect(0,0,W,H);
    ndRays(x,W,H,W/2,H*.45,"#ffffff",.07);if(p.sub)ndName(x,p.sub,W/2,H*.1,W*.84,H*.052,ndHex(p.acc),ft);else ndTel(x,p.tel,W,H,ft,"#ffffff");
    ndPill(x,nm,W/2,H*.86,H*.09,"#ffffff",ndHex(p.dark),ft,W*.8);
    return {box:{x:.05,y:.18,w:.9,h:.56},look:{...NDK,c1:"#ffffff",c2:"#ffffff",l2:ndHex(p.acc),sw:8,r1:.72,stroke:ndHex(ndMix(p.dark,[0,0,0],.35)),sd:9,sdir:90,shadow:ndHex(ndMix(p.dark,[0,0,0],.6))}};}},
  {n:"원형 배지",nw:1,ph:false,f:(x,W,H,ph,bl,p,nm,ft)=>{x.fillStyle=ndHex(p.light);x.fillRect(0,0,W,H);const r=Math.min(W,H)*.44;
    x.save();x.fillStyle=ndHex(ndMix(p.main,[255,255,255],.45));x.beginPath();x.arc(W/2,H/2,r*1.06,0,7);x.fill();x.fillStyle=ndHex(p.main);x.beginPath();x.arc(W/2,H/2,r,0,7);x.fill();x.restore();
    ndName(x,nm,W/2,H/2+r*.62,r*1.1,H*.042,"rgba(255,255,255,.9)",ft);if(p.sub)ndName(x,p.sub,W/2,H/2-r*.66,r*1.2,H*.04,ndHex(p.acc),ft);
    return {box:{x:.5-r/W*.8,y:.5-r/H*.5,w:r/W*1.6,h:r/H*1.0},look:{...NDK,c1:"#ffffff",c2:"#ffffff",l2:ndHex(p.acc)}};}},
  {n:"검정 + 금색",nw:1,ph:false,f:(x,W,H,ph,bl,p,nm,ft)=>{const g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,"#1b1a17");g.addColorStop(1,"#0d0d0c");x.fillStyle=g;x.fillRect(0,0,W,H);
    const gl=x.createLinearGradient(W*.2,0,W*.8,0);gl.addColorStop(0,"rgba(214,175,92,0)");gl.addColorStop(.5,"#d6af5c");gl.addColorStop(1,"rgba(214,175,92,0)");x.fillStyle=gl;x.fillRect(W*.15,H*.15,W*.7,H*.006);x.fillRect(W*.15,H*.8,W*.7,H*.006);
    ndName(x,nm,W/2,H*.09,W*.8,H*.045,"#d6af5c",ft);ndName(x,p.sub||"",W/2,H*.88,W*.84,H*.05,"#f1e6c8",ft);
    return {box:{x:.08,y:.2,w:.84,h:.56},look:{...NDK,c1:"#f8e2a0",c2:"#c8962e",l2:"#ffffff",r1:.72}};}},
  {n:"좌우 나눔",nw:1,ph:true,f:(x,W,H,ph,bl,p,nm,ft)=>{ndPhotoOr(x,ph,p,0,0,W*.46,H,1.05,.5);x.fillStyle=ndHex(p.main);x.fillRect(W*.46,0,W*.54,H);x.fillStyle=ndHex(p.acc);x.fillRect(W*.46,0,W*.012,H);
    ndName(x,nm,W*.73,H*.12,W*.46,H*.042,"rgba(255,255,255,.9)",ft);x.fillStyle=ndHex(p.dark);x.fillRect(W*.46,H*.84,W*.54,H*.16);ndName(x,p.sub||nm,W*.73,H*.92,W*.48,H*.04,"#ffffff",ft);ndTel(x,p.tel,W,H,ft,"#ffffff");
    return {box:{x:.5,y:.2,w:.46,h:.6},look:{...NDK,c1:"#ffffff",c2:"#ffffff",l2:ndHex(p.acc),r1:.75}};}},
  {n:"분야 목록 띠",nw:1,ph:true,f:(x,W,H,ph,bl,p,nm,ft)=>{ndPhotoOr(x,ph,p,0,0,W,H*.84,1.06,.5);const g=x.createLinearGradient(0,0,0,H*.84);g.addColorStop(0,"rgba(0,0,0,.15)");g.addColorStop(1,"rgba(0,0,0,.7)");x.fillStyle=g;x.fillRect(0,0,W,H*.84);
    x.fillStyle="#ffffff";x.fillRect(0,H*.84,W,H*.16);const items=p.items.length?p.items:[p.sub||nm];ndName(x,items.join("  /  "),W/2,H*.92,W*.9,H*.045,ndHex(p.dark),ft);
    ndPill(x,nm,W/2,H*.1,H*.075,ndHex(p.main),"#ffffff",ft,W*.7);ndTel(x,p.tel,W,H,ft,"#ffffff");
    return {box:{x:.06,y:.2,w:.88,h:.58},look:{...NDK,c1:"#ffffff",c2:"#ffffff",l2:ndHex(p.acc),r1:.72,sd:2,shadow:"#000000"}};}},
  {n:"말풍선",nw:1,ph:false,f:(x,W,H,ph,bl,p,nm,ft)=>{x.fillStyle=ndHex(p.light);x.fillRect(0,0,W,H);x.save();x.globalAlpha=.5;x.fillStyle="#ffffff";for(let i=0;i<7;i++)for(let j=0;j<7;j++){x.beginPath();x.arc(W*(i+.5)/7,H*(j+.5)/7,W*.008,0,7);x.fill();}x.restore();
    x.save();x.shadowColor="rgba(0,0,0,.18)";x.shadowBlur=W*.03;x.shadowOffsetY=W*.012;x.fillStyle=ndHex(p.main);ndRound(x,W*.07,H*.13,W*.86,H*.6,W*.08);x.fill();x.beginPath();x.moveTo(W*.3,H*.72);x.lineTo(W*.42,H*.72);x.lineTo(W*.27,H*.85);x.closePath();x.fill();x.restore();
    if(p.sub)ndName(x,p.sub,W/2,H*.07,W*.84,H*.042,ndHex(p.dark),ft);ndName(x,nm,W*.62,H*.86,W*.6,H*.055,ndHex(p.dark),ft);
    return {box:{x:.12,y:.18,w:.76,h:.5},look:{...NDK,c1:"#ffffff",c2:"#ffffff",l2:ndHex(p.acc),r1:.72}};}});
/* v62: more layouts modelled on the 2026-10-02 Naver sheets (25 top thumbnails each for 24 keywords): dark colour + service line, check list, neon frame, paper + serif, label + two-colour text, quote frame, photo + colour square, photo + yellow text, photo + left text */
function ndLeft(x,text,lx,cy,maxw,size,color,font){x.save();x.font=`900 ${size}px "${font}"`;x.textAlign="left";x.textBaseline="middle";const m=x.measureText(text).width;if(m>maxw)x.font=`900 ${size*maxw/m}px "${font}"`;x.fillStyle=color;x.fillText(text,lx,cy);x.restore();}
function ndCheck(x,cx,cy,r,bg,fg){x.save();x.fillStyle=bg;x.beginPath();x.arc(cx,cy,r,0,7);x.fill();x.strokeStyle=fg;x.lineWidth=r*.32;x.lineCap="round";x.lineJoin="round";x.beginPath();x.moveTo(cx-r*.45,cy+r*.02);x.lineTo(cx-r*.1,cy+r*.36);x.lineTo(cx+r*.48,cy-r*.32);x.stroke();x.restore();}
NDL.push(
  {n:"진료 안내 줄",nw:2,ph:false,f:(x,W,H,ph,bl,p,nm,ft)=>{const g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,ndHex(ndMix(p.dark,[0,0,0],.1)));g.addColorStop(1,ndHex(ndMix(p.dark,[0,0,0],.5)));x.fillStyle=g;x.fillRect(0,0,W,H);
    const v=x.createRadialGradient(W/2,H*.42,W*.1,W/2,H*.42,W*.75);v.addColorStop(0,"rgba(255,255,255,.1)");v.addColorStop(1,"rgba(255,255,255,0)");x.fillStyle=v;x.fillRect(0,0,W,H);
    if(p.sub)ndPill(x,p.sub,W/2,H*.1,H*.07,ndHex(p.acc),ndHex(ndMix(p.dark,[0,0,0],.4)),ft,W*.86);else ndName(x,nm,W/2,H*.09,W*.8,H*.046,"rgba(255,255,255,.88)",ft);const line=p.items.slice(0,3).join("  |  ")||(p.tel?"☎ "+p.tel:"");x.fillStyle="rgba(255,255,255,.45)";x.fillRect(W*.08,H*.79,W*.84,Math.max(2,H*.004));
    if(line)ndName(x,line,W/2,H*.85,W*.86,H*.042,"#ffffff",ft);ndName(x,nm,W/2,line?H*.93:H*.87,W*.7,H*.04,"rgba(255,255,255,.8)",ft);
    return {box:{x:.06,y:.15,w:.88,h:.6},look:{...NDK,c1:"#ffffff",c2:"#ffffff",sd:2,shadow:ndHex(ndMix(p.dark,[0,0,0],.7))}};}},
  {n:"진료 항목 체크",nw:2,ph:false,ok:p=>p.items.length>=2,f:(x,W,H,ph,bl,p,nm,ft)=>{x.fillStyle=ndHex(ndMix(p.light,[250,246,238],.55));x.fillRect(0,0,W,H);
    x.fillStyle=ndHex(p.main);x.beginPath();x.arc(W/2-Math.min(W*.3,nm.length*H*.024)-H*.03,H*.08,H*.012,0,7);x.fill();ndName(x,nm,W/2,H*.08,W*.6,H*.04,ndHex(p.dark),ft);
    const it=p.items.slice(0,4),rows=Math.ceil(it.length/2),y0=H*.64,rh=Math.min(H*.1,H*.26/rows);
    x.save();x.fillStyle="rgba(255,255,255,.75)";ndRound(x,W*.05,y0-rh*.6,W*.9,rh*rows+rh*.2,W*.03);x.fill();x.restore();
    it.forEach((s,i)=>{const cx=W*(i%2?.53:.09),cy=y0+Math.floor(i/2)*rh;ndCheck(x,cx+H*.022,cy,H*.022,ndHex(p.main),"#ffffff");ndLeft(x,s,cx+H*.06,cy+H*.002,W*.33,H*.04,"#2a2522",ft);});
    x.fillStyle=ndHex(p.main);x.fillRect(0,H*.95,W,H*.05);
    return {box:{x:.06,y:.14,w:.88,h:.42},look:{...NDK,c1:"#26221f",c2:"#26221f",l2:ndHex(ndLum(p.main)>160?p.dark:p.main)}};}},
  {n:"네온 테두리",nw:2,ph:false,f:(x,W,H,ph,bl,p,nm,ft)=>{x.fillStyle=ndHex(ndMix(p.dark,[0,0,0],.62));x.fillRect(0,0,W,H);
    x.save();x.strokeStyle="rgba(255,255,255,.035)";x.lineWidth=W*.006;for(let k=-H;k<W;k+=W*.035){x.beginPath();x.moveTo(k,0);x.lineTo(k+H,H);x.stroke();}x.restore();
    const neon=ndHex(ndMix(ndVivid(p.main),[255,255,255],.45));x.save();x.strokeStyle=neon;x.shadowColor=neon;for(const [lw,bl2] of [[W*.016,W*.05],[W*.01,W*.02],[W*.005,0]]){x.lineWidth=lw;x.shadowBlur=bl2;ndRound(x,W*.1,H*.15,W*.8,H*.62,W*.025);x.stroke();}x.restore();
    ndName(x,nm,W/2,H*.88,W*.7,H*.046,neon,ft);if(p.sub)ndName(x,p.sub,W/2,H*.075,W*.84,H*.04,"rgba(255,255,255,.9)",ft);else ndTel(x,p.tel,W,H,ft,"rgba(255,255,255,.85)");
    return {box:{x:.15,y:.21,w:.7,h:.5},look:{...NDK,c1:"#ffffff",c2:"#ffffff",l2:neon}};}},
  {n:"종이 + 명조",nw:2,ph:false,f:(x,W,H,ph,bl,p,nm,ft)=>{const g=x.createLinearGradient(0,0,W,H);g.addColorStop(0,"#f8f3ea");g.addColorStop(1,"#ece3d3");x.fillStyle=g;x.fillRect(0,0,W,H);
    const top=p.sub||p.items.slice(0,2).join(" · ")||nm;x.save();x.font=`900 ${H*.036}px "${ft}"`;const tw=Math.min(W*.6,x.measureText(top).width);x.restore();x.fillStyle="#a39581";x.fillRect(W/2-tw/2-W*.14,H*.14,W*.1,Math.max(1,H*.003));x.fillRect(W/2+tw/2+W*.04,H*.14,W*.1,Math.max(1,H*.003));ndName(x,top,W/2,H*.14,W*.6,H*.036,"#7d6f5c",ft);
    x.save();x.fillStyle=ndHex(p.main);x.translate(W/2,H*.8);x.rotate(Math.PI/4);x.fillRect(-H*.009,-H*.009,H*.018,H*.018);x.restore();ndName(x,nm,W/2,H*.88,W*.6,H*.038,"#5f5344",ft);
    return {box:{x:.08,y:.21,w:.84,h:.52},look:{...NDK,font:"Nanum Myeongjo",spacing:0,c1:"#2b2621",c2:"#2b2621",l2:ndHex(ndLum(p.main)>160?p.dark:p.main)}};}},
  {n:"라벨 + 두 색 글씨",nw:2,ph:false,f:(x,W,H,ph,bl,p,nm,ft)=>{const g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,ndHex(ndMix(p.dark,[0,0,0],.2)));g.addColorStop(1,ndHex(ndMix(p.dark,[0,0,0],.55)));x.fillStyle=g;x.fillRect(0,0,W,H);
    x.save();x.shadowColor="rgba(0,0,0,.3)";x.shadowBlur=W*.02;x.fillStyle="#ffffff";ndRound(x,W*.1,H*.08,W*.8,H*.17,W*.02);x.fill();x.restore();ndName(x,nm,W/2,H*.167,W*.7,H*.09,ndHex(ndMix(p.dark,[0,0,0],.3)),ft);
    if(p.sub)ndName(x,p.sub,W/2,H*.91,W*.84,H*.042,"rgba(255,255,255,.85)",ft);else ndTel(x,p.tel,W,H,ft,"rgba(255,255,255,.85)");
    return {box:{x:.06,y:.31,w:.88,h:.54},look:{...NDK,c1:"#ffffff",c2:"#ffffff",l2:ndHex(p.acc),sd:2,shadow:"#000000"}};}},
  {n:"따옴표 틀",nw:2,ph:false,f:(x,W,H,ph,bl,p,nm,ft)=>{x.fillStyle=ndHex(p.main);x.fillRect(0,0,W,H);const lw=Math.max(2,W*.008),a=W*.1,b=H*.13,w=W*.8,h=H*.7,gp=W*.12;
    x.fillStyle="#ffffff";x.fillRect(a+gp,b,w-gp,lw);x.fillRect(a+w-lw,b,lw,h-gp);x.fillRect(a,b+h-lw,w-gp,lw);x.fillRect(a,b+gp,lw,h-gp);
    x.save();x.font=`400 ${H*.2}px "Black Han Sans"`;x.fillStyle="#ffffff";x.textBaseline="middle";x.textAlign="center";x.fillText("“",a+gp*.35,b+H*.045);x.fillText("”",a+w-gp*.35,b+h+H*.035);x.restore();
    ndName(x,nm,W/2,H*.73,W*.6,H*.04,"rgba(255,255,255,.85)",ft);if(p.sub)ndName(x,p.sub,W/2,H*.92,W*.84,H*.042,"#ffffff",ft);else ndTel(x,p.tel,W,H,ft,"#ffffff");
    return {box:{x:.15,y:.25,w:.7,h:.42},look:{...NDK,c1:"#ffffff",c2:"#ffffff",l2:ndHex(ndMix(p.main,[255,255,255],.7))}};}},
  {n:"사진 + 색 네모",nw:2,ph:true,f:(x,W,H,ph,bl,p,nm,ft)=>{ndPhotoOr(x,ph,p,0,0,W,H,1.06,.5);x.fillStyle="rgba(0,0,0,.12)";x.fillRect(0,0,W,H);
    x.save();x.globalAlpha=.9;x.fillStyle=ndHex(ndVivid(p.main));x.fillRect(W*.12,H*.12,W*.76,H*.76);x.restore();
    ndName(x,p.sub||p.items.slice(0,2).join(" · ")||"",W/2,H*.21,W*.66,H*.04,"rgba(255,255,255,.92)",ft);ndName(x,nm,W/2,H*.79,W*.6,H*.042,"#ffffff",ft);ndTel(x,p.tel,W,H,ft,"#ffffff");
    return {box:{x:.16,y:.27,w:.68,h:.44},look:{...NDK,c1:"#ffffff",c2:"#ffffff",l2:"#ffffff"}};}},
  {n:"사진 + 노란 글씨",nw:2,ph:true,f:(x,W,H,ph,bl,p,nm,ft)=>{ndPhotoOr(x,ph,p,0,0,W,H,1.08,.6);const g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,"rgba(8,12,28,.86)");g.addColorStop(.5,"rgba(8,12,28,.35)");g.addColorStop(.75,"rgba(8,12,28,0)");x.fillStyle=g;x.fillRect(0,0,W,H);
    ndPill(x,nm,W/2,H*.9,H*.085,"#ffffff",ndHex(p.dark),ft,W*.8);if(p.sub)ndName(x,p.sub,W/2,H*.07,W*.84,H*.04,"#ffffff",ft);
    return {box:{x:.05,y:p.sub?.12:.07,w:.9,h:.4},look:{...NDK,c1:"#ffe14a",c2:"#ffc61a",l2:"#ffffff",sw:7,stroke:"#15151a",sd:4,sdir:90,shadow:"#000000",r1:.8}};}},
  {n:"사진 + 왼쪽 글씨",nw:2,ph:true,f:(x,W,H,ph,bl,p,nm,ft)=>{ndPhotoOr(x,ph,p,W*.3,0,W*.7,H,1.05,.5);const d=ndMix(p.dark,[0,0,0],.15),g=x.createLinearGradient(0,0,W,0);g.addColorStop(0,ndHex(d));g.addColorStop(.42,ndHex(d));g.addColorStop(.72,`rgba(${d.map(Math.round).join(",")},0)`);x.fillStyle=g;x.fillRect(0,0,W,H);
    x.fillStyle=ndHex(p.acc);x.fillRect(W*.06,H*.1,W*.06,Math.max(3,H*.008));ndLeft(x,nm,W*.06,H*.16,W*.5,H*.042,"rgba(255,255,255,.9)",ft);
    if(p.sub){x.save();x.font=`900 ${H*.04}px "${ft}"`;const tw=Math.min(W*.48,x.measureText(p.sub).width);x.restore();x.fillStyle=ndHex(p.acc);ndRound(x,W*.06,H*.78,tw+H*.06,H*.07,H*.035);x.fill();ndLeft(x,p.sub,W*.06+H*.03,H*.815,W*.48,H*.04,ndHex(ndMix(p.dark,[0,0,0],.4)),ft);}
    if(p.tel)ndLeft(x,"☎ "+p.tel,W*.06,H*.92,W*.5,H*.036,"rgba(255,255,255,.85)",ft);
    return {box:{x:.06,y:.24,w:.55,h:.5},look:{...NDK,align:"left",c1:"#ffffff",c2:"#ffffff",l2:ndHex(p.acc),sd:2,shadow:"#000000"}};}});
NDL.push(
  {n:"형광펜 강조",nw:2,ph:false,f:(x,W,H,ph,bl,p,nm,ft)=>{x.fillStyle="#fbfaf7";x.fillRect(0,0,W,H);x.fillStyle=ndHex(p.main);x.fillRect(0,0,W*.025,H);
    if(p.sub){ndName(x,p.sub,W/2,H*.11,W*.84,H*.046,ndHex(p.dark),ft);x.fillStyle=ndHex(p.main);x.fillRect(W*.44,H*.155,W*.12,Math.max(3,H*.006));}
    x.fillStyle=ndHex(p.dark);x.fillRect(0,H*.86,W,H*.14);ndName(x,nm,W/2,H*.93,W*.7,H*.048,"#ffffff",ft);
    return {box:{x:.07,y:.21,w:.86,h:.56},look:{...NDK,c1:"#1d1d1f",c2:"#1d1d1f",l2:"#1d1d1f",hl:"#ffe45c"}};}},
  {n:"두 색 글상자",nw:2,ph:false,f:(x,W,H,ph,bl,p,nm,ft)=>{x.fillStyle=ndHex(ndMix(p.light,[255,255,255],.3));x.fillRect(0,0,W,H);x.save();x.globalAlpha=.08;x.fillStyle=ndHex(p.main);x.beginPath();x.arc(W*.95,H*.95,W*.5,0,7);x.fill();x.restore();
    if(p.sub)ndName(x,p.sub,W/2,H*.12,W*.84,H*.048,ndHex(p.dark),ft);ndPill(x,nm,W/2,H*.88,H*.08,ndHex(p.dark),"#ffffff",ft,W*.8);
    return {box:{x:.09,y:.22,w:.82,h:.54},look:{...NDK,c1:"#ffffff",c2:"#ffffff",l2:ndHex(p.acc),hl:ndHex(p.main),hl2:ndHex(ndMix(p.dark,[0,0,0],.3)),hlAll:1}};}},
  {n:"사진 + 검정 띠 글씨",nw:2,ph:true,f:(x,W,H,ph,bl,p,nm,ft)=>{ndPhotoOr(x,ph,p,0,0,W,H,1.06,.5);const g=x.createLinearGradient(0,H*.4,0,H);g.addColorStop(0,"rgba(0,0,0,0)");g.addColorStop(1,"rgba(0,0,0,.45)");x.fillStyle=g;x.fillRect(0,0,W,H);
    if(p.sub)ndPill(x,p.sub,W/2,H*.1,H*.072,ndHex(p.main),"#ffffff",ft,W*.88);ndPill(x,nm,W/2,H*.9,H*.075,"rgba(255,255,255,.94)",ndHex(p.dark),ft,W*.8);
    return {box:{x:.08,y:.42,w:.84,h:.38},look:{...NDK,c1:"#ffffff",c2:"#ffffff",l2:"#ffe14a",hl:"#141414",hlAll:1}};}});
/* v65: line icons for what a keyword is about (drawn, no image files): a picture of the topic makes a plain colour thumbnail read at a glance */
const NDI={
 car:{n:"교통사고",d:(x,c,a)=>{x.beginPath();x.moveTo(22,66);x.lineTo(22,54);x.quadraticCurveTo(24,47,32,46);x.lineTo(40,45);x.lineTo(50,31);x.lineTo(74,31);x.lineTo(85,45);x.lineTo(91,47);x.quadraticCurveTo(96,49,96,56);x.lineTo(96,66);x.closePath();x.stroke();
   x.beginPath();x.moveTo(45,45);x.lineTo(90,45);x.moveTo(62,32);x.lineTo(62,45);x.stroke();for(const cx of [37,80]){x.save();x.fillStyle=c;x.beginPath();x.arc(cx,67,9,0,7);x.fill();x.restore();x.beginPath();x.arc(cx,67,9,0,7);x.stroke();}
   x.save();x.strokeStyle=a;x.beginPath();x.moveTo(13,40);x.lineTo(5,33);x.moveTo(12,52);x.lineTo(2,52);x.moveTo(13,64);x.lineTo(5,71);x.stroke();x.restore();}},
 spine:{n:"허리·척추",d:(x,c,a)=>{for(let i=0;i<5;i++){const cx=50+Math.sin(i*1.1-1)*6,cy=14+i*17.5;x.beginPath();ndRound(x,cx-15,cy-6,30,12,5);x.stroke();x.beginPath();x.moveTo(cx-15,cy);x.lineTo(cx-23,cy-3);x.moveTo(cx+15,cy);x.lineTo(cx+23,cy-3);x.stroke();}
   ndBurst(x,84,58,a);}},
 joint:{n:"관절",d:(x,c,a)=>{x.beginPath();x.moveTo(38,6);x.lineTo(44,36);x.stroke();x.beginPath();x.arc(42,42,9,0,7);x.stroke();x.beginPath();x.arc(58,58,9,0,7);x.stroke();x.beginPath();x.moveTo(56,64);x.lineTo(62,94);x.stroke();
   x.beginPath();x.arc(50,50,22,Math.PI*.2,Math.PI*.8);x.stroke();ndBurst(x,74,30,a);}},
 herb:{n:"한약",d:(x,c,a)=>{x.beginPath();x.moveTo(12,52);x.lineTo(88,52);x.quadraticCurveTo(86,84,50,86);x.quadraticCurveTo(14,84,12,52);x.closePath();x.stroke();x.beginPath();x.moveTo(36,93);x.lineTo(64,93);x.stroke();
   x.save();x.strokeStyle=a;for(const sx of [34,50,66]){x.beginPath();x.moveTo(sx,44);x.bezierCurveTo(sx-7,36,sx+7,28,sx,18);x.stroke();}x.restore();}},
 shield:{n:"면역·회복",d:(x,c,a)=>{x.beginPath();x.moveTo(50,6);x.lineTo(86,18);x.lineTo(84,48);x.quadraticCurveTo(80,78,50,94);x.quadraticCurveTo(20,78,16,48);x.lineTo(14,18);x.closePath();x.stroke();
   x.save();x.fillStyle=a;ndHeart(x,50,48,30);x.fill();x.restore();}},
 grow:{n:"성장",d:(x,c,a)=>{x.beginPath();ndRound(x,66,6,20,88,4);x.stroke();for(let i=0;i<8;i++){x.beginPath();x.moveTo(66,16+i*10);x.lineTo(i%2?73:78,16+i*10);x.stroke();}
   x.beginPath();x.arc(34,46,8,0,7);x.stroke();x.beginPath();x.moveTo(34,54);x.lineTo(34,74);x.moveTo(34,60);x.lineTo(24,68);x.moveTo(34,60);x.lineTo(44,68);x.moveTo(34,74);x.lineTo(27,92);x.moveTo(34,74);x.lineTo(41,92);x.stroke();
   x.save();x.strokeStyle=a;x.beginPath();x.moveTo(34,32);x.lineTo(34,8);x.moveTo(25,17);x.lineTo(34,8);x.lineTo(43,17);x.stroke();x.restore();}},
 nose:{n:"비염·호흡",d:(x,c,a)=>{x.beginPath();x.moveTo(30,8);x.bezierCurveTo(34,30,22,48,16,60);x.quadraticCurveTo(14,68,24,70);x.lineTo(34,70);x.stroke();x.beginPath();x.moveTo(30,80);x.quadraticCurveTo(36,86,44,84);x.stroke();
   x.save();x.strokeStyle=a;for(const [y,l] of [[38,40],[54,46],[70,36]]){x.beginPath();x.moveTo(48,y);x.lineTo(48+l,y);x.arc(48+l,y-6,6,Math.PI/2,-Math.PI*.9,true);x.stroke();}x.restore();}},
 waist:{n:"다이어트",d:(x,c,a)=>{x.beginPath();x.moveTo(28,6);x.bezierCurveTo(30,28,42,40,40,52);x.bezierCurveTo(38,66,26,76,24,94);x.moveTo(72,6);x.bezierCurveTo(70,28,58,40,60,52);x.bezierCurveTo(62,66,74,76,76,94);x.stroke();
   x.save();x.strokeStyle=a;x.beginPath();ndRound(x,18,46,64,12,3);x.stroke();for(let i=0;i<7;i++){x.beginPath();x.moveTo(26+i*8,46);x.lineTo(26+i*8,i%2?51:53);x.stroke();}x.restore();}},
 walk:{n:"재활",d:(x,c,a)=>{x.beginPath();x.arc(48,14,8,0,7);x.stroke();x.beginPath();x.moveTo(47,24);x.lineTo(43,56);x.moveTo(43,56);x.lineTo(32,90);x.moveTo(43,56);x.lineTo(58,74);x.lineTo(56,92);x.moveTo(46,32);x.lineTo(32,48);x.moveTo(46,32);x.lineTo(64,44);x.stroke();
   x.save();x.strokeStyle=a;x.beginPath();x.moveTo(66,44);x.lineTo(70,92);x.moveTo(62,44);x.quadraticCurveTo(66,36,72,42);x.stroke();x.restore();}},
 bed:{n:"입원",d:(x,c,a)=>{x.beginPath();x.moveTo(8,50);x.lineTo(8,88);x.moveTo(8,76);x.lineTo(92,76);x.moveTo(92,62);x.lineTo(92,88);x.stroke();x.beginPath();ndRound(x,8,62,84,14,3);x.stroke();x.beginPath();ndRound(x,13,52,20,10,4);x.stroke();
   x.save();x.fillStyle=a;x.fillRect(64,12,8,28);x.fillRect(54,22,28,8);x.restore();}},
 baby:{n:"산후",d:(x,c,a)=>{x.beginPath();ndHeart(x,44,58,78);x.stroke();x.save();x.fillStyle=a;ndHeart(x,80,22,30);x.fill();x.restore();}},
 needle:{n:"침 치료",d:(x,c,a)=>{x.beginPath();x.moveTo(18,84);x.lineTo(64,38);x.stroke();x.save();x.lineWidth*=2.2;x.beginPath();x.moveTo(64,38);x.lineTo(80,22);x.stroke();x.restore();
   x.save();x.fillStyle=a;ndStar(x,30,26,12);ndStar(x,78,64,9);ndStar(x,52,82,6);x.restore();}},
 cross:{n:"진료",d:(x,c,a)=>{x.beginPath();x.arc(50,50,40,0,7);x.stroke();x.save();x.fillStyle=a;x.fillRect(42,26,16,48);x.fillRect(26,42,48,16);x.restore();}}};
function ndHeart(x,cx,cy,s){const k=s/2;x.beginPath();x.moveTo(cx,cy+k*.75);x.bezierCurveTo(cx-k*1.25,cy-k*.05,cx-k*.7,cy-k*1.05,cx,cy-k*.45);x.bezierCurveTo(cx+k*.7,cy-k*1.05,cx+k*1.25,cy-k*.05,cx,cy+k*.75);x.closePath();}
function ndStar(x,cx,cy,r){x.beginPath();for(let i=0;i<8;i++){const rr=i%2?r*.3:r,an=i*Math.PI/4-Math.PI/2;x.lineTo(cx+Math.cos(an)*rr,cy+Math.sin(an)*rr);}x.closePath();x.fill();}
function ndBurst(x,cx,cy,a){x.save();x.strokeStyle=a;x.fillStyle=a;x.globalAlpha=.9;x.beginPath();x.arc(cx,cy,5,0,7);x.fill();for(let i=0;i<8;i++){const an=i*Math.PI/4;x.beginPath();x.moveTo(cx+Math.cos(an)*9,cy+Math.sin(an)*9);x.lineTo(cx+Math.cos(an)*15,cy+Math.sin(an)*15);x.stroke();}x.restore();}
/* draw icon k centred at (cx,cy), s px wide, line colour c, accent a */
function ndIcon(x,k,cx,cy,s,c,a){const I=NDI[k];if(!I)return;x.save();x.translate(cx-s/2,cy-s/2);x.scale(s/100,s/100);x.lineWidth=6;x.lineCap="round";x.lineJoin="round";x.strokeStyle=c;x.fillStyle=c;I.d(x,c,a||c);x.restore();}
const NDIR=[[/교통사고|자동차|후유증/,"car"],[/암|요양|면역/,"shield"],[/다이어트|비만|살빼|감량/,"waist"],[/산후|출산/,"baby"],[/성장|키/,"grow"],[/비염|축농|코막|호흡/,"nose"],[/뇌졸중|중풍|재활/,"walk"],[/허리|디스크|척추|추나|목|도수/,"spine"],[/어깨|무릎|관절|정형외과|통증/,"joint"],[/한방병원|입원/,"bed"],[/한약|보약|공진단/,"herb"],[/한의원|침/,"needle"]];
function ndIconFor(cid){if(ND.icon==="none")return "";if(ND.icon&&ND.icon!=="auto"&&NDI[ND.icon])return ND.icon;const n=new Map();for(const [,k] of kwsOf(cid)){for(const [re,ic] of NDIR)if(re.test(k.keyword)){n.set(ic,(n.get(ic)||0)+1);break;}}const top=[...n].sort((a,b)=>b[1]-a[1])[0];if(top)return top[0];const nm=(S.clients.get(cid)||{}).name||"";return /한의원|한방/.test(nm)?"needle":"cross";}
/* accent that still shows on white */
function ndIA(p){return ndLum(p.acc)>165?"#e0442f":ndHex(p.acc);}
NDL.push(
  {n:"아이콘 + 큰 글씨",nw:3,ph:false,ok:p=>!!p.icon,f:(x,W,H,ph,bl,p,nm,ft)=>{const g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,ndHex(ndMix(p.main,[0,0,0],.05)));g.addColorStop(1,ndHex(p.dark));x.fillStyle=g;x.fillRect(0,0,W,H);
    const r=H*.115;x.save();x.shadowColor="rgba(0,0,0,.25)";x.shadowBlur=W*.03;x.shadowOffsetY=W*.008;x.fillStyle="#ffffff";x.beginPath();x.arc(W/2,H*.17,r,0,7);x.fill();x.restore();ndIcon(x,p.icon,W/2,H*.17,r*1.3,ndHex(p.main),ndIA(p));
    if(p.sub)ndName(x,p.sub,W/2,H*.34,W*.86,H*.042,ndHex(ndMix(p.main,[255,255,255],.75)),ft);ndPill(x,nm,W/2,H*.9,H*.07,"rgba(255,255,255,.95)",ndHex(p.dark),ft,W*.7);
    return {box:{x:.06,y:p.sub?.4:.36,w:.88,h:p.sub?.42:.46},look:{...NDK,c1:"#ffffff",c2:"#ffffff",l2:ndHex(p.acc),sd:2,r1:.75,shadow:ndHex(ndMix(p.dark,[0,0,0],.5))}};}},
  {n:"글씨 + 큰 아이콘",nw:3,ph:false,ok:p=>!!p.icon,f:(x,W,H,ph,bl,p,nm,ft)=>{x.fillStyle=ndHex(ndMix(p.light,[255,255,255],.45));x.fillRect(0,0,W,H);
    x.fillStyle=ndHex(p.main);x.beginPath();x.arc(W*.9,H*.52,W*.3,0,7);x.fill();x.save();x.globalAlpha=.25;x.beginPath();x.arc(W*.9,H*.52,W*.36,0,7);x.fill();x.restore();ndIcon(x,p.icon,W*.86,H*.52,W*.3,"#ffffff",ndHex(p.acc));
    x.fillStyle=ndHex(p.main);x.fillRect(W*.06,H*.1,W*.07,Math.max(3,H*.009));if(p.sub)ndLeft(x,p.sub,W*.06,H*.16,W*.62,H*.04,ndHex(p.dark),ft);
    x.fillStyle=ndHex(p.dark);x.fillRect(0,H*.87,W,H*.13);ndName(x,nm,W/2,H*.935,W*.7,H*.046,"#ffffff",ft);
    return {box:{x:.06,y:.24,w:.56,h:.56},look:{...NDK,align:"left",c1:"#1d1d1f",c2:"#1d1d1f",l2:ndHex(ndLum(p.main)>170?p.dark:p.main),r1:.8}};}},
  {n:"아이콘 무늬 배경",nw:3,ph:false,ok:p=>!!p.icon,f:(x,W,H,ph,bl,p,nm,ft)=>{const g=x.createLinearGradient(0,0,W,H);g.addColorStop(0,ndHex(ndMix(p.dark,[0,0,0],.15)));g.addColorStop(1,ndHex(ndMix(p.dark,[0,0,0],.5)));x.fillStyle=g;x.fillRect(0,0,W,H);
    x.save();x.globalAlpha=.09;x.translate(W*.7,H*.62);x.rotate(-.2);ndIcon(x,p.icon,0,0,W*.95,"#ffffff","#ffffff");x.restore();x.save();x.globalAlpha=.06;x.translate(W*.12,H*.12);x.rotate(.25);ndIcon(x,p.icon,0,0,W*.38,"#ffffff","#ffffff");x.restore();
    if(p.sub)ndPill(x,p.sub,W/2,H*.11,H*.07,ndHex(p.acc),ndHex(ndMix(p.dark,[0,0,0],.4)),ft,W*.86);else ndTel(x,p.tel,W,H,ft,"#ffffff");ndName(x,nm,W/2,H*.9,W*.7,H*.046,"rgba(255,255,255,.9)",ft);
    return {box:{x:.06,y:.2,w:.88,h:.6},look:{...NDK,c1:"#ffffff",c2:"#ffffff",l2:ndHex(p.acc),sd:3,shadow:"#000000"}};}},
  {n:"사진 + 아이콘 배지",nw:3,ph:true,ok:p=>!!p.icon,f:(x,W,H,ph,bl,p,nm,ft)=>{ndPhotoOr(x,ph,p,0,0,W,H*.56,1.06,.5);x.fillStyle=ndHex(p.dark);x.fillRect(0,H*.56,W,H*.44);
    const r=H*.085;x.save();x.shadowColor="rgba(0,0,0,.3)";x.shadowBlur=W*.02;x.fillStyle="#ffffff";x.beginPath();x.arc(W*.14,H*.56,r,0,7);x.fill();x.restore();x.strokeStyle=ndHex(p.acc);x.lineWidth=W*.008;x.beginPath();x.arc(W*.14,H*.56,r,0,7);x.stroke();ndIcon(x,p.icon,W*.14,H*.56,r*1.3,ndHex(p.main),ndIA(p));
    if(p.sub)ndLeft(x,p.sub,W*.26,H*.615,W*.7,H*.038,"rgba(255,255,255,.88)",ft);ndPill(x,nm,W/2,H*.08,H*.065,"rgba(255,255,255,.93)",ndHex(p.dark),ft,W*.7);
    return {box:{x:.06,y:.67,w:.88,h:.29},look:{...NDK,c1:"#ffffff",c2:"#ffffff",l2:ndHex(p.acc),r1:.75}};}});
/* clinic facts from its Naver place (clients/<cid>.info, gathered by the rank checker): what a check list or service line can say without anyone typing */
function ndItems(cid,sub){if(sub)return sub.split(/[·\/,|]+/).map(v=>v.trim()).filter(Boolean).slice(0,4);const I=(S.clients.get(cid)||{}).info||{},sv=(I.services||[]).join(" "),out=[];
  if(/자동차보험/.test(sv))out.push("자동차보험 진료");if(/예약/.test(sv))out.push("예약 진료");if(/실손/.test(sv))out.push("실손 간편 청구");if(/주차/.test(sv))out.push("주차 가능");if(I.hours&&/야간|21:|22:/.test(String(I.hours)))out.push("야간 진료");return out.slice(0,4);}
/* a short lead line from what the clinic's keywords are about (plain information, no promises: 의료광고법) */
const NDH=[[/교통사고|자동차/,"교통사고 후 통증, 그냥 두지 마세요"],[/암|요양/,"암 치료 중 체력·면역 관리"],[/다이어트|비만|살빼|감량/,"내 체질에 맞춘 다이어트"],[/산후|출산/,"출산 후 몸 회복 관리"],[/성장|키/,"우리 아이 키 성장, 지금 확인하세요"],[/비염|축농|코막/,"코막힘·비염이 오래간다면"],[/뇌졸중|중풍|재활/,"일상 복귀를 위한 집중 재활"],[/추나|허리|목|디스크|척추|도수|어깨|무릎|관절|통증/,"목·허리·어깨 통증이 계속된다면"],[/정형외과/,"관절·척추 통증이 있다면"],[/한방병원|입원/,"입원 치료가 필요할 때"],[/한의원/,"가까운 한의원을 찾는다면"]];
function ndHook(cid,kw){const ks=kwsOf(cid).map(([,k])=>k.keyword);const pick=s=>{for(const [re,h] of NDH)if(re.test(s))return h;return "";};if(kw){const h=pick(kw);if(h)return h;}const n=new Map();for(const k of ks){const h=pick(k);if(h)n.set(h,(n.get(h)||0)+1);}return [...n].sort((a,b)=>b[1]-a[1])[0]?.[0]||"";}
function ndMyPhotos(cid){const c=S.clients.get(cid)||{};return Array.isArray(c.myPhotos)?c.myPhotos.filter(Boolean):[];}
function ndInfoPhotos(cid){const I=(S.clients.get(cid)||{}).info||{};return Array.isArray(I.photos)?I.photos.filter(Boolean).slice(0,8):[];}
/* the most photo-like part among the clinic's templates (a lobby or building shot), used where a layout shows a picture */
async function ndNaverPhoto(id){try{const im=await thImg(id);return im;}catch(_){return null;}}
async function ndPhoto(cid){if(ND.pick==="none")return null;if(ND.pick==="file"&&ND.file)return ND.file;if(ND.pick.startsWith("np:"))return await ndNaverPhoto(ND.pick.slice(3));const only=ND.pick!=="auto"&&ND.pick!=="file"&&!ND.pick.startsWith("np:")?ND.pick:null;let best=null;const my=ndMyPhotos(cid);if(!only&&my.length)return await ndNaverPhoto(my[ND.seed%my.length]);/* the clinic's Naver place photos compete too (whole picture, small bonus): template pictures often still carry ad text around the name */
  for(const [tid2,x] of [...thumbsOf(cid).slice(0,only?99:8),...(only?[]:ndInfoPhotos(cid).map(id=>["np:"+id,{asset:id,erase:false,np:1}]))]){if(only&&tid2!==only)continue;let im;try{im=await thImg(x.asset);im=x.erase===false?im:thBase(x,im,Math.min(720,im.naturalWidth));}catch(_){continue;}const nw=im.naturalWidth||im.width,nh=im.naturalHeight||im.height;
    const W=96,H=Math.max(8,Math.round(96*nh/nw)),c=document.createElement("canvas");c.width=W;c.height=H;const g=c.getContext("2d",{willReadFrequently:true});g.drawImage(im,0,0,W,H);const d=g.getImageData(0,0,W,H).data;
    const row=new Float32Array(H);for(let j=1;j<H;j++){let s=0;for(let i=1;i<W;i++){const q=(j*W+i)*4;let e=0;for(let k=0;k<3;k++)e+=Math.abs(d[q+k]-d[q+k-4])+Math.abs(d[q+k]-d[q+k-W*4]);if(e>=25&&e<150)s++;else if(e<3)s-=.5;else if(e>=260)s-=3;}row[j]=s/W;}if(!x.np&&x.box){const b0=Math.floor((x.box.y-.07)*H),b1=Math.ceil((x.box.y+x.box.h+.07)*H);for(let j=Math.max(1,b0);j<Math.min(H,b1);j++)row[j]-=2;}/* the name box and the card or band around it are not photo */ /* very sharp edges are lettering (ad text, banners): steer away from them *//* photos are full of fine detail; flat graphics, big letters and blurred backdrops are not */
    for(const wf of [.45,.32]){const win=Math.round(H*wf);for(let y0=0;y0+win<=H;y0+=Math.max(1,Math.round(H/24))){let s=0;for(let j=y0;j<y0+win;j++)s+=row[j];const sc=s/win+(x.np?.03:0)+(wf>.4?.04:0);if(!best||sc>best.sc){/* trim plain rows (a band, a card edge) off both ends *//* keep the longest stretch of photo rows: a text band or plain strip inside the window splits it */let a=y0,b=y0,ra=y0,gap=0;for(let j=y0;j<y0+win;j++){if(row[j]>=.12){gap=0;if(j-ra>b-a){a=ra;b=j;}}else if(++gap>1){ra=j+1;gap=0;}}if(b-a<win*.35){a=y0;b=y0+win-1;}best={sc,im,y:a/H,h:Math.max(4,b-a+1)/H};}}}}
  /* no real photo in the uploaded templates: fall back to the clinic's own Naver place photos */
  if(!best||(!only&&best.sc<.24)){const np=only?null:ndInfoPhotos(cid)[0];return np?await ndNaverPhoto(np):null;}const im=best.im,nw=im.naturalWidth||im.width,nh=im.naturalHeight||im.height,c=document.createElement("canvas");c.width=nw;c.height=Math.round(nh*best.h);c.getContext("2d").drawImage(im,0,Math.round(best.y*nh),c.width,c.height,0,0,c.width,c.height);return c;}
async function ndBuild(t,im){const W=im.naturalWidth,H=im.naturalHeight,base=thBase({...t,erase:t.erase!==false},im,W);
  const pk=TH.tid+"|"+ND.pick+"|"+(ND.file?1:0);if(!ND.phc||ND.phc.k!==pk)ND.phc={k:pk,ph:await ndPhoto(t.clientId)};let ph=ND.phc.ph;const bl=null;const myl=ND.pick==="auto"?ndMyPhotos(t.clientId):[];if(myl.length>1&&(!ND.phc.all||ND.phc.allk!==myl.join()))ND.phc.all=(await Promise.all(myl.map(ndNaverPhoto))).filter(Boolean),ND.phc.allk=myl.join();const phs=myl.length>1&&ND.phc.all&&ND.phc.all.length?ND.phc.all:null;
  const p0=ndPalette(t,base),p=ND.col!=="auto"&&NDC[ND.col]?ndPal(NDC[ND.col],ND.col==="gold"):ndPal(ndVivid(p0.main));const op=ndOpt(t.clientId);p.sub=(op.sub??"").trim();p.tel=(op.tel??"").trim();p.items=ndItems(t.clientId,/[·\/,|]/.test(p.sub)?p.sub:"");p.own=!!p.sub;if(!p.sub){p.sub=ndHook(t.clientId);}p.icon=ndIconFor(t.clientId);const nm=(S.clients.get(t.clientId)||{}).name||"",ft="Noto Sans KR";try{await document.fonts.load(`900 40px "${ft}"`,nm||"가");}catch(_){}
  try{await document.fonts.load(`400 80px "Black Han Sans"`,"가나다");}catch(_){}const LL=NDL.filter(L=>!L.ok||L.ok(p)),by=f=>[...LL.filter(L=>f(L)&&L.nw===3),...LL.filter(L=>f(L)&&L.nw===2),...LL.filter(L=>f(L)&&L.nw===1),...LL.filter(L=>f(L)&&!L.nw)],pl=by(L=>!L.ph),pp=by(L=>L.ph),rot=(A,k)=>A.map((_,i)=>A[(i+k)%A.length]);/* no real photo: the photo layouts would only show an empty backdrop */const order=ph?[...rot(pp,ND.seed),...rot(pl,ND.seed).slice(0,6)]:rot(pl,ND.seed);const out=[];for(let i=0;i<order.length;i++){const L=order[i],c=document.createElement("canvas");c.width=W;c.height=H;const x=c.getContext("2d");const r=L.f(x,W,H,phs&&L.ph?phs[(i+ND.seed)%phs.length]:ph,bl,p,nm,ft);
    const img=new Image();img.src=c.toDataURL("image/png");await img.decode().catch(()=>{});out.push({n:L.n,c,img,box:r.box,look:{font:t.font||ft,spacing:t.spacing??3,sdir:45,...r.look}});}
  return out;}
function ndOptsHtml(){const o=ndOpt(TH.cid);return `<div class="nd-pick" style="margin-top:10px"><span class="th-l">색</span><div class="row" style="gap:6px;flex-wrap:wrap">${Object.keys(NDC).map(k=>`<button class="btn small nd-col" data-ndcol="${k}" aria-pressed="${ND.col===k}">${k==="auto"?"":`<i style="background:${ndHex(NDC[k])}${k==="gold"?";box-shadow:inset -6px 0 0 #d6af5c":""}"></i>`}${NDCN[k]}</button>`).join("")}</div></div>
  <div class="nd-pick" style="margin-top:10px"><span class="th-l">그림</span><div class="row" style="gap:6px;flex-wrap:wrap">${[["auto","자동"+(ND.icon==="auto"&&ndIconFor(TH.cid)?" ("+NDI[ndIconFor(TH.cid)].n+")":"")],["none","그림 없이"],...Object.entries(NDI).map(([k,v])=>[k,v.n])].map(([k,n])=>`<button class="btn small nd-col" data-ndicon="${k}" aria-pressed="${ND.icon===k}">${esc(n)}</button>`).join("")}</div></div>
  <div class="nd-opts"><label><span class="th-l">강조 문구 (선택)</span><input id="nd-sub" maxlength="24" placeholder="예: 교통사고 후유증 · 야간진료" value="${esc(o.sub||"")}"></label><label><span class="th-l">전화번호 (선택)</span><input id="nd-tel" maxlength="16" placeholder="예: 031-123-4567" value="${esc(o.tel||"")}"></label></div>
  <div class="row" style="gap:8px;align-items:center;margin-top:6px;flex-wrap:wrap"><button class="btn small" data-ndinfo="1" ${(S.clients.get(TH.cid)||{}).info?"":"disabled"}>네이버 정보로 채우기</button><span class="hint" style="margin:0">문구와 전화번호는 이 업체 디자인에 함께 들어가요. 비워 두면 네이버 플레이스 정보(자동차보험, 주차 등)로 알아서 채워요.</span></div>`;}
async function ndShow(){const host=$("th-nd");const t=S.thumbs.get(TH.tid);if(!host||!t)return;
  const tl=thumbsOf(TH.cid).filter(([,x])=>x.made!=="new");
  const picker=`<div class="nd-pick"><span class="th-l">쓸 사진</span><div class="row" style="gap:6px;flex-wrap:wrap;align-items:center">
    <button class="btn small" data-ndpick="auto" aria-pressed="${ND.pick==="auto"}">자동</button><button class="btn small" data-ndpick="none" aria-pressed="${ND.pick==="none"}">사진 없이</button>
    ${tl.map(([id,x])=>`<button class="nd-ph" data-ndpick="${esc(id)}" aria-pressed="${ND.pick===id}" title="이 틀의 사진 쓰기"><img src="${BLOBP}${esc(x.asset)}" alt="" loading="lazy"></button>`).join("")}
    ${ndMyPhotos(TH.cid).map(id=>`<button class="nd-ph" data-ndpick="np:${esc(id)}" aria-pressed="${ND.pick==="np:"+id}" title="올려 둔 사진 쓰기" style="outline:2px solid var(--gold);outline-offset:1px"><img src="${BLOBP}${esc(id)}" alt="" loading="lazy"></button>`).join("")}
    ${ndInfoPhotos(TH.cid).map(id=>`<button class="nd-ph" data-ndpick="np:${esc(id)}" aria-pressed="${ND.pick==="np:"+id}" title="네이버 플레이스 사진 쓰기"><img src="${BLOBP}${esc(id)}" alt="" loading="lazy"></button>`).join("")}
    <label class="btn small" aria-pressed="${ND.pick==="file"}">${ND.pick==="file"&&ND.file?"올린 사진 쓰는 중":"사진 올리기"}<input type="file" id="nd-file" accept="image/*" multiple hidden></label></div>
    <p class="hint" style="margin:4px 0 0">병원 내부, 건물, 원장님, 치료 장면처럼 글자 없는 실제 사진이 가장 잘 나와요. 올린 사진(노란 테두리)은 이 업체에 저장돼서 다음에도 자동으로 쓰고, 여러 장이면 디자인마다 다른 사진이 들어가요.${ndInfoPhotos(TH.cid).length?" 뒤쪽 사진들은 네이버 플레이스에서 가져온 이 업체 사진이에요.":""}</p></div>${ndOptsHtml()}`;
  if(ND.tid!==TH.tid||!ND.list){host.innerHTML=`<p class="hint">업체 사진과 색으로 네이버에서 많이 쓰는 모양(큰 굵은 글씨, 진료 안내 줄, 항목 체크, 네온 테두리, 명조체, 사진 + 노란 글씨, 사진 + 왼쪽 글씨 등 20가지가 넘게)의 새 썸네일을 만들어요. 키워드 주제에 맞는 그림(교통사고, 허리, 관절, 성장 등)도 넣어요. 색, 그림, 강조 문구, 전화번호도 넣을 수 있어요. 마음에 드는 걸 저장하면 새 틀로 추가돼서 키워드마다 썸네일이 만들어지고, 순위 확인 때도 이 업체 썸네일로 인정돼요.</p>${picker}<button class="btn primary small" data-nd="make" style="margin-top:10px">${ND.busy?"만드는 중…":"새 디자인 만들기"}</button>`;return;}
  const kl=kwsOf(TH.cid),kw=(kl[Math.min(ND.kw||0,Math.max(0,kl.length-1))]||[])[1],txt=kw?kw.keyword:"키워드";
  host.innerHTML=`${picker}<div class="row" style="gap:8px;align-items:center;margin-top:10px;flex-wrap:wrap"><span class="hint" style="margin:0">미리 볼 키워드</span><select id="nd-kw">${kl.map(([,k],i)=>`<option value="${i}" ${i===(ND.kw||0)?"selected":""}>${esc(k.keyword)}</option>`).join("")}</select><span class="hint" style="margin:0">저장하면 키워드마다 이 디자인으로 만들어져요.</span></div><div class="nd-grid">${ND.list.map((d,i)=>`<figure class="nd-card"><canvas data-ndcv="${i}"></canvas><figcaption><span>${esc(d.n)}</span><button class="btn small primary" data-nd="save" data-ndi="${i}" ${canWrite&&assetsNs?"":"disabled"}>이 디자인 저장</button></figcaption></figure>`).join("")}</div>
    <div class="row" style="gap:8px;margin-top:10px"><button class="btn small" data-nd="more">순서 바꿔 다시 보기</button><button class="btn small ghost" data-nd="close">닫기</button></div>`;
  const draw=()=>document.querySelectorAll("canvas[data-ndcv]").forEach(cv=>{const d=ND.list[+cv.dataset.ndcv];const tt={asset:"nd|"+TH.tid+"|"+ND.seed+"|"+cv.dataset.ndcv,erase:false,box:d.box,...d.look};const c=thDraw(tt,d.img,txt,320);cv.width=c.width;cv.height=c.height;cv.getContext("2d").drawImage(c,0,0);});
  const nm=(S.clients.get(TH.cid)||{}).name||"";for(const f of new Set(ND.list.map(d=>d.look.font)))await fontReady({font:f},txt+nm);draw();
  if(!document.fonts.check(`400 80px "Black Han Sans"`,txt)){await document.fonts.ready;setTimeout(draw,600);}}
async function ndRemake(){const t=S.thumbs.get(TH.tid);if(!t||ND.busy)return;ND.busy=true;const had=!!ND.list;if(!had)ndShow();try{const im=await thImg(t.asset);ND.list=await ndBuild(t,im);ND.tid=TH.tid;}catch(err){console.warn(err);toast("새 디자인을 만들지 못했어요");}ND.busy=false;ndShow();}
document.addEventListener("click",e=>{const b=e.target.closest&&e.target.closest("[data-ndicon]");if(!b)return;ND.icon=b.dataset.ndicon;if(ND.list)ndRemake();else ndShow();});
document.addEventListener("click",e=>{const b=e.target.closest&&e.target.closest("[data-ndcol]");if(!b)return;ND.col=b.dataset.ndcol;if(ND.list)ndRemake();else ndShow();});
document.addEventListener("click",e=>{const b=e.target.closest&&e.target.closest("[data-ndinfo]");if(!b)return;const I=(S.clients.get(TH.cid)||{}).info||{},o=ndOpt(TH.cid);o.sub=ndItems(TH.cid,"").slice(0,3).join(" · ");o.tel=String(I.tel||"").trim();ndOptSave(TH.cid,o);const a=$("nd-sub"),c=$("nd-tel");if(a)a.value=o.sub;if(c)c.value=o.tel;if(ND.list)ndRemake();else ndShow();toast(o.sub||o.tel?"네이버 정보로 채웠어요":"네이버에 올라온 정보가 없어요");});
document.addEventListener("change",e=>{if(e.target.id==="nd-kw"){ND.kw=+e.target.value;ndShow();}});
document.addEventListener("change",e=>{if(e.target.id!=="nd-sub"&&e.target.id!=="nd-tel")return;const o=ndOpt(TH.cid);o[e.target.id==="nd-sub"?"sub":"tel"]=e.target.value.trim();ndOptSave(TH.cid,o);if(ND.list)ndRemake();});
document.addEventListener("click",e=>{const b=e.target.closest&&e.target.closest("[data-ndpick]");if(!b)return;ND.pick=b.dataset.ndpick;if(ND.list)ndRemake();else ndShow();});
document.addEventListener("change",async e=>{if(e.target.id!=="nd-file")return;const fs=[...(e.target.files||[])].slice(0,10);e.target.value="";if(!fs.length)return;const cid=TH.cid,ids=[];let first=null;
  for(const f of fs){try{const bmp=await createImageBitmap(f);const c=document.createElement("canvas");const k=Math.min(1,1400/Math.max(bmp.width,bmp.height));c.width=Math.round(bmp.width*k);c.height=Math.round(bmp.height*k);c.getContext("2d").drawImage(bmp,0,0,c.width,c.height);bmp.close&&bmp.close();if(!first)first=c;
    /* keep it with the clinic so the next visit (and the next person) gets it without uploading again */
    if(assetsNs&&canWrite&&cid){try{const blob=await new Promise(ok=>c.toBlob(ok,"image/jpeg",.9));const r=await assetsNs.upload(new File([blob],"업체사진.jpg",{type:"image/jpeg"}));ids.push(r.id);}catch(_){}}}catch(_){}}
  if(!first){toast("사진을 열지 못했어요");return;}
  if(ids.length){const all=[...ids,...ndMyPhotos(cid)].filter((v,i,a)=>a.indexOf(v)===i).slice(0,16);await write(()=>db.collection("clients").doc(cid).update({myPhotos:all}),`사진 ${ids.length}장을 이 업체에 저장했어요`);const c0=S.clients.get(cid);if(c0)c0.myPhotos=all;ND.pick="auto";ND.phc=null;}
  else{ND.file=first;ND.pick="file";}if(ND.list)ndRemake();else ndShow();});
/* remove a saved photo: right-click (or long-press) on it */
document.addEventListener("contextmenu",async e=>{const b=e.target.closest&&e.target.closest(".nd-ph[title='올려 둔 사진 쓰기']");if(!b||!canWrite)return;e.preventDefault();const id=b.dataset.ndpick.slice(3),cid=TH.cid;if(!confirm("이 사진을 업체 사진에서 뺄까요?"))return;const all=ndMyPhotos(cid).filter(v=>v!==id);await write(()=>db.collection("clients").doc(cid).update({myPhotos:all}),"사진을 뺐어요");const c0=S.clients.get(cid);if(c0)c0.myPhotos=all;if(ND.pick==="np:"+id)ND.pick="auto";ND.phc=null;if(ND.list)ndRemake();else ndShow();});
document.addEventListener("click",async e=>{const b=e.target.closest&&e.target.closest("[data-nd]");if(!b)return;const a=b.dataset.nd,t=S.thumbs.get(TH.tid);if(!t)return;
  if(a==="close"){ND.list=null;ndShow();return;}
  if(a==="make"||a==="more"){if(a==="more")ND.seed++;await ndRemake();return;}
  if(a==="save"){const d=ND.list&&ND.list[+b.dataset.ndi];if(!d||!assetsNs)return;b.disabled=true;b.textContent="저장하는 중…";
    try{const blob=await new Promise(ok=>d.c.toBlob(ok,"image/png"));const nm=`새디자인_${(S.clients.get(TH.cid)||{}).name||""}_${d.n.replace(/\s+/g,"")}.png`;const r=await assetsNs.upload(new File([blob],nm,{type:"image/png"}));
      const ref=db.collection("thumbs").doc();await ref.set({clientId:TH.cid,asset:r.id,name:nm,w:d.c.width,h:d.c.height,box:d.box,erase:false,...d.look,made:"new",from:TH.tid,createdAt:Date.now()});
      toast(`'${d.n}' 디자인을 새 틀로 저장했어요`);ND.list=null;TH.tid=ref.id;TH.built="";render();}
    catch(err){console.warn(err);toast("저장하지 못했어요");b.disabled=false;b.textContent="이 디자인 저장";}}});
/* date boxes: paste "2026.10.02", "2026년 10월 2일", "20261002", "26/10/02", "10/2"; Ctrl+C copies the date */
function parseDay(v){v=String(v||"").trim();let m=v.match(/(\d{4})\s*[.\-\/년]\s*(\d{1,2})\s*[.\-\/월]\s*(\d{1,2})/)||v.match(/^(\d{4})(\d{2})(\d{2})$/);
  if(!m){const a=v.match(/^(\d{2})\s*[.\-\/]\s*(\d{1,2})\s*[.\-\/]\s*(\d{1,2})$/);if(a)m=[0,"20"+a[1],a[2],a[3]];}
  if(!m){const b=v.match(/^(\d{1,2})\s*[.\-\/월]\s*(\d{1,2})\s*일?$/);if(b)m=[0,String(new Date().getFullYear()),b[1],b[2]];}
  if(!m)return null;const y=+m[1],mo=+m[2],d=+m[3];if(mo<1||mo>12||d<1||d>31)return null;const t=new Date(y,mo-1,d);if(t.getMonth()!==mo-1)return null;return ymd(t);}
/* every date in a pasted text: "2026. 6. 30\t2026. 12. 30" (two spreadsheet cells) gives two */
function parseDays(t){t=String(t||"");const out=[];for(const m of t.matchAll(/\d{4}\s*[.\-\/년]\s*\d{1,2}\s*[.\-\/월]\s*\d{1,2}|\b\d{8}\b/g)){const v=parseDay(m[0]);if(v)out.push(v);}if(!out.length){for(const part of t.split(/[\t\n~]+|\s{2,}/)){const v=parseDay(part);if(v)out.push(v);}}return out;}
/* the start/end box that goes with a date box (contract form and contract rows) */
function datePair(el){const id=el.id||"";if(id==="cf-start")return [el,$("cf-end")];if(id==="cf-end")return [$("cf-start"),el];
  let m=id.match(/^ct-start-(.+)$/);if(m)return [el,document.getElementById("ct-end-"+m[1])];m=id.match(/^ct-end-(.+)$/);if(m)return [document.getElementById("ct-start-"+m[1]),el];return null;}
function setDate(el,v){if(!el||el.value===v)return;el.value=v;el.dispatchEvent(new Event("input",{bubbles:true}));el.dispatchEvent(new Event("change",{bubbles:true}));}
document.addEventListener("paste",e=>{const el=e.target;if(!(el instanceof HTMLInputElement)||el.type!=="date")return;const ds=parseDays((e.clipboardData||window.clipboardData)?.getData("text"));e.preventDefault();
  if(!ds.length){toast("날짜로 읽을 수 없어요 (예: 2026.10.02)");return;}
  const pr=ds.length>1?datePair(el):null;if(pr&&pr[0]&&pr[1]){const [a,b]=ds[0]<=ds[1]?[ds[0],ds[1]]:[ds[1],ds[0]];setDate(pr[0],a);setDate(pr[1],b);toast(`시작일 ${a.replace(/-/g,".")} · 종료일 ${b.replace(/-/g,".")}`);return;}
  setDate(el,ds[0]);});
document.addEventListener("keydown",e=>{const el=e.target;if(!(el instanceof HTMLInputElement)||el.type!=="date"||!(e.ctrlKey||e.metaKey))return;const k=e.key.toLowerCase();
  if(k==="c"&&el.value){e.preventDefault();const v=el.value.replace(/-/g,".");const fb=()=>{const ta=document.createElement("textarea");ta.value=v;ta.style.position="fixed";ta.style.opacity="0";document.body.appendChild(ta);ta.select();try{document.execCommand("copy");}catch(_){}ta.remove();el.focus();};
    try{navigator.clipboard.writeText(v).then(()=>toast("날짜를 복사했어요"),()=>{fb();toast("날짜를 복사했어요");});}catch(_){fb();toast("날짜를 복사했어요");}}});
document.addEventListener("pointerdown",e=>{const cv=e.target.closest&&e.target.closest("#th-edit");if(!cv||!canWrite)return;const r=cv.getBoundingClientRect();
  TH.drag={r,x:(e.clientX-r.left)/r.width,y:(e.clientY-r.top)/r.height,box:null};cv.setPointerCapture&&cv.setPointerCapture(e.pointerId);e.preventDefault();});
document.addEventListener("pointermove",e=>{const d=TH.drag;if(!d)return;const t=S.thumbs.get(TH.tid);if(!t)return;
  const cx=Math.min(1,Math.max(0,(e.clientX-d.r.left)/d.r.width)),cy=Math.min(1,Math.max(0,(e.clientY-d.r.top)/d.r.height));
  d.box={x:Math.min(d.x,cx),y:Math.min(d.y,cy),w:Math.abs(cx-d.x),h:Math.abs(cy-d.y)};thImg(t.asset).then(im=>thEditor(t,im,d.box)).catch(()=>{});});
document.addEventListener("pointerup",async e=>{const d=TH.drag;if(!d)return;TH.drag=null;if(!d.box||d.box.w<.03||d.box.h<.02)return;
  let b=Object.fromEntries(Object.entries(d.box).map(([k,v])=>[k,Math.round(v*10000)/10000]));const t=S.thumbs.get(TH.tid);let patch={box:b};
  try{const im=await thImg(t.asset);b=thSnap(im,b);patch={box:b};const st=thLook(thStyle(im,b));if(st)patch={box:b,...st};}catch(_){}if(t.boxAuto)patch.boxAuto=null;await thSave(patch);});
document.addEventListener("input",e=>{const t=e.target;if(t.dataset&&t.dataset.thtext){TH.texts[t.dataset.thtext]=t.value;const tp=S.thumbs.get(TH.tid);const cv=document.querySelector(`canvas[data-thcv="${CSS.escape(t.dataset.thtext)}"]`);
    if(tp&&cv)thImg(tp.asset).then(async im=>{await fontReady(tp,t.value);thCard(cv,tp,im);}).catch(()=>{});}});
document.addEventListener("change",async e=>{const t=e.target;if(!t.id||!t.id.startsWith("th-"))return;
  if(t.id==="th-client"){TH.cid=t.value;TH.tid=null;TH.texts={};render();return;}
  if(t.id==="promo-file"){const fs=[...t.files];t.value="";await promoUpload(fs);return;}
  if(t.id==="th-file"){const fs=[...t.files];t.value="";await thUpload(fs);return;}
  if(t.id==="th-font")await thSave({font:t.value});else if(t.id==="th-c1")await thSave({c1:t.value});else if(t.id==="th-c2")await thSave({c2:t.value});
  else if(t.id==="th-size")await thSave({size:+t.value});else if(t.id==="th-sp")await thSave({spacing:+t.value});else if(t.id==="th-erase")await thSave({erase:t.checked});else if(t.id==="th-mix")await thSave({mix:t.checked},t.checked?"키워드마다 다른 느낌으로 만들어요":"모든 키워드를 같은 느낌으로 만들어요");else if(t.id==="th-stc")await thSave({stroke:t.value});else if(t.id==="th-sw")await thSave({sw:+t.value});else if(t.id==="th-shc")await thSave({shadow:t.value});else if(t.id==="th-sd")await thSave({sd:+t.value});
  else if(t.id==="th-l2on"){const tp=S.thumbs.get(TH.tid);await thSave({l2:t.checked?(tp&&tp.l2)||thL2(tp||{}):null});}else if(t.id==="th-l2")await thSave({l2:t.value});
  else if(t.id==="th-r1")await thSave({r1:+t.value>=100?null:+t.value/100});
  else if(t.id==="th-cmpk"){TH.cmpk=t.value;TH.built="";render();}});
document.addEventListener("click",async e=>{const b=e.target.closest&&e.target.closest("[data-thtpl],[data-thdel],[data-thcolor],[data-thzip],[data-thone],[data-thlook],[data-thcmp],[data-thfind],[data-thok]");if(!b)return;
  if(b.dataset.thcmp){TH.cmp=!TH.cmp;TH.built="";render();return;}
  if(b.dataset.thok){await thSave({boxAuto:null},"글자 자리를 확인했어요");return;}
  if(b.dataset.thfind){const t=S.thumbs.get(TH.tid);if(!t)return;try{const im=await thImg(t.asset);const nb=thFind(im,t.box);if(JSON.stringify(nb)===JSON.stringify(t.box)){toast("글자를 더 찾지 못했어요. 이름 위를 드래그해 주세요");return;}const st=thLook(thStyle(im,nb));await thSave({box:nb,boxAuto:true,...(st||{})},"글자 자리를 자동으로 잡았어요. 맞는지 봐 주세요");}catch(_){toast("틀 이미지를 불러오지 못했어요");}return;}
  if(b.dataset.thlook){const t=S.thumbs.get(TH.tid);if(!t)return;const pick=o=>Object.fromEntries(LOOKF.map(k=>[k,o[k]??null]));
    if(b.dataset.thlook==="orig"){if(t.orig)await thSave({...t.orig,tone:t.orig.tone||null,look:null,mix:false,orig:null},"처음 모양으로 돌렸어요");return;}
    const i=+b.dataset.thlook,L=LOOKS[i];await thSave({...pick(L),look:i,mix:false,...(t.orig?{}:{orig:pick(t)})},`"${L.n}" 느낌으로 바꿨어요`);return;}
  if(b.dataset.thtpl){TH.tid=b.dataset.thtpl;render();return;}
  if(b.dataset.thdel){if(TH.del!==b.dataset.thdel){TH.del=b.dataset.thdel;b.textContent="한 번 더 누르면 삭제";setTimeout(()=>{if(TH.del===b.dataset.thdel){TH.del=null;b.textContent="이 틀 삭제";}},4000);return;}TH.del=null;const t=S.thumbs.get(b.dataset.thdel);
    if(await write(()=>db.collection("thumbs").doc(b.dataset.thdel).delete(),"틀을 삭제했어요")){TH.tid=null;if(assetsNs&&t)assetsNs.delete(t.asset).catch(()=>{});}return;}
  if(b.dataset.thcolor){const t=S.thumbs.get(TH.tid);try{const st=thLook(thStyle(await thImg(t.asset),t.box));if(st)await thSave(st,"원래 글자 모양에 맞췄어요");else toast("글자를 찾지 못했어요. 칸을 다시 지정해 보세요");}catch(_){}return;}
  if(b.dataset.thzip){await thDownload(kwsOf(TH.cid).map(([id])=>id));return;}
  if(b.dataset.thone){await thDownload([b.dataset.thone]);}});

document.addEventListener("change",e=>{if(e.target&&e.target.id==="pl-qn")PL.n=Math.max(0,Math.min(20,+e.target.value||0));});
document.addEventListener("toggle",e=>{if(e.target&&e.target.classList&&e.target.classList.contains("pl-edit"))PL.open=e.target.open;},true);
/* ---------- 이미지 기획안: 포스팅 이미지 제작 요청서 (표지 · 참고사항 · 장별 내용) → PPT ---------- */
const PL={id:null,doc:null,built:"",dirty:false,t:null,busy:false,ctl:null,msg:"",ask:"",n:0,open:false};
let sampleFn=null;
function plNew(cid){const c=S.clients.get(cid)||{};return {clientId:cid||"",title:"",date:ymd(new Date()).replace(/-/g,"."),owner:(()=>{try{return localStorage.getItem("gs-plan-owner")||"권세훈";}catch(_){return "권세훈";}})(),size:"1080*세로자유",color:"",extra:"",notes1:"",notes2:"",items:[plItem()],createdAt:Date.now(),updatedAt:Date.now()};}
function plItem(){return {title:"",body:"",visual:"",guide:"",why:"",memo:"",refs:[]};}
function plList(){return [...(S.plans||new Map()).entries()].sort((a,b)=>(b[1].updatedAt||0)-(a[1].updatedAt||0));}
function plCur(){if(PL.doc&&PL.id)return PL.doc;const d=PL.id&&S.plans&&S.plans.get(PL.id);if(d){PL.doc=JSON.parse(JSON.stringify(d));if(!Array.isArray(PL.doc.items)||!PL.doc.items.length)PL.doc.items=[plItem()];}return PL.doc;}
function plSave(now){if(!PL.id||!PL.doc)return;PL.dirty=true;clearTimeout(PL.t);const go=async()=>{PL.dirty=false;const d={...PL.doc,updatedAt:Date.now()};await write(()=>db.collection("plans").doc(PL.id).set(d));};if(now)return go();PL.t=setTimeout(go,700);}
function plTotal(d){const n=(d.items||[]).length;return n+"장"+(d.extra?` (${d.extra})`:"");}
function renderPlan(){
  const el=$("view-plan");if(!S.loadedC){el.innerHTML="";PL.built="";return;}
  const list=plList();if(PL.id&&S.plans&&S.plans.has(PL.id))PL.seen=PL.id;else if(PL.id&&PL.seen===PL.id&&!PL.dirty){PL.id=null;PL.doc=null;}
  const d=plCur();
  const key=JSON.stringify([PL.id,list.map(([id,x])=>[id,id===PL.id?"":x.title,id===PL.id?"":x.clientId]),d&&d.items.map(it=>(it.refs||[]).join()),d&&d.clientId,PL.busy,PL.msg,!!sampleFn,!!assetsNs,canWrite]);
  if(key===PL.built)return;PL.built=key;
  const cl=sortedClients(),cn=id=>(S.clients.get(id)||{}).name||"업체 없음";
  el.innerHTML=`<div class="stack">
    <div class="hero"><div><div class="eyebrow">Image plan</div><h1>이미지 기획안</h1><p>업체만 고르면 네이버에서 모아 둔 업체 정보와 키워드로 Claude가 기획안을 다 채워요. 고칠 곳만 고치고 PPT로 받으세요.</p></div></div>
    ${canWrite&&sampleFn?`<div class="panel"><div class="panel-b"><div class="pl-quick">
      <label class="th-l">업체<select id="pl-qc">${cl.map(([id,x])=>`<option value="${esc(id)}" ${id===(PL.qc||S.sel)?"selected":""}>${esc(x.name)}${x.info?"":" (정보 없음)"}</option>`).join("")}</select></label>
      <label class="th-l">장 수<select id="pl-qn" style="width:160px"><option value="0" ${!PL.n?"selected":""}>알아서 (10장 안팎)</option>${Array.from({length:18},(_,i)=>i+3).map(k=>`<option value="${k}" ${PL.n===k?"selected":""}>${k}장</option>`).join("")}</select></label>
      <button class="btn primary" data-plquick="1" ${PL.busy?"disabled":""}>${PL.busy?"만드는 중…":"기획안 만들기"}</button>
    </div><details class="pl-more" ${PL.qa?"open":""}><summary>주제를 정하고 싶을 때만 (안 정해도 돼요)</summary><div class="pl-quick" style="margin-top:8px">
      <label class="th-l pl-qa">원하는 주제<input type="text" id="pl-qa" value="${esc(PL.qa||"")}" placeholder="비워 두면 알아서 정해요"></label></div></details>${PL.busy||PL.msg?`<p class="hint" id="pl-msg2" style="margin-top:8px">${esc(PL.msg)}</p>`:""}</div></div>`:""}
    <div class="pl-grid">
      <div class="panel"><div class="panel-h"><h2>기획안 <span class="cnt">${list.length}</span></h2>${canWrite?`<button class="btn primary small" data-plnew="1">새 기획안</button>`:""}</div><div class="panel-b">
        ${list.length?`<div class="pl-list">${list.map(([id,x])=>`<button class="pl-row" data-plopen="${esc(id)}" aria-pressed="${id===PL.id}"><b>${esc(cn(x.clientId))}</b><span>${esc(x.title||"제목 없음")}</span><small>${esc(x.date||"")} · ${(x.items||[]).length}장</small></button>`).join("")}</div>`:`<p class="hint">아직 기획안이 없어요. 새 기획안을 눌러 시작하세요.</p>`}
      </div></div>
      <div class="stack">${!d?`<div class="panel"><div class="panel-b"><p class="hint">위에서 업체를 고르고 기획안 만들기를 누르세요.</p></div></div>`:`
        <div class="panel pl-sum"><div class="panel-h"><h2>${esc(cn(d.clientId))} · ${esc(d.title||"제목 없음")}</h2><button class="btn primary" data-plppt="1">PPT로 받기</button></div><div class="panel-b">
          <p class="hint">${esc(d.date)} · 담당 ${esc(d.owner||"-")} · ${esc(plTotal(d))}${d.color?" · "+esc(d.color):""}</p>
          ${d.brief?`<p style="margin:6px 0 2px">${esc((String(d.brief).split("\n").find(l=>l.trim()&&!/^#/.test(l))||"").slice(0,120))}</p>`:""}
          <ol>${d.items.map(it=>`<li><b>${esc(it.title||"(제목 없음)")}</b> <span>${esc(String(it.body||"").split("\n")[0].slice(0,40))}</span>${(it.refs||[]).length?` <span>· 사진 ${it.refs.length}</span>`:""}</li>`).join("")}</ol>
        </div></div>
        <details class="pl-edit" ${PL.open?"open":""}><summary>내용 직접 고치기 (필요할 때만)</summary><div class="stack">
        <div class="panel"><div class="panel-h"><h2>표지</h2><div class="row" style="gap:6px">${canWrite?`<button class="btn small danger" data-pldel="1">이 기획안 삭제</button>`:""}<button class="btn primary small" data-plppt="1">PPT로 받기</button></div></div><div class="panel-b">
          <div class="cform">
            <label class="wide">기획안 이름 (목록에만 보여요)<input type="text" data-plf="title" value="${esc(d.title)}" placeholder="예: 어지럼증 이명 진료 소개"></label>
            <label>업체명<select data-plf="clientId"><option value="">업체 고르기</option>${cl.map(([id,x])=>`<option value="${esc(id)}" ${id===d.clientId?"selected":""}>${esc(x.name)}</option>`).join("")}</select></label>
            <label>요청일<input type="text" data-plf="date" value="${esc(d.date)}" placeholder="2026.10.02"></label>
            <label>담당자<input type="text" data-plf="owner" value="${esc(d.owner)}" placeholder="예: 마케팅5팀 권세훈"></label>
            <label>총 수량 덧붙임<input type="text" data-plf="extra" value="${esc(d.extra)}" placeholder="예: 참고사항 봐주세요!"></label>
            <label>이미지사이즈<input type="text" data-plf="size" value="${esc(d.size)}" placeholder="1080*세로자유"></label>
            <label>컬러가이드<input type="text" data-plf="color" value="${esc(d.color)}" placeholder="예: 남색 + 주황 포인트"></label>
          </div><p class="hint" style="margin-top:8px">총 수량은 아래 장 수로 자동으로 들어가요 (지금 <b data-pltotal>${esc(plTotal(d))}</b>).</p>
        </div></div>
        ${sampleFn?`<div class="panel"><div class="panel-h"><h2>Claude에게 초안 맡기기</h2></div><div class="panel-b stack" style="gap:10px">
          <p class="hint">어떤 이미지가 필요한지 적으면, 업체 정보와 키워드를 보고 장마다 들어갈 제목·글·그림 설명·메모와 참고사항을 채워 드려요. 이미 쓴 내용은 바뀌니 처음에 쓰는 게 좋아요.</p>
          <textarea class="pl-ta" id="pl-ask" rows="3" placeholder="예: 어지럼증·이명 진료 소개. 원인, 증상, 치료 과정, 내원 안내 순서로. 깔끔하고 신뢰감 있게">${esc(PL.ask)}</textarea>
          <div class="row" style="gap:8px;align-items:center;flex-wrap:wrap"><label class="th-l" style="flex-direction:row;align-items:center;gap:6px">장 수<input type="number" id="pl-n" min="1" max="20" value="${PL.n||""}" placeholder="자동" style="width:72px"></label>
            <button class="btn primary small" data-plask="1" ${PL.busy?"disabled":""}>${PL.busy?"쓰는 중…":"초안 만들기"}</button>${PL.busy?`<button class="btn small" data-plstop="1">멈추기</button>`:""}<span class="hint" id="pl-msg">${esc(PL.msg)}</span></div>
        </div></div>`:""}
        <div class="panel"><div class="panel-h"><h2>기획 의도 <span class="hint" style="font-weight:400">PPT 둘째 장 · 받는 사람이 "왜 이렇게 만드는지" 납득하게</span></h2></div><div class="panel-b">
          <textarea class="pl-ta" rows="9" data-plf="brief" placeholder="# 이 기획의 목표\n...\n# 지금 상황\n...">${esc(d.brief||"")}</textarea><p class="hint" style="margin-top:6px">줄 앞에 # 을 붙이면 PPT에서 주황색 소제목으로 나와요.</p></div></div>
        <div class="panel"><div class="panel-h"><h2>참고사항</h2></div><div class="panel-b"><div class="pl-two">
          <label class="th-l">디자인 요청<textarea class="pl-ta" rows="6" data-plf="notes1" placeholder="예: 가독성 좋고 깔끔하게. 배경색과 글씨색은 무드 통일해 주세요.">${esc(d.notes1)}</textarea></label>
          <label class="th-l">참고 링크 · 파일 안내<textarea class="pl-ta" rows="6" data-plf="notes2" placeholder="예: 참고 링크, 이어지는 이미지 안내, 받을 파일 형식">${esc(d.notes2)}</textarea></label>
        </div><p class="hint" style="margin-top:6px">줄 앞에 ! 를 붙이면 PPT에서 빨간 글씨로 나와요.</p></div></div>
        <div class="panel"><div class="panel-h"><h2>장별 내용 <span class="cnt">${d.items.length}</span></h2>${canWrite?`<button class="btn small" data-pladd="1">장 추가</button>`:""}</div><div class="panel-b stack" style="gap:12px">
          ${d.items.map((it,i)=>`<div class="pl-item"><div class="pl-ih"><b>이미지 ${i+1}</b><div class="row" style="gap:4px">${i>0?`<button class="btn small" data-plup="${i}" title="위로">▲</button>`:""}${i<d.items.length-1?`<button class="btn small" data-pldown="${i}" title="아래로">▼</button>`:""}${d.items.length>1&&canWrite?`<button class="btn small danger" data-plrm="${i}">빼기</button>`:""}</div></div>
            <div class="pl-ib"><div class="stack" style="gap:8px">
              <label class="th-l">이미지 제목 (크게 들어갈 글)<input type="text" data-pli="${i}" data-plk="title" value="${esc(it.title)}" placeholder="예: 어지럼증 & 이명"></label>
              <label class="th-l">들어갈 글<textarea class="pl-ta" rows="4" data-pli="${i}" data-plk="body" placeholder="이미지에 들어갈 문장. 줄바꿈 그대로 들어가요">${esc(it.body)}</textarea></label>
              <label class="th-l">그림 · 사진 설명<input type="text" data-pli="${i}" data-plk="visual" value="${esc(it.visual)}" placeholder="예: 어지러워하는 중년 여성 사진"></label>
              <label class="th-l">디자인 설명 (구성 · 강조 · 그림, 한 줄에 하나)<textarea class="pl-ta" rows="4" data-pli="${i}" data-plk="guide" placeholder="예: 위 40%는 사진, 아래는 흰 바탕에 제목\n제목 중 '회복'만 주황색으로 강조">${esc(it.guide||"")}</textarea></label>
              <label class="th-l">이 장을 넣는 이유 (PPT 위쪽 띠에 나와요)<textarea class="pl-ta" rows="2" data-pli="${i}" data-plk="why" placeholder="예: 검색해서 들어온 사람이 첫 화면에서 주제를 바로 알게">${esc(it.why||"")}</textarea></label>
              <label class="th-l">디자이너에게 메모<input type="text" data-pli="${i}" data-plk="memo" value="${esc(it.memo)}" placeholder="예: 이미지 어울리게 다르게 꾸며 주세요"></label>
            </div><div class="pl-refs"><span class="th-l">참고 이미지</span><div class="pl-thumbs">${(it.refs||[]).map((r,j)=>`<span class="pl-ref"><img src="${BLOBP}${esc(r)}" alt="참고 이미지 ${j+1}">${canWrite?`<button class="pl-x" data-plrefrm="${i}:${j}" aria-label="참고 이미지 빼기">×</button>`:""}</span>`).join("")||`<span class="hint">없음</span>`}</div>
              ${assetsNs&&canWrite?`<div class="row" style="gap:6px;flex-wrap:wrap"><label class="btn small">사진 올리기<input type="file" accept="image/png,image/jpeg,image/webp" multiple hidden data-plup-file="${i}"></label>${d.clientId&&thumbsOf(d.clientId).length?`<button class="btn small" data-plpick="${i}">업체 틀에서 고르기</button>`:""}</div><div class="pl-pick" data-plpicks="${i}" hidden>${d.clientId?thumbsOf(d.clientId).map(([id,x])=>`<button class="pl-pk" data-plpickone="${i}:${esc(x.asset)}"><img src="${BLOBP}${esc(x.asset)}" alt="${esc(x.name||"틀")}" loading="lazy"></button>`).join(""):""}</div>`:""}
            </div></div></div>`).join("")}
          ${canWrite?`<div class="row" style="gap:8px"><button class="btn small" data-pladd="1">장 추가</button><button class="btn primary small" data-plppt="1">PPT로 받기</button></div>`:""}
        </div></div></div></details>`}
      </div>
    </div></div>`;
}
/* numbers a 기획 의도 can stand on: latest ranks per keyword and who holds the top blog spots */
function plEvidence(cid){const ks=kwsOf(cid).map(([,k])=>k);const last=a=>(a||[]).slice(-1)[0]||{},rs=r=>{const a=r.all||(r.r?[r.r]:[]);return a.length?Math.min(...a)+"위":"미노출";};
  const lines=ks.slice(0,8).map(k=>{const b=last(k.ranks),t=last(k.ranksT),top=(k.top&&k.top.blog||[]).slice(0,10);const clin=top.filter(x=>/한의원|병원|의원|클리닉/.test(x.author||"")).length;
    return `- ${k.keyword} (${b.d||t.d||"날짜 없음"}): 블로그탭 ${rs(b)}, 통합검색 ${rs(t)}${top.length?`, 블로그 상위 ${top.length}개 중 병원·한의원 블로그 ${clin}개`:""}`;});return lines.join("\n");}
async function plAsk(){if(!sampleFn||PL.busy)return;const d=plCur();if(!d)return;
  const ask=PL.ask,n=PL.n;
  const c=S.clients.get(d.clientId)||{},kws=d.clientId?kwsOf(d.clientId).map(([,k])=>k.keyword):[],I=c.info||{},photos=Array.isArray(I.photos)?I.photos:[];
  const info=[I.category&&"업종: "+I.category,I.addr&&"주소: "+I.addr,I.tel&&"전화: "+I.tel,I.hours&&"진료시간: "+I.hours,I.intro&&"소개: "+String(I.intro).slice(0,500),(I.services||[]).length&&"진료 항목: "+I.services.join(", "),(I.topics||[]).length&&"블로그에서 주로 다루는 주제: "+I.topics.join(", "),(I.posts||[]).length&&"최근 블로그 글 제목: "+I.posts.slice(0,10).map(x=>x.title).join(" / ")].filter(Boolean).join("\n");
  const prompt=`당신은 병원·한의원 블로그 마케팅 담당자가 디자이너에게 넘기는 "포스팅 이미지 기획안"을 쓰는 사람입니다.
아래 정보로 기획안 내용을 한국어로 써 주세요.

업체: ${c.name||"(미정)"}
${c.memo?"업체 메모: "+String(c.memo).slice(0,400)+"\n":""}${info?"네이버에서 모은 업체 정보:\n"+info+"\n":""}${(c.fields||[]).length?"진료 분야: "+[].concat(c.fields).join(", ")+"\n":""}블로그 키워드: ${kws.slice(0,15).join(", ")||"(없음)"}
${d.clientId&&kwsOf(d.clientId).length?"순위판 기록 (실제 확인한 숫자):\n"+plEvidence(d.clientId)+"\n":""}이미지 사이즈: ${d.size||"1080*세로자유"}
장 수: ${n?n+"장":"주제에 맞게 9~11장 중에서 정하세요"}
요청 내용: ${ask||"(정해지지 않음: 업체 정보와 키워드를 보고 이 업체 블로그 포스팅에 가장 쓸모 있는 주제를 직접 골라 주세요)"}
병원 실제 사진: ${photos.length}장 있음${photos.length?" (병원 소개·내부·외관·내원 안내처럼 실제 사진이 어울리는 장에는 usePhoto:true)":""}

규칙:
- 장마다 이미지 위에 크게 들어갈 제목(title, 15자 이내), 이미지에 들어갈 글(body, 2~5줄, 줄바꿈은 \\n, 한 줄 25자 이내), 어떤 사진이나 그림이 어울리는지(visual, 한 줄), 디자이너가 그대로 따라 만들 수 있는 디자인 설명(guide: 화면 구성·배치 비율, 강조할 단어와 색, 아이콘·그림 개수와 모양, 글자 크기 순서를 3~5줄, 줄바꿈은 \\n), 디자이너에게 한 줄 메모(memo)를 씁니다.
- 순서는 자연스럽게 이어지게(문제 제기 → 원인/증상 → 치료/과정 → 병원 소개·내원 안내).
- 의료광고법을 지킵니다: "최고", "유일", "완치", "100%", 치료 효과 보장, 다른 병원 비교, 환자 후기 표현을 쓰지 않습니다.
- notes1: 디자인 요청 3~5줄(무드, 색, 가독성 등). notes2: 파일·이어붙이기 안내 2~3줄. color: 컬러가이드 한 줄.
- title(기획안 이름)은 12자 이내.
- 받는 사람(디자이너·병원)이 "왜 이렇게 만드는지" 납득하도록 brief(기획 의도)를 씁니다: "# 이 기획의 목표", "# 지금 상황", "# 이렇게 구성했어요", "# 지킨 원칙" 소제목 줄 아래 각 1~3줄. 지금 상황에는 위 순위판 기록의 숫자만 쓰고, 없는 숫자나 효과는 지어내지 않습니다. 줄바꿈은 \\n.
- 장마다 why(이 장을 넣는 이유)를 한 줄로 씁니다. 읽는 사람이 이 장에서 어떤 궁금증이 풀리고 왜 다음 장으로 넘어가는지.
- 마지막 장 근처에 병원 이름, 주소, 진료시간 같은 내원 안내를 넣으면 좋습니다(위 정보가 있을 때만, 없는 정보는 지어내지 마세요).

JSON 하나만 답하세요. 예:
{"title":"어지럼증 진료 소개","color":"남색 + 주황 포인트","brief":"# 이 기획의 목표\\n...","notes1":"...\\n...","notes2":"...","items":[{"title":"어지럼증 & 이명","body":"...\\n...","visual":"...","guide":"...\\n...","why":"...","memo":"...","usePhoto":false}]}`;
  PL.busy=true;PL.msg="생각하는 중… (30초~1분쯤 걸려요)";PL.built="";render();PL.ctl=new AbortController();
  const pj=t=>{t=String(t||"").replace(/^[\s\S]*?```(?:json)?/,"").replace(/```[\s\S]*$/,"");const a=t.indexOf("{"),b=t.lastIndexOf("}");return JSON.parse(t.slice(a,b+1));};
  try{let r;try{r=await sampleFn.json(prompt,{signal:PL.ctl.signal,onText:({text})=>{for(const m of [$("pl-msg"),$("pl-msg2")])if(m)m.textContent=`쓰는 중… ${text.length}자`;}});}catch(e){if(e&&e.code==="invalid_json"&&e.text)r=pj(e.text);else throw e;}
    const items=Array.isArray(r&&r.items)?r.items.slice(0,20).map(x=>({title:String(x.title||""),body:String(x.body||"").replace(/\\n/g,"\n"),visual:String(x.visual||""),guide:String(x.guide||"").replace(/\\n/g,"\n"),why:String(x.why||""),memo:String(x.memo||""),refs:[]})):[];
    if(!items.length)throw {code:"empty"};
    const old=d.items||[];items.forEach((it,i)=>{if(old[i]&&old[i].refs&&old[i].refs.length)it.refs=old[i].refs.slice();});
    if(photos.length){let k=0;const want=r.items.slice(0,items.length).map((x,i)=>!!(x&&x.usePhoto)&&!items[i].refs.length);if(!want.some(Boolean)&&items.length)want[items.length-1]=!items[items.length-1].refs.length;
      want.forEach((w,i)=>{if(w){items[i].refs=[photos[k%photos.length]];if(photos.length>1)items[i].refs.push(photos[(k+1)%photos.length]);k+=2;}});}
    Object.assign(d,{items,brief:String(r.brief||d.brief||"").replace(/\\n/g,"\n"),notes1:String(r.notes1||d.notes1||"").replace(/\\n/g,"\n"),notes2:String(r.notes2||d.notes2||"").replace(/\\n/g,"\n"),color:d.color||String(r.color||""),title:d.title||String(r.title||"")});
    PL.msg=`${items.length}장 초안을 넣었어요. 고칠 곳은 바로 고치세요.`;await plSave(true);}
  catch(e){const code=(e&&e.code)||"error";
    if(code!=="cancelled"&&await plHand(d,ask,n,code))PL.msg="Claude에게 맡겼어요. 1~3분 뒤에 이 기획안이 저절로 채워져요. 화면은 그대로 두셔도 돼요.";
    else PL.msg=code==="cancelled"?"멈췄어요":code==="not_granted"?"Claude 사용을 허락해야 만들 수 있어요":code==="rate_limited"?"요청이 많아요. 잠시 뒤에 다시 눌러 주세요":`만들지 못했어요 (${code}). 다시 눌러 주세요`;}
  finally{PL.busy=false;PL.ctl=null;PL.built="";render();}}
async function plHand(d,ask,n,code){if(!commentsNs||!PL.id)return false;
  try{if(await commentsNs.canSendToClaude()!=="available")return false;const c=S.clients.get(d.clientId)||{};
    const el=document.querySelector("#view-plan [data-plquick]")||document.querySelector("#view-plan h1")||document.body;const anchor=await commentsNs.anchorFor(el);
    await commentsNs.sendToClaude({anchor,text:`[기획안 요청] ${c.name||""} (${d.clientId}) 기획안 ${PL.id} 을 채워 주세요. 주제: ${ask||"알아서"} / 장 수: ${n||"알아서"} (화면 오류: ${code})`});return true;}catch(_){return false;}}
async function plImg(id){const r=await fetch(BLOBP+id);if(!r.ok)throw new Error("img");const b=await r.blob();
  const url=await new Promise(ok=>{const f=new FileReader();f.onload=()=>ok(f.result);f.readAsDataURL(b);});
  const sz=await new Promise(ok=>{const im=new Image();im.onload=()=>ok([im.naturalWidth,im.naturalHeight]);im.onerror=()=>ok([4,3]);im.src=url;});return {url,w:sz[0],h:sz[1]};}
async function plPpt(){const d=plCur();if(!d)return;if(!downloads){toast("이 화면에서는 파일을 받을 수 없어요");return;}
  if(PL.dirty)await plSave(true);toast("PPT 만드는 중…");
  try{const ld=u=>new Promise((ok,no)=>{const s=document.createElement("script");s.src=u;s.onload=ok;s.onerror=()=>{s.remove();no();};document.head.appendChild(s);});
    for(const u of ["pptxgen.bundle.js","https://cdn.jsdelivr.net/npm/pptxgenjs@3.12.0/dist/pptxgen.bundle.js","https://cdnjs.cloudflare.com/ajax/libs/pptxgenjs/3.12.0/pptxgen.bundle.js","https://unpkg.com/pptxgenjs@3.12.0/dist/pptxgen.bundle.js"]){if(window.PptxGenJS)break;try{await ld(u);}catch(_){}}
    if(!window.PptxGenJS)throw 0;}
  catch(_){toast("PPT 도구를 불러오지 못했어요. 잠시 뒤 다시 눌러 주세요");return;}
  const P=new PptxGenJS();P.layout="LAYOUT_WIDE";const F="맑은 고딕",OR="EB7517",name=(S.clients.get(d.clientId)||{}).name||"";
  const head=(s,t)=>{s.addShape(P.ShapeType.rect,{x:.82,y:1.09,w:6.66,h:.41,fill:{color:OR},line:{color:OR}});s.addText(t,{x:.82,y:.55,w:7,h:.95,fontFace:F,fontSize:44,bold:true,color:"000000",margin:0,valign:"bottom"});};
  const red=t=>String(t||"").split("\n").map((l,i,a)=>({text:l.replace(/^!\s*/,""),options:{color:/^!/.test(l)?"E00000":"222222",breakLine:i<a.length-1}}));
  /* 표지 */
  {const s=P.addSlide();s.background={color:"FFFFFF"};head(s,"이미지 기획안");
    const rows=[["요청일",d.date],["담당자",d.owner],["업체명",name],["총 수량",plTotal(d)],["이미지사이즈",d.size],["컬러가이드",d.color]];
    rows.forEach(([k,v],i)=>{const y=2.35+i*.78;s.addShape(P.ShapeType.rect,{x:.84,y,w:1.88,h:.56,fill:{color:"000000"},line:{color:"000000"}});
      s.addText(k,{x:.84,y,w:1.88,h:.56,fontFace:F,fontSize:18,color:k==="총 수량"||k==="컬러가이드"?"FFFF00":"FFFFFF",align:"center",valign:"middle",margin:0});
      s.addText(String(v||""),{x:3.1,y,w:9,h:.56,fontFace:F,fontSize:18,color:"000000",valign:"middle",margin:0});});}
  /* 기획 의도: why this plan, with the numbers behind it (ranks, what top posts do) */
  if(String(d.brief||"").trim()){const s=P.addSlide();head(s,"기획 의도");
    const L=String(d.brief).split("\n").filter(l=>l.trim());
    s.addText(L.map((l,i)=>{const h=/^#\s*/.test(l);return {text:l.replace(/^#\s*/,""),options:{bold:h,color:h?OR:/^!/.test(l)?"E00000":"222222",fontSize:h?15:12.5,breakLine:i<L.length-1,paraSpaceBefore:h&&i?10:0}};}),{x:.82,y:1.75,w:7.3,h:5.5,fontFace:F,valign:"top",margin:0,paraSpaceAfter:3,fit:"shrink"});
    s.addText("이미지 순서",{x:8.6,y:1.75,w:4,h:.35,fontFace:F,fontSize:14,bold:true,color:OR,margin:0});
    const n=d.items.length,rh=Math.min(.5,5.0/Math.max(1,n));d.items.forEach((it,i)=>{const y=2.2+i*rh;s.addShape(P.ShapeType.ellipse,{x:8.6,y:y+rh*.12,w:rh*.72,h:rh*.72,fill:{color:OR},line:{color:OR}});
      s.addText(String(i+1),{x:8.6,y:y+rh*.12,w:rh*.72,h:rh*.72,fontFace:F,fontSize:11,bold:true,color:"FFFFFF",align:"center",valign:"middle",margin:0});
      s.addText(it.title||"",{x:8.6+rh*.9,y,w:4.2-rh*.9,h:rh,fontFace:F,fontSize:12,color:"222222",valign:"middle",margin:0,fit:"shrink"});
      if(i<n-1)s.addShape(P.ShapeType.line,{x:8.6+rh*.36,y:y+rh*.84,w:0,h:rh*.28,line:{color:"D9D9D9",width:1}});});}
  /* 참고사항 */
  {const s=P.addSlide();head(s,"참고사항");
    s.addText(red(d.notes1||" "),{x:.82,y:1.85,w:5.4,h:5.2,fontFace:F,fontSize:13,valign:"top",margin:0,paraSpaceAfter:6});
    s.addText(red(d.notes2||" "),{x:6.7,y:1.85,w:5.9,h:5.2,fontFace:F,fontSize:13,valign:"top",margin:0,paraSpaceAfter:6});}
  /* 장마다 */
  for(let i=0;i<d.items.length;i++){const it=d.items[i],s=P.addSlide();
    s.addText([{text:`이미지 ${i+1}`,options:{bold:true,color:OR}},{text:it.title?`  ${it.title}`:"",options:{color:"333333"}}],{x:.3,y:.3,w:12.7,h:.5,fontFace:F,fontSize:16,margin:0,valign:"bottom"});
    s.addShape(P.ShapeType.line,{x:.28,y:.88,w:12.71,h:0,line:{color:"000000",width:1}});
    const G=String(it.guide||"").trim(),W2=String(it.why||"").trim(),o=W2?.5:0,bh=(G?3.0:5.0)-o;
    /* 이 장을 넣는 이유: the reader's question this image answers (and where the reference comes from) */
    if(W2){const wl=W2.split("\n");s.addShape(P.ShapeType.rect,{x:.28,y:.98,w:12.71,h:.48,fill:{color:"FFF4EA"},line:{color:"FFF4EA"}});
      s.addText([{text:"왜 넣나요  ",options:{bold:true,color:OR}},{text:wl[0],options:{color:"333333"}},...(wl[1]?[{text:"   "+wl.slice(1).join(" "),options:{color:"8C8C8C",fontSize:10}}]:[])],{x:.45,y:.98,w:12.4,h:.48,fontFace:F,fontSize:11.5,valign:"middle",margin:0,fit:"shrink"});}
    s.addShape(P.ShapeType.rect,{x:.6,y:1.15+o,w:6.4,h:bh,fill:{color:"F7F7F5"},line:{color:"BFBFBF",width:1,dashType:"dash"}});
    s.addText(it.title||" ",{x:.85,y:1.3+o,w:5.9,h:.75,fontFace:F,fontSize:26,bold:true,color:"111111",align:"center",valign:"middle",margin:0,fit:"shrink"});
    s.addShape(P.ShapeType.line,{x:3.0,y:2.12+o,w:1.6,h:0,line:{color:"999999",width:1}});
    s.addText(String(it.body||" "),{x:.85,y:2.25+o,w:5.9,h:bh-1.75,fontFace:F,fontSize:13,color:"333333",align:"center",valign:"top",margin:0,paraSpaceAfter:3,fit:"shrink"});
    if(it.visual)s.addText([{text:"그림  ",options:{bold:true,color:"7F7F7F"}},{text:it.visual,options:{color:"555555"}}],{x:.85,y:1.15+o+bh-.62,w:5.9,h:.55,fontFace:F,fontSize:10.5,align:"center",valign:"middle",margin:0,fit:"shrink"});
    if(G){s.addText("디자인 설명",{x:.6,y:4.27,w:2,h:.3,fontFace:F,fontSize:12,bold:true,color:OR,margin:0});
      s.addText(G.split("\n").map((l,j,a)=>({text:l.replace(/^[-·•]\s*/,""),options:{bullet:{code:"25AA"},breakLine:j<a.length-1}})),{x:.6,y:4.6,w:6.4,h:1.95,fontFace:F,fontSize:11,color:"333333",valign:"top",margin:0,paraSpaceAfter:2,fit:"shrink"});}
    if(it.memo)s.addText(it.memo,{x:.6,y:6.62,w:6.4,h:.55,fontFace:F,fontSize:13,bold:true,color:"E00000",valign:"middle",margin:0,fit:"shrink"});
    const refs=(it.refs||[]).slice(0,4);
    if(!refs.length){s.addShape(P.ShapeType.rect,{x:7.6,y:1.25+o,w:5.1,h:5.0-o,fill:{color:"FFFFFF"},line:{color:"D0D0D0",width:1,dashType:"dash"}});s.addText("참고 이미지",{x:7.6,y:1.25+o,w:5.1,h:5.0-o,fontFace:F,fontSize:14,color:"A0A0A0",align:"center",valign:"middle"});}
    else{const X=7.6,Y=1.25+o,W=5.1,H=5.6-o,n=refs.length,gap=.15,rows=n<=2?n:2,cols=n<=2?1:2,cw=(W-(cols-1)*gap)/cols,ch=(H-(rows-1)*gap)/rows;
      for(let k=0;k<n;k++){try{const im=await plImg(refs[k]);const r=Math.min(cw/im.w,ch/im.h),w=im.w*r,h=im.h*r,cx=X+(k%cols)*(cw+gap),cy=Y+Math.floor(k/cols)*(ch+gap);
        s.addImage({data:im.url,x:cx+(cw-w)/2,y:cy+(ch-h)/2,w,h});}catch(_){}}}}
  try{const blob=await P.write({outputType:"blob"});const fn=`${name||"업체"}_포스팅이미지_제작요청_${String(d.date||ymd(new Date())).replace(/[^0-9]/g,"").slice(0,8)}.pptx`;
    await downloads.save({filename:fn,data:blob});useLog("plan",1);}catch(e){if(!(e&&e.code==="cancelled"))toast("PPT를 저장하지 못했어요");}}
async function plUpload(i,files){const d=plCur();if(!d||!assetsNs)return;toast("사진 올리는 중…");let ok=0;
  for(const f of files){try{const r=await assetsNs.upload(f);d.items[i].refs=(d.items[i].refs||[]).concat(r.id);ok++;}catch(_){}}
  if(ok){await plSave(true);PL.built="";render();toast(`사진 ${ok}장을 넣었어요`);}else toast("사진을 올리지 못했어요");}
document.addEventListener("input",e=>{const t=e.target;if(!t.closest||!t.closest("#view-plan"))return;const d=plCur();
  if(t.id==="pl-ask"){PL.ask=t.value;return;}if(t.id==="pl-n"){PL.n=Math.max(0,Math.min(20,+t.value||0));return;}if(t.id==="pl-qa"){PL.qa=t.value;return;}if(t.id==="pl-qc"){PL.qc=t.value;return;}if(!d)return;
  if(t.dataset.plf){if(t.dataset.plf==="clientId")return;d[t.dataset.plf]=t.value;if(t.dataset.plf==="owner"){try{localStorage.setItem("gs-plan-owner",t.value);}catch(_){}}if(t.dataset.plf==="title"){const r=document.querySelector(`[data-plopen="${CSS.escape(PL.id)}"] span`);if(r)r.textContent=t.value||"제목 없음";}if(t.dataset.plf==="extra"){const b=document.querySelector("[data-pltotal]");if(b)b.textContent=plTotal(d);}plSave();return;}
  if(t.dataset.pli!==undefined&&t.dataset.plk){const it=d.items[+t.dataset.pli];if(it){it[t.dataset.plk]=t.value;plSave();}}});
document.addEventListener("change",async e=>{const t=e.target;if(!t.closest||!t.closest("#view-plan"))return;const d=plCur();if(!d)return;
  if(t.dataset.plf==="clientId"){d.clientId=t.value;await plSave(true);PL.built="";render();return;}
  if(t.dataset.plupFile!==undefined){const fs=[...t.files];t.value="";await plUpload(+t.dataset.plupFile,fs);}});
document.addEventListener("click",async e=>{const b=e.target.closest&&e.target.closest("#view-plan [data-plnew],#view-plan [data-plopen],#view-plan [data-pldel],#view-plan [data-pladd],#view-plan [data-plrm],#view-plan [data-plup],#view-plan [data-pldown],#view-plan [data-plppt],#view-plan [data-plask],#view-plan [data-plquick],#view-plan [data-plstop],#view-plan [data-plrefrm],#view-plan [data-plpick],#view-plan [data-plpickone]");if(!b)return;
  const ds=b.dataset,d=plCur(),re=()=>{PL.built="";render();};
  if(ds.plnew){PL.open=true;if(PL.dirty)await plSave(true);const ref=db.collection("plans").doc();const nd=plNew(S.sel&&S.clients.has(S.sel)?S.sel:"");PL.id=ref.id;PL.doc=nd;await write(()=>ref.set(nd),"새 기획안을 만들었어요");re();return;}
  if(ds.plopen){if(PL.dirty)await plSave(true);PL.id=ds.plopen;PL.doc=null;PL.msg="";re();return;}
  if(ds.plppt){await plPpt();return;}
  if(ds.plquick){const cid=($("pl-qc")||{}).value;if(!cid)return;PL.qc=cid;PL.qa=($("pl-qa")||{}).value||"";PL.n=Math.max(0,Math.min(20,+(($("pl-qn")||{}).value)||0));PL.open=false;
    if(PL.dirty)await plSave(true);const ref=db.collection("plans").doc();const nd=plNew(cid);PL.id=ref.id;PL.doc=nd;PL.ask=PL.qa;await write(()=>ref.set(nd));re();await plAsk();return;}
  if(ds.plask){await plAsk();return;}
  if(ds.plstop){PL.ctl&&PL.ctl.abort();return;}
  if(!d)return;
  if(ds.pldel){if(PL.del!==PL.id){PL.del=PL.id;b.textContent="한 번 더 누르면 삭제";setTimeout(()=>{if(PL.del){PL.del=null;b.textContent="이 기획안 삭제";}},4000);return;}PL.del=null;const id=PL.id;PL.id=null;PL.doc=null;clearTimeout(PL.t);PL.dirty=false;await write(()=>db.collection("plans").doc(id).delete(),"기획안을 삭제했어요");re();return;}
  if(ds.pladd){d.items.push(plItem());await plSave(true);re();return;}
  if(ds.plrm){d.items.splice(+ds.plrm,1);await plSave(true);re();return;}
  if(ds.plup||ds.pldown){const i=+(ds.plup||ds.pldown),j=ds.plup?i-1:i+1;[d.items[i],d.items[j]]=[d.items[j],d.items[i]];await plSave(true);re();return;}
  if(ds.plrefrm){const [i,j]=ds.plrefrm.split(":").map(Number);d.items[i].refs.splice(j,1);await plSave(true);re();return;}
  if(ds.plpick){const p=document.querySelector(`[data-plpicks="${ds.plpick}"]`);if(p)p.hidden=!p.hidden;return;}
  if(ds.plpickone){const k=ds.plpickone.indexOf(":"),i=+ds.plpickone.slice(0,k),a=ds.plpickone.slice(k+1);d.items[i].refs=(d.items[i].refs||[]).concat(a);await plSave(true);re();}});

/* ---------- v67: 의료광고법 검사 ---------- */
/* [찾을 말, 2=위험 1=주의, 이유, 바꿀 말 ("" = 빼거나 직접 고치기)] — first rule wins on overlap */
const LAW=[
  ["전문\\s?병원",2,"보건복지부 지정이 아니면 '전문병원'이라고 쓸 수 없어요","진료 병원"],
  ["최고(?:의|급)?",2,"최상급 표현은 쓸 수 없어요","꼼꼼한"],
  ["최상(?:의|급)?|최첨단",2,"최상급 표현은 쓸 수 없어요","새로운"],
  ["유일(?:한|하게|무이)?",2,"'유일'은 증명하기 어려운 비교 표현이에요",""],
  ["독보적(?:인|으로)?|압도적(?:인|으로)?",2,"다른 곳보다 낫다는 뜻이라 비교 광고가 돼요",""],
  ["(?:국내|업계|지역)\\s?최초|최초",2,"'최초'는 객관적 근거 없이 쓸 수 없어요",""],
  ["넘버\\s?원|No\\.?\\s?1|[1일]\\s?위\\s?(?:병원|한의원|의원)",2,"순위·1등 표현은 쓸 수 없어요",""],
  ["완치(?:율)?",2,"'완치'는 치료 효과를 장담하는 말이에요","회복"],
  ["완벽(?:한|하게|히)",2,"효과를 장담하는 말이에요","꼼꼼한"],
  ["근본(?:적인|적으로)?\\s?치료|뿌리\\s?(?:뽑|까지)",2,"효과를 장담하는 말이에요","원인을 살피는 치료"],
  ["100\\s?%|백\\s?퍼센트",2,"숫자로 효과를 장담하면 안 돼요",""],
  ["(?:효과|결과)(?:를|가)?\\s?(?:보장|확실)|확실(?:한|히)\\s?(?:효과|치료|낫)",2,"효과를 보장하는 말이에요",""],
  ["부작용(?:이|은|도)?\\s?(?:없|전혀|걱정\\s?없)",2,"부작용이 없다고 하면 안 돼요",""],
  ["재발(?:이|은|도)?\\s?(?:없|안\\s?)",2,"재발이 없다고 장담하면 안 돼요",""],
  ["후기|체험(?:담|기)|경험담|생생한\\s?이야기|리뷰",2,"환자 치료경험담은 광고에 쓸 수 없어요","진료 안내"],
  ["(?:치료|호전|완쾌)\\s?사례",2,"특정 환자 사례로 효과를 보여 주면 안 돼요","진료 과정 안내"],
  ["전후\\s?(?:사진|비교)|비포\\s?(?:&|앤)?\\s?애프터|before\\s?(?:&|and)?\\s?after",2,"치료 전후 비교는 쓸 수 없어요",""],
  ["(?:다른|타)\\s?(?:병원|한의원|의원|곳|병의원)",2,"다른 의료기관과 비교하면 안 돼요",""],
  ["보다\\s?(?:더\\s?)?(?:효과|저렴|싸|빠르|낫)",2,"비교 표현이에요",""],
  ["특효|기적|획기적|신의\\s?손|명의|비법",2,"과장 표현이에요",""],
  ["보험\\s?(?:100|전액)|전액\\s?(?:보장|지원)",2,"보험 혜택을 부풀리는 말이에요",""],
  ["본인\\s?부담(?:금)?\\s?(?:없|0\\s?원|무료|면제)",1,"본인부담금 면제를 내세우면 환자 유인이 될 수 있어요","자동차보험 진료 가능"],
  ["할인|특가|최저가|이벤트|공짜|무료",1,"할인·무료는 환자를 끄는 행위로 볼 수 있어요",""],
  ["통증(?:이|은|도)?\\s?(?:없|전혀)|무통",1,"통증이 없다고 단정하기 어려워요",""],
  ["즉시|즉각|단\\s?(?:한|1)\\s?(?:번|회)|한\\s?번(?:만)?에|바로\\s?(?:낫|좋아|효과)",1,"효과가 바로 난다고 단정하는 말이에요",""],
  ["전문(?!의)",1,"전문의·지정 근거가 없으면 '전문'은 조심해서 써요","중점"],
  ["강력\\s?추천|적극\\s?추천",1,"추천 표현은 조심해서 써요",""],
  ["검증된|입증된|증명된|임상(?:으로|적으로)\\s?(?:확인|입증)",1,"근거 없이 검증됐다고 하면 안 돼요",""],
  ["누구나|모든\\s?(?:환자|증상|질환)",1,"누구에게나 효과가 있다고 단정하는 말이에요",""],
  ["가장",1,"최상급 표현이에요",""]
];
const LAW_RE=LAW.map(([s,lv,why,to])=>[new RegExp(s,"gi"),lv,why,to]);
function lawScan(t){t=String(t||"");const out=[],used=[];
  for(const [re,lv,why,to] of LAW_RE){re.lastIndex=0;let m;while((m=re.exec(t))){if(!m[0]){re.lastIndex++;continue;}const s=m.index,e=s+m[0].length;if(used.some(([a,b])=>s<b&&e>a))continue;used.push([s,e]);out.push({s,e,w:m[0],lv,why,to});}}
  return out.sort((a,b)=>a.s-b.s);}
function lawHtml(t,h){let o="",i=0;for(const x of h){o+=esc(t.slice(i,x.s))+`<mark class="lw${x.lv}" title="${esc(x.why+(x.to?" → "+x.to:""))}">${esc(x.w)}</mark>`;i=x.e;}return (o+esc(t.slice(i))).replace(/\n/g,"<br>");}
function lawFix(t,h){let o="",i=0;for(const x of h){o+=t.slice(i,x.s)+(x.to||x.w);i=x.e;}return o+t.slice(i);}
function lawBox(t,empty){t=String(t||"");if(!t.trim())return `<p class="hint">${empty||"왼쪽에 원고를 붙여 넣으면 바로 검사해요."}</p>`;
  const h=lawScan(t),a=h.filter(x=>x.lv===2).length,b=h.length-a,g=new Map();
  for(const x of h){const k=x.w.replace(/\s/g,"")+"|"+x.why,v=g.get(k)||{...x,n:0};v.n++;g.set(k,v);}
  return `<div class="lw-sum">${h.length?`<span class="pill t-bad">위험 ${a}</span><span class="pill t-warn">주의 ${b}</span>`:`<span class="pill t-good">걸린 표현이 없어요</span>`}<span class="hint">${t.replace(/\s/g,"").length.toLocaleString("ko-KR")}자 (공백 빼고)</span></div>
    ${g.size?`<div class="lw-list">${[...g.values()].sort((x,y)=>y.lv-x.lv||y.n-x.n).map(x=>`<div class="lw-row"><mark class="lw${x.lv}">${esc(x.w)}</mark>${x.n>1?`<span class="hint">${x.n}번</span>`:""}<span>${esc(x.why)}</span><span class="lw-to">${x.to?"→ "+esc(x.to):"→ 빼거나 직접 고치기"}</span></div>`).join("")}</div>`:""}
    <div class="lw-prev">${lawHtml(t,h)}</div>`;}
async function copyText(t,msg){try{await navigator.clipboard.writeText(t);toast(msg||"복사했어요");}catch(_){const a=document.createElement("textarea");a.value=t;document.body.appendChild(a);a.select();try{document.execCommand("copy");toast(msg||"복사했어요");}catch(e){toast("복사하지 못했어요");}a.remove();}}
const LW={built:"",txt:"",kw:"",prev:null};try{LW.txt=localStorage.getItem("gs-lw")||"";LW.kw=localStorage.getItem("gs-lw-kw")||"";}catch(_){}
function lwOut(){const t=LW.txt,ln=t.split("\n"),title=(ln.find(x=>x.trim())||"");return (t.trim()?seoBox(title,t,LW.kw):"")+lawBox(t);}
function renderLaw(){const el=$("view-law");if(LW.built)return;LW.built="1";
  el.innerHTML=`<div class="stack">
    <div class="hero"><div><div class="eyebrow">Draft check</div><h1>원고 검사</h1><p>원고를 붙여 넣으면 의료광고법에 걸리는 말에 밑줄을 긋고, 키워드·글자 수·소제목·사진 자리로 노출 점수도 매겨요. Claude 없이 이 화면에서 바로 검사해요.</p></div></div>
    <div class="lw-grid">
      <div class="panel"><div class="panel-h"><h2>원고</h2><div class="row" style="gap:6px"><button class="btn small" data-lwapply="1">바꿀 말로 한 번에 고치기</button>${LW.prev!=null?`<button class="btn small" data-lwundo="1">되돌리기</button>`:""}<button class="btn small" data-lwclear="1">비우기</button></div></div><div class="panel-b"><label class="th-l" style="margin-bottom:8px">키워드 (넣으면 노출 점검도 해요)<input type="text" id="lw-kw" value="${esc(LW.kw)}" placeholder="예: 시흥교통사고한의원"></label><textarea id="lw-in" class="pl-ta" rows="20" placeholder="블로그 원고를 여기에 붙여 넣으세요">${esc(LW.txt)}</textarea></div></div>
      <div class="panel"><div class="panel-h"><h2>검사 결과</h2><button class="btn small primary" data-lwfix="lw">바꿀 말로 고친 글 복사</button></div><div class="panel-b" id="lw-out">${lwOut()}</div></div>
    </div>
    <p class="hint">빨간 밑줄은 쓰면 안 되는 말, 노란 밑줄은 문맥을 보고 판단할 말이에요. 단어로 찾는 참고용 검사라서, 괜찮은 말이 걸리거나 걸리지 않은 표현이 심의에서 문제가 될 수도 있어요.</p>
  </div>`;}
document.addEventListener("input",e=>{const t=e.target;
  if(t.id==="lw-in"){LW.txt=t.value;try{localStorage.setItem("gs-lw",t.value);}catch(_){}clearTimeout(LW.t);LW.t=setTimeout(()=>{const o=$("lw-out");if(o)o.innerHTML=lwOut();},150);}
  if(t.id==="lw-kw"){LW.kw=t.value.trim();try{localStorage.setItem("gs-lw-kw",LW.kw);}catch(_){}const o=$("lw-out");if(o)o.innerHTML=lwOut();}
  if(t.id==="dr-body"||t.id==="dr-title"){clearTimeout(DR.t);DR.t=setTimeout(()=>{const o=$("dr-law"),a=$("dr-title"),b=$("dr-body");if(o&&b){const cur=S.drafts&&S.drafts.get(DR.id);o.innerHTML=seoBox(a?a.value:"",b.value,cur&&cur.keyword)+lawBox((a?a.value+"\n\n":"")+b.value);}},150);}});
document.addEventListener("click",e=>{const b=e.target.closest&&e.target.closest("[data-lwfix],[data-lwclear],[data-copy]");if(!b)return;
  if(b.dataset.lwclear){LW.txt="";const i=$("lw-in");if(i)i.value="";try{localStorage.removeItem("gs-lw");}catch(_){}$("lw-out").innerHTML=lwOut();return;}
  if(b.dataset.lwfix){const t=b.dataset.lwfix==="lw"?LW.txt:(($("dr-title")||{}).value||"")+"\n\n"+(($("dr-body")||{}).value||"");if(!t.trim())return;const h=lawScan(t);useLog("law",1);copyText(lawFix(t,h),h.some(x=>x.to)?"바꿀 말로 고친 글을 복사했어요. 바꿀 말이 없는 곳은 직접 고쳐 주세요":"바꿀 말이 있는 곳이 없어 그대로 복사했어요");return;}
  const c=b.dataset.copy,v=c==="title"?($("dr-title")||{}).value:c==="body"?($("dr-body")||{}).value:c==="tags"?String(($("dr-tags")||{}).value||"").split(/[,\s#]+/).filter(Boolean).map(x=>"#"+x).join(" "):"";if(v)copyText(v);});

/* ---------- v67: 발행 일정표 ---------- */
function wkStart(d){const x=new Date(d+"T00:00:00");x.setDate(x.getDate()-(x.getDay()+6)%7);return ymd(x);}
function dayN(a,b){return Math.round((new Date(b+"T00:00:00")-new Date(a+"T00:00:00"))/864e5);}
function schedRows(){const t=today(),w0=wkStart(t),out=[];
  for(const [cid,c] of sortedClients()){const xe=contractsOf(cid).find(([,y])=>["run","soon","wait"].includes(cStatus(y).key));if(!xe)continue;const [xid,x]=xe;if(!x||!x.total||!x.start||!x.end||!["run","soon","wait"].includes(cStatus(x).key))continue;
    const ps=[...S.posts.values()].filter(p=>postOk(p)&&p.clientId===cid&&p.date&&p.date>=x.start&&p.date<=x.end),done=Math.max(x.done||0,ps.length);
    const span=dayN(x.start,x.end)+1,gone=Math.min(span,Math.max(0,dayN(x.start,t)+1)),exp=Math.round(x.total*gone/span),behind=exp-done,left=Math.max(0,x.total-done);
    const tone=!x.done&&behind>0?"unk":behind>=Math.max(2,Math.ceil(x.total*.1))?"bad":behind>0?"warn":"good";
    const ks=kwsOf(cid).filter(([,k])=>k.stage!=="보류").map(([id,k])=>{const b=latest(k,"blog"),tt=latest(k,"total"),best=Math.min(b&&b.r||99,tt&&tt.r||99),last=ps.filter(p=>p.kwId===id||p.keyword===k.keyword).map(p=>p.date).sort().pop()||"";return {kw:k.keyword,best,last};})
      .sort((a,b)=>a.last.localeCompare(b.last)||b.best-a.best);
    const first=wkStart(x.start>t?x.start:t);let wl=Math.max(1,Math.floor(dayN(first,x.end)/7)+1),rem=left,ki=0;const weeks=[];
    for(let w=0;w<6;w++){const ws=shiftDay(w0,7*w);if(ws>x.end||shiftDay(ws,6)<x.start||ws<first){weeks.push(null);continue;}
      const n=wl>0?Math.ceil(rem/wl):0;rem-=n;wl--;const kw=[];for(let j=0;j<n&&ks.length;j++)kw.push(ks[(ki++)%ks.length].kw);weeks.push({ws,n,kw});}
    out.push({cid,xid,c,x,done,exp,behind,left,tone,weeks,fromPosts:ps.length>(x.done||0)});}
  const o={bad:0,warn:1,unk:2,good:3};return out.sort((a,b)=>o[a.tone]-o[b.tone]||b.behind/b.x.total-a.behind/a.x.total);}
const SC={open:null};
function scPill(r){return r.tone==="good"?`<span class="pill t-good">맞게 가는 중</span>`:r.tone==="unk"?`<span class="pill t-neutral">발행 수 입력 전</span>`:`<span class="pill t-${r.tone}">${r.behind}건 밀림</span>`;}
function scBar(r){const t=r.x.total||1,d=Math.min(100,r.done/t*100),e=Math.min(100,r.exp/t*100);return `<div class="sc-bar" title="발행 ${r.done} / ${r.x.total}건 · 오늘까지 ${r.exp}건이면 맞아요"><i style="width:${d}%"></i><em style="left:${e}%"></em></div><div class="sc-bt num"><b>${r.done}</b> / ${r.x.total}건 <span class="hint">· 오늘 기준 ${r.exp}</span></div>`;}
document.addEventListener("click",e=>{if(e.target.closest("button,input,a"))return;const tr=e.target.closest&&e.target.closest("[data-scopen]");if(!tr)return;SC.open=SC.open===tr.dataset.scopen?null:tr.dataset.scopen;render();});
function renderSched(){const el=$("view-sched");if(!S.loadedC){el.innerHTML="";return;}
  const rows=schedRows(),t=today(),w0=wkStart(t),late=rows.filter(r=>r.tone==="bad").length,unk=rows.filter(r=>r.tone==="unk").length,wk=rows.reduce((a,r)=>a+(r.weeks[0]?r.weeks[0].n:0),0),left=rows.reduce((a,r)=>a+r.left,0);
  const md=s=>{const [,m,d]=s.split("-");return +m+"/"+ +d;};
  el.innerHTML=`<div class="stack">
    <div class="hero"><div><div class="eyebrow">Schedule</div><h1>발행 일정표</h1><p>계약 건수와 기간으로 업체마다 주에 몇 건, 어떤 키워드를 쓰면 되는지 나눠 드려요. 일정보다 밀린 업체는 빨간색이에요.</p></div></div>
    <div class="kpis">
      ${kpi(ICON.biz,"t-accent","진행 중 계약",`${rows.length}<small>곳</small>`,`<span>시작 전 계약 포함</span>`)}
      ${kpi(ICON.chk,"t-warn","밀린 업체",`${late}<small>곳</small>`,`<span>${unk?`발행 수를 안 넣은 ${unk}곳은 빼고 셌어요`:"오늘까지 해야 할 건수보다 적게 발행"}</span>`)}
      ${kpi(ICON.kw,"t-info","이번 주 발행",`${wk}<small>건</small>`,`<span>${md(w0)} ~ ${md(shiftDay(w0,6))}</span>`)}
      ${kpi(ICON.top,"t-good","남은 발행",`${left}<small>건</small>`,`<span>진행 중 계약 합계</span>`)}
    </div>
    ${unk?`<div class="th-warn"><b>계약 관리에 발행 수를 아직 안 넣은 계약이 ${unk}곳이에요.</b> 표의 '진행' 칸에 지금까지 발행한 건수를 넣으면 밀렸는지 바로 계산하고 남은 주 일정도 다시 나눠요.</div>`:""}
    ${rows.length?`<div class="panel"><div class="panel-h"><h2>이번 주 할 일 <span class="cnt">${md(w0)} ~ ${md(shiftDay(w0,6))}</span></h2><span class="sub">이번 주에 써야 할 건수가 많은 업체부터 보여요. 키워드를 누르면 바로 원고를 써요.</span></div>
      <div class="panel-b"><div class="scw-grid">${[...rows].filter(r=>r.weeks[0]&&r.weeks[0].n).sort((a,b)=>b.weeks[0].n-a.weeks[0].n).map(r=>{const w=r.weeks[0],ks=[...new Set(w.kw)];return `<div class="scw sc-${r.tone}">
        <div class="scw-top"><button class="nm" data-open="${esc(r.cid)}">${esc(r.c.name)}</button>${scPill(r)}</div>
        <div class="scw-n num">${w.n}<small>건</small></div>
        ${scBar(r)}
        <div class="scw-k">${ks.slice(0,3).map(k=>`<button class="chip-k" data-drkw="${esc(r.cid)}|${esc(k)}" title="이 키워드로 원고 쓰기">${esc(k)}</button>`).join("")}${ks.length>3?`<span class="hint">외 ${ks.length-3}개</span>`:""}</div></div>`;}).join("")||`<p class="hint">이번 주에 쓸 글이 없어요.</p>`}</div></div></div>`:""}
    <div class="panel"><div class="panel-h"><h2>6주 한눈에 <span class="cnt">${rows.length}</span></h2><div class="row" style="gap:8px;align-items:center;flex-wrap:wrap"><span class="sub">색이 진할수록 그 주에 쓸 글이 많아요. 업체 줄을 누르면 주별 키워드가 펼쳐져요.</span>${downloads?`<button class="btn small" data-sccsv="1">엑셀(CSV)로 받기</button>`:""}</div></div>
      <div class="tablewrap"><table class="sched2"><thead><tr><th>업체</th><th>진행</th>${[0,1,2,3,4,5].map(w=>{const ws=shiftDay(w0,7*w);return `<th class="${w?"":"now"}">${w?"":"이번 주<br>"}<span class="num">${md(ws)}~${md(shiftDay(ws,6))}</span></th>`;}).join("")}</tr></thead><tbody>
      ${rows.length?(()=>{const mx=Math.max(1,...rows.flatMap(r=>r.weeks.map(w=>w?w.n:0)));return rows.map(r=>{const op=SC.open===r.cid;return `<tr class="sc-${r.tone} sc-row${op?" open":""}" data-scopen="${esc(r.cid)}"><td><span class="sc-car">${op?"▾":"▸"}</span> <b>${esc(r.c.name)}</b><div class="hint num">${esc(md(r.x.start))} ~ ${esc(md(r.x.end))}</div></td>
        <td class="sc-prog">${scBar(r)}${scPill(r)}</td>
        ${r.weeks.map((w,i)=>{if(!w)return `<td class="${i?"":"now"}"><span class="sc-cell off">–</span></td>`;const a=w.n?Math.round(15+75*w.n/mx):0;return `<td class="${i?"":"now"}"><span class="sc-cell num" style="--a:${a}%;${a>50?"color:#fff":""}">${w.n}</span></td>`;}).join("")}</tr>
        ${op?`<tr class="sc-detail"><td colspan="8"><div class="sc-dwrap"><div class="sc-dleft"><div class="hint">지금까지 발행</div><div class="sc-done">${canWrite?`<input type="number" min="0" max="${r.x.total}" value="${r.done}" data-scdone="${esc(r.xid)}" aria-label="${esc(r.c.name)} 발행한 건수" class="num">`:`<b class="num">${r.done}</b>`}<span class="num">/ ${r.x.total}건</span></div><div class="hint">${cStatus(r.x).key==="wait"?"시작 전":`오늘까지 ${r.exp}건이면 맞아요`}</div><button class="btn small" data-open="${esc(r.cid)}">업체 보기</button></div>
          <div class="sc-dweeks">${r.weeks.map((w,i)=>w&&w.n?`<div class="sc-dw"><div class="sc-dwh"><span class="num">${md(w.ws)}~</span> <b class="num">${w.n}건</b></div>${(()=>{const m=new Map();w.kw.forEach(k=>m.set(k,(m.get(k)||0)+1));return [...m].map(([k,n])=>`<button class="chip-k" data-drkw="${esc(r.cid)}|${esc(k)}" title="이 키워드로 원고 쓰기">${esc(k)}${n>1?` <b>×${n}</b>`:""}</button>`).join("");})()}</div>`:"").join("")}</div></div></td></tr>`:""}`;}).join("");})()
        :`<tr><td colspan="8"><p class="hint">진행 중인 계약이 없어요. 계약 관리에서 계약 건수와 기간을 넣으면 일정이 나와요.</p></td></tr>`}
      </tbody></table></div></div>
    <p class="hint">발행 건수는 계약 관리의 발행 수와 발행 기록에 올린 글 수 중 큰 쪽으로 세요. 발행 기록에 글을 올리면 일정이 저절로 다시 나뉘어요.</p>
  </div>`;}

/* not signed in: read-only snapshot published next to the page (data.json + capture packs + blob/) */
function snapDb(){const P=fetch("data.json",{cache:"no-store"}).then(r=>{if(!r.ok)throw 0;return r.json();});
  const docs=m=>Object.keys(m||{}).map(id=>({id,data:()=>m[id]})),rej=()=>Promise.reject({code:"not_granted",message:"보기 전용"});
  const dobj=(c,id)=>({id,onSnapshot(f){P.then(S0=>{const v=(S0[c]||{})[id];f({exists:!!v,id,data:()=>v||{}});}).catch(()=>{});return()=>{};},get:()=>P.then(S0=>{const v=(S0[c]||{})[id];return {exists:!!v,id,data:()=>v||{}};}),set:rej,update:rej,delete:rej});
  const coll=n=>{const q={onSnapshot(f){P.then(S0=>f({docs:docs(S0[n])})).catch(()=>{});return()=>{};},get:()=>P.then(S0=>({docs:docs(S0[n])})),doc:id=>dobj(n,id||"x"+Math.random().toString(36).slice(2)),where:()=>q,orderBy:()=>q,limit:()=>q,add:rej};return q;};
  const PK={},pack=n=>PK[n]||(PK[n]=fetch("pack"+n+".jpg").then(r=>{if(!r.ok)throw {code:"not_found"};return r.arrayBuffer();}));
  const fl={read:p=>{const nm=p.split("/").pop().replace(/\.[a-z]+$/i,".jpg");return P.then(S0=>{const e=(S0._shots||{})[nm];if(!e)throw {code:"not_found"};return pack(e[0]).then(b=>({bytes:new Uint8Array(b.slice(e[1],e[1]+e[2]))}));});}};
  return {P,db:{collection:coll,doc:p=>{const a=p.split("/");return dobj(a[0],a[1]);}},files:fl};}
/* ---------- v67: 원고 초안 쓰기 ---------- */
document.addEventListener("click",e=>{const b=e.target.closest&&e.target.closest("[data-copylink]");if(b)copyText(b.dataset.copylink,"링크를 복사했어요");});
const DR={built:"",cid:"",kid:"",kw:"",plan:"",len:2000,id:null,busy:false,msg:""};
function drList(cid){return [...(S.drafts||new Map()).entries()].filter(([,x])=>x.clientId===cid).sort((a,b)=>(b[1].at||0)-(a[1].at||0));}
function drPrompt(c,kw,plan,len){const I=c.info||{};
  const info=[I.category&&"업종: "+I.category,I.addr&&"주소: "+I.addr,I.tel&&"전화: "+I.tel,I.hours&&"진료시간: "+I.hours,I.intro&&"소개: "+String(I.intro).slice(0,500),(I.services||[]).length&&"진료 항목·편의: "+I.services.join(", "),(I.topics||[]).length&&"블로그에서 주로 다루는 주제: "+I.topics.join(", "),(I.posts||[]).length&&"최근 블로그 글 제목: "+I.posts.slice(0,8).map(x=>x.title).join(" / ")].filter(Boolean).join("\n");
  const items=plan&&Array.isArray(plan.items)?plan.items:[];
  return `당신은 병원·한의원 네이버 블로그 원고를 쓰는 마케팅 작가입니다. 아래 정보로 블로그 원고 한 편을 한국어로 써 주세요.

업체: ${c.name||""}
${info?"네이버에서 모은 업체 정보:\n"+info+"\n":""}${c.memo?"업체 메모: "+String(c.memo).slice(0,300)+"\n":""}키워드: ${kw}
분량: 본문 공백 빼고 약 ${len}자
${items.length?`이 업체 이미지 기획안 (원고도 이 순서로 쓰고, 이미지가 들어갈 자리마다 "[이미지 n: 제목]" 한 줄을 넣으세요):\n${items.map((it,i)=>`${i+1}. ${it.title||""} - ${String(it.body||"").split("\n").filter(Boolean).slice(0,2).join(" / ")}`).join("\n")}\n`:""}
규칙:
- title: 키워드를 앞쪽에 넣은 블로그 제목, 30자 안팎.
- body: 소제목 줄 앞에 "## "를 붙이고, 문단은 빈 줄로 나눕니다. 키워드 "${kw}"는 본문에 4~6번 자연스럽게 넣습니다.
- 부드러운 존댓말, 한 문장 60자 이내, 읽는 사람이 궁금한 정보 위주.
- 의료광고법을 지킵니다: 최고·최상·유일·최초·1위·완치·완벽·100%·효과 보장·부작용 없음·통증 없음·후기·체험담·치료 사례·전후 비교·다른 병원과 비교·할인·무료·'전문병원' 표현을 쓰지 않습니다. 효과는 "도움이 될 수 있어요", "개인에 따라 차이가 있어요"처럼 씁니다.
- 위 업체 정보에 없는 사실(의료진 경력, 장비, 숫자, 가격, 진료시간)은 지어내지 않습니다.
- 끝에 내원 안내를 짧게 넣습니다(이름, 주소, 전화는 위 정보에 있을 때만).
- tags: 네이버 태그 8~12개, # 없이.

JSON 하나만 답하세요: {"title":"...","body":"...","tags":["..."]}`;}
async function drHand(id,c,kw,code){if(!commentsNs)return false;
  try{if(await commentsNs.canSendToClaude()!=="available")return false;const el=document.querySelector("#view-draft [data-drask]")||document.querySelector("#view-draft h1")||document.body;const anchor=await commentsNs.anchorFor(el);
    await commentsNs.sendToClaude({anchor,text:`[원고 요청] ${c.name||""} (${DR.cid}) 키워드 "${kw}" 원고 drafts/${id} 를 채워 주세요. 기획안: ${DR.plan||"없음"} / 분량: ${DR.len}자 (화면 오류: ${code})`});return true;}catch(_){return false;}}
async function drAsk(){if(DR.busy)return;const cid=DR.cid,c=S.clients.get(cid);if(!c)return;const k=DR.kid&&K().get(DR.kid),kw=(k&&k.keyword)||DR.kw.trim();if(!kw){toast("키워드를 고르거나 적어 주세요");return;}
  const plan=DR.plan&&S.plans&&S.plans.get(DR.plan),id="d"+Date.now().toString(36);
  if(!await write(()=>db.collection("drafts").doc(id).set({clientId:cid,keyword:kw,kwId:k?DR.kid:"",planId:DR.plan||"",len:DR.len,state:"writing",at:Date.now(),title:"",body:"",tags:[]})))return;
  DR.id=id;DR.busy=true;DR.msg="쓰는 중… (1분쯤 걸려요)";DR.built="";render();DR.ctl=new AbortController();
  const pj=t=>{t=String(t||"").replace(/^[\s\S]*?```(?:json)?/,"").replace(/```[\s\S]*$/,"");const a=t.indexOf("{"),b=t.lastIndexOf("}");return JSON.parse(t.slice(a,b+1));};
  try{if(!sampleFn)throw {code:"no_sample"};let r;
    try{r=await sampleFn.json(drPrompt(c,kw,plan,DR.len),{signal:DR.ctl.signal,modelTier:"complex",onText:({text})=>{const m=$("dr-msg");if(m)m.textContent=`쓰는 중… ${text.length}자`;}});}catch(e){if(e&&e.code==="invalid_json"&&e.text)r=pj(e.text);else throw e;}
    const body=String(r&&r.body||"").replace(/\\n/g,"\n").trim();if(!body)throw {code:"empty"};
    await write(()=>db.collection("drafts").doc(id).update({state:"done",title:String(r.title||""),body,tags:(Array.isArray(r.tags)?r.tags:[]).map(x=>String(x).replace(/^#/,"")).slice(0,15),at:Date.now()}));DR.msg="";}
  catch(e){const code=(e&&e.code)||"error";
    if(code==="cancelled"){await write(()=>db.collection("drafts").doc(id).delete());DR.id=null;DR.msg="멈췄어요";}
    else{const ok=await drHand(id,c,kw,code);await write(()=>db.collection("drafts").doc(id).update({state:ok?"requested":"failed",err:code}));
      DR.msg=ok?"Claude에게 맡겼어요. 몇 분 뒤 이 원고가 저절로 채워져요. 화면은 그대로 두셔도 돼요.":code==="not_granted"?"Claude 사용을 허락해야 쓸 수 있어요":code==="rate_limited"?"요청이 많아요. 잠시 뒤 다시 눌러 주세요":`쓰지 못했어요 (${code}). 다시 눌러 주세요`;}}
  finally{DR.busy=false;DR.ctl=null;DR.built="";render();}}
function renderDraft(){const el=$("view-draft");if(!S.loadedC){el.innerHTML="";DR.built="";return;}
  if(!DR.cid||!S.clients.has(DR.cid))DR.cid=S.sel&&S.clients.has(S.sel)?S.sel:(sortedClients()[0]||[])[0]||"";
  const ks=kwsOf(DR.cid),pls=[...(S.plans||new Map()).entries()].filter(([,p])=>p.clientId===DR.cid).sort((a,b)=>String(b[1].date||"").localeCompare(String(a[1].date||"")));
  if(DR.plan===""&&!DR.planSet&&pls.length)DR.plan=pls[0][0];
  const list=drList(DR.cid);if(DR.id&&!(S.drafts&&S.drafts.has(DR.id))&&!DR.busy)DR.id=null;if(!DR.id&&list.length)DR.id=list[0][0];
  const cur=DR.id&&S.drafts&&S.drafts.get(DR.id);
  const key=JSON.stringify([DR.cid,DR.kid,DR.plan,DR.len,DR.id,DR.busy,DR.msg,canWrite,ks.length,pls.length,list.map(([id,x])=>[id,x.state,x.title,x.keyword,x.at]),cur&&[cur.state,cur.at,cur.title&&1,!!cur.prev]]);
  if(key===DR.built)return;DR.built=key;
  const st=x=>x.state==="done"?"":x.state==="requested"?"Claude가 쓰는 중":x.state==="writing"?"쓰는 중":"못 썼어요";
  el.innerHTML=`<div class="stack">
    <div class="hero"><div><div class="eyebrow">Draft</div><h1>원고 초안 쓰기</h1><p>업체와 키워드를 고르면 그 업체 기획안 순서대로 Claude가 블로그 원고를 써요. 다 쓰면 노출 점수와 의료광고법 검사가 바로 붙고, 제목 후보와 고쳐 쓰기도 할 수 있어요.</p></div></div>
    ${canWrite?`<div class="panel"><div class="panel-b"><div class="pl-quick">
      <label class="th-l">업체<select id="dr-c">${sortedClients().map(([id,x])=>`<option value="${esc(id)}" ${id===DR.cid?"selected":""}>${esc(x.name)}</option>`).join("")}</select></label>
      <label class="th-l">키워드<select id="dr-k"><option value="">직접 적기</option>${ks.map(([id,k])=>`<option value="${esc(id)}" ${id===DR.kid?"selected":""}>${esc(k.keyword)}</option>`).join("")}</select></label>
      ${DR.kid?"":`<label class="th-l">적을 키워드<input type="text" id="dr-kw" value="${esc(DR.kw)}" placeholder="예: 시흥교통사고한의원"></label>`}
      <label class="th-l">기획안 순서<select id="dr-p"><option value="">기획안 없이</option>${pls.map(([id,p])=>`<option value="${esc(id)}" ${id===DR.plan?"selected":""}>${esc(p.title||"기획안")} (${(p.items||[]).length}장)</option>`).join("")}</select></label>
      <label class="th-l">분량<select id="dr-len">${[1500,2000,2500,3000].map(n=>`<option value="${n}" ${n===DR.len?"selected":""}>${n.toLocaleString("ko-KR")}자</option>`).join("")}</select></label>
      <button class="btn primary" data-drask="1" ${DR.busy?"disabled":""}>${DR.busy?"쓰는 중…":"원고 쓰기"}</button>${DR.busy?`<button class="btn" data-drstop="1">멈추기</button>`:""}
    </div>${DR.msg?`<p class="hint" id="dr-msg" style="margin-top:8px">${esc(DR.msg)}</p>`:`<p class="hint" id="dr-msg" style="margin-top:8px"></p>`}</div></div>`:""}
    <div class="pl-grid">
      <div class="panel"><div class="panel-h"><h2>쓴 원고 <span class="cnt">${list.length}</span></h2></div><div class="panel-b">
        ${list.length?`<div class="pl-list">${list.map(([id,x])=>`<button class="pl-row" data-dropen="${esc(id)}" aria-pressed="${id===DR.id}"><b>${esc(x.keyword)}</b><span>${esc(x.title||st(x))}</span><small>${new Date(x.at||0).toLocaleDateString("ko-KR")}${x.state!=="done"?" · "+st(x):(()=>{const v=seoScore(x.title,x.body,x.keyword).score;return ` · <span class="dr-score ${v>=80?"t-good":v>=60?"t-warn":"t-bad"}">${v}점</span>`;})()}</small></button>`).join("")}</div>`:`<p class="hint">아직 쓴 원고가 없어요.</p>`}
      </div></div>
      <div class="stack">${!cur?`<div class="panel"><div class="panel-b"><p class="hint">위에서 키워드를 고르고 원고 쓰기를 누르세요.</p></div></div>`:cur.state!=="done"?`<div class="panel"><div class="panel-b"><p><b>${esc(cur.keyword)}</b> · ${esc(st(cur))}</p><p class="hint">${cur.state==="requested"?"Claude에게 맡겼어요. 다 쓰면 여기에 저절로 나와요.":cur.state==="writing"?"쓰는 중이에요.":"다시 원고 쓰기를 눌러 주세요."}</p>${canWrite?`<button class="btn small danger" data-drdel="${esc(DR.id)}">지우기</button>`:""}</div></div>`:`
        <div class="panel"><div class="panel-h"><h2>${esc(cur.keyword)}</h2><div class="row" style="gap:6px;flex-wrap:wrap"><button class="btn small" data-copy="title">제목 복사</button><button class="btn small" data-copy="body">본문 복사</button><button class="btn small" data-copy="tags">태그 복사</button><button class="btn small primary" data-lwfix="dr">고친 글 복사</button>${canWrite?`<button class="btn small danger" data-drdel="${esc(DR.id)}">지우기</button>`:""}</div></div>
          <div class="panel-b"><div class="lw-grid">
            <div class="stack" style="gap:8px"><label class="th-l">제목<input type="text" id="dr-title" value="${esc(cur.title)}"></label>
              <div><span class="hint">제목 후보 (누르면 바뀌어요, 의료광고법 통과한 것만)</span><div class="tideas">${titleIdeas(cur.clientId,cur.keyword).map(t=>`<button data-drt="${esc(t)}">${esc(t)}</button>`).join("")}</div></div>
              <label class="th-l">본문 (고치면 저장돼요)<textarea id="dr-body" class="pl-ta" rows="24">${esc(cur.body)}</textarea></label>
              <label class="th-l">태그<input type="text" id="dr-tags" value="${esc((cur.tags||[]).join(", "))}"></label>
              ${canWrite?`<div class="rw"><span class="hint">Claude에게 고쳐 달라기</span>${RW.map(([k,l])=>`<button class="btn small" data-drrw="${k}" ${DR.busy?"disabled":""}>${l}</button>`).join("")}${cur.prev?`<button class="btn small" data-drundo="1">이전 원고로 되돌리기</button>`:""}</div>`:""}</div>
            <div><div class="th-l" style="margin-bottom:6px">원고 검사 (노출 점검 + 의료광고법)</div><div id="dr-law">${seoBox(cur.title,cur.body,cur.keyword)+lawBox(cur.title+"\n\n"+cur.body)}</div></div>
          </div></div></div>`}
      </div>
    </div></div>`;}
document.addEventListener("change",async e=>{const t=e.target;
  if(t.id==="dr-c"){DR.cid=t.value;DR.kid="";DR.plan="";DR.planSet=false;DR.id=null;DR.msg="";render();}
  else if(t.id==="dr-k"){DR.kid=t.value;render();}
  else if(t.id==="dr-kw"){DR.kw=t.value;}
  else if(t.id==="dr-p"){DR.plan=t.value;DR.planSet=true;render();}
  else if(t.id==="dr-len"){DR.len=+t.value||2000;render();}
  else if((t.id==="dr-title"||t.id==="dr-body"||t.id==="dr-tags")&&DR.id){const f=t.id.slice(3),v=f==="tags"?t.value.split(/[,#]+/).map(x=>x.trim()).filter(Boolean):t.value;await write(()=>db.collection("drafts").doc(DR.id).update({[f]:v}));}
  else if(t.id==="nk-c"){NK.cid=t.value;NK.more=false;NK.pick.clear();render();}
  else if(t.id==="vd-c"){VD.cid=t.value;VD.kw="";render();}
  else if(t.id==="bl-c"){BL.cid=t.value;BL.kw="";render();}
  else if(t.dataset&&t.dataset.nkpick){const w=t.dataset.nkpick;if(t.checked)NK.pick.add(w);else NK.pick.delete(w);render();}
  else if(t.dataset&&t.dataset.scdone){const id=t.dataset.scdone,x=S.contracts.get(id);if(!x)return;const v=Math.max(0,Math.min(x.total||9999,Math.round(+t.value||0)));await write(()=>db.collection("contracts").doc(id).update({done:v}),`${(S.clients.get(x.clientId)||{}).name||""} 발행 ${v}건으로 저장`);}});
document.addEventListener("input",e=>{if(e.target.id==="dr-kw")DR.kw=e.target.value;if(e.target.id==="vd-kw"){VD.kw=e.target.value;const a=$("vd-go");if(a)a.href=vdHref();}if(e.target.id==="bl-kw"){BL.kw=e.target.value;const a=$("bl-go");if(a)a.href=blHref();}});
document.addEventListener("click",async e=>{const b=e.target.closest&&e.target.closest("[data-drask],[data-drstop],[data-dropen],[data-drdel],[data-nkadd],[data-nkmore],[data-vdkw],[data-vdopen],[data-blkw]");if(!b)return;
  if(b.dataset.vdkw!=null){VD.kw=b.dataset.vdkw;render();return;}
  if(b.dataset.blkw!=null){BL.kw=b.dataset.blkw;render();return;}
  if(b.dataset.vdopen){VD.open=true;const f=$("vd-frame");if(f)f.src=vdHref();render();setTimeout(()=>{const w=$("vd-frame-wrap");if(w)w.scrollIntoView({behavior:"smooth",block:"start"});},60);return;}
  if(b.dataset.drask){const i=$("dr-kw");if(i)DR.kw=i.value;drAsk();return;}
  if(b.dataset.drstop){if(DR.ctl)DR.ctl.abort();return;}
  if(b.dataset.dropen){DR.id=b.dataset.dropen;DR.msg="";render();return;}
  if(b.dataset.drdel){if(!confirm("이 원고를 지울까요?"))return;const id=b.dataset.drdel;if(await write(()=>db.collection("drafts").doc(id).delete(),"원고를 지웠어요")){DR.id=null;render();}return;}
  if(b.dataset.nkmore){NK.more=true;render();return;}
  if(b.dataset.nkadd){const w=b.dataset.nkadd,cid=NK.cid;if(kwFind(cid,w)){toast("이미 있는 키워드예요");NK.added.add(cid+"|"+w);render();return;}const ref=db.collection("keywords").doc();if(await write(()=>ref.set({clientId:cid,keyword:w,stage:"원고 준비",postUrl:"",ranks:[],ranksT:[],createdAt:Date.now()}),`${(S.clients.get(cid)||{}).name||""}에 '${w}' 키워드를 넣었어요`)){useLog("nkw",1);NK.added.add(cid+"|"+w);render();autoNew(cid,[ref.id]);}}});

/* ---------- v67: 새 키워드 찾기 ---------- */
const NK={cid:"",added:new Set(),pick:new Set()};
const NKT=["교통사고","한방병원","한의원","정형외과","요양병원","병원","입원","추나","다이어트","한약","보약","키성장","성장","성조숙증","비염","갱년기","산후","재활","수술후","유방암","갑상선","췌장암","자궁경부암","암","면역","온열","고주파","항암","중풍","뇌졸","뇌경색","뇌병변","허리","목디스크","어깨","관절","척추","통증","피부","약침","구안와사","디스크","도수","클리닉","치료"];
function kwSplit(kw){const s=String(kw).replace(/\s+/g,"");let i=s.length;for(const t of NKT){const j=s.indexOf(t);if(j>0&&j<i)i=j;}return [s.slice(0,i),s.slice(i)];}
const CLIN=/한의원|병원|의원|클리닉|한방/;
function nkStats(){const bySuf=new Map(),byArea=new Map();
  for(const [,k] of K()){const top=(k.top&&k.top.blog||[]).slice(0,10);if(top.length<5)continue;const n=top.filter(x=>CLIN.test(x.author||"")).length,[a,s]=kwSplit(k.keyword);
    for(const [m,key] of [[bySuf,s],[byArea,a]]){if(!key)continue;const v=m.get(key)||[];v.push(n);m.set(key,v);}}
  return {bySuf,byArea};}
function nkCands(cid){const c=S.clients.get(cid)||{},I=c.info||{},cat=String(I.category||"");
  const base=/한방병원/.test(cat)?"한방병원":/한의원/.test(cat)?"한의원":/정형외과/.test(cat)?"정형외과":/요양/.test(cat)?"요양병원":"병원";
  const own=kwsOf(cid).map(([,k])=>k.keyword),all=new Set([...K().values()].map(k=>k.keyword.replace(/\s+/g,""))),areas=new Map(),sufs=new Map();
  for(const w of own){const [a,s]=kwSplit(w);if(a.length>=2&&a.length<=8)areas.set(a,"이 업체 키워드");if(s)sufs.set(s,"이 업체 키워드");}
  const ad=String(I.addr||"").split(/\s+/),METRO=/^(부산|울산|대구|인천|광주|대전)$/;if(METRO.test(ad[0])&&!areas.has(ad[0]))areas.set(ad[0],"주소");
  for(const t of ad.slice(1,3)){if(/(시|군)$/.test(t)&&t.length>2){if(!areas.has(t.slice(0,-1)))areas.set(t.slice(0,-1),"주소");}else if(/구$/.test(t)&&t.length>=3){if(!areas.has(t))areas.set(t,"주소");if(METRO.test(ad[0])&&!areas.has(ad[0]+t))areas.set(ad[0]+t,"주소");}}
  if(!sufs.has(base))sufs.set(base,"업종");
  const TOP={교통사고:["교통사고"+base,"교통사고입원","교통사고치료"],다이어트:["다이어트한약","다이어트"+base],추나:["추나요법","추나"+base],비염:["비염"+base],성장:["성장클리닉","키성장"],갱년기:["갱년기"+base],산후:["산후보약"],입원:["입원"+base,"입원실"+base],재활:["재활병원","수술후재활"],암:["암요양병원","암병원"],허리:["허리통증","허리디스크"],목:["목디스크"],어깨:["어깨통증"],관절:["관절통증"],척추:["척추"+base],통증:["통증"+base],피부:["피부"+base],면역:["면역치료"],약침:["약침"+base],한약:["보약"],요양:["요양병원"],온열:["고주파온열치료"],뇌졸중:["뇌졸중재활"],뇌병변:["뇌병변재활"],갑상선:["갑상선"+base],성조숙증:["성조숙증"],유방암:["유방암"]};
  for(const t of I.topics||[])for(const s of TOP[t]||[])if(!sufs.has(s))sufs.set(s,"블로그 주제 '"+t+"'");
  if((I.services||[]).some(s=>/자동차보험/.test(s)))for(const s of TOP.교통사고)if(!sufs.has(s))sufs.set(s,"자동차보험 진료기관");
  for(const [,k] of K()){if(k.clientId===cid)continue;const oc=S.clients.get(k.clientId);if(!oc||!oc.info||oc.info.category!==I.category)continue;const s=kwSplit(k.keyword)[1];if(s.length>=2&&!/(한의원|병원|정형외과|클리닉).|추천/.test(s)&&!sufs.has(s))sufs.set(s,"같은 업종 다른 업체");}
  const st=nkStats(),avg=v=>v&&v.length?v.reduce((x,y)=>x+y,0)/v.length:null,out=[];
  for(const [a,ar] of areas)for(const [s,src] of sufs){const w=a+s;if(all.has(w)||NK.added.has(cid+"|"+w))continue;
    const p=avg(st.bySuf.get(s)),q=avg(st.byArea.get(a)),vs=[p,q].filter(v=>v!=null),n=(st.bySuf.get(s)||[]).length+(st.byArea.get(a)||[]).length;
    out.push({w,why:(ar==="주소"?"주소 지역":"쓰던 지역")+" + "+src,est:vs.length?vs.reduce((x,y)=>x+y,0)/vs.length:null,n});}
  return out.sort((x,y)=>(x.est==null)-(y.est==null)||(x.est??0)-(y.est??0)||x.w.length-y.w.length);}
function renderNk(){const el=$("view-nkw");if(!S.loadedC){el.innerHTML="";return;}
  if(!NK.cid||!S.clients.has(NK.cid))NK.cid=S.sel&&S.clients.has(S.sel)?S.sel:(sortedClients()[0]||[])[0]||"";
  const c=S.clients.get(NK.cid)||{},all=nkCands(NK.cid),list=all.slice(0,NK.more?200:40),lv=e=>e==null?["t-neutral","자료 없음"]:e<=3?["t-good","약함"]:e<=6?["t-warn","보통"]:["t-bad","셈"];
  el.innerHTML=`<div class="stack">
    <div class="hero"><div><div class="eyebrow">Keyword ideas</div><h1>새 키워드 찾기</h1><p>업체 지역과 진료 항목을 엮어 아직 안 쓴 키워드를 만들고, 경쟁이 약해 보이는 것부터 보여 드려요.</p></div></div>
    <div class="panel"><div class="panel-b"><div class="pl-quick"><label class="th-l">업체<select id="nk-c">${sortedClients().map(([id,x])=>`<option value="${esc(id)}" ${id===NK.cid?"selected":""}>${esc(x.name)}</option>`).join("")}</select></label>
      <p class="hint" style="margin:0 0 8px">지금 키워드 ${kwsOf(NK.cid).length}개 · ${c.info&&c.info.addr?esc(c.info.addr):"주소 정보 없음"}</p></div></div></div>
    <div class="panel"><div class="panel-h"><h2>키워드 후보 <span class="cnt">${all.length}</span></h2><span class="sub">경쟁 = 비슷한 키워드 블로그탭 상위 10개 중 병원·한의원 블로그 수 (추정)</span></div>
      ${canWrite&&list.length?`<div class="nk-bar"><button class="btn small" data-nkall="1">약함 전부 고르기</button><button class="btn small primary" data-nkaddsel="1" ${NK.pick.size?"":"disabled"}>고른 ${NK.pick.size}개 한 번에 넣기</button>${NK.pick.size?`<button class="btn small" data-nkclear="1">고른 것 지우기</button>`:""}</div>`:""}<div class="tablewrap"><table class="nk"><thead><tr><th style="width:34px"></th><th>키워드</th><th>경쟁 (추정)</th><th>어디서 나왔나</th><th></th></tr></thead><tbody>
      ${list.length?list.map(x=>{const [t,l]=lv(x.est);return `<tr><td>${canWrite?`<input type="checkbox" data-nkpick="${esc(x.w)}" ${NK.pick.has(x.w)?"checked":""} aria-label="${esc(x.w)} 고르기">`:""}</td><td><b>${esc(x.w)}</b></td><td><span class="pill ${t}">${l}</span> ${x.est!=null?`<span class="hint num">병원 블로그 약 ${x.est.toFixed(1)}개 / 10 · 비슷한 키워드 ${x.n}개 기준</span>`:`<span class="hint">비슷한 키워드 기록이 없어요</span>`}</td><td class="hint">${esc(x.why)}</td><td>${canWrite?`<button class="btn small" data-nkadd="${esc(x.w)}">키워드로 넣기</button>`:""}</td></tr>`;}).join("")
        :`<tr><td colspan="5"><p class="hint">만들 수 있는 후보가 없어요. 업체 정보(주소·진료 주제)가 모이면 후보가 생겨요.</p></td></tr>`}
      </tbody></table></div>${all.length>list.length?`<div class="panel-b"><button class="btn small" data-nkmore="1">후보 ${all.length-list.length}개 더 보기</button></div>`:""}</div>
    <p class="hint">경쟁은 이미 순위를 확인한 비슷한 키워드로 어림한 값이에요. 키워드로 넣고 순위 확인을 한 번 돌리면 그 키워드의 실제 상위 글이 기록돼요.</p>
  </div>`;}

/* ---------- 영상 만들기: 팀 사이트 영상 페이지(video.html, Supabase 함수가 슈퍼쇼츠 키를 숨겨 둠)를 업체·키워드를 채운 채 띄움. 어느 컴퓨터에서나 작동 ---------- */
const VD={cid:"",kw:"",open:false};
const VDURL="https://rnjstpgns041-sys.github.io/geumsol-board/video.html";
/* 영상 만들기 업체는 이 세 곳만: [보이는 이름, 순위판 업체를 찾을 단서] */
const VDCL=[["유당한의원","유당"],["수월한의원","수월"],["정용균변호사","정용균"]];
function vdCl(){const all=sortedClients().filter(([,x])=>x&&x.name);return VDCL.map(([n,k])=>{const h=all.find(([,x])=>String(x.name).replace(/\s/g,"").includes(k));return [h?h[0]:"n:"+k,{name:n}];});}
function vdName(){const c=vdCl().find(([id])=>id===VD.cid);return c?String(c[1].name):"";}
function vdHref(){return `${VDURL}?cid=${encodeURIComponent(VD.cid||"")}&client=${encodeURIComponent(vdName())}&kw=${encodeURIComponent(VD.kw||"")}`;}
function renderVideo(){const el=$("view-video");if(!S.loadedC){el.innerHTML="";return;}
  const cl=vdCl();
  if(!cl.some(([id])=>id===VD.cid))VD.cid=(cl.find(([id])=>id===S.sel)||cl[0]||[""])[0];
  const ks=VD.cid?kwsOf(VD.cid):[];
  el.innerHTML=`<div class="stack">
    <div class="hero"><div><div class="eyebrow">Shorts video</div><h1>영상 만들기</h1><p>업체와 키워드를 고르고 [영상 만들기 열기]를 누르면, 새 탭에 영상 만들기 화면이 열려요. 어느 컴퓨터나 휴대폰에서도 돼요.</p></div></div>
    <div class="panel"><div class="panel-h"><h2>업체와 키워드</h2><span class="sub">영상은 팀 사이트 화면에서 바로 만들어요 (목소리·음악·사진 자동)</span></div><div class="panel-b stack" style="gap:12px">
      <div class="pl-quick">
        <label class="th-l">업체<select id="vd-c">${cl.map(([id,x])=>`<option value="${esc(id)}" ${id===VD.cid?"selected":""}>${esc(x.name)}</option>`).join("")}</select></label>
        <label class="th-l pl-qa">키워드<input type="text" id="vd-kw" value="${esc(VD.kw)}" placeholder="예: 시흥교통사고한의원"></label>
        <a class="btn primary" id="vd-go" target="_blank" rel="noopener" href="${esc(vdHref())}" style="height:40px;text-decoration:none">영상 만들기 열기 ↗</a>
      </div>
      ${ks.length?`<div><span class="hint">이 업체 키워드 (누르면 키워드 칸에 들어가요)</span><div class="scw-k" style="margin-top:6px">${ks.map(([,k])=>`<button class="chip-k" data-vdkw="${esc(k.keyword)}" aria-pressed="${k.keyword===VD.kw}">${esc(k.keyword)}</button>`).join("")}</div></div>`:`<p class="hint">이 업체에는 아직 키워드가 없어요. 키워드 칸에 직접 적어도 돼요.</p>`}
      <div class="th-warn">[영상 만들기 열기]를 누르면 새 탭에 영상 만들기 화면이 열려요. 고른 업체와 키워드가 미리 채워져 있어요. 처음 한 번 영상 비밀번호를 넣으면 그 기기에서는 다시 묻지 않아요.</div>
    </div></div>
  </div>`;}

/* ---------- 블로그 이미지 만들기: 팀 사이트 blog.html (네이버 블로그용 긴 이미지)를 업체·키워드를 채운 채 새 탭에 띄움 ---------- */
const BL={cid:"",kw:""};
const BLURL="https://rnjstpgns041-sys.github.io/geumsol-board/blog.html";
function blCl(){return sortedClients().filter(([,x])=>x&&x.name&&(x.status||"진행중")!=="종료");}
function blHref(){const c=blCl().find(([id])=>id===BL.cid);return `${BLURL}?cid=${encodeURIComponent(BL.cid||"")}&client=${encodeURIComponent(c?String(c[1].name):"")}&kw=${encodeURIComponent(BL.kw||"")}`;}
function renderBlogImg(){const el=$("view-blog");if(!S.loadedC){el.innerHTML="";return;}
  const cl=blCl();
  if(!cl.some(([id])=>id===BL.cid))BL.cid=(cl.find(([id])=>id===S.sel)||cl[0]||[""])[0];
  const ks=BL.cid?kwsOf(BL.cid):[];
  el.innerHTML=`<div class="stack">
    <div class="hero"><div><div class="eyebrow">Blog long image</div><h1>블로그 이미지 만들기</h1><p>업체와 키워드를 고르고 [블로그 이미지 만들기 열기]를 누르면, 새 탭에 네이버 블로그용 긴 이미지(가로 860) 만들기 화면이 열려요.</p></div></div>
    <div class="panel"><div class="panel-h"><h2>업체와 키워드</h2><span class="sub">디자인 6가지 · 업체 사진 · 홈페이지 읽기 · 무료 사진</span></div><div class="panel-b stack" style="gap:12px">
      <div class="pl-quick">
        <label class="th-l">업체<select id="bl-c">${cl.map(([id,x])=>`<option value="${esc(id)}" ${id===BL.cid?"selected":""}>${esc(x.name)}</option>`).join("")}</select></label>
        <label class="th-l pl-qa">키워드<input type="text" id="bl-kw" value="${esc(BL.kw)}" placeholder="예: 파주교통사고한의원"></label>
        <a class="btn primary" id="bl-go" target="_blank" rel="noopener" href="${esc(blHref())}" style="height:40px;text-decoration:none">블로그 이미지 만들기 열기 ↗</a>
      </div>
      ${ks.length?`<div><span class="hint">이 업체 키워드 (누르면 키워드 칸에 들어가요)</span><div class="scw-k" style="margin-top:6px">${ks.map(([,k])=>`<button class="chip-k" data-blkw="${esc(k.keyword)}" aria-pressed="${k.keyword===BL.kw}">${esc(k.keyword)}</button>`).join("")}</div></div>`:`<p class="hint">이 업체에는 아직 키워드가 없어요. 키워드 칸에 직접 적어도 돼요.</p>`}
      <div class="th-warn">새 탭에서 글자를 눌러 바로 고치고, 사진 자리를 눌러 사진을 바꾼 뒤 [한 장으로 저장]이나 [구역별로 저장]을 누르면 돼요. 업체 정보·의료진·업체 사진은 한 번 넣어 두면 팀 모두 계속 써요. 무료 사진과 홈페이지 읽기는 영상 비밀번호로 열려요.</div>
    </div></div>
  </div>`;}

/* ---------- v68: 오늘 할 일 · 노출 점검 · 제목 후보 · 고쳐 쓰기 ---------- */
function todoTiles(){
  const sr=schedRows(),wk=sr.reduce((a,r)=>a+(r.weeks[0]?r.weeks[0].n:0),0),unk=sr.filter(r=>r.tone==="unk").length,late=sr.filter(r=>r.tone==="bad").length;
  const drop=movers().filter(m=>m.diff<=-3).length,ren=renewList().length,dr=[...(S.drafts||new Map()).values()].filter(x=>x.state==="requested"||x.state==="writing").length;
  const noTh=sortedClients().filter(([cid,c])=>(c.status||"진행중")!=="종료"&&kwsOf(cid).length&&!thumbsOf(cid).length).length;
  const bad=[...(S.drafts||new Map()).values()].filter(x=>x.state==="done"&&lawScan((x.title||"")+"\n"+(x.body||"")).some(h=>h.lv===2)).length;
  const T=[["sched","이번 주 발행",wk,"건",late?`밀린 업체 ${late}곳`:unk?`발행 수 안 넣은 곳 ${unk}곳`:"일정대로 가는 중",late?"var(--bad)":"var(--accent)"],
    ["insight","순위 떨어진 키워드",drop,"개","3계단 넘게 떨어졌거나 순위 밖",drop?"var(--warn)":"var(--good)"],
    ["contract","연장 확인 계약",ren,"건","종료 2주 전후 계약",ren?"var(--gold)":"var(--good)"],
    ["thumb","썸네일 없는 업체",noTh,"곳","올린 썸네일이 없으면 미노출로 세요",noTh?"var(--warn)":"var(--good)"],
    ["draft","쓰는 중인 원고",dr,"건",dr?"Claude가 쓰고 있어요":"원고 초안 쓰기로 가기","var(--info)"],
    ["draft","고칠 곳 있는 원고",bad,"건","의료광고법 위험 표현이 남은 원고",bad?"var(--bad)":"var(--good)"]];
  return T.map(([v,k,n,u,sub,c])=>`<button data-go="${v}" style="--tc:${c}"><span class="tk">${k}</span><span class="tv">${n}<small>${u}</small></span><span class="ts">${esc(sub)}</span></button>`).join("");}
function seoScore(title,body,kw){const t=String(body||""),tt=String(title||""),k=String(kw||"").replace(/\s+/g,""),plain=t.replace(/\s/g,""),flat=t.replace(/\s+/g,"");
  const cnt=k?flat.split(k).length-1:0,heads=(t.match(/^##\s.+$/gm)||[]).length,imgs=(t.match(/\[이미지[^\]]*\]/g)||[]).length;
  const paras=t.split(/\n\s*\n/).map(x=>x.trim()).filter(x=>x&&!/^##/.test(x)&&!/^\[이미지/.test(x)),avgP=paras.length?Math.round(paras.reduce((a,x)=>a+x.replace(/\s/g,"").length,0)/paras.length):0;
  const tf=tt.replace(/\s+/g,""),inT=!!k&&tf.includes(k),front=inT&&tf.indexOf(k)<=4,law=lawScan(t.includes(tt)?t:tt+"\n"+t).filter(x=>x.lv===2).length;
  const it=[[plain.length>=1500,`글자 수 ${plain.length.toLocaleString("ko-KR")}자`,plain.length>=1500?"":"1,500자 넘게 써 주세요"]];
  if(k){it.push([cnt>=3&&cnt<=8,`본문 키워드 ${cnt}번`,cnt<3?"3~8번 자연스럽게 넣어 주세요":cnt>8?"8번 넘으면 어색해 보여요":""]);
    it.push([inT,inT?(front?"제목 앞쪽에 키워드":"제목에 키워드 있음"):"제목에 키워드가 없어요",inT&&!front?"앞쪽으로 옮기면 더 좋아요":""]);}
  it.push([heads>=3,`소제목 ${heads}개`,heads>=3?"":"## 소제목을 3개 넘게"],[imgs>=5,`사진 자리 ${imgs}곳`,imgs>=5?"":"[이미지] 자리를 5곳 넘게"],[paras.length>0&&avgP<=220,`문단 평균 ${avgP}자`,avgP>220?"문단을 짧게 나누면 모바일에서 읽기 쉬워요":""],[!law,law?`의료광고법 위험 ${law}곳`:"의료광고법 위험 표현 없음",""]);
  return {score:Math.round(it.filter(x=>x[0]).length/it.length*100),it};}
function seoBox(title,body,kw){if(!String(body||"").trim())return "";const {score,it}=seoScore(title,body,kw),c=score>=80?"var(--good)":score>=60?"var(--warn)":"var(--bad)";
  return `<div class="seo"><div class="seo-ring" style="--sv:${score};--sc:${c}"><b>${score}</b></div><ul>${it.map(([ok,a,b])=>`<li class="${ok?"ok":"no"}"><i>${ok?"✓":"!"}</i>${esc(a)}${b?` <span>${esc(b)}</span>`:""}</li>`).join("")}${kw?"":`<li><span>키워드를 넣으면 키워드 점검도 해요</span></li>`}</ul></div>`;}
function titleIdeas(cid,kw){const c=S.clients.get(cid)||{},[a,s0]=kwSplit(kw||""),area=a,topic=s0||kw,nm=c.name||"";
  const T=[`${kw}, 처음 오시는 분들이 많이 묻는 것`,`${kw} 찾고 계신다면 먼저 확인할 3가지`,`${kw} 진료 과정 한눈에 보기`,`${kw} | ${nm} 진료 안내`,`${area} ${topic} 고민, 내원 전 알아두면 좋은 점`,`${kw} 위치·진료시간 안내`,`${area} ${topic} 증상별로 살펴보기`,`${kw}, 이런 분들이 많이 찾으세요`];
  return [...new Set(T.map(x=>x.replace(/\s+/g," ").trim()))].filter(x=>!lawScan(x).some(h=>h.lv===2)).slice(0,8);}
const RW=[["short","더 짧게"],["long","더 자세히"],["soft","더 친근하게"],["law","걸린 표현만 고치기"]];
const RWT={short:"전체 분량을 지금의 70% 정도로 줄여 주세요. 소제목과 [이미지 n: …] 줄은 그대로 둡니다.",long:"각 소제목 아래 내용을 더 자세히 풀어 분량을 1.3배쯤 늘려 주세요. 업체 정보에 없는 사실은 지어내지 않습니다.",soft:"말투를 더 친근하고 부드럽게 바꿔 주세요. 내용과 구성은 그대로 둡니다.",law:"아래 '걸린 표현' 목록의 말만 의료광고법에 맞게 바꾸고 나머지 문장은 그대로 둡니다."};
async function drRewrite(mode){const id=DR.id,cur=id&&S.drafts&&S.drafts.get(id);if(!cur||DR.busy)return;const c=S.clients.get(cur.clientId)||{};
  const title=($("dr-title")||{}).value||cur.title,body=($("dr-body")||{}).value||cur.body,hits=lawScan(title+"\n"+body);
  if(mode==="law"&&!hits.length){toast("걸린 표현이 없어요");return;}
  const prompt=`병원·한의원 네이버 블로그 원고를 고쳐 주세요.
업체: ${c.name||""}
키워드: ${cur.keyword}
요청: ${RWT[mode]}
${mode==="law"?"걸린 표현:\n"+[...new Set(hits.map(h=>h.w+" ("+h.why+")"))].join("\n")+"\n":""}규칙: 의료광고법을 지킵니다(최고·유일·완치·100%·효과 보장·부작용 없음·후기·치료 사례·전후 비교·다른 병원 비교·할인·무료·'전문병원' 금지). 키워드 "${cur.keyword}"는 본문에 4~6번 남깁니다. 소제목 줄 앞의 "## "와 [이미지 n: …] 줄은 유지합니다.

지금 제목: ${title}
지금 본문:
${body}

JSON 하나만 답하세요: {"title":"...","body":"..."}`;
  DR.busy=true;DR.msg="고치는 중… (1분쯤 걸려요)";DR.built="";render();
  const pj=t=>{t=String(t||"").replace(/^[\s\S]*?```(?:json)?/,"").replace(/```[\s\S]*$/,"");const a=t.indexOf("{"),b=t.lastIndexOf("}");return JSON.parse(t.slice(a,b+1));};
  try{if(!sampleFn)throw {code:"no_sample"};let r;try{r=await sampleFn.json(prompt,{modelTier:"complex",onText:({text})=>{const m=$("dr-msg");if(m)m.textContent=`고치는 중… ${text.length}자`;}});}catch(e){if(e&&e.code==="invalid_json"&&e.text)r=pj(e.text);else throw e;}
    const nb=String(r&&r.body||"").replace(/\\n/g,"\n").trim();if(!nb)throw {code:"empty"};
    await write(()=>db.collection("drafts").doc(id).update({prev:{title,body,at:cur.at||0},title:String(r.title||title),body:nb,at:Date.now()}),"원고를 고쳤어요. 마음에 안 들면 되돌릴 수 있어요");DR.msg="";}
  catch(e){const code=(e&&e.code)||"error";let ok=false;
    if(commentsNs)try{if(await commentsNs.canSendToClaude()==="available"){const el=document.querySelector("#view-draft [data-drrw]")||document.body;await commentsNs.sendToClaude({anchor:await commentsNs.anchorFor(el),text:`[원고 고치기] ${c.name||""} (${cur.clientId}) 원고 drafts/${id} 를 '${RW.find(x=>x[0]===mode)[1]}'로 고쳐 주세요. 지금 원고는 prev에 남겨 주세요. (화면 오류: ${code})`});ok=true;}}catch(_){}
    DR.msg=ok?"Claude에게 맡겼어요. 몇 분 뒤 고친 원고가 저절로 들어와요.":`고치지 못했어요 (${code}). 다시 눌러 주세요`;}
  finally{DR.busy=false;DR.built="";render();}}
function schedCsv(){const rows=schedRows(),w0=wkStart(today()),head=["업체","계약 기간","발행","계약 건수","오늘까지 맞는 건수","상태"];for(let w=0;w<6;w++){const ws=shiftDay(w0,7*w);head.push(ws+" 주 건수",ws+" 주 키워드");}
  const q=v=>`"${String(v??"").replace(/"/g,'""')}"`,lines=[head.map(q).join(",")];
  for(const r of rows){const l=[r.c.name,r.x.start+"~"+r.x.end,r.done,r.x.total,r.exp,r.tone==="good"?"맞게 가는 중":r.tone==="unk"?"발행 수 미입력":r.behind+"건 밀림"];
    r.weeks.forEach(w=>{l.push(w?w.n:"",w?[...new Set(w.kw)].join(" / "):"");});lines.push(l.map(q).join(","));}
  return "﻿"+lines.join("\r\n");}
document.addEventListener("click",async e=>{const b=e.target.closest&&e.target.closest("[data-drt],[data-drrw],[data-drundo],[data-drkw],[data-sccsv],[data-nkall],[data-nkaddsel],[data-nkclear],[data-lwapply],[data-lwundo]");if(!b)return;const d=b.dataset;
  if(d.drt!=null){const i=$("dr-title");if(i){i.value=d.drt;i.dispatchEvent(new Event("input",{bubbles:true}));i.dispatchEvent(new Event("change",{bubbles:true}));}return;}
  if(d.drrw){drRewrite(d.drrw);return;}
  if(d.drundo){const cur=S.drafts.get(DR.id);if(!cur||!cur.prev)return;await write(()=>db.collection("drafts").doc(DR.id).update({title:cur.prev.title,body:cur.prev.body,prev:null}),"이전 원고로 되돌렸어요");DR.built="";render();return;}
  if(d.drkw){const [cid,kw]=d.drkw.split("|");DR.cid=cid;const f=kwsOf(cid).find(([,k])=>k.keyword===kw);DR.kid=f?f[0]:"";DR.kw=f?"":kw;DR.plan="";DR.planSet=false;DR.id=null;DR.msg="";go("draft");return;}
  if(d.sccsv){if(!downloads)return;try{await downloads.save({filename:`발행일정표_${today()}.csv`,data:new Blob([schedCsv()],{type:"text/csv;charset=utf-8"})});}catch(err){if(err&&err.code!=="declined")toast("파일을 저장하지 못했어요");}return;}
  if(d.nkall){nkCands(NK.cid).filter(x=>x.est!=null&&x.est<=3).forEach(x=>NK.pick.add(x.w));render();return;}
  if(d.nkclear){NK.pick.clear();render();return;}
  if(d.nkaddsel){const cid=NK.cid,ws=kwNew(cid,[...NK.pick]);if(!ws.length){toast("고른 키워드는 이미 다 있어요");NK.pick.clear();render();return;}let now=Date.now();
    const nids=[];if(await write(async()=>{for(const w of ws){const ref=db.collection("keywords").doc();await ref.set({clientId:cid,keyword:w,stage:"원고 준비",postUrl:"",ranks:[],ranksT:[],createdAt:now++});nids.push(ref.id);}},`${(S.clients.get(cid)||{}).name||""}에 키워드 ${ws.length}개를 넣었어요`)){useLog("nkw",ws.length);ws.forEach(w=>NK.added.add(cid+"|"+w));NK.pick.clear();render();autoNew(cid,nids);}return;}
  if(d.lwapply){if(!LW.txt.trim())return;const h=lawScan(LW.txt);if(!h.some(x=>x.to)){toast("바꿀 말이 있는 곳이 없어요. 빨간 줄은 직접 고쳐 주세요");return;}LW.prev=LW.txt;LW.txt=lawFix(LW.txt,h);try{localStorage.setItem("gs-lw",LW.txt);}catch(_){}LW.built="";render();toast("바꿀 말로 고쳤어요. 남은 밑줄은 직접 고쳐 주세요");return;}
  if(d.lwundo){if(LW.prev==null)return;LW.txt=LW.prev;LW.prev=null;try{localStorage.setItem("gs-lw",LW.txt);}catch(_){}LW.built="";render();return;}});

/* ---------- boot ---------- */
window.addEventListener("unhandledrejection",e=>{const r=e.reason;if(r&&r.code==="invalid_argument"&&S.limited){toast("이 항목은 소유자만 바꿀 수 있어요");e.preventDefault();}});
render();
(async()=>{
  const c=window.claude;
  if(!c||!c.use){showBanner("저장소를 쓸 수 없는 화면입니다. claude.ai에서 열어 주세요.");return;}
  c.use("downloads").then(d=>{downloads=d;if(d)$("export").hidden=false;}).catch(()=>{});
  c.use("user").then(async u=>{if(!u)return;try{if(typeof u.canEdit==="function"&&!(await u.canEdit())){S.limited=true;showBanner("사용 권한으로 열렸어요. 순위 입력, 발행 기록, 보고서는 쓸 수 있고 업체·계약·썸네일 수정과 삭제는 소유자만 할 수 있어요.");}}catch(_){}try{const w=await u.can("data.write");if(w===false){canWrite=false;showBanner("보기 전용으로 열렸습니다. 수정하려면 소유자에게 편집 권한을 받아 주세요.");}}catch(_){}}).catch(()=>{});
  c.use("mcp").then(m=>{mcp=m;}).catch(()=>{});
  c.use("assets").then(a=>{assetsNs=a;TH.built="";render();}).catch(()=>{});
  c.use("comments").then(m=>{commentsNs=m;}).catch(()=>{});
  c.use("sample").then(f=>{sampleFn=f;PL.built="";render();}).catch(()=>{});
  c.use("files").then(f=>{files=f;render();}).catch(()=>{});
  db=await c.use("db").catch(()=>null);
  if(!db){const sn=snapDb();try{const S0=await sn.P;SNAP=true;canWrite=false;BLOBP="blob/";db=sn.db;files=sn.files;document.body.classList.add("snap");const ds=(S0._at||"");showBanner(`로그인 없이 보는 화면이에요${ds?` (${+ds.slice(5,7)}월 ${+ds.slice(8,10)}일 순위 확인 기준)`:""}. 보기만 되고, 입력·수정은 Claude에 로그인하면 할 수 있어요.`);}catch(_){showBanner("저장소에 연결하지 못했습니다. 페이지를 새로고침해 주세요.");return;}}
  const onErr=e=>{if(e&&e.code!=="revoked")showBanner("데이터를 불러오지 못했습니다. 새로고침해 주세요.");};
  db.collection("clients").onSnapshot(s=>{S.clients=new Map(s.docs.map(d=>[d.id,d.data()]));S.loadedC=true;S.demoK=null;render();},onErr);
  db.collection("thumbs").onSnapshot(s=>{S.thumbs=new Map(s.docs.map(d=>[d.id,d.data()]));render();},onErr);
  db.collection("plans").onSnapshot(s=>{S.plans=new Map(s.docs.map(d=>[d.id,d.data()]));render();},onErr);
  db.collection("drafts").onSnapshot(s=>{S.drafts=new Map(s.docs.map(d=>[d.id,d.data()]));render();if(!AP.tried){AP.tried=true;setTimeout(apAutoDraft,6000);}},onErr);
  db.doc("settings/share").onSnapshot(d=>{S.share=d.exists&&d.data().links?{...d.data().links}:{};render();},onErr);
  db.collection("posts").onSnapshot(s=>{S.posts=new Map(s.docs.map(d=>[d.id,d.data()]));render();},onErr);
  db.doc("settings/report").onSnapshot(d=>{S.report=d.exists?{...d.data()}:{};if(RP.cid&&!RP.mgr)RP.mgr=(S.report.managers||{})[RP.cid]||"";render();},onErr);
  db.collection("contracts").onSnapshot(s=>{S.contracts=new Map(s.docs.map(d=>[d.id,d.data()]));render();},onErr);
  db.doc("settings/blogs").onSnapshot(d=>{S.blogs=d.exists&&Array.isArray(d.data().ids)?d.data().ids.slice():[];S.blogNames=d.exists&&d.data().names?{...d.data().names}:{};render();},onErr);
  db.doc("settings/cafes").onSnapshot(d=>{S.cafes=d.exists&&Array.isArray(d.data().ids)?d.data().ids.slice():[];S.cafeNames=d.exists&&d.data().names?{...d.data().names}:{};render();},onErr);
  db.doc("settings/autocheck").onSnapshot(d=>{S.auto=d.exists?{...d.data()}:null;pendSync();render();setTimeout(autoqRun,1500);},onErr);
  db.collection("keywords").onSnapshot(s=>{S.real=new Map(s.docs.map(d=>[d.id,d.data()]));S.loadedK=true;render();},onErr);
  db.collection("timelog").onSnapshot(s=>{S.timelog=new Map(s.docs.map(d=>[d.id,d.data()]));render();},onErr);
  db.doc("settings/ops").onSnapshot(d=>{S.ops=d.exists?{...d.data()}:{};render();},onErr);
  db.doc("settings/backup").onSnapshot(d=>{S.backup=d.exists?{...d.data()}:{};render();},onErr);
  db.doc("settings/health").onSnapshot(d=>{S.health=d.exists?{...d.data()}:null;render();},onErr);
  db.doc("settings/autobak").onSnapshot(d=>{S.autobak=d.exists?{...d.data()}:null;render();},onErr);
})();
/* ---------- v74: quick search, keyword detail, post stats ---------- */
function lastRankInfo(){let d="";for(const k of K().values())for(const tb of TABS){const l=latest(k,tb);if(l&&l.d>d)d=l.d;}
  let n=0;if(d)for(const k of K().values())if(TABS.some(tb=>{const l=latest(k,tb);return l&&l.d===d;}))n++;return {d,n};}
function postStats(all){const t=today(),wk=shiftDay(t,-6),mo=t.slice(0,7);
  const w=all.filter(([,p])=>(p.date||"")>=wk).length,m=all.filter(([,p])=>(p.date||"").slice(0,7)===mo).length;
  const by={};for(const [,p] of all)if((p.date||"").slice(0,7)===mo)by[p.clientId]=(by[p.clientId]||0)+1;
  const top=Object.entries(by).sort((a,b)=>b[1]-a[1]).slice(0,3).map(([cid,n])=>`${(S.clients.get(cid)||{}).name||cid} ${n}`).join(" · ");
  const days=[];for(let i=13;i>=0;i--){const d=shiftDay(t,-i);days.push([d,all.filter(([,p])=>p.date===d).length]);}const mx=Math.max(1,...days.map(x=>x[1]));
  const ranked=all.filter(([,p])=>TABS.some(tb=>{const l=latest(p,tb);return l&&l.r!=null&&l.r<=10;})).length;
  return `<div class="pstats">
    <div><div class="k">최근 7일 확인된 글</div><div class="v">${w}<small>건</small></div><div class="s">${esc(shortDate(wk))} ~ ${esc(shortDate(t))}</div></div>
    <div><div class="k">이번 달</div><div class="v">${m}<small>건</small></div><div class="s" title="${esc(top)}">${top?"많은 곳 "+esc(top):"아직 없어요"}</div></div>
    <div><div class="k">10위 안에 든 글</div><div class="v">${ranked}<small>/ ${all.length}</small></div><div class="s">블로그탭이나 통합 중 하나라도</div></div>
    <div><div class="k">최근 14일</div><div class="bars" title="날짜별 확인된 글 수">${days.map(([d,n])=>`<i style="height:${Math.round(n/mx*100)}%" title="${esc(shortDate(d))} · ${n}건"></i>`).join("")}</div></div>
  </div>`;}
document.addEventListener("click",e=>{const pe=e.target.closest&&e.target.closest("[data-pedit],[data-pmore]");if(!pe)return;
  if(pe.dataset.pedit){S.pf.edit=S.pf.edit===pe.dataset.pedit?null:pe.dataset.pedit;render();setTimeout(()=>{const i=document.querySelector(`[data-pid="${CSS.escape(pe.dataset.pedit)}"] input`);i&&i.focus();},30);return;}
  S.pf.lim=(S.pf.lim||40)+60;render();});
document.addEventListener("change",e=>{if(e.target&&["pf-fc","pf-fs","pf-fb"].includes(e.target.id))S.pf.lim=40;},true);

/* quick search */
const QS={q:"",i:0,items:[]};
function qsOpen(){if($("qs"))return;const v=document.createElement("div");v.id="qs";v.className="qs";v.setAttribute("role","dialog");v.setAttribute("aria-modal","true");v.setAttribute("aria-label","업체·키워드 찾기");
  v.innerHTML=`<div class="qs-box"><div class="qs-in"><svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><circle cx="9" cy="9" r="5.5"/><path d="m13.2 13.2 3.8 3.8"/></svg><input id="qs-q" type="text" placeholder="업체 이름이나 키워드를 쳐 보세요" autocomplete="off" aria-label="찾을 말"><kbd class="qs-esc">Esc</kbd><button type="button" class="btn small qs-x" data-qsclose>닫기</button></div><div class="qs-list" id="qs-list" role="listbox"></div><div class="qs-foot"><span>↑↓ 고르기</span><span>Enter 열기</span><span>업체는 업체 화면, 키워드는 순위 자세히 보기로 열려요</span></div></div>`;
  document.body.appendChild(v);QS.q="";QS.i=0;qsDraw();const i=$("qs-q");i.focus();i.addEventListener("input",()=>{QS.q=i.value;QS.i=0;qsDraw();});}
function qsClose(){const v=$("qs");if(v)v.remove();}
function qsDraw(){const q=nz(QS.q),out=[];
  const cl=sortedClients().filter(([,c])=>!q||nz(c.name).includes(q));
  for(const [cid,c] of cl.slice(0,q?8:6))out.push({t:"c",cid,c});
  if(q)for(const [cid,c] of sortedClients())for(const [id,k] of kwsOf(cid))if(nz(k.keyword).includes(q)||nz(c.name).includes(q)&&out.length<40)out.push({t:"k",id,k,c});
  QS.items=out.slice(0,40);const L=$("qs-list");if(!L)return;
  if(!QS.items.length){L.innerHTML=`<div class="qs-empty">"${esc(QS.q)}"에 맞는 업체나 키워드가 없어요.</div>`;return;}
  let h="",last="";QS.items.forEach((x,i)=>{const sec=x.t==="c"?"업체":"키워드";if(sec!==last){h+=`<div class="qs-sec">${sec}</div>`;last=sec;}
    if(x.t==="c"){const ks=kwsOf(x.cid),on=ks.filter(([,k])=>isOn(k)).length;h+=`<button class="qs-it" role="option" data-qsi="${i}" aria-selected="${i===QS.i}"><span><b>${esc(x.c.name)}</b><div class="lbl">키워드 ${ks.length}개 · 노출 ${on}개</div></span><span class="r lbl">업체 화면 →</span></button>`;}
    else h+=`<button class="qs-it" role="option" data-qsi="${i}" aria-selected="${i===QS.i}"><span><b>${esc(x.k.keyword)}</b><div class="lbl">${esc(x.c.name)}</div></span><span class="r">${rt(x.k,"blog")}${rt(x.k,"total")}</span></button>`;});
  L.innerHTML=h;const s=L.querySelector('[aria-selected="true"]');s&&s.scrollIntoView({block:"nearest"});}
function qsPick(i){const x=QS.items[i];if(!x)return;qsClose();if(x.t==="c")go("client",x.cid);else kwOpen(x.id);}
document.addEventListener("click",e=>{if(e.target.closest&&e.target.closest("#qs-open,#qs-fab")){qsOpen();return;}
  const it=e.target.closest&&e.target.closest("[data-qsi]");if(it){qsPick(+it.dataset.qsi);return;}
  if(e.target.id==="qs"||(e.target.closest&&e.target.closest("[data-qsclose]")))qsClose();});
document.addEventListener("keydown",e=>{
  const qs=$("qs");
  if(qs){if(e.key==="Escape"){e.preventDefault();e.stopImmediatePropagation();qsClose();return;}
    if(e.key==="ArrowDown"||e.key==="ArrowUp"){e.preventDefault();QS.i=Math.max(0,Math.min(QS.items.length-1,QS.i+(e.key==="ArrowDown"?1:-1)));qsDraw();return;}
    if(e.key==="Enter"&&!e.isComposing){e.preventDefault();qsPick(QS.i);return;}return;}
  if(e.key==="Escape"&&$("kwm")&&!S.viewer){e.stopImmediatePropagation();kwClose();return;}
  const el=e.target,typing=el&&(el.tagName==="INPUT"||el.tagName==="TEXTAREA"||el.tagName==="SELECT"||el.isContentEditable);
  if((e.key==="/"&&!typing)||((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==="k")){e.preventDefault();qsOpen();return;}
  if((e.key==="Enter"||e.key===" ")&&el&&el.dataset&&el.dataset.kwd){e.preventDefault();kwOpen(el.dataset.kwd);}
},true);

{const f=document.createElement("button");f.id="qs-fab";f.className="qs-fab";f.type="button";f.setAttribute("aria-label","업체나 키워드 찾기");f.innerHTML='<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="9" cy="9" r="5.5"/><path d="m13.2 13.2 3.8 3.8"/></svg>';document.body.appendChild(f);}
/* keyword detail */
let KWM=null;
function kwChart(k){const days=[...new Set(TABS.flatMap(tb=>ranksOf(k,tb).map(x=>x.d)))].sort().slice(-30);
  if(days.length<1)return `<p class="empty-mini">아직 순위 기록이 없어요.</p>`;
  const W=760,H=210,l=34,r=12,t=12,b=26,iw=W-l-r,ih=H-t-b,MAXR=30,yOf=v=>v==null?t+ih:t+(Math.min(v,MAXR)-1)/(MAXR)*(ih-22);
  const xOf=i=>days.length===1?l+iw/2:l+i/(days.length-1)*iw;
  const col={blog:"var(--r2)",total:"var(--r1)"};let g="";
  for(const v of [1,10,20,30]){const y=yOf(v);g+=`<line x1="${l}" x2="${W-r}" y1="${y}" y2="${y}" stroke="var(--line)" stroke-dasharray="${v===10?"0":"3 4"}"/><text x="${l-6}" y="${y+4}" text-anchor="end" font-size="11" fill="var(--muted)">${v}</text>`;}
  g+=`<rect x="${l}" y="${t+ih-12}" width="${iw}" height="16" fill="var(--sunk)"/><text x="${l-6}" y="${t+ih+4}" text-anchor="end" font-size="10.5" fill="var(--muted)">미노출</text>`;
  const step=Math.ceil(days.length/8);days.forEach((d,i)=>{if(i%step===0||i===days.length-1)g+=`<text x="${xOf(i)}" y="${H-6}" text-anchor="middle" font-size="11" fill="var(--muted)">${esc(shortDate(d))}</text>`;});
  for(const tb of TABS){const m=new Map(ranksOf(k,tb).map(x=>[x.d,x.r]));const pts=days.map((d,i)=>m.has(d)?[xOf(i),yOf(m.get(d)),m.get(d),d]:null);
    let path="",pen=false;for(const p of pts){if(!p){pen=false;continue;}path+=(pen?"L":"M")+p[0].toFixed(1)+" "+p[1].toFixed(1);pen=true;}
    g+=`<path d="${path}" fill="none" stroke="${col[tb]}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>`;
    for(const p of pts)if(p)g+=`<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="4" fill="var(--surface)" stroke="${col[tb]}" stroke-width="2"><title>${WHERE[tb]} ${esc(shortDate(p[3]))} · ${p[2]==null?"미노출":p[2]+"위"}</title></circle>`;}
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="최근 순위 변화">${g}</svg>`;}
function kwNow(id,k,tb){const l=latest(k,tb),p=prevOf(k,tb);const r=l?l.r:undefined;const c=r===undefined?"":r==null?"g0":r<=3?"g1":r<=10?"g2":"g3";
  let mv="";if(l&&p){if(p.r==null&&r!=null)mv="새로 노출";else if(p.r!=null&&r==null)mv="순위 밖으로";else if(p.r!=null&&r!=null&&p.r!==r)mv=p.r>r?`${p.r-r}계단 올랐어요`:`${r-p.r}계단 내려갔어요`;else if(p.r===r)mv="변동 없음";}
  return `<div><span class="k">${WHERE[tb]}</span><span class="v ${c}">${!l?"–":r==null?"미노출":r+"<small>위</small>"}</span>${l&&Array.isArray(l.all)&&l.all.length>1?`<span class="lbl">업체 글 ${l.all.length}개가 보여요: ${l.all.join(", ")}위</span>`:""}<span class="lbl">${l?`${esc(shortDate(l.d))} 확인 · ${agoText(l.d)}${mv?` · ${mv}`:""}`:"기록 없음"}</span>
    <div class="acts">${shotOf(k,tb)?`<button class="btn small" data-shot="${esc(id)}" data-tab="${tb}">📷 캡처</button>`:""}<a class="btn small" href="${naverUrl(k.keyword,tb)}" target="_blank" rel="noopener">네이버에서 보기 ↗</a></div></div>`;}
function kwOpen(id){KWM=id;kwDraw();}
function kwClose(){KWM=null;const v=$("kwm");if(v)v.remove();}
function kwDraw(){const k=K().get(KWM);if(!k){kwClose();return;}const c=S.clients.get(k.clientId)||{};
  let v=$("kwm");if(!v){v=document.createElement("div");v.id="kwm";v.className="kwm";v.setAttribute("role","dialog");v.setAttribute("aria-modal","true");document.body.appendChild(v);}
  const pr=promoOf(k),url=k.postUrl&&/^https?:\/\//.test(k.postUrl)?k.postUrl:"";
  const posts=[...S.posts.values()].filter(p=>p.clientId===k.clientId&&postOk(p)&&(p.kwId===KWM||nz(p.keyword)===nz(k.keyword))).sort((a,b)=>(b.date||"").localeCompare(a.date||""));
  v.innerHTML=`<div class="kwm-box"><div class="kwm-h"><div><span class="lbl">${esc(c.name||"")}</span><h2>${esc(k.keyword)}</h2></div><div class="row" style="gap:6px"><button class="btn small" data-open="${esc(k.clientId)}" data-kwclose>업체 화면</button><button class="btn small" data-kwclose aria-label="닫기">닫기</button></div></div>
  <div class="kwm-b">
    <div class="kwm-now">${TABS.map(tb=>kwNow(KWM,k,tb)).join("")}</div>
    ${pr?`<div class="kwm-card"><h3>여기노출 30만 <span class="promo">통합 ${pr.r.join(", ")}위</span></h3><span class="lbl">판매 썸네일이 같은 화면에 떠 있어요 (${esc(pr.d||"")}).</span></div>`:""}
    <div class="kwm-card kwm-chart"><h3>최근 순위 변화<span class="kwm-leg"><span><i style="background:var(--r2)"></i>블로그탭</span><span><i style="background:var(--r1)"></i>통합검색</span></span></h3>${kwChart(k)}</div>
    <div class="kwm-card"><h3>우리 글 <span class="lbl">${posts.length}건</span></h3>${posts.length||url?`<div class="kwm-go">${url&&!posts.some(p=>p.url===url)?`<a class="glink" href="${esc(url)}" target="_blank" rel="noopener">현재 연결된 글 ↗</a>`:""}${posts.slice(0,6).map(p=>`<a class="glink" href="${esc(p.url||"#")}" target="_blank" rel="noopener">${esc(shortDate(p.date))} · ${esc(blogLabel(p.blog))} ↗</a>`).join("")}</div>`:`<p class="empty-mini">이 키워드로 찾은 우리 글이 아직 없어요.</p>`}
      ${canWrite?`<div class="kwm-go" style="margin-top:10px"><button class="btn small primary" data-drkw="${esc(k.clientId+"|"+k.keyword)}" data-kwclose>이 키워드로 원고 쓰기</button></div>`:""}</div>
    <div class="kwm-card"><h3>상위 10개 글 <span class="lbl">${k.top&&k.top.d?esc(k.top.d)+" 기준":""}</span></h3><div class="tabs2"><div><b class="lbl">블로그탭</b>${topTable(k,"blog")}</div><div><b class="lbl">통합검색</b>${topTable(k,"total")}</div></div></div>
  </div></div>`;}
document.addEventListener("click",e=>{const kd=e.target.closest&&e.target.closest("[data-kwd]");if(kd){kwOpen(kd.dataset.kwd);return;}
  if(e.target.id==="kwm"||(e.target.closest&&e.target.closest("[data-kwclose]")))kwClose();});

/* ---------- v77: 운영 · 백업 — work-time logs, backup / restore / move to the site, main + backup operator, manual ---------- */
const OPT=[
  {k:"rank",n:"순위 확인 (전체 1회)",u:"회",old:150,now:7,vol:22,how:"네이버에서 키워드를 하나씩 검색해 순위를 적는 일"},
  {k:"plan",n:"이미지 요청서",u:"업체",old:60,now:10,vol:19,how:"업체 한 곳의 포스팅 이미지 제작 요청서 만들기"},
  {k:"cap",n:"우리 글 판별·캡처",u:"회",old:30,now:0,vol:22,how:"상위 글 중 우리 글을 골라 캡처하고 기록하기 (하루치)"},
  {k:"thumb",n:"키워드 썸네일",u:"장",old:3,now:.5,vol:264,how:"키워드를 넣은 썸네일 한 장 만들기"},
  {k:"law",n:"원고 법 검사",u:"건",old:3,now:.5,vol:264,how:"원고 한 편의 의료광고법 표현 확인"},
  {k:"report",n:"고객 보고",u:"건",old:15,now:2,vol:82,how:"업체 한 곳에 보낼 순위 보고 문자 만들기"},
  {k:"contract",n:"계약 연장·일정",u:"회",old:10,now:1,vol:22,how:"연장할 계약과 이번 주 발행 일정 확인 (하루치)"},
  {k:"nkw",n:"새 키워드 정하기",u:"개",old:20,now:3,vol:20,how:"새 키워드 하나를 고르고 경쟁 정도 확인"}];
const OPM={old:"예전 방식",now:"순위판"};
const OPS={tab:"time",task:"rank",mode:"old",n:1,run:null,cmp:null,busy:"",prog:"",strip:true,drill:{}};
try{OPS.run=JSON.parse(localStorage.getItem("gs-ops-run")||"null");}catch(_){}
const opWho=()=>{try{return localStorage.getItem("gs-ops-who")||"";}catch(_){return "";}};
const DRILL=[["rank","'지금 순위 확인' 버튼을 눌러 보고 결과가 들어오는지 확인"],["bulk","오늘 순위 입력에서 키워드 하나를 손으로 입력"],["report","보고서 작성에서 업체 한 곳 보고 문구 복사"],["backup","운영 · 백업에서 전체 백업 받기"],["site","별도 사이트를 열어 오늘 순위가 보이는지 확인"]];
const BKC=["clients","keywords","thumbs","plans","drafts","posts","contracts","timelog"],BKS=["share","report","blogs","cafes","autocheck","ops","backup"];
function opsSt(){const o={};for(const t of OPT)o[t.k]={old:[],now:[]};for(const [,r] of S.timelog||[]){const b=o[r.task];if(b&&b[r.mode]&&r.min>=0&&r.n>0)b[r.mode].push(r);}return o;}
function opsAvg(a){const n=a.reduce((s,r)=>s+r.n,0);return n?a.reduce((s,r)=>s+r.min,0)/n:null;}
function opsRows(){const st=opsSt(),vol=(S.ops&&S.ops.vol)||{};return OPT.map(t=>{const b=st[t.k],ao=opsAvg(b.old),an=opsAvg(b.now),o=ao??t.old,nw=an??t.now,v=+vol[t.k]||t.vol;
  return {t,ao,an,o,nw,v,lo:b.old.length,ln:b.now.length,h:Math.max(0,(o-nw)*v/60),real:ao!=null&&an!=null,half:(ao!=null)!==(an!=null)};});}
const opMin=m=>m==null?"–":m<1?Math.round(m*60)+"초":m<100?(Math.round(m*10)/10)+"분":Math.round(m)+"분";
const opDays=s=>s?Math.floor((Date.parse(today()+"T00:00:00")-Date.parse(String(s).slice(0,10)+"T00:00:00"))/864e5):null;
function opsBackupAge(){const b=S.backup||{};return b.last?opDays(b.last):null;}
function opsClock(){const r=OPS.run;if(!r)return "";const s=Math.max(0,Math.round((Date.now()-r.start)/1000));return `${Math.floor(s/60)}:${String(s%60).padStart(2,"0")}`;}
setInterval(()=>{const c=$("op-clock");if(c&&OPS.run)c.textContent=opsClock();},1000);
function renderOps(){const el=$("view-ops");if(!S.loadedC){el.innerHTML="";return;}
  const rows=opsRows(),tot=rows.reduce((a,r)=>a+r.h,0),realH=rows.filter(r=>r.real).reduce((a,r)=>a+r.h,0),nreal=rows.filter(r=>r.real).length,nlog=(S.timelog||new Map()).size;
  const age=opsBackupAge(),ops=S.ops||{},mn=ops.main||{},sb=ops.sub||{},drills=(ops.drills||[]).slice().sort((a,b)=>(b.d||"").localeCompare(a.d||"")),ld=drills[0];
  const tab=(k,n)=>`<button class="btn small" data-optab="${k}" aria-pressed="${OPS.tab===k}">${n}</button>`;
  el.innerHTML=`<div class="stack">
    <div class="hero"><div><div class="eyebrow">Operations</div><h1>운영 · 백업</h1><p>순위판이 한 사람, 한 서비스에만 묶이지 않게 해요. 업무 시간을 직접 재서 남기고, 자료를 백업해 두고, 부담당자가 이어받을 수 있게 매뉴얼과 연습 기록을 둬요.</p></div></div>
    <div class="kpis">
      ${kpi(ICON.chk,"t-accent","업무 시간 기록",`${nlog}<small>건</small>`,`<span>실측으로 바뀐 업무 ${nreal} / ${OPT.length}개</span>`)}
      ${kpi(ICON.top,"t-good","한 달에 줄어드는 시간",`${Math.round(tot)}<small>시간</small>`,`<span>${nreal?`이 중 ${Math.round(realH)}시간은 전·후 모두 실측`:"아직 기준값으로 계산 중"}</span>`)}
      ${kpi(ICON.kw,age==null||age>7?"t-warn":"t-info","마지막 백업",age==null?"없음":age===0?"오늘":`${age}<small>일 전</small>`,`<span>${age==null?"아래에서 처음 백업을 받아 주세요":age>7?"일주일이 넘었어요. 백업을 받아 주세요":esc((S.backup||{}).by||"")+" 받음"}</span>`)}
      ${kpi(ICON.biz,sb.name?"t-info":"t-warn","부담당자",sb.name?esc(sb.name):"미정",`<span>${ld?`최근 연습 ${esc(shortDate(ld.d))} · ${esc(ld.who||"")}`:"아직 연습 기록이 없어요"}</span>`)}
    </div>
    <div class="row" style="gap:6px;flex-wrap:wrap">${tab("time","업무 시간 재기")}${tab("backup","백업 · 옮기기")}${tab("people","정·부 운영자")}${tab("team","다른 팀 시작")}${tab("manual","운영 매뉴얼")}</div>
    ${OPS.tab==="time"?opsTime(rows,tot):OPS.tab==="backup"?opsBackup(age):OPS.tab==="people"?opsPeople(mn,sb,drills):OPS.tab==="team"?opsTeam():opsManual()}
  </div>`;}
function opsTime(rows,tot){const t=OPT.find(x=>x.k===OPS.task)||OPT[0],r=OPS.run,logs=[...(S.timelog||new Map()).entries()].sort((a,b)=>(b[1].at||0)-(a[1].at||0));
  return `<div class="panel"><div class="panel-h"><h2>시간 재기</h2><span class="sub">같은 일을 예전 방식으로 한 번, 순위판으로 한 번 재면 아래 표의 기준값이 실제 기록으로 바뀌어요.</span></div><div class="panel-b stack" style="gap:12px">
    ${r?`<div class="op-run"><div><div class="lbl">${esc((OPT.find(x=>x.k===r.task)||{}).n||"")} · ${esc(OPM[r.mode])} · ${r.n}${esc((OPT.find(x=>x.k===r.task)||{}).u||"")}</div><div class="op-clock num" id="op-clock">${opsClock()}</div></div><div class="row" style="gap:8px"><button class="btn primary" data-opstop="1">끝 · 저장</button><button class="btn ghost" data-opcancel="1">취소</button></div></div>`:
    `<div class="cform">
      <label class="th-l">업무<select id="op-task">${OPT.map(x=>`<option value="${x.k}" ${x.k===t.k?"selected":""}>${esc(x.n)}</option>`).join("")}</select></label>
      <label class="th-l">방식<select id="op-mode">${Object.entries(OPM).map(([k,n])=>`<option value="${k}" ${k===OPS.mode?"selected":""}>${n}</option>`).join("")}</select></label>
      <label class="th-l">처리한 양 (${esc(t.u)})<input type="number" id="op-n" min="1" max="999" value="${OPS.n}"></label>
      <label class="th-l">재는 사람<input type="text" id="op-who" value="${esc(opWho())}" placeholder="이름"></label>
    </div>
    <p class="hint">${esc(t.how)}. ${esc(t.u)} 단위로 세요.</p>
    <div class="row" style="gap:8px;flex-wrap:wrap"><button class="btn primary" data-opstart="1" ${canWrite?"":"disabled"}>시작</button>
      <span class="hint">이미 끝낸 일은 걸린 분을 바로 넣어도 돼요</span><input type="number" id="op-min" min="0" step="0.5" placeholder="분" style="width:90px"><button class="btn" data-opadd="1" ${canWrite?"":"disabled"}>바로 넣기</button></div>`}
  </div></div>
  ${opsGoal(rows)}
  <div class="panel"><div class="panel-h"><h2>한 달 절감 시간 <span class="cnt">${Math.round(tot)}시간</span></h2><div class="row" style="gap:8px;align-items:center"><span class="sub">초록 = 전·후 모두 실측, 노랑 = 한쪽만 실측, 회색 = 기획서 기준값</span>${downloads?`<button class="btn small" data-opcsv="1">기록 CSV 받기</button>`:""}</div></div>
    <div class="tablewrap"><table class="itab op-t"><thead><tr><th>업무</th><th>예전 1${"건"}</th><th>순위판 1건</th><th>한 달 건수</th><th>한 달 절감</th><th>기록</th></tr></thead><tbody>
    ${rows.map(x=>`<tr class="${x.real?"op-real":x.half?"op-half":"op-base"}"><td><b>${esc(x.t.n)}</b></td>
      <td class="num">${opMin(x.o)}${x.ao==null?` <span class="hint">기준</span>`:""}</td><td class="num">${opMin(x.nw)}${x.an==null?` <span class="hint">기준</span>`:""}</td>
      <td>${canWrite&&!S.limited?`<input type="number" class="op-vol" data-opvol="${x.t.k}" value="${x.v}" min="0" style="width:72px">`:`<span class="num">${x.v}</span>`} ${esc(x.t.u)}</td>
      <td class="num"><b>${(Math.round(x.h*10)/10)}시간</b></td><td class="num">${x.lo} / ${x.ln}</td></tr>`).join("")}
    </tbody></table></div>
    <div class="panel-b"><p class="hint">기록 칸은 예전 방식 / 순위판 기록 수예요. 1건 시간은 기록이 있으면 평균(걸린 분 합 ÷ 처리량 합)을 쓰고, 없으면 기획서 기준값을 써요. 순위 확인의 순위판 쪽은 매일 08:50 자동 확인이 끝난 시각(마지막 캡처 저장 시각)으로, 나머지 업무의 순위판 쪽은 기능을 쓸 때(보고 문구 복사, 썸네일 받기, 검사 후 복사, PPT 받기, 키워드 넣기, 계약·일정 화면 확인) 자동으로 기록돼요.</p></div></div>
  <div class="panel"><div class="panel-h"><h2>최근 기록 <span class="cnt">${logs.length}</span></h2></div><div class="tablewrap"><table class="itab"><thead><tr><th>날짜</th><th>업무</th><th>방식</th><th>양</th><th>걸린 시간</th><th>1건</th><th>재는 사람</th><th></th></tr></thead><tbody>
    ${logs.slice(0,30).map(([id,l])=>{const tt=OPT.find(x=>x.k===l.task)||{};return `<tr><td class="num">${esc(shortDate(l.d))}</td><td>${esc(tt.n||l.task)}</td><td>${esc(OPM[l.mode]||l.mode)}</td><td class="num">${l.n}${esc(tt.u||"")}</td><td class="num">${opMin(l.min)}</td><td class="num">${opMin(l.min/l.n)}</td><td>${esc(l.who||"")}${l.src?` <span class="hint">${esc(l.src)}</span>`:""}</td><td>${canWrite?`<button class="btn small ghost" data-opdel="${esc(id)}">지우기</button>`:""}</td></tr>`;}).join("")||`<tr><td colspan="8" class="hint">아직 기록이 없어요. 위에서 시작을 눌러 재 보세요.</td></tr>`}
  </tbody></table></div></div>`;}
function opsBackup(age){const b=S.backup||{},cnt=b.counts||{},c=OPS.cmp;
  return apAutoCard()+`<div class="panel"><div class="panel-h"><h2>백업 받기</h2><span class="sub">${b.last?`마지막 백업 ${esc(String(b.last).slice(0,16).replace("T"," "))} · ${esc(b.by||"")} · ${esc(b.kind||"")}`:"아직 백업한 적이 없어요"}</span></div><div class="panel-b stack" style="gap:12px">
    ${age==null||age>7?`<div class="th-warn"><b>${age==null?"백업이 아직 없어요.":`마지막 백업이 ${age}일 전이에요.`}</b> 매주 한 번 받아서 회사 공유 드라이브에 두면, Claude를 못 쓰게 되어도 자료는 남아요.</div>`:""}
    <div class="op-bk">
      <div class="op-card"><h3>자료 백업 (JSON)</h3><p class="hint">업체, 키워드와 모든 순위 기록, 계약, 발행 기록, 썸네일 설정, 기획안, 원고, 업무 시간 기록을 파일 하나로 받아요. 금액과 메모도 들어 있으니 회사 안에만 두세요.</p><button class="btn primary" data-opbk="json" ${downloads&&!OPS.busy?"":"disabled"}>${OPS.busy==="json"?"만드는 중…":"전체 백업 받기"}</button></div>
      <div class="op-card"><h3>사진 포함 · 사이트로 옮기기 (ZIP)</h3><p class="hint">위 자료에 썸네일 틀과 업체 사진까지 넣은 ZIP이에요. 별도 사이트의 옮기기 화면(import.html)에 그대로 올리면 사이트로 옮겨져요.</p>
        <label class="th-chk"><input type="checkbox" id="op-strip" ${OPS.strip?"checked":""}> 계약 금액과 업체·계약 메모 빼기 (사이트에 올릴 때)</label>
        <button class="btn" data-opbk="zip" ${downloads&&!OPS.busy?"":"disabled"}>${OPS.busy==="zip"?esc(OPS.prog||"만드는 중…"):"사진 포함 ZIP 받기"}</button></div>
    </div>
    ${Object.keys(cnt).length?`<p class="hint">지난 백업에 든 자료: ${Object.entries(cnt).map(([k,v])=>`${esc(BKN[k]||k)} ${v}`).join(" · ")}</p>`:""}
  </div></div>
  <div class="panel"><div class="panel-h"><h2>백업 파일 확인 · 되돌리기</h2><span class="sub">받아 둔 백업 파일을 열면 지금 자료와 비교해요.</span></div><div class="panel-b stack" style="gap:12px">
    <label class="btn small" style="align-self:flex-start">백업 파일 열기 (.json)<input type="file" id="op-file" accept=".json,application/json" hidden></label>
    ${c?`<table class="itab"><thead><tr><th>자료</th><th>백업 파일</th><th>지금</th><th>백업에만 있음</th><th>내용 다름</th></tr></thead><tbody>${c.rows.map(r=>`<tr><td>${esc(BKN[r.k]||r.k)}</td><td class="num">${r.f}</td><td class="num">${r.c}</td><td class="num ${r.miss?"op-bad":""}">${r.miss}</td><td class="num">${r.diff}</td></tr>`).join("")}</tbody></table>
      <p class="hint">${esc(c.name)} · ${esc(String(c.at||"").slice(0,16).replace("T"," "))} 백업</p>
      ${S.limited||!canWrite?`<p class="hint">되돌리기는 소유자만 할 수 있어요.</p>`:`<div class="row" style="gap:8px;flex-wrap:wrap"><button class="btn" data-oprest="miss" ${c.tm?"":"disabled"}>지워진 것만 되살리기 (${c.tm}개)</button><button class="btn danger" data-oprest="all" ${c.tm+c.td?"":"disabled"}>${S.confirm==="oprest"?"한 번 더 누르면 되돌려요":`백업 시점으로 되돌리기 (${c.tm+c.td}개)`}</button>${OPS.prog&&OPS.busy==="rest"?`<span class="hint">${esc(OPS.prog)}</span>`:""}</div><p class="hint">되돌리기는 백업에 있는 자료를 다시 써 넣어요. 백업 뒤에 새로 만든 자료는 지우지 않아요.</p>`}`:""}
  </div></div>
  ${opsLimits(age)}
  <div class="panel"><div class="panel-h"><h2>Claude를 못 쓰게 되면 (이관 방안)</h2></div><div class="panel-b"><ol class="op-ol">
    <li><b>별도 사이트가 이미 돌아가요.</b> <a class="glink" href="${SITE}" target="_blank" rel="noopener">${SITE.replace("https://","")}</a> (GitHub Pages + Supabase, 무료). 순위판과 같은 화면이고 매일 순위가 같이 올라가요.</li>
    <li><b>자료 옮기기:</b> 위의 사진 포함 ZIP을 받아 사이트의 옮기기 화면에 올리면 업체·키워드·순위·발행 기록이 그대로 들어가요.</li>
    <li><b>순위 확인:</b> 자동 확인이 멈추면 '오늘 순위 입력'에서 손으로 넣어요. 사이트에서도 똑같이 입력할 수 있어요.</li>
    <li><b>코드:</b> 순위판 화면 코드는 GitHub 저장소에 있어서 다른 곳에 올려도 그대로 열려요.</li>
  </ol></div></div>`;}
const BKN={clients:"업체",keywords:"키워드",thumbs:"썸네일 틀",plans:"기획안",drafts:"원고",posts:"발행 기록",contracts:"계약",timelog:"업무 시간",settings:"설정"};
const SITE="https://rnjstpgns041-sys.github.io/geumsol-board/";
function opsPeople(mn,sb,drills){const ed=canWrite;const p=(k,o,t)=>`<div class="op-card"><h3>${t}</h3>
    <label class="th-l">이름<input type="text" data-opp="${k}.name" value="${esc(o.name||"")}" ${ed?"":"disabled"}></label>
    <label class="th-l">연락처<input type="text" data-opp="${k}.tel" value="${esc(o.tel||"")}" ${ed?"":"disabled"}></label>
    <label class="th-l">맡은 일<input type="text" data-opp="${k}.role" value="${esc(o.role||"")}" placeholder="${k==="main"?"업체·계약 관리, 매일 순위 확인 결과 보기":"매일 결과 확인, 백업, 담당자 없을 때 대신"}" ${ed?"":"disabled"}></label></div>`;
  return `<div class="panel"><div class="panel-h"><h2>정 · 부 운영자</h2><span class="sub">한 사람이 빠져도 이어지게 두 사람을 정해 둬요. 칸을 고치면 바로 저장돼요.</span></div><div class="panel-b"><div class="op-bk">${p("main",mn,"정 운영자")}${p("sub",sb,"부 운영자")}</div>
    <p class="hint" style="margin-top:10px">부 운영자는 순위판 공유에서 '사용' 권한으로 초대하면 순위 입력, 발행 기록, 보고서, 업무 시간 기록, 백업을 할 수 있어요. 업체·계약·썸네일 수정은 소유자만 돼요.</p></div></div>
  <div class="panel"><div class="panel-h"><h2>부 운영자 연습 <span class="cnt">${drills.length}</span></h2><span class="sub">한 달에 한 번, 부 운영자가 혼자 해 보고 체크해요.</span></div><div class="panel-b stack" style="gap:10px">
    ${DRILL.map(([k,n])=>`<label class="th-chk"><input type="checkbox" data-opdr="${k}" ${OPS.drill[k]?"checked":""}> ${esc(n)}</label>`).join("")}
    <div class="row" style="gap:8px;flex-wrap:wrap"><input type="text" id="op-drwho" value="${esc(sb.name||opWho())}" placeholder="연습한 사람" style="width:140px"><input type="text" id="op-drnote" placeholder="막힌 곳 (있으면)" style="flex:1;min-width:160px"><button class="btn primary" data-opdrill="1" ${canWrite?"":"disabled"}>연습 기록 남기기</button></div>
    ${drills.length?`<table class="itab"><thead><tr><th>날짜</th><th>한 사람</th><th>해 본 것</th><th>막힌 곳</th></tr></thead><tbody>${drills.slice(0,12).map(d=>`<tr><td class="num">${esc(shortDate(d.d))}</td><td>${esc(d.who||"")}</td><td>${(d.done||[]).length} / ${DRILL.length}</td><td>${esc(d.note||"")}</td></tr>`).join("")}</tbody></table>`:""}
  </div></div>`;}
function opsMd(){const o=S.ops||{},mn=o.main||{},sb=o.sub||{};return `# 금솔 키워드 순위판 운영 매뉴얼

만든 날: ${today()}
순위판: https://claude.ai/artifact/SfU5eVrxmYXkEx1VaNrUxY
별도 사이트 (Claude 없이 열림): ${SITE}

## 1. 누가 맡나요
- 정 운영자: ${mn.name||"(정하기)"} ${mn.tel||""} ${mn.role?"· "+mn.role:""}
- 부 운영자: ${sb.name||"(정하기)"} ${sb.tel||""} ${sb.role?"· "+sb.role:""}
- 부 운영자는 순위판 공유에서 '사용' 권한으로 초대해요. 순위 입력, 발행 기록, 보고서, 업무 시간 기록, 백업을 할 수 있어요. 업체·계약·썸네일 수정은 소유자만 해요.

## 2. 매일 하는 일
1. 아침 08:50에 순위 확인이 자동으로 돌아요. 9시 넘어 운영 대시보드를 열어 '마지막 확인' 날짜가 오늘인지 봐요.
2. '오늘 할 일'에서 순위가 떨어진 키워드와 이번 주 발행 건수를 확인해요.
3. 보고 날이면 보고서 작성에서 업체를 고르고 문구를 복사해 보내요.

## 3. 순위 확인이 안 돌았을 때
1. 대시보드의 '지금 순위 확인' 버튼을 눌러요. 결과가 들어오기까지 기다려요.
2. 그래도 안 되면 '오늘 순위 입력'에서 네이버 PC 검색 결과를 보고 손으로 넣어요. 광고와 홈페이지는 빼고, 블로그·카페·유튜브 글만 세요.
3. Claude 자체를 못 쓰면 별도 사이트에서 똑같이 입력해요.

## 4. 백업 (매주 월요일)
1. 운영 · 백업 > 백업 · 옮기기 > '전체 백업 받기'를 눌러 JSON 파일을 받아요.
2. 회사 공유 드라이브의 '순위판 백업' 폴더에 날짜 그대로 넣어요. 금액과 메모가 들어 있으니 밖으로 보내지 않아요.
3. 한 달에 한 번은 '사진 포함 ZIP'도 받아 둬요.
4. 자료가 지워졌으면 백업 파일 확인에서 파일을 열고 '지워진 것만 되살리기'를 눌러요 (소유자).

## 5. Claude를 못 쓰게 되면 (이관)
1. 별도 사이트 ${SITE} 를 써요. 같은 화면이고 무료예요 (GitHub Pages + Supabase).
2. 최신 '사진 포함 ZIP'(금액·메모 빼기 체크)을 받아 사이트의 import.html 화면에 올리면 자료가 옮겨져요.
3. 순위는 자동 확인이 다시 될 때까지 손으로 입력해요.

## 6. 부 운영자 연습 (한 달에 한 번)
${DRILL.map(([,n],i)=>`${i+1}. ${n}`).join("\n")}
연습이 끝나면 운영 · 백업 > 정·부 운영자에서 '연습 기록 남기기'를 눌러요.

## 7. 업무 시간 재기
같은 일을 예전 방식으로 한 번, 순위판으로 한 번 재서 운영 · 백업 > 업무 시간 재기에 남겨요. 기록이 쌓이면 한 달 절감 시간이 기획서 기준값 대신 실제 기록으로 계산돼요.
`;}
function opsManual(){const md=opsMd(),html=esc(md).replace(/^## (.*)$/gm,"<h3>$1</h3>").replace(/^# (.*)$/gm,"<h2>$1</h2>").replace(/\n/g,"<br>").replace(/(<\/h[23]>)<br>/g,"$1").replace(/<br>(<h[23]>)/g,"$1");
  return `<div class="panel"><div class="panel-h"><h2>운영 매뉴얼</h2><div class="row" style="gap:8px">${downloads?`<button class="btn small primary" data-opmd="1">매뉴얼 파일 받기 (.md)</button>`:""}<button class="btn small" data-opmdcopy="1">복사</button></div></div><div class="panel-b op-man">${html}</div></div>`;}
async function opsSaveOps(patch){return write(()=>db.doc("settings/ops").set({...(S.ops||{}),...patch,at:Date.now()}));}
async function opsLog(task,mode,n,min,extra){return write(()=>db.collection("timelog").doc().set({task,mode,n,min:Math.round(min*100)/100,d:today(),who:opWho(),at:Date.now(),...(extra||{})}),"업무 시간을 남겼어요");}
async function opsDump(){const out=[],counts={};
  for(const c of BKC){const s=await db.collection(c).get();counts[c]=s.docs.length;for(const d of s.docs)out.push({coll:c,id:d.id,data:d.data()});}
  let ns=0;for(const k of BKS){const d=await db.doc("settings/"+k).get();if(d.exists){out.push({coll:"settings",id:k,data:d.data()});ns++;}}counts.settings=ns;return {rows:out,counts};}
function opsStrip(rows){return rows.map(r=>{if(r.coll==="clients"){const d={...r.data};delete d.memo;return {...r,data:d};}if(r.coll==="contracts"){const d={...r.data};delete d.amount;delete d.memo;return {...r,data:d};}return r;});}
async function opsBackup2(kind){if(!downloads||OPS.busy)return;OPS.busy=kind;OPS.prog="";render();
  try{const {rows,counts}=await opsDump(),at=new Date().toISOString(),stamp=today().replace(/-/g,"");
    if(kind==="json"){await downloads.save({filename:`금솔_순위판_백업_${stamp}.json`,data:new Blob([JSON.stringify({app:"geumsol-board",at,counts,docs:rows})],{type:"application/json"})});}
    else{if(!window.JSZip)await new Promise((ok,no)=>{const s=document.createElement("script");s.src="https://cdnjs.cloudflare.com/ajax/libs/jszip/3.10.1/jszip.min.js";s.onload=ok;s.onerror=no;document.head.appendChild(s);});
      const z=new JSZip(),docs=OPS.strip?opsStrip(rows):rows;z.file("docs.json",JSON.stringify(docs));
      const ids=new Set();for(const r of rows){if(r.coll==="thumbs"&&r.data.asset)ids.add(r.data.asset);if(r.coll==="clients"){for(const a of r.data.myPhotos||[])ids.add(a);for(const a of (r.data.info||{}).photos||[])ids.add(a);}}
      const L=[...ids];let i=0,fail=0;const worker=async()=>{while(i<L.length){const id=L[i++];try{const r=await fetch(BLOBP+id);if(!r.ok)throw 0;z.file("blob/"+id,await r.arrayBuffer());}catch(_){fail++;}OPS.prog=`사진 ${Math.min(i,L.length)} / ${L.length}`;const b=document.querySelector('[data-opbk="zip"]');if(b)b.textContent=OPS.prog;}};
      await Promise.all([worker(),worker(),worker(),worker()]);counts.photos=L.length-fail;
      await downloads.save({filename:`금솔_순위판_사진포함_${stamp}.zip`,data:await z.generateAsync({type:"blob"})});}
    await write(()=>db.doc("settings/backup").set({last:at,by:opWho()||"",kind:kind==="json"?"자료 JSON":"사진 포함 ZIP",counts}),"백업 파일을 받았어요");}
  catch(e){if(!(e&&e.code==="declined"))toast("백업 파일을 만들지 못했어요");console.warn(e);}
  OPS.busy="";OPS.prog="";render();}
async function opsCompare(f){let j;try{j=JSON.parse(await f.text());}catch(_){toast("백업 파일을 읽지 못했어요");return;}
  const rows=Array.isArray(j)?j:j.docs;if(!Array.isArray(rows)){toast("순위판 백업 파일이 아니에요");return;}
  const {rows:cur}=await opsDump(),cm=new Map(cur.map(r=>[r.coll+"/"+r.id,JSON.stringify(r.data)]));const by={};
  for(const r of rows){const b=by[r.coll]||(by[r.coll]={k:r.coll,f:0,c:0,miss:0,diff:0});b.f++;const v=cm.get(r.coll+"/"+r.id);if(v==null)b.miss++;else if(v!==JSON.stringify(r.data))b.diff++;}
  for(const r of cur){(by[r.coll]||(by[r.coll]={k:r.coll,f:0,c:0,miss:0,diff:0})).c++;}
  const L=Object.values(by);OPS.cmp={name:f.name,at:j.at||"",docs:rows,rows:L,tm:L.reduce((a,b)=>a+b.miss,0),td:L.reduce((a,b)=>a+b.diff,0),cur:cm};S.confirm=null;render();}
async function opsRestore(all){const c=OPS.cmp;if(!c||OPS.busy)return;if(all&&S.confirm!=="oprest"){S.confirm="oprest";render();return;}S.confirm=null;
  const todo=c.docs.filter(r=>{const v=c.cur.get(r.coll+"/"+r.id);return v==null||(all&&v!==JSON.stringify(r.data));});OPS.busy="rest";let n=0,fail=0;
  for(const r of todo){try{await (r.coll==="settings"?db.doc("settings/"+r.id):db.collection(r.coll).doc(r.id)).set(r.data);n++;}catch(e){fail++;if(e&&e.code==="invalid_argument")break;}OPS.prog=`${n} / ${todo.length}`;if(n%20===0)render();}
  OPS.busy="";OPS.prog="";OPS.cmp=null;toast(fail?`${n}개 되돌리고 ${fail}개는 못 했어요`:`${n}개를 백업 시점으로 되돌렸어요`);render();}
function opsCsv(){const rows=[["날짜","업무","방식","처리량","단위","걸린 분","1건 분","재는 사람","출처"]];
  for(const [,l] of [...(S.timelog||new Map()).entries()].sort((a,b)=>(a[1].at||0)-(b[1].at||0))){const t=OPT.find(x=>x.k===l.task)||{};rows.push([l.d,t.n||l.task,OPM[l.mode]||l.mode,l.n,t.u||"",l.min,Math.round(l.min/l.n*100)/100,l.who||"",l.src||"직접 기록"]);}
  return "﻿"+rows.map(r=>r.map(v=>'"'+String(v??"").replace(/"/g,'""')+'"').join(",")).join("\r\n");}
document.addEventListener("click",async e=>{const b=e.target.closest&&e.target.closest("#view-ops [data-optab],#view-ops [data-opstart],#view-ops [data-opstop],#view-ops [data-opcancel],#view-ops [data-opadd],#view-ops [data-opdel],#view-ops [data-opbk],#view-ops [data-oprest],#view-ops [data-opdrill],#view-ops [data-opmd],#view-ops [data-opmdcopy],#view-ops [data-opcsv]");if(!b)return;const d=b.dataset;
  if(d.optab){OPS.tab=d.optab;S.confirm=null;render();return;}
  if(d.opstart){OPS.run={task:OPS.task,mode:OPS.mode,n:Math.max(1,OPS.n||1),start:Date.now()};try{localStorage.setItem("gs-ops-run",JSON.stringify(OPS.run));}catch(_){}render();return;}
  if(d.opcancel){OPS.run=null;try{localStorage.removeItem("gs-ops-run");}catch(_){}render();return;}
  if(d.opstop){const r=OPS.run;if(!r)return;const min=(Date.now()-r.start)/60000;if(await opsLog(r.task,r.mode,r.n,min,{src:"타이머"})){OPS.run=null;try{localStorage.removeItem("gs-ops-run");}catch(_){}}render();return;}
  if(d.opadd){const m=parseFloat(($("op-min")||{}).value);if(!(m>=0)){toast("걸린 분을 넣어 주세요");return;}await opsLog(OPS.task,OPS.mode,Math.max(1,OPS.n||1),m,{src:"직접 입력"});render();return;}
  if(d.opdel){await write(()=>db.collection("timelog").doc(d.opdel).delete(),"기록을 지웠어요");return;}
  if(d.opbk){opsBackup2(d.opbk);return;}
  if(d.oprest){opsRestore(d.oprest==="all");return;}
  if(d.opdrill){const done=DRILL.filter(([k])=>OPS.drill[k]).map(([k])=>k);if(!done.length){toast("해 본 것을 체크해 주세요");return;}
    const dr=((S.ops||{}).drills||[]).concat([{d:today(),who:($("op-drwho")||{}).value||"",note:($("op-drnote")||{}).value||"",done}]).slice(-36);if(await opsSaveOps({drills:dr})){OPS.drill={};toast("연습 기록을 남겼어요");}render();return;}
  if(d.opmd){try{await downloads.save({filename:`금솔_순위판_운영매뉴얼_${today().replace(/-/g,"")}.md`,data:new Blob([opsMd()],{type:"text/markdown;charset=utf-8"})});}catch(err){if(err&&err.code!=="declined")toast("파일을 저장하지 못했어요");}return;}
  if(d.opmdcopy){copyText(opsMd(),"매뉴얼을 복사했어요");return;}
  if(d.opcsv){try{await downloads.save({filename:`업무시간기록_${today()}.csv`,data:new Blob([opsCsv()],{type:"text/csv;charset=utf-8"})});}catch(err){if(err&&err.code!=="declined")toast("파일을 저장하지 못했어요");}return;}});
document.addEventListener("change",async e=>{const t=e.target;if(!t.closest||!t.closest("#view-ops"))return;
  if(t.id==="op-task"){OPS.task=t.value;render();return;}if(t.id==="op-mode"){OPS.mode=t.value;return;}if(t.id==="op-n"){OPS.n=Math.max(1,+t.value||1);return;}
  if(t.id==="op-who"){try{localStorage.setItem("gs-ops-who",t.value.trim());}catch(_){}return;}
  if(t.id==="op-strip"){OPS.strip=t.checked;return;}
  if(t.id==="op-file"){const f=t.files&&t.files[0];t.value="";if(f)opsCompare(f);return;}
  if(t.dataset.opdr){OPS.drill[t.dataset.opdr]=t.checked;return;}
  if(t.dataset.opvol){const v={...((S.ops||{}).vol||{}),[t.dataset.opvol]:Math.max(0,+t.value||0)};await opsSaveOps({vol:v});return;}
  if(t.dataset.opp){const [k,f]=t.dataset.opp.split(".");const o={...((S.ops||{})[k]||{}),[f]:t.value.trim()};await opsSaveOps({[k]:o});toast("저장했어요");return;}});

/* ---------- v78: 사용 기록(자동), 실측 근거표, 데이터 보존·동시 사용 점검, 사내 이전용 CSV, 다른 팀 시작 키트 ---------- */
/* each feature logs how long its output took (mode now) the moment it produces it, so the after-times are measured as people work, not assumed */
var USE={v:S.view,t:Date.now()};
const useOk=()=>!!db&&canWrite&&!SNAP&&!isDemo();
async function useLog(task,n){if(!USE)return;const now=Date.now(),m=(now-USE.t)/60000;USE.t=now;if(!useOk()||!(m>=.05)||m>45)return;/* over 45 min = left the screen open, not work */
  try{await db.collection("timelog").doc().set({task,mode:"now",n:Math.max(1,n||1),min:Math.round(m*100)/100,d:today(),who:opWho(),at:now,src:"사용 기록(자동)"});}catch(_){}}
/* 계약 연장·일정 확인 is reading, not producing: time on the 계약 / 일정 screens adds up into one record per day */
async function useDay(task,m){if(!useOk())return;const id=`auto-${task}-${today().replace(/-/g,"")}`,p=(S.timelog||new Map()).get(id);
  try{await db.collection("timelog").doc(id).set({task,mode:"now",n:1,min:Math.round(((p&&p.min)||0)*100+m*100)/100,d:today(),who:opWho(),at:Date.now(),src:"사용 기록(자동)"});}catch(_){}}
function useMark(){if(!USE||S.view===USE.v)return;const pv=USE.v,m=(Date.now()-USE.t)/60000;USE.v=S.view;USE.t=Date.now();if((pv==="sched"||pv==="contract")&&m>=.3&&m<=30)useDay("contract",m);}
const OPGOAL=3;
function opsSrc(){const n={};for(const [,l] of S.timelog||[]){const s=l.src||"직접 기록";n[s]=(n[s]||0)+1;}return n;}
function opsEvMd(){const rows=opsRows(),tot=rows.reduce((a,r)=>a+r.h,0),real=rows.filter(r=>r.real),L=[...(S.timelog||new Map()).values()].filter(l=>l.d).map(l=>l.d).sort(),src=opsSrc();
  return `# 업무 시간 실측 근거표 (${today()})

순위판 > 운영 · 백업 > 업무 시간 재기에 쌓인 기록으로 만든 표예요.

| 업무 | 예전 1건 | 예전 기록 | 순위판 1건 | 순위판 기록 | 한 달 건수 | 한 달 절감 |
|---|---|---|---|---|---|---|
${rows.map(x=>`| ${x.t.n} | ${opMin(x.o)}${x.ao==null?" (기준값)":""} | ${x.lo}건 | ${opMin(x.nw)}${x.an==null?" (기준값)":""} | ${x.ln}건 | ${x.v}${x.t.u} | ${Math.round(x.h*10)/10}시간 |`).join("\n")}

- 합계: 한 달 ${Math.round(tot)}시간. 이 중 전·후 모두 실측인 업무 ${real.length}개, ${Math.round(real.reduce((a,r)=>a+r.h,0))}시간.
- 기록: 총 ${L.length}건${L.length?`, ${L[0]} ~ ${L[L.length-1]}`:""} (${Object.entries(src).map(([k,v])=>`${k} ${v}`).join(", ")||"없음"}).
- 계산: (예전 1건 − 순위판 1건) × 한 달 건수 ÷ 60. 기록이 있으면 평균(걸린 분 합 ÷ 처리량 합), 없으면 기획서 기준값.
- 순위판 쪽은 기능을 쓸 때 자동으로 남아요 (보고 문구 복사, 썸네일 받기, 원고 검사 후 복사, 기획안 PPT 받기, 새 키워드 넣기, 계약·일정 화면 확인 시간, 매일 08:50 자동 순위 확인).
- 예전 방식은 담당자가 같은 일을 예전처럼 해 보며 타이머로 재요. 업무마다 ${OPGOAL}번이 목표예요.
`;}
function opsGoal(rows){const left=rows.filter(x=>x.lo<OPGOAL),done=rows.filter(x=>x.lo>=OPGOAL&&x.ln>=OPGOAL).length,src=opsSrc();
  return `<div class="panel"><div class="panel-h"><h2>실측 진행 <span class="cnt">${done} / ${rows.length} 업무</span></h2><div class="row" style="gap:8px">${downloads?`<button class="btn small primary" data-opev="1">근거표 받기 (.md)</button>`:""}<button class="btn small" data-opevcopy="1">근거표 복사</button></div></div><div class="panel-b stack" style="gap:10px">
    <div class="op-goal">${rows.map(x=>{const a=Math.min(OPGOAL,x.lo),b=Math.min(OPGOAL,x.ln);return `<div class="${a>=OPGOAL&&b>=OPGOAL?"ok":""}"><b>${esc(x.t.n)}</b><span class="og"><i style="width:${a/OPGOAL*100}%"></i></span><span class="hint num">예전 ${x.lo}/${OPGOAL}</span><span class="og now"><i style="width:${b/OPGOAL*100}%"></i></span><span class="hint num">순위판 ${x.ln}/${OPGOAL}</span></div>`;}).join("")}</div>
    <p class="hint">순위판 쪽 기록은 기능을 쓸 때 저절로 쌓여요 (사용 기록 자동 ${src["사용 기록(자동)"]||0}건, 자동 순위 확인 ${src["자동 확인"]||src["auto"]||rows.find(x=>x.t.k==="rank").ln}건). ${left.length?`예전 방식은 사람이 재야 해요. 남은 업무: ${left.map(x=>esc(x.t.n)+" "+(OPGOAL-x.lo)+"번").join(", ")}.`:"예전 방식 기록도 다 모였어요."}</p>
  </div></div>`;}
/* what the Artifact store can and cannot promise, with the live numbers, and the way out to the company's own servers */
function opsLimits(age){const n={업체:S.clients.size,키워드:S.real.size,"발행 기록":S.posts.size,계약:S.contracts.size,"썸네일 틀":S.thumbs.size,기획안:(S.plans||new Map()).size,원고:(S.drafts||new Map()).size,"업무 시간":(S.timelog||new Map()).size},all=Object.values(n).reduce((a,b)=>a+b,0);
  const R=[["데이터 보존","소유자 Claude 계정의 아티팩트 저장소 한 곳에만 있어요.","계정·서비스에 문제가 생기면 자료를 못 꺼내요. 자동 백업이 없어요.",`주간 백업(JSON·ZIP)과 일주일 경고, 백업 비교·되돌리기, 별도 사이트(Supabase) 이중 저장, 아래 사내용 CSV 내보내기. 마지막 백업: ${age==null?"없음":age===0?"오늘":age+"일 전"}`],
    ["동시 사용","여러 명이 같은 링크로 동시에 열 수 있어요. 문서 단위로 저장돼요.","두 사람이 같은 문서를 거의 같은 순간에 고치면 나중 저장이 앞 저장을 덮어요 (잠금·변경 이력 없음).","일을 나눠 겹침을 줄였어요: 순위는 자동 확인만 쓰고, 사람은 발행·보고·원고처럼 서로 다른 문서를 써요. 덮인 것은 백업 비교로 찾아 되돌려요."],
    ["권한","소유자 1명 + 사용(입력) + 보기, 3단계예요.","소유자가 없으면 업체·계약·썸네일을 못 고쳐요. 사내 계정(SSO)과 연결이 안 돼요.","정·부 운영자와 월 1회 연습. 사내 이전 때 사내 계정 권한으로 바꿔요."],
    ["자동 순위 확인","Claude 세션이 매일 08:50 네이버를 확인해요.","Claude를 못 쓰면 자동 확인이 멈춰요.","손 입력 화면, 같은 확인 스크립트(rank.js)를 사내 PC에서 돌릴 수 있게 분리해 뒀어요."]];
  return `<div class="panel"><div class="panel-h"><h2>데이터 보존 · 동시 사용 점검</h2><span class="sub">지금 자료 ${all.toLocaleString("ko-KR")}건: ${Object.entries(n).map(([k,v])=>`${k} ${v}`).join(" · ")}</span></div>
    <div class="tablewrap"><table class="itab op-lim"><thead><tr><th>항목</th><th>지금</th><th>한계</th><th>대응</th></tr></thead><tbody>${R.map(r=>`<tr><td><b>${r[0]}</b></td><td>${esc(r[1])}</td><td>${esc(r[2])}</td><td>${esc(r[3])}</td></tr>`).join("")}</tbody></table></div></div>
  <div class="panel"><div class="panel-h"><h2>사내 환경으로 옮기기</h2>${downloads?`<button class="btn small primary" data-opcsvz="1" ${OPS.busy?"disabled":""}>${OPS.busy==="csvz"?"만드는 중…":"사내용 CSV 받기 (엑셀·DB)"}</button>`:""}</div><div class="panel-b"><ol class="op-ol">
    <li><b>1단계 · 자료 (반나절):</b> 위 버튼의 ZIP에 업체, 키워드, 순위 기록(날짜별 한 줄), 발행 기록, 계약이 표 파일(CSV)로 들어 있어요. 엑셀로 바로 열리고 사내 DB에 그대로 넣을 수 있어요. 금액·메모는 아래 '빼기' 체크에 따라요.</li>
    <li><b>2단계 · 화면 (2~3일 예상):</b> 순위판은 HTML 파일 하나예요. 사내 웹서버에 올리고 저장소 연결 부분만 사내 DB로 바꾸면 돼요. 이 바꾸기는 별도 사이트에서 이미 해 봤어요 (Supabase 연결, ${SITE.replace("https://","")}).</li>
    <li><b>3단계 · 자동 순위 확인 (1~2일 예상):</b> 순위 확인 스크립트를 사내 PC의 작업 스케줄러로 매일 08:50에 돌려요. 결과는 같은 형식으로 사내 DB에 써요.</li>
    <li><b>옮기는 동안:</b> 지금 순위판은 그대로 쓰고, 매일 사내용 CSV를 받아 두면 끊기는 날이 없어요.</li>
  </ol><label class="th-chk" style="margin-top:10px"><input type="checkbox" id="op-strip2" ${OPS.strip2?"checked":""}> 사내용 CSV에서도 계약 금액과 메모 빼기</label></div></div>`;}
const csvq=v=>`"${String(v??"").replace(/"/g,'""')}"`,csvOf=rows=>"﻿"+rows.map(r=>r.map(csvq).join(",")).join("\r\n");
async function opsCsvZip(){if(!downloads||OPS.busy)return;OPS.busy="csvz";render();
  try{if(!window.JSZip)await new Promise((ok,no)=>{const s=document.createElement("script");s.src="https://cdnjs.cloudflare.com/ajax/libs/jszip/3.10.1/jszip.min.js";s.onload=ok;s.onerror=no;document.head.appendChild(s);});
    const z=new JSZip(),cn=id=>(S.clients.get(id)||{}).name||id,st=!!OPS.strip2;
    z.file("clients.csv",csvOf([["업체ID","업체명","상태","순서","메모"],...sortedClients().map(([id,c])=>[id,c.name,c.status||"",c.order??"",st?"":c.memo||""])]));
    const ks=[...S.real.entries()];z.file("keywords.csv",csvOf([["키워드ID","업체ID","업체명","키워드","단계","연결 글"],...ks.map(([id,k])=>[id,k.clientId,cn(k.clientId),k.keyword,k.stage||"",k.postUrl||""])]));
    const rr=[["키워드ID","업체명","키워드","검색 위치","날짜","순위","보인 순위 전부"]];for(const [id,k] of ks)for(const tb of TABS)for(const x of ranksOf(k,tb))rr.push([id,cn(k.clientId),k.keyword,tb==="blog"?"블로그탭":"통합검색",x.d,x.r==null?"미노출":x.r,Array.isArray(x.all)?x.all.join(" "):""]);z.file("ranks.csv",csvOf(rr));
    z.file("posts.csv",csvOf([["글ID","업체명","키워드","날짜","블로그","주소"],...[...S.posts.entries()].filter(([,p])=>postOk(p)).map(([id,p])=>[id,cn(p.clientId),p.keyword||"",p.date||"",p.blog||"",p.url||""])]));
    z.file("contracts.csv",csvOf([["계약ID","업체명","시작","끝","계약 건수","발행 수","금액","메모"],...[...S.contracts.entries()].map(([id,x])=>[id,cn(x.clientId),x.start||"",x.end||"",x.total||"",x.done||"",st?"":x.amount||"",st?"":x.memo||""])]));
    z.file("timelog.csv",opsCsv());
    z.file("읽어 주세요.txt",`금솔 순위판 사내용 내보내기 (${today()})\r\n\r\n표 파일은 엑셀에서 바로 열려요 (UTF-8).\r\nranks.csv는 키워드·검색 위치·날짜마다 한 줄이에요. 순위가 '미노출'이면 그날 우리 글이 안 보였다는 뜻이에요.\r\n업체ID·키워드ID로 표끼리 이어져요.\r\n${st?"계약 금액과 메모는 뺐어요.":"계약 금액과 메모가 들어 있으니 회사 밖으로 보내지 마세요."}\r\n`);
    await downloads.save({filename:`금솔_순위판_사내용_${today().replace(/-/g,"")}.zip`,data:await z.generateAsync({type:"blob"})});}
  catch(e){if(!(e&&e.code==="declined"))toast("파일을 만들지 못했어요");console.warn(e);}
  OPS.busy="";render();}
/* another team: who uses it, a settings kit, and clients + keywords pasted straight from a spreadsheet */
function kitParse(t){const out=new Map();for(const raw of String(t||"").replace(/\r/g,"").split("\n")){const line=raw.trim();if(!line)continue;let c=line.includes("\t")?line.split("\t"):line.split(",");c=c.map(x=>x.trim());const nm=c[0];if(!nm||/^업체/.test(nm))continue;
    const ks=c.slice(1).join(",").split(/[,/·;]+/).map(x=>x.trim()).filter(Boolean);const e=out.get(nm)||new Set();ks.forEach(k=>e.add(k));out.set(nm,e);}
  const byName=new Map(sortedClients().map(([id,c])=>[nz(c.name),id])),have=new Set([...S.real.values()].map(k=>k.clientId+"|"+nz(k.keyword)));let nc=0,nk=0,dup=0;
  const rows=[...out].map(([nm,ks])=>{const cid=byName.get(nz(nm))||null;if(!cid)nc++;const kk=[...ks].map(k=>{const key=(cid||"#"+nz(nm))+"|"+nz(k),d=have.has(key);if(d)dup++;else{nk++;have.add(key);}return {k,d};});return {nm,cid,kk};});return {rows,nc,nk,dup};}
function opsTeam(){const u=(S.ops||{}).users||{},ed=canWrite&&!S.limited,tot=(+u.now||0)+(+u.teams||0)*(+u.per||0),P=OPS.kit;
  const steps=[["순위판 사본 준비","새 팀 담당자 계정으로 같은 순위판을 하나 만들어요 (사내 이전 뒤에는 사내 주소에서 팀 공간 추가).","10분"],["설정 키트 넣기","아래 '설정 키트 받기' 파일을 새 순위판에서 열어요. 블로그·카페 목록과 보고 문구 틀이 같이 들어가요.","5분"],["업체·키워드 넣기","엑셀에서 업체명과 키워드 두 칸을 복사해 아래 칸에 붙여 넣고 '넣기'를 눌러요.","업체 20곳 기준 10분"],["썸네일 틀 올리기","업체마다 쓰는 썸네일을 1장 이상 올려요. 올린 썸네일로 우리 글을 가려내요 (없으면 미노출로 세요).","업체당 2분"],["첫 순위 확인","'지금 순위 확인'을 한 번 누르면 다음 날부터 매일 08:50 자동으로 돌아요.","자동"],["교육","운영 매뉴얼 탭을 같이 읽고, 부 운영자 연습 5단계를 한 번 해 봐요.","30분"]];
  return `<div class="panel"><div class="panel-h"><h2>쓰는 사람과 넓힐 대상</h2><span class="sub">숫자를 넣으면 기획서와 매뉴얼에 그대로 써요.</span></div><div class="panel-b"><div class="cform">
      <label class="th-l">지금 쓰는 사람 (명)<input type="number" min="0" data-opu="now" value="${esc(u.now??"")}" ${ed?"":"disabled"}></label>
      <label class="th-l">넓힐 팀 수<input type="number" min="0" data-opu="teams" value="${esc(u.teams??"")}" ${ed?"":"disabled"}></label>
      <label class="th-l">팀당 인원 (명)<input type="number" min="0" data-opu="per" value="${esc(u.per??"")}" ${ed?"":"disabled"}></label>
      <label class="th-l">대상 업무<input type="text" data-opu="who" value="${esc(u.who||"")}" placeholder="예: 병·의원 블로그 마케팅 담당" ${ed?"":"disabled"}></label></div>
    <p class="hint" style="margin-top:8px">${tot?`넓히면 대상 사용자 <b>${tot}명</b> (지금 ${+u.now||0}명 + ${+u.teams||0}팀 × ${+u.per||0}명).`:"숫자를 넣으면 대상 사용자 수를 계산해요."} 지금 자료: 업체 ${S.clients.size}곳 · 키워드 ${S.real.size}개.</p></div></div>
  <div class="panel"><div class="panel-h"><h2>다른 팀이 시작하는 순서 <span class="cnt">${steps.length}단계</span></h2></div><div class="panel-b"><ol class="op-ol">${steps.map(([a,b,c])=>`<li><b>${a}</b> <span class="pill t-neutral">${c}</span><br>${esc(b)}</li>`).join("")}</ol></div></div>
  <div class="panel"><div class="panel-h"><h2>설정 키트</h2></div><div class="panel-b stack" style="gap:10px">
    <p class="hint">업체·키워드 목록, 블로그·카페 목록, 보고 문구 틀만 담은 파일이에요. 순위 기록, 금액, 메모, 사진은 들어가지 않아요. 새 팀은 이 파일을 열거나 업체 목록만 붙여 넣어 시작해요.</p>
    <div class="row" style="gap:8px;flex-wrap:wrap">${downloads?`<button class="btn primary small" data-opkit="export">설정 키트 받기 (.json)</button><button class="btn small" data-opkit="tpl">붙여 넣기 양식 받기 (.csv)</button>`:""}</div></div></div>
  <div class="panel"><div class="panel-h"><h2>업체 · 키워드 한 번에 넣기</h2></div><div class="panel-b stack" style="gap:10px">
    <p class="hint">한 줄에 업체 하나. 엑셀에서 '업체명 | 키워드' 칸을 그대로 복사하거나 <code>업체명, 키워드1, 키워드2</code>처럼 적어요. 같은 업체가 여러 줄이면 합쳐요. 이미 있는 키워드는 건너뛰어요.</p>
    <textarea class="pl-ta" id="op-kitpaste" rows="6" placeholder="숨쉬는한의원	시흥교통사고한의원, 시흥추나&#10;엘앤더슨병원, 안산정형외과">${esc(OPS.kitTxt||"")}</textarea>
    <label class="btn small" style="align-self:flex-start">키트·CSV 파일 열기<input type="file" id="op-kitfile" accept=".json,.csv,.txt,application/json,text/csv" hidden></label>
    ${P&&P.rows.length?`<div class="th-warn">새 업체 <b>${P.nc}</b>곳 · 새 키워드 <b>${P.nk}</b>개${P.dup?` · 이미 있는 키워드 ${P.dup}개 건너뜀`:""}${P.kit?" · 키트의 블로그·카페 목록과 보고 틀도 넣어요 (비어 있을 때만)":""}</div>
      <div class="tablewrap"><table class="itab"><thead><tr><th>업체</th><th>키워드</th></tr></thead><tbody>${P.rows.slice(0,30).map(r=>`<tr><td><b>${esc(r.nm)}</b> ${r.cid?`<span class="hint">있는 업체</span>`:`<span class="pill t-good">새 업체</span>`}</td><td>${r.kk.map(x=>x.d?`<s class="hint">${esc(x.k)}</s>`:esc(x.k)).join(", ")||`<span class="hint">키워드 없음</span>`}</td></tr>`).join("")}</tbody></table></div>
      ${P.rows.length>30?`<p class="hint">외 ${P.rows.length-30}곳</p>`:""}
      <div class="row" style="gap:8px"><button class="btn primary" data-opkit="import" ${canWrite&&(P.nc||P.nk)&&OPS.busy!=="kit"?"":"disabled"}>${OPS.busy==="kit"?esc(OPS.prog||"넣는 중…"):"넣기"}</button><button class="btn ghost" data-opkit="clear">비우기</button></div>
      ${S.limited&&P.nc?`<p class="hint">새 업체 만들기는 소유자만 할 수 있어요. 키워드는 있는 업체에만 들어가요.</p>`:""}`:""}
  </div></div>`;}
function opsKit(){const ks=[...S.real.values()],r=S.report||{};return {app:"geumsol-kit",v:1,at:new Date().toISOString(),
  clients:sortedClients().map(([id,c])=>({name:c.name,status:c.status||"진행중",keywords:ks.filter(k=>k.clientId===id).sort((a,b)=>(a.createdAt||0)-(b.createdAt||0)).map(k=>k.keyword)})),
  settings:{blogs:{ids:S.blogs||[],names:S.blogNames||{}},cafes:{ids:S.cafes||[],names:S.cafeNames||{}},report:{style:r.style||null,head:r.head||null,tail:r.tail||null}}};}
async function opsKitFile(f){const t=await f.text();if(/\.json$/i.test(f.name)||/^\s*\{/.test(t)){let j;try{j=JSON.parse(t);}catch(_){toast("파일을 읽지 못했어요");return;}
    if(j.app!=="geumsol-kit"||!Array.isArray(j.clients)){toast("순위판 설정 키트가 아니에요");return;}OPS.kitTxt=j.clients.map(c=>[c.name,...(c.keywords||[])].join(", ")).join("\n");OPS.kitSet=j.settings||null;}
  else{OPS.kitTxt=t;OPS.kitSet=null;}OPS.kit=kitParse(OPS.kitTxt);OPS.kit.kit=!!OPS.kitSet;render();}
async function opsKitImport(){const P=OPS.kit;if(!P||OPS.busy)return;OPS.busy="kit";render();let nc=0,nk=0,fail=0,now=Date.now();
  let order=Math.max(0,...[...S.clients.values()].map(c=>+c.order||0));
  for(const r of P.rows){let cid=r.cid;if(!cid){if(S.limited){continue;}const ref=db.collection("clients").doc();try{await ref.set({name:r.nm,status:"진행중",memo:"",order:++order,createdAt:now++});cid=ref.id;nc++;}catch(e){fail++;continue;}}
    for(const x of r.kk){if(x.d)continue;try{await db.collection("keywords").doc().set({clientId:cid,keyword:x.k,stage:"원고 준비",postUrl:"",ranks:[],ranksT:[],createdAt:now++});nk++;}catch(_){fail++;}OPS.prog=`키워드 ${nk}개 넣는 중…`;}}
  const ks=OPS.kitSet;if(ks&&!S.limited){try{if(!(S.blogs||[]).length&&ks.blogs&&(ks.blogs.ids||[]).length)await db.doc("settings/blogs").set(ks.blogs);if(!(S.cafes||[]).length&&ks.cafes&&(ks.cafes.ids||[]).length)await db.doc("settings/cafes").set(ks.cafes);if(ks.report&&ks.report.style&&!(S.report||{}).style)await db.doc("settings/report").set({...(S.report||{}),...Object.fromEntries(Object.entries(ks.report).filter(([,v])=>v!=null))});}catch(_){fail++;}}
  OPS.busy="";OPS.prog="";OPS.kit=null;OPS.kitTxt="";OPS.kitSet=null;toast(`업체 ${nc}곳, 키워드 ${nk}개를 넣었어요${fail?` (${fail}개 실패)`:""}`);render();}
document.addEventListener("click",async e=>{const b=e.target.closest&&e.target.closest("#view-ops [data-opev],#view-ops [data-opevcopy],#view-ops [data-opcsvz],#view-ops [data-opkit]");if(!b)return;const d=b.dataset;
  if(d.opev){try{await downloads.save({filename:`업무시간_실측근거표_${today().replace(/-/g,"")}.md`,data:new Blob([opsEvMd()],{type:"text/markdown;charset=utf-8"})});}catch(err){if(err&&err.code!=="declined")toast("파일을 저장하지 못했어요");}return;}
  if(d.opevcopy){copyText(opsEvMd(),"근거표를 복사했어요");return;}
  if(d.opcsvz){opsCsvZip();return;}
  if(d.opkit==="export"){try{await downloads.save({filename:`금솔_순위판_설정키트_${today().replace(/-/g,"")}.json`,data:new Blob([JSON.stringify(opsKit(),null,1)],{type:"application/json"})});}catch(err){if(err&&err.code!=="declined")toast("파일을 저장하지 못했어요");}return;}
  if(d.opkit==="tpl"){try{await downloads.save({filename:"업체_키워드_양식.csv",data:new Blob([csvOf([["업체명","키워드 (쉼표로 여러 개)"],["예시한의원","시흥교통사고한의원, 시흥추나"]])],{type:"text/csv;charset=utf-8"})});}catch(err){if(err&&err.code!=="declined")toast("파일을 저장하지 못했어요");}return;}
  if(d.opkit==="clear"){OPS.kit=null;OPS.kitTxt="";OPS.kitSet=null;render();return;}
  if(d.opkit==="import"){opsKitImport();return;}});
document.addEventListener("input",e=>{const t=e.target;if(t.id!=="op-kitpaste")return;OPS.kitTxt=t.value;clearTimeout(OPS.kt);OPS.kt=setTimeout(()=>{OPS.kit=OPS.kitTxt.trim()?kitParse(OPS.kitTxt):null;if(OPS.kit)OPS.kit.kit=!!OPS.kitSet;render();},400);});
document.addEventListener("change",async e=>{const t=e.target;if(!t.closest||!t.closest("#view-ops"))return;
  if(t.id==="op-strip2"){OPS.strip2=t.checked;return;}
  if(t.id==="op-kitfile"){const f=t.files&&t.files[0];t.value="";if(f)opsKitFile(f);return;}
  if(t.dataset.opu){const k=t.dataset.opu,v=k==="who"?t.value.trim():Math.max(0,+t.value||0);await opsSaveOps({users:{...((S.ops||{}).users||{}),[k]:v}});return;}});

/* ---------- v88: 자동으로 준비해 둔 일 (주간 보고 · 이번 주 원고 · 순위 하락 · 연장 안내) + 수집 이상 · 자동 백업 ---------- */
const AP={tab:null,busy:false,prog:"",msg:""};
const APDAY=["일","월","화","수","목","금","토"];
function apLs(k,d){try{const v=localStorage.getItem("gs-ap-"+k);return v==null?d:JSON.parse(v);}catch(_){return d;}}
function apLsSet(k,v){try{localStorage.setItem("gs-ap-"+k,JSON.stringify(v));}catch(_){}}
function apDay(){const v=(S.report||{}).weekDay;return v==null?1:+v;}
function apKid(cid,kw){const n=nz(kw||"");const f=kwsOf(cid).find(([,k])=>nz(k.keyword)===n);return f?f[0]:null;}
/* 주간 보고: 최근 7일 동안 처음 확인된 우리 글(썸네일로 찾은 글 포함)의 키워드 */
function apWeekRows(){const from=shiftDay(today(),-6),out=[];
  for(const [cid,c] of sortedClients()){if(!active(c))continue;const ids=[];
    for(const p of S.posts.values()){if(!postOk(p)||p.clientId!==cid||!p.date||p.date<from)continue;const id=p.kwId&&kwsOf(cid).some(([i])=>i===p.kwId)?p.kwId:apKid(cid,p.keyword);if(id&&!ids.includes(id))ids.push(id);}
    if(ids.length)out.push({cid,c,ids});}
  return out.sort((a,b)=>b.ids.length-a.ids.length);}
function apRpText(cid,ids){const sv={...RP,picked:new Set(RP.picked)};apRpSet(cid,ids);const t=rpText();Object.assign(RP,sv);return t;}
function apRpSet(cid,ids){RP.tab="total";rpInit(cid);RP.picked=new Set(ids);RP.order=ids;RP.style="simple";RP.plus=true;RP.edited=false;RP.date=today();RP.paste=ids.map(id=>(K().get(id)||{}).keyword).filter(Boolean).join("\n");RP.pmsg=`최근 7일 새로 확인된 글의 키워드 ${ids.length}개를 골라 뒀어요.`;}
/* 이번 주 원고: 발행 일정표의 이번 주 키워드 */
function apWeekKws(){const out=[],seen=new Set(),w0=wkStart(today());
  for(const r of schedRows()){const w=r.weeks[0];if(!w||!w.n)continue;
    for(const kw of w.kw){const id=apKid(r.cid,kw);if(!id||seen.has(id))continue;seen.add(id);
      const d=[...(S.drafts||new Map()).entries()].filter(([,x])=>x.clientId===r.cid&&(x.kwId===id||nz(x.keyword)===nz(kw))&&ymd(new Date(x.at||0))>=w0).sort((a,b)=>(b[1].at||0)-(a[1].at||0))[0];
      out.push({cid:r.cid,c:r.c,id,kw,d});}}
  return out;}
/* 순위 하락: 3계단 넘게 떨어졌거나 순위 밖 */
function apDrops(){return movers().filter(m=>m.diff<=-3).sort((a,b)=>a.diff-b.diff);}
function apTops(k){const l=latest(k,"total"),tp=k.top&&k.top.total;return tp?tp.filter(e=>!e.ours&&e.title).slice(0,3).map(e=>{const t=String(e.title).replace(/\s+/g," ").trim();return t.length>34?t.slice(0,34)+"…":t;}):[];}
/* 연장 안내 문구 */
function apRenewText(x){const c=S.clients.get(x.clientId)||{},ks=kwsOf(x.clientId).filter(([,k])=>k.stage!=="보류");
  const ps=[...S.posts.values()].filter(p=>postOk(p)&&p.clientId===x.clientId&&p.date&&p.date>=(x.start||"")&&p.date<=(x.end||"9")),done=Math.max(x.done||0,ps.length);
  let on=0,t3=0,t10=0;const best=[];
  for(const [,k] of ks){const b=latest(k,"blog"),t=latest(k,"total"),rb=b&&b.r,rt=t&&t.r;if(rb!=null||rt!=null)on++;if(rt!=null&&rt<=3)t3++;if((rt!=null&&rt<=10)||(rb!=null&&rb<=10))t10++;
    const m=Math.min(rt??99,rb??99);if(m<99)best.push([m,k.keyword,rt!=null&&rt===m?"통합검색":"블로그탭"]);}
  best.sort((a,b)=>a[0]-b[0]);const f=s=>s?s.slice(2).replace(/-/g,"."):"";
  return `안녕하세요, ${c.name||""} 담당자님.
${f(x.start)} ~ ${f(x.end)} 계약 기간 블로그 운영 결과를 정리해 드려요.

· 발행: ${done}건${x.total?` (계약 ${x.total}건)`:""}
· 네이버에 노출된 키워드: ${on}개 / 등록 ${ks.length}개
· 통합검색 1~3위: ${t3}개 · 10위 안: ${t10}개
${best.length?`· 순위가 좋은 키워드: ${best.slice(0,3).map(b=>`${b[1]} ${b[2]} ${b[0]}위`).join(", ")}\n`:""}
${x.end<today()?`계약이 ${f(x.end)}에 끝났어요. 지금 순위를 이어가시려면 연장을 권해 드려요.`:`계약이 ${f(x.end)}에 끝나요. 지금 순위를 이어가려면 연장을 권해 드려요.`}
연장 기간과 건수는 편하게 말씀해 주시면 맞춰서 준비할게요. 감사합니다.`;}
/* 수집 이상 · 자동 백업 */
function healthLine(){const h=S.health;if(!h||!h.alert)return "";
  return `<div class="ap-alert"><b>⚠ 수집 이상 (${esc(shortDate(h.d||""))})</b><span>${esc((h.why||[]).join(" · "))}. 네이버 검색 화면이 바뀌었거나 막혔을 수 있어요. 못 읽은 키워드는 미노출로 적지 않고 다시 확인해요. 급하면 '오늘 순위 입력'에서 손으로 넣을 수 있어요.</span></div>`;}
function apAutoCard(){const a=S.autobak,h=S.health,dd=a&&a.d?daysAgo(a.d):null;
  return `<div class="panel"><div class="panel-h"><h2>자동 백업 · 수집 상태</h2><span class="sub">매일 아침 순위 확인 뒤 저절로 돼요</span></div><div class="panel-b"><div class="ap-auto">
    <div><div class="k">자동 백업</div>${a?`<div class="v ${dd>1?"bad":""}">${esc(shortDate(a.d))}</div><div class="s">${esc(a.rule||"")} · 보관 중 ${((a.kept||{}).daily||0)+((a.kept||{}).weekly||0)+((a.kept||{}).monthly||0)}개 · ${Math.round((a.bytes||0)/1e5)/10}MB</div><div class="s">프로젝트 파일 ${esc(a.file||"")}</div>`:`<div class="v">아직 없어요</div><div class="s">다음 아침 순위 확인 때 첫 자동 백업이 생겨요.</div>`}</div>
    <div><div class="k">수집 상태</div>${h?`<div class="v ${h.alert?"bad":"ok"}">${h.alert?"이상 있음":"정상"}</div><div class="s">${esc(shortDate(h.d||""))} · 키워드 ${Math.round((h.checked||0)/2)}개 · 못 읽은 곳 ${h.empty||0}곳 · 경로 ${esc(h.route||"PC 검색 화면")}</div>${h.alert?`<div class="s">${esc((h.why||[]).join(" · "))}</div>`:""}`:`<div class="v">점검 전</div><div class="s">다음 순위 확인부터 결과가 떠요.</div>`}</div>
  </div><p class="hint" style="margin-top:10px">자동 백업 파일은 이 순위판의 '백업 파일 열기'로 그대로 열고 되살릴 수 있어요. 수집 이상이면 화면 맨 위에 빨간 알림이 떠요.</p></div></div>`;}
/* 대시보드 패널 */
function apPanel(){if(SNAP)return "";
  const wr=apWeekRows(),wk=apWeekKws(),dr=apDrops(),rn=renewList(),day=apDay(),isDay=new Date().getDay()===day;
  const T=[["report","주간 보고",wr.length,"곳"],["draft","이번 주 원고",wk.length,"개"],["drop","순위 하락",dr.length,"개"],["renew","연장 안내",rn.length,"건"]];
  if(!AP.tab)AP.tab=isDay&&wr.length?"report":dr.length?"drop":rn.length?"renew":"report";
  let body="";
  if(AP.tab==="report"){body=`<div class="ap-top"><span>매주 <select id="ap-day" aria-label="보고 요일">${APDAY.map((d,i)=>`<option value="${i}" ${i===day?"selected":""}>${d}요일</option>`).join("")}</select> 아침에 보내는 걸로 맞춰 둘게요.${isDay?` <b class="ap-today">오늘이 보고하는 날이에요</b>`:""}</span><span class="hint">최근 7일 새로 확인된 글로 업체마다 보고 문구를 만들어 뒀어요.</span></div>`+
    (wr.length?`<div class="ap-list">${wr.map(r=>{const tx=apRpText(r.cid,r.ids);return `<div class="ap-row"><div class="ap-main"><b>${esc(r.c.name)}</b><span class="hint">키워드 ${r.ids.length}개 · ${esc(r.ids.slice(0,3).map(id=>(K().get(id)||{}).keyword).join(", "))}${r.ids.length>3?" 외":""}</span><pre class="ap-pre">${esc(tx.split("\n").slice(0,7).join("\n"))}${tx.split("\n").length>7?"\n…":""}</pre></div><div class="ap-act"><button class="btn small primary" data-aprp="both" data-cid="${esc(r.cid)}">문구 복사 + 캡처</button><button class="btn small" data-aprp="copy" data-cid="${esc(r.cid)}">문구만 복사</button><button class="btn small ghost" data-aprp="open" data-cid="${esc(r.cid)}">고쳐서 보내기</button></div></div>`;}).join("")}</div>`:`<p class="empty-mini">최근 7일 새로 확인된 글이 없어요.</p>`);}
  if(AP.tab==="draft"){const by=new Map();for(const x of wk){if(!by.has(x.cid))by.set(x.cid,[]);by.get(x.cid).push(x);}
    const need=wk.filter(x=>!x.d||x.d[1].state==="failed").length,auto=apLs("autodr",false);
    body=`<div class="ap-top"><span>발행 일정표의 이번 주 발행 ${schedRows().reduce((a,r)=>a+(r.weeks[0]?r.weeks[0].n:0),0)}건에 쓸 키워드 ${wk.length}개예요. 제목 후보와 썸네일은 바로 쓸 수 있게 준비돼 있어요.</span><span class="row"><label class="chk"><input type="checkbox" id="ap-autodr" ${auto?"checked":""}>${APDAY[day]}요일마다 원고 초안도 자동으로 쓰기</label><button class="btn small primary" data-apdr="all" ${need&&!AP.busy&&canWrite?"":"disabled"}>${AP.busy?esc(AP.prog||"쓰는 중…"):`원고 초안 ${Math.min(need,20)}개 쓰기`}</button></span></div>${AP.msg?`<p class="hint">${esc(AP.msg)}</p>`:""}`+
      (wk.length?`<div class="ap-list">${[...by.entries()].map(([cid,xs])=>{const c=S.clients.get(cid)||{};const th=thumbsOf(cid).length;
        return `<div class="ap-row"><div class="ap-main"><b>${esc(c.name||"")}</b><span class="hint">이번 주 ${xs.length}개</span><ul class="ap-kw">${xs.map(x=>{const st=x.d?x.d[1].state:"";const tis=titleIdeas(cid,x.kw),ti=tis[hash(String(x.id))%Math.max(1,tis.length)]||"";
          return `<li><button class="lnk" data-apkw="${esc(x.id)}">${esc(x.kw)}</button><span class="hint">${esc(ti)}</span>${st==="done"?`<button class="pill t-good plain" data-apopen="${esc(x.d[0])}">초안 있음</button>`:st==="writing"?`<span class="pill t-info plain">쓰는 중</span>`:st==="requested"?`<span class="pill t-info plain">Claude에게 맡김</span>`:`<button class="btn small" data-apdr="one" data-cid="${esc(cid)}" data-kid="${esc(x.id)}" ${AP.busy||!canWrite?"disabled":""}>초안 쓰기</button>`}</li>`;}).join("")}</ul></div>
          <div class="ap-act">${th?`<button class="btn small" data-apth="${esc(cid)}" data-ids="${esc(xs.map(x=>x.id).join(","))}">썸네일 ${xs.length}장 받기</button>`:`<span class="hint">썸네일 틀이 없어요</span>`}</div></div>`;}).join("")}</div>`:`<p class="empty-mini">이번 주 발행할 키워드가 없어요. 계약 관리에 진행 중 계약이 있어야 일정이 잡혀요.</p>`);}
  if(AP.tab==="drop"){body=`<div class="ap-top"><span>지난 확인보다 3계단 넘게 떨어졌거나 순위 밖으로 나간 키워드예요. 상위 글 제목을 참고해서 다시 쓸 원고를 바로 만들 수 있어요.</span></div>`+
    (dr.length?`<div class="ap-list">${dr.slice(0,20).map(m=>{const tops=apTops(m.k);const d=drList(m.k.clientId).find(([,x])=>(x.kwId===m.id)&&x.why==="drop"&&ymd(new Date(x.at||0))>=shiftDay(today(),-7));
      return `<div class="ap-row"><div class="ap-main"><b>${esc(m.c.name)} · <button class="lnk" data-apkw="${esc(m.id)}">${esc(m.k.keyword)}</button></b><span class="hint">${m.p.r==null?"미노출":m.p.r+"위"} → <b class="ap-bad">${m.l.r==null?"순위 밖":m.l.r+"위"}</b> (${esc(shortDate(m.l.d))})</span>${tops.length?`<span class="hint">지금 위에 있는 글: ${esc(tops.join(" / "))}</span>`:""}</div>
        <div class="ap-act">${d?`<button class="btn small" data-apopen="${esc(d[0])}">${d[1].state==="done"?"다시 쓴 원고 보기":"쓰는 중"}</button>`:`<button class="btn small primary" data-apdr="drop" data-cid="${esc(m.k.clientId)}" data-kid="${esc(m.id)}" ${AP.busy||!canWrite?"disabled":""}>다시 쓸 원고 쓰기</button>`}</div></div>`;}).join("")}</div>`:`<p class="empty-mini">크게 떨어진 키워드가 없어요.</p>`);}
  if(AP.tab==="renew"){body=`<div class="ap-top"><span>종료 2주 전후 계약이에요. 업체에 보낼 성과 요약과 연장 안내 문구를 만들어 뒀어요.</span></div>`+
    (rn.length?`<div class="ap-list">${rn.map(([id,x,dd])=>{const c=S.clients.get(x.clientId)||{};const tx=apRenewText(x);return `<div class="ap-row"><div class="ap-main"><b>${esc(c.name||"")}</b><span class="hint">${esc(x.end)} 종료 · ${dd===0?"오늘":dd>0?dd+"일 남음":(-dd)+"일 지남"}</span><pre class="ap-pre">${esc(tx)}</pre></div><div class="ap-act"><button class="btn small primary" data-aprenew="${esc(id)}">안내 문구 복사</button><button class="btn small ghost" data-renew="${esc(id)}">연장 계약 넣기</button></div></div>`;}).join("")}</div>`:`<p class="empty-mini">연장 확인할 계약이 없어요.</p>`);}
  return `<div class="panel ap"><div class="panel-h"><h2>자동으로 준비해 둔 일</h2><span class="sub">순위 확인이 끝나면 저절로 바뀌어요</span></div>
    <div class="ap-tabs" role="tablist">${T.map(([k,l,n,u])=>`<button role="tab" data-aptab="${k}" aria-selected="${AP.tab===k}">${l}<span>${n}${u}</span></button>`).join("")}</div>
    <div class="panel-b">${body}</div></div>`;}
/* 원고 초안 (한 개씩, 실패하면 모아서 Claude에게 한 번에 맡김) */
function apPj(t){t=String(t||"").replace(/^[\s\S]*?```(?:json)?/,"").replace(/```[\s\S]*$/,"");const a=t.indexOf("{"),b=t.lastIndexOf("}");return JSON.parse(t.slice(a,b+1));}
function apNote(why,k){if(why!=="drop")return "";const l=latest(k,"total"),p=prevOf(k,"total"),tops=apTops(k);
  return `이 키워드는 통합검색 순위가 ${p&&p.r!=null?p.r+"위":"미노출"}에서 ${l&&l.r!=null?l.r+"위":"순위 밖"}으로 떨어져서 새로 쓰는 글이에요. 지금 위에 있는 글${tops.length?`(${tops.join(" / ")})`:""}과 제목·소제목이 겹치지 않게, 읽는 사람이 먼저 궁금해할 질문으로 시작하는 새 각도로 써 주세요.`;}
async function apDraftOne(cid,kid,why,{silent}={}){const c=S.clients.get(cid),k=K().get(kid);if(!c||!k)return {id:null,code:"skip"};
  const id="d"+Date.now().toString(36)+Math.random().toString(36).slice(2,5);
  if(!await write(()=>db.collection("drafts").doc(id).set({clientId:cid,keyword:k.keyword,kwId:kid,planId:"",len:1800,state:"writing",at:Date.now(),title:"",body:"",tags:[],why:why||"week"})))return {id:null,code:"write"};
  try{if(!sampleFn)throw {code:"no_sample"};const note=apNote(why,k);let prompt=drPrompt(c,k.keyword,null,1800);if(note)prompt=prompt.replace("\n규칙:","\n추가 요청: "+note+"\n\n규칙:");
    let r;try{r=await sampleFn.json(prompt,{modelTier:"complex"});}catch(e){if(e&&e.code==="invalid_json"&&e.text)r=apPj(e.text);else throw e;}
    const body=String(r&&r.body||"").replace(/\\n/g,"\n").trim();if(!body)throw {code:"empty"};
    await write(()=>db.collection("drafts").doc(id).update({state:"done",title:String(r.title||""),body,tags:(Array.isArray(r.tags)?r.tags:[]).map(x=>String(x).replace(/^#/,"")).slice(0,15),at:Date.now()}));return {id,code:"ok"};}
  catch(e){return {id,code:(e&&e.code)||"error",cid,kw:k.keyword};}}
async function apHand(fails,code){if(!fails.length)return false;let ok=false;
  if(commentsNs)try{if(await commentsNs.canSendToClaude()==="available"){const el=document.querySelector(".ap")||document.body;
    await commentsNs.sendToClaude({anchor:await commentsNs.anchorFor(el),text:`[원고 일괄 요청] 원고 ${fails.length}개를 채워 주세요: ${fails.map(f=>`drafts/${f.id} (${(S.clients.get(f.cid)||{}).name||f.cid} / ${f.kw}${f.why==="drop"?" / 순위 하락 다시 쓰기":""})`).join(", ")} (화면 오류: ${code})`});ok=true;}}catch(_){}
  for(const f of fails)await write(()=>db.collection("drafts").doc(f.id).update({state:ok?"requested":"failed",err:code}));return ok;}
async function apDraftRun(list,why){if(AP.busy||!canWrite||!list.length)return;AP.busy=true;AP.msg="";const fails=[];let done=0,stopCode="";
  try{for(let i=0;i<list.length;i++){AP.prog=`쓰는 중 ${i+1} / ${list.length}`;render();const [cid,kid]=list[i];
      if(stopCode){const k=K().get(kid);const id="d"+Date.now().toString(36)+Math.random().toString(36).slice(2,5);if(k&&await write(()=>db.collection("drafts").doc(id).set({clientId:cid,keyword:k.keyword,kwId:kid,planId:"",len:1800,state:"writing",at:Date.now(),title:"",body:"",tags:[],why:why||"week"})))fails.push({id,cid,kw:k.keyword,why});continue;}
      const r=await apDraftOne(cid,kid,why);if(r.code==="ok")done++;else if(r.id){fails.push({id:r.id,cid,kw:r.kw,why});if(["no_sample","not_granted","rate_limited","unavailable"].includes(r.code)||fails.length>=2)stopCode=r.code;}}
    let handed=false;if(fails.length)handed=await apHand(fails,stopCode||"error");
    AP.msg=`${done?`초안 ${done}개를 썼어요. `:""}${fails.length?(handed?`${fails.length}개는 Claude에게 맡겼어요. 몇 분 뒤 저절로 채워져요.`:`${fails.length}개는 쓰지 못했어요. 다시 눌러 주세요.`):""}`;
}
  finally{AP.busy=false;AP.prog="";render();}}
async function apAutoDraft(){if(SNAP||!canWrite||AP.busy||!apLs("autodr",false))return;const t=today(),wk=wkStart(t);if(new Date().getDay()!==apDay()||apLs("drdone","")===wk)return;
  const list=apWeekKws().filter(x=>!x.d).slice(0,20).map(x=>[x.cid,x.id]);apLsSet("drdone",wk);if(list.length)apDraftRun(list,"week");}
document.addEventListener("click",async e=>{const b=e.target.closest&&e.target.closest("[data-aptab],[data-aprp],[data-apdr],[data-apth],[data-apkw],[data-apopen],[data-aprenew]");if(!b)return;const d=b.dataset;
  if(d.aptab){AP.tab=d.aptab;render();return;}
  if(d.apkw){kwOpen(d.apkw);return;}
  if(d.apopen){const x=S.drafts&&S.drafts.get(d.apopen);if(x){DR.cid=x.clientId;DR.id=d.apopen;DR.built="";go("draft");}return;}
  if(d.aprenew){const x=S.contracts.get(d.aprenew);if(x){await copyText(apRenewText(x),"연장 안내 문구를 복사했어요");}return;}
  if(d.aprp){const r=apWeekRows().find(x=>x.cid===d.cid);if(!r)return;apRpSet(r.cid,r.ids);
    if(d.aprp==="open"){go("report");return;}
    const txt=rpText();
    if(d.aprp==="copy"){await copyText(txt,"보고 문구를 복사했어요");useLog("report",1);return;}
    if(d.aprp==="both"){try{await navigator.clipboard.writeText(txt);}catch(_){}useLog("report",1);const n=await rpZip();if(n)toast(`문구를 복사하고 캡처 ${n}장을 받았어요`);return;}}
  if(d.apth){const tl=thumbsOf(d.apth);if(!tl.length){toast("이 업체는 썸네일 틀이 없어요");return;}TH.cid=d.apth;TH.tid=tl[0][0];TH.texts={};await thDownload(d.ids.split(",").filter(Boolean));return;}
  if(d.apdr==="one"||d.apdr==="drop"){await apDraftRun([[d.cid,d.kid]],d.apdr==="drop"?"drop":"week");return;}
  if(d.apdr==="all"){const list=apWeekKws().filter(x=>!x.d||x.d[1].state==="failed").slice(0,20).map(x=>[x.cid,x.id]);await apDraftRun(list,"week");return;}});
document.addEventListener("change",async e=>{const t=e.target;
  if(t.id==="ap-day"){const v=+t.value;if(canWrite)await write(()=>db.doc("settings/report").set({...(S.report||{}),weekDay:v}),`매주 ${APDAY[v]}요일로 맞췄어요`);else{S.report={...(S.report||{}),weekDay:v};render();}return;}
  if(t.id==="ap-autodr"){apLsSet("autodr",t.checked);toast(t.checked?`${APDAY[apDay()]}요일 아침 처음 열 때 원고 초안을 자동으로 써요`:"자동 원고 쓰기를 껐어요");return;}});

})();
</script>

</body></html>
~~~~
