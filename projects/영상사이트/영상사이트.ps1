# 영상 사이트: 순위판 '영상 만들기' 메뉴가 띄우는 화면 (http://127.0.0.1:8787)
# 같은 폴더의 키.txt(슈퍼쇼츠 API 키)를 그대로 써서 대본 -> 쇼츠 영상을 만들고, 완성영상 폴더에 저장합니다.
# 처음 한 번: 이 파일을 오른쪽 클릭 -> PowerShell에서 실행 (또는 영상사이트.bat 더블클릭)
#   -> 컴퓨터를 켤 때 자동으로 켜지게 등록하고, 화면 없이 뒤에서 켜 둡니다.
param([switch]$Serve)

# ===== 바꿔도 되는 설정 =====
$Template   = ""           # 콘텐츠 디자인 ID (비워 두면 슈퍼쇼츠 계정 기본값)
$Intro      = ""           # 인트로 디자인 ID (비워 두면 인트로 없음)
$PlanningMode = "auto"     # auto: 슈퍼쇼츠가 대본에 맞는 사진/영상을 직접 찾아 구성
# ===========================

$ErrorActionPreference = "Stop"
try { [Console]::OutputEncoding = [Text.Encoding]::UTF8 } catch {}
try { [Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12 } catch {}
$Port = 8787
if ($env:GS_VIDEO_PORT) { $Port = [int]$env:GS_VIDEO_PORT }
$Here = Split-Path -Parent $MyInvocation.MyCommand.Path
$Base = "https://www.supershorts.co.kr/api/business"
if ($env:GS_SS_BASE) { $Base = $env:GS_SS_BASE }
$KeyFile = Join-Path $Here "키.txt"
$OutDir = Join-Path $Here "완성영상"
$LogFile = Join-Path $Here "영상기록.json"
$IsWin = ($env:OS -eq "Windows_NT")
$Url = "http://127.0.0.1:$Port/"
$Utf8 = New-Object Text.UTF8Encoding($false)

function Test-Running {
  try {
    $c = New-Object Net.Sockets.TcpClient
    $c.Connect("127.0.0.1", $Port)
    $c.Close()
    return $true
  } catch { return $false }
}

# ---------- 실행 (등록 + 뒤에서 켜기) ----------
if (-not $Serve) {
  Write-Host "=== 영상 사이트 켜기 ===" -ForegroundColor Cyan
  if (-not (Test-Path $KeyFile)) { Write-Host "키.txt가 없어요. 화면에서 슈퍼쇼츠 키를 한 번 넣어 주세요." -ForegroundColor Yellow }
  $self = $MyInvocation.MyCommand.Path
  if ($IsWin) {
    $startup = [Environment]::GetFolderPath("Startup")
    $vbs = Join-Path $startup "금솔_영상사이트.vbs"
    $cmd = 'powershell.exe -NoProfile -WindowStyle Hidden -ExecutionPolicy Bypass -File "' + $self + '" -Serve'
    $vbsText = 'CreateObject("WScript.Shell").Run "' + $cmd.Replace('"', '""') + '", 0, False'
    [IO.File]::WriteAllText($vbs, $vbsText, [Text.Encoding]::Unicode)
    Write-Host "컴퓨터를 켤 때 자동으로 켜지게 등록했어요." -ForegroundColor Green
    if (-not (Test-Running)) { Start-Process "wscript.exe" -ArgumentList ('"' + $vbs + '"') }
  } else {
    if (-not (Test-Running)) { Start-Process "pwsh" -ArgumentList @("-NoProfile", "-File", $self, "-Serve") }
  }
  $ok = $false
  for ($i = 0; $i -lt 20; $i++) { if (Test-Running) { $ok = $true; break }; Start-Sleep -Milliseconds 500 }
  if ($ok) {
    Write-Host "영상 사이트가 켜졌어요: $Url" -ForegroundColor Green
    Write-Host "순위판 '영상 만들기' 메뉴에서 바로 쓰면 돼요. 이 창은 닫아도 돼요."
    if ($IsWin) { Start-Process $Url }
  } else {
    Write-Host "영상 사이트를 켜지 못했어요. 이 창을 캡처해서 Claude에게 보내 주세요." -ForegroundColor Red
  }
  Start-Sleep -Seconds 6
  exit 0
}

# ---------- 서버 ----------
if (-not (Test-Path $OutDir)) { New-Item -ItemType Directory -Path $OutDir | Out-Null }

function Get-Key {
  if (Test-Path $KeyFile) { return ([IO.File]::ReadAllText($KeyFile, [Text.Encoding]::UTF8)).Trim([char]0xFEFF, " ", "`r", "`n", "`t") }
  return ""
}
function Load-Log {
  if (-not (Test-Path $LogFile)) { return @() }
  $t = [IO.File]::ReadAllText($LogFile, [Text.Encoding]::UTF8).Trim([char]0xFEFF)
  if (-not $t.Trim()) { return @() }
  return @((ConvertFrom-Json $t) | ForEach-Object { $_ })
}
function Save-Log($list) {
  [IO.File]::WriteAllText($LogFile, (ConvertTo-Json -InputObject @($list) -Depth 6), $Utf8)
}
function SetP($o, $n, $v) { $o | Add-Member -NotePropertyName $n -NotePropertyValue $v -Force }
function J($o) { return $Utf8.GetBytes((ConvertTo-Json -InputObject $o -Depth 6 -Compress)) }

function Read-ErrorBody($err) {
  if ($err.ErrorDetails -and $err.ErrorDetails.Message) { return $err.ErrorDetails.Message }
  try {
    $resp = $err.Exception.Response
    if ($resp) { $r = New-Object IO.StreamReader($resp.GetResponseStream(), [Text.Encoding]::UTF8); return $r.ReadToEnd() }
  } catch {}
  return $err.Exception.Message
}
function Explain($err) {
  $code = $null
  try { $code = [int]$err.Exception.Response.StatusCode } catch {}
  $why = switch ($code) {
    401 { "API 키가 틀렸거나 삭제된 키예요. 아래 '키 바꾸기'에서 새 키를 넣어 주세요." }
    403 { "슈퍼쇼츠 맥스 구독이 활성 상태인지 확인해 주세요." }
    400 { "입력값이나 남은 크레딧을 확인해 주세요." }
    422 { "입력값이나 남은 크레딧을 확인해 주세요." }
    429 { "요청이 너무 많아요. 잠시 후 다시 눌러 주세요." }
    default { "슈퍼쇼츠 서버에 연결하지 못했어요. 인터넷 연결을 확인해 주세요." }
  }
  $body = Read-ErrorBody $err
  if ($body -and $body.Length -gt 300) { $body = $body.Substring(0, 300) }
  return "$why ($code $body)"
}
function Call($method, $path, $bodyObj, $extra) {
  $headers = @{ "Authorization" = "Bearer " + (Get-Key) }
  if ($extra) { foreach ($k in $extra.Keys) { $headers[$k] = $extra[$k] } }
  if ($bodyObj) {
    $bytes = $Utf8.GetBytes(($bodyObj | ConvertTo-Json -Depth 5 -Compress))
    return Invoke-RestMethod -Method $method -Uri ($Base + $path) -Headers $headers -ContentType "application/json; charset=utf-8" -Body $bytes
  }
  return Invoke-RestMethod -Method $method -Uri ($Base + $path) -Headers $headers
}
function Safe-Name($s) {
  $s = [string]$s
  foreach ($c in [IO.Path]::GetInvalidFileNameChars()) { $s = $s.Replace([string]$c, "") }
  $s = ($s -replace "\s+", "")
  if ($s.Length -gt 30) { $s = $s.Substring(0, 30) }
  return $s
}

function Make-Video($q) {
  if (-not (Get-Key)) { return @{ ok = $false; error = "키.txt가 없어요. 아래 '키 넣기'에서 슈퍼쇼츠 키를 넣어 주세요." } }
  $text = ([string]$q.text).Trim()
  if (-not $text) { return @{ ok = $false; error = "대본을 넣어 주세요." } }
  $voice = [string]$q.voice; if (-not $voice) { $voice = "doyun" }
  $len = [string]$q.length; if ($len -ne "longform") { $len = "shortform" }
  $body = [ordered]@{ sourceText = $text; planningMode = $PlanningMode; variantCount = 1; lengthMode = $len; voice = $voice }
  if ($Template) { $body.contentTemplateId = $Template }
  if ($Intro) { $body.introEnabled = $true; $body.introTemplateId = $Intro }
  try {
    $res = Call "POST" "/jobs" $body @{ "Idempotency-Key" = [guid]::NewGuid().ToString() }
  } catch { return @{ ok = $false; error = (Explain $_) } }
  $rec = [pscustomobject]@{
    id = [string]$res.job_id; client = [string]$q.client; kw = [string]$q.kw; voice = $voice; length = $len
    text = $text; status = "queued"; files = @(); at = (Get-Date).ToString("yyyy-MM-dd HH:mm"); reserved = $res.reserved_credits; credits = $null; error = ""
  }
  $log = @(Load-Log); $log = @($rec) + $log; Save-Log $log
  return @{ ok = $true; job = $rec }
}

function Check-Job($id) {
  $log = @(Load-Log)
  $rec = $log | Where-Object { $_.id -eq $id } | Select-Object -First 1
  if (-not $rec) { return @{ ok = $false; error = "작업을 찾지 못했어요." } }
  if ($rec.status -eq "completed" -or $rec.status -eq "failed") { return @{ ok = $true; job = $rec } }
  try { $st = Call "GET" "/jobs/$id" $null $null } catch { return @{ ok = $false; error = (Explain $_); job = $rec } }
  if ($st.status -eq "completed") {
    $stamp = Get-Date -Format "yyyyMMdd_HHmm"
    $nm = @((Safe-Name $rec.client), (Safe-Name $rec.kw)) | Where-Object { $_ }
    $stem = (($nm + @($stamp)) -join "_")
    $files = @(); $i = 0
    $outs = @($st.result.outputs)
    foreach ($o in $outs) {
      $i++
      $name = if ($outs.Count -gt 1) { "${stem}_$i.mp4" } else { "$stem.mp4" }
      try { Invoke-WebRequest -Uri $o.outputUrl -OutFile (Join-Path $OutDir $name) -UseBasicParsing }
      catch { return @{ ok = $false; error = "영상을 내려받지 못했어요. 잠시 후 다시 확인할게요. (" + $_.Exception.Message + ")"; job = $rec } }
      $files += $name
    }
    SetP $rec "status" "completed"; SetP $rec "files" $files; SetP $rec "credits" $st.settled_credits
  } elseif ($st.status -eq "failed") {
    SetP $rec "status" "failed"; SetP $rec "error" ("슈퍼쇼츠에서 영상 만들기에 실패했어요. 크레딧은 돌려받아요. " + ($st.error | ConvertTo-Json -Compress))
  } else {
    SetP $rec "status" ([string]$st.status)
  }
  Save-Log $log
  return @{ ok = $true; job = $rec }
}

# ---------- HTTP ----------
$Reasons = @{ 200 = "OK"; 206 = "Partial Content"; 400 = "Bad Request"; 403 = "Forbidden"; 404 = "Not Found"; 416 = "Range Not Satisfiable"; 500 = "Internal Server Error" }
function Send-Head($s, [int]$code, [string]$type, [long]$len, $extra) {
  $h = "HTTP/1.1 $code " + $Reasons[$code] + "`r`nContent-Type: $type`r`nContent-Length: $len`r`nConnection: close`r`nCache-Control: no-store`r`n"
  if ($extra) { foreach ($k in $extra.Keys) { $h += "${k}: " + $extra[$k] + "`r`n" } }
  $b = [Text.Encoding]::ASCII.GetBytes($h + "`r`n")
  $s.Write($b, 0, $b.Length)
}
function Send($s, [int]$code, [string]$type, [byte[]]$body) {
  Send-Head $s $code $type $body.Length $null
  if ($body.Length) { $s.Write($body, 0, $body.Length) }
}
function Send-File($s, $path, $range, $download) {
  $fs = [IO.File]::OpenRead($path)
  try {
    $size = $fs.Length; $start = 0; $end = $size - 1; $code = 200
    $extra = @{ "Accept-Ranges" = "bytes" }
    if ($download) { $extra["Content-Disposition"] = "attachment; filename*=UTF-8''" + [Uri]::EscapeDataString([IO.Path]::GetFileName($path)) }
    if ($range -match "bytes=(\d*)-(\d*)") {
      if ($Matches[1]) { $start = [long]$Matches[1]; if ($Matches[2]) { $end = [long]$Matches[2] } }
      elseif ($Matches[2]) { $start = [Math]::Max(0, $size - [long]$Matches[2]) }
      if ($start -ge $size) { Send-Head $s 416 "text/plain" 0 @{ "Content-Range" = "bytes */$size" }; return }
      $end = [Math]::Min($end, [Math]::Min($size - 1, $start + 4MB - 1))
      $code = 206; $extra["Content-Range"] = "bytes $start-$end/$size"
    }
    $len = $end - $start + 1
    Send-Head $s $code "video/mp4" $len $extra
    $fs.Position = $start
    $buf = New-Object byte[] 262144
    $left = $len
    while ($left -gt 0) {
      $n = $fs.Read($buf, 0, [int][Math]::Min($buf.Length, $left))
      if ($n -le 0) { break }
      $s.Write($buf, 0, $n); $left -= $n
    }
  } finally { $fs.Close() }
}
function Parse-Query($qs) {
  $q = @{}
  if (-not $qs) { return $q }
  foreach ($p in $qs.Split("&")) {
    if (-not $p) { continue }
    $kv = $p.Split("=", 2)
    $k = [Uri]::UnescapeDataString($kv[0].Replace("+", " "))
    $v = if ($kv.Count -gt 1) { [Uri]::UnescapeDataString($kv[1].Replace("+", " ")) } else { "" }
    $q[$k] = $v
  }
  return $q
}
function Read-Request($s) {
  $buf = New-Object byte[] 65536
  $ms = New-Object IO.MemoryStream
  $he = -1
  while ($he -lt 0) {
    $n = $s.Read($buf, 0, $buf.Length)
    if ($n -le 0) { return $null }
    $ms.Write($buf, 0, $n)
    $he = [Text.Encoding]::ASCII.GetString($ms.ToArray()).IndexOf("`r`n`r`n")
    if ($he -lt 0 -and $ms.Length -gt 65536) { return $null }
  }
  $all = $ms.ToArray()
  $lines = [Text.Encoding]::ASCII.GetString($all, 0, $he).Split("`n")
  $first = $lines[0].Trim().Split(" ")
  $h = @{}
  foreach ($l in $lines[1..($lines.Count)]) { if ($l -and $l.Contains(":")) { $i = $l.IndexOf(":"); $h[$l.Substring(0, $i).Trim().ToLower()] = $l.Substring($i + 1).Trim() } }
  $len = 0; if ($h["content-length"]) { $len = [int]$h["content-length"] }
  if ($len -gt 2MB) { return $null }
  $body = New-Object IO.MemoryStream
  $have = $all.Length - ($he + 4)
  if ($have -gt 0) { $body.Write($all, $he + 4, $have) }
  while ($body.Length -lt $len) {
    $n = $s.Read($buf, 0, $buf.Length)
    if ($n -le 0) { break }
    $body.Write($buf, 0, $n)
  }
  $target = $first[1]; $path = $target; $qs = ""
  $qi = $target.IndexOf("?"); if ($qi -ge 0) { $path = $target.Substring(0, $qi); $qs = $target.Substring($qi + 1) }
  return @{ method = $first[0]; path = $path; query = (Parse-Query $qs); headers = $h; body = $Utf8.GetString($body.ToArray()) }
}

$Page = @'
<!doctype html><html lang="ko"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>영상 만들기</title>
<style>
:root{--bg:#f3f5f2;--card:#fff;--line:#dfe5dc;--fg:#17211b;--muted:#65736a;--accent:#1d6b48;--soft:#e2efe7;--bad:#b83a2e;--badbg:#fbe3df;--warn:#9a6700;--warnbg:#fbf0d2}
*{box-sizing:border-box}body{margin:0;background:var(--bg);color:var(--fg);font:15px/1.55 "Malgun Gothic","Apple SD Gothic Neo",system-ui,sans-serif}
.wrap{max-width:1080px;margin:0 auto;padding:18px 16px 40px;display:flex;flex-direction:column;gap:14px}
.card{background:var(--card);border:1px solid var(--line);border-radius:14px;padding:16px 18px}
h1{font-size:21px;margin:0}h2{font-size:16px;margin:0 0 10px}.muted{color:var(--muted);font-size:13px}
.grid{display:grid;grid-template-columns:1fr 1fr 150px 130px;gap:10px}@media(max-width:760px){.grid{grid-template-columns:1fr 1fr}}
label{display:flex;flex-direction:column;gap:4px;font-size:12.5px;color:var(--muted);font-weight:600}
input,select,textarea{font:inherit;color:var(--fg);border:1px solid #cdd5c9;border-radius:9px;padding:8px 10px;background:#fff;width:100%}
textarea{min-height:190px;resize:vertical;line-height:1.6}
.row{display:flex;gap:8px;align-items:center;flex-wrap:wrap}
.btn{border:1px solid #cdd5c9;background:#fff;border-radius:9px;padding:9px 16px;font-weight:700;cursor:pointer;font:inherit;font-weight:700;text-decoration:none;color:var(--fg);display:inline-block}
.btn.primary{background:var(--accent);border-color:var(--accent);color:#fff}.btn:disabled{opacity:.5;cursor:default}.btn.small{padding:5px 10px;font-size:13px}
.msg{border-radius:10px;padding:10px 12px;font-size:14px}.msg.err{background:var(--badbg);color:var(--bad)}.msg.warn{background:var(--warnbg);color:var(--warn)}.msg.ok{background:var(--soft);color:var(--accent)}
.list{display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:12px}
.it{border:1px solid var(--line);border-radius:12px;padding:10px;display:flex;flex-direction:column;gap:6px}
.it video{width:100%;aspect-ratio:9/16;background:#000;border-radius:8px}
.it .t{font-weight:700}.pill{display:inline-block;font-size:12px;font-weight:700;border-radius:99px;padding:1px 9px;background:var(--soft);color:var(--accent)}
.pill.run{background:var(--warnbg);color:var(--warn)}.pill.bad{background:var(--badbg);color:var(--bad)}
.ph{aspect-ratio:9/16;border-radius:8px;background:repeating-linear-gradient(45deg,#eef1ec,#eef1ec 10px,#e5eae2 10px,#e5eae2 20px);display:grid;place-items:center;color:var(--muted);font-size:13px;text-align:center;padding:10px}
</style></head><body><div class="wrap">
<div class="card"><h1>쇼츠 영상 만들기</h1><div class="muted">대본을 넣고 [영상 만들기]를 누르면 슈퍼쇼츠가 사진·영상·목소리를 붙여 쇼츠를 만들어요. 다 되면 아래에 바로 나오고, 컴퓨터의 <b>슈퍼쇼츠_영상만들기\완성영상</b> 폴더에도 저장돼요.</div></div>
<div id="keybox"></div>
<div class="card">
  <div class="grid">
    <label>업체<input id="client" placeholder="예: 수월한의원"></label>
    <label>키워드<input id="kw" placeholder="예: 시흥교통사고한의원"></label>
    <label>목소리<select id="voice">
      <option value="doyun">도윤 (남)</option><option value="seojun">서준 (남)</option><option value="hajun">하준 (남)</option><option value="jihoon">지훈 (남)</option><option value="daon">다온</option>
      <option value="harin">하린 (여)</option><option value="ina">이나 (여)</option><option value="seoa">서아 (여)</option><option value="yuna">유나 (여)</option><option value="dahae">다해 (여)</option><option value="jia">지아 (여)</option>
    </select></label>
    <label>길이<select id="length"><option value="shortform">쇼츠 (세로)</option><option value="longform">긴 영상</option></select></label>
  </div>
  <label style="margin-top:12px">대본 <span id="cnt" style="font-weight:400"></span><textarea id="text" placeholder="한 줄에 한 문장씩 적어 주세요. 30초 안팎이면 5~7줄이 알맞아요."></textarea></label>
  <div class="row" style="margin-top:10px;justify-content:space-between">
    <div class="row"><button class="btn small" id="sample">예시 대본 넣기</button><span class="muted">크레딧: 30초 이하 1개, 31~60초 2개 · 의료 광고는 '최고·완치·후기' 같은 표현을 빼 주세요</span></div>
    <button class="btn primary" id="go">영상 만들기</button>
  </div>
  <div id="msg" style="margin-top:10px"></div>
</div>
<div class="card"><div class="row" style="justify-content:space-between"><h2>만든 영상</h2><button class="btn small" id="folder">폴더 열기</button></div><div id="list" class="list"></div></div>
</div>
<script>
const $=id=>document.getElementById(id);
const P=new URLSearchParams(location.search);
$("client").value=P.get("client")||"";$("kw").value=P.get("kw")||"";
try{const v=localStorage.getItem("gs-v-voice");if(v)$("voice").value=v;}catch(e){}
const esc=s=>String(s==null?"":s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
function msg(t,k){$("msg").innerHTML=t?`<div class="msg ${k||"ok"}">${t}</div>`:"";}
function cnt(){const n=$("text").value.replace(/\s/g,"").length;$("cnt").textContent=n?`(${n}자)`:"";}
$("text").addEventListener("input",cnt);
async function api(p,b){const r=await fetch(p,b?{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(b)}:{});return r.json();}
$("sample").onclick=()=>{const c=$("client").value.trim()||"저희",k=$("kw").value.trim()||"이 증상";
  $("text").value=`${k} 때문에 고민이신가요?\n${c}에서 꼭 알아 두실 내용을 짧게 정리했어요.\n(여기에 핵심 내용 1)\n(여기에 핵심 내용 2)\n(여기에 핵심 내용 3)\n상태는 사람마다 달라서 먼저 정확히 확인하는 것이 중요해요.\n자세한 내용은 ${c}에 문의해 주세요.`;cnt();msg("예시 대본이에요. 괄호 부분을 고쳐서 쓰세요.","warn");};
let LIST=[],busy=false;
function render(){const L=$("list");if(!LIST.length){L.innerHTML='<div class="muted">아직 만든 영상이 없어요.</div>';return;}
  L.innerHTML=LIST.map(j=>{const st=j.status==="completed"?'<span class="pill">완성</span>':j.status==="failed"?'<span class="pill bad">실패</span>':`<span class="pill run">${j.status==="queued"?"대기 중":"만드는 중"}</span>`;
    const files=(j.files||[]);
    const media=files.length?files.map(f=>`<video controls preload="metadata" src="/video?f=${encodeURIComponent(f)}"></video><div class="row"><a class="btn small" href="/video?f=${encodeURIComponent(f)}&dl=1">내려받기</a><button class="btn small" data-open="${esc(f)}">폴더에서 보기</button></div>`).join("")
      :`<div class="ph">${j.status==="failed"?esc(j.error||"실패했어요"):"슈퍼쇼츠가 만드는 중이에요.<br>보통 몇 분 걸려요."}</div>`;
    return `<div class="it"><div class="row" style="justify-content:space-between"><span class="t">${esc(j.client||"")} ${esc(j.kw||"")}</span>${st}</div><div class="muted">${esc(j.at)}${j.credits!=null?` · 크레딧 ${j.credits}개`:""}</div>${media}<details><summary class="muted">대본 보기</summary><div style="white-space:pre-wrap;font-size:13px">${esc(j.text)}</div><button class="btn small" data-reuse="${esc(j.id)}">이 대본 다시 쓰기</button></details></div>`;}).join("");}
async function load(){const r=await api("/api/list");LIST=r.records||[];
  $("keybox").innerHTML=r.key?"":`<div class="card"><h2>슈퍼쇼츠 키 넣기</h2><div class="muted">처음 한 번만 넣으면 돼요. ss_live_로 시작하는 키예요. 이 컴퓨터의 키.txt에만 저장돼요.</div><div class="row" style="margin-top:8px"><input id="key" type="password" style="max-width:420px" placeholder="ss_live_..."><button class="btn primary" id="savekey">저장</button></div></div>`;
  render();}
async function poll(){for(const j of LIST.filter(x=>x.status!=="completed"&&x.status!=="failed")){try{const r=await api("/api/job?id="+encodeURIComponent(j.id));if(r.job)Object.assign(j,r.job);if(!r.ok&&r.error)msg(r.error,"err");else if(r.job&&r.job.status==="completed")msg(`${esc(j.client)} ${esc(j.kw)} 영상이 완성됐어요.`);}catch(e){}}render();}
$("go").onclick=async()=>{if(busy)return;const text=$("text").value.trim();if(!text){msg("대본을 넣어 주세요.","err");return;}
  if(text.includes("(여기에")){msg("예시 대본의 괄호 부분을 실제 내용으로 고쳐 주세요. 그대로 보내면 크레딧만 써요.","err");return;}
  busy=true;$("go").disabled=true;msg("슈퍼쇼츠에 보내는 중이에요…","warn");
  try{localStorage.setItem("gs-v-voice",$("voice").value);}catch(e){}
  try{const r=await api("/api/make",{client:$("client").value.trim(),kw:$("kw").value.trim(),text,voice:$("voice").value,length:$("length").value});
    if(r.ok){LIST.unshift(r.job);render();msg(`접수됐어요. 다 되면 아래에 영상이 나와요. (예약 크레딧 ${r.job.reserved??"-"}개) 이 창을 닫아도 다시 열면 이어서 확인해요.`);}else msg(esc(r.error),"err");}
  catch(e){msg("영상 사이트에 연결하지 못했어요. 영상사이트.bat을 다시 실행해 주세요.","err");}
  busy=false;$("go").disabled=false;};
document.addEventListener("click",async e=>{const t=e.target;
  if(t.dataset.open){api("/api/open",{f:t.dataset.open});}
  if(t.dataset.reuse){const j=LIST.find(x=>x.id===t.dataset.reuse);if(j){$("text").value=j.text;$("client").value=j.client||"";$("kw").value=j.kw||"";cnt();window.scrollTo({top:0,behavior:"smooth"});}}
  if(t.id==="folder"){api("/api/open",{f:""});}
  if(t.id==="savekey"){const k=$("key").value.trim();const r=await api("/api/key",{key:k});if(r.ok){msg("키를 저장했어요.");load();}else msg(esc(r.error),"err");}});
load().then(poll);setInterval(poll,10000);
</script></body></html>
'@
$PageBytes = $Utf8.GetBytes($Page)

function Handle($s) {
  $req = Read-Request $s
  if (-not $req) { return }
  $p = $req.path
  if ($req.method -eq "POST") {
    $o = $req.headers["origin"]
    if ($o -and $o -ne "http://127.0.0.1:$Port" -and $o -ne "http://localhost:$Port") { Send $s 403 "text/plain" ([byte[]]@()); return }
  }
  $q = $req.query
  $b = $null
  if ($req.method -eq "POST" -and $req.body) { try { $b = ConvertFrom-Json $req.body } catch { $b = $null } }
  switch ($p) {
    "/" { Send $s 200 "text/html; charset=utf-8" $PageBytes; return }
    "/api/list" {
      $log = @(Load-Log) | Select-Object -First 40
      Send $s 200 "application/json; charset=utf-8" (J @{ key = [bool](Get-Key); records = @($log) }); return
    }
    "/api/make" {
      if (-not $b) { Send $s 400 "application/json" (J @{ ok = $false; error = "요청이 비어 있어요." }); return }
      Send $s 200 "application/json; charset=utf-8" (J (Make-Video $b)); return
    }
    "/api/job" { Send $s 200 "application/json; charset=utf-8" (J (Check-Job $q["id"])); return }
    "/api/key" {
      $k = if ($b) { ([string]$b.key).Trim() } else { "" }
      if (-not $k.StartsWith("ss_")) { Send $s 200 "application/json; charset=utf-8" (J @{ ok = $false; error = "ss_live_로 시작하는 키를 넣어 주세요." }); return }
      [IO.File]::WriteAllText($KeyFile, $k, $Utf8)
      Send $s 200 "application/json; charset=utf-8" (J @{ ok = $true }); return
    }
    "/api/open" {
      $f = if ($b) { [string]$b.f } else { "" }
      if ($IsWin) {
        if ($f -and [IO.Path]::GetFileName($f) -eq $f -and (Test-Path (Join-Path $OutDir $f))) { Start-Process "explorer.exe" ('/select,"' + (Join-Path $OutDir $f) + '"') }
        else { Start-Process "explorer.exe" ('"' + $OutDir + '"') }
      }
      Send $s 200 "application/json; charset=utf-8" (J @{ ok = $true }); return
    }
    "/video" {
      $f = [string]$q["f"]
      $full = Join-Path $OutDir $f
      if (-not $f -or [IO.Path]::GetFileName($f) -ne $f -or -not (Test-Path $full)) { Send $s 404 "text/plain" ([byte[]]@()); return }
      Send-File $s $full $req.headers["range"] ($q["dl"] -eq "1"); return
    }
    default { Send $s 404 "text/plain; charset=utf-8" ($Utf8.GetBytes("없는 주소예요.")); return }
  }
}

try {
  $listener = New-Object Net.Sockets.TcpListener([Net.IPAddress]::Loopback, $Port)
  $listener.Start()
} catch { exit 0 }  # 이미 켜져 있음
while ($true) {
  $c = $null
  try {
    $c = $listener.AcceptTcpClient()
    $c.ReceiveTimeout = 10000; $c.SendTimeout = 30000
    $st = $c.GetStream()
    try { Handle $st }
    catch {
      try { Send $st 500 "application/json; charset=utf-8" (J @{ ok = $false; error = ("영상 사이트 오류: " + $_.Exception.Message) }) } catch {}
    }
  } catch {}
  finally { if ($c) { try { $c.Close() } catch {} } }
}
