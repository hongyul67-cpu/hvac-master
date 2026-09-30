/* ══════════════════════════════════════════════════════════════
   공기조화설비 마스터 — 그림 모음 (그림20 · 2026-09-30)
   공용 그리기 도우미 links/fig.js 를 쓴다. game.html(배우기) · index.html(수업 슬라이드)이 함께 부른다.

   한 칸의 모양
     키: { cap:'캡션 한 줄', topics:[단원번호…], cards:['카드 용어'…], draw:function(){ … } }
       topics — data.js 의 units id. 「🖼️ 그림으로 먼저 보기」에서 그 단원 그림으로 나온다
       cards  — data.js 의 cards[].t 와 **똑같이**. 배우기 카드를 뒤집으면 그 아래에 이 그림이 나온다
     순서 = 화면에 나오는 순서.

   그림 내용은 data.js 카드 · lesson.js 슬라이드 본문을 옮긴 것이고,
   수치는 교과서 『공기조화설비』(공업계) 본문에서 확인한 것만 썼다
   (CO₂ 0.1%=1,000ppm · 1인당 25~30m³/h · TAC 위험률 · 복사 50~70% · 수온 기준 · 냉매배관 4구간).
   슬라이드 빈칸의 답이 되는 글자는 ans:true — 슬라이드에서는 {labels:false} 로 가린다.

   공조마스터(gongjo-master)의 figs.js 는 이 파일의 hold · interlock · timeChart · parts · term · ground ·
   seqFb · cycle 을 복사해 간 것이다. 고치면 그쪽도 같이 고친다.
   ══════════════════════════════════════════════════════════════ */
