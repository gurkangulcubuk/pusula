/* PUSULA 7.0 — sadeleşme: beş yeni arayüz, her sayfada tek iş, tek "bu sayfada" düğmesi, oyun ekranı baştan */

Object.assign(ICONS, {
  more24: '<circle cx="5.5" cy="12" r="1.4"/><circle cx="12" cy="12" r="1.4"/><circle cx="18.5" cy="12" r="1.4"/>',
  chevr24: '<path d="M10 7l5 5-5 5"/>'
});

/* ===================== 1) Yazı tipi: seçilen her yerde ===================== */
FONTS.manrope = ['Manrope', '"Manrope",system-ui,sans-serif'];
FONTS.literata = ['Literata', '"Literata",Georgia,serif'];
const FONT24 = [['carlito', 'Calibri'], ['plex', 'Plex'], ['source', 'Source'], ['manrope', 'Manrope'], ['literata', 'Literata']];

/* ===================== 2) Beş arayüz ===================== */
// renk dizisi: [zemin, yüzey, yüzey2, yazı, soluk, silik, çizgi, vurgu, vurgu üstü yazı]
Object.keys(UI21).forEach(k => delete UI21[k]);
Object.assign(UI21, {
  yalin: { n: ['Yalın', 'Plain'], d: ['Gri zemin, gruplanmış beyaz listeler', 'Grey ground, grouped white lists'], r: [12, 14],
    L: ['#F1F2F4', '#FFFFFF', '#E9EBEE', '#14161A', '#5A6069', '#8E949D', '#E2E4E8', '#0B62D6', '#FFFFFF'],
    D: ['#000000', '#17181B', '#232529', '#F2F3F5', '#A3A8B0', '#6C717A', '#2A2C31', '#5AA2FF', '#04142B'] },
  kapak: { n: ['Kapak', 'Cover'], d: ['Üstte renkli kapak, altında çizgisiz düz sayfa', 'A colored cover above a flat page'], r: [8, 10], hd: ['#0B5A45', '#0A3E31'],
    L: ['#FFFFFF', '#FFFFFF', '#EEF3F1', '#10201B', '#51635D', '#87958F', '#DEE7E3', '#0B6E54', '#FFFFFF'],
    D: ['#0E1412', '#0E1412', '#1B2421', '#E9F1EE', '#9BABA5', '#66756F', '#25302C', '#4FCBA3', '#04180F'] },
  tek: { n: ['Tek', 'Single'], d: ['Sıradaki iş kocaman, gerisi sessiz', 'The next thing is big, the rest is quiet'], r: [10, 12],
    L: ['#FCFBFC', '#FCFBFC', '#F1EEF1', '#1B1419', '#665C63', '#9A9097', '#E8E3E7', '#8C1D56', '#FFFFFF'],
    D: ['#151115', '#151115', '#221C21', '#F3EDF1', '#ADA2A9', '#746A71', '#2D262C', '#F07CB0', '#2C0518'] },
  kutu: { n: ['Kutu', 'Box'], d: ['Her iş ayrı kutuda, parmakla rahat', 'Every item in its own box, easy to tap'], r: [18, 20],
    L: ['#E4E8EC', '#FFFFFF', '#EEF1F4', '#17202A', '#55616E', '#8B96A2', '#D6DCE2', '#C94A00', '#FFFFFF'],
    D: ['#14181D', '#212830', '#2C343D', '#EDF1F5', '#A2ADB9', '#6D7884', '#313A44', '#FF8B42', '#2A0E00'] },
  siki: { n: ['Sıkı', 'Dense'], d: ['Küçük satırlar, tek bakışta bütün gün', 'Small rows, the whole day at a glance'], r: [4, 6],
    L: ['#FFFFFF', '#FFFFFF', '#F2F1F8', '#17151F', '#5D5A6B', '#918EA0', '#E3E1EC', '#5636C9', '#FFFFFF'],
    D: ['#111018', '#111018', '#1E1C29', '#EFEDF7', '#A5A2B5', '#6E6B7E', '#292637', '#A08BFF', '#130A38'] }
});
UI21_K.splice(0, UI21_K.length, ...Object.keys(UI21));
const Y24 = '2027-01-01';
window.ui21Rot = () => UI21_K.slice();
window.ui21Auto = d => { d = d || today(); return d < Y24 ? UI21_K[((daysBetween('2026-12-27', d) % 5) + 5) % 5] : 'yalin'; }; // yılbaşına kadar her gün biri, sonra sabit
window.ui21Cur = () => { const m = settings().ui21; return UI21[m] ? m : (k => UI21[k] ? k : ui21Auto())(ui21Try()); };
window.ui21Name = k => UI21[k] ? Lx(UI21[k].n[0], UI21[k].n[1]) : '';
window.ui21Vars = function () {
  const R = document.documentElement, k = ui21Cur(), u = UI21[k], dk = currentTheme() === 'dark', p = dk ? u.D : u.L, css = (a, b) => R.style.setProperty(a, b), hd = u.hd ? u.hd[dk ? 1 : 0] : '';
  R.dataset.ui21 = k; ['--bg', '--surface', '--surface2', '--text', '--muted', '--faint', '--line'].forEach((v, i) => css(v, p[i]));
  css('--accent', p[7]); css('--accent-ink', p[8]); css('--accent-soft', hexA(p[7], dk ? 0.18 : 0.1)); css('--sec', p[7]); css('--sec-ink', p[8]); css('--sec-soft', hexA(p[7], dk ? 0.18 : 0.1));
  css('--tint', p[0]); css('--head-mix', '0%'); css('--r', u.r[0] + 'px'); css('--r2', u.r[1] + 'px'); css('--hd', hd || p[0]);
  css('--disp', 'var(--font)'); // başlıklar da seçilen yazı tipiyle
  const meta = $('meta[name=theme-color]'); if (meta) meta.content = hd || p[0];
};
window.shell23 = function () { const R = document.documentElement; R.dataset.nav = 'b24'; R.dataset.pg = S.tab === 'tools' && S.toolsSub === 'games' ? 'games' : S.tab; };
window.ui21Mini = function (k) {
  if (!UI21[k]) return '';
  const dk = currentTheme() === 'dark', u = UI21[k], p = dk ? u.D : u.L, a = p[7], r = (x, y, w, h, f, q, o) => '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (q == null ? 1.5 : q) + '" fill="' + f + '"' + (o ? ' opacity="' + o + '"' : '') + '/>', c = (x, y, f) => '<circle cx="' + x + '" cy="' + y + '" r="2.6" fill="none" stroke="' + f + '" stroke-width="1.3"/>';
  const row = (y, w) => c(15, y, p[5]) + r(22, y - 1.5, w, 3, p[4]);
  const B = {
    yalin: r(10, 12, 30, 6, p[3]) + r(10, 22, 44, 3, p[5]) + r(8, 32, 74, 45, p[1], 6) + [41, 55, 69].map((y, i) => row(y, [40, 30, 46][i]) + (i < 2 ? r(22, y + 6.5, 60, .8, p[6]) : '')).join('') + r(0, 92, 90, .8, p[6]),
    kapak: r(0, 0, 90, 36, UI21.kapak.hd[dk ? 1 : 0], 0) + r(10, 12, 30, 6, '#fff') + r(10, 23, 46, 3, '#fff', 1, .7) + [47, 60, 73].map((y, i) => row(y, [40, 30, 46][i])).join('') + r(0, 92, 90, .8, p[6]),
    tek: r(10, 16, 18, 3, a) + r(10, 24, 60, 8, p[3]) + r(10, 35, 42, 8, p[3]) + r(10, 47, 24, 3, p[5]) + [62, 72, 82].map((y, i) => row(y, [34, 26, 40][i])).join(''),
    kutu: r(10, 10, 30, 6, p[3]) + [24, 45, 66].map((y, i) => r(8, y, 74, 17, p[1], 6) + c(17, y + 8.5, a) + r(25, y + 7, [38, 28, 42][i], 3, p[4])).join(''),
    siki: r(8, 9, 22, 4, p[3]) + r(60, 10, 22, 3, p[5]) + [21, 30, 39, 48, 57, 66, 75, 84].map((y, i) => (i % 2 ? '' : r(4, y - 4.5, 82, 9, p[2], 1)) + r(8, y - 1.3, 9, 2.6, a) + r(21, y - 1.3, [40, 30, 46, 26, 38, 44, 32, 40][i], 2.6, p[4])).join('')
  };
  const nav = k === 'kutu' ? r(12, 92, 66, 13, p[1], 6.5) + r(15, 94, 22, 9, a, 4.5) + [46, 57, 68].map(x => r(x, 96.5, 4, 4, p[5])).join('') : [13, 29, 45, 61, 77].map((x, i) => (k === 'kapak' && !i ? r(x - 7, 94, 14, 9, p[2], 4.5) : '') + r(x - 2.5, 96, 5, 5, i ? p[5] : a)).join('');
  return '<svg class="mini24" viewBox="0 0 90 110" aria-hidden="true"><rect width="90" height="110" rx="9" fill="' + p[0] + '"/><clipPath id="m24' + k + '"><rect width="90" height="110" rx="9"/></clipPath><g clip-path="url(#m24' + k + ')">' + B[k] + nav + '</g><rect x=".5" y=".5" width="89" height="109" rx="8.5" fill="none" stroke="' + p[6] + '"/></svg>';
};
const ui24Note = () => settings().ui21 !== 'auto' && UI21[settings().ui21] ? Lx('Sabitledin, her gün bu gelir.', 'Pinned: this one stays.') : today() < Y24 ? Lx('31 Aralık’a kadar her gün biri gelir. Beğendiğine dokun, o kalır; yeni yıla onunla girersin.', 'One a day until Dec 31. Tap the one you like to keep it.') : Lx('Birine dokun, o kalır.', 'Tap one to keep it.');
const ui24Grid = () => { const c = ui21Cur(), pin = settings().ui21; return '<div class="ui24">' + UI21_K.map(k => '<button class="' + (k === c ? 'on' : '') + '" data-act="ui21-pin" data-k="' + k + '" aria-pressed="' + (k === c) + '">' + ui21Mini(k) + '<b>' + esc(ui21Name(k)) + (pin === k ? ' ✓' : '') + '</b></button>').join('') + '</div>'; };
window.ui21Open = function () {
  openSheet(sheetHead(Lx('Arayüz', 'Look')) + '<div class="sheet-body">' + ui24Grid() + '<p class="muted sm">' + esc(Lx(UI21[ui21Cur()].d[0], UI21[ui21Cur()].d[1])) + '. ' + ui24Note() + '</p></div>');
};
Object.assign(ACTIONS, {
  'ui21': () => ui21Open(),
  'ui21-pin': async el => { const inSheet = !!el.closest('#sheetRoot'); await ui21SetMode(el.dataset.k); if (inSheet) ui21Open(); toast(ui21Name(el.dataset.k) + Lx(' seçildi', ' selected')); }
});
if (today() >= Y24) lsSet('pusula.ui21hi', today()); // yılbaşından sonra "bugünün arayüzü" bildirimi yok

