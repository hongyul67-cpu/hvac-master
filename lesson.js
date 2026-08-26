/* ══════════════════════════════════════════════════════════════
   공기조화설비 수업 슬라이드 — 원고 (데이터만)

   예전에는 slides.html 한 파일에 원고와 화면이 같이 들어 있었다.
   이제 겉으로 보이는 입구는 index.html 하나이고,
   원고는 이 파일이, 화면은 slides.js 가 담당한다.

   슬라이드 한 장: { u:단원(0=표지·마무리), t:제목, html:본문 }
   본문의 {{답}} 은 빈칸 모드(␣)에서 눌러야 보이는 빈칸이 된다.
   ASKS 는 슬라이드 제목으로 연결되는 발문(💬)이다.
   ══════════════════════════════════════════════════════════════ */

/* ══════════════ 슬라이드 정의 ══════════════
   각 슬라이드: {u:단원(0=표지·마무리), t:제목, html:본문}
   단원 색은 UCOLOR로 통일 */
var UCOLOR = {0:"#94a3b8",1:"#38bdf8",2:"#fb7185",3:"#34d399",4:"#fbbf24",5:"#a78bfa",6:"#f472b6"};
var UNAME  = {1:"기초",2:"부하",3:"설비",4:"시스템",5:"자동제어",6:"시공"};