var FIGS = (function () {
  var F = window.FIG;
  if (!F) return {};
  var C = F.C;
  var t = F.t, box = F.box, line = F.line, arrow = F.arrow, callout = F.callout, route = F.route, poly = F.poly;

  /* ── 작은 도우미 ─────────────────────────────── */
  function sub(x, y, s, o) { o = o || {}; return t(x, y, s, { size: o.size || 13, c: o.c || C.sub, a: o.a || 'm', b: o.b, ans: o.ans }); }
  function ell(cx, cy, rx, ry, o) {
    o = o || {};
    return '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + rx + '" ry="' + ry + '" fill="' + (o.fill || 'none') +
      '" stroke="' + (o.c || C.ink) + '" stroke-width="' + (o.w || 1.6) + '"/>';
  }
  function dot(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + (r || 3) + '" fill="' + (c || C.ink) + '"/>'; }
  function rect(x, y, w, h, fill, o) { o = o || {}; return box(x, y, w, h, { fill: fill, c: o.c || 'none', w: o.w || 0.01, r: o.r == null ? 0 : o.r }); }
  function fan(cx, cy, r, o) {        /* 송풍기 — 동그라미 + 날개 3장 */
    o = o || {};
    var s = F.circle(cx, cy, r, { fill: o.fill || '#fff', c: o.c || C.ink, w: 1.6 });
    for (var i = 0; i < 3; i++) {
      var a = i * 2.094, a2 = a + 0.9, k = r * 0.78;
      s += F.path('M' + cx + ',' + cy + ' Q' + (cx + k * Math.cos(a)) + ',' + (cy + k * Math.sin(a)) + ' ' +
        (cx + k * Math.cos(a2)) + ',' + (cy + k * Math.sin(a2)) + ' Z', { fill: o.c || C.ink, c: o.c || C.ink, w: 1 });
    }
    return s;
  }
  function coil(x, y, w, h, c, fill) { /* 코일 — 네모 안 지그재그 관 */
    var s = box(x, y, w, h, { fill: fill || '#fff', c: c, r: 4 }), p = [], n = 6;
    for (var i = 0; i <= n; i++) p.push([x + 8 + (i % 2) * (w - 16), y + 6 + (h - 12) * i / n]);
    return s + poly(p, { c: c, w: 2 });
  }
  function valve(x, y, s, o) {         /* 밸브 — 나비넥타이 모양 */
    o = o || {}; s = s || 1;
    return poly([[x - 11 * s, y - 8 * s], [x + 11 * s, y + 8 * s], [x + 11 * s, y - 8 * s], [x - 11 * s, y + 8 * s]],
      { close: 1, fill: o.fill || '#fff', c: o.c || C.ink, w: 1.6 });
  }
  function person(x, y, s, c) {        /* 사람 — (x,y) 는 머리 가운데 */
    s = s || 1; c = c || C.ink;
    return F.circle(x, y, 7 * s, { fill: '#fff', c: c, w: 1.6 }) + line(x, y + 7 * s, x, y + 26 * s, { c: c, w: 2 }) +
      line(x - 10 * s, y + 14 * s, x + 10 * s, y + 14 * s, { c: c, w: 2 }) +
      line(x, y + 26 * s, x - 8 * s, y + 40 * s, { c: c, w: 2 }) + line(x, y + 26 * s, x + 8 * s, y + 40 * s, { c: c, w: 2 });
  }
  function sun(x, y, r) {
    var s = '';
    for (var i = 0; i < 8; i++) {
      var a = i * Math.PI / 4;
      s += line(x + (r + 3) * Math.cos(a), y + (r + 3) * Math.sin(a), x + (r + 9) * Math.cos(a), y + (r + 9) * Math.sin(a), { c: C.orange, w: 2 });
    }
    return s + F.circle(x, y, r, { fill: C.orangeL, c: C.orange });
  }
  function flame(x, y, s) {            /* 불꽃 — (x,y) 는 밑동 */
    s = s || 1;
    return F.path('M' + x + ',' + y + ' C' + (x - 10 * s) + ',' + (y - 8 * s) + ' ' + (x - 6 * s) + ',' + (y - 18 * s) + ' ' + x + ',' + (y - 26 * s) +
      ' C' + (x + 6 * s) + ',' + (y - 18 * s) + ' ' + (x + 10 * s) + ',' + (y - 8 * s) + ' ' + x + ',' + y + ' Z', { fill: C.orangeL, c: C.red, w: 1.4 });
  }
  function wavy(x, y1, y2, c, amp) {   /* 위로 올라가는 물결 화살표 (열) */
    var p = [], n = 16; amp = amp || 5;
    for (var i = 0; i <= n; i++) { var yy = y1 + (y2 - y1) * i / n; p.push([x + amp * Math.sin(i * Math.PI / 4), yy]); }
    var last = p[p.length - 1];
    return poly(p, { c: c, w: 2 }) + arrow(last[0], last[1] + (y2 < y1 ? 4 : -4), last[0], last[1] + (y2 < y1 ? -6 : 6), { c: c, head: 10 });
  }
  function divider(x, y1, y2) { return line(x, y1, x, y2, { c: C.grayM, w: 1.4, dash: '6 5' }); }
  function grille(x, y, h) {           /* 자연 급·배기구 — 세로 창살 */
    return rect(x - 4, y - h / 2, 8, h, '#fff', { c: C.ink, w: 1.2 }) +
      line(x - 4, y - h / 6, x + 4, y - h / 6, { w: 1 }) + line(x - 4, y + h / 6, x + 4, y + h / 6, { w: 1 });
  }

  /* ── 시퀀스 회로 기호 (세로 줄) ──────────────── */
  function vl(x, y1, y2, c, w) { return line(x, y1, x, y2, { c: c || C.ink, w: w || 1.8 }); }
  function term(x, y) { return '<circle cx="' + x + '" cy="' + y + '" r="3.2" fill="#fff" stroke="' + C.ink + '" stroke-width="1.4"/>'; }
  /* 접점 하나: y ~ y+44 를 차지한다. kind 'a' | 'b' · closed 참이면 붙은 상태 · pb 참이면 누름단추 */
  function contact(x, y, kind, closed, o) {
    o = o || {};
    var c = o.c || C.ink, s = vl(x, y, y + 10) + vl(x, y + 34, y + 44) + term(x, y + 12) + term(x, y + 32), bx, by;
    if (kind === 'b') {
      s += line(x, y + 12, x - 15, y + 12, { c: C.ink, w: 1.6 });
      if (closed) { bx = x - 15; by = y + 8; } else { bx = x + 13; by = y + 14; }
    } else {
      if (closed) { bx = x; by = y + 12; } else { bx = x + 13; by = y + 14; }
    }
    s += line(x, y + 32, bx, by, { c: c, w: 2.4 });
    if (o.pb) {
      var mx = (x + bx) / 2, my = (y + 32 + by) / 2;
      s += line(mx, my, mx + 18, my, { c: C.ink, w: 1.2, dash: '3 2' }) + line(mx + 18, my - 7, mx + 18, my + 7, { c: C.ink, w: 2.4 });
    }
    return s;
  }
  function lamp(x, y, name, on, c) {
    return F.circle(x, y, 17, { fill: on ? (c === C.green ? C.greenL : C.redL) : '#fff', c: on ? c : C.ink, w: on ? 2.2 : 1.6 }) +
      t(x, y + 1, name, { a: 'm', b: 1, size: 14, halo: false });
  }
  function relayCoil(x, y, name, on) {
    return F.circle(x, y, 17, { fill: on ? C.orangeL : '#fff', c: on ? C.orange : C.ink, w: on ? 2.2 : 1.6 }) +
      t(x, y + 1, name, { a: 'm', b: 1, size: 14, halo: false });
  }
  function glow(pts) { return poly(pts, { c: '#fdba74', w: 9, op: 0.55 }); }

  /* ── 출력 단자 그림 — 슬라이드에 따라 가릴 글자가 달라서 둘로 만든다 ── */
  function termDraw(ansCode) {
    var s = box(14, 16, 452, 104, { fill: C.grayL, c: C.grayM, r: 12 }) + t(30, 36, '제어반 출력 단자', { b: 1, size: 15 });
    var X = [84, 190, 296, 402], code = ['COMP', 'CFM', 'EFM', 'S.V'],
      nm = ['압축기\n모터', '응축기\n팬 모터', '증발기\n팬 모터', '전자밸브'];
    for (var i = 0; i < 4; i++) {
      var x = X[i], last = i === 3;
      s += ell(x, 66, 30, 15, { fill: '#fff', c: C.ink, w: 1.6 }) + ell(x - 10, 66, 5, 5, { fill: C.grayM }) + ell(x + 10, 66, 5, 5, { fill: C.grayM });
      s += t(x, 100, code[i], { a: 'm', b: 1, size: 16, ans: ansCode && (i === 1 || i === 2) });
      s += line(x, 112, x, 150, { c: C.sub, w: 1.4, dash: '4 3' });
      s += box(x - 48, 150, 96, 56, { fill: last ? C.orangeL : C.blueL, c: last ? C.orange : C.blue });
      s += t(x, 178, nm[i], { a: 'm', b: 1, size: 15, halo: false, ans: !ansCode });
    }
    s += sub(240, 226, '네 개 가운데 전자밸브(S.V)만 모터가 아니다', { c: C.orange, b: 1, ans: !ansCode });
    return F.svg(480, 242, s);
  }

  /* ── 습공기선도 곡선 ─────────────────────────── */
  function hS(x) { return 175 * (Math.exp((x - 50) / 350 * 2.3) - 1) / (Math.exp(2.3) - 1); }
  function satPts(k, x0, x1) { var p = []; for (var x = x0; x <= x1 + 0.1; x += 10) p.push([x, 240 - hS(x) * k]); return p; }

  return {

  /* ─────────── 1. 공기조화의 기초 ─────────── */
  ac4: { topics: [1], cards: ['공기조화(공조)', '공조 4대 조절요소'],
    cap: '공기조화 — 온도·습도·기류·청정도 네 가지를 알맞게 조절한다',
    draw: function () {
      var s = t(130, 26, '실내에서 조절하는 4가지', { a: 'm', b: 1, size: 17 }) + box(14, 42, 232, 176, { fill: C.grayL, c: C.grayM, r: 14 });
      var P = [[72, 94, '온도'], [188, 94, '습도'], [72, 166, '기류'], [188, 166, '청정도']];
      P.forEach(function (p, i) { s += F.circle(p[0], p[1], 34, { fill: C.blueL, c: C.blue, label: p[2], ans: i === 3 }); });
      s += arrow(254, 130, 308, 130, { c: C.green, w: 3 }) + sub(281, 112, '조절');
      s += box(314, 80, 152, 100, { fill: C.greenL, c: C.green, r: 14, label: '쾌적한\n실내 환경', size: 17 });
      s += sub(390, 200, '바깥 날씨와 관계없이');
      return F.svg(480, 232, s);
    } },

  sensible: { topics: [1], cards: ['현열(감열)', '잠열(숨은열)'],
    cap: '물을 계속 데울 때 — 온도가 오르는 구간은 현열, 끓으며 온도가 그대로인 구간은 잠열',
    draw: function () {
      var s = rect(62, 40, 128, 173, C.orangeL) + rect(190, 40, 130, 173, C.blueL) + rect(320, 40, 128, 173, C.orangeL);
      s += arrow(60, 215, 60, 34, { w: 1.6 }) + arrow(60, 215, 462, 215, { w: 1.6 });
      s += poly([[62, 200], [190, 112], [320, 112], [444, 52]], { c: C.ink, w: 3.2 });
      s += line(55, 112, 65, 112, { w: 1.4 }) + t(50, 112, '100℃', { a: 'e', size: 13 });
      s += t(255, 96, '끓는 중 — 온도 그대로', { a: 'm', b: 1, c: C.blue, size: 14 });
      s += t(68, 30, '온도', { b: 1, size: 14 }) + t(458, 198, '가한 열량 →', { a: 'e', size: 13, c: C.sub });
      s += t(126, 236, '현열', { a: 'm', b: 1, c: C.orange }) + t(255, 236, '잠열', { a: 'm', b: 1, c: C.blue }) + t(384, 236, '현열', { a: 'm', b: 1, c: C.orange });
      s += sub(126, 256, '물의 온도 ↑') + sub(255, 256, '물 → 수증기') + sub(384, 256, '수증기 온도 ↑');
      return F.svg(480, 270, s);
    } },

  therm: { topics: [1], cards: ['건구온도(DB)', '습구온도(WB)'],
    cap: '건구온도는 보통 온도계, 습구온도는 젖은 헝겊을 감은 온도계 — 증발 때문에 습구가 더 낮다',
    draw: function () {
      var s = '';
      function th(x, lv) {
        return box(x - 9, 48, 18, 160, { fill: '#fff', c: C.ink, r: 9 }) + rect(x - 4, lv, 8, 206 - lv, C.red) + F.circle(x, 212, 16, { fill: C.red, c: C.ink });
      }
      s += t(150, 28, '건구온도 (DB)', { a: 'm', b: 1 }) + t(330, 28, '습구온도 (WB)', { a: 'm', b: 1, c: C.blue });
      s += th(150, 88) + th(330, 128);
      s += F.circle(330, 212, 22, { fill: 'none', c: C.blue, w: 3 }) + F.path('M330,234 C330,244 330,246 330,252', { c: C.blue, w: 3 });
      s += box(300, 244, 60, 24, { fill: C.blueL, c: C.blue, r: 4 });
      s += line(162, 88, 318, 88, { c: C.grayM, w: 1, dash: '4 4' }) + t(240, 112, '↓ 더 낮다', { a: 'm', b: 1, c: C.blue, size: 14 });
      s += sub(240, 188, '증발하며 열을 빼앗김', { c: C.blue });
      s += callout(350, 200, 392, 176, '젖은 헝겊') + callout(360, 256, 392, 256, '물');
      s += sub(150, 256, '보통 온도계');
      return F.svg(480, 280, s);
    } },

  psy: { topics: [1], cards: ['절대습도', '상대습도(RH)', '엔탈피', '습공기선도'],
    cap: '습공기선도 — 상태점 하나로 건구온도·절대습도·상대습도·엔탈피를 함께 읽는다',
    draw: function () {
      var s = '';
      [170, 260].forEach(function (x0) {
        var y0 = 240 - hS(x0), x1 = Math.min(430, x0 + hS(x0) / 1.1), y1 = y0 + (x1 - x0) * 1.1;
        s += line(x0 - 22, y0 - 24, x1, y1, { c: C.orange, w: 1.3, dash: '6 4' });
      });
      s += t(146, 190, '엔탈피', { a: 'e', b: 1, c: C.orange, size: 15 });
      s += poly(satPts(1, 50, 400), { c: C.green, w: 2.6 }) + poly(satPts(0.5, 50, 400), { c: C.green, w: 1.6, dash: '8 5' });
      s += t(362, 64, '상대습도 100%\n(포화곡선)', { a: 'e', size: 14, c: C.green, b: 1 });
      s += t(410, 140, '상대습도 50%', { a: 'e', size: 13, c: C.green });
      s += arrow(50, 240, 462, 240, { w: 1.6 }) + arrow(430, 240, 430, 34, { w: 1.6 });
      var P = [320, 197];
      s += line(P[0], P[1], P[0], 240, { c: C.blue, w: 1.2, dash: '4 3' }) + line(P[0], P[1], 430, P[1], { c: C.blue, w: 1.2, dash: '4 3' });
      s += dot(P[0], P[1], 6, C.blue) + t(310, 182, '상태점', { a: 'e', b: 1, c: C.blue });
      s += t(320, 258, '건구온도', { a: 'm', b: 1 }) + t(424, 182, '절대습도', { a: 'e', b: 1 });
      return F.svg(480, 272, s);
    } },

  dew: { topics: [1], cards: ['노점온도'],
    cap: '노점 — 공기를 식히다 포화곡선에 닿는 점. 여기서부터 이슬이 맺힌다',
    draw: function () {
      var s = poly(satPts(1, 50, 400), { c: C.green, w: 2.6 });
      s += t(395, 52, '포화곡선 (상대습도 100%)', { a: 'e', size: 14, c: C.green, b: 1 });
      s += arrow(50, 240, 462, 240, { w: 1.6 }) + arrow(440, 240, 440, 40, { w: 1.6 });
      s += t(434, 30, '절대습도 ↑', { a: 'e', size: 13, c: C.sub }) + t(462, 258, '건구온도 →', { a: 'e', size: 13, c: C.sub });
      var A = [350, 198], D = [225, 198];
      s += arrow(A[0] - 6, A[1], D[0] + 7, D[1], { c: C.blue, w: 2.6 });
      s += t(288, 184, '냉각', { a: 'm', b: 1, c: C.blue }) + sub(288, 214, '수증기 양은 그대로', { c: C.blue });
      s += dot(A[0], A[1], 6, C.ink) + t(360, 198, '공기 A', { b: 1 });
      var down = satPts(1, 150, 220).reverse(); down.unshift([D[0], D[1]]);
      s += route(down, { c: C.orange, w: 2.6 });
      s += line(D[0], D[1], D[0], 240, { c: C.orange, w: 1.2, dash: '4 3' });
      s += dot(D[0], D[1], 6, C.orange) + t(214, 180, '노점', { a: 'e', b: 1, c: C.orange });
      s += t(225, 258, '노점온도', { a: 'm', b: 1, c: C.orange });
      s += t(140, 190, '더 식히면\n이슬 맺힘', { a: 'e', size: 13, c: C.orange });
      return F.svg(480, 272, s);
    } },

  /* ─────────── 2. 공기조화 부하 ─────────── */
  co2: { topics: [2], cards: ['환기량 기준'],
    cap: '환기 — 사람이 내쉬는 CO₂ 를 0.1%(1,000ppm) 이하로 낮추도록 바깥 공기를 들인다',
    draw: function () {
      var s = t(150, 24, '환기량 — 1인당 25~30 m³/h', { a: 'm', b: 1, size: 16 });
      s += box(24, 44, 250, 166, { fill: '#fff', c: C.ink, r: 6 });
      [80, 150, 220].forEach(function (x) { s += person(x, 140, 1.1); });
      [[96, 118], [166, 110], [236, 120], [120, 92], [196, 88]].forEach(function (p) {
        s += F.circle(p[0], p[1], 9, { fill: C.redL, c: C.red, w: 1 });
      });
      s += sub(150, 76, 'CO₂', { c: C.red, b: 1 });
      s += arrow(4, 70, 58, 70, { c: C.green, w: 3 }) + t(8, 56, '외기', { b: 1, c: C.green, size: 14 });
      s += arrow(240, 70, 300, 70, { c: C.sub, w: 3 }) + t(304, 56, '배기', { a: 'e', b: 1, c: C.sub, size: 14 });
      s += sub(150, 228, '사람이 많을수록 CO₂ ↑ · 환기하면 ↓');
      s += box(338, 44, 34, 166, { fill: '#fff', c: C.ink, r: 6 }) + rect(341, 112, 28, 95, C.redL, { r: 4 });
      s += line(330, 104, 380, 104, { c: C.red, w: 2, dash: '5 3' });
      s += t(386, 96, '기준 0.1%', { b: 1, c: C.red, size: 14 }) + sub(386, 114, '(1,000ppm)', { a: 's', c: C.red });
      s += t(355, 228, 'CO₂ 농도', { a: 'm', b: 1, size: 14 });
      return F.svg(480, 244, s);
    } },

  load: { topics: [2], cards: ['열부하(공기조화부하)', '냉방부하', '난방부하'],
    cap: '열부하 — 여름에는 들어온 열을 빼내고(냉방부하), 겨울에는 빠져나간 열을 채운다(난방부하)',
    draw: function () {
      var s = divider(240, 14, 220);
      s += t(125, 24, '여름 · 냉방', { a: 'm', b: 1, size: 17, c: C.blue }) + t(360, 24, '겨울 · 난방', { a: 'm', b: 1, size: 17, c: C.red });
      s += box(40, 64, 170, 110, { fill: '#fff', c: C.ink, r: 4 }) + box(275, 64, 170, 110, { fill: '#fff', c: C.ink, r: 4 });
      s += arrow(10, 96, 50, 96, { c: C.red }) + arrow(10, 148, 50, 148, { c: C.red }) + arrow(125, 38, 125, 74, { c: C.red });
      s += t(125, 106, '들어온 열', { a: 'm', b: 1, c: C.red, size: 15 }) + t(125, 136, '→ 빼낸다', { a: 'm', b: 1, c: C.blue, size: 15 });
      s += arrow(285, 96, 245, 96, { c: C.red }) + arrow(435, 148, 474, 148, { c: C.red }) + arrow(360, 74, 360, 40, { c: C.red });
      s += t(360, 106, '빠져나간 열', { a: 'm', b: 1, c: C.red, size: 15 }) + t(360, 136, '→ 채운다', { a: 'm', b: 1, c: C.red, size: 15 });
      s += t(125, 200, '냉방부하 = 없앨 열', { a: 'm', b: 1, size: 15 }) + t(360, 200, '난방부하 = 보충할 열', { a: 'm', b: 1, size: 15 });
      return F.svg(480, 222, s);
    } },

  loadPath: { topics: [2], cards: ['실내부하', '장치부하', '외기부하', '틈새바람(극간풍)'],
    cap: '부하가 들어오는 길 — 벽·지붕·유리·틈새바람·사람·조명·기기(실내부하), 외기부하, 송풍기·덕트(장치부하)',
    draw: function () {
      var s = poly([[100, 84], [220, 44], [340, 84]], { c: C.ink, w: 2.2 });
      s += box(110, 84, 220, 146, { fill: '#fff', c: C.ink, r: 3, w: 2.2 }) + rect(106, 108, 8, 50, C.blueL, { c: C.blue, w: 1.4 });
      s += sun(40, 44, 13) + arrow(56, 58, 104, 116, { c: C.red, w: 2 }) + t(12, 88, '일사 · 유리', { b: 1, c: C.red, size: 14 });
      s += arrow(268, 20, 258, 70, { c: C.red, w: 2 }) + t(280, 22, '벽 · 지붕', { b: 1, c: C.red, size: 14 });
      s += arrow(72, 196, 116, 196, { c: C.red, w: 1.6 }) + arrow(72, 210, 116, 210, { c: C.red, w: 1.6 });
      s += t(70, 203, '틈새바람', { a: 'e', b: 1, c: C.red, size: 14 });
      s += person(160, 160, 1.1) + F.circle(220, 104, 9, { fill: C.orangeL, c: C.orange }) + line(220, 84, 220, 95, { w: 1.4 });
      s += box(252, 176, 40, 28, { fill: C.grayL, c: C.ink, r: 3 }) + line(272, 204, 272, 212, { w: 2 });
      s += t(220, 140, '사람 · 조명 · 기기', { a: 'm', b: 1, c: C.red, size: 14, ans: true });
      s += t(220, 250, '실내부하 — 방 안으로 들어오는 열', { a: 'm', b: 1, size: 15 });
      s += box(378, 104, 88, 64, { fill: C.grayL, c: C.purple }) + fan(422, 136, 18, { c: C.purple });
      s += arrow(378, 124, 332, 124, { c: C.purple, w: 3 });
      s += t(422, 88, '장치부하', { a: 'm', b: 1, c: C.purple, size: 15 }) + sub(408, 186, '송풍기 · 덕트', { c: C.purple, ans: true });
      s += arrow(472, 226, 458, 172, { c: C.orange, w: 2.6 }) + t(466, 244, '외기부하', { a: 'e', b: 1, c: C.orange, size: 15, ans: true });
      return F.svg(480, 266, s);
    } },

  reheat: { topics: [2], cards: ['재열부하'],
    cap: '재열부하 — 냉각코일에서 너무 식은(과냉각) 공기를 재열코일로 다시 데우는 데 드는 열',
    draw: function () {
      var s = arrow(14, 70, 66, 70, { c: C.sub, w: 2.4 }) + sub(40, 52, '공기');
      s += coil(70, 40, 90, 60, C.blue, C.blueL) + t(115, 116, '냉각코일', { a: 'm', b: 1, c: C.blue, size: 15 });
      s += arrow(164, 70, 236, 70, { c: C.sub, w: 2.4 });
      s += coil(240, 40, 90, 60, C.red, C.redL) + t(285, 116, '재열코일', { a: 'm', b: 1, c: C.red, size: 15 });
      s += arrow(334, 70, 386, 70, { c: C.sub, w: 2.4 }) + box(390, 40, 76, 60, { fill: '#fff', c: C.ink, label: '실' });
      s += t(20, 150, '온도', { size: 13, c: C.sub }) + line(20, 214, 460, 214, { c: C.grayM, w: 1 });
      s += line(40, 176, 460, 176, { c: C.green, w: 1.2, dash: '5 4' }) + t(460, 164, '알맞은 온도', { a: 'e', size: 13, c: C.green, b: 1 });
      s += poly([[40, 160], [160, 204], [240, 204], [330, 176], [440, 176]], { c: C.ink, w: 2.6 });
      s += t(200, 224, '너무 차가움 (과냉각)', { a: 'm', size: 13, c: C.blue, b: 1 });
      s += t(300, 150, '다시 데움 = 재열', { a: 'm', size: 14, c: C.red, b: 1 });
      return F.svg(480, 240, s);
    } },

  tac: { topics: [2], cards: ['TAC 온도', '위험률'],
    cap: 'TAC 온도 — 가장 더운 몇 % 시간은 버리고 정한 설계용 외기온도. 이 온도를 벗어나는 비율이 위험률',
    draw: function () {
      var P = [[62, 48], [70, 62], [80, 76], [92, 88], [106, 98], [124, 106], [150, 114], [200, 126], [260, 140], [320, 154], [380, 170], [440, 186]];
      var s = poly(P.slice(0, 5).concat([[110.5, 100], [62, 100]]), { close: 1, fill: C.redL, c: C.red, w: 1 });
      s += arrow(60, 212, 60, 30, { w: 1.6 }) + arrow(60, 212, 462, 212, { w: 1.6 });
      s += poly(P, { c: C.ink, w: 2.6 });
      s += line(60, 100, 450, 100, { c: C.blue, w: 2, dash: '8 5' }) + t(452, 86, 'TAC 설계 외기온도', { a: 'e', b: 1, c: C.blue, size: 15 });
      s += line(62, 222, 110, 222, { c: C.red, w: 2.4 }) + t(62, 240, '위험률 — 설계 온도를 넘는 시간의 비율 (예: 5%)', { size: 13, c: C.red, b: 1 });
      s += t(68, 24, '외기온도', { b: 1, size: 14 }) + t(462, 196, '냉방 기간 (더운 시간부터) →', { a: 'e', size: 13, c: C.sub });
      s += sub(300, 50, '가장 더운 1~2주에 맞추면\n장치가 너무 커져 비경제적', { c: C.sub });
      return F.svg(480, 256, s);
    } },

  shf: { topics: [2], cards: ['현열비(SHF)'],
    cap: '현열비(SHF) — 전열부하(현열 + 잠열) 가운데 현열부하가 차지하는 비율',
    draw: function () {
      var s = F.path('M40,64 V54 H440 V64', { c: C.ink, w: 1.4 }) + t(240, 36, '전열부하 = 현열부하 + 잠열부하', { a: 'm', b: 1, size: 16 });
      s += box(40, 72, 280, 46, { fill: C.orangeL, c: C.orange, r: 4, label: '현열부하' }) + box(320, 72, 120, 46, { fill: C.blueL, c: C.blue, r: 4, label: '잠열부하' });
      s += sub(180, 136, '온도를 바꾸는 열', { c: C.orange }) + sub(380, 136, '습도를 바꾸는 열', { c: C.blue });
      s += t(240, 178, 'SHF = 현열 ÷ (현열 + 잠열)', { a: 'm', b: 1, size: 19 });
      return F.svg(480, 204, s);
    } },

  /* ─────────── 3. 공기조화 설비 ─────────── */
  comp4: { topics: [3], cards: ['공기조화설비 4대 구성', '열원장치', '열운반장치'],
    cap: '공기조화설비의 4대 구성 — 열원장치 · 열운반장치 · 공기조화기 · 자동제어장치',
    draw: function () {
      var s = t(240, 26, '열운반장치 = 배관·펌프 · 덕트·송풍기', { a: 'm', b: 1, c: C.green, size: 15 });
      var B = [[14, '열원장치', '냉동기 · 보일러', C.grayL, C.ink], [180, '공기조화기', 'AHU', C.blueL, C.blue], [346, '실 (방)', '사람 · 물건', C.grayL, C.ink]];
      B.forEach(function (b) {
        s += box(b[0], 56, 120, 72, { fill: b[3], c: b[4] }) + t(b[0] + 60, 82, b[1], { a: 'm', b: 1, size: 16, halo: false }) +
          t(b[0] + 60, 108, b[2], { a: 'm', size: 13, c: C.sub, halo: false });
      });
      s += arrow(136, 92, 178, 92, { c: C.green, w: 3 }) + arrow(302, 92, 344, 92, { c: C.green, w: 3 });
      s += t(157, 70, '배관\n펌프', { a: 'm', size: 13, c: C.green, b: 1 }) + t(323, 70, '덕트\n송풍기', { a: 'm', size: 13, c: C.green, b: 1 });
      s += box(140, 196, 200, 34, { fill: C.purpleL, c: C.purple, label: '자동제어장치', size: 15 });
      [[190, 74], [240, 240], [290, 406]].forEach(function (p) { s += line(p[0], 196, p[1], 130, { c: C.purple, w: 1.2, dash: '4 4' }); });
      return F.svg(480, 244, s);
    } },

  ways: { topics: [3], cards: ['전공기 방식', '전수 방식(FCU)', '냉매 방식(개별)'],
    cap: '공조 방식 — 실까지 무엇으로 열을 나르나: 공기(전공기) · 물(전수) · 냉매(개별)',
    draw: function () {
      var R = [[40, '전공기 방식', '공조기', '공기 (덕트)', C.blue, '실'], [120, '전수 방식', '열원', '냉·온수 (배관)', C.green, 'FCU'],
        [200, '냉매 방식', '실외기', '냉매 (냉매관)', C.orange, '실내기']], s = '';
      R.forEach(function (r) {
        var y = r[0];
        s += t(14, y + 28, r[1], { b: 1, size: 15 });
        s += box(120, y + 6, 80, 44, { fill: C.grayL, c: C.ink, label: r[2], size: 14 });
        s += line(202, y + 28, 370, y + 28, { c: r[4], w: 6 }) + arrow(360, y + 28, 382, y + 28, { c: r[4], w: 2, head: 14 });
        s += t(290, y + 12, r[3], { a: 'm', b: 1, c: r[4], size: 14 });
        s += box(384, y, 84, 56, { fill: '#fff', c: C.ink, r: 4 });
        s += r[5] === '실' ? t(426, y + 28, '실', { a: 'm', b: 1 }) : box(396, y + 14, 60, 28, { fill: C.grayL, c: C.ink, label: r[5], size: 13 });
      });
      s += sub(426, 272, '실 안', { c: C.sub });
      return F.svg(480, 284, s);
    } },

  cav: { topics: [3], cards: ['정풍량 단일덕트(CAV)', '변풍량 단일덕트(VAV)'],
    cap: 'CAV 는 풍량을 그대로 두고 온도를 바꾸고, VAV 는 온도를 그대로 두고 풍량을 바꾼다',
    draw: function () {
      var s = t(14, 26, '정풍량 (CAV)', { b: 1, c: C.blue, size: 16 });
      s += box(14, 44, 90, 56, { fill: C.grayL, c: C.ink, label: '공조기', size: 15 });
      s += rect(104, 62, 276, 20, C.blueL, { c: C.blue, w: 1.4 }) + arrow(150, 72, 330, 72, { c: C.blue, w: 2 });
      s += box(380, 44, 86, 56, { fill: '#fff', c: C.ink, label: '실' });
      s += t(240, 50, '풍량 일정', { a: 'm', b: 1, c: C.blue, size: 14 }) + t(240, 100, '송풍 온도를 바꿔 맞춘다', { a: 'm', b: 1, c: C.orange, size: 14 });
      s += divider(10, 124, 124) + line(14, 124, 466, 124, { c: C.grayM, w: 1.2, dash: '6 5' });
      s += t(14, 148, '변풍량 (VAV)', { b: 1, c: C.blue, size: 16 });
      s += box(14, 166, 90, 56, { fill: C.grayL, c: C.ink, label: '공조기', size: 15 });
      s += rect(104, 184, 196, 20, C.blueL, { c: C.blue, w: 1.4 }) + arrow(130, 194, 270, 194, { c: C.blue, w: 2 });
      s += box(300, 174, 56, 40, { fill: C.grayL, c: C.ink, r: 4 }) + line(314, 206, 342, 182, { w: 2.4 }) + sub(328, 162, 'VAV 유닛');
      s += rect(356, 189, 24, 10, C.blueL, { c: C.blue, w: 1.2 });
      s += box(380, 166, 86, 56, { fill: '#fff', c: C.ink, label: '실' });
      s += t(200, 172, '온도 일정', { a: 'm', b: 1, c: C.orange, size: 14 }) + t(240, 242, '풍량을 바꿔 맞춘다 → 에너지 절약', { a: 'm', b: 1, c: C.green, size: 14 });
      return F.svg(480, 258, s);
    } },

  vent: { topics: [3], cards: ['환기', '제1종 환기', '제2종 환기', '제3종 환기'],
    cap: '환기 — 1종은 급기·배기 모두 팬, 2종은 급기팬(실내 정압), 3종은 배기팬(실내 부압)',
    draw: function () {
      var s = '', X = [22, 178, 334];
      var R = [['제1종 환기', 'fan', 'fan', '실내압 자유', C.ink, '급기팬 + 배기팬', '극장 · 큰 실', false],
        ['제2종 환기', 'fan', 'nat', '정압 (+)', C.orange, '급기팬 + 자연배기', '클린룸 · 수술실', true],
        ['제3종 환기', 'nat', 'fan', '부압 (−)', C.blue, '자연급기 + 배기팬', '화장실 · 주방', true]];
      R.forEach(function (r, i) {
        var x = X[i], cx = x + 62;
        s += t(cx, 26, r[0], { a: 'm', b: 1, size: 16 }) + box(x, 50, 124, 110, { fill: '#fff', c: C.ink, r: 4 });
        s += arrow(x - 16, 90, x + 36, 90, { c: C.green, w: 2.4 }) + arrow(x + 88, 90, x + 140, 90, { c: C.sub, w: 2.4 });
        s += r[1] === 'fan' ? fan(x, 90, 13, { c: C.green }) : grille(x, 90, 30);
        s += r[2] === 'fan' ? fan(x + 124, 90, 13, { c: C.sub }) : grille(x + 124, 90, 30);
        s += t(cx, 132, r[3], { a: 'm', b: 1, c: r[4], size: i ? 17 : 14, ans: r[7] });
        s += t(cx, 182, r[5], { a: 'm', size: 13, b: 1, ans: r[7] }) + sub(cx, 204, r[6], { ans: true });
      });
      s += t(240, 230, '팬(●)으로 밀어 넣으면 정압, 빨아내면 부압', { a: 'm', size: 13, c: C.sub, ans: true });
      return F.svg(480, 244, s);
    } },

  duct: { topics: [3, 6], cards: ['덕트'],
    cap: '덕트 — 공조기 → 급기 덕트 → 취출구 → 실내 → 흡입구 → 환기 덕트로 되돌아간다',
    draw: function () {
      var s = box(14, 34, 92, 60, { fill: C.grayL, c: C.ink, label: '공조기', size: 15 });
      s += rect(106, 48, 346, 22, C.blueL, { c: C.blue, w: 1.6 }) + t(280, 36, '급기 덕트', { a: 'm', b: 1, c: C.blue, size: 15 });
      s += box(140, 90, 320, 120, { fill: '#fff', c: C.ink, r: 3 });
      [200, 300, 400].forEach(function (x) {
        s += rect(x - 14, 70, 28, 20, C.grayM, { c: C.ink, w: 1 }) + arrow(x, 94, x - 14, 128, { c: C.blue, w: 1.8 }) + arrow(x, 94, x + 14, 128, { c: C.blue, w: 1.8 });
      });
      s += callout(408, 84, 446, 150, '취출구', { b: 1, a: 'e' });
      s += t(300, 160, '실내', { a: 'm', b: 1, c: C.sub });
      s += grille(140, 186, 30) + t(152, 186, '흡입구', { b: 1, size: 15 });
      s += route([[136, 186], [60, 186], [60, 98]], { c: C.sub, w: 2.6 }) + t(52, 150, '환기\n덕트', { a: 'e', size: 13, b: 1, c: C.sub });
      return F.svg(480, 224, s);
    } },

  /* ─────────── 4. 공기조화 시스템 ─────────── */
  boiler: { topics: [4], cards: ['보일러', '보일러 3대 구성요소'],
    cap: '보일러의 3대 구성 — 본체(동·관) · 연소장치(버너·연소실·연도·연돌) · 부속설비(급수·안전장치 등)',
    draw: function () {
      var s = box(120, 66, 220, 110, { fill: '#fff', c: C.blue, r: 34, w: 2.6 }) + box(126, 120, 208, 52, { fill: C.blueL, c: 'none', r: 26, w: 0.01 });
      s += line(130, 120, 330, 120, { c: C.blue, w: 1.4, dash: '6 4' });
      s += t(230, 146, '물', { a: 'm', b: 1, c: C.blue }) + t(230, 94, '증기', { a: 'm', b: 1, c: C.sub });
      s += box(150, 186, 160, 40, { fill: C.redL, c: C.red, r: 6 }) + flame(190, 222, 0.9) + flame(230, 222, 1.1) + flame(270, 222, 0.9);
      s += box(106, 192, 44, 28, { fill: C.grayM, c: C.red, r: 4 }) + t(100, 206, '버너 · 연소실', { a: 'e', b: 1, c: C.red, size: 14 });
      s += F.path('M310,206 H400', { c: C.red, w: 8 }) + box(392, 44, 26, 170, { fill: C.grayL, c: C.red, r: 3 }) + t(430, 30, '연도 · 연돌', { a: 'e', b: 1, c: C.red, size: 14 });
      s += line(180, 66, 180, 46, { c: C.green, w: 2 }) + valve(180, 40, 0.8, { c: C.green }) + t(166, 24, '안전밸브', { b: 1, c: C.green, size: 14, a: 'm' });
      s += line(300, 66, 300, 44, { c: C.sub, w: 2.6 }) + arrow(300, 44, 350, 44, { c: C.sub, w: 2.6 }) + t(356, 20, '증기 → 난방', { size: 13, c: C.sub, a: 'e' });
      s += F.circle(58, 150, 14, { fill: '#fff', c: C.green, w: 2 }) + arrow(72, 150, 120, 150, { c: C.green, w: 2 }) + t(58, 180, '급수펌프', { a: 'm', b: 1, c: C.green, size: 14 });
      s += box(60, 240, 14, 14, { fill: C.blueL, c: C.blue, r: 2 }) + t(80, 247, '본체', { size: 14, b: 1 }) +
        box(170, 240, 14, 14, { fill: C.redL, c: C.red, r: 2 }) + t(190, 247, '연소장치', { size: 14, b: 1 }) +
        box(300, 240, 14, 14, { fill: C.greenL, c: C.green, r: 2 }) + t(320, 247, '부속설비', { size: 14, b: 1 });
      return F.svg(480, 266, s);
    } },

  boilerType: { topics: [4], cards: ['원통형 보일러', '수관식 보일러'],
    cap: '원통형은 큰 동 속의 관으로 불·연소가스가 지나가고, 수관식은 가는 관 속으로 물이 지나간다',
    draw: function () {
      var s = divider(240, 14, 240);
      s += t(120, 26, '원통형 (노통연관)', { a: 'm', b: 1, size: 16 }) + t(360, 26, '수관식', { a: 'm', b: 1, size: 16 });
      s += box(20, 48, 200, 126, { fill: C.blueL, c: C.blue, r: 58, w: 2.4 });
      [72, 88, 104].forEach(function (y) { s += box(62, y, 128, 8, { fill: C.orangeL, c: C.orange, r: 4, w: 1.2 }); });
      s += box(44, 124, 152, 32, { fill: C.orangeL, c: C.red, r: 16, w: 1.6 }) + flame(66, 148, 0.7) + flame(84, 148, 0.6);
      s += callout(150, 140, 176, 204, '노통 (불)', { c: C.red, tc: C.red, b: 1, a: 'm' });
      s += t(120, 62, '연관 (연소가스)', { a: 'm', size: 13, b: 1, c: C.orange });
      s += sub(120, 226, '물은 관 바깥 · 구조 간단');
      s += box(290, 48, 140, 36, { fill: C.blueL, c: C.blue, r: 18, w: 2 }) + box(316, 184, 88, 28, { fill: C.blueL, c: C.blue, r: 14, w: 2 });
      s += rect(300, 96, 120, 80, C.orangeL, { r: 8 });
      for (var x = 326; x <= 394; x += 17) s += line(x, 84, x, 184, { c: C.blue, w: 4 });
      s += flame(318, 170, 0.8) + flame(410, 170, 0.8);
      s += t(360, 66, '기수드럼', { a: 'm', b: 1, size: 14, halo: false });
      s += line(402, 140, 430, 140, { c: C.blue, w: 1.2 }) + t(452, 140, '수관', { a: 'm', b: 1, c: C.blue }) + sub(452, 170, '물이\n관 속', { c: C.blue, b: 1 });
      s += sub(360, 226, '불은 관 밖 · 고압·대용량');
      return F.svg(480, 244, s);
    } },

  heatWays: { topics: [4], cards: ['직접난방', '중앙난방', '지역난방'],
    cap: '난방 방식 — 열을 만드는 곳이 방 안(직접) · 건물 지하(중앙) · 도시 한 곳(지역)',
    draw: function () {
      var s = divider(162, 14, 250) + divider(318, 14, 250);
      s += t(82, 26, '직접난방', { a: 'm', b: 1 }) + t(240, 26, '중앙난방', { a: 'm', b: 1 }) + t(398, 26, '지역난방', { a: 'm', b: 1 });
      s += box(20, 60, 124, 132, { fill: '#fff', c: C.ink, r: 4 }) + box(66, 148, 32, 40, { fill: C.redL, c: C.red, r: 4 });
      s += wavy(72, 142, 96, C.red, 4) + wavy(92, 142, 96, C.red, 4);
      s += box(184, 44, 112, 148, { fill: '#fff', c: C.ink, r: 3 }) + line(184, 92, 296, 92, { w: 1.4 }) + line(184, 142, 296, 142, { w: 1.4 });
      s += box(184, 192, 112, 30, { fill: C.grayL, c: C.ink, r: 3 }) + box(198, 197, 30, 20, { fill: C.redL, c: C.red, r: 3 });
      s += line(213, 197, 213, 60, { c: C.red, w: 2.2 });
      [70, 118, 166].forEach(function (y) { s += line(213, y, 262, y, { c: C.red, w: 2.2 }) + box(262, y - 8, 22, 16, { fill: C.redL, c: C.red, r: 2 }); });
      s += box(326, 150, 42, 56, { fill: C.redL, c: C.red, r: 3 }) + rect(352, 116, 10, 34, C.grayM, { c: C.ink, w: 1 });
      s += box(382, 120, 24, 86, { fill: '#fff', c: C.ink, r: 2 }) + box(412, 100, 24, 106, { fill: '#fff', c: C.ink, r: 2 }) + box(442, 130, 24, 76, { fill: '#fff', c: C.ink, r: 2 });
      s += line(368, 196, 454, 196, { c: C.red, w: 2.6 });
      s += sub(82, 214, '방 안에 열원') + sub(240, 238, '지하 보일러 → 여러 방') + sub(398, 222, '한 곳 → 여러 건물');
      s += sub(82, 234, '스토브 · 온돌', { c: C.ink }) + sub(398, 242, '고온수 · 고압증기', { c: C.ink });
      return F.svg(480, 256, s);
    } },

  radiant: { topics: [4], cards: ['복사난방'],
    cap: '복사난방 — 바닥·벽·천장에 묻은 관이 데워져 복사열로 난방한다 (방열량의 50~70%가 복사)',
    draw: function () {
      var s = t(240, 26, '방열량의 50~70% 가 복사', { a: 'm', b: 1, size: 16 });
      s += rect(20, 150, 440, 42, C.grayL, { c: C.ink, w: 1.6, r: 3 });
      for (var x = 50; x <= 430; x += 38) s += F.circle(x, 172, 8, { fill: C.redL, c: C.red, w: 1.6 });
      [90, 190, 290, 390].forEach(function (x) { s += wavy(x, 144, 70, C.orange, 5); });
      s += person(240, 88, 1.3);
      s += t(398, 60, '복사열', { a: 'm', b: 1, c: C.orange });
      s += callout(126, 172, 150, 210, '바닥 속 온수관', { c: C.red, tc: C.red, b: 1 });
      return F.svg(480, 226, s);
    } },

  cycle: { topics: [4, 6], cards: ['냉동사이클', '압축기', '응축기', '팽창밸브', '증발기', '냉매배관'],
    cap: '냉동사이클 — 압축기 → 응축기 → 팽창밸브 → 증발기 (빨강 고압 · 파랑 저압)',
    draw: function () {
      var s = '';
      s += arrow(132, 206, 132, 96, { c: C.red, w: 3, flow: 1 }) + arrow(194, 66, 288, 66, { c: C.red, w: 3, flow: 1 });
      s += arrow(350, 94, 350, 204, { c: C.blue, w: 3, flow: 1 }) + arrow(288, 234, 194, 234, { c: C.blue, w: 3, flow: 1 });
      var B = [[72, 40, '응축기'], [290, 40, '팽창밸브'], [72, 208, '압축기'], [290, 208, '증발기']];
      B.forEach(function (b) { s += box(b[0], b[1], 120, 52, { fill: '#fff', c: C.ink, w: 2, label: b[2], size: 17, ans: true }); });
      s += t(140, 150, '고압가스', { b: 1, c: C.red, size: 14, ans: true }) + t(241, 50, '고압액', { a: 'm', b: 1, c: C.red, size: 14, ans: true });
      s += t(342, 150, '저압액', { a: 'e', b: 1, c: C.blue, size: 14, ans: true }) + t(241, 252, '저압가스', { a: 'm', b: 1, c: C.blue, size: 14, ans: true });
      s += arrow(70, 66, 20, 66, { c: C.red, w: 2.4 }) + t(40, 96, '열 방출', { a: 'm', size: 13, c: C.red, b: 1 });
      s += arrow(462, 234, 414, 234, { c: C.blue, w: 2.4 }) + t(440, 206, '열 흡수\n(냉방)', { a: 'm', size: 13, c: C.blue, b: 1 });
      s += t(241, 150, '냉매 순환', { a: 'm', size: 14, c: C.sub });
      return F.svg(480, 276, s);
    } },

  hp: { topics: [4],
    cap: '히트펌프 — 사방밸브가 냉매 방향을 바꿔 실내기·실외기의 역할(증발기 ↔ 응축기)을 서로 바꾼다',
    draw: function () {
      var s = divider(240, 12, 236);
      function panel(x0, cool) {
        var o = '', wx = x0 + 115;
        o += t(x0 + 115, 26, cool ? '여름 · 냉방' : '겨울 · 난방', { a: 'm', b: 1, size: 16, c: cool ? C.blue : C.red });
        o += line(wx, 46, wx, 206, { c: C.grayM, w: 4 }) + sub(x0 + 55, 52, '실내') + sub(x0 + 175, 52, '실외');
        o += box(x0 + 10, 88, 92, 60, { fill: '#fff', c: cool ? C.blue : C.red, w: 2 }) + box(x0 + 128, 88, 92, 60, { fill: '#fff', c: cool ? C.red : C.blue, w: 2 });
        o += t(x0 + 56, 106, '실내기', { a: 'm', b: 1, size: 15, halo: false }) + t(x0 + 174, 106, '실외기', { a: 'm', b: 1, size: 15, halo: false });
        o += t(x0 + 56, 130, cool ? '증발기' : '응축기', { a: 'm', size: 14, b: 1, c: cool ? C.blue : C.red, halo: false, ans: true });
        o += t(x0 + 174, 130, cool ? '응축기' : '증발기', { a: 'm', size: 14, b: 1, c: cool ? C.red : C.blue, halo: false, ans: true });
        if (cool) {
          o += arrow(x0 + 56, 192, x0 + 56, 154, { c: C.blue }) + sub(x0 + 56, 206, '열 흡수', { c: C.blue, b: 1 });
          o += arrow(x0 + 174, 84, x0 + 174, 62, { c: C.red }) + sub(x0 + 166, 72, '열 방출', { a: 'e', c: C.red, b: 1 });
        } else {
          o += arrow(x0 + 56, 154, x0 + 56, 192, { c: C.red }) + sub(x0 + 56, 206, '열 방출', { c: C.red, b: 1 });
          o += arrow(x0 + 174, 62, x0 + 174, 84, { c: C.blue }) + sub(x0 + 166, 72, '열 흡수', { a: 'e', c: C.blue, b: 1 });
        }
        return o;
      }
      s += panel(4, true) + panel(244, false);
      s += t(240, 232, '사방밸브가 냉매 흐르는 방향을 바꾼다', { a: 'm', size: 14, b: 1, c: C.ink });
      return F.svg(480, 248, s);
    } },

  ahu: { topics: [4], cards: ['공기조화기(AHU)'],
    cap: 'AHU — 공기가 공기여과기 · 냉각코일 · 가열코일 · 가습기 · 송풍기를 차례로 지난다',
    draw: function () {
      var s = t(240, 26, '공기조화기 (AHU)', { a: 'm', b: 1, size: 17 }) + box(60, 44, 360, 100, { fill: '#fff', c: C.ink, r: 10, w: 2 });
      s += box(76, 60, 50, 68, { fill: C.grayL, c: C.ink, r: 3 });
      for (var y = 66; y < 126; y += 8) s += line(80, y, 122, y + 6, { c: C.sub, w: 1 });
      s += coil(144, 60, 50, 68, C.blue, C.blueL) + coil(212, 60, 50, 68, C.red, C.redL);
      s += line(290, 60, 290, 76, { c: C.blue, w: 2 }) + box(280, 76, 20, 12, { fill: C.blueL, c: C.blue, r: 2 });
      [[282, 100], [298, 104], [290, 116], [284, 126], [298, 124]].forEach(function (p) { s += F.circle(p[0], p[1], 3.2, { fill: C.blue, c: C.blue, w: 1 }); });
      s += fan(362, 94, 26);
      s += arrow(8, 94, 58, 94, { c: C.green, w: 3 }) + t(10, 74, '외기\n+환기', { size: 13, b: 1, c: C.green });
      s += arrow(422, 94, 472, 94, { c: C.blue, w: 3 }) + t(472, 72, '급기', { a: 'e', size: 14, b: 1, c: C.blue });
      var L = [[101, '여과기'], [169, '냉각코일'], [237, '가열코일'], [292, '가습기'], [362, '송풍기']];
      L.forEach(function (l, i) { s += t(l[0], i % 2 ? 180 : 162, l[1], { a: 'm', b: 1, size: 14 }); });
      s += sub(240, 206, '거르고 → 식히거나 데우고 → 가습하고 → 보낸다');
      return F.svg(480, 222, s);
    } },

  parts: { topics: [4], cards: ['수액기', '필터 드라이어', '전자밸브(S.V)'],
    cap: '냉동 부속기기의 자리 — 응축기 → 수액기 → 필터 드라이어 → 전자밸브 → 사이트글라스 → 팽창밸브 → 증발기',
    draw: function () {
      var s = box(14, 44, 88, 50, { fill: C.grayL, c: C.ink, label: '응축기', size: 15 });
      s += route([[102, 69], [452, 69], [452, 176], [360, 176]], { c: C.red, w: 3 });
      s += route([[330, 176], [200, 176]], { c: C.red, w: 3 }) + route([[160, 176], [104, 176]], { c: C.blue, w: 3 });
      s += box(150, 38, 40, 64, { fill: C.blueL, c: C.blue, r: 16, w: 2 }) + rect(154, 72, 32, 26, C.blue, { r: 10 });
      s += t(170, 122, '수액기', { a: 'm', b: 1, c: C.blue }) + sub(170, 141, '액냉매 일시 저장', { c: C.blue, ans: true });
      s += box(258, 60, 60, 18, { fill: C.greenL, c: C.green, r: 9, w: 2 });
      s += t(288, 100, '필터 드라이어', { a: 'm', b: 1, c: C.green }) + sub(288, 119, '수분 · 이물질 제거', { c: C.green, ans: true });
      s += valve(376, 176, 1.1, { c: C.orange }) + line(376, 176, 376, 156, { c: C.orange, w: 2 }) + box(362, 140, 28, 18, { fill: C.orangeL, c: C.orange, r: 3 });
      s += t(376, 208, '전자밸브', { a: 'm', b: 1, c: C.orange }) + t(376, 228, '(S.V)', { a: 'm', b: 1, size: 14, c: C.orange, ans: true });
      s += sub(376, 246, '전기로 여닫아 흐름 통제', { c: C.orange, ans: true });
      s += F.circle(280, 176, 11, { fill: '#fff', c: C.ink, w: 2 }) + F.circle(280, 176, 5, { fill: C.blueL, c: C.blue, w: 1 });
      s += t(280, 206, '사이트글라스', { a: 'm', b: 1, size: 14 }) + sub(280, 224, '(액면계)');
      s += valve(180, 176, 1) + t(180, 206, '팽창밸브', { a: 'm', b: 1, size: 14 });
      s += box(14, 152, 88, 50, { fill: C.grayL, c: C.ink, label: '증발기', size: 15 });
      return F.svg(480, 262, s);
    } },

  term: { topics: [4], cards: ['냉동 출력단자'],
    cap: '출력 단자 — COMP 압축기 모터 · CFM 응축기 팬 모터 · EFM 증발기 팬 모터 · S.V 전자밸브',
    draw: function () { return termDraw(false); } },

  termCode: {
    cap: '출력 단자 — 네 단자가 각각 무엇을 돌리는지',
    draw: function () { return termDraw(true); } },

  /* ─────────── 5. 자동제어 ─────────── */
  auto4: { topics: [5], cards: ['자동제어 4요소'],
    cap: '자동제어의 4요소 — 측정 → 비교 → 판단 → 수정을 계속 되풀이한다',
    draw: function () {
      var N = [[120, 76, '측정', '검출부'], [360, 76, '비교', '조절부'], [360, 204, '판단', '조절부'], [120, 204, '수정', '조작부']], s = '';
      s += arrow(166, 76, 312, 76, { c: C.purple, w: 2.6 }) + arrow(360, 124, 360, 156, { c: C.purple, w: 2.6 });
      s += arrow(312, 204, 166, 204, { c: C.purple, w: 2.6 }) + arrow(120, 156, 120, 124, { c: C.purple, w: 2.6 });
      N.forEach(function (n, i) {
        s += F.circle(n[0], n[1], 44, { fill: C.purpleL, c: C.purple, w: 2 }) + F.num(n[0] - 30, n[1] - 32, i + 1, { c: C.purple });
        s += t(n[0], n[1] - 8, n[2], { a: 'm', b: 1, size: 18, halo: false }) + t(n[0], n[1] + 16, n[3], { a: 'm', size: 13, c: C.sub, halo: false });
      });
      s += t(240, 140, '계속 되풀이', { a: 'm', size: 14, c: C.purple, b: 1 });
      return F.svg(480, 262, s);
    } },

  loop: { topics: [5], cards: ['제어계 구성', '목푯값', '측정값', '피드백 제어'],
    cap: '되먹임(피드백) 제어 — 검출부가 잰 측정값을 목푯값과 비교해 조절부·조작부가 고친다',
    draw: function () {
      var s = arrow(10, 90, 62, 90, { c: C.blue, w: 2.4 }) + t(10, 68, '목푯값', { b: 1, c: C.blue, size: 15 }) + sub(10, 124, '(설정\n온도)', { a: 's', c: C.blue });
      s += F.circle(80, 90, 16, { fill: '#fff', c: C.ink, w: 2 }) + t(80, 56, '비교', { a: 'm', b: 1, size: 14 });
      s += line(69, 79, 91, 101, { w: 1.4 }) + line(91, 79, 69, 101, { w: 1.4 });
      s += arrow(96, 90, 126, 90) + box(128, 64, 90, 52, { fill: C.purpleL, c: C.purple, label: '조절부', size: 15 });
      s += arrow(218, 90, 246, 90) + box(248, 64, 90, 52, { fill: C.orangeL, c: C.orange, label: '조작부', size: 15 });
      s += arrow(338, 90, 364, 90) + box(366, 64, 102, 52, { fill: C.grayL, c: C.ink, label: '제어대상', size: 15 });
      s += sub(173, 134, '(비교·판단)') + sub(293, 134, '(밸브·댐퍼)') + sub(417, 134, '(실내 온도)');
      s += route([[452, 116], [452, 200], [340, 200]], { c: C.green, w: 2.2 }) + box(250, 178, 90, 44, { fill: C.greenL, c: C.green, label: '검출부', size: 15 });
      s += route([[250, 200], [80, 200], [80, 108]], { c: C.green, w: 2.2 });
      s += t(165, 188, '측정값', { a: 'm', b: 1, c: C.green, size: 15 }) + sub(295, 238, '(센서)', { c: C.green });
      return F.svg(480, 252, s);
    } },

  body: { topics: [5], cards: ['검출부', '조절부', '조작부', '수동제어'],
    cap: '수동제어 — 사람의 눈·뇌·손이 자동제어의 검출부·조절부·조작부 역할을 한다',
    draw: function () {
      var s = box(330, 64, 120, 150, { fill: '#fff', c: C.ink, r: 4 }) + rect(332, 126, 116, 86, C.blueL, { r: 2 });
      s += line(332, 104, 448, 104, { c: C.orange, w: 1.6, dash: '6 4' }) + t(390, 92, '목표 수위', { a: 'm', size: 13, c: C.orange, b: 1 });
      s += line(240, 44, 390, 44, { c: C.blue, w: 4 }) + line(390, 44, 390, 64, { c: C.blue, w: 4 }) + valve(290, 44, 1, { c: C.ink });
      s += line(290, 36, 290, 26, { w: 2 }) + line(280, 26, 300, 26, { w: 3 });
      s += F.circle(110, 74, 22, { fill: '#fff', c: C.ink, w: 1.8 }) + dot(118, 72, 3);
      s += line(110, 96, 110, 170, { w: 2.2 }) + line(110, 170, 92, 212, { w: 2.2 }) + line(110, 170, 128, 212, { w: 2.2 });
      s += line(110, 112, 276, 30, { w: 2.2 }) + line(110, 112, 80, 150, { w: 2.2 });
      s += line(122, 72, 332, 126, { c: C.green, w: 1.4, dash: '5 4' });
      s += dot(118, 72, 5, C.green) + dot(104, 62, 5, C.purple) + dot(276, 30, 5, C.orange);
      s += t(166, 146, '눈 — 검출부', { b: 1, c: C.green, size: 15 }) + t(166, 172, '뇌 — 조절부', { b: 1, c: C.purple, size: 15 }) + t(166, 198, '손 — 조작부', { b: 1, c: C.orange, size: 15 });
      s += sub(240, 236, '보고(측정) → 생각하고(비교·판단) → 밸브를 돌린다(수정)');
      return F.svg(480, 252, s);
    } },

  seqFb: { topics: [5], cards: ['시퀀스 제어', '피드백 제어'],
    cap: '시퀀스 제어는 정해진 순서대로, 피드백 제어는 결과를 되먹임해 고친다',
    draw: function () {
      var s = t(14, 24, '시퀀스 제어', { b: 1, c: C.orange, size: 16 });
      [30, 185, 340].forEach(function (x, i) { s += box(x, 40, 110, 40, { fill: C.orangeL, c: C.orange, label: (i + 1) + '단계', size: 15 }); });
      s += arrow(142, 60, 183, 60, { c: C.orange }) + arrow(297, 60, 338, 60, { c: C.orange });
      s += sub(240, 100, '정해진 순서대로 한 단계씩', { c: C.ink, b: 1, ans: true }) + sub(240, 118, '예: 엘리베이터 · 보일러 연소', { ans: true });
      s += line(14, 136, 466, 136, { c: C.grayM, w: 1.2, dash: '6 5' });
      s += t(14, 158, '피드백 제어', { b: 1, c: C.blue, size: 16 });
      s += arrow(14, 196, 58, 196, { c: C.blue }) + sub(34, 180, '목푯값', { c: C.blue });
      s += box(60, 176, 120, 40, { fill: C.blueL, c: C.blue, label: '조절 · 조작', size: 15 });
      s += arrow(180, 196, 228, 196, { c: C.blue }) + box(230, 176, 130, 40, { fill: C.grayL, c: C.ink, label: '제어대상', size: 15 });
      s += route([[300, 216], [300, 238], [120, 238], [120, 218]], { c: C.green, w: 2.2 });
      s += t(210, 252, '결과(측정값)를 되먹임해 수정', { a: 'm', size: 13, b: 1, c: C.green, ans: true });
      s += t(466, 196, '예: 실온 유지', { a: 'e', size: 13, c: C.sub, ans: true });
      return F.svg(480, 266, s);
    } },

  hold: { topics: [5], cards: ['자기유지 회로'],
    cap: '자기유지 — PB1 에서 손을 떼도 Ry-a 를 거쳐 전류가 계속 흐른다 (PB2 를 누르면 끊긴다)',
    draw: function () {
      var s = glow([[40, 40], [360, 40]]) + glow([[240, 40], [240, 140], [150, 140], [150, 262]]) + glow([[360, 40], [360, 262]]) + glow([[40, 262], [360, 262]]);
      s += line(40, 40, 440, 40, { w: 2 }) + line(40, 262, 440, 262, { w: 2 }) + t(34, 40, '+', { a: 'e', b: 1 }) + t(34, 262, '−', { a: 'e', b: 1 });
      s += vl(150, 40, 70) + contact(150, 70, 'a', false, { pb: 1 }) + vl(150, 114, 150);
      s += vl(240, 40, 70) + contact(240, 70, 'a', true, { c: C.orange }) + vl(240, 114, 140) + line(150, 140, 240, 140, { w: 1.8 });
      s += contact(150, 150, 'b', true, { pb: 1 }) + vl(150, 194, 211) + relayCoil(150, 228, 'Ry', true) + vl(150, 245, 262);
      s += vl(360, 40, 90) + contact(360, 90, 'a', true, { c: C.orange }) + vl(360, 134, 211) + lamp(360, 228, 'RL', true, C.red) + vl(360, 245, 262);
      s += t(128, 88, 'PB1', { a: 'e', b: 1 }) + sub(128, 106, '기동 · 손 뗌', { a: 'e' });
      s += t(256, 84, 'Ry-a', { b: 1, c: C.orange }) + sub(256, 102, '자기유지 접점', { a: 's', c: C.orange, b: 1 });
      s += t(126, 168, 'PB2', { a: 'e', b: 1 }) + sub(126, 186, '정지', { a: 'e' });
      s += t(376, 112, 'Ry-a', { b: 1 }) + t(386, 228, '켜짐', { b: 1, c: C.red, size: 14 });
      s += t(466, 18, '━ 전류가 흐르는 길', { a: 'e', size: 13, c: C.orange, b: 1 });
      return F.svg(480, 280, s);
    } },

  interlock: { topics: [5], cards: ['인터록 회로'],
    cap: '인터록 — PB1 로 Ry1 이 먼저 동작하면 Ry1-b 가 열려 Ry2 쪽을 막는다 (먼저 누른 쪽 우선)',
    draw: function () {
      var s = glow([[40, 40], [310, 40]]) + glow([[90, 40], [90, 262]]) + glow([[310, 40], [310, 262]]) + glow([[40, 262], [310, 262]]);
      s += line(40, 40, 450, 40, { w: 2 }) + line(40, 262, 450, 262, { w: 2 }) + t(34, 40, '+', { a: 'e', b: 1 }) + t(34, 262, '−', { a: 'e', b: 1 });
      s += vl(90, 40, 60) + contact(90, 60, 'a', true, { pb: 1, c: C.orange }) + vl(90, 104, 130) + contact(90, 130, 'b', true, { c: C.orange }) + vl(90, 174, 211) + relayCoil(90, 228, 'Ry1', true) + vl(90, 245, 262);
      s += vl(190, 40, 60) + contact(190, 60, 'a', false, { pb: 1 }) + vl(190, 104, 130) + contact(190, 130, 'b', false, { c: C.red }) + vl(190, 174, 211) + relayCoil(190, 228, 'Ry2', false) + vl(190, 245, 262);
      s += vl(310, 40, 90) + contact(310, 90, 'a', true, { c: C.orange }) + vl(310, 134, 211) + lamp(310, 228, 'RL', true, C.red) + vl(310, 245, 262);
      s += vl(410, 40, 90) + contact(410, 90, 'a', false) + vl(410, 134, 211) + lamp(410, 228, 'GL', false) + vl(410, 245, 262);
      s += t(76, 76, 'PB1', { a: 'e', b: 1, size: 15 }) + sub(76, 94, '누르는 중', { a: 'e', c: C.orange, b: 1 });
      s += t(106, 152, 'Ry2-b', { b: 1, size: 15 });
      s += t(176, 76, 'PB2', { a: 'e', b: 1, size: 15 });
      s += t(210, 150, 'Ry1-b', { b: 1, size: 15, c: C.red }) + sub(210, 168, '열려서 막음', { a: 's', c: C.red, b: 1 });
      s += t(326, 112, 'Ry1-a', { b: 1, size: 15 }) + t(426, 112, 'Ry2-a', { b: 1, size: 15 });
      s += t(466, 18, '━ 전류가 흐르는 길', { a: 'e', size: 13, c: C.orange, b: 1 });
      return F.svg(480, 280, s);
    } },

  timeChart: { topics: [5], cards: ['지연동작 회로', '일정시간동작 회로'],
    cap: '타임차트 — 지연동작은 설정 시간 뒤에 켜지고, 일정시간동작은 바로 켜졌다가 설정 시간 뒤에 꺼진다',
    draw: function () {
      var s = line(160, 22, 160, 214, { c: C.grayM, w: 1.2, dash: '4 4' }) + line(300, 22, 300, 214, { c: C.grayM, w: 1.2, dash: '4 4' });
      s += t(14, 50, '푸시버튼', { b: 1, size: 15 }) + t(14, 120, '지연동작', { b: 1, size: 15, c: C.orange }) + t(14, 190, '일정시간동작', { b: 1, size: 15, c: C.green });
      s += poly([[120, 60], [160, 60], [160, 34], [184, 34], [184, 60], [460, 60]], { w: 2.4 });
      s += poly([[120, 130], [300, 130], [300, 104], [460, 104]], { c: C.orange, w: 3 });
      s += poly([[120, 200], [160, 200], [160, 174], [300, 174], [300, 200], [460, 200]], { c: C.green, w: 3 });
      s += sub(172, 18, '누름') + t(380, 90, '늦게 켜짐', { a: 'm', b: 1, c: C.orange, size: 14, ans: true });
      s += t(230, 160, '동시에 켜짐', { a: 'm', b: 1, c: C.green, size: 14, ans: true }) + t(380, 186, '늦게 꺼짐', { a: 'm', b: 1, c: C.green, size: 14, ans: true });
      s += F.dim(160, 234, 300, 234, '설정 시간', { c: C.sub, size: 13 });
      return F.svg(480, 250, s);
    } },

  stat: { topics: [5], cards: ['서모스탯(온도조절기)', '휴미디스탯(습도조절기)'],
    cap: '서모스탯은 실내 온도를, 휴미디스탯은 실내 습도를 재어 코일 밸브·가습기를 켜고 끈다',
    draw: function () {
      var s = t(89, 32, '공조기', { a: 'm', b: 1, size: 15 }) + box(14, 46, 150, 104, { fill: C.grayL, c: C.ink });
      s += coil(28, 60, 44, 76, C.blue, '#fff') + line(50, 136, 50, 170, { c: C.blue, w: 2 }) + valve(50, 176, 0.9, { c: C.red });
      s += line(120, 60, 120, 76, { c: C.blue, w: 2 }) + box(110, 76, 20, 12, { fill: C.blueL, c: C.blue, r: 2 });
      [[114, 100], [126, 104], [120, 116]].forEach(function (p) { s += F.circle(p[0], p[1], 3, { fill: C.blue, c: C.blue, w: 1 }); });
      s += sub(120, 134, '가습기', { c: C.ink, b: 1 }) + t(68, 176, '코일 밸브', { size: 13, b: 1, c: C.red });
      s += arrow(166, 98, 228, 98, { c: C.blue, w: 3 }) + box(230, 46, 236, 150, { fill: '#fff', c: C.ink, r: 4 });
      s += t(330, 124, '실내', { a: 'm', b: 1, c: C.sub, size: 18 });
      s += box(426, 72, 34, 36, { fill: '#fff', c: C.red, w: 2, label: 'T', size: 15 }) + box(426, 142, 34, 36, { fill: '#fff', c: C.blue, w: 2, label: 'H', size: 15 });
      s += t(418, 80, '서모스탯', { a: 'e', b: 1, c: C.red, size: 15 }) + sub(418, 98, '온도를 잰다', { a: 'e', c: C.red });
      s += t(418, 150, '휴미디스탯', { a: 'e', b: 1, c: C.blue, size: 15 }) + sub(418, 168, '습도를 잰다', { a: 'e', c: C.blue });
      s += route([[443, 72], [443, 60], [470, 60], [470, 214], [50, 214], [50, 186]], { c: C.red, w: 1.4, dash: '5 4' });
      s += route([[460, 178], [460, 206], [148, 206], [148, 124]], { c: C.blue, w: 1.4, dash: '5 4' });
      s += sub(250, 230, '점선 = 켜고 끄는 신호');
      return F.svg(480, 244, s);
    } },

  pid: { topics: [5],
    cap: '제어 동작 비교 — 2위치는 오르내리고, 비례는 오차가 조금 남고, PID 는 목푯값에 정확히 맞춘다',
    draw: function () {
      var s = arrow(50, 220, 50, 34, { w: 1.6 }) + arrow(50, 220, 464, 220, { w: 1.6 });
      s += line(50, 100, 460, 100, { c: C.ink, w: 1.4, dash: '6 4' }) + t(46, 100, '목푯값', { a: 'e', size: 13, b: 1 });
      s += poly([[50, 210], [110, 90], [150, 112], [190, 88], [230, 112], [270, 88], [310, 112], [350, 88], [390, 112], [430, 88]], { c: C.red, w: 2.2 });
      var p1 = [], p2 = [];
      for (var x = 50; x <= 450; x += 10) {
        p1.push([x, 122 + 88 * Math.exp(-(x - 50) / 45)]);
        p2.push([x, 100 + 110 * Math.exp(-(x - 50) / 42) * Math.cos((x - 50) / 55)]);
      }
      s += poly(p1, { c: C.orange, w: 2.6 }) + poly(p2, { c: C.green, w: 2.6 });
      s += t(56, 30, '온도', { b: 1, size: 14 }) + t(462, 238, '시간 →', { a: 'e', size: 13, c: C.sub });
      s += t(240, 158, '2위치', { b: 1, c: C.red, size: 15 }) + t(300, 158, '계속 오르내림', { size: 14, c: C.red, ans: true });
      s += t(240, 182, '비례', { b: 1, c: C.orange, size: 15 }) + t(300, 182, '오차가 남음', { size: 14, c: C.orange, ans: true });
      s += t(240, 206, 'PID', { b: 1, c: C.green, size: 15 }) + t(300, 206, '목푯값에 정확히', { size: 14, c: C.green, ans: true });
      return F.svg(480, 250, s);
    } },

  /* ─────────── 6. 설비 시공 ─────────── */
  pipe: { topics: [6], cards: ['밀폐순환식 배관', '개방순환식 배관', '팽창수조'],
    cap: '물배관 — 밀폐순환식은 닫힌 고리(팽창수조로 팽창·수축 흡수), 개방순환식은 냉각탑처럼 대기에 열려 있다',
    draw: function () {
      var s = divider(240, 14, 250) + t(120, 26, '밀폐순환식', { a: 'm', b: 1, size: 16 }) + t(360, 26, '개방순환식', { a: 'm', b: 1, size: 16 });
      s += poly([[55, 150], [55, 120], [185, 120], [185, 150]], { c: C.blue, w: 3 }) + poly([[185, 194], [185, 222], [55, 222], [55, 194]], { c: C.blue, w: 3 });
      s += box(20, 150, 70, 44, { fill: C.grayL, c: C.ink, label: '열원', size: 15 }) + box(150, 150, 70, 44, { fill: C.grayL, c: C.ink, label: '공조기', size: 14 });
      s += F.circle(120, 222, 11, { fill: '#fff', c: C.ink, w: 1.8 }) + sub(120, 242, '펌프');
      s += line(120, 86, 120, 120, { c: C.blue, w: 2.4 }) + box(92, 54, 56, 34, { fill: C.blueL, c: C.blue, r: 4 });
      s += t(158, 60, '팽창수조', { b: 1, c: C.blue, size: 15, ans: true }) + sub(158, 80, '물의 팽창·수축 흡수', { a: 's', c: C.blue, ans: true });
      s += t(120, 176, '닫힌 고리', { a: 'm', size: 13, b: 1, c: C.sub });
      s += box(260, 150, 80, 44, { fill: C.grayL, c: C.ink, label: '냉동기', size: 15 });
      s += poly([[380, 140], [392, 60], [448, 60], [460, 140]], { close: 1, fill: '#fff', c: C.ink, w: 2 }) + fan(420, 50, 12);
      s += rect(380, 130, 80, 12, C.blueL, { c: C.blue, w: 1 });
      [[404, 90], [420, 100], [436, 90], [412, 112], [430, 116]].forEach(function (p) { s += F.circle(p[0], p[1], 3, { fill: C.blue, c: C.blue, w: 1 }); });
      s += poly([[300, 150], [300, 76], [398, 76]], { c: C.blue, w: 3 }) + poly([[420, 142], [420, 222], [300, 222], [300, 194]], { c: C.blue, w: 3 });
      s += F.circle(360, 222, 11, { fill: '#fff', c: C.ink, w: 1.8 });
      s += t(420, 164, '냉각탑', { a: 'm', b: 1, size: 15 }) + sub(360, 244, '물이 대기와 닿는다');
      return F.svg(480, 256, s);
    } },

  waterTemp: { topics: [6], cards: ['냉수 온도', '냉각수 온도', '온수 온도'],
    cap: '수온 기준 — 냉수 5~10℃ · 냉각수 20~40℃ · 온수 40~60℃(공조), 80℃ 정도(직접난방)',
    draw: function () {
      function X(T) { return 36 + T * 4.4; }
      var s = arrow(X(0), 122, X(95), 122, { w: 1.8 });
      for (var T = 0; T <= 90; T += 10) s += line(X(T), 116, X(T), 128, { w: 1.4 }) + t(X(T), 142, T, { a: 'm', size: 13, c: C.sub });
      s += t(X(95), 142, '℃', { a: 'm', size: 13, c: C.sub });
      s += box(X(5), 90, X(10) - X(5), 28, { fill: C.blueL, c: C.blue, r: 3 });
      s += box(X(20), 90, X(40) - X(20), 28, { fill: C.greenL, c: C.green, r: 3 });
      s += box(X(40), 90, X(60) - X(40), 28, { fill: C.orangeL, c: C.orange, r: 3 });
      s += poly([[X(80), 118], [X(80) - 9, 98], [X(80) + 9, 98]], { close: 1, fill: C.orange, c: C.orange, w: 1 });
      s += t(X(7.5), 50, '냉수', { a: 'm', b: 1, c: C.blue }) + t(X(7.5), 72, '5~10℃', { a: 'm', size: 14, c: C.blue });
      s += t(X(30), 50, '냉각수', { a: 'm', b: 1, c: C.green }) + t(X(30), 72, '20~40℃', { a: 'm', size: 14, c: C.green });
      s += t(X(50), 50, '온수 (공조)', { a: 'm', b: 1, c: C.orange }) + t(X(50), 72, '40~60℃', { a: 'm', size: 14, c: C.orange });
      s += t(X(80), 50, '온수 (직접난방)', { a: 'm', b: 1, c: C.orange }) + t(X(80), 72, '80℃ 정도', { a: 'm', size: 14, c: C.orange });
      s += sub(X(7.5), 170, '냉방') + sub(X(30), 170, '응축기 냉각') + sub(X(50), 170, '공조 난방') + sub(X(80), 170, '방열기 난방');
      return F.svg(480, 190, s);
    } },

  trap: { topics: [6], cards: ['증기트랩'],
    cap: '증기트랩 — 증기는 막고, 식어서 생긴 물(응축수)만 환수관으로 보낸다',
    draw: function () {
      var s = line(14, 50, 200, 50, { c: C.orange, w: 5 }) + line(200, 50, 200, 70, { c: C.orange, w: 5 }) + arrow(40, 36, 110, 36, { c: C.orange, w: 2 });
      s += t(14, 22, '증기 공급관', { b: 1, size: 14, c: C.orange });
      s += box(170, 70, 150, 76, { fill: C.orangeL, c: C.ink, r: 6 });
      for (var x = 188; x < 316; x += 16) s += line(x, 76, x, 130, { c: C.orange, w: 1.2 });
      s += rect(172, 128, 146, 16, C.blueL, { r: 4 }) + t(245, 100, '방열기', { a: 'm', b: 1, size: 15 });
      s += callout(200, 136, 150, 176, '응축수', { c: C.blue, tc: C.blue, b: 1 });
      s += poly([[318, 136], [350, 136], [350, 168]], { c: C.blue, w: 4 });
      s += box(328, 168, 44, 36, { fill: C.grayL, c: C.ink, w: 2, r: 6 }) + t(326, 226, '증기트랩', { a: 'm', b: 1, size: 16 });
      s += line(372, 196, 462, 196, { c: C.blue, w: 4 }) + arrow(400, 212, 456, 212, { c: C.blue, w: 2 }) + t(462, 232, '환수관 (물만)', { a: 'e', b: 1, size: 14, c: C.blue });
      s += arrow(376, 180, 392, 180, { c: C.orange, w: 2, head: 9 }) + line(396, 172, 410, 186, { c: C.red, w: 2.6 }) + line(410, 172, 396, 186, { c: C.red, w: 2.6 });
      s += t(420, 158, '증기는 막힘', { a: 'm', size: 13, b: 1, c: C.red });
      return F.svg(480, 248, s);
    } },

  joint: { topics: [6], cards: ['신축이음'],
    cap: '신축이음 4종 — 관이 늘고 줄어드는 것을 흡수하는 이음: 루프형 · 슬리브형 · 벨로즈형 · 스위블형',
    draw: function () {
      var s = divider(240, 12, 268) + line(10, 140, 470, 140, { c: C.grayM, w: 1.2, dash: '6 5' }), P = { c: C.sub, w: 6 };
      function head(x, y, n, d) { return t(x + 120, y + 22, n, { a: 'm', b: 1, size: 16, ans: true }) + sub(x + 120, y + 118, d); }
      s += head(0, 0, '루프형', '관을 구부려 휘면서 흡수');
      s += F.path('M20,92 H86 Q96,92 96,82 V48 Q96,38 106,38 H134 Q144,38 144,48 V82 Q144,92 154,92 H220', P);
      s += head(240, 0, '슬리브형', '관이 슬리브 속으로 미끄러짐');
      s += box(330, 76, 70, 32, { fill: C.grayL, c: C.ink, r: 4 }) + line(260, 92, 372, 92, P) + line(400, 92, 460, 92, P);
      s += arrow(340, 60, 390, 60, { c: C.orange, both: 1, w: 2 });
      s += head(0, 140, '벨로즈형', '주름관이 늘고 줄며 흡수');
      var z = [[20, 232], [80, 232]];
      for (var i = 0; i <= 8; i++) z.push([84 + i * 9, 232 + (i % 2 ? -12 : 12)]);
      z.push([160, 232], [220, 232]);
      s += poly(z, { c: C.sub, w: 3.4 }) + arrow(90, 200, 150, 200, { c: C.orange, both: 1, w: 2 });
      s += head(240, 140, '스위블형', '엘보 2개 이상 · 나사가 돌며 흡수');
      s += F.path('M260,240 H330 V196 H460', P) + F.circle(330, 240, 7, { fill: '#fff', c: C.ink, w: 2 }) + F.circle(330, 196, 7, { fill: '#fff', c: C.ink, w: 2 });
      s += F.path('M346,228 A18,18 0 0 0 344,254', { c: C.orange, w: 2 }) + F.path('M346,184 A18,18 0 0 1 344,210', { c: C.orange, w: 2 });
      return F.svg(480, 276, s);
    } },

  ground: { topics: [6], cards: ['접지'],
    cap: '접지 — 누전된 전류를 땅으로 흘려 보내 감전·화재를 막는다 (화재의 원인이 아니라 예방책)',
    draw: function () {
      var s = line(14, 214, 466, 214, { w: 2 });
      for (var x = 20; x < 466; x += 14) s += line(x, 214, x - 8, 224, { c: C.sub, w: 1 });
      s += box(150, 70, 140, 130, { fill: C.grayL, c: C.ink, r: 8, w: 2.2 }) + callout(290, 90, 330, 60, '금속 외함', { b: 1 });
      s += route([[14, 110], [170, 110], [196, 110]], { c: C.ink, w: 2 }) + t(14, 96, '전선', { size: 13, c: C.sub });
      s += line(190, 100, 206, 120, { c: C.red, w: 2.6 }) + line(206, 100, 190, 120, { c: C.red, w: 2.6 }) + t(200, 138, '누전', { a: 'm', b: 1, c: C.red });
      s += route([[290, 180], [360, 180], [360, 200]], { c: C.green, w: 3, flow: 1 });
      s += line(344, 204, 376, 204, { c: C.green, w: 2.6 }) + line(350, 210, 370, 210, { c: C.green, w: 2.2 }) + line(356, 216, 364, 216, { c: C.green, w: 2 });
      s += t(372, 172, '접지선', { b: 1, c: C.green, ans: true }) + t(466, 196, '전류가 땅으로', { a: 'e', b: 1, c: C.green, size: 14 });
      s += person(90, 165, 1.2) + sub(90, 240, '감전 예방', { c: C.green, b: 1 });
      return F.svg(480, 254, s);
    } }

  };
})();