/* ===================== 3) Üst çubuk ve "bu sayfada" ===================== */
window.q16Html = () => ''; // hızlı şerit yok
window.sg21Inject = h => h; // öneri kartları yok; ikisi de "bu sayfada"da
const MORE24_X = ['look', 'names', 'c21r', 'settings', 'games', 'tools'];
function more24Open() {
  const k = q16Key(), x = sg21X(); let sug = [];
  try { sug = (S21[k] ? S21[k]() : []).filter(Boolean).filter(s => !x.includes(k + ':' + s[0])).sort((a, b) => b[5] - a[5]).slice(0, 2); } catch (e) { console.warn('more24', e); }
  sug.forEach(s => { SG21_FN[k + ':' + s[0]] = s[4]; });
  const all = q16All(k).filter(q => !MORE24_X.includes(q[0]));
  openSheet(sheetHead(esc(Q16_NAME[k] ? Q16_NAME[k]() : '')) + '<div class="sheet-body mo24">' +
    (sug.length ? '<div class="mo24-s">' + sug.map(s => '<button data-act="mo24-sg" data-id="' + esc(k + ':' + s[0]) + '"><i>' + s[1] + '</i><span><b class="u">' + esc(s[2]) + '</b><small>' + esc(s[3]) + '</small></span></button>').join('') + '</div>' : '') +
    '<div class="mo24-g' + (all.length > 8 ? ' few' : '') + '">' + all.map(q => '<button data-act="q16-run" data-k="' + k + '" data-id="' + q[0] + '"><i>' + q[1] + '</i><span>' + esc(tr(q[2])) + '</span></button>').join('') + '</div>' + (all.length > 8 ? '<button class="mo24-all" data-act="mo24-all">' + Lx('Hepsini göster (' + all.length + ')', 'Show all (' + all.length + ')') + '</button>' : '') +
    '<div class="mo24-f">' + (C21_LAST.keys.length > 1 ? '<button class="btn" data-act="mo24-fold">' + (c21AllOpen() ? Lx('Başlıkları kapat', 'Collapse all') : Lx('Başlıkları aç', 'Expand all')) + '</button>' : '') + '<button class="btn" data-act="ui21">' + Lx('Arayüz', 'Look') + '</button><button class="btn" data-act="mo24-set">' + esc(TL('settings')) + '</button></div></div>');
}
Object.assign(ACTIONS, {
  'more24': () => more24Open(),
  'mo24-all': el => { const g = $('#sheetRoot .mo24-g'); if (g) g.classList.remove('few'); el.remove(); },
  'mo24-sg': el => { const f = SG21_FN[el.dataset.id]; closeSheet(); if (f) setTimeout(f, 80); },
  'mo24-fold': () => { closeSheet(); setTimeout(() => ACTIONS['c21-all'](), 60); },
  'mo24-set': () => { closeSheet(); setTimeout(() => ACTIONS['open-settings'](), 60); }
});

