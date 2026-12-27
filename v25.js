/* PUSULA 7.1 — beş yaşayan arayüz, her sayfada hızlı yönetim ve "tek tek hallet", oyun istatistikleri geri, tahmini süreler, bütün sayfalar altta */

Object.assign(ICONS, {
  one25: '<rect x="4" y="7" width="13" height="13" rx="2.5"/><path d="M8 4h9.5A2.5 2.5 0 0 1 20 6.5V16M7.5 13.5l2.2 2.2 4-4.4"/>',
  fit25: '<path d="M4 5h16M4 19h16M7 9.5h10v5H7z"/>',
  gap25: '<path d="M4 6h16M4 18h16M12 9.5v5M9.8 12h4.4"/>',
  door25: '<path d="M12 3v8M7 6.2a8 8 0 1 0 10 0"/>',
  chart25: '<path d="M5 20V11M12 20V4M19 20v-6"/>',
  fresh25: '<path d="M20 11a8 8 0 1 0-2.3 6.2M20 5v6h-6"/>',
  line25: '<path d="M4 18h16M6 14l9-9 3 3-9 9H6z"/>'
});
const hNow25 = () => { const d = new Date(); return d.getHours() + d.getMinutes() / 60; };
const hOf25 = s => { const p = String(s || '').split(':'); return (+p[0] || 0) + (+p[1] || 0) / 60; };
const cl25 = (x, a, b) => Math.max(a, Math.min(b, x));

/* ===================== 1) Tahmini süre ===================== */
const GS25 = [[5, ['ara', 'sor', 'mesaj', 'onayla', 'hatırlat', 'yaz']], [10, ['mail', 'eposta', 'e-posta', 'fatura', 'öde', 'ödeme', 'sipariş', 'randevu', 'ilaç', 'su']], [45, ['market', 'alışveriş', 'kargo', 'eczane', 'banka', 'yürüyüş', 'spor', 'koşu', 'yoga', 'oku', 'çalış', 'ders']], [40, ['temizlik', 'temizle', 'topla', 'çamaşır', 'bulaşık', 'ütü', 'yemek']], [60, ['toplantı', 'görüşme', 'muayene', 'doktor', 'tamir']], [90, ['rapor', 'sunum', 'teklif', 'analiz', 'proje', 'bütçe']]];
function est25(t) { // önce kendi yazdığın süre, sonra benzer işlerde yazdığın, sonra işin adı
  if (!t) return 30; if (+t.dur) return +t.dur; const w = lower(t.title || '').split(/[^\p{L}-]+/u).filter(x => x.length > 1); if (!w.length) return 30;
  const same = list('task').filter(x => +x.dur && x.id !== t.id && lower(x.title || '').split(/[^\p{L}-]+/u).some(y => y.length > 3 && w.includes(y))); if (same.length) return Math.round(same.reduce((a, x) => a + +x.dur, 0) / same.length / 5) * 5 || 5;
  for (const [m, L] of GS25) if (w.some(x => L.some(y => x === y || (y.length > 3 && x.startsWith(y))))) return m;
  return 30;
}
const ab25 = m => Lx('yaklaşık ' + fmtM(m).trim(), 'about ' + fmtM(m).trim());
function day25() {
  const t0 = today(), cfg = Object.assign(agCfg(), { done: true }), hb = planOn('habits') ? list('habit').filter(h => habitScheduled(h, t0)) : [], hd = hb.filter(h => (h.log || {})[t0]).length, late = agOverdue(cfg).filter(x => !x.done), all = agDay(t0, cfg), open = all.filter(x => !x.done), work = late.concat(open).filter(x => x.t === 'task' || x.t === 'routine');
  const min = work.reduce((a, x) => a + est25(S.items.get(x.id)), 0), n = hNow25(), ev = open.filter(x => x.t === 'event' && x.time && hOf25(x.time) >= n).reduce((a, x) => a + (x.end ? Math.max(0, hOf25(x.end) - hOf25(x.time)) * 60 : 60), 0);
  const end = n * 60 + min + ev; return { late, all, open, work, min, left: work.length + hb.length - hd, done: all.length - open.length + hd, tot: all.length + late.length + hb.length, end: end < 1440 ? m2hm(Math.round(end / 5) * 5) : '' };
}
/* oyunlar: üç kez bitirdiğin seviyede kendi ortalaman, yoksa makul süre */
const PAR25 = { mines: { 8: 90, 10: 150, 12: 240, 16: 420 }, sudoku: { 6: 240, 9: 660 }, wordtr: { 4: 120, 5: 180, 6: 240 }, nono: { 5: 60, 10: 300, 15: 900, 20: 1920 }, code: { 4: 150, 5: 240, 6: 330 }, takuzu: { 6: 90, 8: 210, 10: 420, 12: 720 }, memory: { 16: 60, 20: 90, 24: 120, 30: 180 } };
PAR25.worden = PAR25.wordtr; const ZK25 = { easy: 0.75, mid: 1, normal: 1, hard: 1.45, expert: 2.1 };
function gt25(g, lv) { const s = gS(g, lv); if (GDEF[g].unit === 'time' && s.n >= 3) return Math.max(1, Math.round(s.sum / s.n / 60)); const [t, z] = g8Split(g, lv); if (g === 'hunt') return Math.max(1, Math.round(({ easy: 180, normal: 120, hard: 90 })[z] / 60)); if (g === 'bkbi') return 2; return Math.max(1, Math.round(((PAR25[g] || {})[t] || 180) * (ZK25[z] || 1) / 60)); }