/* 재사용 SVG 조각 헬퍼는 인라인으로 작성 */
var SLIDES = [

/* ───── 표지 ───── */
{u:0,t:"표지",html:
`<div class="cover">
  <div class="big">🌬️</div>
  <h1>공기조화설비</h1>
  <p>교실에서 함께 보는 <b style="color:#fff">수업 슬라이드</b><br>그림과 표로 익히는 공조의 원리</p>
  <div class="uwrap">
    <span class="ucard">🌡️ 1. 기초</span><span class="ucard">🔥 2. 부하</span>
    <span class="ucard">🏢 3. 설비</span><span class="ucard">⚙️ 4. 시스템</span>
    <span class="ucard">🎛️ 5. 자동제어</span><span class="ucard">🔧 6. 시공</span>
  </div>
  <div class="tip">← → 방향키(또는 아래 버튼)로 넘기고, 위 칩으로 단원 이동</div>
</div>`},

/* ═══════════ 단원 1 · 기초 ═══════════ */
{u:1,t:"공기조화란?",html:
`<div class="lead">공기조화(공조)는 <span class="hl">외기 조건에 관계없이</span> 실내 공기의
네 가지를 사용 목적에 알맞게 <span class="hl">유지·조정</span>하는 것입니다.</div>
<div class="fig"><svg viewBox="0 0 620 230">
  <rect x="20" y="30" width="180" height="170" rx="12" fill="#0e1f3d" stroke="#2f4a80" stroke-width="2"/>
  <text x="110" y="20" text-anchor="middle" class="s-cap">실내 공간</text>
  <circle cx="70" cy="80" r="26" fill="#12325a" stroke="#38bdf8" stroke-width="2"/><text x="70" y="76" text-anchor="middle" font-size="20">🌡️</text><text x="70" y="118" text-anchor="middle" class="s-lab" font-size="12">온도</text>
  <circle cx="150" cy="80" r="26" fill="#12325a" stroke="#38bdf8" stroke-width="2"/><text x="150" y="76" text-anchor="middle" font-size="20">💧</text><text x="150" y="118" text-anchor="middle" class="s-lab" font-size="12">습도</text>
  <circle cx="70" cy="150" r="26" fill="#12325a" stroke="#38bdf8" stroke-width="2"/><text x="70" y="146" text-anchor="middle" font-size="20">🌬️</text><text x="70" y="188" text-anchor="middle" class="s-lab" font-size="12">기류</text>
  <circle cx="150" cy="150" r="26" fill="#12325a" stroke="#38bdf8" stroke-width="2"/><text x="150" y="146" text-anchor="middle" font-size="20">✨</text><text x="150" y="188" text-anchor="middle" class="s-lab" font-size="12">청정도</text>
  <path d="M215 115 L285 115" stroke="#22d3ee" stroke-width="3" marker-end="url(#ar1)"/>
  <defs><marker id="ar1" markerWidth="10" markerHeight="10" refX="7" refY="3" orient="auto"><path d="M0,0 L7,3 L0,6 Z" fill="#22d3ee"/></marker></defs>
  <rect x="300" y="60" width="300" height="110" rx="14" fill="#0b2019" stroke="#34d399" stroke-width="2"/>
  <text x="450" y="105" text-anchor="middle" class="s-lab" font-size="22" fill="#34d399">쾌적한 환경</text>
  <text x="450" y="138" text-anchor="middle" class="s-dim" font-size="13">사람·제품에 알맞은 상태 유지</text>
</svg><div class="figcap">공조가 조절하는 4대 요소 → 쾌적한 실내</div></div>
<div class="keyrow"><span class="k">외운다: <b>온·습·기·청</b></span><span class="k">온도 · 습도 · 기류 · <b>청정도</b></span></div>`},

{u:1,t:"보건용 공조 vs 산업용 공조",html:
`<div class="ssub">무엇을 위해 조절하느냐에 따라 크게 둘로 나눕니다.</div>
<table class="tbl">
<tr><th style="width:22%">구분</th><th>보건용 공조</th><th>산업용 공조</th></tr>
<tr><td><b>목적</b></td><td>사람의 <span class="hl-g">쾌적함</span></td><td>제품 생산·저장에 <span class="hl">알맞은 환경</span></td></tr>
<tr><td><b>기준</b></td><td>사람이 느끼는 온·습도</td><td>공정·재료가 요구하는 조건</td></tr>
<tr><td><b>예</b></td><td>사무실·주택·백화점·병원</td><td>반도체·전산실·정밀공장·식품저장</td></tr>
</table>
<div class="defbox">한 문장 정리 — 보건용은 <span class="hl-g">사람 중심</span>, 산업용은 <span class="hl-a">물건 중심</span>.</div>`},

{u:1,t:"현열과 잠열",html:
`<div class="lead"><span class="hl-r">현열</span>은 온도를 바꾸는 열, <span class="hl">잠열</span>은 상태(습도)를 바꾸는 열입니다.</div>
<div class="fig"><svg viewBox="0 0 620 240">
  <line x1="60" y1="200" x2="600" y2="200" stroke="#2f4a80" stroke-width="1.5"/>
  <line x1="60" y1="200" x2="60" y2="30" stroke="#2f4a80" stroke-width="1.5"/>
  <text x="52" y="28" text-anchor="end" class="s-cap">온도</text>
  <text x="595" y="218" text-anchor="end" class="s-cap">가한 열량 →</text>
  <!-- 현열(경사) - 잠열(평탄) - 현열(경사) -->
  <polyline points="60,190 180,120 360,120 480,60" fill="none" stroke="#22d3ee" stroke-width="4"/>
  <rect x="60" y="120" width="120" height="80" fill="rgba(251,113,133,.10)"/>
  <rect x="180" y="120" width="180" height="80" fill="rgba(56,189,248,.14)"/>
  <rect x="360" y="60" width="120" height="140" fill="rgba(251,113,133,.10)"/>
  <text x="120" y="230" text-anchor="middle" class="s-lab" font-size="12" fill="#fb7185">현열(온도↑)</text>
  <text x="270" y="230" text-anchor="middle" class="s-lab" font-size="12" fill="#38bdf8">잠열(상태변화)</text>
  <text x="420" y="230" text-anchor="middle" class="s-lab" font-size="12" fill="#fb7185">현열(온도↑)</text>
  <text x="270" y="112" text-anchor="middle" class="s-dim" font-size="11">온도 그대로 · 증발</text>
</svg><div class="figcap">물을 계속 데울 때 — 평탄 구간(끓으며 증발)이 잠열</div></div>
<table class="tbl">
<tr><th style="width:18%"></th><th>현열 (감열)</th><th>잠열 (숨은열)</th></tr>
<tr><td><b>변화</b></td><td>온도 변화</td><td>상태(습도) 변화</td></tr>
<tr><td><b>온도계</b></td><td><span class="hl-g">보인다</span> (느껴짐)</td><td><span class="hl-r">안 보인다</span> (숨음)</td></tr>
<tr><td><b>공조 예</b></td><td>냉각·가열</td><td>가습·감습(제습)</td></tr>
</table>`},

{u:1,t:"온도의 세 가지",html:
`<div class="ssub">공조 계산에서 자주 쓰는 세 온도입니다.</div>
<div class="grid2">
<div class="fig"><svg viewBox="0 0 260 210">
  <!-- 건구 온도계 -->
  <rect x="55" y="20" width="16" height="130" rx="8" fill="#0e1f3d" stroke="#38bdf8" stroke-width="2"/>
  <circle cx="63" cy="165" r="18" fill="#38bdf8"/><rect x="59" y="70" width="8" height="90" fill="#38bdf8"/>
  <text x="63" y="200" text-anchor="middle" class="s-lab" font-size="13">건구온도</text>
  <!-- 습구 온도계 (젖은 거즈) -->
  <rect x="175" y="20" width="16" height="130" rx="8" fill="#0e1f3d" stroke="#22d3ee" stroke-width="2"/>
  <circle cx="183" cy="165" r="18" fill="#22d3ee"/><rect x="179" y="90" width="8" height="70" fill="#22d3ee"/>
  <path d="M168 150 q-10 10 0 20 q20 8 30 0 q10 -10 0 -20" fill="rgba(34,211,238,.25)" stroke="#22d3ee" stroke-width="1.5"/>
  <text x="183" y="200" text-anchor="middle" class="s-lab" font-size="13">습구온도</text>
  <text x="128" y="120" text-anchor="middle" class="s-dim" font-size="11">젖은 거즈</text>
</svg><div class="figcap">습구는 증발 때문에 건구보다 낮다</div></div>
<div>
<table class="tbl">
<tr><th>온도</th><th>뜻</th></tr>
<tr><td><b>건구온도</b></td><td>보통 온도계로 잰 공기 온도</td></tr>
<tr><td><b>습구온도</b></td><td>젖은 거즈로 감싼 온도계 값 (증발로 <span class="hl">더 낮음</span>)</td></tr>
<tr><td><b>노점온도</b></td><td>냉각 시 <span class="hl">이슬</span>이 맺히기 시작하는 온도</td></tr>
</table>
<div class="defbox">건구·습구 차이가 크면 <span class="hl-a">건조</span>, 차이가 작으면 <span class="hl">습함</span>.</div>
</div></div>`},

{u:1,t:"습도와 습공기선도",html:
`<div class="ssub">습도는 두 가지로 나타내고, 상태값은 습공기선도에서 읽습니다.</div>
<table class="tbl">
<tr><th style="width:26%">습도</th><th>뜻</th></tr>
<tr><td><b>절대습도</b></td><td>건공기 1kg에 든 수증기의 <span class="hl">질량</span> (kg/kg′) — '양'</td></tr>
<tr><td><b>상대습도(RH)</b></td><td>포화 대비 현재 수증기 <span class="hl">비율</span>(%) — 우리가 아는 '습도 %'</td></tr>
</table>
<div class="fig"><svg viewBox="0 0 620 210">
  <line x1="60" y1="180" x2="590" y2="180" stroke="#2f4a80" stroke-width="1.5"/>
  <line x1="60" y1="180" x2="60" y2="25" stroke="#2f4a80" stroke-width="1.5"/>
  <text x="590" y="200" text-anchor="end" class="s-cap">건구온도 →</text>
  <text x="52" y="26" text-anchor="end" class="s-cap">절대습도 ↑</text>
  <path d="M60 178 Q 300 175 430 120 Q 520 78 560 40" fill="none" stroke="#34d399" stroke-width="3"/>
  <text x="470" y="70" class="s-lab" font-size="12" fill="#34d399">상대습도 100%(포화)</text>
  <path d="M60 178 Q 320 176 470 140" fill="none" stroke="#38bdf8" stroke-width="2" stroke-dasharray="5 4"/>
  <text x="360" y="168" class="s-dim" font-size="11">RH 50%</text>
  <circle cx="300" cy="163" r="5" fill="#fbbf24"/><text x="300" y="150" text-anchor="middle" class="s-lab" font-size="11" fill="#fbbf24">상태점</text>
</svg><div class="figcap">습공기선도 — 온도·습도·엔탈피의 관계를 한 장으로</div></div>
<div class="keyrow"><span class="k"><b>엔탈피</b> = 현열 + 잠열, 공기의 총 열량</span></div>`},

{u:1,t:"실내 공기질 — 왜 환기가 필요한가",html:
`<div class="lead">사람이 모인 방은 <span class="hl-r">CO₂</span>가 쌓입니다. 공조에서 <span class="hl">청정도</span>를 다루는 이유입니다.</div>
<div class="fig"><svg viewBox="0 0 620 150">
  <text x="20" y="24" class="s-cap">실내 CO₂ 농도(ppm)</text>
  <rect x="20" y="36" width="140" height="34" rx="6" fill="#0b2019" stroke="#34d399" stroke-width="2"/>
  <text x="90" y="58" text-anchor="middle" class="s-lab" font-size="13" fill="#34d399">~700 쾌적</text>
  <rect x="170" y="36" width="150" height="34" rx="6" fill="#3a2f10" stroke="#fbbf24" stroke-width="2"/>
  <text x="245" y="58" text-anchor="middle" class="s-lab" font-size="13" fill="#fbbf24">1000 기준치</text>
  <rect x="330" y="36" width="140" height="34" rx="6" fill="#2c1220" stroke="#fb7185" stroke-width="2"/>
  <text x="400" y="58" text-anchor="middle" class="s-lab" font-size="13" fill="#fb7185">2000 졸림·두통</text>
  <rect x="480" y="36" width="120" height="34" rx="6" fill="#2c1220" stroke="#fb7185" stroke-width="2"/>
  <text x="540" y="58" text-anchor="middle" class="s-lab" font-size="13" fill="#fb7185">3000↑ 위험</text>
  <text x="20" y="100" class="s-cap">사람이 들어오면 ↑</text>
  <path d="M150 95 L300 95" stroke="#fb7185" stroke-width="3" marker-end="url(#aq1)"/>
  <text x="330" y="100" class="s-lab" font-size="12" fill="#34d399">환기하면 ↓</text>
  <path d="M470 95 L590 95" stroke="#34d399" stroke-width="3" marker-end="url(#aq1)"/>
  <text x="20" y="135" class="s-dim" font-size="12">교실 30명 × 25 m³/h = 필요 환기량 약 750 m³/h</text>
  <defs><marker id="aq1" markerWidth="9" markerHeight="9" refX="7" refY="3" orient="auto"><path d="M0,0 L7,3 L0,6 Z" fill="#9db0d6"/></marker></defs>
</svg><div class="figcap">사람 수가 늘수록 CO₂는 오르고, 환기하면 내려간다</div></div>
<table class="tbl">
<tr><th>오염 요소</th><th>주된 원인</th><th>대책</th></tr>
<tr><td>CO₂</td><td>{{사람의 호흡}}</td><td>{{환기량 확보}}</td></tr>
<tr><td>미세먼지</td><td>외기 유입·실내 활동</td><td>{{공기여과기(필터)}}</td></tr>
<tr><td>냄새·유해가스</td><td>건축자재·조리</td><td>국소배기·환기</td></tr>
</table>`},

/* ═══════════ 단원 2 · 부하 ═══════════ */
{u:2,t:"열부하란?",html:
`<div class="lead">적정 온·습도를 지키려고 <span class="hl">공급하거나 제거해야 하는 열량</span>이 열부하(공기조화부하)입니다.</div>
<div class="fig"><svg viewBox="0 0 620 200">
  <rect x="40" y="45" width="220" height="110" rx="12" fill="#0e2233" stroke="#38bdf8" stroke-width="2"/>
  <text x="150" y="35" text-anchor="middle" class="s-cap">여름 · 냉방</text>
  <text x="150" y="100" text-anchor="middle" font-size="30">🥵→😎</text>
  <path d="M150 150 L150 185" stroke="#38bdf8" stroke-width="3" marker-end="url(#arb)"/>
  <text x="150" y="182" text-anchor="middle" class="s-lab" font-size="13" fill="#38bdf8">열 빼기</text>
  <rect x="360" y="45" width="220" height="110" rx="12" fill="#2c1220" stroke="#fb7185" stroke-width="2"/>
  <text x="470" y="35" text-anchor="middle" class="s-cap">겨울 · 난방</text>
  <text x="470" y="100" text-anchor="middle" font-size="30">🥶→😊</text>
  <path d="M470 185 L470 150" stroke="#fb7185" stroke-width="3" marker-end="url(#arb)"/>
  <text x="470" y="182" text-anchor="middle" class="s-lab" font-size="13" fill="#fb7185">열 더하기</text>
  <defs><marker id="arb" markerWidth="10" markerHeight="10" refX="7" refY="3" orient="auto"><path d="M0,0 L7,3 L0,6 Z" fill="#8aa"/></marker></defs>
</svg></div>
<div class="keyrow"><span class="k"><b style="color:#38bdf8">냉방부하</b> = 제거할 현열+잠열</span><span class="k"><b style="color:#fb7185">난방부하</b> = 보충할 현열+잠열</span></div>`},

{u:2,t:"부하의 구성요소",html:
`<div class="ssub">실내로 들어오고 나가는 열의 통로를 알아야 부하를 계산합니다.</div>
<div class="fig"><svg viewBox="0 0 620 240">
  <rect x="170" y="60" width="280" height="150" rx="8" fill="#0e1f3d" stroke="#2f4a80" stroke-width="2"/>
  <text x="310" y="145" text-anchor="middle" class="s-lab" font-size="15">실내</text>
  <line x1="310" y1="60" x2="310" y2="30" stroke="#fbbf24" stroke-width="2"/><text x="310" y="24" text-anchor="middle" class="s-cap">지붕</text>
  <!-- 일사 -->
  <text x="120" y="55" font-size="20">☀️</text><path d="M140 62 L215 100" stroke="#fbbf24" stroke-width="2.5" marker-end="url(#arf)"/><text x="120" y="90" class="s-lab" font-size="11" fill="#fbbf24">일사</text>
  <!-- 외벽 관류 -->
  <path d="M150 150 L165 150" stroke="#fb7185" stroke-width="3" marker-end="url(#arf)"/><text x="90" y="154" class="s-lab" font-size="11" fill="#fb7185">외벽 관류</text>
  <!-- 틈새바람 -->
  <path d="M150 185 L165 175" stroke="#38bdf8" stroke-width="2.5" stroke-dasharray="4 3" marker-end="url(#arf)"/><text x="80" y="192" class="s-lab" font-size="11" fill="#38bdf8">틈새바람</text>
  <!-- 내부발열 -->
  <text x="250" y="115" font-size="18">👤</text><text x="300" y="115" font-size="18">💡</text><text x="350" y="115" font-size="18">🖥️</text>
  <text x="310" y="185" text-anchor="middle" class="s-dim" font-size="11">사람·조명·기기 (내부발열)</text>
  <!-- 외기 -->
  <path d="M470 130 L520 130" stroke="#34d399" stroke-width="2.5" marker-start="url(#arf2)"/><text x="540" y="134" class="s-lab" font-size="11" fill="#34d399">외기</text>
  <defs>
    <marker id="arf" markerWidth="9" markerHeight="9" refX="7" refY="3" orient="auto"><path d="M0,0 L7,3 L0,6 Z" fill="#9db0d6"/></marker>
    <marker id="arf2" markerWidth="9" markerHeight="9" refX="1" refY="3" orient="auto"><path d="M7,0 L0,3 L7,6 Z" fill="#34d399"/></marker>
  </defs>
</svg><div class="figcap">건물 단면으로 본 부하의 통로</div></div>
<div class="keyrow"><span class="k"><b>실내부하</b> 외벽·유리·틈새·{{사람·기기}}</span><span class="k"><b>장치부하</b> {{송풍기·덕트}}</span><span class="k">{{외기부하}}·{{재열부하}}</span></div>`},

{u:2,t:"냉방·난방 부하 계산 포함 여부",html:
`<div class="ssub">같은 요소라도 냉방이냐 난방이냐에 따라 계산에 넣는지가 다릅니다.</div>
<table class="tbl">
<tr><th>요소</th><th class="c">냉방부하</th><th class="c">난방부하</th></tr>
<tr><td>외벽·지붕·유리(전도)</td><td class="c yes">O</td><td class="c yes">O</td></tr>
<tr><td>유리창 일사</td><td class="c yes">O</td><td class="c tri">△</td></tr>
<tr><td>틈새바람 (현열+잠열)</td><td class="c yes">O</td><td class="c yes">O</td></tr>
<tr><td>사람·조명·기기 (내부발열)</td><td class="c yes">O</td><td class="c no">무시</td></tr>
<tr><td>송풍기·덕트 (장치부하)</td><td class="c yes">O</td><td class="c no">무시</td></tr>
<tr><td>외기부하</td><td class="c yes">O</td><td class="c yes">O</td></tr>
</table>
<div class="tblcap">O 포함 · △ 클 때만 고려 · '무시' 계산에서 제외</div>
<div class="defbox">핵심 — 내부발열·장치부하는 <span class="hl">냉방에서만</span> 넣는다(난방엔 오히려 도움이라 무시).</div>`},

{u:2,t:"부하 계산의 기초식",html:
`<div class="grid2">
<div>
  <div class="defbox" style="border-color:#fb7185"><b class="hl-r">현열</b> 계산<br>
    <span style="font-size:19px;font-weight:900">Qs = m · cp · (t₂ − t₁)</span><br>
    <span class="s-dim" style="font-size:12.5px">질량유량 × 비열 × 온도차</span></div>
  <div class="defbox" style="border-color:#38bdf8"><b class="hl">잠열</b> 계산<br>
    <span style="font-size:19px;font-weight:900">QL = L · m · (χ₂ − χ₁)</span><br>
    <span class="s-dim" style="font-size:12.5px">증발잠열 × 유량 × 절대습도차</span></div>
</div>
<div>
<table class="tbl">
<tr><th colspan="2">환기량 기준</th></tr>
<tr><td>목표</td><td>실내 CO₂ <span class="hl">0.1% 이하</span></td></tr>
<tr><td>1인당</td><td><span class="hl-g">25~30 m³/h</span></td></tr>
<tr><td>사무실</td><td>약 7.2 m³/(h·m²)</td></tr>
<tr><td>영화관</td><td>약 50 m³/(h·m²)</td></tr>
</table>
<div class="keyrow"><span class="k"><b>TAC 온도</b>: 위험률(%)로 정한 설계용 외기온도</span></div>
</div></div>`},

{u:2,t:"부하 계산 해보기 — 예제",html:
`<div class="ssub">식에 숫자를 넣어 한 번 풀어 봅시다. (공기 밀도 1.2 kg/m³, 비열 1.0 kJ/kg·K)</div>
<div class="defbox" style="border-color:#fb7185">
<b>문제</b> — 송풍량 <b>1,000 m³/h</b>의 공기를 <b>30℃ → 18℃</b>로 냉각할 때 필요한 현열량은?</div>
<table class="tbl">
<tr><th style="width:16%">단계</th><th>계산</th><th class="c">결과</th></tr>
<tr><td>① 질량유량</td><td>1,000 m³/h × 1.2 kg/m³</td><td class="c">{{1,200 kg/h}}</td></tr>
<tr><td>② 온도차</td><td>30℃ − 18℃</td><td class="c">{{12 ℃}}</td></tr>
<tr><td>③ 현열량</td><td>Qs = 1,200 × 1.0 × 12</td><td class="c">{{14,400 kJ/h}}</td></tr>
<tr><td>④ 환산</td><td>14,400 ÷ 3,600</td><td class="c">{{약 4 kW}}</td></tr>
</table>
<div class="grid2">
<div class="defbox" style="border-color:#34d399"><b>덤 문제</b><br>학생 <b>30명</b> 교실의 필요 환기량은?<br>
30명 × 25 m³/h = <b>{{750 m³/h}}</b></div>
<div class="defbox" style="border-color:#fbbf24"><b>기억할 점</b><br>
현열은 <b>온도차</b>, 잠열은 <b>절대습도차</b>가 핵심.<br>단위(h ↔ s)를 꼭 확인!</div>
</div>`},

/* ═══════════ 단원 3 · 설비 ═══════════ */
{u:3,t:"공기조화설비의 4대 구성",html:
`<div class="lead">공조설비는 <span class="hl">열을 만들고 → 나르고 → 공기를 다듬고 → 자동으로 제어</span>합니다.</div>
<div class="fig"><svg viewBox="0 0 620 180">
  <g font-size="13">
  <rect x="20" y="60" width="120" height="60" rx="10" fill="#2c1220" stroke="#fb7185" stroke-width="2"/><text x="80" y="88" text-anchor="middle" class="s-lab">열원장치</text><text x="80" y="106" text-anchor="middle" class="s-cap">보일러·냉동기</text>
  <rect x="180" y="60" width="120" height="60" rx="10" fill="#0e2233" stroke="#38bdf8" stroke-width="2"/><text x="240" y="88" text-anchor="middle" class="s-lab">열운반장치</text><text x="240" y="106" text-anchor="middle" class="s-cap">덕트·배관·펌프</text>
  <rect x="340" y="60" width="120" height="60" rx="10" fill="#0b2019" stroke="#34d399" stroke-width="2"/><text x="400" y="88" text-anchor="middle" class="s-lab">공기조화기</text><text x="400" y="106" text-anchor="middle" class="s-cap">코일·가습·송풍</text>
  <rect x="500" y="60" width="100" height="60" rx="10" fill="#0e1f3d" stroke="#94a3b8" stroke-width="2"/><text x="550" y="94" text-anchor="middle" class="s-lab">실 (사람)</text>
  <path d="M140 90 L178 90" stroke="#22d3ee" stroke-width="2.5" marker-end="url(#a3)"/>
  <path d="M300 90 L338 90" stroke="#22d3ee" stroke-width="2.5" marker-end="url(#a3)"/>
  <path d="M460 90 L498 90" stroke="#22d3ee" stroke-width="2.5" marker-end="url(#a3)"/>
  <rect x="250" y="145" width="120" height="26" rx="8" fill="#1c1633" stroke="#a78bfa" stroke-width="1.5"/><text x="310" y="163" text-anchor="middle" class="s-lab" font-size="12" fill="#a78bfa">자동제어장치</text>
  <path d="M310 145 L310 122" stroke="#a78bfa" stroke-width="1.5" stroke-dasharray="4 3"/>
  <defs><marker id="a3" markerWidth="9" markerHeight="9" refX="7" refY="3" orient="auto"><path d="M0,0 L7,3 L0,6 Z" fill="#22d3ee"/></marker></defs>
  </g>
</svg><div class="figcap">열원 → 열운반 → 공기조화기 → 실, 그리고 자동제어</div></div>`},

{u:3,t:"공조 방식의 분류",html:
`<div class="ssub">'무엇으로 열을 실까지 나르는가'로 나눕니다.</div>
<table class="tbl">
<tr><th style="width:24%">방식</th><th>운반 매체</th><th>대표 예</th></tr>
<tr><td><b class="hl">전공기</b></td><td>공기(덕트)</td><td>정풍량(CAV)·변풍량(VAV) 단일덕트, 2중덕트</td></tr>
<tr><td><b class="hl-g">전수</b></td><td>물(냉·온수)</td><td>팬코일유닛(FCU) 2·3·4관식</td></tr>
<tr><td><b>공기-수</b></td><td>공기+물</td><td>유인유닛, 복사냉·난방</td></tr>
<tr><td><b class="hl-a">냉매(개별)</b></td><td>냉매</td><td>룸쿨러, 패키지유닛, 히트펌프</td></tr>
</table>
<div class="defbox">에어컨(룸쿨러)은 <span class="hl-a">냉매 방식(개별식)</span>, 큰 건물 덕트 공조는 보통 <span class="hl">전공기 방식</span>.</div>`},

{u:3,t:"정풍량(CAV) vs 변풍량(VAV)",html:
`<div class="grid2">
<div class="fig"><svg viewBox="0 0 280 170">
  <text x="140" y="20" text-anchor="middle" class="s-lab" font-size="14" fill="#38bdf8">CAV 정풍량</text>
  <rect x="30" y="45" width="70" height="80" rx="8" fill="#0e2233" stroke="#38bdf8" stroke-width="2"/><text x="65" y="90" text-anchor="middle" class="s-cap">공조기</text>
  <path d="M100 85 L220 85" stroke="#38bdf8" stroke-width="10"/><text x="160" y="78" text-anchor="middle" class="s-cap">풍량 일정</text>
  <text x="160" y="112" text-anchor="middle" class="s-lab" font-size="12" fill="#fbbf24">온도를 바꿈</text>
  <rect x="220" y="55" width="40" height="60" rx="6" fill="#0e1f3d" stroke="#2f4a80"/><text x="240" y="90" text-anchor="middle" class="s-cap">실</text>
</svg></div>
<div class="fig"><svg viewBox="0 0 280 170">
  <text x="140" y="20" text-anchor="middle" class="s-lab" font-size="14" fill="#34d399">VAV 변풍량</text>
  <rect x="30" y="45" width="70" height="80" rx="8" fill="#0b2019" stroke="#34d399" stroke-width="2"/><text x="65" y="90" text-anchor="middle" class="s-cap">공조기</text>
  <path d="M100 85 L220 85" stroke="#34d399" stroke-width="4"/><path d="M150 85 L220 85" stroke="#34d399" stroke-width="12" opacity=".5"/><text x="160" y="76" text-anchor="middle" class="s-cap">풍량을 바꿈</text>
  <text x="160" y="112" text-anchor="middle" class="s-lab" font-size="12" fill="#fbbf24">온도는 일정</text>
  <rect x="220" y="55" width="40" height="60" rx="6" fill="#0e1f3d" stroke="#2f4a80"/><text x="240" y="90" text-anchor="middle" class="s-cap">실</text>
</svg></div>
</div>
<table class="tbl">
<tr><th></th><th>정풍량 CAV</th><th>변풍량 VAV</th></tr>
<tr><td>일정한 것</td><td>풍량</td><td>송풍 온도</td></tr>
<tr><td>바꾸는 것</td><td>송풍 온도</td><td>풍량</td></tr>
<tr><td>특징</td><td>단순·안정</td><td><span class="hl-g">에너지 절약</span></td></tr>
</table>`},

{u:3,t:"환기 — 1·2·3종",html:
`<div class="ssub">급기와 배기 중 무엇에 팬을 다느냐로 실내 압력이 정해집니다.</div>
<div class="fig"><svg viewBox="0 0 620 160">
  <g font-size="12">
  <!-- 1종 -->
  <rect x="20" y="40" width="150" height="80" rx="10" fill="#0b2019" stroke="#34d399" stroke-width="2"/>
  <text x="95" y="30" text-anchor="middle" class="s-lab" fill="#34d399">1종</text>
  <circle cx="35" cy="80" r="11" fill="#34d399"/><text x="35" y="84" text-anchor="middle" font-size="11">↻</text>
  <circle cx="155" cy="80" r="11" fill="#34d399"/><text x="155" y="84" text-anchor="middle" font-size="11">↻</text>
  <text x="95" y="76" text-anchor="middle" class="s-cap">급기팬</text><text x="95" y="92" text-anchor="middle" class="s-cap">+ 배기팬</text>
  <text x="95" y="135" text-anchor="middle" class="s-dim">압력 조절 자유</text>
  <!-- 2종 -->
  <rect x="235" y="40" width="150" height="80" rx="10" fill="#3a2f10" stroke="#fbbf24" stroke-width="2"/>
  <text x="310" y="30" text-anchor="middle" class="s-lab" fill="#fbbf24">2종</text>
  <circle cx="250" cy="80" r="11" fill="#fbbf24"/><text x="250" y="84" text-anchor="middle" font-size="11">↻</text>
  <text x="370" y="84" text-anchor="middle" class="s-cap">자연</text>
  <text x="315" y="76" text-anchor="middle" class="s-cap">급기팬만</text>
  <text x="310" y="103" text-anchor="middle" class="s-lab" font-size="16" fill="#fbbf24">＋</text>
  <text x="310" y="135" text-anchor="middle" class="s-dim">정압 · 클린룸</text>
  <!-- 3종 -->
  <rect x="450" y="40" width="150" height="80" rx="10" fill="#2c1220" stroke="#f472b6" stroke-width="2"/>
  <text x="525" y="30" text-anchor="middle" class="s-lab" fill="#f472b6">3종</text>
  <text x="465" y="84" text-anchor="middle" class="s-cap">자연</text>
  <circle cx="585" cy="80" r="11" fill="#f472b6"/><text x="585" y="84" text-anchor="middle" font-size="11">↻</text>
  <text x="530" y="76" text-anchor="middle" class="s-cap">배기팬만</text>
  <text x="525" y="103" text-anchor="middle" class="s-lab" font-size="16" fill="#f472b6">－</text>
  <text x="525" y="135" text-anchor="middle" class="s-dim">부압 · 화장실</text>
  </g>
</svg></div>
<table class="tbl">
<tr><th>종류</th><th>구성</th><th>실내압</th><th>용도</th></tr>
<tr><td><b>1종</b></td><td>급기팬 + 배기팬</td><td class="c">조절 자유</td><td>{{극장·큰 실}}</td></tr>
<tr><td><b>2종</b></td><td>{{급기팬}} + 자연배기</td><td class="c yes">{{정압(+)}}</td><td>{{클린룸·수술실}}</td></tr>
<tr><td><b>3종</b></td><td>자연급기 + {{배기팬}}</td><td class="c no">{{부압(−)}}</td><td>{{화장실·주방}}</td></tr>
</table>
<div class="tblcap">밀어넣으면(급기) 정압, 빨아내면(배기) 부압</div>`},

{u:3,t:"덕트와 취출구 — 공기가 나오는 길",html:
`<div class="lead">공조기에서 만든 공기는 <span class="hl">덕트</span>를 타고 와서 <span class="hl-g">취출구</span>로 나오고, <span class="hl-a">흡입구</span>로 되돌아갑니다.</div>
<div class="fig sm"><svg viewBox="0 0 620 190">
  <defs><marker id="ad1" markerWidth="9" markerHeight="9" refX="7" refY="3" orient="auto"><path d="M0,0 L7,3 L0,6 Z" fill="#38bdf8"/></marker></defs>
  <rect x="20" y="60" width="80" height="60" rx="8" fill="#0b2019" stroke="#34d399" stroke-width="2"/>
  <text x="60" y="95" text-anchor="middle" class="s-lab" font-size="12">공조기</text>
  <rect x="100" y="72" width="330" height="26" fill="#12233f" stroke="#38bdf8" stroke-width="2"/>
  <text x="265" y="66" text-anchor="middle" class="s-cap">덕트 (각형·원형)</text>
  <path d="M180 98 L180 122" stroke="#38bdf8" stroke-width="3" marker-end="url(#ad1)"/>
  <path d="M300 98 L300 122" stroke="#38bdf8" stroke-width="3" marker-end="url(#ad1)"/>
  <path d="M410 98 L410 122" stroke="#38bdf8" stroke-width="3" marker-end="url(#ad1)"/>
  <text x="180" y="140" text-anchor="middle" class="s-lab" font-size="11" fill="#34d399">취출구</text>
  <text x="300" y="140" text-anchor="middle" class="s-lab" font-size="11" fill="#34d399">취출구</text>
  <text x="410" y="140" text-anchor="middle" class="s-lab" font-size="11" fill="#34d399">취출구</text>
  <rect x="470" y="60" width="120" height="60" rx="8" fill="#3a2f10" stroke="#fbbf24" stroke-width="2"/>
  <text x="530" y="88" text-anchor="middle" class="s-lab" font-size="12" fill="#fbbf24">흡입구</text>
  <text x="530" y="106" text-anchor="middle" class="s-cap">→ 되돌아감</text>
  <text x="265" y="175" text-anchor="middle" class="s-dim" font-size="12">급기 → 실내 → 환기(리턴)</text>
</svg><div class="figcap">덕트 → 취출구 → 실내 → 흡입구</div></div>
<table class="tbl">
<tr><th style="width:26%">취출구 종류</th><th>특징</th></tr>
<tr><td>아네모형(원형)</td><td>천장에 달아 사방으로 고르게 확산 — 사무실·교실</td></tr>
<tr><td>라인(선형)형</td><td>가늘고 길게 — 창가·인테리어 조화</td></tr>
<tr><td>노즐형</td><td>{{멀리}} 뿜음 — 체육관·공항 등 큰 공간</td></tr>
</table>
<div class="defbox">취출구 위치가 나쁘면 <span class="hl-r">찬바람이 직접</span> 사람에게 닿아(드래프트) 불쾌해집니다.</div>`},

/* ═══════════ 단원 4 · 시스템 ═══════════ */
{u:4,t:"온열원기기 — 보일러의 3대 구성",html:
`<div class="lead">보일러는 물을 가열해 <span class="hl-a">증기·온수</span>를 만드는 대표 온열원기기입니다.</div>
<div class="fig"><svg viewBox="0 0 620 200">
  <rect x="60" y="50" width="230" height="110" rx="12" fill="#0e1f3d" stroke="#38bdf8" stroke-width="2"/>
  <text x="175" y="40" text-anchor="middle" class="s-cap">본체 (동 + 관)</text>
  <path d="M75 130 q20 -18 40 0 q20 18 40 0 q20 -18 40 0 q20 18 40 0" fill="none" stroke="#38bdf8" stroke-width="2"/>
  <text x="175" y="110" text-anchor="middle" class="s-lab" font-size="13">물 · 열매체</text>
  <!-- 연소장치 -->
  <rect x="120" y="163" width="110" height="30" rx="6" fill="#2c1220" stroke="#fb7185" stroke-width="2"/>
  <text x="175" y="183" text-anchor="middle" class="s-lab" font-size="12" fill="#fb7185">연소장치(버너)</text>
  <text x="150" y="158" font-size="16">🔥</text>
  <!-- 부속설비 -->
  <rect x="330" y="60" width="230" height="90" rx="10" fill="#0b2019" stroke="#34d399" stroke-width="1.5"/>
  <text x="445" y="82" text-anchor="middle" class="s-lab" font-size="13" fill="#34d399">부속설비</text>
  <text x="445" y="104" text-anchor="middle" class="s-cap">급수·안전·송기</text>
  <text x="445" y="122" text-anchor="middle" class="s-cap">통풍·제어 장치</text>
  <path d="M290 105 L328 105" stroke="#22d3ee" stroke-width="2" marker-end="url(#a4)"/>
  <defs><marker id="a4" markerWidth="9" markerHeight="9" refX="7" refY="3" orient="auto"><path d="M0,0 L7,3 L0,6 Z" fill="#22d3ee"/></marker></defs>
</svg><div class="figcap">본체 · 연소장치 · 부속설비</div></div>
<div class="keyrow"><span class="k">원통형(노통연관)</span><span class="k">수관식</span><span class="k">주철제</span><span class="k">관류식</span></div>`},

{u:4,t:"난방 방식",html:
`<table class="tbl">
<tr><th style="width:24%">방식</th><th>내용</th><th>규모</th></tr>
<tr><td>🔥 <b>직접난방</b></td><td>방 안에 스토브·온돌 등 발생기</td><td>소</td></tr>
<tr><td>🏠 <b>개별난방</b></td><td>특정 방만 난방 (가정 보일러)</td><td>소</td></tr>
<tr><td>🏢 <b>중앙난방</b></td><td>지하 보일러 → 여러 방에 공급</td><td>중·대</td></tr>
<tr><td>🌆 <b>지역난방</b></td><td>한 곳에서 도시 구역 여러 건물에 공급</td><td>초대형</td></tr>
<tr><td>♨️ <b>복사난방</b></td><td>바닥·벽에 관을 묻어 복사열 (온돌)</td><td>-</td></tr>
</table>
<div class="defbox">복사난방은 방열량의 <span class="hl">50~70%가 복사</span> — 쾌감도가 가장 우수.</div>`},

{u:4,t:"냉열원 — 냉동사이클 ★",html:
`<div class="lead">냉매가 <span class="hl">압축 → 응축 → 팽창 → 증발</span>을 돌며 열을 실어 나릅니다.</div>
<div class="fig"><svg viewBox="0 0 620 260">
  <defs><marker id="arc" markerWidth="10" markerHeight="10" refX="7" refY="3" orient="auto"><path d="M0,0 L7,3 L0,6 Z" fill="#22d3ee"/></marker></defs>
  <!-- 4 parts -->
  <rect x="70" y="175" width="130" height="55" rx="10" fill="#2c1220" stroke="#fb7185" stroke-width="2"/><text x="135" y="200" text-anchor="middle" class="s-lab" font-size="14">압축기</text><text x="135" y="219" text-anchor="middle" class="s-cap">저압가스→고압가스</text>
  <rect x="70" y="35" width="130" height="55" rx="10" fill="#2c1220" stroke="#fb7185" stroke-width="2"/><text x="135" y="60" text-anchor="middle" class="s-lab" font-size="14">응축기</text><text x="135" y="79" text-anchor="middle" class="s-cap">열 버림 → 액화</text>
  <rect x="420" y="35" width="130" height="55" rx="10" fill="#0e2233" stroke="#38bdf8" stroke-width="2"/><text x="485" y="60" text-anchor="middle" class="s-lab" font-size="14">팽창밸브</text><text x="485" y="79" text-anchor="middle" class="s-cap">저온·저압으로</text>
  <rect x="420" y="175" width="130" height="55" rx="10" fill="#0e2233" stroke="#38bdf8" stroke-width="2"/><text x="485" y="200" text-anchor="middle" class="s-lab" font-size="14">증발기</text><text x="485" y="219" text-anchor="middle" class="s-cap">열 흡수 → 냉방</text>
  <!-- flow -->
  <path d="M135 175 L135 92" stroke="#fb7185" stroke-width="3.5" marker-end="url(#arc)"/><text x="86" y="135" class="s-lab" font-size="11" fill="#fb7185">고압가스</text>
  <path d="M200 62 L418 62" stroke="#fb7185" stroke-width="3.5" marker-end="url(#arc)"/><text x="310" y="52" text-anchor="middle" class="s-lab" font-size="11" fill="#fb7185">고압액</text>
  <path d="M485 92 L485 173" stroke="#38bdf8" stroke-width="3.5" marker-end="url(#arc)"/><text x="500" y="135" class="s-lab" font-size="11" fill="#38bdf8">저압액</text>
  <path d="M420 202 L202 202" stroke="#38bdf8" stroke-width="3.5" marker-end="url(#arc)"/><text x="310" y="222" text-anchor="middle" class="s-lab" font-size="11" fill="#38bdf8">저압가스</text>
  <text x="310" y="130" text-anchor="middle" class="s-dim" font-size="12">🔴 고압부 (뜨겁다)　🔵 저압부 (차갑다)</text>
</svg><div class="figcap">냉매의 순환 — 빨강=고압, 파랑=저압</div></div>`},

{u:4,t:"냉동사이클 4대 기기의 역할",html:
`<table class="tbl">
<tr><th style="width:22%">기기</th><th>하는 일</th><th class="c">압력</th></tr>
<tr><td>🔴 <b>압축기</b></td><td>저온·저압 가스를 <span class="hl-r">고온·고압</span>으로 압축 (사이클의 심장)</td><td class="c">↑</td></tr>
<tr><td>🔴 <b>응축기</b></td><td>열을 버려 가스를 <span class="hl">액체</span>로 응축</td><td class="c">고압</td></tr>
<tr><td>🔵 <b>팽창밸브</b></td><td>교축시켜 <span class="hl">저온·저압</span>으로 낮춤</td><td class="c">↓</td></tr>
<tr><td>🔵 <b>증발기</b></td><td>증발하며 주위 <span class="hl-g">열을 흡수 = 냉방</span></td><td class="c">저압</td></tr>
</table>
<div class="defbox">실제 <span class="hl-g">냉방 효과</span>는 <span class="hl-g">증발기</span>에서 난다 (열을 빼앗음).</div>`},

{u:4,t:"히트펌프 — 냉방과 난방을 하나로",html:
`<div class="lead">냉매의 <span class="hl">흐름 방향만 바꾸면</span> 같은 기계로 냉방도 난방도 됩니다. 그 열쇠가 <span class="hl-a">사방밸브</span>입니다.</div>
<div class="fig sm"><svg viewBox="0 0 620 200">
  <defs><marker id="ah1" markerWidth="9" markerHeight="9" refX="7" refY="3" orient="auto"><path d="M0,0 L7,3 L0,6 Z" fill="#38bdf8"/></marker>
        <marker id="ah2" markerWidth="9" markerHeight="9" refX="7" refY="3" orient="auto"><path d="M0,0 L7,3 L0,6 Z" fill="#fb7185"/></marker></defs>
  <!-- 여름 -->
  <text x="150" y="24" text-anchor="middle" class="s-lab" font-size="14" fill="#38bdf8">여름 · 냉방</text>
  <rect x="30" y="40" width="100" height="50" rx="8" fill="#0e2233" stroke="#38bdf8" stroke-width="2"/>
  <text x="80" y="70" text-anchor="middle" class="s-lab" font-size="12">실내기</text>
  <rect x="170" y="40" width="100" height="50" rx="8" fill="#2c1220" stroke="#fb7185" stroke-width="2"/>
  <text x="220" y="70" text-anchor="middle" class="s-lab" font-size="12">실외기</text>
  <text x="80" y="110" text-anchor="middle" class="s-lab" font-size="11" fill="#38bdf8">증발기(열 흡수)</text>
  <text x="220" y="110" text-anchor="middle" class="s-lab" font-size="11" fill="#fb7185">응축기(열 방출)</text>
  <path d="M130 55 L168 55" stroke="#fb7185" stroke-width="3" marker-end="url(#ah2)"/>
  <text x="150" y="140" text-anchor="middle" class="s-dim" font-size="11">실내 열을 밖으로</text>
  <!-- 사방밸브 -->
  <rect x="285" y="52" width="50" height="34" rx="8" fill="#3a2f10" stroke="#fbbf24" stroke-width="2"/>
  <text x="310" y="74" text-anchor="middle" class="s-lab" font-size="11" fill="#fbbf24">사방</text>
  <text x="310" y="103" text-anchor="middle" class="s-cap">밸브로 전환</text>
  <!-- 겨울 -->
  <text x="470" y="24" text-anchor="middle" class="s-lab" font-size="14" fill="#fb7185">겨울 · 난방</text>
  <rect x="350" y="40" width="100" height="50" rx="8" fill="#2c1220" stroke="#fb7185" stroke-width="2"/>
  <text x="400" y="70" text-anchor="middle" class="s-lab" font-size="12">실내기</text>
  <rect x="490" y="40" width="100" height="50" rx="8" fill="#0e2233" stroke="#38bdf8" stroke-width="2"/>
  <text x="540" y="70" text-anchor="middle" class="s-lab" font-size="12">실외기</text>
  <text x="400" y="110" text-anchor="middle" class="s-lab" font-size="11" fill="#fb7185">응축기(열 방출)</text>
  <text x="540" y="110" text-anchor="middle" class="s-lab" font-size="11" fill="#38bdf8">증발기(열 흡수)</text>
  <path d="M488 55 L452 55" stroke="#fb7185" stroke-width="3" marker-end="url(#ah2)"/>
  <text x="470" y="140" text-anchor="middle" class="s-dim" font-size="11">바깥 열을 안으로</text>
  <text x="310" y="180" text-anchor="middle" class="s-lab" font-size="12" fill="#fbbf24">실내기·실외기의 역할이 서로 바뀐다</text>
</svg><div class="figcap">사방밸브가 냉매 방향을 바꿔 실내기↔실외기 역할을 교대</div></div>
<table class="tbl">
<tr><th></th><th>실내기 역할</th><th>실외기 역할</th></tr>
<tr><td><b class="hl">냉방</b></td><td>{{증발기}} (열 흡수)</td><td>{{응축기}} (열 방출)</td></tr>
<tr><td><b class="hl-r">난방</b></td><td>{{응축기}} (열 방출)</td><td>{{증발기}} (열 흡수)</td></tr>
</table>
<div class="defbox">히트펌프는 열을 <b>만드는</b> 게 아니라 <span class="hl">퍼 옮기는</span> 것 — 그래서 효율이 좋습니다.</div>`},

{u:4,t:"냉동 부속기기와 출력단자",html:
`<div class="grid2">
<div>
<table class="tbl">
<tr><th>부속</th><th>역할</th></tr>
<tr><td>수액기</td><td>{{액냉매를 일시 저장}}</td></tr>
<tr><td>필터 드라이어</td><td>{{수분·이물질 제거}}</td></tr>
<tr><td>전자밸브(S.V)</td><td>{{전원 ON/OFF로 흐름 통제}}</td></tr>
</table>
</div>
<div>
<table class="tbl">
<tr><th>단자</th><th>무엇의 모터?</th></tr>
<tr><td><b>COMP</b></td><td>{{압축기}} 모터</td></tr>
<tr><td><b>CFM</b></td><td>{{응축기}} 팬 모터</td></tr>
<tr><td><b>EFM</b></td><td>{{증발기}} 팬 모터</td></tr>
<tr><td><b>S.V</b></td><td>{{주배관 전자밸브}}</td></tr>
</table>
</div>
</div>
<div class="keyrow"><span class="k">C=Compressor · F=Fan · E=Evaporator · S.V=Solenoid Valve</span></div>`},

{u:4,t:"표준 냉동 시스템 계통도",html:
`<div class="ssub">실제 냉동 실험장치의 계통도입니다. 부품과 출력 단자를 함께 봅니다.</div>
<div class="figimg"><img src="img/refrig-system.jpg" alt="표준 냉동 시스템 계통도"></div>
<table class="tbl">
<tr><th>단자</th><th>의미</th><th>단자</th><th>의미</th></tr>
<tr><td><b>COMP</b></td><td>{{압축기 모터}}</td><td><b>EFM</b></td><td>{{증발기 팬 모터}}</td></tr>
<tr><td><b>CFM</b></td><td>{{응축기 팬 모터}}</td><td><b>S.V</b></td><td>{{주배관 전자밸브}}</td></tr>
</table>`},

{u:4,t:"공기조화기(AHU)의 구성",html:
`<div class="ssub">외기·환기를 받아 순서대로 다듬어 실로 보냅니다.</div>
<div class="fig"><svg viewBox="0 0 620 150">
  <rect x="20" y="45" width="580" height="70" rx="10" fill="#0e1f3d" stroke="#2f4a80" stroke-width="2"/>
  <g font-size="12" text-anchor="middle">
  <rect x="40" y="60" width="90" height="40" rx="6" fill="#12233f" stroke="#38bdf8"/><text x="85" y="84" class="s-lab">여과기</text>
  <rect x="150" y="60" width="90" height="40" rx="6" fill="#12233f" stroke="#38bdf8"/><text x="195" y="78" class="s-lab" font-size="11">냉각/가열</text><text x="195" y="92" class="s-lab" font-size="11">코일</text>
  <rect x="260" y="60" width="90" height="40" rx="6" fill="#12233f" stroke="#38bdf8"/><text x="305" y="84" class="s-lab">가습기</text>
  <rect x="370" y="60" width="90" height="40" rx="6" fill="#12233f" stroke="#38bdf8"/><text x="415" y="84" class="s-lab">송풍기</text>
  <text x="530" y="78" class="s-lab" fill="#34d399">→ 실로</text>
  </g>
  <text x="15" y="85" text-anchor="end" class="s-cap">공기</text>
  <path d="M130 80 L148 80" stroke="#22d3ee" stroke-width="2" marker-end="url(#a5)"/>
  <path d="M240 80 L258 80" stroke="#22d3ee" stroke-width="2" marker-end="url(#a5)"/>
  <path d="M350 80 L368 80" stroke="#22d3ee" stroke-width="2" marker-end="url(#a5)"/>
  <defs><marker id="a5" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#22d3ee"/></marker></defs>
</svg><div class="figcap">여과 → 냉각/가열 → 가습 → 송풍</div></div>
<div class="defbox">AHU는 공기의 <span class="hl">온도·습도·청정도</span>를 한 곳에서 종합 조정.</div>`},

/* ═══════════ 단원 5 · 자동제어 ═══════════ */
{u:5,t:"자동제어의 4요소",html:
`<div class="lead">자동제어는 <span class="hl">측정 → 비교 → 판단 → 수정</span>을 스스로 반복합니다.</div>
<div class="fig"><svg viewBox="0 0 620 220">
  <defs><marker id="a6" markerWidth="10" markerHeight="10" refX="7" refY="3" orient="auto"><path d="M0,0 L7,3 L0,6 Z" fill="#a78bfa"/></marker></defs>
  <circle cx="150" cy="70" r="42" fill="#1c1633" stroke="#a78bfa" stroke-width="2"/><text x="150" y="66" text-anchor="middle" class="s-lab">측정</text><text x="150" y="84" text-anchor="middle" class="s-cap">검출부</text>
  <circle cx="470" cy="70" r="42" fill="#1c1633" stroke="#a78bfa" stroke-width="2"/><text x="470" y="66" text-anchor="middle" class="s-lab">비교</text><text x="470" y="84" text-anchor="middle" class="s-cap">목푯값과</text>
  <circle cx="470" cy="170" r="42" fill="#1c1633" stroke="#a78bfa" stroke-width="2"/><text x="470" y="166" text-anchor="middle" class="s-lab">판단</text><text x="470" y="184" text-anchor="middle" class="s-cap">조절부</text>
  <circle cx="150" cy="170" r="42" fill="#1c1633" stroke="#a78bfa" stroke-width="2"/><text x="150" y="166" text-anchor="middle" class="s-lab">수정</text><text x="150" y="184" text-anchor="middle" class="s-cap">조작부</text>
  <path d="M192 70 L426 70" stroke="#a78bfa" stroke-width="2.5" marker-end="url(#a6)"/>
  <path d="M470 112 L470 126" stroke="#a78bfa" stroke-width="2.5" marker-end="url(#a6)"/>
  <path d="M428 170 L194 170" stroke="#a78bfa" stroke-width="2.5" marker-end="url(#a6)"/>
  <path d="M150 128 L150 114" stroke="#a78bfa" stroke-width="2.5" marker-end="url(#a6)"/>
</svg><div class="figcap">네 요소가 계속 도는 폐회로</div></div>
<div class="keyrow"><span class="k">외운다: <b>측·비·판·수</b></span></div>`},

{u:5,t:"제어계 = 사람 몸에 비유",html:
`<div class="ssub">자동제어의 세 부분은 사람이 물탱크 수위를 맞추는 것과 같습니다.</div>
<div class="fig"><svg viewBox="0 0 620 190">
  <g text-anchor="middle" font-size="13">
  <circle cx="110" cy="80" r="46" fill="#0e2233" stroke="#38bdf8" stroke-width="2"/><text x="110" y="66" font-size="26">👁️</text><text x="110" y="96" class="s-lab">검출부</text><text x="110" y="150" class="s-dim">눈 = 센서로 측정</text>
  <circle cx="310" cy="80" r="46" fill="#1c1633" stroke="#a78bfa" stroke-width="2"/><text x="310" y="66" font-size="26">🧠</text><text x="310" y="96" class="s-lab">조절부</text><text x="310" y="150" class="s-dim">뇌 = 비교·판단</text>
  <circle cx="510" cy="80" r="46" fill="#0b2019" stroke="#34d399" stroke-width="2"/><text x="510" y="66" font-size="26">✋</text><text x="510" y="96" class="s-lab">조작부</text><text x="510" y="150" class="s-dim">손 = 밸브 조작</text>
  <path d="M156 80 L262 80" stroke="#9db0d6" stroke-width="2" marker-end="url(#a7)"/>
  <path d="M356 80 L462 80" stroke="#9db0d6" stroke-width="2" marker-end="url(#a7)"/>
  <defs><marker id="a7" markerWidth="9" markerHeight="9" refX="7" refY="3" orient="auto"><path d="M0,0 L7,3 L0,6 Z" fill="#9db0d6"/></marker></defs>
  </g>
</svg></div>
<div class="keyrow"><span class="k"><b>목푯값</b> = {{원하는 값}}</span><span class="k"><b>측정값</b> = {{지금 값}}</span></div>`},

{u:5,t:"시퀀스 제어 vs 피드백 제어",html:
`<div class="grid2">
<div class="fig"><svg viewBox="0 0 280 130">
  <text x="140" y="18" text-anchor="middle" class="s-lab" font-size="13" fill="#fbbf24">시퀀스 제어</text>
  <g font-size="11" text-anchor="middle">
  <rect x="20" y="50" width="55" height="34" rx="6" fill="#12233f" stroke="#fbbf24"/><text x="47" y="71">1단계</text>
  <rect x="112" y="50" width="55" height="34" rx="6" fill="#12233f" stroke="#fbbf24"/><text x="140" y="71">2단계</text>
  <rect x="204" y="50" width="55" height="34" rx="6" fill="#12233f" stroke="#fbbf24"/><text x="232" y="71">3단계</text>
  <path d="M75 67 L110 67" stroke="#fbbf24" stroke-width="2" marker-end="url(#a8)"/>
  <path d="M167 67 L202 67" stroke="#fbbf24" stroke-width="2" marker-end="url(#a8)"/>
  </g>
  <text x="140" y="112" text-anchor="middle" class="s-dim" font-size="11">정해진 순서대로 진행</text>
  <defs><marker id="a8" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#fbbf24"/></marker></defs>
</svg></div>
<div class="fig"><svg viewBox="0 0 280 130">
  <text x="140" y="18" text-anchor="middle" class="s-lab" font-size="13" fill="#a78bfa">피드백 제어</text>
  <g font-size="11" text-anchor="middle">
  <rect x="40" y="42" width="70" height="32" rx="6" fill="#1c1633" stroke="#a78bfa"/><text x="75" y="62">제어</text>
  <rect x="175" y="42" width="70" height="32" rx="6" fill="#1c1633" stroke="#a78bfa"/><text x="210" y="62">결과</text>
  <path d="M110 58 L173 58" stroke="#a78bfa" stroke-width="2" marker-end="url(#a9)"/>
  <path d="M210 74 Q210 100 143 100 Q75 100 75 76" fill="none" stroke="#a78bfa" stroke-width="2" stroke-dasharray="4 3" marker-end="url(#a9)"/>
  <text x="143" y="115">되먹임(비교·수정)</text>
  </g>
  <defs><marker id="a9" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#a78bfa"/></marker></defs>
</svg></div>
</div>
<table class="tbl">
<tr><th></th><th>시퀀스 제어</th><th>피드백 제어</th></tr>
<tr><td>방식</td><td>{{정해진 순서대로}}</td><td>{{결과를 되먹임해 수정}}</td></tr>
<tr><td>예</td><td>{{엘리베이터}}·보일러 연소</td><td>{{실온 유지}}·수위 제어</td></tr>
</table>`},

{u:5,t:"시퀀스 회로 ① 자기유지 · ② 인터록",html:
`<div class="grid2">
<div class="fig"><svg viewBox="0 0 280 150">
  <text x="140" y="16" text-anchor="middle" class="s-lab" font-size="13" fill="#38bdf8">자기유지</text>
  <line x1="30" y1="35" x2="30" y2="120" stroke="#2f4a80"/><line x1="250" y1="35" x2="250" y2="120" stroke="#2f4a80"/>
  <!-- PB -->
  <line x1="30" y1="50" x2="90" y2="50" stroke="#38bdf8" stroke-width="2"/><circle cx="105" cy="50" r="8" fill="none" stroke="#38bdf8" stroke-width="2"/><text x="105" y="40" text-anchor="middle" class="s-cap">PB</text><line x1="120" y1="50" x2="200" y2="50" stroke="#38bdf8" stroke-width="2"/>
  <!-- Ry-a 병렬 -->
  <line x1="30" y1="85" x2="95" y2="85" stroke="#22d3ee" stroke-width="2"/><rect x="95" y="79" width="24" height="12" fill="none" stroke="#22d3ee" stroke-width="2"/><text x="107" y="103" text-anchor="middle" class="s-cap" fill="#22d3ee">Ry-a</text><line x1="119" y1="85" x2="200" y2="85" stroke="#22d3ee" stroke-width="2"/>
  <line x1="200" y1="50" x2="200" y2="85" stroke="#38bdf8" stroke-width="2"/>
  <circle cx="225" cy="67" r="13" fill="none" stroke="#fbbf24" stroke-width="2"/><text x="225" y="72" text-anchor="middle" font-size="11" fill="#fbbf24">Ry</text>
  <line x1="200" y1="67" x2="212" y2="67" stroke="#fbbf24" stroke-width="2"/><line x1="238" y1="67" x2="250" y2="67" stroke="#fbbf24" stroke-width="2"/>
  <text x="140" y="140" text-anchor="middle" class="s-dim" font-size="10.5">눌렀다 떼도 Ry-a로 계속 켜짐</text>
</svg></div>
<div class="fig"><svg viewBox="0 0 280 150">
  <text x="140" y="16" text-anchor="middle" class="s-lab" font-size="13" fill="#fb7185">인터록</text>
  <g font-size="11" text-anchor="middle">
  <rect x="35" y="40" width="80" height="34" rx="6" fill="#12233f" stroke="#fb7185"/><text x="75" y="61">회로 1 (Ry1)</text>
  <rect x="165" y="40" width="80" height="34" rx="6" fill="#12233f" stroke="#fb7185"/><text x="205" y="61">회로 2 (Ry2)</text>
  <path d="M115 50 L163 50" stroke="#fb7185" stroke-width="2" stroke-dasharray="3 3" marker-end="url(#ax)"/>
  <path d="M165 64 L117 64" stroke="#fb7185" stroke-width="2" stroke-dasharray="3 3" marker-end="url(#ax)"/>
  <text x="140" y="100" class="s-lab" fill="#fb7185" font-size="12">서로 b접점으로 차단</text>
  <text x="140" y="122" class="s-dim" font-size="10.5">하나 켜지면 다른 하나 잠김</text>
  </g>
  <defs><marker id="ax" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#fb7185"/></marker></defs>
</svg></div>
</div>
<table class="tbl">
<tr><th>회로</th><th>동작</th></tr>
<tr><td><b class="hl">자기유지</b></td><td>순간 입력이 사라져도 <span class="hl">Ry-a(병렬)</span>로 계속 켜짐 · PB2로 정지</td></tr>
<tr><td><b class="hl-r">인터록</b></td><td>둘 중 <span class="hl-r">하나만</span> 동작, 상대 b접점으로 서로 차단(선입 우선)</td></tr>
</table>`},

{u:5,t:"실제 회로도 — 자기유지 · 인터록",html:
`<div class="ssub">시험에 나오는 실제 회로도입니다. 이름과 동작을 눈에 익히세요.</div>
<div class="imgrow">
  <div><div class="figimg"><img src="img/self-hold.png" alt="자기유지 회로도"></div><div class="figcap">자기유지 — PB1 {{기동}}, PB2 {{정지}}, {{Ry-a}}로 유지</div></div>
  <div><div class="figimg"><img src="img/interlock.png" alt="인터록 회로도"></div><div class="figcap">인터록 — PB1→{{Ry1·RL}}, PB2→{{Ry2·GL}}, 서로 차단</div></div>
</div>`},

{u:5,t:"시퀀스 회로 ③ 지연동작 · ④ 일정시간동작",html:
`<div class="ssub">둘 다 타이머를 쓰지만 '늦는 지점'이 다릅니다.</div>
<div class="fig"><svg viewBox="0 0 620 190">
  <g font-size="11">
  <!-- 지연동작 -->
  <text x="20" y="30" class="s-lab" fill="#fbbf24">지연동작 (늦게 ON)</text>
  <text x="20" y="55" class="s-cap">입력</text>
  <polyline points="70,60 130,60 130,40 300,40 300,60 360,60" fill="none" stroke="#9db0d6" stroke-width="2"/>
  <text x="20" y="90" class="s-cap">출력</text>
  <polyline points="70,95 200,95 200,75 300,75 300,95 360,95" fill="none" stroke="#fbbf24" stroke-width="2.5"/>
  <line x1="130" y1="40" x2="130" y2="100" stroke="#2f4a80" stroke-dasharray="2 2"/><line x1="200" y1="75" x2="200" y2="100" stroke="#fbbf24" stroke-dasharray="2 2"/>
  <text x="165" y="115" text-anchor="middle" class="s-lab" font-size="10" fill="#fbbf24">← 설정시간 →</text>
  <!-- 일정시간동작 -->
  <text x="400" y="30" class="s-lab" fill="#34d399">일정시간동작 (늦게 OFF)</text>
  <text x="400" y="55" class="s-cap">입력</text>
  <polyline points="440,60 470,60 470,40 500,40 500,60 600,60" fill="none" stroke="#9db0d6" stroke-width="2"/>
  <text x="400" y="90" class="s-cap">출력</text>
  <polyline points="440,95 470,95 470,75 560,75 560,95 600,95" fill="none" stroke="#34d399" stroke-width="2.5"/>
  <line x1="470" y1="40" x2="470" y2="100" stroke="#2f4a80" stroke-dasharray="2 2"/><line x1="560" y1="75" x2="560" y2="100" stroke="#34d399" stroke-dasharray="2 2"/>
  <text x="515" y="115" text-anchor="middle" class="s-lab" font-size="10" fill="#34d399">← 설정시간 →</text>
  </g>
</svg><div class="figcap">타임차트 — 입력(회색) 대비 출력(색)의 타이밍</div></div>
<table class="tbl">
<tr><th>회로</th><th>켜짐(ON)</th><th>꺼짐(OFF)</th></tr>
<tr><td><b class="hl-a">지연동작</b></td><td>설정시간 뒤 <span class="hl-a">늦게</span></td><td>입력과 함께</td></tr>
<tr><td><b class="hl-g">일정시간동작</b></td><td>입력과 <span class="hl-g">동시</span></td><td>설정시간 뒤 늦게</td></tr>
</table>`},

{u:5,t:"실제 회로도 — 지연동작 · 일정시간동작",html:
`<div class="ssub">두 회로의 회로도와 타임차트를 비교해 보세요.</div>
<div class="imgrow">
  <div><div class="figimg"><img src="img/delay.png" alt="지연동작 회로도"></div><div class="figcap">지연동작 — 설정 시간 뒤 늦게 ON</div></div>
  <div><div class="figimg"><img src="img/fixedtime.png" alt="일정시간동작 회로도"></div><div class="figcap">일정시간동작 — 동시에 ON, 시간 뒤 OFF</div></div>
</div>
<div class="defbox">공통 소자는 <span class="hl-a">타이머(T)</span> — '늦는 지점'만 다르다.</div>`},

{u:5,t:"공조용 자동제어기기",html:
`<table class="tbl">
<tr><th style="width:26%">기기</th><th>역할</th><th>제어 대상</th></tr>
<tr><td><b>서모스탯</b><br><span class="s-cap">온도조절기</span></td><td>온도를 검출해 냉·난방 기기 제어</td><td class="c">온도</td></tr>
<tr><td><b>휴미디스탯</b><br><span class="s-cap">습도조절기</span></td><td>습도를 검출해 가습·감습 제어</td><td class="c">습도</td></tr>
<tr><td><b>검출기(센서)</b></td><td>온도·습도·압력·유량 측정</td><td class="c">측정</td></tr>
<tr><td><b>조작기</b></td><td>밸브·댐퍼를 여닫아 유량 조절</td><td class="c">수정</td></tr>
</table>
<div class="defbox">서모스탯 = <span class="hl">온도</span> 스위치, 휴미디스탯 = <span class="hl">습도</span> 스위치.</div>`},

{u:5,t:"제어 동작의 종류 — 2위치·비례·PID",html:
`<div class="ssub">'어떻게 조절하느냐'에 따라 온도가 목푯값에 다가가는 모습이 달라집니다.</div>
<div class="fig sm"><svg viewBox="0 0 620 180">
  <line x1="40" y1="150" x2="600" y2="150" stroke="#2f4a80" stroke-width="1.5"/>
  <line x1="40" y1="150" x2="40" y2="25" stroke="#2f4a80" stroke-width="1.5"/>
  <text x="34" y="24" text-anchor="end" class="s-cap">온도</text>
  <text x="596" y="168" text-anchor="end" class="s-cap">시간 →</text>
  <line x1="40" y1="70" x2="600" y2="70" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="6 4"/>
  <text x="606" y="74" text-anchor="end" class="s-cap" fill="#94a3b8">목푯값</text>
  <polyline points="40,140 90,55 140,88 190,58 240,86 290,60 340,84 390,62 440,82 490,64 540,80 590,66"
    fill="none" stroke="#fb7185" stroke-width="2.5"/>
  <polyline points="40,140 100,96 160,88 230,86 320,85 420,85 520,85 590,85"
    fill="none" stroke="#fbbf24" stroke-width="2.5"/>
  <polyline points="40,140 100,74 150,66 200,69 260,70 340,70 440,70 590,70"
    fill="none" stroke="#34d399" stroke-width="3"/>
  <g font-size="11">
  <rect x="380" y="118" width="12" height="4" fill="#fb7185"/><text x="398" y="124" class="s-lab" fill="#fb7185">2위치(ON-OFF)</text>
  <rect x="380" y="132" width="12" height="4" fill="#fbbf24"/><text x="398" y="138" class="s-lab" fill="#fbbf24">비례(P) — 오차 남음</text>
  <rect x="380" y="146" width="12" height="4" fill="#34d399"/><text x="398" y="152" class="s-lab" fill="#34d399">PID — 정확히 수렴</text>
  </g>
</svg><div class="figcap">목푯값에 다가가는 모습 비교</div></div>
<table class="tbl">
<tr><th style="width:22%">동작</th><th>방식</th><th>특징</th></tr>
<tr><td><b class="hl-r">2위치(ON-OFF)</b></td><td>켜거나 끄거나 <b>둘 중 하나</b></td><td>단순·저렴, {{계속 오르내림}}</td></tr>
<tr><td><b class="hl-a">비례(P)</b></td><td>오차 크기에 <b>비례</b>해 조절</td><td>부드럽지만 {{오차가 남음}}</td></tr>
<tr><td><b class="hl-g">PID</b></td><td>비례+적분+미분을 함께</td><td>가장 정밀 — {{목푯값에 정확히}}</td></tr>
</table>
<div class="defbox">가정용 보일러·에어컨은 주로 <span class="hl-r">2위치</span>, 정밀 공조(전산실·공장)는 <span class="hl-g">PID</span>를 씁니다.</div>`},

/* ═══════════ 단원 6 · 시공 ═══════════ */
{u:6,t:"물배관 — 밀폐 vs 개방",html:
`<div class="grid2">
<div class="fig"><svg viewBox="0 0 280 168">
  <text x="140" y="16" text-anchor="middle" class="s-lab" font-size="13" fill="#38bdf8">밀폐순환식</text>
  <rect x="120" y="32" width="30" height="22" rx="5" fill="#0e2233" stroke="#38bdf8" stroke-width="2"/>
  <text x="158" y="47" class="s-cap">팽창수조</text>
  <rect x="40" y="58" width="200" height="80" rx="40" fill="none" stroke="#38bdf8" stroke-width="3"/>
  <text x="140" y="102" text-anchor="middle" class="s-dim" font-size="11">닫힌 고리</text>
</svg></div>
<div class="fig"><svg viewBox="0 0 280 168">
  <text x="140" y="16" text-anchor="middle" class="s-lab" font-size="13" fill="#34d399">개방순환식</text>
  <text x="186" y="50" font-size="15">☁️</text>
  <rect x="108" y="32" width="60" height="26" rx="4" fill="#0b2019" stroke="#34d399" stroke-width="2"/>
  <text x="138" y="49" text-anchor="middle" class="s-cap">냉각탑</text>
  <path d="M60 132 L60 58 L108 58" fill="none" stroke="#34d399" stroke-width="3"/>
  <path d="M168 58 L220 58 L220 132 L60 132" fill="none" stroke="#34d399" stroke-width="3"/>
  <text x="140" y="156" text-anchor="middle" class="s-dim" font-size="11">일부가 대기에 열림</text>
</svg></div>
</div>
<div class="keyrow"><span class="k"><b>{{팽창수조}}</b>: 밀폐 배관의 물 {{팽창·수축}}을 흡수</span></div>`},

{u:6,t:"수온 기준",html:
`<div class="ssub">쓰임에 따라 물의 온도가 정해져 있습니다.</div>
<table class="tbl">
<tr><th>구분</th><th>온도</th><th>쓰임</th></tr>
<tr><td><b class="hl">냉수</b></td><td>5~10 ℃</td><td>일반 냉방</td></tr>
<tr><td><b>냉각수</b></td><td>20~40 ℃</td><td>냉동기 응축기 냉각</td></tr>
<tr><td><b class="hl-r">온수</b></td><td>40~60 ℃</td><td>일반 난방 (직접난방 80℃)</td></tr>
<tr><td><b>고온수</b></td><td>120~180 ℃</td><td>지역난방(가압)</td></tr>
</table>
<div class="defbox">순서로 기억 — 냉수(찬물) → 냉각수 → 온수 → 고온수 로 온도가 올라간다.</div>`},

{u:6,t:"증기트랩과 신축이음",html:
`<div class="grid2">
<div class="fig"><svg viewBox="0 0 280 150">
  <text x="140" y="18" text-anchor="middle" class="s-lab" font-size="13" fill="#fbbf24">증기트랩</text>
  <line x1="20" y1="80" x2="110" y2="80" stroke="#fb7185" stroke-width="6"/><text x="60" y="70" text-anchor="middle" class="s-cap" fill="#fb7185">증기+응축수</text>
  <rect x="110" y="60" width="60" height="40" rx="8" fill="#3a2f10" stroke="#fbbf24" stroke-width="2"/><text x="140" y="84" text-anchor="middle" class="s-cap">트랩</text>
  <line x1="170" y1="80" x2="260" y2="80" stroke="#38bdf8" stroke-width="6"/><text x="215" y="70" text-anchor="middle" class="s-cap" fill="#38bdf8">응축수만</text>
  <text x="140" y="130" text-anchor="middle" class="s-dim" font-size="11">증기는 막고 물만 통과</text>
</svg></div>
<div>
<table class="tbl">
<tr><th colspan="2">신축이음 4종</th></tr>
<tr><td>{{루프}}형</td><td>관을 구부려 흡수</td></tr>
<tr><td>{{슬리브}}형</td><td>미끄럼으로 흡수</td></tr>
<tr><td>{{벨로즈}}형</td><td>주름관으로 흡수</td></tr>
<tr><td>{{스위블}}형</td><td>이음쇠 회전으로 흡수</td></tr>
</table>
</div>
</div>
<div class="keyrow"><span class="k"><b>신축이음</b> = 온도 변화에 따른 관의 <b>늘고 줆</b>을 흡수</span></div>`},

{u:6,t:"냉매배관의 4구간",html:
`<div class="fig"><svg viewBox="0 0 620 210">
  <defs><marker id="am" markerWidth="10" markerHeight="10" refX="7" refY="3" orient="auto"><path d="M0,0 L7,3 L0,6 Z" fill="#8aa"/></marker></defs>
  <rect x="80" y="150" width="110" height="45" rx="8" fill="#0e1f3d" stroke="#fb7185" stroke-width="2"/><text x="135" y="177" text-anchor="middle" class="s-lab" font-size="13">압축기</text>
  <rect x="80" y="30" width="110" height="45" rx="8" fill="#0e1f3d" stroke="#fb7185" stroke-width="2"/><text x="135" y="57" text-anchor="middle" class="s-lab" font-size="13">응축기</text>
  <rect x="430" y="30" width="110" height="45" rx="8" fill="#0e1f3d" stroke="#38bdf8" stroke-width="2"/><text x="485" y="57" text-anchor="middle" class="s-lab" font-size="13">팽창밸브</text>
  <rect x="430" y="150" width="110" height="45" rx="8" fill="#0e1f3d" stroke="#38bdf8" stroke-width="2"/><text x="485" y="177" text-anchor="middle" class="s-lab" font-size="13">증발기</text>
  <path d="M135 150 L135 77" stroke="#fb7185" stroke-width="4" marker-end="url(#am)"/><text x="90" y="115" class="s-lab" font-size="11" fill="#fb7185">① 고압가스</text>
  <path d="M190 52 L428 52" stroke="#fb7185" stroke-width="4" marker-end="url(#am)"/><text x="300" y="42" text-anchor="middle" class="s-lab" font-size="11" fill="#fb7185">② 고압액</text>
  <path d="M485 77 L485 148" stroke="#38bdf8" stroke-width="4" marker-end="url(#am)"/><text x="498" y="115" class="s-lab" font-size="11" fill="#38bdf8">③ 저압액</text>
  <path d="M430 172 L192 172" stroke="#38bdf8" stroke-width="4" marker-end="url(#am)"/><text x="300" y="192" text-anchor="middle" class="s-lab" font-size="11" fill="#38bdf8">④ 저압가스</text>
</svg><div class="figcap">고압가스 → 고압액 → 저압액 → 저압가스</div></div>
<div class="keyrow"><span class="k">굴곡부는 {{적게}}, 곡률반경은 {{크게}}, 배관은 {{짧게}}</span></div>`},

{u:6,t:"안전 — 전기화재·가스·안전장치",html:
`<div class="grid2">
<div>
<table class="tbl">
<tr><th>전기화재</th><th class="c">구분</th></tr>
<tr><td>누전 · 합선 · 과전류 · 노후</td><td class="c no">원인</td></tr>
<tr><td>접지 · 정기 점검</td><td class="c yes">예방</td></tr>
</table>
</div>
<div>
<ul class="clean">
<li>안전관리 목적 = <span class="hl">사고 미연 방지</span></li>
<li>가스: 사용 후 <span class="hl">밸브 잠금</span>, 누출 시 스파크 금지</li>
<li>안전장치는 <span class="hl-r">임의 제거 금지</span></li>
</ul>
</div>
</div>
<div class="defbox"><span class="hl-r">접지</span>는 화재의 <b>원인이 아니라 예방책</b>! (자주 나오는 함정)</div>`},

{u:6,t:"시운전과 유지관리",html:
`<div class="lead">설치가 끝이 아닙니다. <span class="hl">제대로 도는지 확인(시운전)</span>하고 <span class="hl-g">꾸준히 관리</span>해야 성능이 유지됩니다.</div>
<table class="tbl">
<tr><th style="width:24%">단계</th><th>하는 일</th></tr>
<tr><td><b>시운전 전 점검</b></td><td>배관·덕트 누설, 전기 결선, 회전 방향, 안전장치 작동</td></tr>
<tr><td><b class="hl">TAB</b><br><span class="s-cap">시험·조정·평가</span></td><td>풍량·수량을 설계값에 맞게 {{조정}}하고 성능을 평가</td></tr>
<tr><td><b>인수인계</b></td><td>운전 방법·도면·이력 인계</td></tr>
</table>
<div class="grid2">
<div>
<table class="tbl">
<tr><th>대상</th><th>관리</th></tr>
<tr><td>공기여과기(필터)</td><td>{{정기 청소·교체}}</td></tr>
<tr><td>냉각탑</td><td>수질 관리·청소</td></tr>
<tr><td>냉매</td><td>누설 점검·충전량 확인</td></tr>
<tr><td>벨트·베어링</td><td>장력·윤활 점검</td></tr>
</table>
</div>
<div class="defbox" style="border-color:#fb7185"><b>필터를 방치하면?</b><br>
① 풍량 감소 → 냉난방 능력 저하<br>
② 송풍기 부하 증가 → <b>전기요금 상승</b><br>
③ 실내 공기질 악화<br>
<span class="s-cap">가장 쉽고 효과 큰 관리가 필터 청소!</span></div>
</div>`},

/* ───── 마무리 ───── */
{u:0,t:"정리 & 다음 단계",html:
`<div class="cover">
  <div class="big">✅</div>
  <h1>오늘의 6단원 정리</h1>
  <p style="text-align:left;max-width:520px;margin:14px auto 0">
  <b style="color:#38bdf8">1 기초</b> 현열·잠열, 온·습도<br>
  <b style="color:#fb7185">2 부하</b> 냉방=빼기·난방=더하기, 계산식<br>
  <b style="color:#34d399">3 설비</b> 4대 구성, 공조 방식, 환기 1·2·3종<br>
  <b style="color:#fbbf24">4 시스템</b> 보일러, 냉동사이클(압·응·팽·증)<br>
  <b style="color:#a78bfa">5 자동제어</b> 4요소, 시퀀스 회로 4종<br>
  <b style="color:#f472b6">6 시공</b> 배관·수온·트랩·냉매배관·안전</p>
  <div class="tip">이제 게임으로 익히고, 점검으로 확인해요!</div>
  <div style="margin-top:12px">
    <a class="cta" href="game.html">🎮 개념 게임</a>
    <a class="cta g" href="check.html">📝 실력 점검</a>
  </div>
</div>`}

];