/* alt menü: beş yer; gerisi Menü'de */
const NAV24 = ['today', 'agenda', 'info', 'tools', 'menu'];
NAV5_DEF.splice(0, NAV5_DEF.length, ...NAV24);
(function () {
  const rn = render;
  window.render = function () {
    const r = rn.apply(this, arguments);
    try {
      const ta = $('#topActions');
      if (ta) {
        [...ta.children].forEach(b => { const a = b.dataset.act; if (!(a === 'gsearch' || a === 'close-settings' || (b.id === 'syncBtn' && b.classList.contains('warn')))) b.remove(); });
        if (S.tab !== 'settings') ta.insertAdjacentHTML('beforeend', '<button class="icon-btn" data-act="more24" aria-label="' + esc(Lx('Bu sayfada', 'On this page')) + '">' + icon('more24') + '</button>');
      }
      if (S.tab === 'today') { const h = new Date().getHours(), nm = settings().name, T1 = $('#pageTitle'), tx = tr(h < 6 ? 'İyi geceler' : h < 12 ? 'Günaydın' : h < 18 ? 'İyi günler' : 'İyi akşamlar') + (nm ? ', ' + nm : ''); T1.textContent = tx; T1.classList.toggle('long', tx.length > 16); }
      const tb = $('#tabbar'); if (tb) { tb.classList.remove('many'); if (!tb.querySelector('.tab.on')) { const m = tb.querySelector('[data-k="menu"]'); if (m) m.classList.add('on'); } }
      add24();
    } catch (e) { console.warn('top24', e); }
    return r;
  };
})();

/* ekleme düğmesi: Bugün ve Ajanda'da yazma kutusunu açar, Notlar'da türünü sorar */
function add24() {
  let b = $('#add24'); if (!b) { document.body.insertAdjacentHTML('beforeend', '<button id="add24" data-act="add24">' + icon('plus') + '</button>'); b = $('#add24'); }
  if (!['today', 'agenda'].includes(S.tab)) cmd24(false);
  b.hidden = !(['today', 'agenda'].includes(S.tab) || (S.tab === 'info' && S.infoSub === 'notes')); b.setAttribute('aria-label', Lx('Ekle', 'Add'));
}
const cmd24 = on => document.documentElement.classList.toggle('cmd24', on);
Object.assign(ACTIONS, {
  'add24': () => {
    if (S.tab === 'info') return openSheet(sheetHead(Lx('Yeni not', 'New note')) + '<div class="sheet-body"><div class="mo24-g nw24">' + [['new-note', 'note', Lx('Yazı', 'Text')], ['new-list', 'list', Lx('Liste', 'List')], ['new-ink', 'pen', Lx('Kalem', 'Pen')], ['new-voice', 'mic', Lx('Sesli', 'Voice')], ['new-tpl', 'template', Lx('Şablon', 'Template')]].map(x => '<button data-act="nw24" data-a="' + x[0] + '">' + icon(x[1], 'sm') + '<span>' + x[2] + '</span></button>').join('') + '</div></div>');
    cmd24(true); const i = $('#cmdIn'); if (i) i.focus();
  },
  'nw24': el => { const a = { 'new-list': () => openNote(null, { kind: 'list' }), 'new-tpl': () => openTplPicker() }[el.dataset.a] || ACTIONS[el.dataset.a]; closeSheet(); setTimeout(() => a && a(el), 60); }
});
document.addEventListener('focusin', e => { if (e.target.id === 'cmdIn') cmd24(true); });
document.addEventListener('focusout', e => { if (e.target.id === 'cmdIn') setTimeout(() => { const i = $('#cmdIn'); if (i && !i.value && document.activeElement !== i) cmd24(false); }, 220); });
(function () { const cs = cmdSave; window.cmdSave = async function () { const r = await cs.apply(this, arguments); const i = $('#cmdIn'); if (i && !i.value) { i.blur(); cmd24(false); } return r; }; })();