/* ===================== 2) Beş arayüz ===================== */
const LN25 = [['#C8102E', '#FF6B7E'], ['#00793A', '#3FD07F'], ['#0067B1', '#5DB4FF'], ['#B34700', '#FF9A4D'], ['#6B2C91', '#C792EA'], ['#00757F', '#3CCFDB'], ['#A8005C', '#FF6FB5']]; // her günün hattı ayrı renk
Object.assign(UI21, {
  gok: { n: ['Gökyüzü', 'Sky'], d: ['Üstte o anki gökyüzü: güneş, ay ve yıldızlar gerçek yerinde, işlerin yolunun üstünde', 'The real sky right now, with your day along its path'], r: [14, 18],
    L: ['#EDF1F6', '#FFFFFF', '#E3E9F1', '#101A2E', '#4F5B72', '#8792A6', '#D9E0EA', '#1256B5', '#FFFFFF'], D: ['#0A1022', '#151D36', '#202A48', '#EAF0FB', '#A0ACC6', '#6B7794', '#273253', '#86B7FF', '#061229'] },
  hat: { n: ['Hat', 'Line'], d: ['Günün bir metro hattı, işlerin durak. Her günün hattı başka renk', 'Your day as a metro line, a new color each day'], r: [6, 8],
    L: ['#FFFFFF', '#FFFFFF', '#EEF0F3', '#11151C', '#505966', '#8A929E', '#E0E4E9', '#C8102E', '#FFFFFF'], D: ['#0F1216', '#0F1216', '#1D2229', '#EDF0F4', '#A1A9B4', '#6B7480', '#2A3038', '#FF6B7E', '#24040A'] },
  kadran: { n: ['Kadran', 'Dial'], d: ['24 saatlik kocaman bir saat, günün üstünde duruyor', 'A big 24-hour dial with your day on it'], r: [22, 24],
    L: ['#D9DCDF', '#F3F4F5', '#E6E8EA', '#131517', '#50565C', '#878E95', '#C9CDD1', '#B4231F', '#FFFFFF'], D: ['#17191B', '#232629', '#2E3236', '#F0F1F2', '#A6ACB2', '#70777E', '#383D42', '#FF6F61', '#2A0503'] },
  fis: { n: ['Fiş', 'Receipt'], d: ['Günün yazar kasa fişi gibi: işler, süreleri ve altta toplam', 'Your day printed as a receipt, with a total'], r: [2, 3],
    L: ['#C5CBD2', '#FFFFFF', '#EDEFF2', '#15171A', '#545A62', '#8B929B', '#D5D9DE', '#3A2FB0', '#FFFFFF'], D: ['#0E1013', '#1F2226', '#2B2F34', '#F1F1EE', '#A9ADB2', '#73787F', '#3A3F45', '#A9A2FF', '#120C3C'] },
  tus: { n: ['Tuş', 'Keys'], d: ['Her şey basılan bir tuş, üstte ekranı olan bir cihaz gibi', 'Everything is a key you press, with a screen on top'], r: [10, 12],
    L: ['#CDD1D6', '#FAFBFC', '#E4E7EA', '#15191D', '#4C545C', '#7F8790', '#C2C7CD', '#00687A', '#FFFFFF'], D: ['#1A1C1F', '#33373C', '#3F444A', '#F1F3F5', '#B0B6BD', '#7D848C', '#484E55', '#3CC4D8', '#04222A'] }
});
UI21_K.splice(0, UI21_K.length, ...Object.keys(UI21));
window.ui21Auto = d => { d = d || today(); return d < Y24 ? UI21_K[cl25(daysBetween('2026-12-28', d), 0, 4)] : 'gok'; };
/* gökyüzü: saate göre renk */
function sun25() { const L = settings().wxLoc, f = d => d.getHours() + d.getMinutes() / 60; let s = null; try { s = sunTimes(today(), L ? L.lat : 41.01, L ? L.lon : 28.98); } catch (e) { /* */ } return s ? [f(s.rise), f(s.set)] : [7, 19]; }
const SKY25 = { gece: ['#0A1230', '#24306A'], safak: ['#2A3B80', '#A8485E'], gun: ['#0E4FA8', '#2F7FD3'], ikindi: ['#1B4A92', '#A65A2A'], aksam: ['#191B4F', '#8E2F62'] };
function skyKey25(h, s) { return h < s[0] - 1.1 || h > s[1] + 1.2 ? 'gece' : h < s[0] + 0.6 ? 'safak' : h < s[1] - 1.4 ? 'gun' : h < s[1] ? 'ikindi' : 'aksam'; }
(function () {
  const uv = ui21Vars;
  window.ui21Vars = function () {
    const c = LN25[dow(today())]; UI21.hat.L[7] = c[0]; UI21.hat.D[7] = c[1]; const sk = SKY25[skyKey25(hNow25(), sun25())]; UI21.gok.hd = [sk[0], sk[0]];
    uv.apply(this, arguments); const R = document.documentElement; R.style.setProperty('--sky1', sk[0]); R.style.setProperty('--sky2', sk[1]);
  };
})();
window.ui21Mini = function (k) {
  if (!UI21[k]) return ''; const dk = currentTheme() === 'dark', u = UI21[k], p = dk ? u.D : u.L, a = k === 'hat' ? LN25[dow(today())][dk ? 1 : 0] : p[7];
  const r = (x, y, w, h, f, q) => '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (q == null ? 1.5 : q) + '" fill="' + f + '"/>', c = (x, y, q, f, s, w) => '<circle cx="' + x + '" cy="' + y + '" r="' + q + '" fill="' + f + '"' + (s ? ' stroke="' + s + '" stroke-width="' + (w || 1.5) + '"' : '') + '/>', W = [40, 30, 46, 34];
  const sk = SKY25.aksam, B = {
    gok: () => '<linearGradient id="g25m" x1="0" y1="0" x2="0" y2="1"><stop stop-color="' + sk[0] + '"/><stop offset="1" stop-color="' + sk[1] + '"/></linearGradient><rect width="90" height="54" fill="url(#g25m)"/><path d="M-5 58Q45 0 95 58" fill="none" stroke="#fff" stroke-opacity=".5"/>' + c(66, 34.5, 5, '#FFE3A3') + c(24, 36, 1.8, '#fff') + c(42, 29, 1.8, '#fff') + '<path d="M0 54V49Q20 42 42 49T90 46V54Z" fill="' + p[0] + '"/>' + [62, 75].map((y, i) => r(8, y, 74, 10, p[1], 3) + r(14, y + 3.7, W[i], 2.6, p[4])).join(''),
    hat: () => c(17, 17, 9, a) + r(32, 13, 34, 4, p[3]) + r(32, 20, 22, 2.6, p[5]) + r(8, 32, 74, 14, '#15191F', 2) + r(13, 37.5, 36, 3, '#FFC53D') + r(68, 37.5, 9, 3, '#FFC53D') + r(15.5, 54, 3, 36, a, 0) + [58, 70, 82].map((y, i) => c(17, y, 3.4, p[0], a, 2) + r(27, y - 1.5, W[i], 3, p[4])).join(''),
    kadran: () => c(45, 36, 27, p[1]) + Array.from({ length: 24 }, (_, i) => { const t = i * 15 * Math.PI / 180, m = i % 3 ? 24 : 22; return '<line x1="' + (45 + Math.sin(t) * m) + '" y1="' + (36 - Math.cos(t) * m) + '" x2="' + (45 + Math.sin(t) * 25.5) + '" y2="' + (36 - Math.cos(t) * 25.5) + '" stroke="' + p[4] + '" stroke-width=".9"/>'; }).join('') + '<path d="M' + (45 + Math.sin(2.4) * 19) + ' ' + (36 - Math.cos(2.4) * 19) + 'A19 19 0 0 1 ' + (45 + Math.sin(3.3) * 19) + ' ' + (36 - Math.cos(3.3) * 19) + '" fill="none" stroke="' + p[3] + '" stroke-width="4"/><line x1="45" y1="36" x2="62" y2="22" stroke="' + a + '" stroke-width="1.8"/>' + c(45, 36, 2, a) + [72, 83].map((y, i) => c(16, y, 2.6, 'none', p[5]) + r(23, y - 1.5, W[i], 3, p[4])).join(''),
    fis: () => '<path d="M12 8H78V84l-5.5-4-5.5 4-5.5-4-5.5 4-5.5-4-5.5 4-5.5-4-5.5 4-5.5-4-5.5 4-5.5-4-5.5 4Z" fill="' + p[1] + '"/>' + r(30, 14, 30, 4, p[3]) + r(36, 21, 18, 2.4, p[5]) + [31, 39, 47, 55].map((y, i) => r(18, y, W[i] * .7, 2.4, p[4]) + r(62, y, 10, 2.4, p[4])).join('') + r(18, 63, 54, .9, p[5], 0) + Array.from({ length: 18 }, (_, i) => r(22 + i * 2.6, 67, i % 3 ? 1 : 1.8, 8, p[3], 0)).join(''),
    tus: () => r(8, 8, 74, 28, dk ? '#20302A' : '#C3D0BB', 3) + '<text x="45" y="28" text-anchor="middle" font-size="17" font-weight="700" fill="' + (dk ? '#9BE8C1' : '#1B2A1B') + '">10:24</text>' + [43, 59, 75].map((y, i) => r(8, y + 2, 74, 12, dk ? '#0B0C0D' : '#9CA3AB', 3) + r(8, y, 74, 12, p[1], 3) + r(24, y + 4.7, W[i], 2.6, p[4]) + r(13, y + 3, 6, 6, i ? p[2] : a, 1.5)).join('')
  };
  const nav = k === 'tus' ? [0, 1, 2, 3, 4].map(i => r(8 + i * 15, 95, 13.5, 11, i ? p[1] : a, 3)).join('') : (k === 'hat' ? r(0, 94, 90, 1.6, a, 0) : '') + [13, 29, 45, 61, 77].map((x, i) => k === 'hat' ? c(x, 95, 2.6, i ? p[0] : a, a, 1.4) + r(x - 2.5, 100, 5, 4, p[5]) : r(x - 2.5, 97, 5, 5, i ? p[5] : a)).join('');
  return '<svg class="mini24" viewBox="0 0 90 110" aria-hidden="true"><clipPath id="m25' + k + '"><rect width="90" height="110" rx="9"/></clipPath><g clip-path="url(#m25' + k + ')"><rect width="90" height="110" fill="' + p[0] + '"/>' + B[k]() + nav + '</g><rect x=".5" y=".5" width="89" height="109" rx="8.5" fill="none" stroke="' + p[6] + '"/></svg>';
};

