'use strict';
/* PUSULA 2.0 — Yeni arayüz (8 Aralık 2026, "şaşırt beni").
   Görünüm değişikliklerinin hepsi html[data-ui=v2] altında (v2.css). Ayarlar › Görünüm › Arayüz: Yeni / Klasik.
   1 Pusula teması (lacivert + pirinç) · 2 her bölümün kendi rengi (--sec) · 3 yüzen alt menü · 4 üst başlıkta konum satırı
   5 Bugün: pusula halkası, "Sıradaki", özet kutuları · 6 sayfa geçişi · 7 tanıtım (ipucu kutularının yerine) · 8 tek seferlik sıfırlama */

/* ----- 1: Pusula teması ----- */
THEMES.pusula = { tr: 'Pusula', en: 'Compass', light: { a: ['#B45309', '#FFFFFF'] }, dark: { a: ['#F5B84B', '#1F1300'] } };
const PUSULA_PAL = {
  dark: ['#0B1020', '#131B30', '#1B2541', '#EEF1F8', '#9CA8C2', '#69758F', '#24304D'],
  light: ['#F5F1E8', '#FFFFFF', '#EDE7DA', '#171A2B', '#565C70', '#8A8E9E', '#E2DBCB']
};
(function () {
  const orig = themePalette;
  window.themePalette = function (id, mode, tone) { if (id === 'pusula') return { c: PUSULA_PAL[mode].slice(), a: THEMES.pusula[mode].a }; return orig(id, mode, tone); };
})();

/* ----- 2: bölüm renkleri ----- */
const SEC_COL = {
  today: ['#F5B84B', '#B45309'], plan: ['#7AB4FF', '#1D5FD6'], money: ['#5EE39A', '#15803D'], info: ['#C9A7FF', '#7C3AED'],
  mail: ['#FF8FA6', '#D61F4A'], tools: ['#5ED6C8', '#0F766E'], settings: ['#A6B0C8', '#5A6278']
};
const v2On = () => settings().ui !== 'classic';
function v2Sec() {
  const r = document.documentElement, dark = currentTheme() === 'dark', c = (SEC_COL[S.tab] || SEC_COL.today)[dark ? 0 : 1];
  r.style.setProperty('--sec', c); r.style.setProperty('--sec-ink', dark ? '#10131C' : '#FFFFFF'); r.style.setProperty('--sec-soft', hexA(c, dark ? 0.16 : 0.11));
  if (v2On() && settings().accent === 'theme') { r.style.setProperty('--accent', c); r.style.setProperty('--accent-ink', dark ? '#10131C' : '#FFFFFF'); r.style.setProperty('--accent-soft', hexA(c, dark ? 0.16 : 0.12)); }
}
(function () {
  const orig = applyTheme;
  window.applyTheme = function () { orig.apply(this, arguments); document.documentElement.dataset.ui = v2On() ? 'v2' : 'classic'; v2Sec(); };
})();

/* ----- 4: üst başlıkta konum satırı ----- */
(function () { const h = $('#pageTitle'); if (h && !$('#pageEye')) { const w = document.createElement('div'); w.className = 'tb-title'; h.parentNode.insertBefore(w, h); w.innerHTML = '<div id="pageEye" class="u"></div>'; w.appendChild(h); } })();
function v2Eye() {
  const t = S.tab;
  if (t === 'today') return fmtLong(today());
  if (t === 'plan' || t === 'info') return TL(t);
  if (t === 'money') return parseYmd(today()).toLocaleDateString(TR, { month: 'long', year: 'numeric' });
  if (t === 'mail') return lsGet('pusula.gemail', '') || 'Gmail';
  if (t === 'tools') return tr('Araçlar ve oyunlar');
  if (t === 'settings') return 'PUSULA ' + VERSION;
  return '';
}