/* ===================== 4) Sayfalar: önce asıl iş, gerisi tek katlanır bölümde ===================== */
window.parts23 = () => {}; // liste zaten saat sırasında
const M24 = {}; // açık tutulan "devamı" bölümleri
document.addEventListener('toggle', e => { if (e.target.matches && e.target.matches('details.m24')) M24[e.target.dataset.k] = e.target.open; }, true);
const row24 = (act, k, ic, t, m) => '<button class="r24" data-act="' + act + '"' + (k ? ' data-k="' + k + '"' : '') + '>' + (ic ? icon(ic, 'sm') : '') + '<span>' + esc(t) + '</span>' + (m ? '<small>' + m + '</small>' : '') + icon('chevr24', 'sm') + '</button>';
function hero24(H) { // tarih, tek cümle, sıradaki
  const p = parseYmd(today()), nx = v2Next(), q = s => H.querySelector(s), ln = (q('.vh-line') || {}).textContent || '', al = q('.v2-alert'), wx = q('.vh-wx:not(.ask)'), ck = q('.ck21');
  const nd = nx && nx.d === today();
  return '<section class="h24"><div class="h24-m"><div class="h24-d">' + esc(p.toLocaleDateString(TR, { day: 'numeric', month: 'long', weekday: 'long' })) + '</div><p>' + esc(ln) + '</p>' + (wx ? wx.outerHTML : '') + (al ? al.outerHTML : '') + '</div>' + (ck ? '<div class="h24-c">' + ck.outerHTML + '</div>' : '') + '</section>' +
    (nx ? '<button class="n24" data-act="' + nx.x.act + '" ' + nx.x.attr + '><small>' + (nd ? tr('Sıradaki') + ', ' + v2Until(nx.d, nx.x.time) : tr('Yarın')) + '</small><span><b>' + nx.x.time + '</b><em class="u">' + esc(nx.x.title) + '</em></span></button>' : '');
}
const clean24 = root => { // satırdaki tür adı gereksiz: gecikme, tekrar, çakışma kalsın
  root.querySelectorAll('.ag-meta').forEach(m => { const n = m.firstChild; if (n && n.nodeType === 3) n.nodeValue = n.nodeValue.replace(/^\s*(Görev|Etkinlik|Alışkanlık|Tekrarlı iş|Task|Event|Habit|Recurring)\s*(·\s*)?/, ''); if (!m.textContent.trim() && !m.querySelector('svg')) m.remove(); });
  root.querySelectorAll('.tip').forEach(x => x.remove());
};
const PAGE24 = {
  today(c) {
    const H = c.querySelector('.v2-hero'), hd = c.querySelector('.t4-head'), li = c.querySelector('.t4-list,.t4-empty'); if (!H || !li) return;
    const top = [...c.children].filter(e => e.matches('.r19,.r21,.fresh-back,.set-lost')), tm = c.querySelector('.t4-tom'), cl = c.querySelector('.t4-close'), ln = c.querySelector('.tl19-w');
    const box = document.createElement('div'); top.forEach(e => box.append(e)); box.insertAdjacentHTML('beforeend', hero24(H)); H.remove();
    box.insertAdjacentHTML('beforeend', '<div class="t4-head"><b>' + tr('Bugün') + '</b></div>'); if (hd) hd.remove(); box.append(li); if (cl) box.append(cl); if (tm) box.append(tm);
    const rest = [...c.children].filter(e => e.textContent.trim() || e.querySelector('input,textarea')); const d = document.createElement('details'); d.className = 'm24'; d.dataset.k = 'today'; if (M24.today) d.open = true;
    d.innerHTML = '<summary>' + Lx('Günün devamı', 'More of today') + '<small>' + Lx('ruh hâli, hedefler, notlar', 'mood, goals, notes') + '</small>' + icon('chevr24', 'sm') + '</summary><div class="m24-b"></div>'; const b = d.lastChild; rest.forEach(e => b.append(e)); if (rest.length) box.append(d);
    c.replaceChildren(...box.childNodes);
  },
  agenda(c) {
    c.querySelectorAll('.g15-agq,.g13-load').forEach(e => { if (!(S.agQ || '').trim() || !e.matches('.g15-agq')) e.remove(); });
    const cd = c.querySelector('.cd13'); if (cd && !(tdGet('countdowns', []) || []).length) cd.remove();
    const sg = c.querySelector('.g9-agsub'), tp = c.querySelector('.ag-top'); if (!sg) return; const v = S.agView || agCfg().view, fl = S.agSub === 'flow';
    const f = sg.querySelector('[data-k="flow"]'); if (f) { f.insertAdjacentHTML('beforebegin', [['list', Lx('Liste', 'List')], ['week', Lx('Hafta', 'Week')], ['month', Lx('Ay', 'Month')]].map(x => '<button class="' + (fl && v === x[0] ? 'on' : '') + '" data-act="ag24" data-v="' + x[0] + '">' + x[1] + '</button>').join('')); f.remove(); }
    if (tp) tp.remove();
  },
  info(c) {
    const nb = c.querySelector('.note-bar'); c.querySelectorAll('.note-new,.g13-last').forEach(e => e.remove());
    if (nb && S.noteKind === 'all') nb.remove();
  },
  pencere(c) { c.querySelectorAll('.fl23,.pen-edit').forEach(e => e.remove()); },
  tools(c) { if (!S.ed18) c.querySelectorAll('.ed18-h').forEach(e => e.remove()); const q = c.querySelector('.qt23'); if (q && !q.querySelector('#qt23T')) q.remove(); }
};
window.agDayHead = function (d) { // gün başlığı: sayı, gün, yakınsa Bugün/Yarın
  const t0 = today(), dt = parseYmd(d), rel = d === t0 ? tr('Bugün') : d === addDays(t0, 1) ? tr('Yarın') : d === addDays(t0, -1) ? tr('Dün') : dt.toLocaleDateString(TR, { month: 'long' }), n = dn20(d);
  return '<div class="ag-dh dh24' + (d === t0 ? ' today' : '') + '"><b>' + dt.getDate() + '</b><span>' + dt.toLocaleDateString(TR, { weekday: 'long' }) + '</span><small>' + rel + '</small></div>' + (n ? '<button class="dn20" data-act="dn20" data-d="' + d + '">📌 <span class="u">' + esc(n) + '</span></button>' : '');
};
ACTIONS['ag24'] = el => { S.agSub = 'flow'; lsSet('pusula.agSub', 'flow'); S.agView = el.dataset.v; window.scrollTo(0, 0); render(); };
(function () {
  const ds = domSet;
  window.domSet = function (el, html) {
    if (el && el.id === 'view' && typeof html === 'string') { try { const t = document.createElement('template'); t.innerHTML = html; clean24(t.content); const f = PAGE24[S.tab === 'tools' && S.toolsSub === 'games' ? 'games' : S.tab]; if (f) f(t.content); html = t.innerHTML; } catch (e) { console.warn('page24', e); } }
    return ds.call(this, el, html);
  };
})();
Object.assign(C21_LIM, { today: 9, agenda: 6, pencere: 6, settings: 20 });
delete C21_SYN.menu; delete C21_SYN.today;
QA16.pencere.unshift(['flow', '▶️', 'Hepsini sırayla gez', () => { const L = S.pn23 || []; if (L.length) pnOpen23(L[0]); }]);
QA16.tools.unshift(['t5', '⏳', '5 dakika say', () => ACTIONS['qt23']({ dataset: { m: '5' } })], ['t25', '⏳', '25 dakika say', () => ACTIONS['qt23']({ dataset: { m: '25' } })], ['ted', '🧰', 'Araçları düzenle', () => ACTIONS['ed18']({ dataset: { key: 'toolHide' } })]);
QA16.info.push(['sort', '↕️', 'Sıralama ve tür', () => note24Sort()]);
function note24Sort() {
  const b = (on, a, k, t) => '<button class="chip ' + (on ? 'on' : '') + '" data-act="nk24" data-a="' + a + '" data-v="' + k + '">' + t + '</button>';
  openSheet(sheetHead(Lx('Sıralama ve tür', 'Sort and type')) + '<div class="sheet-body"><div class="set-sub">' + Lx('Göster', 'Show') + '</div><div class="chips">' + [['all', Lx('Tümü', 'All')], ['text', Lx('Yazı', 'Text')], ['list', Lx('Liste', 'List')], ['ink', Lx('Kalem', 'Pen')]].map(x => b(S.noteKind === x[0], 'k', x[0], x[1])).join('') + '</div><div class="set-sub">' + Lx('Sırala', 'Sort') + '</div><div class="chips">' + [['updated', Lx('Son değişen', 'Last edited')], ['created', Lx('Son eklenen', 'Newest')], ['title', Lx('Ada göre', 'By title')]].map(x => b(S.noteSort === x[0], 's', x[0], x[1])).join('') + '</div></div>');
}
ACTIONS['nk24'] = el => { const v = el.dataset.v; if (el.dataset.a === 'k') { S.noteKind = v; lsSet('pusula.noteKind', v); } else { S.noteSort = v; lsSet('pusula.noteSort', v); } render(); note24Sort(); };