/* ----- Bugün'ün üstü: her arayüzde başka ----- */
const op25 = x => 'data-act="ag-open" data-t="' + (x.k === 'gev' ? 'gev' : x.t) + '" data-id="' + esc(x.id || '') + '" data-gid="' + esc(x.gid || '') + '" data-d="' + x.d + '"';
function moon25(cx, cy, R) { const a = moonInfo(Date.now()).age, S0 = 29.530588, w = a < S0 / 2, b = w ? a : S0 - a, k = Math.cos(2 * Math.PI * b / S0), rx = Math.abs(k) * R; return '<g transform="translate(' + cx + ' ' + cy + ')' + (w ? '' : ' scale(-1 1)') + '"><circle r="' + R + '" fill="#fff" fill-opacity=".16"/><path d="M0 ' + -R + 'A' + R + ' ' + R + ' 0 0 1 0 ' + R + 'A' + rx.toFixed(2) + ' ' + R + ' 0 0 ' + (k > 0 ? 0 : 1) + ' 0 ' + -R + 'Z" fill="#FFF6DC"/></g>'; }
const HERO25 = {
  gok(o) {
    const W = Math.min(innerWidth, 1000), H = 158, s = sun25(), h = hNow25(), noon = (s[0] + s[1]) / 2, f = x => Math.cos(2 * Math.PI * (x - noon) / 24), f0 = f(s[0]), yh = H - 46, A = (yh - 20) / (1 - f0), X = x => x / 24 * W, Y = x => { const v = f(x) - f0; return v < 0 ? yh + 28 * (1 - Math.exp(v * A / 28)) : yh - v * A; };
    let d = ''; for (let i = 0; i <= 48; i++) d += (i ? 'L' : 'M') + X(i / 2).toFixed(1) + ' ' + Y(i / 2).toFixed(1);
    const day = h >= s[0] && h <= s[1], k = skyKey25(h, s), star = k === 'gece' || k === 'aksam' ? Array.from({ length: 34 }, (_, i) => '<circle cx="' + ((i * 197 + 31) % 1000) / 1000 * W + '" cy="' + ((i * 83) % 96) + '" r="' + (0.6 + (i % 4) * 0.28) + '" opacity="' + (0.35 + (i % 5) * 0.13) + '"/>').join('') : '';
    const it = o.D.all.filter(x => x.time).map(x => { const t = hOf25(x.time); return '<g ' + op25(x) + ' role="button"><circle cx="' + X(t) + '" cy="' + Y(t) + '" r="17" fill="transparent"/><circle class="sk-i' + (x.done || t < h ? ' p' : '') + '" cx="' + X(t) + '" cy="' + Y(t) + '" r="5.5"/></g>'; }).join('');
    const cx = cl25(X(h), 20, W - 20), cy = Y(h), left = Math.round(((day ? s[1] : h < s[0] ? s[0] : s[0] + 24) - h) * 60);
    return '<section class="h25 gok"><div class="gk-t"><div class="h24-d">' + o.date + ', ' + (day ? Lx('gün batımına ', 'sunset in ') : Lx('gün doğumuna ', 'sunrise in ')) + fmtM(left) + '</div><p>' + o.ln + '</p>' + o.wx + o.al + '</div><svg viewBox="0 0 ' + W + ' ' + H + '" style="height:' + H + 'px" aria-hidden="true"><g fill="#fff">' + star + '</g><path d="M0 ' + yh + 'H' + W + '" stroke="#fff" stroke-opacity=".28" stroke-dasharray="2 5"/><path d="' + d + '" fill="none" stroke="#fff" stroke-opacity=".6" stroke-width="1.5"/>' +
      (day ? '<circle cx="' + cx + '" cy="' + cy + '" r="24" fill="#FFD777" opacity=".25"/><circle cx="' + cx + '" cy="' + cy + '" r="13" fill="#FFE08A"/>' : moon25(cx, cl25(cy - 20, 24, yh - 6), 14)) + it + '<path class="gk-h" d="M0 ' + H + 'V' + (H - 20) + 'Q' + W * .16 + ' ' + (H - 34) + ' ' + W * .34 + ' ' + (H - 19) + 'T' + W * .7 + ' ' + (H - 21) + 'T' + W + ' ' + (H - 26) + 'V' + H + 'Z"/></svg></section>' + o.next;
  },
  hat(o) {
    const dt = parseYmd(today()), n = hNow25(), L = o.D.open.filter(x => x.time && hOf25(x.time) >= n).slice(0, 3);
    return '<section class="h25 hat"><div class="ht-r"><b>' + dt.getDate() + '</b><div><strong>' + esc(dt.toLocaleDateString(TR, { weekday: 'long' })) + Lx(' hattı', ' line') + '</strong><p>' + o.ln + '</p>' + o.wx + o.al + '</div></div><div class="ht-b">' + (L.length ? L.map((x, i) => '<button ' + op25(x) + '><b>' + x.time + '</b><span class="u">' + esc(x.title) + '</span><small>' + (i ? '' : v2Until(today(), x.time)) + '</small></button>').join('') : '<div><span>' + (o.D.open.length ? Lx('Saatli durak kalmadı, saatsizler listede', 'No timed stops left') : Lx('Son durak. Bugün bitti', 'Last stop. All done')) + '</span></div>') + '</div></section>';
  },
  kadran(o) {
    const P = (h, r) => { const a = h / 12 * Math.PI; return (150 + Math.sin(a) * r).toFixed(1) + ' ' + (150 - Math.cos(a) * r).toFixed(1); }, arc = (a, b, r) => 'M' + P(a, r) + 'A' + r + ' ' + r + ' 0 ' + ((b - a + 24) % 24 > 12 ? 1 : 0) + ' 1 ' + P(b, r), s = sun25(), n = hNow25(); let tk = '', nm = '';
    for (let i = 0; i < 96; i++) { const h = i / 4; tk += '<path d="M' + P(h, i % 4 ? 141 : i % 12 ? 137 : 133) + 'L' + P(h, 145) + '" class="' + (i % 12 ? i % 4 ? 'a' : 'b' : 'c') + '"/>'; } for (let h = 0; h < 24; h += 3) { const q = P(h, 121).split(' '); nm += '<text x="' + q[0] + '" y="' + q[1] + '">' + (h || 24) + '</text>'; }
    const it = o.D.all.filter(x => x.time).map(x => { const t = hOf25(x.time), e = x.end ? hOf25(x.end) : t + (x.t === 'event' ? 1 : est25(S.items.get(x.id)) / 60), p = x.done || e < n; return '<g ' + op25(x) + ' role="button"><path d="' + arc(t, Math.max(e, t + 0.3) % 24, 97) + '" class="kd-i' + (p ? ' p' : '') + '"/><path d="' + arc(t, Math.max(e, t + 1.2) % 24, 97) + '" class="kd-x"/></g>'; }).join('');
    const nx = o.nx, nd = nx && nx.d === today();
    return '<section class="h25 kadran"><svg viewBox="0 0 300 300"><circle cx="150" cy="150" r="148" class="kd-f"/><path d="' + arc(s[1], s[0], 97) + '" class="kd-n"/><g class="kd-t">' + tk + '</g><g class="kd-m">' + nm + '</g>' + it + '<path d="M' + P(n, 68) + 'L' + P(n, 143) + '" class="kd-h"/><circle cx="' + P(n, 68).split(' ')[0] + '" cy="' + P(n, 68).split(' ')[1] + '" r="4" class="kd-c"/><text x="150" y="147" class="kd-s">' + hm(new Date()) + '</text><text x="150" y="172" class="kd-l">' + esc(nd ? Lx('sıradaki ', 'next ') + nx.x.time : Lx('gün sakin', 'all quiet')) + '</text></svg><div class="kd-d"><div class="h24-d">' + o.date + '</div><p>' + o.ln + '</p>' + o.wx + o.al + '</div></section>' + o.next;
  },
  fis(o) {
    const t0 = today(), y = +t0.slice(0, 4), n = daysBetween(y + '-01-01', t0) + 1, N = daysBetween(y + '-01-01', (y + 1) + '-01-01');
    return '<section class="h25 fis"><b class="fs-n u">' + esc(settings().name ? settings().name + Lx(' için', '') : 'PUSULA') + '</b><div>' + o.date + ', ' + hm(new Date()) + '</div><div>' + Lx('Fiş ', 'No. ') + n + '/' + N + '</div>' + o.wx + o.al + '</section>';
  },
  tus(o) {
    const SG = { 0: 'abcdef', 1: 'bc', 2: 'abged', 3: 'abgcd', 4: 'fgbc', 5: 'afgcd', 6: 'afgedc', 7: 'abc', 8: 'abcdefg', 9: 'abcfgd' }, PT = { a: 'M5 3H25L21 8H9Z', b: 'M27 5V26L22 23V10Z', c: 'M27 30V51L22 46V33Z', d: 'M5 53H25L21 48H9Z', e: 'M3 30V51L8 46V33Z', f: 'M3 5V26L8 23V10Z', g: 'M6 28L9 25H21L24 28L21 31H9Z' };
    const T = hm(new Date()), dg = (c, x) => '<g transform="translate(' + x + ' 0)">' + 'abcdefg'.split('').map(k => '<path d="' + PT[k] + '"' + (SG[c].includes(k) ? '' : ' class="off"') + '/>').join('') + '</g>', X = [0, 34, 82, 116], ds = T.replace(':', '').split('');
    const wd = Array.from({ length: 7 }, (_, i) => '<i class="' + (i === dow(today()) ? 'on' : '') + '">' + DAYS[i].slice(0, 2) + '</i>').join(''), tot = o.D.tot, pc = tot ? Math.round(o.D.done / tot * 12) : 0, nx = o.nx;
    return '<section class="h25 tus"><div class="lcd"><div class="lcd-w">' + wd + '</div><div class="lcd-m"><svg viewBox="0 0 146 56" aria-label="' + T + '">' + ds.map((c, i) => dg(c, X[i])).join('') + '<rect x="71" y="16" width="5" height="6"/><rect x="71" y="34" width="5" height="6"/></svg><div><b>' + (tot ? o.D.done + '/' + tot : '0') + '</b><small>' + Lx('biten iş', 'done') + '</small></div></div><div class="lcd-p">' + Array.from({ length: 12 }, (_, i) => '<i class="' + (i < pc ? 'on' : '') + '"></i>').join('') + '</div>' + (nx ? '<button data-act="' + nx.x.act + '" ' + nx.x.attr + '><b>' + (nx.d === today() ? '' : tr('Yarın') + ' ') + nx.x.time + '</b> <span class="u">' + esc(nx.x.title) + '</span></button>' : '<p>' + o.ln + '</p>') + '</div>' + (o.wx || o.al ? '<div class="ts-x">' + o.wx + o.al + '</div>' : '') + '</section>';
  }
};
(function () {
  window.hero24 = function (H) {
    const q = s => H.querySelector(s), al = q('.v2-alert'), wx = q('.vh-wx:not(.ask)'), nx = v2Next(), nd = nx && nx.d === today(), D = day25();
    const o = { D, nx, al: al ? al.outerHTML : '', wx: wx ? wx.outerHTML : '', date: esc(parseYmd(today()).toLocaleDateString(TR, { day: 'numeric', month: 'long', weekday: 'long' })), ln: esc(((q('.vh-line') || {}).textContent || '').replace(/\s*\(~[^)]*\)/, '')),
      next: nx ? '<button class="n24" data-act="' + nx.x.act + '" ' + nx.x.attr + '><small>' + (nd ? tr('Sıradaki') + ', ' + v2Until(nx.d, nx.x.time) : tr('Yarın')) + '</small><span><b>' + nx.x.time + '</b><em class="u">' + esc(nx.x.title) + '</em></span></button>' : '' };
    return (HERO25[ui21Cur()] || HERO25.gok)(o);
  };
  const pt = PAGE24.today;
  PAGE24.today = function (c) {
    pt(c); const h = c.querySelector('.h25'); if (!h) return; const D = day25(), k = ui21Cur(), hd = c.querySelector('.t4-head'), li = c.querySelector('.t4-list'), eta = D.min ? '<small>' + ab25(D.min) + (D.end ? Lx(', ' + D.end + ' gibi biter', ', done by ' + D.end) : Lx(', bugüne sığmaz', ', too much for today')) + '</small>' : '';
    if (hd && k !== 'fis') hd.insertAdjacentHTML('beforeend', eta);
    if (k === 'hat' && li) { const n = hNow25(), R = [...li.querySelectorAll('.ag-row')], i = R.findIndex(r => { const t = (r.querySelector('.ag-time') || {}).textContent || ''; return /^\d/.test(t) && hOf25(t.slice(0, 5)) > n; }), tr25 = '<div class="tr25"><i></i><span>' + Lx('Şu an buradasın', 'You are here') + '</span><b>' + hm(new Date()) + '</b></div>'; i >= 0 ? R[i].insertAdjacentHTML('beforebegin', tr25) : li.insertAdjacentHTML('beforeend', tr25); }
    if (k === 'fis') {
      const p = document.createElement('div'); p.className = 'paper25'; h.before(p); p.append(h); const e = li || c.querySelector('.t4-empty'); if (hd) hd.remove(); if (e) p.append(e);
      const w = D.left, bars = (today().replace(/-/g, '') + '0427').split('').map(x => '<i style="width:' + (1 + x % 4) + 'px"></i><i class="s" style="width:' + (1 + (x * 3) % 4) + 'px"></i><i style="width:' + (1 + (+x + 1) % 3) + 'px"></i><i class="s" style="width:2px"></i>').join('');
      p.insertAdjacentHTML('beforeend', '<dl class="fs-t"><div><dt>' + Lx('Kalan iş', 'Left') + '</dt><dd>' + w + '</dd></div><div><dt>' + Lx('Biten', 'Done') + '</dt><dd>' + D.done + '</dd></div><div class="t"><dt>' + Lx('Toplam süre', 'Total time') + '</dt><dd>' + (D.min ? fmtM(D.min) : '0' + Lx(' dk', ' min')) + '</dd></div>' + (D.min ? '<div><dt>' + Lx('Tahmini bitiş', 'Done by') + '</dt><dd>' + (D.end || Lx('bugüne sığmaz', 'not today')) + '</dd></div>' : '') + '</dl><div class="fs-b" aria-hidden="true">' + bars + '</div>');
    }
  };
})();
setInterval(() => { if (S.tab !== 'today' || document.hidden || $('#sheetRoot').classList.contains('open')) return; const a = document.activeElement; if (a && /INPUT|TEXTAREA/.test(a.tagName)) return; if (ui21Cur() === 'gok') ui21Vars(); render(); }, 60000); // gökyüzü, saat ve hat dakikada bir ilerler
document.addEventListener('pointerdown', e => { if (document.documentElement.dataset.ui21 === 'tus' && e.target.closest && e.target.closest('button,.ag-row') && navigator.vibrate && !e.target.closest('#toolBody')) try { navigator.vibrate(6); } catch (x) { /* */ } }, { passive: true });

