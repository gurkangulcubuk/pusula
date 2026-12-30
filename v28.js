/* PUSULA 7.4 — tek ana renk, yenilenen beş arayüz, sayfa turu, alt menüde basılı tut, üç günlük hafta */

/* ===================== 1) Renkler: nötr zemin, tek ana renk; kırmızı yalnız gecikmişte ===================== */
const AC28 = { // ad, açık mod, koyu mod, koyu modda üstündeki yazı
  mavi: [['Mavi', 'Blue'], '#1D5FC4', '#7FB0FF', '#06162E'], yesil: [['Yeşil', 'Green'], '#17733F', '#62D394', '#04200F'], turuncu: [['Turuncu', 'Orange'], '#B8440B', '#FF9557', '#2B0F00'],
  petrol: [['Petrol', 'Teal'], '#006C85', '#52C7E3', '#00202A'], mor: [['Mor', 'Purple'], '#6C2BB0', '#C59BFF', '#1F0540'], hardal: [['Hardal', 'Mustard'], '#7A5B00', '#E5C04B', '#241A00'], grafit: [['Grafit', 'Graphite'], '#2A313B', '#E6EBF2', '#12161C']
};
const AD28 = { klasor: 'mavi', cekmece: 'yesil', kumanda: 'turuncu', ekran: 'petrol', kenar: 'mor' };
const acOf28 = k => { const c = (settings().ac28 || {})[k]; return AC28[c] ? c : AD28[k] || 'mavi'; };
(function () {
  // yazı, soluk yazı ve çizgiler bütün arayüzlerde aynı; yalnız zemin düzeni değişir
  const L = (bg, s1, s2) => [bg, s1, s2, '#151A21', '#555F6C', '#606B79', '#DCE1E7'], D = (bg, s1, s2) => [bg, s1, s2, '#EEF1F5', '#A5AEBA', '#8E99A6', '#2B323B'];
  const Z = { klasor: [L('#E3E7EC', '#FFFFFF', '#F1F3F6'), D('#0B0E12', '#191E25', '#242B34')], cekmece: [L('#FFFFFF', '#FFFFFF', '#F1F3F5'), D('#0E1114', '#0E1114', '#1B2027')], kumanda: [L('#FFFFFF', '#F3F5F7', '#E9ECF0'), D('#0B0D10', '#171B20', '#242A31')], ekran: [L('#EBEEF1', '#FFFFFF', '#F0F2F5'), D('#08090B', '#191D23', '#262C34')], kenar: [L('#FFFFFF', '#F3F5F7', '#E9ECF0'), D('#0D0F12', '#181C22', '#252B33')] };
  const R = { klasor: [9, 14], cekmece: [10, 14], kumanda: [14, 18], ekran: [16, 22], kenar: [10, 12] };
  Object.keys(Z).forEach(k => { const u = UI21[k]; u.r = R[k]; [['L', 0], ['D', 1]].forEach(x => { const p = Z[k][x[1]]; Object.defineProperty(u, x[0], { configurable: true, enumerable: true, get: () => { const a = AC28[acOf28(k)]; return p.concat(x[1] ? [a[2], a[3]] : [a[1], '#FFFFFF']); } }); }); });
  UI21.ekran.d = ['Telefonun ana ekranı gibi: üstte özet, altında simgeler', 'Like your phone’s home screen: summary on top, icons below'];
  C26.fill('var(--accent)'); // bölümlerin ayrı ayrı renkleri kalktı
  const uv = ui21Vars; window.ui21Vars = function () { const r = uv.apply(this, arguments), a = AC28[acOf28(ui21Cur())], s = document.documentElement.style, dk = currentTheme() === 'dark'; s.setProperty('--ac28', dk ? a[2] : a[1]); s.setProperty('--ai28', dk ? a[3] : '#FFFFFF'); s.setProperty('--acD', a[2]); s.setProperty('--aiD', a[3]); return r; };
})();
window.ui21Mini = function (k) {
  if (!UI21[k]) return ''; const dk = currentTheme() === 'dark', p = dk ? UI21[k].D : UI21[k].L, a = p[7], ac = AC28[acOf28(k)][2], q3 = dk ? '#3A434E' : '#C9D0D8', r = (x, y, w, h, f, q) => '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (q == null ? 1.5 : q) + '" fill="' + f + '"/>', row = (x, y, w) => r(x, y, 4, 4, q3, 2) + r(x + 8, y + .8, w, 2.4, p[4]), dots = (y, f, q) => [10, 25, 40, 55, 70].map(x => r(x, y, 9, 9, f, q == null ? 3 : q)).join('');
  const B = {
    klasor: r(8, 8, 32, 5, p[3]) + dots(19, q3, 2) + r(8, 36, 24, 12, p[1], 3) + r(8, 36, 24, 2.6, a, 1) + r(34, 38, 19, 10, q3, 2) + r(55, 38, 19, 10, q3, 2) + r(4, 46, 82, 50, p[1], 1) + [54, 64, 74, 84].map((y, i) => row(11, y, [44, 32, 50, 38][i])).join(''),
    cekmece: r(8, 8, 32, 5, p[3]) + dots(19, q3, 3) + r(7.5, 34, 75, 58, p[6], 5) + r(8.5, 35, 73, 12, p[2], 4) + r(37, 37, 16, 2, a, 1) + r(8.5, 48, 73, 21, p[0], 0) + [52, 61].map((y, i) => row(14, y, [44, 32][i])).join('') + r(8.5, 70, 73, 10, p[2], 0) + r(37, 72, 16, 2, q3, 1) + r(8.5, 81, 73, 10, p[2], 4) + r(37, 83, 16, 2, q3, 1),
    kumanda: r(8, 8, 32, 5, p[3]) + [20, 30, 40, 50].map((y, i) => row(10, y, [40, 30, 46, 34][i])).join('') + r(0, 60, 90, 36, '#1A1F26', 7) + r(6, 65, 50, 9, '#38424D', 4.5) + r(60, 65, 24, 9, ac, 4.5) + [7, 23, 39, 55, 71].map(x => r(x, 79, 12, 12, '#38424D', 6)).join(''),
    ekran: r(8, 8, 74, 24, p[1], 6) + r(13, 13, 28, 4, p[3]) + r(13, 21, 44, 2.6, p[4]) + [38, 56].map(y => [9, 28, 47, 66].map(x => r(x, y, 14, 14, a, 4.5)).join('')).join('') + r(6, 77, 78, 15, p[1], 7) + [12, 28, 44, 60].map(x => r(x, 80.5, 8, 8, q3, 4)).join(''),
    kenar: r(24, 8, 32, 5, p[3]) + r(0, 0, 17, 96, p[1], 0) + r(0, 20, 2.5, 11, a, 0) + [21, 37, 53, 69].map((y, i) => r(5, y, 8, 8, i ? q3 : a, 2.5)).join('') + [22, 34, 46, 58, 70, 82].map((y, i) => row(24, y, [40, 30, 44, 34, 38, 26][i])).join('')
  };
  return '<svg class="mini24" viewBox="0 0 90 110" aria-hidden="true"><clipPath id="m26' + k + '"><rect width="90" height="110" rx="9"/></clipPath><g clip-path="url(#m26' + k + ')"><rect width="90" height="110" fill="' + p[0] + '"/>' + B[k] + r(0, 96, 90, 14, p[1], 0) + [13, 29, 45, 61, 77].map((x, i) => r(x - 2.5, 100.5, 5, 5, i ? q3 : a)).join('') + '</g><rect x=".5" y=".5" width="89" height="109" rx="8.500" fill="none" stroke="' + p[6] + '"/></svg>';
};
/* ana rengi değiştir: arayüz başına ayrı tutulur */
const col28 = () => { const k = ui21Cur(), c = acOf28(k), dk = currentTheme() === 'dark'; return '<div class="ac28">' + Object.keys(AC28).map(x => '<button class="' + (x === c ? 'on' : '') + '" data-act="ac28" data-v="' + x + '" aria-pressed="' + (x === c) + '"><i style="background:' + AC28[x][dk ? 2 : 1] + ';color:' + (dk ? AC28[x][3] : '#fff') + '">' + (x === c ? icon('check', 'sm') : '') + '</i><span>' + Lx(AC28[x][0][0], AC28[x][0][1]) + '</span></button>').join('') + '</div>'; };
const col28Open = () => sheet27(Lx('Ana renk', 'Main color'), '<p class="muted sm" style="margin-top:0">' + Lx(ui21Name(ui21Cur()) + ' arayüzünün tek rengi. Seçili yer ve ana düğme bu renkte olur, gerisi nötr kalır.', 'The single color of this look.') + '</p>' + col28());
ACTIONS['ac28'] = async el => { const st = settings(), m = Object.assign({}, st.ac28 || {}); m[ui21Cur()] = el.dataset.v; await set27({ ac28: m }); if ($('#sheetRoot').classList.contains('open')) col28Open(); };
ACTIONS['ac28-o'] = col28Open;
(function () { // haftadaki bloklar: soluk zemin, kenarda işin kendi rengi
  const w = wg26; window.wg26 = function (ws, o) { return w.apply(this, arguments).replace(/;background:([^;"]+);color:(?:#111|#fff)"/g, ';--ec:$1"'); };
})();

/* ===================== 2) Bugün: günün ilerlemesi ===================== */
(function () {
  const h = hero24; window.hero24 = function () { const D = day25(), n = D.tot, d = D.done, r = h.apply(this, arguments); if (n < 2) return r; return r.replace('</p>', '</p><div class="gp28" role="img" aria-label="' + Lx(n + ' işten ' + d + ' tanesi bitti', d + ' of ' + n + ' done') + '"><i><u style="width:' + Math.round(d / n * 100) + '%"></u></i><b>' + d + '/' + n + '</b></div>'); };
})();

/* ===================== 3) Ajanda: hafta ya da 3 gün ===================== */
const d328 = () => lsGet('pusula.wk28', '') === '3';
(function () {
  const vw = viewCalWeek; window.viewCalWeek = function () {
    const on = d328(), sel = S.calSel || today(), ws = weekStart(sel), i = Math.max(0, Math.min(4, daysBetween(ws, sel))), f = d => parseYmd(d).toLocaleDateString(TR, { day: 'numeric', month: 'short' });
    let h = vw.apply(this, arguments).replace('<div class="wk26">', '<div class="wk26' + (on ? ' g3 s' + i : '') + '">'); const sw = '<div class="or27 g328">' + [['', Lx('Hafta', 'Week')], ['3', Lx('3 gün', '3 days')]].map(x => '<button class="' + ((x[0] === '3') === on ? 'on' : '') + '" data-act="g328" data-v="' + x[0] + '">' + x[1] + '</button>').join('') + '</div>';
    if (on) h = h.replace(/(<div class="cal-month">)[^<]*/, '$1' + f(addDays(ws, i)) + ' – ' + f(addDays(ws, i + 2))).replace('data-act="cal-step" data-n="-7"', 'data-act="g328-s" data-n="-3"').replace('data-act="cal-step" data-n="7"', 'data-act="g328-s" data-n="3"').replace(Lx('Önceki hafta', 'Previous week'), Lx('Önceki 3 gün', 'Previous 3 days')).replace(Lx('Sonraki hafta', 'Next week'), Lx('Sonraki 3 gün', 'Next 3 days'));
    return h.replace('<div class="cal-head">', sw + '<div class="cal-head">');
  };
})();
Object.assign(ACTIONS, {
  'g328': el => { lsSet('pusula.wk28', el.dataset.v); render(); },
  'g328-s': el => { const ws = weekStart(S.calSel || today()), i = Math.max(0, Math.min(4, daysBetween(ws, S.calSel || today()))), n = +el.dataset.n, j = i + n; S.calSel = j > 4 && i < 4 ? addDays(ws, 4) : j < 0 && i > 0 ? ws : j > 4 ? addDays(ws, 7) : j < 0 ? addDays(ws, -3) : addDays(ws, j); S.calMonth = S.calSel.slice(0, 7); render(); }
});

/* ===================== 4) Alt menüde basılı tut: o sayfanın kısayolları, sayfaya gitmeden ===================== */
const go28 = (p, id) => { const cur = () => S.tab === 'tools' && S.toolsSub === 'games' ? 'games' : S.tab, x = (QA16[p] || []).find(y => y[0] === id); if (!x) return; if (cur() !== p) { if (p === 'tools') S.toolsSub = 'tools'; ACTIONS.tab({ dataset: { k: p } }); } setTimeout(() => x[3](), 60); };
let HP28 = null, hpT = 0;
const hpClose28 = () => { const e = $('#hp28'); if (e) e.remove(); HP28 = null; };
function hp28(k) {
  hpClose28(); const L = ks26On(k).slice(0, 8); if (!L.length) return; HP28 = k; const w = document.createElement('div'); w.id = 'hp28';
  w.innerHTML = '<div class="hp-x" data-act="hp28-x"></div><div class="hp-c" role="dialog" aria-label="' + esc(TL(k)) + '"><b>' + esc(TL(k)) + '</b><div>' + L.map(x => '<button data-act="hp28" data-k="' + k + '" data-id="' + x[0] + '"><i>' + icon(x[1]) + '</i><span>' + Lx(x[2], x[3]) + '</span></button>').join('') + '</div></div>'; document.body.append(w); if (navigator.vibrate) navigator.vibrate(18);
}
Object.assign(ACTIONS, { 'hp28-x': hpClose28, 'hp28': el => { const k = el.dataset.k, i = el.dataset.id; hpClose28(); go28(k, i); } });
(function () {
  let x0 = 0, y0 = 0, at = 0, op = false; const stop = () => { clearTimeout(hpT); hpT = 0; };
  document.addEventListener('pointerdown', e => { const b = e.target.closest && e.target.closest('#tabbar .tab[data-k]'); stop(); if (!b || TOUR28.on) return; x0 = e.clientX; y0 = e.clientY; const k = b.dataset.k; hpT = setTimeout(() => { hpT = 0; if (KS26[k]) { at = Date.now(); op = true; hp28(k); } }, 420); });
  document.addEventListener('pointermove', e => { if (hpT && Math.hypot(e.clientX - x0, e.clientY - y0) > 10) stop(); });
  document.addEventListener('pointerup', () => { stop(); if (op) { op = false; at = Date.now(); } }); document.addEventListener('pointercancel', stop);
  document.addEventListener('click', e => { if (Date.now() - at < 350 && e.target.closest && e.target.closest('#tabbar,#hp28 .hp-x')) { at = 0; e.stopImmediatePropagation(); e.preventDefault(); } }, true);
  document.addEventListener('contextmenu', e => { if (e.target.closest && e.target.closest('#tabbar')) e.preventDefault(); });
})();

/* ===================== 5) Sayfa turu ===================== */
/* Her sayfada ilk girişte bir kez: o sayfadaki gerçek yeri aydınlatıp tek cümleyle ne yaptığını söyler. "?" ile yeniden açılır. */
const TOUR28 = { on: false, k: '', i: 0, L: [] };
const NV28 = () => ({ sade: ['.sd-t', Lx('Bölümler', 'Sections'), Lx('Sayfanın bölümleri. Dokun, altında açılır. Kaydırınca üstte kalır.', 'Sections of this page. Tap one to open it below.')], klasor: ['.kl-t', Lx('Sekmeler', 'Tabs'), Lx('Sayfanın bölümleri. Dokununca o bölüm açılır, kaydırınca üstte kalır.', 'Sections of this page. Tap one to open it.')], cekmece: ['.dr26:not(.on)', Lx('Çekmeceler', 'Drawers'), Lx('Sayfanın bölümleri. Dokununca açılır, bir daha dokununca kapanır. Altındaki yazı içinde ne olduğunu söyler.', 'Sections. Tap to open or close.')], kumanda: ['.kp-t', Lx('Bölümler', 'Sections'), Lx('Sayfanın bölümleri burada. Aşağı kaydırınca panel kendiliğinden çekilir, yukarı kaydırınca gelir.', 'Sections. The panel slides away as you scroll down.')], ekran: ['.gi26', Lx('Simgeler', 'Icons'), Lx('Her simge sayfanın bir bölümü. Dokun, içine gir; geri ok ile çık.', 'Each icon is a section of this page.')], kenar: ['.kn-r', Lx('Yan şerit', 'Side rail'), Lx('Sayfanın bölümleri. Dokununca yanında açılır.', 'Sections. Tap one and it opens beside.')] })[ui21Cur()];
const nav28 = t => { const n = NV28(); return [n[0], n[1], n[2] + (t ? ' ' + t : '')]; };
const ks28 = t => ['.hz33', Lx('Hızlı düğmeler', 'Quick buttons'), t + ' ' + Lx('Tümü’nde bu sayfada yapabildiğin her şey var.', 'All shows everything you can do here.')], kz28 = t => ['.kz26', Lx('Hızlı alan', 'Quick area'), t + ' ' + Lx('Oklar sıradakine geçer.', 'Arrows move to the next one.')];
const TOURS28 = {
  today: () => [ks28(Lx('En sık yaptıkların tek dokunuşta: iş ekle, birçoğunu birden bitir, geciktiysen kalanları ileri al.', 'One tap for what you do most.')), kz28(Lx('Bekleyen işleri buradan sırayla bitir ya da ertele. Alanlar’a geçersen günün boş yerlerini buradan doldurursun.', 'Finish or snooze waiting items one by one.')), nav28(), ['.ag-row:has(.check)', Lx('İşlerin', 'Your tasks'), Lx('Yuvarlağa dokun, biter. Yazıya dokun, açılır. Satırı basılı tut, seçenekler çıkar.', 'Tap the circle to finish, the text to open, hold for options.')], ['#tabbar', Lx('Alt menü', 'Bottom bar'), Lx('Bir sayfanın simgesini basılı tut: oraya gitmeden kısayolları açılır.', 'Hold an icon to get that page’s shortcuts without leaving.')]],
  agenda: () => [ks28(Lx('Doldur, mesai gibi tekrar eden saatleri bir kerede yazar. Şablon, beğendiğin haftayı saklar.', 'Fill writes repeating hours at once.')), nav28(Lx('Projeler ve kimden ne beklediğin de burada. Hafta’da bir işi basılı tutup başka saate sürükleyebilirsin.', 'In Week, hold an item and drag it.')), ['.ag-strip', Lx('Gün şeridi', 'Day strip'), Lx('Güne dokun, o gün açılır. Noktalar o günün işlerini gösterir, oklar haftayı değiştirir.', 'Tap a day to open it. Dots are items.')], ['.g328', Lx('Hafta ya da 3 gün', 'Week or 3 days'), Lx('Yazılar sığmıyorsa 3 güne geç, sütunlar genişler.', 'Switch to 3 days for wider columns.')], kz28(Lx('Sıradaki işi tamamla ya da yarına al.', 'Finish the next item or move it.'))],
  info: () => [ks28(Lx('Yeni not buradan açılır: yazı, liste, kalem ya da sesle.', 'Start a note: text, list, pen or voice.')), nav28(), ['.note-card,.wd-n', Lx('Notların', 'Your notes'), Lx('Dokun, aç. İçindeki ⋯ ile seçtiğin gün hatırlatır ya da listede bulanıklaştırırsın.', 'Tap to open. Its ⋯ menu can remind or blur it.')], ['.search', Lx('Arama', 'Search'), Lx('Başlıkta, yazıda ve liste maddelerinde arar.', 'Searches titles, text and list items.')]],
  pencere: () => [['.md30', Lx('Ruh hâlin', 'Your mood'), Lx('Bugünü işaretle; son 7 günün üstte durur. Takvimi deyince bütün ay açılır.', 'Tap how today feels. The last 7 days sit above.')], ['.lg30t', Lx('Hayatının özeti', 'Your life at a glance'), Lx('Spor, cüzdan, uyku, projeler… Kutuya dokun, oraya git. Rengi değişen kutu ilgi istiyor.', 'Tap a tile to go there. A coloured one needs attention.')], ['.uf30', Lx('Ufuk', 'Horizon'), Lx('Ufuk artık burada: günlük, Aposto, fotoğraf, tarihte bugün, gökyüzü.', 'Horizon now lives here: journal, news, photo, sky.')], nav28(Lx('Alışkanlık, Spor, Cüzdan, Tarihler ve Ufuk buradan açılır.', 'Habits, Fitness, Wallet, Dates and Horizon open here.')), kz28(Lx('Bekleyen ödemeyi, uykunu ve günün satırını buradan hızlıca hallet.', 'Handle payments, sleep and today’s line here.'))],
  mail: () => Mail.on() ? [ks28(Lx('Cevapsız, senin yazıp karşılık alamadığın postaları bulur. Kargo ve Bilet ilgili postaları süzer.', 'Waiting finds mails nobody answered.')), ['.gm16f', Lx('Süzgeçler', 'Filters'), Lx('Dokununca yalnız o tür postalar kalır, bir daha dokununca hepsi döner.', 'Tap to filter, tap again to clear.')], ['.mrow', Lx('Postaların', 'Your mail'), Lx('Dokun, oku. Basılı tut, birden çok seç.', 'Tap to read, hold to select several.')], nav28()] : [['#view .btn, #view .card', Lx('Gmail’i bağla', 'Connect Gmail'), Lx('Bağlayınca postaların, aboneliklerin ve doğrulama kodların burada görünür.', 'Your mail shows here once connected.')]],
  tools: () => [ks28(Lx('5 ve 25 dakikalık sayaç, turlu sayaç ve birim çevirme hemen burada.', 'Timers, rounds and units.')), kz28(Lx('Hızlı hesap’a yaz: 100 usd, 12*8 ya da 45 gün sonra.', 'Type 100 usd, 12*8 or 45 days later.')), ['.tool-tile,.gi26', Lx('Araçlar', 'Tools'), Lx('Dokun, tam ekran açılır. En çok kullandığın öne geçer.', 'Tap to open. Most used come first.')], nav28(Lx('Oyunlar da burada.', 'Games are here too.'))],
  games: () => [ks28(Lx('Son oyununa dön, yarım kalanı sürdür ya da kendi rekorunla yarış.', 'Resume, or race your own best.')), ['.tr24', Lx('Günün üçlüsü', 'Daily three'), Lx('Her gün üç oyun. Üçünü de kazanırsan fazladan 150 puan.', 'Win all three for 150 extra points.')], ['.hs25', Lx('İstatistiğin', 'Your stats'), Lx('Puanın, kazanma oranın ve son 7 günün. Dokununca ayrıntısı açılır.', 'Points, win rate and last 7 days.')], ['.gg24,.gi26', Lx('Bütün oyunlar', 'All games'), Lx('Dokun, oyna. Zorluğu oyunun üst köşesindeki düğmeden seçersin; Duraklat da orada.', 'Tap to play. Pick the level at the top of the game.')]],
  menu: () => [['.f24', Lx('Özellik ara', 'Find a feature'), Lx('Aradığın özelliğin adını yaz, doğrudan oraya götürür.', 'Type a feature’s name to jump to it.')], ['.r24,.gi26', Lx('Posta, Araçlar, Oyunlar', 'Mail, Tools, Games'), Lx('Artık buradan açılıyor. Geri dönmek için Menü’ye dokun.', 'They now open from here. Tap Menu to come back.')], ['.nx27', Lx('Önündeki 7 gün', 'Next 7 days'), Lx('Hangi gün ne kadar dolu. Güne dokun, ajandada açılır.', 'How full each day is. Tap to open.')], ks28(Lx('Haftanın özeti, rozetlerin ve sayılarla PUSULA.', 'Weekly summary, badges, numbers.'))],
  settings: () => [nav28(), ['.ui24', Lx('Arayüz', 'Look'), Lx('Beş düzenden birine dokun, o kalır. Altında ana rengini ve hangi güne hangisinin geleceğini seçersin.', 'Tap a look to keep it.')], ks28(Lx('Eşitle, yedekle ve arayüz değiştir.', 'Sync, back up, change look.')), ['.search,.set13-q', Lx('Ayarlarda ara', 'Search settings'), Lx('Ayarın adını yaz, bulduğunu gösterir.', 'Type a setting’s name.')]]
};
const tSeen28 = () => Object.assign({}, lsj('pusula.tour28', {}) || {}, S.loaded ? settings().tour28 || {} : {});
const tMark28 = async o => { const s = Object.assign(tSeen28(), o); lsSet('pusula.tour28', JSON.stringify(s)); if (dataReady()) { const st = settings(); st.tour28 = s; await save(st, { silent: true }); } };
const vis28 = e => { if (!e || e.closest('#tour28')) return false; const r = e.getBoundingClientRect(); return r.width > 8 && r.height > 8 && getComputedStyle(e).visibility !== 'hidden'; }, find28 = s => [...document.querySelectorAll(s)].find(vis28);
const TNX28 = () => { const L = navKeys().filter(k => TOURS28[k]), i = L.indexOf(TOUR28.k === 'games' ? 'tools' : TOUR28.k); return i >= 0 && i < L.length - 1 ? L[i + 1] : null; };
function tour28(k) {
  if (TOUR28.on) return; k = k || q16Key(); if (!TOURS28[k]) return; const fx = e => e.closest('#tabbar') ? 2e6 : e.closest('.kp26') ? 1e6 : 0, L = TOURS28[k]().map(s => [s, find28(s[0])]).filter(x => x[1]).map(x => [x[0], fx(x[1]) + x[1].getBoundingClientRect().top]).sort((a, b) => a[1] - b[1]).map(x => x[0]); // yukarıdan aşağıya, sayfa zıplamasın
  if (!L.length) return toast(Lx('Bu sayfa için tur yok', 'No tour here'));
  hpClose28(); document.documentElement.classList.remove('kpf27'); Object.assign(TOUR28, { on: true, k, i: 0, L, y: window.scrollY }); const w = document.createElement('div'); w.id = 'tour28'; w.innerHTML = '<div class="tr-h"></div><div class="tr-c" role="dialog" aria-modal="true" aria-live="polite"></div>'; document.body.append(w); document.documentElement.classList.add('tour28'); tMark28({ [k]: 1 }); tDraw28();
}
function tEnd28(quiet) { if (!TOUR28.on) return; TOUR28.on = false; const w = $('#tour28'); if (w) w.remove(); document.documentElement.classList.remove('tour28'); if (!quiet) window.scrollTo(0, TOUR28.y || 0); }
function tPlace28() {
  const s = TOUR28.L[TOUR28.i], e = s && find28(s[0]), h = $('#tour28 .tr-h'), c = $('#tour28 .tr-c'); if (!h || !c) return; if (!e) { h.style.cssText = 'left:50%;top:40%;width:0;height:0'; c.style.top = '40%'; return; }
  const r = e.getBoundingClientRect(), H = innerHeight, p = 6, top = Math.max(6, r.top - p), bot = Math.min(H - 6, r.bottom + p, top + H * 0.42), x = Math.max(6, r.left - p), x2 = Math.min(document.documentElement.clientWidth - 6, r.right + p);
  h.style.cssText = 'left:' + x + 'px;top:' + top + 'px;width:' + (x2 - x) + 'px;height:' + Math.max(20, bot - top) + 'px'; const ch = c.offsetHeight; c.style.top = (bot + 14 + ch < H - 8 ? bot + 14 : top - 14 - ch > 8 ? top - 14 - ch : Math.max(8, H - ch - 12)) + 'px';
}
function tDraw28() {
  const s = TOUR28.L[TOUR28.i], n = TOUR28.L.length, last = TOUR28.i === n - 1, nx = last && TNX28(), e = find28(s[0]), c = $('#tour28 .tr-c');
  if (e && getComputedStyle(e).position !== 'fixed' && !e.closest('.kp26,#tabbar')) { const r = e.getBoundingClientRect(), H = innerHeight, y = Math.max(0, window.scrollY + r.top - Math.max(80, (H - Math.min(r.height, H * 0.42)) * 0.3)); if (r.top < 70 || r.top + Math.min(r.height, H * 0.42) > H * 0.62) window.scrollTo(0, y); document.documentElement.classList.remove('kpf27'); }
  c.innerHTML = '<b>' + esc(s[1]) + '</b><p>' + esc(s[2]) + '</p><div class="tr-f"><span>' + (TOUR28.i + 1) + '/' + n + '</span><button data-act="tr28-x">' + (last ? (nx ? Lx('Bitir', 'Done') : '') : Lx('Geç', 'Skip')) + '</button>' + (TOUR28.i ? '<button data-act="tr28" data-n="-1">' + Lx('Geri', 'Back') + '</button>' : '') + (nx ? '<button class="p" data-act="tr28-p" data-k="' + nx + '">' + esc(Lx('Sıradaki: ', 'Next: ') + TL(nx)) + '</button>' : '<button class="p" data-act="tr28" data-n="1">' + (last ? Lx('Tamam', 'OK') : Lx('İleri', 'Next')) + '</button>') + '</div>'; tPlace28(); requestAnimationFrame(tPlace28); const b = c.querySelector('.p'); if (b) b.focus({ preventScroll: true });
}
Object.assign(ACTIONS, {
  'tour28': () => { if ($('#sheetRoot').classList.contains('open')) { closeSheet(); setTimeout(() => tour28(), 120); } else tour28(); }, 'tour-open': () => ACTIONS['tour28'](),
  'tr28': el => { TOUR28.i += +el.dataset.n; TOUR28.i >= TOUR28.L.length ? tEnd28() : tDraw28(); }, 'tr28-x': () => tEnd28(), 'tr28-p': el => { const k = el.dataset.k; tEnd28(true); ACTIONS.tab({ dataset: { k } }); setTimeout(() => tour28(k === 'tools' ? q16Key() : k), 160); },
  'tr28-r': async () => { lsSet('pusula.tour28', ''); const st = settings(); st.tour28 = {}; st.tourOff = false; await save(st, { silent: true }); toast(Lx('Her sayfada tur yeniden çıkacak', 'Tours will show again')); render(); }, 'tr28-o': async () => { const st = settings(); st.tourOff = !st.tourOff; await save(st, { silent: true }); render(); }
});
window.openTour = () => ACTIONS['tour28']();
window.addEventListener('resize', () => { if (TOUR28.on) tPlace28(); }); window.addEventListener('scroll', () => { if (TOUR28.on) tPlace28(); }, { passive: true });
window.addEventListener('popstate', () => { if (TOUR28.on) tEnd28(true); hpClose28(); });
document.addEventListener('keydown', e => { if (e.key !== 'Escape') return; if (TOUR28.on) tEnd28(); hpClose28(); });
let tA28 = 0; const tAuto28 = () => { // ilk girişte; bir şey yazılırken, pencere açıkken ya da yer geri yüklenirken çıkmaz
  clearTimeout(tA28); if (TOUR28.on || !S.loaded || !W27.ready || settings().tourOff || tSeen28()[q16Key()]) return; const k = q16Key();
  tA28 = setTimeout(() => { const a = document.activeElement; if (TOUR28.on || settings().tourOff || k !== q16Key() || document.hidden || !dataReady() || IN26 || $('#sheetRoot').classList.contains('open') || S.ink || S.noteEd || HP28 || document.documentElement.classList.contains('cmd24') || (a && /INPUT|TEXTAREA|SELECT/.test(a.tagName)) || tSeen28()[k]) return; if ($('#toast').classList.contains('show')) return tAuto28(); tour28(k); }, 900);
};
(function () {
  let last = ''; const rn = render; window.render = function () { const k = q16Key(), r0 = TOUR28.on; if (r0 && k !== TOUR28.k) tEnd28(true); const r = rn.apply(this, arguments); if (TOUR28.on) tPlace28(); if (k !== last) { last = k; hpClose28(); } tAuto28(); return r; };
  const os = openSheet; window.openSheet = function () { tEnd28(true); hpClose28(); return os.apply(this, arguments); };
})();

/* ===================== 6) Ayarlar satırları, kısayollar, sürüm notu ===================== */
Object.assign(ICONS, { help28: '<circle cx="12" cy="12" r="8.500"/><path d="M9.600 9.700a2.500 2.500 0 1 1 3.600 2.300c-.8.4-1.200.9-1.200 1.800M12 16.700h.01"/>', drop28: '<path d="M12 3.500s6 6.300 6 10.500a6 6 0 0 1-12 0c0-4.200 6-10.500 6-10.500z"/>' });
(function () {
  const vs = viewSettings; window.viewSettings = function () {
    const h = vs.apply(this, arguments); if (S.tab !== 'settings' || (S.setQ || '').trim().length >= 2) return h; const sub = lsGet('pusula.setSub', 'look'); if (sub !== 'look' && sub !== 'use') return h;
    const t = document.createElement('template'); t.innerHTML = h; const row = (act, n, s) => '<div class="set-row click" role="button" tabindex="0" data-act="' + act + '"><div class="grow"><div>' + n + '</div><div class="sub">' + s + '</div></div>' + icon('right', 'sm') + '</div>';
    if (sub === 'look') { const g = t.content.querySelector('.ui24w [data-act="wk27"]'); if (g) g.insertAdjacentHTML('beforebegin', '<div class="c28"><div>' + Lx('Ana renk', 'Main color') + '</div>' + col28() + '</div>'); }
    else { const g = t.content.querySelector('[data-act="kp27"]'); if (g) g.insertAdjacentHTML('afterend', '<div class="set-row"><div class="grow"><div>' + Lx('Sayfa turu', 'Page tour') + '</div><div class="sub">' + Lx('Bir sayfaya ilk girişinde kısaca anlatır', 'Explains a page on your first visit') + '</div></div><button class="switch ' + (settings().tourOff ? '' : 'on') + '" data-act="tr28-o" aria-label="' + Lx('Sayfa turu', 'Page tour') + '"></button></div>' + row('tr28-r', Lx('Turları baştan göster', 'Show the tours again'), Lx('Her sayfada bir kez yeniden çıkar', 'Once more on every page'))); }
    return t.innerHTML;
  };
})();
add27('settings', 1, [['color', 'drop28', 'Ana renk', 'Color', 'Arayüzün ana rengini seç', col28Open]]);
add27('menu', 2, [['tour', 'help28', 'Tur', 'Tour', 'Sayfa turu: baştan sona gez', () => { closeSheet(); if (S.tab !== 'today') ACTIONS.tab({ dataset: { k: 'today' } }); setTimeout(() => tour28('today'), 160); }]]);
QA16.agenda.push(['d3', '•', 'Haftayı 3 gün göster', () => { lsSet('pusula.wk28', d328() ? '' : '3'); flow26('week'); open26('week'); render(); toast(d328() ? Lx('3 gün görünümü', '3-day view') : Lx('Hafta görünümü', 'Week view')); }]); KS26.agenda.splice(5, 0, ['d3', 'week27', '3 gün', '3 days']);
HIST.unshift(['7.4', 'Beş arayüzün görünümü yenilendi, her birinde tek ana renk var ve istersen değiştirirsin; kırmızı yalnız gecikmişte. Her sayfaya kısa tur geldi. Alt menüde basılı tutunca kısayollar, ajandada 3 günlük hafta, Bugün’de ilerleme çizgisi.']);
NEW54.splice(0, NEW54.length,
  ['❔', 'Sayfa turu', 'Her sayfaya ilk girişinde kısaca anlatır. Üstteki soru işaretiyle yeniden açarsın.'],
  ['🎨', 'Tek ana renk', 'Her arayüzde tek renk, gerisi nötr. Ayarlar, Görünüm altından rengini değiştir.'],
  ['👆', 'Basılı tut', 'Alt menüde bir simgeyi basılı tut: o sayfanın kısayolları gitmeden açılır.'],
  ['📅', '3 günlük hafta', 'Ajanda, Hafta’da 3 güne geç; sütunlar genişler, yazılar sığar.'],
  ['📈', 'Günün ilerlemesi', 'Bugün’ün üstünde kaç işin bittiği tek çizgide.']);