/* ----- Menü ----- */
window.viewMenu = function () {
  const nav = navKeys(), got = badgesGot(), op = list('task').filter(t => !t.done).length, F = fav23(), A = F.length ? feat23() : [];
  const tabs = ['agenda', 'info', 'pencere', 'mail', 'tools'].filter(k => navAvail(k) && !nav.includes(k)).map(k => row24('tab', k, NAV_IC[k], TL(k), k === 'mail' && Mail.on() && Mail.important ? Mail.important + ' ' + tr('yeni') : ''));
  const g = L => '<div class="card g24">' + L.filter(Boolean).join('') + '</div>';
  return '<div class="m24p"><button class="f24" data-act="find23">' + icon('search', 'sm') + '<span>' + Lx('Özellik ara', 'Find a feature') + '</span></button>' +
    (F.length ? g(F.map(i => A.find(x => x.id === i)).filter(Boolean).map(x => '<button class="r24" data-act="ff23" data-id="' + esc(x.id) + '"><i>' + x.e + '</i><span>' + esc(x.n) + '</span>' + icon('chevr24', 'sm') + '</button>')) : '') +
    g(tabs.concat(row24('mn-go', 'tools:games', 'dice', tr('Oyunlar'), fmtNum(pTot22()) + ' ' + Lx('puan', 'pts')))) +
    g([row24('weekly', '', 'today', tr('Haftalık özet'), ''), row24('badges', '', 'medal', tr('Rozetler'), BADGES.filter(b => got[b[0]]).length + '/' + BADGES.length), row24('undo-open', '', 'undo', tr('Son işlemler'), ''), row24('devnotes', '', 'idea', tr('Güncelleme notları'), dnOpen().length ? String(dnOpen().length) : '')]) +
    g([row24('ui21', '', 'pal21', Lx('Arayüz', 'Look'), esc(ui21Name(ui21Cur()))), row24('nav-edit', '', 'menu', tr('Alt menüyü düzenle'), ''), row24('open-settings', '', 'settings', TL('settings'), '')]) + '</div>';
};