/* ===================== 3) Hızlı yönetim: her sayfada aynı yerde, bekleyenleri tek tek ===================== */
const svT25 = async t => { await save(t, { silent: true }); if (t.type === 'task') Cal.upsertTask(t); };
const back25 = (t, o) => async () => { Object.assign(t, o); Object.keys(o).forEach(k => { if (o[k] === undefined) delete t[k]; }); await svT25(t); };
const mv25 = (t, d) => async () => { const o = { due: t.due, post: t.post }; if (t.due && d > t.due && t.due >= today()) t.post = (t.post || 0) + 1; t.due = d; await svT25(t); return back25(t, o); };
const rm25 = t => async () => { t.deleted = true; await svT25(t); return back25(t, { deleted: false }); };
const sat25 = () => { const t0 = today(), n = (5 - dow(t0) + 7) % 7; return addDays(t0, n || 7); };
function task25(id, un) {
  const t = S.items.get(id), t0 = today(), late = t.due && t.due < t0;
  return { id: 't' + id, k: un ? Lx('Günü yok', 'No date') : late ? Lx('Gecikmiş, ', 'Late, ') + relDay(t.due).toLocaleLowerCase(TR) : relDay(t.due) + (t.time ? ' ' + t.time : ''), late, t: t.title, s: (t.notes || '').slice(0, 140), dur: t,
    main: ['check', Lx('Bitti', 'Done'), async () => { await toggleTask(id); }],
    acts: [t.due === t0 ? null : ['today', Lx('Bugün', 'Today'), mv25(t, t0)], ['later', Lx('Yarın', 'Tomorrow'), mv25(t, addDays(t0, 1))], dow(t0) < 5 ? ['agenda', Lx('Cumartesi', 'Saturday'), mv25(t, sat25())] : null, ['agenda', Lx('Haftaya', 'Next week'), mv25(t, addDays(t0, 7))], ['trash', Lx('Sil', 'Delete'), rm25(t)]].filter(Boolean), open: () => editTask(t) };
}
function rout25(id) { const r = S.items.get(id); return { id: 'r' + id, k: Lx('Tekrarlı iş', 'Recurring') + (r.time ? ', ' + r.time : ''), t: r.title, s: '', main: ['check', Lx('Yaptım', 'Done'), async () => { await routineDone(id); }], acts: [['skip', Lx('Bu sefer atla', 'Skip this time'), async () => { const o = { next: r.next }; r.next = routineNextAfterDone(r, today()); await save(r, { silent: true }); Cal.upsertRoutine(r); return async () => { Object.assign(r, o); await save(r, { silent: true }); Cal.upsertRoutine(r); }; }]], open: () => editRoutine(r) }; }
function habit25(h) { return { id: 'h' + h.id, k: Lx('Alışkanlık', 'Habit'), t: h.title, s: '', main: ['check', Lx('Yaptım', 'Done'), async () => { await toggleHabit(h.id, today()); return async () => { await toggleHabit(h.id, today()); }; }], acts: [], open: () => editHabit(h) }; }
function mail25(m) {
  const md = (add, rem, drop) => async () => { await Mail.modify(m.id, add, rem); if (drop) gmDropLocal(m.id); m.labels = m.labels.filter(x => !rem.includes(x)).concat(add); Mail.refreshCounts(); return async () => { await Mail.modify(m.id, rem, add); m.labels = m.labels.filter(x => !add.includes(x)).concat(rem); if (drop) Mail.msgs = [m].concat(Mail.msgs.filter(x => x.id !== m.id)).sort((a, b) => b.date - a.date); Mail.refreshCounts(); }; };
  return { id: 'm' + m.id, k: esc25(m.from && (m.from.name || m.from.email)), t: m.subject || tr('(konusuz)'), s: (m.snippet || '').slice(0, 180), main: ['archive', Lx('Arşivle', 'Archive'), md([], ['INBOX', 'UNREAD'].filter(x => m.labels.includes(x)), true)],
    acts: [['task', Lx('Göreve çevir', 'Make a task'), async () => { const t = { id: uid(), type: 'task', title: m.subject || tr('(konusuz)'), notes: ((m.from && (m.from.name || m.from.email)) || '') + '\n' + gmLink(m), due: today(), time: null, priority: 0, repeat: 'none', tags: [], done: false }; await svT25(t); const u = await md([], ['UNREAD'])(); return async () => { await u(); t.deleted = true; await svT25(t); }; }], ['mail', Lx('Okundu', 'Read'), md([], ['UNREAD'])], ['star', Lx('Yıldızla', 'Star'), md(['STARRED'], ['UNREAD'])], ['trash', Lx('Çöpe at', 'Trash'), async () => { await Mail.post('/messages/' + m.id + '/trash'); gmDropLocal(m.id); return async () => { await Mail.post('/messages/' + m.id + '/untrash'); Mail.msgs = [m].concat(Mail.msgs).sort((a, b) => b.date - a.date); }; }]], open: () => openMail(m.id) };
}
const esc25 = x => String(x || '');
function note25(n) {
  const upd = o => async () => { const b = {}; Object.keys(o).forEach(k => { b[k] = n[k]; }); Object.assign(n, o); await save(n, { silent: true }); return back25(n, b); }, body = n.kind === 'list' ? (n.items || []).map(i => (i.d ? '✓ ' : '• ') + i.t).join('\n') : n.body || '';
  return { id: 'n' + n.id, k: Lx('Not, ', 'Note, ') + relDay(ymd(new Date(n.updated || n.created || Date.now()))).toLocaleLowerCase(TR), t: n.title || body.split('\n')[0] || Lx('Adsız not', 'Untitled'), s: (n.title ? body : body.split('\n').slice(1).join('\n')).slice(0, 220), main: ['check', Lx('Kalsın', 'Keep'), async () => async () => {}],
    acts: [['archive', Lx('Arşivle', 'Archive'), upd({ archived: true, pinned: false })], ['pin', Lx('Sabitle', 'Pin'), upd({ pinned: true })], ['task', Lx('Göreve çevir', 'Make a task'), async () => { const t = { id: uid(), type: 'task', title: (n.title || body.split('\n')[0] || '').slice(0, 120), notes: n.title ? body : '', due: today(), time: null, priority: 0, repeat: 'none', tags: [], done: false }; await svT25(t); const u = await upd({ archived: true, pinned: false })(); return async () => { await u(); t.deleted = true; await svT25(t); }; }], ['trash', Lx('Sil', 'Delete'), rm25(n)]], open: () => openNote(n) };
}
function later25(x) { const drop = async () => { tdSet('pen.later', laterList().filter(y => y.u !== x.u)); return async () => { tdSet('pen.later', [x].concat(laterList())); }; }; return { id: 'l' + x.u, k: Lx('Sonra oku', 'Read later'), t: x.t, s: x.s || '', main: ['check', Lx('Okudum', 'Read'), drop], acts: [['task', Lx('Göreve çevir', 'Make a task'), async () => { const t = { id: uid(), type: 'task', title: Lx('Oku: ', 'Read: ') + x.t, notes: x.u, due: today(), time: null, priority: 0, repeat: 'none', tags: [], done: false }; await svT25(t); const u = await drop(); return async () => { await u(); t.deleted = true; await svT25(t); }; }]], open: () => window.open(x.u, '_blank', 'noopener'), openT: Lx('Oku', 'Read') }; }
function tool25(t) { const has = () => (settings().toolHide || []).includes(t[0]), tg = async () => { const st = settings(), L = st.toolHide || []; st.toolHide = L.includes(t[0]) ? L.filter(x => x !== t[0]) : L.concat(t[0]); await save(st, { silent: true }); return tg; }; return { id: 'o' + t[0], k: has() ? Lx('Gizli', 'Hidden') : Lx('Listede', 'In the list'), t: tr(t[1]), s: tr(t[2]), main: ['check', Lx('Böyle kalsın', 'Keep as is'), async () => async () => {}], acts: [[has() ? 'plus' : 'x', has() ? Lx('Listeye al', 'Show') : Lx('Gizle', 'Hide'), tg]], open: () => ACTIONS['tool-open']({ dataset: { k: t[0] } }), openT: Lx('Aç', 'Open') }; }
function game25(g, un) { const n = lvNm24(g[0], gLv(g[0])), key = G_NS + g[0], can = un && !['wordtr', 'worden', 'bkbi'].includes(g[0]); return { id: 'g' + g[0], k: un ? Lx('Yarım kaldı', 'Unfinished') : Lx('Bugünün oyunu', 'Today’s game'), t: tr(g[1]), s: n[0] + ', ' + n[1] + ', ' + ab25(gt25(g[0], gLv(g[0]))), go: true, main: ['p_play', un ? Lx('Devam et', 'Continue') : Lx('Oyna', 'Play'), null], acts: can ? [['x', Lx('Bu oyunu bırak', 'Drop this game'), async () => { const v = clone(tdGet(key, null)); tdDelPrefix(key); return async () => { tdSet(key, v); }; }]] : [], open: () => ACTIONS['game-open']({ dataset: { k: g[0] } }) }; }
function set25(k, t, L, cur) { return { id: 's' + k, k: Lx('Ayar', 'Setting'), t, s: '', opts: L, cur, set: v => k === 'ui21' ? ui21SetMode(v) : ACTIONS['look']({ dataset: { k, v: String(v) } }) }; }
const free25 = () => list('task').filter(t => !t.done && !t.due).map(t => task25(t.id, true)), late25 = () => agOverdue(agCfg()).filter(x => !x.done && (x.t === 'task' || x.t === 'routine')).map(x => x.t === 'task' ? task25(x.id) : rout25(x.id));
const Q25 = {
  today: () => { const t0 = today(), D = agDay(t0, agCfg()).filter(x => !x.done); return late25().concat(D.filter(x => x.t === 'task').map(x => task25(x.id)), D.filter(x => x.t === 'routine').map(x => rout25(x.id)), planOn('habits') ? list('habit').filter(h => habitScheduled(h, t0) && !(h.log || {})[t0]).map(habit25) : []); },
  agenda: () => { const t0 = today(), t7 = addDays(t0, 7); return late25().concat(free25(), list('task').filter(t => !t.done && t.due > t0 && t.due <= t7).sort(taskSort).map(t => task25(t.id))); },
  info: () => list('note').filter(n => !n.archived && !n.pinned && n.kind !== 'ink').sort((a, b) => (a.updated || 0) - (b.updated || 0)).slice(0, 20).map(note25),
  pencere: () => laterList().map(later25),
  mail: () => Mail.on() ? Mail.msgs.filter(m => (m.labels || []).includes('UNREAD')).slice(0, 30).map(mail25) : [],
  tools: () => TOOLS.map(tool25),
  games: () => { const un = GAMES.filter(g => GDEF[g[0]] && g7Unfinished(g[0])), P = g22Plan(), rest = P.L.filter((k, i) => !P.done[i] && !un.some(g => g[0] === k)).map(k => GAMES.find(g => g[0] === k)); return un.map(g => game25(g, true)).concat(rest.map(g => game25(g, false))); },
  menu: () => Q25.today().concat(free25(), Q25.mail(), Q25.pencere()),
  settings: () => { const st = settings(); return [set25('ui21', Lx('Arayüz', 'Look'), UI21_K.map(k => [k, ui21Name(k)]), ui21Cur()), set25('theme', Lx('Açık mı, koyu mu?', 'Light or dark?'), [['light', Lx('Açık', 'Light')], ['dark', Lx('Koyu', 'Dark')], ['auto', Lx('Telefona uy', 'Auto')]], st.theme), set25('font', Lx('Yazı tipi', 'Font'), FONT24.map(f => [f[0], f[1]]), st.font), set25('fs', Lx('Yazı boyu', 'Text size'), [['0.8', '%80'], ['0.9', '%90'], ['1.0', '%100']], (Number(st.fs) || 1).toFixed(1))]; }
};
const QB25 = { // düğmeler: [⋯ içindeki işin kimliği, simge, ad]
  today: [['fit', 'fit25', ['Yerleştir', 'Fit in']], ['focus', 'goal', ['Odaklan', 'Focus']], ['close', 'moon', ['Günü kapat', 'Close day']]],
  agenda: [['free', 'gap25', ['Boş saat', 'Free time']], ['today', 'today', ['Bugün', 'Today']], ['cd', 'flag', ['Geri sayım', 'Countdown']]],
  info: [['list', 'list', ['Liste', 'List']], ['sort', 'sort', ['Sırala', 'Sort']], ['arch', 'archive', ['Arşiv', 'Archive']]],
  pencere: [['line', 'line25', ['Satır yaz', 'Write']], ['wiki', 'idea', ['Merak', 'Curious']], ['edit', 'settings', ['Düzenle', 'Edit']]],
  mail: [['refresh', 'fresh25', ['Yenile', 'Refresh']], ['unread', 'unread', ['Okunmamış', 'Unread']], ['clean', 'broom', ['Temizlik', 'Clean']]],
  tools: [['t5', 'clock', ['5 dk say', '5 min']], ['t25', 'clock', ['25 dk say', '25 min']], ['calc', 'calc', ['Hesap', 'Calc']]],
  games: [['stats', 'chart25', ['İstatistik', 'Stats']], ['rand', 'dice', ['Rastgele', 'Random']], ['ged', 'settings', ['Düzenle', 'Edit']]],
  menu: [['find', 'search', ['Ara', 'Find']], ['!ui21', 'pal21', ['Arayüz', 'Look']], ['nav', 'menu', ['Alt menü', 'Bar']]],
  settings: [['!ui21', 'pal21', ['Arayüz', 'Look']], ['sync', 'sync', ['Eşitle', 'Sync']], ['backup', 'down', ['Yedekle', 'Back up']]]
};
const QT25 = { info: ['Notları tek tek gez', 'Go through notes'], tools: ['Araçları tek tek düzenle', 'Edit tools'], games: ['Sıradaki oyunlar', 'Next games'], settings: ['Sırayla ayarla', 'Set up'], menu: ['Hepsini tek tek hallet', 'Clear everything'], pencere: ['Okunacakları bitir', 'Clear reading'], mail: ['Okunmamışları bitir', 'Clear unread'] };
const rest25 = k => QB25[k].filter(q => q[0][0] === '!' || q16All(k).some(x => x[0] === q[0])).map(q => '<button data-act="' + (q[0][0] === '!' ? q[0].slice(1) : 'q16-run') + '" data-k="' + k + '" data-id="' + q[0] + '">' + icon(q[1], 'sm') + '<span>' + Lx(q[2][0], q[2][1]) + '</span></button>').join('');
function bar25(k) {
  if (!QB25[k] || (k === 'mail' && !Mail.on())) return ''; let L = []; try { L = Q25[k](); } catch (e) { console.warn('q25', e); } const n = L.length, t = QT25[k] || ['Tek tek hallet', 'One by one'], sec = k === 'info' || k === 'mail';
  const go = k === 'pencere' && !n ? penOrder().filter(penOn).filter(x => x !== 'soz').length : 0; if (go) return '<div class="qm25"><button class="qm25-g" data-act="q16-run" data-k="pencere" data-id="flow"><b>' + go + '</b><span>' + Lx('Kutuları sırayla gez', 'Browse all tiles') + '</span></button>' + rest25(k) + '</div>';
  return '<div class="qm25"><button class="qm25-g" data-act="dk25" data-k="' + k + '"' + (n ? '' : ' disabled') + '><b>' + (n || icon('check', 'sm')) + '</b><span>' + (n ? Lx(t[0], t[1]) : Lx('Bekleyen yok', 'Nothing waiting')) + (n && sec ? '<small>' + ab25(Math.max(1, Math.ceil(n * 8 / 60))) + '</small>' : '') + '</span></button>' +
    rest25(k) + '</div>';
}
Object.keys(QB25).forEach(k => { const f = PAGE24[k]; PAGE24[k] = function (c) { if (f) f(c); const h = bar25(k); if (!h) return; const a = k === 'today' ? c.querySelector('.n24,.paper25') || c.querySelector('.h25') : null; if (a) (ui21Cur() === 'hat' || ui21Cur() === 'tus' ? c.querySelector('.h25') : a).insertAdjacentHTML('afterend', h); else { const t = document.createElement('template'); t.innerHTML = h; c.prepend(t.content); } }; });