/* ══════════════ 발문 — 슬라이드 제목으로 연결 ══════════════
   💬 버튼(또는 Q키)을 누르면 나타난다. 설명 → 빈칸 → 발문 순서로 쓰면 좋다. */
var ASKS = {
  "공기조화란?":[
    "지금 이 교실에서 공조가 조절하는 4가지 중, 지금 <b>가장 불편한</b> 것은 무엇인가요?",
    "에어컨이 <b>온도만</b> 낮춘다면 왜 여전히 불쾌할까요?"],
  "보건용 공조 vs 산업용 공조":[
    "반도체 공장은 왜 사람이 아니라 <b>제품</b> 기준으로 온·습도를 맞출까요?",
    "우리 학교 실습실은 보건용일까요, 산업용일까요? 그 이유는?"],
  "현열과 잠열":[
    "여름에 빨래가 마르면서 주변이 <b>시원해지는</b> 이유는 무엇일까요?",
    "에어컨 밑에 물이 뚝뚝 떨어지는 것은 현열·잠열 중 어느 쪽 결과일까요?"],
  "온도의 세 가지":[
    "비 오는 날 건구와 습구 온도의 차이는 <b>커질까요, 작아질까요?</b>",
    "차가운 음료수 캔에 물방울이 맺히는 온도를 무엇이라고 하나요?"],
  "습도와 습공기선도":[
    "같은 30℃인데 사막보다 장마철이 더 덥게 느껴지는 이유는?",
    "겨울철 실내가 건조할 때 <b>가습</b>을 하면 습공기선도에서 어느 쪽으로 이동할까요?"],
  "열부하란?":[
    "교실에 학생이 30명 있을 때와 5명일 때, 냉방부하는 어떻게 달라질까요?",
    "난방부하를 <b>너무 작게</b> 계산해 설비를 놓으면 겨울에 어떤 일이 생길까요?"],
  "부하의 구성요소":[
    "여름에 커튼(블라인드)을 치면 어떤 부하가 줄어들까요?",
    "우리 교실에서 열을 내는 것들을 모두 찾아볼까요?"],
  "냉방·난방 부하 계산 포함 여부":[
    "사람과 조명의 열은 왜 난방에서는 <b>계산에 넣지 않을까요?</b>",
    "틈새바람은 왜 냉방·난방 <b>모두</b> 고려해야 할까요?"],
  "부하 계산의 기초식":[
    "현열식에 <b>온도차</b>가, 잠열식에 <b>절대습도차</b>가 들어가는 이유는?",
    "교실(30명)의 필요 환기량은 대략 얼마일까요? 계산해 봅시다."],
  "공기조화설비의 4대 구성":[
    "우리 학교 건물에서 열원장치는 <b>어디에</b> 있을까요?",
    "4대 구성 중 하나가 고장 나면 어떤 일이 생길지 골라서 말해 볼까요?"],
  "공조 방식의 분류":[
    "우리 교실 에어컨은 어떤 방식일까요? 왜 그렇게 생각하나요?",
    "큰 건물에서 <b>덕트 방식</b>을 쓰는 이유는 무엇일까요?"],
  "정풍량(CAV) vs 변풍량(VAV)":[
    "빈 회의실에도 같은 바람이 계속 나온다면 무엇이 낭비될까요?",
    "VAV가 에너지 절약형인 까닭을 <b>내 말로</b> 설명해 봅시다."],
  "환기 — 1·2·3종":[
    "화장실을 <b>부압</b>으로 만드는 이유는 무엇일까요?",
    "수술실이 <b>정압</b>이어야 하는 이유는? 반대로 하면 어떤 위험이 있을까요?"],
  "온열원기기 — 보일러의 3대 구성":[
    "보일러에서 <b>안전장치</b>가 특히 중요한 이유는 무엇일까요?",
    "우리 집 보일러의 연료는 무엇인가요? 종류별 장단점은?"],
  "난방 방식":[
    "우리나라가 <b>온돌(복사난방)</b>을 발전시킨 이유는 무엇일까요?",
    "지역난방 아파트에 사는 친구가 있나요? 개별난방과 무엇이 다를까요?"],
  "냉열원 — 냉동사이클 ★":[
    "냉매는 왜 <b>돌고 도는</b> 걸까요? 한 번 쓰고 버리면 안 될까요?",
    "에어컨 실외기가 <b>뜨거운 바람</b>을 내뿜는 이유는 무엇일까요?"],
  "냉동사이클 4대 기기의 역할":[
    "실제로 <b>시원해지는</b> 곳은 4개 중 어디인가요?",
    "압축기를 '심장'이라고 부르는 이유는 무엇일까요?"],
  "냉동 부속기기와 출력단자":[
    "냉매에 <b>수분</b>이 들어가면 어떤 문제가 생길까요?",
    "CFM과 EFM을 헷갈리지 않으려면 어떻게 외우면 좋을까요?"],
  "표준 냉동 시스템 계통도":[
    "계통도에서 <b>고압부와 저압부</b>의 경계는 어디일까요?",
    "전자밸브(S.V)가 닫히면 장치는 어떻게 될까요?"],
  "공기조화기(AHU)의 구성":[
    "여과기를 <b>가장 앞</b>에 두는 이유는 무엇일까요?",
    "필터를 오래 청소하지 않으면 어떤 일이 생길까요?"],
  "자동제어의 4요소":[
    "우리 주변에서 자동제어가 쓰이는 예를 3가지 찾아볼까요?",
    "4요소 중 하나가 빠지면 제어가 될까요? 어떤 문제가 생길까요?"],
  "제어계 = 사람 몸에 비유":[
    "온도조절기로 실온을 맞추는 과정을 <b>눈·뇌·손</b>으로 설명해 봅시다.",
    "센서(눈)가 고장 나면 어떤 일이 벌어질까요?"],
  "시퀀스 제어 vs 피드백 제어":[
    "엘리베이터는 어느 쪽 제어일까요? 왜 그런가요?",
    "에어컨의 실온 유지는 어느 쪽일까요?"],
  "시퀀스 회로 ① 자기유지 · ② 인터록":[
    "버튼에서 손을 떼도 기계가 계속 도는 것은 어떤 회로 덕분일까요?",
    "인터록이 없으면 정회전·역회전이 <b>동시에</b> 걸릴 때 어떤 사고가 날까요?"],
  "실제 회로도 — 자기유지 · 인터록":[
    "회로도에서 <b>Ry-a</b>를 손가락으로 짚어 볼까요?",
    "PB1을 눌렀을 때 전류가 흐르는 길을 따라가 봅시다."],
  "시퀀스 회로 ③ 지연동작 · ④ 일정시간동작":[
    "화장실 환풍기가 불을 끈 뒤에도 <b>한참 더 도는</b> 것은 어느 회로일까요?",
    "기계를 예열한 뒤에 켜야 한다면 어느 회로를 쓸까요?"],
  "실제 회로도 — 지연동작 · 일정시간동작":[
    "두 회로도에서 <b>타이머(T)</b>의 위치가 어떻게 다른지 찾아볼까요?",
    "타임차트에서 '늦는 지점'을 손으로 짚어 봅시다."],
  "공조용 자동제어기기":[
    "우리 집 보일러 온도조절기는 어떤 기기에 해당할까요?",
    "습도까지 조절해야 하는 곳은 어디일까요? (예: 미술관·전산실)"],
  "물배관 — 밀폐 vs 개방":[
    "밀폐 배관에 <b>팽창수조</b>가 없으면 어떤 일이 생길까요?",
    "개방식은 물이 공기와 닿는데, 어떤 문제가 생기기 쉬울까요?"],
  "수온 기준":[
    "냉수(5~10℃)를 더 차갑게 만들면 무조건 좋을까요?",
    "지역난방이 <b>고온수</b>를 쓰는 이유는 무엇일까요?"],
  "증기트랩과 신축이음":[
    "증기트랩이 고장 나 증기가 새어 나가면 어떤 손해가 생길까요?",
    "여름·겨울에 배관 길이가 변하는데, 이음이 없으면 어떻게 될까요?"],
  "냉매배관의 4구간":[
    "만졌을 때 <b>뜨거운</b> 배관은 4구간 중 어디일까요?",
    "굴곡을 적게, 길이를 짧게 하는 이유는 무엇일까요?"],
  "안전 — 전기화재·가스·안전장치":[
    "가스 냄새가 날 때 <b>환풍기를 켜면</b> 왜 위험할까요?",
    "안전장치가 작업에 방해될 때 어떻게 해야 할까요?"],
  "실내 공기질 — 왜 환기가 필요한가":[
    "6교시쯤 되면 <b>졸린 이유</b>가 공기와 관련 있을까요?",
    "겨울에 창문을 꼭 닫아두면 무엇이 문제가 될까요?"],
  "부하 계산 해보기 — 예제":[
    "온도차가 <b>2배</b>가 되면 현열량은 어떻게 될까요?",
    "같은 조건에서 송풍량만 줄이면 냉방이 어떻게 될까요?"],
  "덕트와 취출구 — 공기가 나오는 길":[
    "우리 교실 천장에서 <b>취출구와 흡입구</b>를 찾아볼까요?",
    "에어컨 바람이 한 사람에게만 직접 닿으면 어떤 불만이 생길까요?"],
  "히트펌프 — 냉방과 난방을 하나로":[
    "에어컨 한 대로 겨울에 난방도 되는 원리를 말해 볼까요?",
    "히트펌프가 열을 '만들지 않고 옮긴다'는 말은 무슨 뜻일까요?"],
  "제어 동작의 종류 — 2위치·비례·PID":[
    "우리 집 보일러는 온도가 <b>오르내리나요?</b> 어떤 제어일까요?",
    "전산실은 왜 정밀한 PID 제어가 필요할까요?"],
  "시운전과 유지관리":[
    "필터 청소를 안 하면 <b>전기요금</b>이 왜 오를까요?",
    "우리 집·교실 에어컨 필터는 마지막으로 언제 청소했나요?"]
};

window.UCOLOR = UCOLOR;
window.UNAME  = UNAME;
window.SLIDES = SLIDES;
window.ASKS   = ASKS;