/* ----- Oyunlar: puan satırı, günün üçlüsü, sade ızgara ----- */
const bars24 = (z, all) => { const n = all.length, i = Math.max(0, all.findIndex(x => x[0] === z)); return '<i class="bar24" aria-hidden="true">' + all.map((x, j) => '<u class="' + (j <= i ? 'on' : '') + '" style="height:' + Math.round(40 + 60 * (j + 1) / n) + '%"></u>').join('') + '</i>'; };
const lvNm24 = (g, lv) => { const [t, z] = g8Split(g, lv), D = G8[g], a = D.tip.find(x => x[0] === t) || D.tip[0], b = D.zor.find(x => x[0] === z) || D.zor[0]; return [tr(a[1]).replace(/ (Mini|Klasik)$/, ''), tr(b[1]), b[0]]; };
window.hub20 = function () {
  const st = settings(), tot = pTot22(), R = rank22(tot), hide = st.gameHide || [], fav = st.gameFav || [], P = g22Plan(), nd = P.done.filter(Boolean).length;
  const L = GAMES.filter(g => GDEF[g[0]] && !hide.includes(g[0])).sort((a, b) => (fav.includes(b[0]) ? 1 : 0) - (fav.includes(a[0]) ? 1 : 0));
  return '<button class="rk24" data-act="g8-stats"><span class="rk24-e">' + R.e + '</span><span class="grow"><b>' + esc(R.name) + '</b><i><u style="width:' + R.pct + '%"></u></i></span><span class="rk24-p"><b>' + fmtNum(tot) + '</b><small>' + Lx('puan', 'pts') + '</small></span></button>' +
    '<div class="h3-24"><b>' + Lx('Bugün', 'Today') + '</b><small>' + (P.all ? Lx('Üçü de tamam, +150 puan', 'All three done, +150') : Lx(nd + '/3, hepsini kazanınca +150 puan', nd + '/3, win all for +150')) + '</small></div><div class="tr24">' + P.L.map((k, i) => { const g = GAMES.find(x => x[0] === k); return '<button data-act="game-open" data-k="' + k + '" class="' + (P.done[i] ? 'ok' : '') + '" style="--tc:' + (G14_COL[k] || 'var(--accent)') + '">' + icon(P.done[i] ? 'check' : g[3]) + '<span>' + esc(tr(g[1])) + '</span></button>'; }).join('') + '</div>' +
    '<div class="h3-24"><b>' + Lx('Bütün oyunlar', 'All games') + '</b></div><div class="gg24">' + L.map(g => { const k = g[0], n = lvNm24(k, gLv(k)), un = g7Unfinished(k); return '<button data-act="game-open" data-k="' + k + '" style="--tc:' + (G14_COL[k] || 'var(--accent)') + '">' + icon(g[3]) + '<span><b>' + esc(tr(g[1])) + '</b><small>' + (un ? Lx('Devam et', 'Continue') : esc(n[0] + ', ' + n[1].toLocaleLowerCase(TR))) + '</small></span></button>'; }).join('') + '</div>';
};
QA16.games.push(['ged', '🧩', 'Oyunları düzenle', () => ACTIONS['ed20']({ dataset: {} })], ['chal', '🏅', 'Günün görevi', () => { const c = chalToday(); toast(Lx(c[1], c[2]), { label: Lx('Oyna', 'Play'), fn: () => ACTIONS['game-open']({ dataset: { k: c[0] } }) }, 7000); }]);