let DK25 = null, dkBusy = 0;
(function () { const tt = toast; window.toast = function (m, a) { if (dkBusy && DK25) { DK25.msg = m; if (a && /geri al|undo/i.test(a.label)) DK25.un = a.fn; return; } return tt.apply(this, arguments); }; })();
function dk25Open(k) { const L = Q25[k](); if (!L.length) return; DK25 = { k, L, i: 0, n: 0, h: [], at: Date.now() }; dk25Draw(); }
function dk25Draw() {
  const D = DK25; if (!D) return; const c = D.L[D.i], N = D.L.length, t = QT25[D.k] || ['Tek tek hallet', 'One by one'], foot = '<div class="dk-f"><button class="btn" data-act="dk25-u"' + (D.h.length ? '' : ' disabled') + '>' + icon('undo', 'sm') + ' ' + Lx('Geri al', 'Undo') + '</button>' + (c ? '<button class="btn" data-act="dk25-s">' + (c.opts ? Lx('Sonraki', 'Next') : Lx('Geç', 'Skip')) + ' ' + icon('chevr24', 'sm') + '</button>' : '<button class="btn primary" data-act="close-sheet">' + Lx('Tamam', 'Done') + '</button>') + '</div>', left = N - D.i;
  const head = sheetHead(Lx(t[0], t[1])) + '<div class="sheet-body dk25"><div class="dk-p"><i style="width:' + Math.round(D.i / N * 100) + '%"></i></div><div class="dk-n"><span>' + (c ? (D.i + 1) + '/' + N : N + '/' + N) + '</span><span>' + (c ? Lx(left + ' kaldı', left + ' left') : '') + '</span></div>'; let b;
  if (!c) b = '<div class="dk-c end"><h3>' + (D.n ? Lx(D.n + ' tanesini hallettin', D.n + ' handled') : Lx('Hepsine baktın', 'All seen')) + '</h3><p>' + Lx(Math.max(1, Math.round((Date.now() - D.at) / 60000)) + ' dakika sürdü.', 'Took ' + Math.max(1, Math.round((Date.now() - D.at) / 60000)) + ' min.') + '</p></div>';
  else if (c.opts) b = '<div class="dk-c"><h3>' + esc(c.t) + '</h3></div><div class="dk-o">' + c.opts.map(o => '<button class="' + (String(o[0]) === String(c.cur) ? 'on' : '') + '" data-act="dk25-o" data-v="' + o[0] + '">' + esc(o[1]) + (String(o[0]) === String(c.cur) ? icon('check', 'sm') : '') + '</button>').join('') + '</div>';
  else b = '<div class="dk-c" id="dkC"><small' + (c.late ? ' class="late"' : '') + '>' + esc(c.k) + '</small><h3 class="u">' + esc(c.t) + '</h3>' + (c.s ? '<p class="u">' + esc(c.s).replace(/\n/g, '<br>') + '</p>' : '') + (c.dur ? '<div class="dk-t"><span>' + (+c.dur.dur ? Lx('Süresi', 'Takes') : Lx('Tahmini', 'About')) + '</span>' + [...new Set([5, 15, 30, 60, 90].concat(est25(c.dur)))].sort((x, y) => x - y).map(m => '<button class="' + (est25(c.dur) === m ? 'on' : '') + '" data-act="dk25-t" data-m="' + m + '">' + m + '</button>').join('') + '<span>' + Lx('dk', 'min') + '</span></div>' : '') + '</div>' +
    '<button class="btn primary dk-m" data-act="dk25-a" data-i="-1">' + icon(c.main[0], 'sm') + ' ' + c.main[1] + '</button><div class="dk-a">' + c.acts.map((a, i) => '<button data-act="dk25-a" data-i="' + i + '">' + icon(a[0], 'sm') + '<span>' + a[1] + '</span></button>').join('') + (c.go ? '' : '<button data-act="dk25-e">' + icon('pen', 'sm') + '<span>' + (c.openT || Lx('Aç, düzenle', 'Open')) + '</span></button>') + '</div>';
  const keep = DK25; S.sheetClose = null; openSheet(head + b + foot + '</div>', { onClose: () => { if (DK25 === keep) { DK25 = null; render(); } } }); translateTree($('#sheetRoot'));
}
async function dk25Do(fn) { const D = DK25; if (!D || dkBusy) return; dkBusy = 1; D.un = null; let u = null, ok = true; try { u = await fn(); } catch (e) { ok = false; dkBusy = 0; toast(e.message || Lx('Olmadı, bir daha dene', 'Try again')); } u = u || D.un; dkBusy = 0; if (!ok || DK25 !== D) return; D.h.push({ i: D.i, u, c: 1 }); D.n++; D.i++; dk25Draw(); }
Object.assign(ACTIONS, {
  'dk25': el => dk25Open(el.dataset.k),
  'dk25-a': el => { const c = DK25 && DK25.L[DK25.i], i = +el.dataset.i; if (!c) return; if (c.go && i < 0) { DK25 = null; closeSheet(); return setTimeout(c.open, 80); } dk25Do((i < 0 ? c.main : c.acts[i])[2]); },
  'dk25-s': () => { const D = DK25; if (!D) return; D.h.push({ i: D.i, u: null }); D.i++; dk25Draw(); },
  'dk25-e': () => { const c = DK25 && DK25.L[DK25.i]; if (!c) return; if (c.openT && c.id[0] === 'l') return c.open(); DK25 = null; closeSheet(); setTimeout(c.open, 80); },
  'dk25-u': async () => { const D = DK25, x = D && D.h.pop(); if (!x || dkBusy) return; dkBusy = 1; try { if (x.u) await x.u(); if (x.c) D.n--; D.i = x.i; } catch (e) { D.h.push(x); dkBusy = 0; toast(e.message); } dkBusy = 0; dk25Draw(); },
  'dk25-t': async el => { const c = DK25.L[DK25.i], m = +el.dataset.m; c.dur.dur = m; await save(c.dur, { silent: true }); dk25Draw(); },
  'dk25-o': async el => { const c = DK25.L[DK25.i], D = DK25; dkBusy = 1; try { await c.set(el.dataset.v); c.cur = el.dataset.v; } finally { dkBusy = 0; } if (DK25 === D) dk25Draw(); }
});
(function () { // kartı sağa at: asıl iş, sola at: geç
  let x0 = null, y0 = 0; document.addEventListener('touchstart', e => { const c = e.target.closest && e.target.closest('#dkC'); x0 = c && !e.target.closest('button') ? e.touches[0].clientX : null; y0 = e.touches[0].clientY; }, { passive: true });
  document.addEventListener('touchmove', e => { if (x0 == null) return; const dx = e.touches[0].clientX - x0, c = $('#dkC'); if (c && Math.abs(dx) > Math.abs(e.touches[0].clientY - y0)) c.style.transform = 'translateX(' + dx + 'px)'; }, { passive: true });
  document.addEventListener('touchend', e => { if (x0 == null) return; const dx = e.changedTouches[0].clientX - x0, c = $('#dkC'); x0 = null; if (!c) return; if (Math.abs(dx) < 90 || Math.abs(e.changedTouches[0].clientY - y0) > 70) { c.style.transform = ''; return; } const b = $(dx > 0 ? '.dk-m' : '[data-act="dk25-s"]'); if (b) b.click(); }, { passive: true });
})();