/* ----- 5: Bugün ----- */
function v2Ring(pct, size) {
  const r = 34, c = 2 * Math.PI * r, off = c * (1 - Math.max(0, Math.min(1, pct)));
  const ticks = [0, 90, 180, 270].map(a => '<line x1="50" y1="5" x2="50" y2="' + (a === 0 ? 11 : 9) + '" transform="rotate(' + a + ' 50 50)"/>').join('');
  return '<svg class="v2-ring" viewBox="0 0 100 100" width="' + (size || 96) + '" height="' + (size || 96) + '" aria-hidden="true"><g class="rt-ticks">' + ticks + '</g><circle class="rt-bg" cx="50" cy="50" r="' + r + '"/><circle class="rt-fg" cx="50" cy="50" r="' + r + '" stroke-dasharray="' + c.toFixed(1) + '" stroke-dashoffset="' + off.toFixed(1) + '" transform="rotate(-90 50 50)"/></svg>';
}
function v2Until(d, hm) {
  const [h, m] = hm.split(':').map(Number), at = parseYmd(d); at.setHours(h, m, 0, 0);
  const min = Math.round((at - Date.now()) / 60000); if (min < 1) return tr('şimdi');
  if (min < 60) return Lx(min + ' dk sonra', 'in ' + min + ' min');
  const hh = Math.floor(min / 60), mm = min % 60;
  if (hh >= 20) return '';
  return Lx(hh + ' sa' + (mm ? ' ' + mm + ' dk' : '') + ' sonra', 'in ' + hh + 'h' + (mm ? ' ' + mm + 'm' : ''));
}
function v2Next() {
  if (typeof dayItems !== 'function') return null;
  const t0 = today(), now = pad(new Date().getHours()) + ':' + pad(new Date().getMinutes());
  let x = dayItems(t0).find(i => i.time && i.time >= now && !i.done);
  if (x) return { d: t0, x };
  const t1 = addDays(t0, 1); x = dayItems(t1).find(i => i.time && !i.done);
  return x ? { d: t1, x } : null;
}
function v2Hero() {
  const st = settings(), t0 = today(), h = new Date().getHours();
  const greet = h < 6 ? 'İyi geceler' : h < 12 ? 'Günaydın' : h < 18 ? 'İyi günler' : 'İyi akşamlar';
  const tk = planOn('tasks') ? list('task').filter(t => t.due === t0 || (t.due && t.due < t0 && !t.done)) : [];
  const tkDone = tk.filter(t => t.done).length;
  const hb = planOn('habits') ? list('habit').filter(x => habitScheduled(x, t0)) : [];
  const hbDone = hb.filter(x => (x.log || {})[t0]).length;
  const ev = planOn('calendar') ? eventsOn(t0).length + (Cal.on() ? Cal.forDate(t0).length : 0) : 0;
  const total = tk.length + hb.length, done = tkDone + hbDone, pct = total ? done / total : 1;
  const left = total - done;
  const line = !total ? Lx('Bugün için bekleyen bir şey yok. Rahat bir gün.', 'Nothing waiting today. An easy day.')
    : !left ? Lx('Bugünün hepsi bitti. Helal olsun.', 'All done for today. Well played.')
    : Lx(left + ' iş kaldı' + (ev ? ', takviminde ' + ev + ' etkinlik var.' : '.'), left + ' left to do' + (ev ? ', ' + ev + (ev > 1 ? ' events' : ' event') + ' on your calendar.' : '.'));
  const al = computeAlerts().filter(a => a.lvl !== 'info');
  const alertChip = al.length ? '<button class="v2-alert ' + (al.some(a => a.lvl === 'danger') ? 'danger' : 'warn') + '" data-act="alerts">' + icon('bell', 'xs') + '<span class="u">' + esc(al[0].text) + '</span>' + (al.length > 1 ? '<b>+' + (al.length - 1) + '</b>' : '') + '</button>' : '';
  const nx = v2Next();
  const next = nx ? '<button class="v2-next" data-act="' + nx.x.act + '" ' + nx.x.attr + '><span class="vn-lbl">' + (nx.d === t0 ? tr('Sıradaki') : tr('Yarın')) + '</span><span class="vn-time">' + nx.x.time + '</span><span class="vn-title u">' + esc(nx.x.title) + '</span><span class="vn-in">' + (nx.d === t0 ? v2Until(nx.d, nx.x.time) : '') + '</span></button>' : '';
  const tiles = [];
  if (planOn('tasks')) tiles.push(['tasks', 'task', tkDone + '<small>/' + tk.length + '</small>', tr('görev')]);
  if (hb.length) tiles.push(['habits', 'habit', hbDone + '<small>/' + hb.length + '</small>', tr('alışkanlık')]);
  if (planOn('calendar')) tiles.push(['calendar', 'event', String(ev), tr('etkinlik')]);
  if (typeof moneyOn === 'function' && moneyOn() && typeof txIn === 'function') { const exp = sumDir(txIn(t0.slice(0, 7)), 'out'); tiles.push(['money', 'wallet', fmtNum(Math.round(exp)) + '<small> ₺</small>', tr('bu ay gider')]); }
  return '<div class="v2-hero"><div class="vh-top"><div class="vh-text"><div class="vh-greet">' + tr(greet) + (st.name ? ', <span class="u">' + esc(st.name) + '</span>' : '') + '</div><div class="vh-line">' + esc(line) + '</div>' + alertChip + '</div>' +
    '<div class="vh-ring">' + v2Ring(pct) + '<div class="vh-pct"><span>' + (total ? Math.round(pct * 100) + '<small>%</small>' : icon('check')) + '</span></div></div></div>' +
    next + (tiles.length ? '<div class="v2-tiles n' + tiles.length + '">' + tiles.map(x => '<button class="v2-tile" data-act="go" data-k="' + x[0] + '">' + icon(x[1], 'sm') + '<b>' + x[2] + '</b><span>' + x[3] + '</span></button>').join('') + '</div>' : '') + '</div>';
}
(function () {
  const orig = viewToday;
  window.viewToday = function () {
    const h = orig(); if (!v2On()) return h;
    return h.replace(/<div class="hero">[\s\S]*?<div class="hero-sum">[\s\S]*?<\/div><\/div>/, v2Hero());
  };
})();

