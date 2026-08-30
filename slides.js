/* ==============================================================
   slides.js - 공기조화설비 수업 슬라이드 화면

   * 왜 있나
     예전에는 slides.html 이 따로 있어서 겉으로 보이는 입구가 2개였다.
     이제 입구는 index.html 하나이고, 이 파일이 화면 전체를 덮는
     레이어로 슬라이드를 띄운다. 원고는 lesson.js 가 갖는다.

   * 쓰는 법
     <script src="lesson.js"></script>
     <script src="slides.js"></script>
     Slides.open();

   * 넘기기는 [<- 이전] [다음 ->] 버튼과 <- -> 키만 쓴다.
     예전 slides.html 에 있던 좌우 스와이프는 뺐다 - 긴 슬라이드를 세로로
     넘기다 손가락이 옆으로 흐르면 장이 넘어가 버려서, 수업 중에 잘못 넘어간다.
     (계획서 1장 규칙 2 - 넘기기는 버튼과 <- -> 키만)

   * 그대로 살린 것
     빈칸 모드(B키) . 발문(Q키) . 단원 칩 . 진행바 . 전체화면
   ============================================================== */
(function (global) {
  'use strict';

  var CSS = "  #hv-board{\n    --bg:#070d1c; --panel:#0d1a33; --panel2:#111f3d; --line:#243456;\n    --ink:#eaf1ff; --dim:#9db0d6;\n    --cyan:#22d3ee; --blue:#3b82f6; --green:#34d399; --amber:#fbbf24;\n    --red:#fb7185; --violet:#a78bfa; --pink:#f472b6; --sky:#38bdf8;\n  }\n  #hv-board *{box-sizing:border-box}\n  /* 버튼은 색·글꼴을 상속하지 않아 기본 검은 글씨가 된다 — 어두운 배경에서 안 보이므로 전역 지정 */\n  #hv-board button{color:var(--ink);font-family:inherit}\n  #hv-board{margin:0;height:100%}\n  #hv-board{background:radial-gradient(1400px 800px at 50% -10%,#12234a,#070d1c 62%);\n    color:var(--ink);font-family:system-ui,\"Segoe UI\",Roboto,\"Malgun Gothic\",sans-serif;\n    -webkit-tap-highlight-color:transparent;overflow:hidden}\n\n  /* 상단 바 */\n  #hv-board .topbar{position:fixed;top:0;left:0;right:0;height:46px;z-index:30;display:flex;align-items:center;\n    gap:8px;padding:0 12px;background:rgba(7,13,26,.82);backdrop-filter:blur(8px);border-bottom:1px solid var(--line)}\n  #hv-board .topbar .home{color:var(--dim);text-decoration:none;font-size:12.5px;font-weight:800;\n    border:1px solid var(--line);border-radius:9px;padding:6px 10px;background:var(--panel)}\n  #hv-board .topbar .ttl{font-size:13.5px;font-weight:900;letter-spacing:-.2px}\n  #hv-board .topbar .sp{flex:1}\n  #hv-board .chips{display:flex;gap:5px;overflow-x:auto;scrollbar-width:none}\n  #hv-board .chips::-webkit-scrollbar{display:none}\n  #hv-board .chip{flex:none;border:1px solid var(--line);background:var(--panel);color:var(--dim);\n    border-radius:999px;padding:5px 10px;font-size:11.5px;font-weight:800;cursor:pointer;white-space:nowrap}\n  #hv-board .chip.on{color:#04121f;background:var(--cyan);border-color:var(--cyan)}\n  #hv-board .iconbtn{border:1px solid var(--line);background:var(--panel);color:var(--dim);border-radius:9px;\n    width:34px;height:32px;font-size:15px;cursor:pointer}\n\n  /* 진행 바 */\n  #hv-board .pbar{position:fixed;top:46px;left:0;right:0;height:3px;background:#0a1730;z-index:29}\n  #hv-board .pbar > i{display:block;height:100%;width:0;background:linear-gradient(90deg,var(--cyan),var(--blue));transition:width .3s}\n\n  /* 슬라이드 무대 */\n  #hv-board .stage{position:fixed;inset:49px 0 62px;display:flex;align-items:center;justify-content:center;padding:14px}\n  #hv-board .slide{display:none;width:100%;max-width:960px;max-height:100%;overflow:auto;\n    background:linear-gradient(160deg,var(--panel),#0b1730);border:1px solid var(--line);\n    border-radius:20px;padding:24px 26px 28px}\n  #hv-board .slide.on{display:block;animation:sin .3s ease}\n  @keyframes sin{from{opacity:0}to{opacity:1}}\n  #hv-board .slide::-webkit-scrollbar{width:8px}\n  #hv-board .slide::-webkit-scrollbar-thumb{background:#22345a;border-radius:8px}\n\n  #hv-board .utag{display:inline-block;font-size:12px;font-weight:900;color:#04121f;border-radius:999px;\n    padding:3px 11px;margin-bottom:10px}\n  #hv-board .stitle{font-size:26px;font-weight:900;letter-spacing:-.5px;line-height:1.25;margin:0 0 4px}\n  #hv-board .ssub{color:var(--dim);font-size:14.5px;line-height:1.55;margin:0 0 12px}\n  #hv-board .lead{font-size:16px;line-height:1.7}\n  #hv-board .hl{color:var(--cyan);font-weight:800}\n  #hv-board .hl-a{color:var(--amber);font-weight:800}\n  #hv-board .hl-r{color:var(--red);font-weight:800}\n  #hv-board .hl-g{color:var(--green);font-weight:800}\n\n  /* 정의 박스 */\n  #hv-board .defbox{background:var(--panel2);border-left:4px solid var(--cyan);border-radius:0 12px 12px 0;\n    padding:11px 14px;font-size:15px;line-height:1.6;margin:9px 0}\n  #hv-board .keyrow{display:flex;flex-wrap:wrap;gap:8px;margin:10px 0}\n  #hv-board .keyrow .k{background:#0e2233;border:1px solid #1c3a4d;border-radius:10px;padding:8px 13px;font-size:14px;font-weight:800}\n  #hv-board .keyrow .k b{color:var(--cyan)}\n\n  /* 표 */\n  #hv-board table.tbl{width:100%;border-collapse:collapse;margin:9px 0;font-size:14px;overflow:hidden;border-radius:12px}\n  #hv-board table.tbl th, #hv-board table.tbl td{border:1px solid var(--line);padding:7px 10px;text-align:left;line-height:1.45}\n  #hv-board table.tbl th{background:#12233f;font-weight:800;color:#cfe0ff}\n  #hv-board table.tbl td{background:rgba(13,26,51,.5)}\n  #hv-board table.tbl td.c, #hv-board table.tbl th.c{text-align:center}\n  #hv-board table.tbl .yes{color:var(--green);font-weight:900}\n  #hv-board table.tbl .no{color:var(--red);font-weight:900}\n  #hv-board table.tbl .tri{color:var(--amber);font-weight:900}\n  #hv-board .tblcap{font-size:12px;color:var(--dim);margin-top:-4px}\n\n  /* 그림 프레임 */\n  #hv-board .fig{background:#081226;border:1px solid var(--line);border-radius:14px;padding:12px;margin:10px 0}\n  /* 교실 화면에서 스크롤 없이 한 장에 담기도록 그림 높이를 제한한다\n     (SVG는 비율을 유지한 채 줄어든다) */\n  #hv-board .fig svg{display:block;width:100%;height:auto;max-height:32vh}\n  /* 표·설명이 많아 한 화면에 빠듯한 슬라이드용 */\n  #hv-board .fig.sm svg{max-height:23vh}\n  #hv-board .figcap{text-align:center;font-size:12.5px;color:var(--dim);margin-top:8px}\n  #hv-board .figimg{background:#f7fafc;border-radius:10px;padding:10px;text-align:center;margin:0}\n  #hv-board .figimg img{max-width:100%;max-height:min(300px,34vh);height:auto;border-radius:4px}\n  #hv-board .imgrow{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:12px 0}\n  #hv-board .imgrow .figcap{margin-top:6px}\n  @media(max-width:640px){#hv-board .imgrow{grid-template-columns:1fr}}\n\n  #hv-board .grid2{display:grid;grid-template-columns:1fr 1fr;gap:12px}\n  @media(max-width:640px){\n    #hv-board .grid2{grid-template-columns:1fr}\n    #hv-board .stitle{font-size:21px}\n    #hv-board .slide{padding:16px 14px 18px}\n    #hv-board .lead{font-size:14.5px}\n    #hv-board .ssub{font-size:13.5px;margin-bottom:10px}\n    #hv-board table.tbl{font-size:12.5px;margin:8px 0}\n    #hv-board table.tbl th, #hv-board table.tbl td{padding:6px 8px;line-height:1.4}\n    #hv-board .defbox{font-size:13.5px;padding:10px 12px;margin:8px 0}\n    #hv-board .fig{padding:8px;margin:8px 0}\n    #hv-board .fig svg{max-height:26vh}\n    #hv-board .keyrow .k{font-size:12.5px;padding:6px 10px}\n    #hv-board .askbox{bottom:64px;max-height:44vh}}\n  /* 화면 높이가 낮으면(짧은 노트북·프로젝터) 글자와 여백을 함께 줄여 스크롤 없이 담는다 */\n  @media(max-height:760px){\n    #hv-board .slide{padding:16px 20px 18px}\n    #hv-board .stitle{font-size:22px}\n    #hv-board .ssub{font-size:13.5px;margin-bottom:9px}\n    #hv-board .lead{font-size:14.5px}\n    #hv-board .utag{font-size:11px;margin-bottom:7px}\n    #hv-board table.tbl{font-size:12.8px;margin:7px 0}\n    #hv-board table.tbl th, #hv-board table.tbl td{padding:5px 8px;line-height:1.4}\n    #hv-board .defbox{font-size:13.5px;padding:9px 12px;margin:7px 0}\n    #hv-board .fig{padding:8px;margin:8px 0}\n    #hv-board .fig svg{max-height:27vh}\n    #hv-board .fig.sm svg{max-height:21vh}\n    #hv-board .figimg img{max-height:30vh}\n    #hv-board .keyrow{margin:8px 0}\n    #hv-board .keyrow .k{font-size:12.5px;padding:6px 10px}\n    #hv-board ul.clean{font-size:13.5px;line-height:1.6}\n    #hv-board .figcap{font-size:11.5px;margin-top:5px}}\n  @media(max-height:620px){\n    #hv-board .stitle{font-size:19px}\n    #hv-board .lead{font-size:13.5px}\n    #hv-board table.tbl{font-size:12px}\n    #hv-board .defbox{font-size:12.8px}\n    #hv-board .fig svg{max-height:26vh}}\n\n  /* SVG 공통 텍스트 */\n  #hv-board svg text{font-family:inherit}\n  /* 색을 깜빡한 SVG 글자는 기본이 '검정' — 어두운 배경에서 안 보이므로 밝은 기본색을 준다.\n     (class나 fill을 직접 지정한 글자는 그대로 유지) */\n  #hv-board svg text:not([class]):not([fill]){fill:var(--ink)}\n  /* fill을 직접 지정한 글자(색으로 뜻을 구분하는 라벨)는 그 색을 살린다.\n     CSS 규칙은 presentation attribute를 이기므로 :not([fill])로 비켜준다. */\n  #hv-board .s-lab{font-weight:800}\n  #hv-board .s-lab:not([fill]){fill:var(--ink)}\n  #hv-board .s-dim:not([fill]){fill:var(--dim)}\n  #hv-board .s-cap{font-size:11px}\n  #hv-board .s-cap:not([fill]){fill:var(--dim)}\n\n  /* 하단 내비게이션 */\n  #hv-board .nav{position:fixed;bottom:0;left:0;right:0;height:58px;z-index:30;display:flex;align-items:center;\n    gap:10px;padding:0 14px;background:rgba(7,13,26,.86);backdrop-filter:blur(8px);border-top:1px solid var(--line)}\n  #hv-board .nav button.mv{flex:1;max-width:200px;border:1px solid var(--line);background:var(--panel);color:var(--ink);\n    border-radius:12px;padding:12px;font-size:14px;font-weight:900;font-family:inherit;cursor:pointer}\n  #hv-board .nav button.mv:active{transform:translateY(1px)}\n  #hv-board .nav button.mv:disabled{opacity:.4}\n  #hv-board .nav .count{flex:1;text-align:center;font-size:13px;color:var(--dim);font-weight:800}\n  #hv-board .cover{text-align:center;padding:30px 10px}\n  #hv-board .cover .big{font-size:64px}\n  #hv-board .cover h1{font-size:32px;font-weight:900;margin:10px 0 6px}\n  #hv-board .cover p{color:var(--dim);font-size:15px;line-height:1.7;margin:0}\n  #hv-board .cover .uwrap{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin-top:18px}\n  #hv-board .cover .ucard{border:1px solid var(--line);background:var(--panel);border-radius:12px;padding:9px 13px;font-size:13px;font-weight:700}\n  #hv-board .tip{margin-top:14px;font-size:13.5px;color:var(--amber);font-weight:700}\n  #hv-board .cta{display:inline-block;margin:6px 6px 0;border-radius:12px;padding:12px 20px;font-size:15px;font-weight:900;\n    text-decoration:none;color:#fff;background:linear-gradient(135deg,#0ea5e9,#2563eb)}\n  #hv-board .cta.g{background:var(--panel);border:1px solid var(--line);color:var(--ink)}\n  #hv-board ul.clean{margin:10px 0;padding-left:20px;line-height:1.8;font-size:15px}\n  #hv-board ul.clean li{margin-bottom:4px}\n\n  /* ── 빈칸 (수업 중 함께 채우기) ── */\n  #hv-board .bl{position:relative;display:inline-block;min-width:1.9em;color:transparent!important;\n    border-bottom:3px solid var(--amber);background:rgba(251,191,36,.12);\n    border-radius:5px 5px 0 0;padding:0 .25em;margin:0 .05em;cursor:pointer;\n    font-weight:800;transition:.16s}\n  #hv-board .bl::before{content:\"?\";position:absolute;left:0;right:0;text-align:center;\n    color:var(--amber);opacity:.75;font-weight:900}\n  #hv-board .bl:hover{background:rgba(251,191,36,.26)}\n  #hv-board .bl.next{box-shadow:0 0 0 3px rgba(251,191,36,.45);animation:blpulse 1.6s infinite}\n  @keyframes blpulse{0%,100%{box-shadow:0 0 0 3px rgba(251,191,36,.45)}50%{box-shadow:0 0 0 7px rgba(251,191,36,.10)}}\n  /* 열린 빈칸 — 원래 글자색은 그대로, 초록 밑줄로 '방금 열림' 표시 */\n  #hv-board .op{background:rgba(52,211,153,.18);border-bottom:3px solid var(--green);\n    border-radius:5px 5px 0 0;padding:0 .25em;animation:blpop .32s cubic-bezier(.34,1.56,.64,1)}\n  @keyframes blpop{0%{transform:scale(.72)}100%{transform:scale(1)}}\n\n  /* ── 발문 (선생님 질문) ── */\n  /* 발문은 슬라이드 위에 '떠서' 보인다 — 본문 레이아웃을 밀어내지 않도록 */\n  #hv-board .askbox{display:none;position:fixed;left:50%;transform:translateX(-50%);bottom:68px;\n    width:min(920px,calc(100% - 28px));max-height:38vh;overflow-y:auto;z-index:26;\n    background:rgba(27,21,9,.97);border:1px solid #6b5417;border-left:5px solid var(--amber);\n    border-radius:14px;padding:14px 18px;box-shadow:0 -8px 34px rgba(0,0,0,.5)}\n  #hv-board.showask .slide.on .askbox{display:block;animation:askin .26s ease}\n  @keyframes askin{from{opacity:0;transform:translate(-50%,14px)}to{opacity:1;transform:translate(-50%,0)}}\n  #hv-board .askbox .ah{font-size:12px;font-weight:900;color:var(--amber);letter-spacing:.5px;margin-bottom:8px}\n  #hv-board .askbox ul{margin:0;padding-left:20px}\n  #hv-board .askbox li{font-size:15px;line-height:1.65;color:#f8ecc6;font-weight:700;margin-bottom:7px}\n  #hv-board .askbox li:last-child{margin-bottom:0}\n\n  /* 토글 버튼 활성 상태 · 빈칸 진행 표시 */\n  #hv-board .iconbtn.act{background:var(--amber);border-color:var(--amber);color:#241a02}\n  #hv-board .navbl{flex:none;border:1px solid var(--amber);background:rgba(251,191,36,.14);color:var(--amber);\n    border-radius:12px;padding:11px 14px;font-size:13.5px;font-weight:900;font-family:inherit;cursor:pointer}\n  #hv-board .navbl:disabled{opacity:.4}\n/* -- 레이어 자체 -- */\n#hv-board{position:fixed;inset:0;z-index:99000}\n#hv-board[hidden]{display:none!important}\n/* 슬라이드가 열려 있는 동안에는 본체의 떠 있는 위젯을 숨긴다 (board.js 와 같은 방식) */\nbody.hv-open{overflow:hidden}\nbody.hv-open #bb-btn,\nbody.hv-open .tr-btn,\nbody.hv-open #rk-badge{display:none!important}\n/* 폰 폭에서 단원 칩 줄이 오른쪽 아이콘 버튼(␣ 💬 ⛶) 위로 파고들던 것을 막는다.\n   칩 줄은 원래 옆으로 밀어 보는 줄이라 좁아져도 된다 — min-width:0 이 없으면\n   칩 전체 너비만큼 자리를 차지해 버튼을 밀어낸다. */\n#hv-board .topbar{min-width:0}\n#hv-board .topbar .chips{min-width:0;flex:0 1 auto}\n#hv-board .topbar .iconbtn{flex:none}\n/* 폰 폭에서 '\u2190 \ub098\uac00\uae30'\uac00 \ub20c\ub824 \uc138\ub85c\ub85c \uc904\ubc14\ub01c\ub418\uba70 \uc0c1\ub2e8\ubc14 \ubc16\uc73c\ub85c \uc0d0\uc838\ub098\uac14\ub2e4 */\n#hv-board .topbar .home{flex:none;white-space:nowrap}\n#hv-board .topbar .ttl{flex:none;white-space:nowrap}\n";

  var layer = null, stage, chipsEl, pbar, countEl, prevB, nextB,
      clozeBtn, askBtn, revealBtn, slideEls = [], RAW = [], unitFirst = {},
      cur = 0, CLOZE = false, ready = false;

  function injectCss() {
    if (document.getElementById('hv-css')) return;
    var st = document.createElement('style');
    st.id = 'hv-css';
    st.textContent = CSS;
    document.head.appendChild(st);
  }

  function build() {
    if (ready) return;
    var SLIDES = global.SLIDES || [], UCOLOR = global.UCOLOR || {},
        UNAME = global.UNAME || {}, ASKS = global.ASKS || {};

    injectCss();
    layer = document.createElement('div');
    layer.id = 'hv-board';
    layer.hidden = true;
    layer.innerHTML =
      '<div class="topbar">' +
        '<button class="home" type="button" data-hv="close">\u2190 \uB098\uAC00\uAE30</button>' +
        '<span class="ttl">\uD83C\uDF2C\uFE0F \uC218\uC5C5 \uC2AC\uB77C\uC774\uB4DC</span>' +
        '<span class="sp"></span>' +
        '<div class="chips"></div>' +
        '<button class="iconbtn" type="button" data-hv="cloze" title="\uBE48\uCE78 \uBAA8\uB4DC (B)">\u2423</button>' +
        '<button class="iconbtn" type="button" data-hv="ask" title="\uBC1C\uBB38 \uBCF4\uAE30 (Q)">\uD83D\uDCAC</button>' +
        '<button class="iconbtn" type="button" data-hv="fs" title="\uC804\uCCB4\uD654\uBA74">\u26F6</button>' +
      '</div>' +
      '<div class="pbar"><i></i></div>' +
      '<div class="stage"></div>' +
      '<div class="nav">' +
        '<button class="mv" type="button" data-hv="prev">\u2190 \uC774\uC804</button>' +
        '<span class="count"></span>' +
        '<button class="navbl hide" type="button" data-hv="reveal">\uBE48\uCE78 \uC5F4\uAE30</button>' +
        '<button class="mv" type="button" data-hv="next">\uB2E4\uC74C \u2192</button>' +
      '</div>';
    document.body.appendChild(layer);

    stage     = layer.querySelector('.stage');
    chipsEl   = layer.querySelector('.chips');
    pbar      = layer.querySelector('.pbar > i');
    countEl   = layer.querySelector('.count');
    prevB     = layer.querySelector('[data-hv="prev"]');
    nextB     = layer.querySelector('[data-hv="next"]');
    clozeBtn  = layer.querySelector('[data-hv="cloze"]');
    askBtn    = layer.querySelector('[data-hv="ask"]');
    revealBtn = layer.querySelector('[data-hv="reveal"]');

    /* 슬라이드 원본 HTML 보관 - 빈칸 모드를 켜고 끌 때마다 다시 그린다 */
    SLIDES.forEach(function (s, i) {
      var color = UCOLOR[s.u] || '#94a3b8';
      var head = s.u === 0 ? '' :
        '<span class="utag" style="background:' + color + '">' + s.u + '. ' + (UNAME[s.u] || '') + '</span>' +
        '<h2 class="stitle">' + s.t + '</h2>';
      var ask = (ASKS[s.t] || []);
      var askHtml = ask.length
        ? '<div class="askbox"><div class="ah">\uD83D\uDCAC \uD568\uAED8 \uC0DD\uAC01\uD574 \uBD10\uC694</div><ul>' +
          ask.map(function (q) { return '<li>' + q + '</li>'; }).join('') + '</ul></div>'
        : '';
      RAW[i] = head + s.html + askHtml;
      var sec = document.createElement('section');
      sec.className = 'slide'; sec.dataset.i = i;
      stage.appendChild(sec);
    });
    slideEls = [].slice.call(stage.querySelectorAll('.slide'));

    /* 단원 칩 (표지.마무리 제외, 각 단원 첫 슬라이드로 점프) */
    SLIDES.forEach(function (s, i) { if (s.u >= 1 && unitFirst[s.u] === undefined) unitFirst[s.u] = i; });
    var chipHtml = '<button class="chip" type="button" data-go="0">\uD45C\uC9C0</button>';
    [1, 2, 3, 4, 5, 6].forEach(function (u) {
      if (unitFirst[u] === undefined) return;
      chipHtml += '<button class="chip" type="button" data-go="' + unitFirst[u] + '">' + u + '.' + UNAME[u] + '</button>';
    });
    chipsEl.innerHTML = chipHtml;

    layer.addEventListener('click', function (e) {
      var chip = e.target.closest('.chip');
      if (chip) { show(+chip.dataset.go); return; }
      var bl = e.target.closest('.bl');
      if (bl) { openBlank(bl); return; }            /* 빈칸을 눌러도 장은 안 넘어간다 */
      var b = e.target.closest('[data-hv]');
      if (!b) return;                                /* 빈 곳을 눌러도 안 넘어간다 */
      var a = b.dataset.hv;
      if (a === 'close') close();
      else if (a === 'prev') show(cur - 1);
      else if (a === 'next') show(cur + 1);
      else if (a === 'cloze') setCloze(!CLOZE);
      else if (a === 'ask') setAsk(!layer.classList.contains('showask'));
      else if (a === 'reveal') openNextBlank();
      else if (a === 'fs') toggleFull();
    });

    document.addEventListener('keydown', function (e) {
      if (!layer || layer.hidden) return;
      /* 스페이스 = 빈칸이 남아 있으면 하나 열고, 다 열었으면 다음 장 */
      if (e.key === ' ') { e.preventDefault(); if (!(CLOZE && openNextBlank())) show(cur + 1); return; }
      if (e.key === 'ArrowRight' || e.key === 'PageDown') { e.preventDefault(); show(cur + 1); }
      else if (e.key === 'ArrowLeft' || e.key === 'PageUp') { e.preventDefault(); show(cur - 1); }
      else if (e.key === 'Home') { show(0); }
      else if (e.key === 'End') { show((global.SLIDES || []).length - 1); }
      else if (e.key === 'b' || e.key === 'B' || e.key === '\u3160') { setCloze(!CLOZE); }
      else if (e.key === 'q' || e.key === 'Q' || e.key === '\u3142') { setAsk(!layer.classList.contains('showask')); }
      else if (e.key === 'Escape') { close(); }
    });

    ready = true;
  }

  /* 슬라이드 그리기 - 빈칸 모드면 {{답}}과 강조어(.hl 계열)를 빈칸으로 바꾼다 */
  function buildSlide(i, force) {
    var sec = slideEls[i], html = RAW[i];
    if (!sec) return;
    var want = CLOZE ? 'cloze' : 'plain';
    /* 같은 모드로 이미 그려 뒀으면 그대로 둔다 (열어 놓은 빈칸이 유지되도록) */
    if (!force && sec.dataset.mode === want) return;
    sec.dataset.mode = want;
    if (CLOZE) {
      sec.innerHTML = html.replace(/\{\{([\s\S]+?)\}\}/g, '<span class="bl">$1</span>');
      /* 이미 강조해 둔 핵심어도 빈칸으로 (빈칸 안에 든 것은 제외) */
      [].forEach.call(sec.querySelectorAll('.hl,.hl-a,.hl-r,.hl-g'), function (e) {
        if (e.closest('.bl')) return;
        e.classList.add('bl');
      });
    } else {
      /* 평소에는 {{ }}를 그냥 강조 표시로 */
      sec.innerHTML = html.replace(/\{\{([\s\S]+?)\}\}/g, '<b class="hl">$1</b>');
    }
  }

  function curSlide() { return slideEls[cur]; }
  function openBlank(b) { b.classList.remove('bl', 'next'); b.classList.add('op'); paintCloze(); }
  function openNextBlank() { var s = curSlide(); var b = s && s.querySelector('.bl'); if (b) { openBlank(b); return true; } return false; }

  function paintCloze() {
    var s = curSlide(); if (!s) return;
    [].forEach.call(s.querySelectorAll('.bl.next'), function (e) { e.classList.remove('next'); });
    var left = s.querySelectorAll('.bl').length, done = s.querySelectorAll('.op').length;
    if (left) s.querySelector('.bl').classList.add('next');
    if (CLOZE && (left + done) > 0) {
      revealBtn.classList.remove('hide');
      revealBtn.disabled = (left === 0);
      revealBtn.textContent = left ? ('\uBE48\uCE78 \uC5F4\uAE30 ' + done + '/' + (left + done)) : ('\u2714 \uB2E4 \uCC44\uC6E0\uC5B4\uC694 ' + done + '/' + done);
    } else {
      revealBtn.classList.add('hide');
    }
  }

  function setCloze(on) {
    CLOZE = on;
    clozeBtn.classList.toggle('act', on);
    clozeBtn.title = on ? '\uBE48\uCE78 \uBAA8\uB4DC \uB044\uAE30 (B)' : '\uBE48\uCE78 \uBAA8\uB4DC (B)';
    buildSlide(cur); paintCloze();
  }
  function setAsk(on) { layer.classList.toggle('showask', on); askBtn.classList.toggle('act', on); fitAsk(); }

  /* 발문 상자는 슬라이드 위에 떠 있어서, 켜면 본문 아래쪽(표·요점)이 그 밑으로 들어가 가려진다.
     발문이 켜진 동안에는 무대 아래를 발문 높이만큼 비워 본문이 가리지 않게 한다. */
  function fitAsk() {
    if (!stage) return;
    var box = layer.classList.contains('showask') && stage.querySelector('.slide.on .askbox');
    stage.style.bottom = box ? (62 + box.offsetHeight + 14) + 'px' : '';
  }

  function toggleFull() {
    if (document.fullscreenElement) { document.exitFullscreen().catch(function () {}); return; }
    if (layer.requestFullscreen) layer.requestFullscreen().catch(function () {});
  }

  function show(n) {
    var SLIDES = global.SLIDES || [];
    cur = Math.max(0, Math.min(SLIDES.length - 1, n));
    buildSlide(cur);                                   /* 현재 슬라이드를 모드에 맞게 그린다 */
    slideEls.forEach(function (el, i) { el.classList.toggle('on', i === cur); });
    paintCloze();
    var s = SLIDES[cur]; if (!s) return;
    pbar.style.width = (cur / Math.max(1, SLIDES.length - 1) * 100) + '%';
    countEl.textContent = (cur + 1) + ' / ' + SLIDES.length + (s.u >= 1 ? '\u3000\u00B7\u3000' + s.u + '\uB2E8\uC6D0' : '');
    prevB.disabled = (cur === 0); nextB.disabled = (cur === SLIDES.length - 1);
    [].slice.call(chipsEl.querySelectorAll('.chip')).forEach(function (b) {
      var go = +b.dataset.go;
      b.classList.toggle('on', (s.u === 0 && go === 0 && cur === 0) || (s.u >= 1 && unitFirst[s.u] === go));
    });
    var on = stage.querySelector('.slide.on'); if (on) on.scrollTop = 0;
    fitAsk();                                          /* 슬라이드마다 발문 높이가 달라 다시 잰다 */
  }

  function open(n) {
    build();
    layer.hidden = false;
    document.body.classList.add('hv-open');
    show(typeof n === 'number' ? n : cur);
  }
  function close() {
    if (!layer) return;
    layer.hidden = true;
    document.body.classList.remove('hv-open');
    if (document.fullscreenElement) document.exitFullscreen().catch(function () {});
  }

  global.Slides = { open: open, close: close, show: show };
})(window);