/* ===================== 4) Oyunlar: istatistikler geri, süreler, ne olduğu belli sözler ===================== */
const gAg25 = k => { const L = g8AllStats().filter(a => a.g === k), n = L.reduce((t, a) => t + a.s.played, 0), w = L.reduce((t, a) => t + a.s.won, 0), s = gS(k, gLv(k)); return { n, w, best: s.best == null ? '' : gFmt(k, s.best) }; };
window.hub20 = function () {
  const st = settings(), tot = pTot22(), R = rank22(tot), hide = st.gameHide || [], fav = st.gameFav || [], P = g22Plan(), nd = P.done.filter(Boolean).length, A = g8AllStats(), n = A.reduce((t, a) => t + a.s.played, 0), w = A.reduce((t, a) => t + a.s.won, 0), [tm, wm] = g17Time(), D = gDays(), days = Array.from({ length: 7 }, (_, i) => addDays(today(), i - 6)), mx = Math.max(1, ...days.map(d => D[d] || 0));
  const L = GAMES.filter(g => GDEF[g[0]] && !hide.includes(g[0])).sort((a, b) => (fav.includes(b[0]) ? 1 : 0) - (fav.includes(a[0]) ? 1 : 0)), tm3 = P.L.reduce((a, k, i) => a + (P.done[i] ? 0 : gt25(k, gLv(k))), 0);
  return '<button class="rk24 hs25" data-act="g8-stats"><span class="hs-t"><span class="rk24-e">' + R.e + '</span><span class="grow"><b>' + esc(R.name) + '</b><small>' + (R.next ? Lx(esc(R.next[1]) + ' olmana ' + fmtNum(R.next[0] - tot) + ' puan', fmtNum(R.next[0] - tot) + ' to ' + esc(R.next[2])) : '') + '</small></span><span class="rk24-p"><b>' + fmtNum(tot) + '</b><small>' + Lx('puan', 'pts') + '</small></span></span><i class="hs-b"><u style="width:' + R.pct + '%"></u></i>' +
    '<span class="hs-g">' + [[n, Lx('oyun', 'games')], ['%' + (n ? Math.round(w / n * 100) : 0), Lx('kazanma', 'won')], [gStreak(), Lx('gün üst üste', 'day streak')], [wm + Lx(' dk', 'm'), Lx('son 7 gün', '7 days')]].map(x => '<span><b>' + x[0] + '</b><small>' + x[1] + '</small></span>').join('') + '</span>' +
    '<span class="hs-c">' + days.map(d => '<span class="' + (d === today() ? 'on' : '') + '"><i style="height:' + Math.round((D[d] || 0) / mx * 34) + 'px"></i><small>' + DAYS[dow(d)].slice(0, 2) + '</small></span>').join('') + '</span></button>' +
    '<div class="h3-24"><b>' + Lx('Bugün', 'Today') + '</b><small>' + (P.all ? Lx('Üçü de tamam, +150 puan', 'All three done, +150') : Lx(nd + '/3, ' + ab25(tm3) + ', üçünü kazanınca +150 puan', nd + '/3, ' + ab25(tm3) + ', win all for +150')) + '</small></div><div class="tr24">' + P.L.map((k, i) => { const g = GAMES.find(x => x[0] === k); return '<button data-act="game-open" data-k="' + k + '" class="' + (P.done[i] ? 'ok' : '') + '" style="--tc:' + (G14_COL[k] || 'var(--accent)') + '">' + icon(P.done[i] ? 'check' : g[3]) + '<span>' + esc(tr(g[1])) + '</span></button>'; }).join('') + '</div>' +
    '<div class="h3-24"><b>' + Lx('Bütün oyunlar', 'All games') + '</b></div><div class="gg24 gg25">' + L.map(g => { const k = g[0], lv = gLv(k), q = lvNm24(k, lv), un = g7Unfinished(k), s = gAg25(k); return '<button data-act="game-open" data-k="' + k + '" style="--tc:' + (G14_COL[k] || 'var(--accent)') + '">' + icon(g[3]) + '<span><b>' + esc(tr(g[1])) + '</b><small>' + (un ? '<em>' + Lx('Yarım kaldı, devam et', 'Unfinished, continue') + '</em>' : esc(q[0] + ', ' + q[1].toLocaleLowerCase(TR))) + '</small></span><span class="gg25-s"><span>' + (s.n ? Lx(s.n + ' oyun', s.n + ' games') + ', %' + Math.round(s.w / s.n * 100) : Lx('Daha oynamadın', 'Not played yet')) + '</span><span>' + (s.best ? '🏆 ' + esc(s.best) : '~' + gt25(k, lv) + Lx(' dk', ' min')) + '</span></span></button>'; }).join('') + '</div>';
};
/* oyun ekranında başlığın altında tek satır istatistik; dokununca hepsi */
function strip25(g, lv) {
  const top = $('#sheetRoot .ed-top'); if (!top || !GDEF[g]) return; const s = gS(g, lv), u = GDEF[g].unit, sc = u === 'score';
  const h = (s.played ? [[s.played, Lx('oyun', 'games')], sc ? [s.n ? Math.round(s.sum / s.n) : '-', Lx('ortalama', 'average')] : ['%' + Math.round(s.won / s.played * 100), Lx('kazanma', 'won')], [s.best == null ? '-' : u === 'time' ? fmtClock(s.best * 1000) : s.best + (sc ? '' : Lx('. deneme', '')), Lx('rekor', 'best')], [s.streak, Lx('seri', 'streak')]] : [[Lx('İlk oyun', 'First game'), Lx('bu seviyede', 'at this level')]]).concat([['~' + gt25(g, lv) + Lx(' dk', 'm'), Lx('sürer', 'takes')]]).map(x => '<span><b>' + x[0] + '</b><small>' + x[1] + '</small></span>').join('');
  let b = $('#gs25'); if (!b) { b = document.createElement('button'); b.id = 'gs25'; b.dataset.act = 'gs25'; top.after(b); } if (b._h !== h) { b.innerHTML = h; b._h = h; } b.dataset.g = g;
}
(function () {
  const gp = gPanel; window.gPanel = function (g, lv) { const h = gp.apply(this, arguments); setTimeout(() => { if ($('#toolBody>[id$=Wrap]')) strip25(g, lv); }, 0); return h + (DONE22[g] && DONE22[g]() && GP24[g] ? '<div class="g-stats gs25f">' + GP24[g] + '</div>' : ''); };
  const ld = lv24Draw; window.lv24Draw = function () {
    ld.apply(this, arguments); const p = $('#lv24'); if (!p || !LV24) return; const { g, cur } = LV24, [t] = g8Split(g, cur); p.querySelectorAll('.lv24-z button').forEach(b => { const z = b.dataset.v.split('-')[1], s = b.querySelector('small'), x = gS(g, t + '-' + z); if (x.played) s.insertAdjacentText('beforeend', Lx(', ' + x.played + ' oyun oynadın', ', ' + x.played + ' played')); b.querySelector('span').insertAdjacentHTML('afterend', '<em>~' + gt25(g, t + '-' + z) + Lx(' dk', ' min') + '</em>'); });
  };
})();
ACTIONS['gs25'] = el => { const sh = $('#sheetRoot .sheet'), g = el.dataset.g, o = $('#lv24'); if (o) return o.remove(); if (!sh) return; sh.insertAdjacentHTML('beforeend', '<div id="lv24"><div class="lv24-x" data-act="lv24-close"></div><div class="lv24-c" role="dialog"><h3 class="gs25-h">' + esc(tr(GAMES.find(x => x[0] === g)[1])) + '</h3><div class="g-stats">' + (GP24[g] || '') + '</div><div class="lv24-f"><button class="btn" data-act="gs25-all">' + Lx('Bütün oyunlar', 'All games') + '</button><button class="btn primary" data-act="lv24-close">' + Lx('Oyuna dön', 'Back to game') + '</button></div></div></div>'); const p = $('#lv24'); if (LV24) p._c = LV24.cur; translateTree(p); };
ACTIONS['gs25-all'] = () => { closeSheet(); setTimeout(openGStats, 80); };
HOW20.mines = String(HOW20.mines).replace(/tahtalar?/gi, m => /lar$/i.test(m) ? 'oyunlar' : 'oyun');