/* ----- 6: sayfa geçişi + render sonrası ----- */
let v2Last = '';
(function () {
  const orig = render;
  window.render = function () {
    orig.apply(this, arguments);
    v2Sec();
    const eye = $('#pageEye'); if (eye) eye.textContent = v2On() ? v2Eye() : '';
    const key = S.tab + '|' + (S.tab === 'plan' ? S.planSub : S.tab === 'info' ? S.infoSub : S.tab === 'money' ? S.moneySub : S.tab === 'tools' ? S.toolsSub : '');
    if (key !== v2Last && v2On() && !settings().calm) { const v = $('#view'); if (v) { v.classList.remove('v2-enter'); void v.offsetWidth; v.classList.add('v2-enter'); } }
    v2Last = key;
    if (v2On()) $$('#view .seg.plan-seg, #view .seg.w-tabs').forEach(sg => { const b = sg.querySelector('button.on'); if (b && sg.scrollWidth > sg.clientWidth) sg.scrollLeft = Math.max(0, b.offsetLeft - sg.offsetLeft - 16); });
    const fab = $('#fab'); if (fab) fab.setAttribute('aria-label', tr('Ekle'));
  };
})();

/* ----- 7: tanıtım ----- */
const TOUR = [
  { v: 'ring', t: 'PUSULA 2.0', d: 'Uygulama baştan giyindi: lacivert ve pirinç, başlıklarda yeni yazı tipi. Bugün ekranındaki halka günün ne kadarının bittiğini gösterir; “Sıradaki” bir sonraki işini ve kaç dakika kaldığını söyler.' },
  { v: 'colors', t: 'Her bölümün bir rengi var', d: 'Bugün kehribar, Planla mavi, Cüzdan yeşil, Bilgi mor, Posta pembe, Araçlar turkuaz. Başlığın üstündeki küçük satır nerede olduğunu söyler; renge bakınca hangi sayfada olduğunu anlarsın.' },
  { v: 'nav', t: 'Yüzen menü', d: 'Alt menü yüzen bir şerit oldu. Açık olan sekme adıyla görünür, diğerleri yalnız simge. Aynı sekmeye tekrar dokunursan sayfanın başına dönersin; + düğmesi hep bulunduğun bölümün renginde.' },
  { v: 'hands', t: 'Elinin altında', d: 'Görevi sağa kaydır: biter · sola kaydır: yarına kalır. Ödemeyi sağa kaydır: ödendi. Sayfanın en üstünde aşağı çek: yenilenir. Kart başlığına dokun: kart kapanır.' },
  { v: 'back', t: 'Alışamazsan', d: 'Ayarlar › Görünüm › Arayüz’den tek dokunuşla Klasik görünüme dönersin. Verilerin hiçbir şekilde değişmedi; sadece kılık değişti.' }
];
let tourI = 0;
function tourVis(k) {
  if (k === 'ring') return '<div class="tv-ring">' + v2Ring(0.68, 120) + '<div class="tv-n">N</div></div>';
  if (k === 'colors') return '<div class="tv-cols">' + ['today', 'plan', 'money', 'info', 'mail', 'tools'].map(s => '<span style="--c:' + SEC_COL[s][currentTheme() === 'dark' ? 0 : 1] + '"><i></i>' + esc(TL(s)) + '</span>').join('') + '</div>';
  if (k === 'nav') return '<div class="tv-nav"><span>' + icon('today') + '</span><span class="on">' + icon('plan') + '<b>' + esc(TL('plan')) + '</b></span><span>' + icon('wallet') + '</span><span>' + icon('info') + '</span><span>' + icon('tools') + '</span></div>';
  if (k === 'hands') return '<div class="tv-swipe"><div class="tvs-row"><span class="tvs-ok">' + icon('check', 'sm') + '</span><span class="tvs-card">' + tr('Faturaları öde') + '</span></div></div>';
  return '<div class="tv-back"><span class="on">' + tr('Yeni') + '</span><span>' + tr('Klasik') + '</span></div>';
}
function openTour(i) {
  tourI = Math.max(0, Math.min(TOUR.length - 1, i || 0)); const s = TOUR[tourI], last = tourI === TOUR.length - 1;
  openSheet('<div class="tour"><button class="icon-btn tour-x" data-act="tour-end" aria-label="Kapat">' + icon('x') + '</button><div class="tour-vis">' + tourVis(s.v) + '</div><h2>' + tr(s.t) + '</h2><p>' + tr(s.d) + '</p>' +
    '<div class="tour-dots">' + TOUR.map((x, j) => '<i class="' + (j === tourI ? 'on' : '') + '"></i>').join('') + '</div>' +
    '<div class="tour-foot">' + (tourI ? '<button class="btn" data-act="tour-go" data-i="' + (tourI - 1) + '">' + tr('Geri') + '</button>' : '<button class="btn" data-act="tour-end">' + tr('Atla') + '</button>') +
    '<button class="btn primary" data-act="' + (last ? 'tour-end' : 'tour-go') + '" data-i="' + (tourI + 1) + '">' + tr(last ? 'Başlayalım' : 'İleri') + '</button></div></div>', { onClose: () => lsSet('pusula.v2tour', '1') });
}
Object.assign(ACTIONS, {
  'tour-go': el => openTour(+el.dataset.i),
  'tour-end': () => { lsSet('pusula.v2tour', '1'); closeSheet(); },
  'tour-open': () => openTour(0)
});