/* ----- Ayarlar: tekrarlar ve artık geçersiz olanlar çıktı ----- */
(function () {
  const vs = viewSettings, RM_SUB = /^(Arayüz|Gezinme yeri|Düzenlerim|Renkler|Başlıklar|Bölüm renkleri|Kendi rengin|Bugün ekranı|Köşeler|Yazı tipi|Look|Navigation|My setups|Colors|Headings|Section colors|Corners|Font|Today screen)$/i, RM_ROW = /^(Hızlı şerit|Öneri kartları|Gün bölümleri|Alt menüde yazılar|Katlanır başlıklar|Başlık durumlarını|Her gün değiş|Sabit:|Alttaki yazma|Ufuk bölümleri|Vurgu rengi|Rozetler|Haftalık özet|Son işlemler|Güncelleme notları|Oyun istatistikleri|Tanıtım|Quick strip|Suggestion|Parts of|Changes daily|Pinned:)/i;
  window.viewSettings = function () {
    const h = vs.apply(this, arguments); if (S.tab !== 'settings' || (S.setQ || '').trim().length >= 2) return h;
    const t = document.createElement('template'); t.innerHTML = h; const s4 = t.content.querySelector('.s4'); if (!s4) return h; const sub = lsGet('pusula.setSub', 'look');
    const kids = [...s4.children]; let kill = false, seen = {};
    kids.forEach(e => { const tx = e.textContent.trim(); if (e.matches('.set-sub')) { kill = RM_SUB.test(tx) || !!seen['s' + tx]; seen['s' + tx] = 1; if (kill) e.remove(); return; } if (e.matches('details')) { kill = false; if (/^(Bugün ekranı|Today screen)/i.test(((e.querySelector('summary') || e).textContent || '').trim())) { e.remove(); return; } } const lab = e.matches('.set-row') ? ((e.querySelector('.grow>div') || e).textContent || '').trim() : ''; if (kill && /^(Sade hareket|Analog saat|Reduce|Calm|Analog)/i.test(lab) && !seen[lab]) { seen[lab] = 1; s4.append(e); return; }
      if (kill || (lab && (RM_ROW.test(lab) || seen[lab]))) { e.remove(); return; } if (lab) seen[lab] = 1; });
    [...s4.children].forEach(e => { if (e.matches('.set-sub') && (!e.nextElementSibling || e.nextElementSibling.matches('.set-sub'))) e.remove(); });
    if (sub === 'look') { const st = settings();
      s4.insertAdjacentHTML('afterbegin', '<div class="set-sub">' + Lx('Arayüz', 'Look') + '</div><div class="ui24w">' + ui24Grid() + '<p class="muted sm">' + ui24Note() + '</p></div>' +
        '<div class="set-sub">' + Lx('Yazı tipi', 'Font') + '</div><div class="ft24">' + FONT24.map(f => '<button class="' + (st.font === f[0] ? 'on' : '') + '" data-act="look" data-k="font" data-v="' + f[0] + '" style="font-family:' + FONTS[f[0]][1].replace(/"/g, '&quot;') + '"><b>Ağaç</b><span>' + f[1] + '</span></button>').join('') + '</div>'); }
    return t.innerHTML;
  };
})();

/* ===================== 5) Oyun ekranı: tek seviye düğmesi, istatistik ayrı ===================== */
let LV24 = null; const GP24 = {};
window.gLvBar = function (g, cur, act) { LV24 = { g, cur: cur, act }; lvPill24(); return ''; };
function lvPill24() {
  const top = $('#sheetRoot .ed-top'); if (!top || !LV24 || !G8[LV24.g]) return; const n = lvNm24(LV24.g, LV24.cur), h = bars24(n[2], G8[LV24.g].zor) + '<span>' + esc(n[0]) + '</span><b>' + esc(n[1]) + '</b>';
  let b = $('.lvp24', top); if (!b) { const gear = $('.g7-gear', top); b = document.createElement('button'); b.className = 'lvp24'; b.dataset.act = 'lv24'; b.setAttribute('aria-label', Lx('Seviye', 'Level')); gear ? gear.before(b) : top.append(b); }
  if (b._h !== h) { b.innerHTML = h; b._h = h; } const p = $('#lv24'); if (p && p._c !== LV24.cur) lv24Draw();
}
function lv24Draw() {
  const p = $('#lv24'); if (!p || !LV24) return; const { g, cur, act } = LV24, D = G8[g], [t, z] = g8Split(g, cur); p._c = cur;
  p.innerHTML = '<div class="lv24-x" data-act="lv24-close"></div><div class="lv24-c" role="dialog" aria-label="' + Lx('Seviye', 'Level') + '"><div class="lv24-t" style="--n:' + D.tip.length + '">' + D.tip.map(x => '<button class="' + (x[0] === t ? 'on' : '') + '" data-act="' + act + '" data-v="' + x[0] + '-' + z + '">' + esc(tr(x[1]).replace(/ (Mini|Klasik)$/, '')) + '</button>').join('') + '</div>' +
    '<div class="lv24-z">' + D.zor.map(x => '<button class="' + (x[0] === z ? 'on' : '') + '" data-act="' + act + '" data-v="' + t + '-' + x[0] + '">' + bars24(x[0], D.zor) + '<span><b>' + esc(tr(x[1])) + '</b><small>' + esc(cap24(D.d(t, x[0]))) + '</small></span>' + (x[0] === z ? icon('check', 'sm') : '') + '</button>').join('') + '</div>' +
    '<div class="lv24-f"><button class="btn" data-act="st24">' + Lx('İstatistik', 'Stats') + '</button><button class="btn" data-act="hw24">' + Lx('Nasıl oynanır', 'How to play') + '</button><button class="btn primary" data-act="lv24-close">' + Lx('Oyna', 'Play') + '</button></div><div id="lv24B"></div></div>';
}
const cap24 = s => { s = String(s).replace(/\s·\s/g, ', '); return s.charAt(0).toLocaleUpperCase(TR) + s.slice(1); };
Object.assign(ACTIONS, {
  'lv24': () => { const sh = $('#sheetRoot .sheet'); if (!sh || !LV24) return; const o = $('#lv24'); if (o) return o.remove(); sh.insertAdjacentHTML('beforeend', '<div id="lv24"></div>'); lv24Draw(); },
  'lv24-close': () => { const o = $('#lv24'); if (o) o.remove(); },
  'st24': () => { const b = $('#lv24B'); if (!b || !LV24) return; b.innerHTML = b.dataset.k === 's' ? '' : '<div class="g-stats">' + (GP24[LV24.g] || '') + '</div>'; b.dataset.k = b.dataset.k === 's' ? '' : 's'; translateTree(b); if (b.innerHTML) b.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); },
  'hw24': () => { const b = $('#lv24B'); if (!b || !LV24) return; const h = HOW20[LV24.g]; b.innerHTML = b.dataset.k === 'h' ? '' : '<p>' + esc(typeof h === 'string' ? h : Lx(h && h[0], h && h[1])) + '</p>'; b.dataset.k = b.dataset.k === 'h' ? '' : 'h'; if (b.innerHTML) b.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); }
});
(function () {
  const gp = gPanel; window.gPanel = function (g) { const h = gp.apply(this, arguments), i = h.indexOf('<details class="g-stats'); if (i < 0) return h; const m = /<div class="gs20-b">([\s\S]*)<button class="btn block gs20-how"/.exec(h); GP24[g] = m ? m[1] : ''; return h.slice(0, i); };
  const ts = toolSheet; window.toolSheet = function () { LV24 = null; return ts.apply(this, arguments); };
})();

/* ----- Kelime ve Wordle: ekran sıfırdan. Kutunun boyu yalnız ekrana göre; harf yazınca hiçbir şey oynamaz ----- */
window.wordRender = function () {
  const w = $('#wdWrap'); if (!w || !WG.s || !wList(WG.lang, WG.s.lv)) return; const C = WCFG[WG.lang], s = WG.s, L = wLen(s.lv), T = wTries(s.lv), easy = g8Split(wGame(), s.lv)[1] === 'easy', st = {};
  s.guesses.forEach(g => { const A = Array.from(g); wScore(g, s.target).forEach((r, i) => { const x = A[i], p = st[x]; if (r === 'g' || (r === 'y' && p !== 'g') || !p) st[x] = r === 'b' && p ? p : r; }); });
  let rows = '';
  for (let r = 0; r < T; r++) { const g = s.guesses[r], sc = g ? wScore(g, s.target) : null, cr = !g && r === s.guesses.length && !s.done, A = g ? Array.from(g) : cr ? Array.from(s.cur) : [];
    rows += '<div class="wr' + (cr ? ' cur' : '') + '">' + Array.from({ length: L }, (_, i) => { const hn = cr && !A[i] && s.hint && s.hint.i === i; return '<div class="wt ' + (sc ? sc[i] : A[i] ? 'f' : hn ? 'hint22' : '') + '">' + (A[i] ? C.up(A[i]) : hn ? C.up(s.hint.c) : '') + '</div>'; }).join('') + '</div>'; }
  gLvBar(wGame(), s.lv, 'wd-lv'); const left = T - s.guesses.length, dl = WG.mode === 'daily';
  const kb = (WG.lang === 'tr' && gSet('wordtr').kb === 'f' ? W8_F : C.rows).map(row => '<div class="kr">' + row.map(k => '<button class="kk ' + (k.length > 1 ? 'wide ' : '') + (st[k] || '') + '" data-act="wd-key" data-k="' + k + '"' + (k === 'DEL' ? ' aria-label="' + Lx('Sil', 'Delete') + '"' : '') + '>' + (k === 'ENTER' ? tr('Gir') : k === 'DEL' ? '⌫' : C.up(k)) + '</button>').join('') + '</div>').join('');
  w.className = 'w24' + (s.done ? ' done' : ''); w.style.cssText = '--L:' + L + ';--T:' + T;
  w.innerHTML = '<div class="wm24"><button class="' + (dl ? 'on' : '') + '" data-act="wd-mode" data-v="daily">' + tr('Günün kelimesi') + '</button><button class="' + (dl ? '' : 'on') + '" data-act="wd-mode" data-v="free">' + tr('Serbest') + '</button></div>' +
    '<div class="wb24"><div class="wg24" id="wGrid">' + rows + '</div></div>' +
    (s.done ? '<div class="we24"><p>' + (s.won ? Lx('Bildin', 'You got it') : Lx('Kelime buydu', 'The word was')) + ' <b>' + C.up(s.target) + '</b></p>' + gPanel(wGame(), s.lv) + '<div class="we24-b"><button class="btn" data-act="wd-share">' + tr('Paylaş') + '</button><button class="btn primary" data-act="' + (dl ? 'g17-rr-word' : 'wd-next') + '">' + tr('Yeni kelime') + '</button></div></div>'
      : '<div class="wa24"><span>' + Lx(left + ' hak', left + ' left') + '</span>' + (easy && !s.hint ? '<button data-act="wd22-hint">' + Lx('Harf aç', 'Reveal') + '</button>' : '') + (dl ? '<button data-act="g17-rr-word">' + Lx('Değiştir', 'Change') + '</button>' : '') + '<button data-act="wd-give">' + Lx('Pes et', 'Give up') + '</button></div><div class="wkb">' + kb + '</div>');
  if (!s.done) gPanel(wGame(), s.lv); translateTree(w); g7Post(wGame());
};

/* ===================== 6) Bir kez: eski görünüm kalıntılarını temizle; yılbaşı temizliği yalnız düğmeyle ===================== */
NEW_FLAGS.g70 = 1;
(function () {
  const tick = async () => {
    if (!migReady()) return; clearInterval(tm); const st = settings(); if (st.g70) return; st.g70 = 1; st.g53pen = 1; st.ui21 = 'auto'; st.nav5 = NAV24.slice(); st.todayMode = 'list'; st.secMode = 'theme';
    ['nav23', 'strip23', 'looks23', 'qa16', 'qa16off', 'ui21s', 'parts23', 'headFont', 'sg21off', 'accentCustom'].forEach(k => { delete st[k]; });
    ['pusula.c21', 'pusula.sg21x', 'pusula.ui21t', 'pusula.ui21u', 'pusula.ui21hi'].forEach(k => { try { localStorage.removeItem(k); } catch (e) { /* */ } });
    await save(st, { silent: true }); applyTheme(); render();
  };
  const tm = setInterval(tick, 1500); setTimeout(tick, 900);
})();
const y24On = () => dataReady() && today() <= '2027-01-10' && !settings().y24 && !r21Info() && r21Gone().length > 0;
(function () {
  const vt = viewToday; window.viewToday = function () {
    const h = vt.apply(this, arguments); if (!y24On()) return h;
    return '<section class="card r21 y24"><b>' + Lx('Yeni yıla temiz başla', 'Start the year clean') + '</b><p>' + Lx('Eski görev, not ve oyun kayıtlarını silmek istersen düğme burada. Önce yedek alınır, 14 gün geri dönebilirsin.', 'Clear old tasks, notes and game data here. A backup is kept for 14 days.') + '</p><div><button class="btn" data-act="y24-no">' + Lx('Kalsın', 'Keep') + '</button><button class="btn y24-c" data-act="r21-1">' + Lx('Temizle', 'Clear') + '</button></div></section>' + h;
  };
  ACTIONS['y24-no'] = async () => { const st = settings(); st.y24 = 1; await save(st, { silent: true }); render(); toast(Lx('Tamam. İstersen Ayarlar, Google ve yedek altında.', 'OK. You can still do it in Settings.')); };
})();
HIST.unshift(['7.0', 'Beş yeni arayüz (Yalın, Kapak, Tek, Kutu, Sıkı). Sayfalar sadeleşti: her sayfanın fazlası üstteki ⋯ düğmesinde. Alt menü beş yer. Oyunlarda tek seviye düğmesi, Kelime ve Wordle ekranı baştan. Yazı tipi her yerde geçerli.']);
NEW54.splice(0, NEW54.length,
  ['🎨', 'Arayüz', 'Beş yeni görünüm. 31 Aralık’a kadar her gün biri gelir; beğendiğine dokununca o kalır.'],
  ['⋯', 'Bu sayfada', 'Öneriler, kısayollar ve ek özellikler üstteki ⋯ düğmesinde.'],
  ['➕', 'Ekle', 'Bugün ve Ajanda’da yazma kutusu, Notlar’da yeni not.'],
  ['🎮', 'Oyunlar', 'Seviye tek düğmede: boyut ve zorluk. İstatistik ve nasıl oynanır da orada.'],
  ['🔤', 'Yazı tipi', 'Seçtiğin yazı tipi başlık, düğme ve oyunlarda da geçerli. Manrope ve Literata eklendi.']);