/* saat artık arayüzün kendi içinde: Kadran'da kocaman, Fiş ve Tuş'ta rakamla; eski düğme bir şey yapmıyordu */
(function () { const vs = viewSettings; window.viewSettings = function () { const h = vs.apply(this, arguments); if (h.indexOf('Analog') < 0) return h; const t = document.createElement('template'); t.innerHTML = h; t.content.querySelectorAll('.set-row').forEach(r => { if (/^Analog (saat|clock)/i.test(((r.querySelector('.grow>div') || r).textContent || '').trim())) r.remove(); }); return t.innerHTML; }; })();

/* ===================== 5) Geçiş, sürüm notu ===================== */
NEW_FLAGS.g71 = 1;
(function () {
  const tick = async () => { if (!migReady()) return; const st = settings(); if (!st.g70) return; clearInterval(tm); if (st.g71) return; st.g71 = 1; st.ui21 = 'auto'; st.nav5 = NAV24.slice(); await save(st, { silent: true }); applyTheme(); render(); };
  const tm = setInterval(tick, 1200); setTimeout(tick, 1100);
})();
HIST.unshift(['7.1', 'Beş yeni arayüz (Gökyüzü, Hat, Kadran, Fiş, Tuş). Bütün sayfalar yine alt menüde. Her sayfada hızlı yönetim ve tek tek halletme. Oyun istatistikleri geri geldi; oyunlarda ve işlerde tahmini süre.']);
NEW54.splice(0, NEW54.length,
  ['🎨', 'Arayüz', 'Beş yenisi: Gökyüzü, Hat, Kadran, Fiş, Tuş. 1 Ocak’a kadar her gün biri gelir; beğendiğine dokununca o kalır.'],
  ['☑️', 'Tek tek hallet', 'Her sayfada bekleyenler kart kart önüne gelir: bitir, ertele, sil ya da geç. Yanlış olursa Geri al.'],
  ['📊', 'Oyunlar', 'İstatistikler salonda, her oyunun kartında ve oyunun üstünde. Seviyelerde tahmini süre yazıyor.'],
  ['⏱', 'Tahmini süre', 'Bugün’de kalan işlerin toplamı ve kaçta biteceği yazar. Süreyi kartta tek dokunuşla düzeltirsin.'],
  ['🧭', 'Alt menü', 'Ufuk ve Posta dahil bütün sayfalar altta.']);