/* ----- Ayarlar: Arayüz seçimi ----- */
(function () {
  const orig = lookBody;
  window.lookBody = function (st) {
    return '<div class="set-sub">' + tr('Arayüz') + '</div><div class="pad-x"><div class="seg"><button class="' + (st.ui !== 'classic' ? 'on' : '') + '" data-act="look" data-k="ui" data-v="v2">' + tr('Yeni (2.0)') + '</button><button class="' + (st.ui === 'classic' ? 'on' : '') + '" data-act="look" data-k="ui" data-v="classic">' + tr('Klasik') + '</button></div></div>' +
      '<button class="link" data-act="tour-open" style="margin:4px 0 2px">' + tr('Tanıtımı yeniden göster') + '</button>' + orig(st);
  };
})();

/* ----- 8: tek seferlik sıfırlama (ilk Drive eşitlemesinden sonra; ayarlarda işaretlenir, iki cihazda tekrar etmez) ----- */
const V2_TODAY = ['flow', 'tasks', 'habits', 'money', 'counters', 'weekly', 'routines', 'goals', 'pinned', 'events', 'mail'];
async function v2Init() {
  if (Drive.on() && !Drive.sessOk) return false;
  const st = settings(); if (st.v2init) return true;
  st.v2init = 1; st.ui = 'v2'; st.themeId = 'pusula'; st.accent = 'theme'; st.cards = 'filled';
  const known = st.today.filter(x => V2_TODAY.includes(x.k)).sort((a, b) => V2_TODAY.indexOf(a.k) - V2_TODAY.indexOf(b.k));
  st.today = known.concat(st.today.filter(x => !V2_TODAY.includes(x.k)));
  lsSet('pusula.fold', '[]'); lsSet('pusula.acc', '["look"]'); lsSet('pusula.bannerDay', '');
  await saveSettings();
  return true;
}
(function () {
  let n = 0; const tick = async () => {
    if (await v2Init()) { clearInterval(tm); if (!lsGet('pusula.v2tour', '') && !$('#sheetRoot').classList.contains('open') && !S.ink) setTimeout(() => { if (!lsGet('pusula.v2tour', '') && !$('#sheetRoot').classList.contains('open') && !S.ink) openTour(0); }, 900); }
    else if (++n > 40) clearInterval(tm);
  };
  const tm = setInterval(tick, 3000); setTimeout(tick, 1200);
})();

/* ----- EN ----- */
(function () {
  const add = { 'Araçlar ve oyunlar': 'Tools & games', 'şimdi': 'now', 'Sıradaki': 'Up next', 'görev': 'tasks', 'alışkanlık': 'habits', 'etkinlik': 'events', 'bu ay gider': 'spent this month',
    'PUSULA 2.0': 'PUSULA 2.0', 'Her bölümün bir rengi var': 'Every section has a color', 'Yüzen menü': 'Floating menu', 'Elinin altında': 'At your fingertips', 'Alışamazsan': 'If it doesn’t click',
    'Uygulama baştan giyindi: lacivert ve pirinç, başlıklarda yeni yazı tipi. Bugün ekranındaki halka günün ne kadarının bittiğini gösterir; “Sıradaki” bir sonraki işini ve kaç dakika kaldığını söyler.': 'The app got a whole new outfit: navy and brass, with a new headline font. The ring on Today shows how much of the day is done; “Up next” tells you your next item and how long until it.',
    'Bugün kehribar, Planla mavi, Cüzdan yeşil, Bilgi mor, Posta pembe, Araçlar turkuaz. Başlığın üstündeki küçük satır nerede olduğunu söyler; renge bakınca hangi sayfada olduğunu anlarsın.': 'Today is amber, Plan blue, Wallet green, Info violet, Mail pink, Tools teal. The small line above the title tells you where you are; the color alone gives it away.',
    'Alt menü yüzen bir şerit oldu. Açık olan sekme adıyla görünür, diğerleri yalnız simge. Aynı sekmeye tekrar dokunursan sayfanın başına dönersin; + düğmesi hep bulunduğun bölümün renginde.': 'The bottom bar now floats. The open tab shows its name, the others just an icon. Tap the same tab again to jump to the top; the + button always wears the color of the section you’re in.',
    'Görevi sağa kaydır: biter · sola kaydır: yarına kalır. Ödemeyi sağa kaydır: ödendi. Sayfanın en üstünde aşağı çek: yenilenir. Kart başlığına dokun: kart kapanır.': 'Swipe a task right: done · left: tomorrow. Swipe a payment right: paid. Pull down at the top: refresh. Tap a card title: collapse it.',
    'Ayarlar › Görünüm › Arayüz’den tek dokunuşla Klasik görünüme dönersin. Verilerin hiçbir şekilde değişmedi; sadece kılık değişti.': 'Settings › Appearance › Interface takes you back to Classic in one tap. Your data didn’t change at all — only the outfit did.',
    'Faturaları öde': 'Pay the bills', 'Yeni': 'New', 'Klasik': 'Classic', 'Atla': 'Skip', 'İleri': 'Next', 'Başlayalım': 'Let’s go', 'Arayüz': 'Interface', 'Yeni (2.0)': 'New (2.0)', 'Tanıtımı yeniden göster': 'Show the tour again', 'Pusula': 'Compass' };
  for (const k in add) if (!(k in EN)) EN[k] = add[k];
})();
