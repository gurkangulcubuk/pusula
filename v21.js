/* PUSULA 6.0 — beş sakin arayüz (her gün biri), katlanır başlıklar, analog saat, yeni ad paketleri, sayfa önerileri */

Object.assign(ICONS, {
  pal21: '<path d="M12 3.5a8.5 8.5 0 1 0 0 17c1.2 0 1.8-.8 1.8-1.7 0-1.2-1-1.6-1-2.6 0-.9.7-1.5 1.7-1.5h2.2a3.8 3.8 0 0 0 3.8-3.8C20.5 6.9 16.7 3.5 12 3.5z"/><circle cx="7.8" cy="11" r="1.1"/><circle cx="10.5" cy="7.4" r="1.1"/><circle cx="15" cy="7.6" r="1.1"/>',
  c21o: '<path d="M7 6.5l5 5 5-5M7 12.5l5 5 5-5"/>',
  c21c: '<path d="M7 11.5l5-5 5 5M7 17.5l5-5 5 5"/>',
  chev21: '<path d="M7 10l5 5 5-5"/>',
  dice21: '<rect x="4" y="4" width="16" height="16" rx="3.5"/><circle cx="9" cy="9" r="1.1"/><circle cx="15" cy="15" r="1.1"/><circle cx="15" cy="9" r="1.1"/><circle cx="9" cy="15" r="1.1"/>',
  bulb21: '<path d="M9 17.5h6M10 20.5h4M12 3.5a6 6 0 0 0-3.6 10.8c.6.5 1 1.2 1 2V17h5.2v-.7c0-.8.4-1.5 1-2A6 6 0 0 0 12 3.5z"/>'
});

/* ===================== 1) Arayüzler ===================== */
// renk dizisi: [zemin, yüzey, yüzey2, yazı, soluk, silik, çizgi, vurgu, vurgu üstü yazı]
const UI21 = {
  defter: { n: ['Defter', 'Notebook'], d: ['Kâğıt zemin, mürekkep mavisi, serif başlıklar', 'Paper, ink blue, serif headings'], r: [6, 10], disp: 'serif',
    L: ['#F3EFE6', '#FBF8F1', '#ECE6DA', '#26231D', '#696356', '#A29B8C', '#DCD3C2', '#2B5987', '#FFFFFF'],
    D: ['#191814', '#22201C', '#2B2924', '#EAE4D6', '#A49D8F', '#6E685C', '#37342D', '#86ABD6', '#111418'] },
  cizgi: { n: ['Çizgi', 'Line'], d: ['Beyaz zemin, ince çerçeveler, tek renk', 'Plain, hairlines, one accent'], r: [4, 6], disp: 'sans',
    L: ['#F6F7F8', '#FFFFFF', '#EEF0F2', '#15181C', '#5B626B', '#99A0A8', '#DFE3E7', '#0D7266', '#FFFFFF'],
    D: ['#121417', '#171A1E', '#1F2327', '#E8EAED', '#9AA1AA', '#626973', '#2A2F35', '#45B5A6', '#0A1413'] },
  serit: { n: ['Şerit', 'Stripe'], d: ['Nötr kartlar, her bölümün kendi renginde ince şerit', 'Neutral cards, a thin stripe in each section’s color'], r: [10, 14], disp: 'sans', sec: true,
    L: ['#EEEDE9', '#FFFFFF', '#F4F3EF', '#1C1C1A', '#61605B', '#9D9B94', '#E0DED8'],
    D: ['#141414', '#1C1C1C', '#242424', '#ECECEA', '#A3A3A0', '#6A6A67', '#2E2E2E'] },
  gece: { n: ['Gece', 'Night'], d: ['Lacivert zemin, kehribar vurgu, göz yormaz', 'Navy, amber accent, easy on the eyes'], r: [14, 20], disp: 'serif',
    L: ['#E8ECF2', '#F7F9FC', '#DEE4ED', '#15203A', '#55617A', '#8D97AB', '#D2D9E4', '#9C5F14', '#FFFFFF'],
    D: ['#0D1424', '#131C2F', '#1A243A', '#E3E8F1', '#97A2B8', '#5D6780', '#243049', '#E0A458', '#1A1206'] },
  pano: { n: ['Pano', 'Board'], d: ['Koyu zemin üstünde yumuşak kutular, çivit vurgu', 'Soft tiles on a deeper ground, indigo accent'], r: [18, 24], disp: 'sans',
    L: ['#E6E8ED', '#FFFFFF', '#F1F2F5', '#1A1D24', '#5C6170', '#999EAA', '#D9DCE3', '#4548C9', '#FFFFFF'],
    D: ['#0F1013', '#1B1D22', '#25272D', '#ECEDF1', '#9EA2AE', '#666A75', '#2D3037', '#8E93FF', '#10112A'] }
};
const UI21_K = Object.keys(UI21);
// bölüm renkleri: [açık, koyu] — doygun ama yorucu olmayan orta tonlar (pastel yok)
const SEC21 = { today: ['#B9560F', '#E08A3C'], pencere: ['#0E7484', '#3AA6B5'], agenda: ['#2453C2', '#6890E6'], plan: ['#2453C2', '#6890E6'], info: ['#7440BE', '#A07BDD'], mail: ['#BB2650', '#DE617E'],
  tools: ['#0E7656', '#3BAF86'], menu: ['#4A5361', '#98A1AF'], settings: ['#4A5361', '#98A1AF'], money: ['#0E7656', '#3BAF86'] };
const ui21Day = d => Math.round(parseYmd(d || today()) / 86400000);
function ui21Rot() { // puanı -2 ve altına düşen arayüz döngüden çıkar
  const sc = settings().ui21s || {}, k = UI21_K.filter(x => (sc[x] || 0) > -2); return k.length ? k : UI21_K.slice();
}
function ui21Auto(d) { // her 5 günlük blokta karışık sıra: her arayüz bir kez gelir, ertesi gün tahmin edilemez
  const ks = ui21Rot(), L = ks.length, n = ui21Day(d), b = Math.floor(n / L);
  const perm = bb => { const a = ks.slice(); let s = (bb * 2654435761) >>> 0; for (let i = a.length - 1; i > 0; i--) { s = (s * 1103515245 + 12345) >>> 0; const j = s % (i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const a = perm(b); if (L > 2 && a[0] === perm(b - 1)[L - 1]) [a[0], a[1]] = [a[1], a[0]]; // iki gün üst üste aynısı gelmesin
  return a[n % L];
}
const ui21Try = () => { try { const t = JSON.parse(lsGet('pusula.ui21t', 'null')); return t && t.d === today() && (UI21[t.k] || t.k === 'klasik') ? t.k : null; } catch (e) { return null; } };
function ui21Cur() { const m = settings().ui21 || 'auto'; if (m === 'klasik' || UI21[m]) return m; return ui21Try() || ui21Auto(); }
const ui21Name = k => k === 'klasik' ? Lx('Klasik', 'Classic') : !UI21[k] ? Lx('Her güne biri', 'One per day') : Lx(UI21[k].n[0], UI21[k].n[1]);
function ui21Pal(k, dark) { const u = UI21[k], p = (dark ? u.D : u.L).slice(); if (u.sec) { const c = (SEC21[S.tab] || SEC21.today)[dark ? 1 : 0]; p[7] = c; p[8] = dark ? '#111111' : '#FFFFFF'; } return p; }
const UI21_VARS = ['--r', '--r2', '--disp', '--sec', '--sec-ink', '--sec-soft'];
function ui21Vars() {
  const R = document.documentElement, k = ui21Cur(); R.dataset.ui21 = k;
  if (k === 'klasik') { if (R.dataset.ui21set) { ['--r', '--r2', '--disp'].forEach(v => R.style.removeProperty(v)); delete R.dataset.ui21set; } return; }
  const dark = currentTheme() === 'dark', p = ui21Pal(k, dark), u = UI21[k], css = (a, b) => R.style.setProperty(a, b), sc = (SEC21[S.tab] || SEC21.today)[dark ? 1 : 0];
  ['--bg', '--surface', '--surface2', '--text', '--muted', '--faint', '--line'].forEach((v, i) => css(v, p[i]));
  css('--accent', p[7]); css('--accent-ink', p[8]); css('--accent-soft', hexA(p[7], dark ? 0.15 : 0.1));
  css('--sec', sc); css('--sec-ink', dark ? '#111111' : '#FFFFFF'); css('--sec-soft', hexA(sc, dark ? 0.14 : 0.09));
  css('--tint', p[0]); css('--head-mix', '0%'); css('--r', u.r[0] + 'px'); css('--r2', u.r[1] + 'px');
  css('--disp', u.disp === 'serif' ? '"Fraunces",Georgia,"Times New Roman",serif' : 'var(--font)');
  R.dataset.ui21set = '1'; const meta = $('meta[name=theme-color]'); if (meta) meta.content = p[0];
}
(function () {
  const at = applyTheme; window.applyTheme = function () { const r = at.apply(this, arguments); try { ui21Vars(); } catch (e) { console.warn('ui21', e); } return r; };
  if (typeof v2Sec === 'function') { const vs = v2Sec; window.v2Sec = function () { const r = vs.apply(this, arguments); try { ui21Vars(); } catch (e) { /* tema */ } return r; }; }
})();
const ui21Used = () => { try { return JSON.parse(lsGet('pusula.ui21u', '{}')) || {}; } catch (e) { return {}; } };
function ui21Mark() { // hangi gün hangi arayüz kullanıldı; kararı kolaylaştırır
  const k = ui21Cur(), t0 = today(), u = ui21Used(); if ((u._d || '') === t0 + k) return; u[k] = (u[k] || 0) + 1; u._d = t0 + k; lsSet('pusula.ui21u', JSON.stringify(u));
}
function ui21Mini(k) { // küçük önizleme: o arayüzün renkleriyle minik bir sayfa
  const dark = currentTheme() === 'dark';
  if (k === 'klasik') return '<div class="ui21-mini klasik"><i></i><b></b><b></b><u></u></div>';
  const p = ui21Pal(k, dark), u = UI21[k], sc = (SEC21.today)[dark ? 1 : 0];
  return '<div class="ui21-mini m-' + k + '" style="--mb:' + p[0] + ';--ms:' + p[1] + ';--ms2:' + p[2] + ';--mt:' + p[3] + ';--mf:' + p[5] + ';--ml:' + p[6] + ';--ma:' + (u.sec ? sc : p[7]) + ';--mr:' + Math.min(u.r[0], 10) + 'px"><i></i><b></b><b></b><u></u></div>';
}
function ui21Open() {
  const st = settings(), mode = st.ui21 || 'auto', cur = ui21Cur(), sc = st.ui21s || {}, used = ui21Used(), rot = ui21Rot();
  const card = k => { const s = k === 'klasik' ? 0 : (sc[k] || 0), on = k === cur, pin = mode === k;
    return '<div class="ui21-c' + (on ? ' on' : '') + '"><button class="ui21-pv" data-act="ui21-try" data-k="' + k + '" aria-label="' + esc(Lx('Dene: ', 'Try: ') + ui21Name(k)) + '">' + ui21Mini(k) + '</button>' +
      '<div class="ui21-i"><b>' + esc(ui21Name(k)) + (on ? ' <em>' + Lx('şu an', 'now') + '</em>' : '') + '</b><small>' + esc(k === 'klasik' ? Lx('Önceki görünüm; kendi renk temaların burada geçerli', 'The previous look; your color themes apply here') : Lx(UI21[k].d[0], UI21[k].d[1])) + '</small>' +
      (k === 'klasik' ? '' : '<small class="ui21-st">' + Lx((used[k] || 0) + ' gün kullandın', 'Used ' + (used[k] || 0) + ' days') + (s ? ' · ' + Lx('puan ', 'score ') + (s > 0 ? '+' : '') + s : '') + (rot.includes(k) ? '' : ' · ' + Lx('döngü dışı', 'out of rotation')) + '</small>') + '</div>' +
      '<div class="ui21-b">' + (k === 'klasik' ? '' : '<button class="icon-btn sm" data-act="ui21-vote" data-k="' + k + '" data-v="1" aria-label="' + Lx('Beğendim', 'Like') + '">👍</button><button class="icon-btn sm" data-act="ui21-vote" data-k="' + k + '" data-v="-1" aria-label="' + Lx('Beğenmedim', 'Dislike') + '">👎</button>') +
      '<button class="icon-btn sm' + (pin ? ' on' : '') + '" data-act="ui21-pin" data-k="' + k + '" aria-label="' + Lx('Sabitle', 'Pin') + '">' + icon('pin', 'sm') + '</button></div></div>'; };
  const best = UI21_K.slice().sort((a, b) => (sc[b] || 0) - (sc[a] || 0))[0];
  openSheet(sheetHead(Lx('Arayüz', 'Look')) + '<div class="sheet-body ui21-sh">' +
    '<div class="seg"><button class="' + (mode === 'auto' ? 'on' : '') + '" data-act="ui21-auto">' + Lx('Her gün değişsin', 'Change daily') + '</button><button class="' + (mode !== 'auto' ? 'on' : '') + '" data-act="ui21-pin" data-k="' + cur + '">' + Lx('Sabit: ', 'Pinned: ') + esc(ui21Name(mode !== 'auto' ? mode : cur)) + '</button></div>' +
    '<p class="muted sm">' + (mode === 'auto' ? Lx('Her sabah beş arayüzden biri gelir; beşi de beş günde bir kez döner. Bir kutuya dokunup bugün için deneyebilir, 👍/👎 ile puanlayabilirsin. İki kez 👎 alan döngüden çıkar.', 'Each morning one of five looks arrives. Tap a card to try it today; rate with 👍/👎. Two 👎 take it out of rotation.') : Lx('Sabitlenmiş arayüz her gün aynı kalır.', 'A pinned look stays every day.')) +
    ((sc[best] || 0) > 0 ? ' ' + Lx('Şimdilik önde: ', 'Leading so far: ') + '<b>' + esc(ui21Name(best)) + '</b>.' : '') + '</p>' +
    '<div class="ui21-l">' + UI21_K.map(card).join('') + card('klasik') + '</div></div>');
}
async function ui21SetMode(m) { const st = settings(); st.ui21 = m; await save(st, { silent: true }); lsSet('pusula.ui21t', 'null'); applyTheme(); render(); }
Object.assign(ACTIONS, {
  'ui21': () => ui21Open(),
  'ui21-try': el => { const k = el.dataset.k, st = settings(); if ((st.ui21 || 'auto') !== 'auto') { ui21SetMode(k).then(ui21Open); return; } lsSet('pusula.ui21t', JSON.stringify({ d: today(), k })); applyTheme(); render(); ui21Open(); },
  'ui21-auto': () => ui21SetMode('auto').then(() => { ui21Open(); toast(Lx('Bugünün arayüzü: ', 'Today’s look: ') + ui21Name(ui21Cur())); }),
  'ui21-pin': el => { const k = el.dataset.k; ui21SetMode(settings().ui21 === k ? 'auto' : k).then(() => { ui21Open(); toast(settings().ui21 === 'auto' ? Lx('Her gün değişecek', 'Changes daily') : ui21Name(k) + Lx(' sabitlendi', ' pinned')); }); },
  'ui21-vote': async el => { const st = settings(), k = el.dataset.k, v = +el.dataset.v; st.ui21s = Object.assign({}, st.ui21s || {}); st.ui21s[k] = Math.max(-3, Math.min(9, (st.ui21s[k] || 0) + v)); await save(st, { silent: true }); ui21Open(); toast(ui21Name(k) + ': ' + (st.ui21s[k] > 0 ? '+' : '') + st.ui21s[k] + (st.ui21s[k] <= -2 ? Lx(' · döngüden çıktı', ' · out of rotation') : '')); }
});
// günün ilk açılışında arayüzü tanıt (şaşırtma payı)
document.addEventListener('DOMContentLoaded', () => setTimeout(() => {
  try { ui21Mark(); const st = settings(), t0 = today(); if ((st.ui21 || 'auto') !== 'auto' || lsGet('pusula.ui21hi', '') === t0) return; lsSet('pusula.ui21hi', t0);
    const k = ui21Cur(); toast(Lx('Bugünün arayüzü: ', 'Today’s look: ') + ui21Name(k), { label: Lx('Değiştir', 'Change'), fn: () => ui21Open() }, 6000);
  } catch (e) { /* sessiz */ }
}, 4200));

/* ===================== 2) Katlanır başlıklar ===================== */
const C21_RUN = '.set-sub,.section-title,.ag-sec,.g20-sh,.t4-head,.c21s';
const C21_HD = '.otd-h,.ag-dh,.card-head,.wg16-h,.wk-head,.c21-hd';
const C21_STOP = '.tip,.plan-seg,.ag-top,.search,.ag-strip,.note-new,.note-bar,.ed18-h,.pen-edit,.ag-more,details,.v2-hero,.fresh-back,.qn18,.ds18,.wk20,.mn15-tip,.tool-grid,.qc16';
const C21_LIM = { today: 12, agenda: 5, pencere: 3, menu: 4, tools: 9, games: 9, info: 9, mail: 9, settings: 3 };
// başlığı olmayan uzun bloklara kısa başlık
const C21_SYN = { today: [['.tl17', ['Zaman çizgisi', 'Timeline']]], agenda: [['.cd13', ['Geri sayımlar', 'Countdowns']]],
  menu: [['.mn19', ['Kısayollar', 'Shortcuts']], ['.m5-g', ['Yenilikler', 'What’s new'], ['Kayıtlar', 'Records'], ['Düzen', 'Layout'], ['Diğer', 'More']]] };
const c21St = () => { try { return JSON.parse(lsGet('pusula.c21', '{}')) || {}; } catch (e) { return {}; } };
let C21_LAST = { page: '', keys: [] };
const c21Page = () => S.tab === 'tools' ? (S.toolsSub === 'games' ? 'games' : 'tools') : S.tab === 'settings' ? 'set-' + lsGet('pusula.setSub', 'look') : S.tab;
const c21Off = () => !!settings().c21off;
function c21Key(page, h) {
  const c = h.cloneNode(true); c.querySelectorAll('small,button,.c21t,svg').forEach(x => x.remove());
  return page + '|' + (c.textContent || '').trim().toLocaleLowerCase('tr').replace(/\d+/g, '#').replace(/\s+/g, ' ').slice(0, 36);
}
function c21Btn(k, open) { return '<button class="c21t" data-act="c21" data-k="' + esc(k) + '" aria-expanded="' + open + '" aria-label="' + esc(open ? Lx('Daralt', 'Collapse') : Lx('Aç', 'Expand')) + '">' + icon('chev21', 'sm') + '</button>'; }
function c21Transform(html) {
  const page = c21Page(), base = page.startsWith('set-') ? 'settings' : page, st = c21St(), keys = [], lim = C21_LIM[base] || 6;
  const tpl = document.createElement('template'); tpl.innerHTML = html; let idx = 0;
  const decide = (k, el) => { if (k in st) return !!st[k]; const d = el.getAttribute('data-c21d'); if (d != null) return d === '1'; if (el.matches('.ag-dh.today,.ag-sec.danger,.t4-head,.sg21')) return true; return idx < lim; };
  const flow = (box, depth) => {
    let cur = null, syn = {};
    [...box.children].forEach(e => {
      if (depth === 0 && e.matches('.pen,.m6,.s4')) { cur = null; flow(e, 1); return; }
      const sy = (C21_SYN[base] || []).find(x => e.matches(x[0]));
      if (sy) { const n = syn[sy[0]] = (syn[sy[0]] || 0) + 1, lb = sy[Math.min(n, sy.length - 1)]; const h = document.createElement('div'); h.className = 'c21s'; h.textContent = Lx(lb[0], lb[1]); e.before(h); cur = null; mkRun(h); }
      if (e.matches(C21_RUN)) { mkRun(e); return; }
      const hd = e.firstElementChild;
      if (hd && hd.matches(C21_HD) && !e.matches('.c21-no')) { cur = null; const k = c21Key(page, hd), open = decide(k, hd.matches('.ag-dh.today') ? hd : e); idx++; keys.push(k);
        e.classList.add('c21-box'); if (!open) e.classList.add('c21-off'); hd.setAttribute('data-c21k', k); hd.insertAdjacentHTML('beforeend', c21Btn(k, open)); return; }
      if (e.matches(C21_STOP) || (depth > 0 && e.matches('details'))) { cur = null; return; }
      if (cur) { e.classList.add('c21-m'); if (!cur.open) e.classList.add('c21-x'); }
    });
    function mkRun(h) { const k = c21Key(page, h), open = decide(k, h); idx++; keys.push(k); h.setAttribute('data-c21k', k); h.classList.add('c21-rh'); if (!open) h.classList.add('c21-cl'); h.insertAdjacentHTML('beforeend', c21Btn(k, open)); cur = { open }; }
  };
  flow(tpl.content, 0);
  C21_LAST = { page, keys };
  return tpl.innerHTML;
}
function c21Skip() { return c21Off() || (S.tab === 'settings' && (S.setQ || '').trim().length >= 2) || (S.tab === 'agenda' && (S.agQ || '').trim()) || !['today', 'agenda', 'pencere', 'menu', 'settings', 'tools', 'info', 'mail'].includes(S.tab); }
(function () {
  const ds = domSet;
  window.domSet = function (el, html) { if (el && el.id === 'view' && typeof html === 'string' && !c21Skip()) { try { html = c21Transform(html); } catch (e) { console.warn('c21', e); } } else if (el && el.id === 'view') C21_LAST = { page: c21Page(), keys: [] }; return ds.call(this, el, html); };
})();
function c21Set(keys, open) { const st = c21St(); keys.forEach(k => { st[k] = open ? 1 : 0; }); lsSet('pusula.c21', JSON.stringify(st)); }
function c21AllOpen() { const st = c21St(), v = $('#view'); return C21_LAST.keys.length && C21_LAST.keys.every(k => { const b = v && v.querySelector('[data-c21k="' + CSS.escape(k) + '"] .c21t'); return b ? b.getAttribute('aria-expanded') === 'true' : st[k] === 1; }); }
Object.assign(ACTIONS, {
  'c21': el => { const k = el.dataset.k, open = el.getAttribute('aria-expanded') === 'true'; c21Set([k], !open); render(); },
  'c21-all': () => { const o = !c21AllOpen(); c21Set(C21_LAST.keys, o); render(); },
  'c21-reset': () => { lsSet('pusula.c21', '{}'); render(); toast(Lx('Açık/kapalı başlıklar varsayılana döndü', 'Section states were reset')); }
});
document.addEventListener('click', e => { // başlığın boş yerine dokunmak da açar/kapatır
  const h = e.target.closest && e.target.closest('#view [data-c21k]'); if (!h || e.target.closest('button,a,input,select,textarea,label,[data-act],summary')) return;
  const b = h.querySelector(':scope > .c21t'); if (b) b.click();
});
(function () { // üst çubuğa "hepsini aç/kapa"
  const rn = render;
  window.render = function () {
    const r = rn.apply(this, arguments);
    try { const ta = $('#topActions'); if (ta) { const old = ta.querySelector('.c21-all'); if (old) old.remove(); const tt = ta.querySelector('.ui21-top'); if (tt) tt.remove();
      if (C21_LAST.keys.length > 1 && C21_LAST.page === c21Page()) { const all = c21AllOpen(); ta.insertAdjacentHTML('afterbegin', '<button class="icon-btn c21-all" data-act="c21-all" aria-label="' + esc(all ? Lx('Hepsini kapat', 'Collapse all') : Lx('Hepsini aç', 'Expand all')) + '" title="' + esc(all ? Lx('Hepsini kapat', 'Collapse all') : Lx('Hepsini aç', 'Expand all')) + '">' + icon(all ? 'c21c' : 'c21o') + '</button>'); }
      if (S.tab === 'today' && ui21Cur()) ta.insertAdjacentHTML('afterbegin', '<button class="icon-btn ui21-top" data-act="ui21" aria-label="' + esc(Lx('Arayüz', 'Look')) + '" title="' + esc(Lx('Arayüz: ', 'Look: ') + ui21Name(ui21Cur())) + '">' + icon('pal21') + '</button>'); }
      const qa = $('#qaBar'); if (qa) qa.querySelectorAll('.qa16-c').forEach(b => { const s = b.querySelector('span'); if (s && !b.title) { b.title = s.textContent; b.setAttribute('aria-label', s.textContent); } });
    } catch (e) { console.warn('c21 top', e); }
    return r;
  };
})();
// arayüzlerde hızlı şerit yalnız simge: ayarlanmamışsa 4 yerine 7 kısayol sığar
(function () { const qs = q16Strip; window.q16Strip = function (k) { const a = qs.apply(this, arguments); if (ui21Cur() === 'klasik' || Array.isArray((settings().qa16 || {})[k])) return a; return q16All(k).slice(0, 7); }; })();

/* ===================== 3) Analog saat ===================== */
const CK21_M = [['tasks', 'Görevler', 'Tasks'], ['day', 'Gün', 'Day'], ['week', 'Hafta', 'Week'], ['year', 'Yıl', 'Year']];
const ck21Mode = () => { const m = lsGet('pusula.ck21m', 'tasks'); return CK21_M.some(x => x[0] === m) ? m : 'tasks'; };
function ck21Frac(m, taskPct) {
  const n = new Date(), mins = n.getHours() * 60 + n.getMinutes();
  if (m === 'day') return mins / 1440;
  if (m === 'week') return (dow(today()) * 1440 + mins) / 10080;
  if (m === 'year') { const y0 = new Date(n.getFullYear(), 0, 1), y1 = new Date(n.getFullYear() + 1, 0, 1); return (n - y0) / (y1 - y0); }
  return taskPct;
}
function ck21Ang(d) { const s = d.getSeconds(), m = d.getMinutes() + s / 60, h = (d.getHours() % 12) + m / 60; return [h * 30, m * 6, s * 6]; }
function ck21Svg(big, frac, cap) {
  const C = 2 * Math.PI * 46, a = ck21Ang(new Date()), tk = [];
  for (let i = 0; i < 60; i++) { const q = i % 5 === 0, r1 = q ? 34.5 : 37, rad = i * Math.PI / 30; tk.push('<line class="' + (q ? 'q' : 'm') + '" x1="' + (50 + Math.sin(rad) * r1).toFixed(2) + '" y1="' + (50 - Math.cos(rad) * r1).toFixed(2) + '" x2="' + (50 + Math.sin(rad) * 39).toFixed(2) + '" y2="' + (50 - Math.cos(rad) * 39).toFixed(2) + '"/>'); }
  const num = [[12, 50, 26.5], [3, 75, 53.5], [6, 50, 80], [9, 25, 53.5]].map(x => '<text x="' + x[1] + '" y="' + x[2] + '">' + x[0] + '</text>').join('');
  return '<svg class="ck21-s" viewBox="0 0 100 100" aria-hidden="true"><circle class="ck21-tr" cx="50" cy="50" r="46"/><circle class="ck21-ar" cx="50" cy="50" r="46" stroke-dasharray="' + (Math.max(0, Math.min(1, frac)) * C).toFixed(1) + ' ' + C.toFixed(1) + '"/>' +
    '<circle class="ck21-f" cx="50" cy="50" r="41"/><g class="ck21-t">' + tk.join('') + '</g><g class="ck21-n">' + num + '</g>' + (cap ? '<text class="ck21-cap" x="50" y="66">' + esc(cap) + '</text>' : '') +
    '<line class="ck21-h" x1="50" y1="53" x2="50" y2="29" style="transform:rotate(' + a[0] + 'deg)"/><line class="ck21-mi" x1="50" y1="54" x2="50" y2="17" style="transform:rotate(' + a[1] + 'deg)"/>' +
    '<line class="ck21-se" x1="50" y1="57" x2="50" y2="14" style="transform:rotate(' + a[2] + 'deg)"/><circle class="ck21-c" cx="50" cy="50" r="2.6"/></svg>';
}
function ck21Cap(m, taskPct, hasTasks) {
  const n = new Date(), hh = n.getHours(), mm = n.getMinutes();
  if (hh === mm || (hh === 12 && mm === 34) || (hh % 12 === 11 && mm === 11)) return '✦';
  if (m === 'tasks') return hasTasks ? Math.round(taskPct * 100) + '%' : '✓';
  return Math.round(ck21Frac(m) * 100) + '%';
}
function ck21Html(taskPct, hasTasks) {
  const m = ck21Mode(), lbl = CK21_M.find(x => x[0] === m);
  return '<button class="ck21" id="ck21" data-act="ck21-open" data-p="' + taskPct + '" data-t="' + (hasTasks ? 1 : 0) + '" aria-label="' + esc(Lx('Saat · ', 'Clock · ') + Lx(lbl[1], lbl[2])) + '">' + ck21Svg(false, ck21Frac(m, taskPct), ck21Cap(m, taskPct, hasTasks)) + '<small>' + Lx(lbl[1], lbl[2]) + '</small></button>';
}
(function () {
  const vt = viewToday;
  window.viewToday = function () {
    const h = vt.apply(this, arguments); if (settings().ck21off) return h;
    return h.replace(/<div class="vh-ring">[\s\S]*?<div class="vh-pct"><span>([\s\S]*?)<\/span><\/div><\/div>/, (all, inner) => { const m = /^(\d+)<small>%/.exec(inner); return ck21Html(m ? +m[1] / 100 : 1, !!m); });
  };
})();
const CK21_Z = [['Europe/Istanbul', 'İstanbul'], ['Europe/London', 'Londra'], ['America/New_York', 'New York'], ['Asia/Tokyo', 'Tokyo']];
function ck21Open() {
  const m = ck21Mode(), b = $('#ck21'), p = b ? +b.dataset.p : 1, ht = b ? b.dataset.t === '1' : false;
  const n = new Date(), endDay = 1440 - (n.getHours() * 60 + n.getMinutes()), z = CK21_Z.map(x => { let t = ''; try { t = n.toLocaleTimeString(TR, { hour: '2-digit', minute: '2-digit', timeZone: x[0] }); } catch (e) { t = '—'; } return '<div class="ck21-z"><span>' + esc(Lx(x[1], x[1].replace('Londra', 'London'))) + '</span><b>' + t + '</b></div>'; }).join('');
  openSheet(sheetHead(Lx('Saat', 'Clock')) + '<div class="sheet-body ck21-sh"><div class="ck21 big" id="ck21b">' + ck21Svg(true, ck21Frac(m, p), ck21Cap(m, p, ht)) + '</div>' +
    '<div class="ck21-dig" id="ck21d">' + n.toLocaleTimeString(TR, { hour: '2-digit', minute: '2-digit', second: '2-digit' }) + '</div>' +
    '<p class="muted sm c">' + Lx('Günün bitmesine ' + m2hm(endDay) + ' var · yılın %' + Math.round(ck21Frac('year') * 100) + '’i geride', m2hm(endDay) + ' left today · ' + Math.round(ck21Frac('year') * 100) + '% of the year gone') + '</p>' +
    '<div class="set-sub">' + Lx('Dış halka neyi göstersin?', 'Outer ring shows') + '</div><div class="seg">' + CK21_M.map(x => '<button class="' + (x[0] === m ? 'on' : '') + '" data-act="ck21-m" data-k="' + x[0] + '">' + Lx(x[1], x[2]) + '</button>').join('') + '</div>' +
    '<div class="set-sub">' + Lx('Dünya saatleri', 'World clocks') + '</div><div class="ck21-zs">' + z + '</div>' +
    '<p class="muted sm">' + Lx('İpucu: saat 11:11, 12:34 ya da saatle dakikanın aynı olduğu anlarda kadranda küçük bir yıldız belirir.', 'Tip: at 11:11, 12:34 or when hour equals minute a small star appears.') + '</p>' +
    '<button class="link sm" data-act="ck21-off">' + Lx('Saati gizle, eski halkaya dön', 'Hide the clock') + '</button></div>');
}
Object.assign(ACTIONS, {
  'ck21-open': () => ck21Open(),
  'ck21-m': el => { lsSet('pusula.ck21m', el.dataset.k); render(); ck21Open(); },
  'ck21-off': async () => { const st = settings(); st.ck21off = 1; await save(st, { silent: true }); closeSheet(); render(); toast(Lx('Saat gizlendi', 'Clock hidden'), { label: Lx('Geri al', 'Undo'), fn: async () => { const s = settings(); delete s.ck21off; await save(s, { silent: true }); render(); } }); }
});
setInterval(() => {
  if (document.hidden) return; const n = new Date(), a = ck21Ang(n);
  document.querySelectorAll('.ck21-s').forEach(s => { const h = s.querySelector('.ck21-h'), mi = s.querySelector('.ck21-mi'), se = s.querySelector('.ck21-se'); if (h) h.style.transform = 'rotate(' + a[0] + 'deg)'; if (mi) mi.style.transform = 'rotate(' + a[1] + 'deg)'; if (se) se.style.transform = 'rotate(' + a[2] + 'deg)'; });
  const d = $('#ck21d'); if (d) d.textContent = n.toLocaleTimeString(TR, { hour: '2-digit', minute: '2-digit', second: '2-digit' });
  if (n.getSeconds() === 0 && S.tab === 'today' && !$('#sheetRoot.open') && $('#ck21')) render(); // dakikada bir halka ve yazı
  if (n.getSeconds() === 0) { const hh = n.getHours(), mm = n.getMinutes(), k = 'pusula.ck21w'; if ((hh === mm || (hh % 12 === 11 && mm === 11)) && lsGet(k, '') !== today() + hh) { lsSet(k, today() + hh); toast(String(hh).padStart(2, '0') + ':' + String(mm).padStart(2, '0') + ' — ' + Lx('bir dilek tut ✦', 'make a wish ✦'), null, 5000); } }
}, 1000);

/* ===================== 4) Bölüm adları: ad paketleri ===================== */
const NM21_K = ['today', 'pencere', 'agenda', 'info', 'mail', 'tools', 'menu', 'settings'];
const NM21 = [
  ['sade', ['Sade', 'Plain'], ['Varsayılan adlar', 'The defaults'], null],
  ['kisa', ['Tek kelime', 'One word'], ['Kısa, alt menüye sığar', 'Short, fits the bar'], ['Gün', 'Dünya', 'Takvim', 'Notlar', 'Mektup', 'Alet', 'Daha', 'Ayar']],
  ['defter', ['Defter dili', 'Notebook'], ['Kâğıt ve kalem çağrışımı', 'Paper and pen'], ['Sayfa', 'Kenar notu', 'Fihrist', 'Defter', 'Zarf', 'Çekmece', 'Dizin', 'Kalemlik']],
  ['seyir', ['Seyir', 'Voyage'], ['Pusulaya yakışan denizci adları', 'Sailor names for a compass'], ['Rota', 'Dürbün', 'Seyir', 'Harita', 'Liman', 'Güverte', 'Kamara', 'Makine']],
  ['gok', ['Gökyüzü', 'Sky'], ['Gün ışığından yıldızlara', 'From daylight to stars'], ['Güneş', 'Ufuk', 'Mevsim', 'Yıldızlar', 'Rüzgâr', 'Pusula', 'Bulut', 'Ayar']],
  ['ev', ['Ev hali', 'At home'], ['Evdeki odalar gibi', 'Like rooms at home'], ['Mutfak', 'Balkon', 'Duvar takvimi', 'Kitaplık', 'Posta kutusu', 'Alet kutusu', 'Dolap', 'Sigorta']],
  ['espri', ['Esprili', 'Witty'], ['Biraz gülümset', 'A little smile'], ['Kahve', 'Cam kenarı', 'Randevu', 'Hafıza', 'Güvercin', 'İsviçre çakısı', 'Gerisi', 'Vida']]
];
const nm21Def = k => { const t = TITLES[k]; if (!t) return k; const a = Array.isArray(t) ? t : (settings().lang === 'en' ? t.en : t.tr) || t.tr; return a[0]; };
const nm21Cur = k => ((settings().titles || {})[k]) || nm21Def(k);
const nm21Pack = () => { const t = settings().titles || {}; const p = NM21.find(x => x[3] ? NM21_K.every((k, i) => t[k] === x[3][i]) : NM21_K.every(k => !t[k])); return p ? p[0] : 'own'; };
const nm21Tabs = () => [...document.querySelectorAll('#tabbar .tab')].map(b => ({ k: b.dataset.k, svg: (b.querySelector('svg') || {}).outerHTML || '' }));
const nm21Keys = () => NM21_K.filter(k => TITLES[k] && (k === 'settings' || nm21Tabs().some(t => t.k === k)));
function nm21Bar(names) { return '<div class="nm21-bar">' + nm21Tabs().map(t => '<span>' + t.svg + '<i class="u">' + esc(names(t.k) || nm21Def(t.k)) + '</i></span>').join('') + '</div>'; }
window.openNames = function () {
  const cur = nm21Pack(), ks = nm21Keys();
  const pk = p => { const nm = k => p[3] ? p[3][NM21_K.indexOf(k)] : nm21Def(k);
    return '<button class="nm21-p' + (cur === p[0] ? ' on' : '') + '" data-act="nm21-pack" data-k="' + p[0] + '"><div class="nm21-pt"><b>' + esc(Lx(p[1][0], p[1][1])) + '</b><small>' + esc(Lx(p[2][0], p[2][1])) + '</small>' + (cur === p[0] ? icon('check', 'sm') : '') + '</div>' + nm21Bar(nm) + '</button>'; };
  const rows = ks.map(k => '<div class="nm21-r"><span class="nm21-ic">' + (((nm21Tabs().find(t => t.k === k) || {}).svg) || icon('settings', 'sm')) + '</span><input class="input slim u" data-nm21="' + k + '" value="' + esc(nm21Cur(k)) + '" maxlength="22" placeholder="' + esc(nm21Def(k)) + '" enterkeyhint="done" autocomplete="off">' +
    '<button class="icon-btn sm" data-act="nm21-dice" data-k="' + k + '" aria-label="' + esc(Lx('Rastgele ad', 'Random name')) + '">' + icon('dice21', 'sm') + '</button><button class="icon-btn sm" data-act="nm21-def" data-k="' + k + '" aria-label="' + esc(Lx('Varsayılan', 'Default')) + '">' + icon('undo', 'sm') + '</button></div>').join('');
  openSheet(sheetHead(Lx('Bölüm adları', 'Section names')) + '<div class="sheet-body nm21">' +
    '<div class="nm21-now">' + nm21Bar(nm21Cur) + '</div>' +
    '<button class="btn block nm21-sur" data-act="nm21-surprise">' + icon('dice21', 'sm') + Lx('Şaşırt beni', 'Surprise me') + '</button>' +
    '<div class="set-sub">' + Lx('Ad paketleri', 'Name packs') + '</div><div class="nm21-ps">' + NM21.map(pk).join('') + '</div>' +
    '<div class="set-sub">' + Lx('Tek tek', 'One by one') + '</div><p class="muted sm">' + Lx('Yaz ve klavyeden tamam’a bas; zar başka bir ad önerir.', 'Type and press done; the die suggests another.') + '</p><div class="nm21-rs">' + rows + '</div></div>');
};
async function nm21Apply(map, label) {
  const st = settings(), bak = Object.assign({}, st.titles || {}); st.titles = {}; NM21_K.forEach(k => { if (map[k]) st.titles[k] = map[k]; }); st.titleStyle = 'classic'; st.ironicKeep = {};
  await save(st, { silent: true }); applyTheme(); render(); openNames();
  toast(label, { label: Lx('Geri al', 'Undo'), fn: async () => { const s = settings(); s.titles = bak; await save(s, { silent: true }); applyTheme(); render(); if ($('.nm21')) openNames(); } });
}
function nm21Pool(k) { const i = NM21_K.indexOf(k), a = NM21.filter(p => p[3]).map(p => p[3][i]); (NM18[k] || []).forEach(g => g.forEach(v => a.push(v))); return [...new Set(a.filter(v => v && v !== nm21Cur(k)))]; }
Object.assign(ACTIONS, {
  'nm21-pack': el => { const p = NM21.find(x => x[0] === el.dataset.k); const map = {}; if (p[3]) NM21_K.forEach((k, i) => { map[k] = p[3][i]; }); nm21Apply(map, Lx('Ad paketi: ', 'Pack: ') + Lx(p[1][0], p[1][1])); },
  'nm21-surprise': () => { const map = {}; nm21Keys().forEach(k => { const a = nm21Pool(k); map[k] = a[Math.floor(Math.random() * a.length)]; }); nm21Apply(map, Lx('Sürpriz adlar ✦', 'Surprise names ✦')); },
  'nm21-dice': async el => { const k = el.dataset.k, i0 = $('[data-nm21="' + k + '"]'), a0 = nm21Pool(k), a1 = a0.filter(x => !i0 || x !== i0.value), a = a1.length ? a1 : a0, v = a[Math.floor(Math.random() * a.length)]; await nm18Set(k, v); render(); const i = $('[data-nm21="' + k + '"]'); if (i) i.value = v; const b = $('.nm21-now'); if (b) b.innerHTML = nm21Bar(nm21Cur); },
  'nm21-def': async el => { const k = el.dataset.k; await nm18Set(k, ''); render(); const i = $('[data-nm21="' + k + '"]'); if (i) i.value = nm21Def(k); const b = $('.nm21-now'); if (b) b.innerHTML = nm21Bar(nm21Cur); }
});
document.addEventListener('change', async e => { const k = e.target && e.target.dataset && e.target.dataset.nm21; if (!k) return; const v = e.target.value.trim(); await nm18Set(k, v && v !== nm21Def(k) ? v : ''); render(); const b = $('.nm21-now'); if (b) b.innerHTML = nm21Bar(nm21Cur); toast(Lx('Ad kaydedildi', 'Name saved')); });

/* ===================== 5) Yeni özellikler (her sayfaya 3) ===================== */
const t21 = () => today();
const doneOn = (t, d) => t.done && t.doneAt && ymd(new Date(t.doneAt)) === d;
// Bugün
function bd21Html() { // bugün bitirdiklerin + en verimli saat
  const t0 = t21(), tk = list('task').filter(t => doneOn(t, t0)), hb = list('habit').filter(h => (h.log || {})[t0]);
  const hrs = new Array(24).fill(0), since = Date.now() - 30 * 86400000; list('task').forEach(t => { if (t.done && t.doneAt > since) hrs[new Date(t.doneAt).getHours()]++; });
  const mx = Math.max(...hrs), bh = hrs.indexOf(mx);
  const best = mx >= 3 ? Lx('En verimli saatin: ' + String(bh).padStart(2, '0') + ':00–' + String(bh + 1).padStart(2, '0') + ':00 (son 30 gün, ' + mx + ' iş)', 'Your best hour: ' + bh + ':00–' + (bh + 1) + ':00 (last 30 days)') : Lx('En verimli saatin birkaç gün sonra burada görünecek', 'Your best hour will show here in a few days');
  const rows = tk.map(t => '<div class="bd21-r">' + icon('check', 'sm') + '<span class="u">' + esc(t.title) + '</span><small>' + new Date(t.doneAt).toLocaleTimeString(TR, { hour: '2-digit', minute: '2-digit' }) + '</small></div>').join('') + hb.map(h => '<div class="bd21-r">' + icon('habit', 'sm') + '<span class="u">' + esc(h.title) + '</span></div>').join('');
  return '<section class="card bd21" data-c21d="0"><div class="c21-hd"><b>' + Lx('Bugün bitirdiklerin', 'Done today') + '</b><span class="c21-n">' + (tk.length + hb.length) + '</span></div><div class="bd21-l">' + (rows || '<p class="muted sm">' + Lx('Henüz yok. İlk işi bitirince burada birikir.', 'Nothing yet.') + '</p>') + '</div><p class="muted sm bd21-b">⏱ ' + best + '</p></section>';
}
(function () {
  const vt = viewToday;
  window.viewToday = function () { const h = vt.apply(this, arguments); const i = h.indexOf('<details class="sc19'); const b = bd21Html(); return i >= 0 ? h.slice(0, i) + b + h.slice(i) : h + b; };
})();
function br21Open() {
  const at = +lsGet('pusula.br21', '0'), left = at > Date.now() ? Math.ceil((at - Date.now()) / 60000) : 0;
  openSheet(sheetHead(Lx('Mola hatırlatıcı', 'Break reminder')) + '<div class="sheet-body"><p class="muted">' + (left ? Lx(left + ' dk sonra mola zamanı.', 'Break in ' + left + ' min.') : Lx('Ne kadar sonra kalkıp biraz yürüyelim?', 'When should I remind you to take a break?')) + '</p><div class="chips">' +
    [25, 45, 60, 90].map(m => '<button class="chip" data-act="br21-set" data-m="' + m + '">' + m + ' ' + Lx('dk', 'min') + '</button>').join('') + (left ? '<button class="chip" data-act="br21-set" data-m="0">' + Lx('İptal', 'Cancel') + '</button>' : '') + '</div></div>');
}
// Ajanda
function nf21() { // sıradaki boş gün
  const busy = new Set(); list('task').forEach(t => { if (!t.done && t.due) busy.add(t.due); }); list('event').forEach(e => { if (e.date) busy.add(e.date); });
  for (let i = 1; i < 90; i++) { const d = addDays(t21(), i); if (!busy.has(d) && !(typeof eventsOn === 'function' && eventsOn(d).length)) return d; } return null;
}
function wkTxt21() {
  const out = [Lx('Önümüzdeki 7 gün', 'Next 7 days')];
  for (let i = 0; i < 7; i++) { const d = addDays(t21(), i), ev = list('event').filter(e => e.date === d).sort((a, b) => (a.start || '').localeCompare(b.start || '')), tk = list('task').filter(t => !t.done && t.due === d).sort((a, b) => (a.time || '99').localeCompare(b.time || '99'));
    if (!ev.length && !tk.length) continue; out.push('', fmtLong(d)); ev.forEach(e => out.push('• ' + (e.allDay ? '' : (e.start || '') + ' ') + e.title)); tk.forEach(t => out.push('☐ ' + (t.time ? t.time + ' ' : '') + t.title)); }
  return out.length > 1 ? out.join('\n') : '';
}
async function dice21() {
  const pool = list('task').filter(t => !t.done && !t.due); if (!pool.length) return toast(Lx('Tarihsiz iş yok', 'No undated tasks'));
  const t = pool[Math.floor(Math.random() * pool.length)]; t.due = t21(); await save(t);
  toast('🎲 ' + Lx('Bugüne geldi: ', 'Moved to today: ') + t.title, { label: Lx('Geri al', 'Undo'), fn: async () => { t.due = ''; await save(t); } }, 7000);
}
// Ufuk
function words21() {
  const since = addDays(t21(), -30), stop = new Set('ve ile bir bu şu o da de ki mi mı mu mü için gibi çok daha en ama ya ne ben sen biz siz onlar beni bana benim seni sana kadar sonra önce olan oldu var yok her hiç diye çünkü the and a to of is in it i'.split(' ')), c = {};
  const txt = []; (typeof lineAll === 'function' ? lineAll() : []).forEach(([d, v]) => { if (d >= since) txt.push(v); });
  list('note').forEach(n => { if ((n.updated || 0) > parseYmd(since).getTime()) txt.push((n.title || '') + ' ' + (n.kind === 'list' ? '' : n.body || '')); });
  txt.join(' ').toLocaleLowerCase('tr').replace(/[^a-zçğıöşüâîû\s]/g, ' ').split(/\s+/).forEach(w => { if (w.length > 2 && !stop.has(w)) c[w] = (c[w] || 0) + 1; });
  const top = Object.entries(c).sort((a, b) => b[1] - a[1]).slice(0, 36), mx = top.length ? top[0][1] : 1;
  openSheet(sheetHead(Lx('Son 30 günün kelimeleri', 'Your words, last 30 days')) + '<div class="sheet-body"><div class="wd21">' + (top.length ? top.sort(() => Math.random() - 0.5).map(([w, n]) => '<span style="font-size:' + (13 + Math.round(15 * n / mx)) + 'px;opacity:' + (0.55 + 0.45 * n / mx).toFixed(2) + '">' + esc(w) + '</span>').join('') : '<p class="muted">' + Lx('Birkaç gün “Bir satır” yazınca kelimelerin burada toplanır.', 'Write a few lines first.') + '</p>') + '</div></div>');
}
async function month21() {
  const p = parseYmd(t21()), pre = t21().slice(0, 8), mn = p.toLocaleDateString(TR, { month: 'long', year: 'numeric' });
  const ls = (typeof lineAll === 'function' ? lineAll() : []).filter(x => x[0].startsWith(pre)).sort((a, b) => a[0].localeCompare(b[0]));
  const dn = list('task').filter(t => t.done && t.doneAt && ymd(new Date(t.doneAt)).startsWith(pre)).length;
  if (!ls.length && !dn) return toast(Lx('Bu ay henüz dökülecek bir şey yok', 'Nothing to collect yet this month'));
  const body = ls.map(x => '• ' + fmtShort(x[0]) + ' — ' + x[1]).join('\n') + (dn ? '\n\n' + Lx('Bu ay biten iş: ', 'Tasks done this month: ') + dn : '');
  const n = { id: uid(), type: 'note', kind: 'text', title: Lx(mn + ' · ay özeti', mn + ' · month'), body, tags: [], created: Date.now(), updated: Date.now() };
  await save(n); toast(Lx('Bilgi’ye not olarak eklendi', 'Added to notes'), { label: Lx('Aç', 'Open'), fn: () => openNote(S.items.get(n.id) || n) });
}
function ago21() {
  const t0 = t21(), m = addDays(t0, -30), y = (+t0.slice(0, 4) - 1) + t0.slice(4), w = addDays(t0, -7);
  const one = (d, lb) => { const ln = tdGet(lineKey(d), ''), tk = list('task').filter(t => t.done && t.doneAt && ymd(new Date(t.doneAt)) === d), ev = list('event').filter(e => e.date === d);
    const bits = (ln ? '<p class="u">“' + esc(ln) + '”</p>' : '') + (tk.length ? '<p class="muted sm">✓ ' + tk.slice(0, 4).map(t => esc(t.title)).join(' · ') + '</p>' : '') + (ev.length ? '<p class="muted sm">◷ ' + ev.slice(0, 3).map(e => esc(e.title)).join(' · ') + '</p>' : '');
    return '<div class="ag21"><b>' + lb + ' <small>' + fmtLong(d) + '</small></b>' + (bits || '<p class="muted sm">' + Lx('O gün iz bırakmamışsın.', 'No trace that day.') + '</p>') + '</div>'; };
  openSheet(sheetHead(Lx('Geriye bakış', 'Looking back')) + '<div class="sheet-body">' + one(w, Lx('Bir hafta önce', 'A week ago')) + one(m, Lx('Bir ay önce', 'A month ago')) + one(y, Lx('Bir yıl önce', 'A year ago')) + '</div>');
}
// Bilgi
const notes21 = () => list('note').filter(n => !n.archived);
function rnote21() { const a = notes21(); if (!a.length) return toast(Lx('Henüz not yok', 'No notes yet')); openNote(a[Math.floor(Math.random() * a.length)]); }
async function dnote21() {
  const ttl = fmtLong(t21()), ex = list('note').find(n => n.title === ttl); if (ex) return openNote(ex);
  const n = { id: uid(), type: 'note', kind: 'text', title: ttl, body: '', tags: [], created: Date.now(), updated: Date.now() }; await save(n); openNote(S.items.get(n.id) || n);
}
function md21() {
  const a = list('note'); if (!a.length) return toast(Lx('Henüz not yok', 'No notes yet'));
  const md = a.map(n => '# ' + (n.title || Lx('Başlıksız', 'Untitled')) + '\n\n' + (n.kind === 'list' ? (n.items || []).map(i => '- [' + (i.done ? 'x' : ' ') + '] ' + (i.t || i.text || '')).join('\n') : (n.body || '')) + ((n.tags || []).length ? '\n\n' + n.tags.map(t => '#' + (tagName(t) || t)).join(' ') : '')).join('\n\n---\n\n');
  const b = new Blob([md], { type: 'text/markdown' }), u = URL.createObjectURL(b), l = document.createElement('a'); l.href = u; l.download = 'pusula-notlar-' + t21() + '.md'; document.body.appendChild(l); l.click(); l.remove(); setTimeout(() => URL.revokeObjectURL(u), 4000);
  toast(Lx(a.length + ' not .md olarak indirildi', a.length + ' notes downloaded as .md'));
}
// Posta: yazdır, okuma süresi, aynı göndericiden
(function () {
  if (typeof openMail !== 'function') return;
  const om = openMail;
  window.openMail = async function (id) {
    const r = await om.apply(this, arguments);
    try { const m = Mail.cur; if (!m || m.id !== id) return r; const acts = $('#sheetRoot .mail-acts'); if (acts && !acts.querySelector('[data-act="ml21-print"]')) acts.insertAdjacentHTML('beforeend', '<button class="mact" data-act="ml21-print">' + icon('paper', 'sm') + '<span>' + Lx('Yazdır', 'Print') + '</span></button>');
      const txt = (m.text || (m.html || '').replace(/<[^>]+>/g, ' ') || m.snippet || ''), w = txt.split(/\s+/).filter(Boolean).length, hd = $('#sheetRoot .mail-head');
      if (hd && !hd.querySelector('.ml21-rt')) hd.insertAdjacentHTML('beforeend', '<div class="muted sm ml21-rt">📖 ' + Lx('~' + Math.max(1, Math.round(w / 200)) + ' dk okuma · ' + w + ' kelime', '~' + Math.max(1, Math.round(w / 200)) + ' min read') + '</div>');
      const same = (Mail.msgs || []).filter(x => x.id !== id && x.from && m.from && x.from.email === m.from.email).slice(0, 3), body = $('#sheetRoot .mail-read');
      if (same.length && body && !body.querySelector('.ml21-same')) body.insertAdjacentHTML('beforeend', '<div class="ml21-same"><div class="set-sub">' + Lx('Bu göndericiden', 'From this sender') + '</div>' + same.map(x => '<div class="set-row click" role="button" tabindex="0" data-act="ml21-open" data-id="' + x.id + '"><div class="grow"><div class="u">' + esc(x.subject || '—') + '</div><div class="sub">' + new Date(x.date).toLocaleDateString(TR) + '</div></div>' + icon('right', 'sm') + '</div>').join('') + '</div>');
    } catch (e) { console.warn('ml21', e); }
    return r;
  };
})();
function ml21Print() {
  const m = Mail.cur; if (!m) return; const w = window.open('', '_blank'); if (!w) return toast(Lx('Açılır pencere engellendi', 'Popup blocked'));
  w.document.write('<!doctype html><meta charset="utf-8"><title>' + esc(m.subject || '') + '</title><body style="font-family:system-ui,sans-serif;max-width:720px;margin:24px auto;padding:0 16px"><h2>' + esc(m.subject || '') + '</h2><p style="color:#555">' + esc(m.from.name + ' <' + m.from.email + '>') + ' · ' + new Date(m.date).toLocaleString(TR) + '</p><hr>' + (m.html || '<pre style="white-space:pre-wrap;font:inherit">' + esc(m.text || m.snippet || '') + '</pre>') + '</body>');
  w.document.close(); setTimeout(() => { try { w.focus(); w.print(); } catch (e) { /* */ } }, 400);
}
// Araçlar
function lastTool21() { const u = toolUse(), k = Object.keys(u).sort((a, b) => (u[b].at || 0) - (u[a].at || 0))[0]; return k && TOOLS.find(x => x[0] === k) ? k : null; }
function useTool21() {
  const u = toolUse(), rows = TOOLS.map(x => [x, (u[x[0]] || {}).n || 0, (u[x[0]] || {}).at || 0]).sort((a, b) => b[1] - a[1]), mx = Math.max(1, ...rows.map(r => r[1]));
  openSheet(sheetHead(Lx('Araç kullanımın', 'Tool usage')) + '<div class="sheet-body">' + rows.map(r => '<button class="uz21" data-act="tool-open" data-k="' + r[0][0] + '"><span>' + esc(tr(r[0][1])) + '</span><i style="width:' + Math.round(100 * r[1] / mx) + '%"></i><b>' + r[1] + '</b></button>').join('') + '<p class="muted sm">' + Lx('Dokununca araç açılır.', 'Tap to open.') + '</p></div>');
}
let WL21 = null;
async function wake21() {
  if (WL21) { try { await WL21.release(); } catch (e) { /* */ } WL21 = null; document.documentElement.removeAttribute('data-wake21'); return toast(Lx('Ekran normal kapanacak', 'Screen may sleep again')); }
  if (!navigator.wakeLock) return toast(Lx('Bu tarayıcı ekranı açık tutmayı desteklemiyor', 'Not supported here'));
  try { WL21 = await navigator.wakeLock.request('screen'); document.documentElement.setAttribute('data-wake21', ''); WL21.addEventListener('release', () => { WL21 = null; document.documentElement.removeAttribute('data-wake21'); }); toast(Lx('Ekran açık kalacak (uygulama öndeyken)', 'Screen stays on while the app is open'), { label: Lx('Kapat', 'Stop'), fn: wake21 }); } catch (e) { toast(Lx('Ekran açık tutulamadı', 'Could not keep the screen on')); }
}
// Oyunlar
function lvSug21() { // son 3 oyunun hepsini aynı seviyede kazandıysan bir üstü
  const out = []; try { g8AllStats().forEach(x => { const lv = GDEF[x.g] && GDEF[x.g].lv; if (!lv) return; const cur = gLv(x.g), i = lv.findIndex(l => l[0] === cur), h = (x.s.hist || []).slice(-3);
    if (i >= 0 && i < lv.length - 1 && h.length === 3 && h.every(e => e.won)) out.push({ g: x.g, name: x.name, from: lv[i][1], to: lv[i + 1] }); }); } catch (e) { /* */ }
  return out;
}
function playDays21() { // son 12 hafta oyun günleri
  const days = {}; try { g8AllStats().forEach(x => (x.s.hist || []).forEach(h => { const d = ymd(new Date(h.t)); days[d] = (days[d] || 0) + 1; })); } catch (e) { /* */ }
  const t0 = t21(), start = addDays(t0, -dow(t0) - 77), cells = []; let n = 0;
  for (let i = 0; i < 84; i++) { const d = addDays(start, i), v = days[d] || 0; if (v) n++; cells.push('<i class="' + (d > t0 ? 'f' : v >= 4 ? 'l3' : v >= 2 ? 'l2' : v ? 'l1' : '') + '" title="' + d + ': ' + v + '"></i>'); }
  return '<div class="pd21"><div class="set-sub">' + Lx('Oyun günlerin · son 12 hafta', 'Play days · last 12 weeks') + '</div><div class="pd21-g">' + cells.join('') + '</div><p class="muted sm">' + Lx(n + ' gün oynadın', n + ' days played') + '</p></div>';
}
(function () { const os = openGStats; window.openGStats = function () { const r = os.apply(this, arguments); const b = $('#sheetRoot .st20'); if (b && !b.querySelector('.pd21')) b.insertAdjacentHTML('beforeend', playDays21()); return r; }; })();
async function recShare21() {
  const lines = [Lx('PUSULA oyun rekorlarım', 'My PUSULA game records')]; try { g8AllStats().forEach(x => { if (x.s.played) lines.push('• ' + x.name + ': ' + (typeof g8BestTxt === 'function' ? g8BestTxt(x) : '') + ' · ' + x.s.won + '/' + x.s.played); }); } catch (e) { /* */ }
  if (lines.length < 2) return toast(Lx('Henüz rekor yok', 'No records yet'));
  const t = lines.join('\n'); try { if (navigator.share) { await navigator.share({ text: t }); return; } } catch (e) { return; }
  try { await navigator.clipboard.writeText(t); toast(Lx('Panoya kopyalandı', 'Copied')); } catch (e) { toast(Lx('Kopyalanamadı', 'Could not copy')); }
}
// Menü
function recent21Html() {
  const a = [...S.items.values()].filter(i => !i.deleted && ['task', 'note', 'event', 'habit', 'goal', 'routine'].includes(i.type)).sort((x, y) => (y.created || 0) - (x.created || 0)).slice(0, 6);
  if (!a.length) return '';
  const ic = { task: 'task', note: 'note', event: 'event', habit: 'habit', goal: 'goal', routine: 'repeat' }, act = i => i.type === 'note' ? 'open-note' : i.type === 'task' ? 'edit-task' : 'go';
  return '<section class="card rc21" data-c21d="0"><div class="c21-hd"><b>' + Lx('Son eklenenler', 'Recently added') + '</b></div>' + a.map(i => '<button class="m5-row" data-act="' + act(i) + '" data-id="' + i.id + '" data-k="' + (i.type === 'event' ? 'calendar' : i.type === 'habit' ? 'habits' : i.type === 'goal' ? 'goals' : i.type === 'routine' ? 'routines' : 'today') + '">' + icon(ic[i.type], 'sm') + '<span class="m5-t u">' + esc(i.title || Lx('Başlıksız', 'Untitled')) + '</span><span class="m5-m">' + relDay(ymd(new Date(i.created || Date.now()))) + '</span></button>').join('') + '</section>';
}
(function () { const vm = viewMenu; window.viewMenu = function () { const h = vm.apply(this, arguments), i = h.indexOf('<div class="m5-g'); const r = recent21Html(); return r && i >= 0 ? h.slice(0, i) + r + h.slice(i) : h; }; })();
function blur21() { const on = lsGet('pusula.blur21', '') !== '1'; lsSet('pusula.blur21', on ? '1' : ''); document.documentElement.toggleAttribute('data-blur21', on); toast(on ? Lx('Gizlilik bulanıklığı açık · yazının üstüne basılı tutunca görünür', 'Privacy blur on · press and hold to peek') : Lx('Bulanıklık kapandı', 'Blur off')); }
document.documentElement.toggleAttribute('data-blur21', lsGet('pusula.blur21', '') === '1');
function past21() {
  const cut = Date.now() - 7 * 86400000, pool = [];
  (typeof lineAll === 'function' ? lineAll() : []).forEach(([d, v]) => { if (parseYmd(d).getTime() < cut) pool.push(['✎', fmtLong(d), v]); });
  list('task').forEach(t => { if (t.done && t.doneAt && t.doneAt < cut) pool.push(['✓', fmtLong(ymd(new Date(t.doneAt))), t.title]); });
  list('note').forEach(n => { if ((n.created || 0) < cut) pool.push(['✐', fmtLong(ymd(new Date(n.created))), n.title || (n.body || '').slice(0, 80)]); });
  if (!pool.length) return toast(Lx('Geçmiş birikince burada anılar çıkar', 'Memories appear once history builds up'));
  const x = pool[Math.floor(Math.random() * pool.length)];
  openSheet(sheetHead(Lx('Geçmişten bir an', 'A moment from the past')) + '<div class="sheet-body pa21"><div class="pa21-e">' + x[0] + '</div><p class="muted sm">' + esc(x[1]) + '</p><p class="pa21-t u">' + esc(x[2]) + '</p><button class="btn block" data-act="pa21-again">' + icon('dice21', 'sm') + Lx('Bir tane daha', 'Another') + '</button></div>');
}
// Ayarlar: dokunsal geri bildirim
document.addEventListener('click', e => { if (!settings().hap21 || !navigator.vibrate) return; const b = e.target.closest && e.target.closest('[data-act]'); if (b) try { navigator.vibrate(8); } catch (x) { /* */ } }, true);

// kısayollar hızlı şeride (yeni olanlar öne)
(function () {
  const add = (k, arr) => { const q = QA16[k]; if (!q) return; const at = q.length && q[0][0] === 'write' ? 1 : 0; q.splice(at, 0, ...arr); };
  add('today', [['brk', '☕', 'Mola hatırlat', () => br21Open()], ['look', '🎨', 'Arayüz', () => ui21Open()]]);
  add('agenda', [['nfree', '🌤', 'Sıradaki boş gün', () => { const d = nf21(); toast(d ? Lx('Sıradaki boş gün: ', 'Next free day: ') + fmtLong(d) : Lx('90 gün içinde boş gün yok', 'No free day in 90 days'), null, 6000); }],
    ['wcopy', '📋', 'Haftayı kopyala', async () => { const t = wkTxt21(); if (!t) return toast(Lx('Önümüzdeki 7 gün boş', 'The next 7 days are empty')); try { await navigator.clipboard.writeText(t); toast(Lx('7 günlük plan panoya kopyalandı', 'Copied')); } catch (e) { toast(Lx('Kopyalanamadı', 'Could not copy')); } }],
    ['dice', '🎲', 'Tarihsiz bir işi zarla', () => dice21()]]);
  add('pencere', [['words', '☁️', 'Kelimelerin', () => words21()], ['month', '🗒', 'Bu ayı nota dök', () => month21()], ['ago', '⏳', 'Geriye bakış', () => ago21()]]);
  add('info', [['rnote', '🎲', 'Rastgele not', () => rnote21()], ['dnote', '📅', 'Bugünün notu', () => dnote21()], ['md', '⬇️', 'Notları .md indir', () => md21()]]);
  add('mail', [['print', '🖨', 'Açık maili yazdır', () => ml21Print(), () => !!(typeof Mail !== 'undefined' && Mail.cur)]]);
  add('tools', [['last', '↩️', 'Son araç', () => { const k = lastTool21(); if (!k) return toast(Lx('Henüz araç açmadın', 'No tool used yet')); ACTIONS['tool-open']({ dataset: { k } }); }], ['usage', '📊', 'Araç kullanımın', () => useTool21()], ['wake', '💡', 'Ekranı açık tut', () => wake21(), () => 'wakeLock' in navigator]]);
  add('games', [['lvup', '📈', 'Seviye önerisi', () => { const s = lvSug21(); if (!s.length) return toast(Lx('Şimdilik öneri yok: aynı seviyede art arda 3 galibiyet gerekir', 'Win 3 in a row at a level first')); const x = s[0]; gLvSet(x.g, x.to[0]); toast(x.name + ': ' + x.to[1], { label: Lx('Oyna', 'Play'), fn: () => ACTIONS['game-open']({ dataset: { k: x.g } }) }); }],
    ['days', '🗓', 'Oyun günlerin', () => { openSheet(sheetHead(Lx('Oyun günlerin', 'Play days')) + '<div class="sheet-body">' + playDays21() + '</div>'); }], ['rshare', '🏆', 'Rekorlarını paylaş', () => recShare21()]]);
  add('menu', [['past', '🕰', 'Geçmişten bir an', () => past21()], ['blur', '🫥', 'Gizlilik bulanıklığı', () => blur21()], ['look', '🎨', 'Arayüz', () => ui21Open()]]);
  add('settings', [['look', '🎨', 'Arayüz', () => ui21Open()], ['names', '🏷', 'Bölüm adları', () => openNames()], ['c21r', '↕️', 'Başlıkları varsayılana döndür', () => ACTIONS['c21-reset']()]]);
})();
Object.assign(ACTIONS, {
  'br21-set': el => { const m = +el.dataset.m; closeSheet(); if (!m) { lsSet('pusula.br21', '0'); return toast(Lx('Mola hatırlatması iptal', 'Break reminder off')); } lsSet('pusula.br21', String(Date.now() + m * 60000)); toast(Lx(m + ' dk sonra mola hatırlatacağım ☕', 'I’ll remind you in ' + m + ' min ☕')); },
  'ml21-print': () => ml21Print(),
  'ml21-open': el => { closeSheet(); setTimeout(() => openMail(el.dataset.id), 80); },
  'pa21-again': () => past21()
});
setInterval(() => { const at = +lsGet('pusula.br21', '0'); if (!at || Date.now() < at) return; lsSet('pusula.br21', '0');
  toast('☕ ' + Lx('Mola zamanı: kalk, biraz yürü, su iç', 'Break time: stand up, stretch, drink water'), { label: Lx('Tekrar', 'Again'), fn: () => br21Open() }, 12000);
  try { if (navigator.vibrate) navigator.vibrate([60, 80, 60]); if (window.Notification && Notification.permission === 'granted' && document.hidden) new Notification('PUSULA', { body: Lx('Mola zamanı ☕', 'Break time ☕') }); } catch (e) { /* */ }
}, 15000);

/* ===================== 6) Sayfa önerileri: bağlama göre 3 tek dokunuş ===================== */
const SG21_FN = {};
const sg21X = () => { try { const x = JSON.parse(lsGet('pusula.sg21x', 'null')); return x && x.d === today() ? x.ids : []; } catch (e) { return []; } };
const A21 = (k, ds) => () => ACTIONS[k] && ACTIONS[k]({ dataset: ds || {}, getAttribute: () => null, closest: () => null });
const S21 = {
  today: () => { const t0 = t21(), h = new Date().getHours(), tk = list('task'), o = [];
    const od = tk.filter(t => !t.done && t.due && t.due < t0).length; if (od) o.push(['od', '⏩', Lx(od + ' gecikmiş işi bugüne al', 'Move ' + od + ' overdue to today'), Lx('Tek dokunuşla hepsi bugünde', 'All at once'), A21('ov-all-today'), 9]);
    const un = tk.filter(t => !t.done && t.due === t0 && !t.time).length; if (un >= 2 && typeof sch19Open === 'function') o.push(['un', '🧩', Lx(un + ' saatsiz işi boşluklara yerleştir', 'Fit ' + un + ' untimed tasks'), Lx('Takvimdeki boş aralıklara dağıtır', 'Into free slots'), () => sch19Open(), 7]);
    const dy = typeof dayGet === 'function' ? dayGet(t0) : null; if (!dy || dy.mood == null) o.push(['md', '🙂', Lx('Bugün nasılsın? İşaretle', 'How are you today?'), Lx('Ufuk’taki ruh hâli takvimine işlenir', 'Feeds your mood calendar'), () => { const e = $('.md18'); if (e) e.scrollIntoView({ block: 'center', behavior: 'smooth' }); }, 4]);
    if (h >= 17 && !tk.some(t => !t.done && t.due === addDays(t0, 1)) && typeof ym20Open === 'function') o.push(['ym', '🗓', Lx('Yarın boş görünüyor: planla', 'Tomorrow is empty: plan it'), Lx('Bugün yetişmeyenleri de taşıyabilirsin', 'Carry over what’s left'), () => ym20Open(), 8]);
    const hb = list('habit').filter(x => habitScheduled(x, t0) && !(x.log || {})[t0]).length; if (h >= 19 && hb) o.push(['hb', '🔁', Lx(hb + ' alışkanlık bugün işaretlenmedi', hb + ' habits not ticked today'), Lx('Gün bitmeden bak', 'Before the day ends'), A21('go', { k: 'habits' }), 6]);
    const at = +lsGet('pusula.br21', '0'); if (h >= 9 && h < 19 && !at) o.push(['br', '☕', Lx('50 dakika sonrası için mola kur', 'Set a break in 50 min'), Lx('Uzun oturuşlara küçük ara', 'A short pause helps'), () => ACTIONS['br21-set']({ dataset: { m: 50 } }), 2]);
    if (!tk.some(t => t.due === t0) && typeof pk20Open === 'function') o.push(['pk', '📦', Lx('Bugün sakin: bir iş paketi ekle', 'Quiet day: add a pack'), Lx('Hazır iş listeleri', 'Ready-made task sets'), () => pk20Open(), 3]);
    o.push(['ln', '✎', Lx('Bugüne bir satır yaz', 'Write today’s line'), Lx('Ufuk › Günlük', 'Horizon › Journal'), A21('go', { k: 'pencere' }), 1]);
    return o; },
  agenda: () => { const t0 = t21(), tk = list('task').filter(t => !t.done), o = [];
    const cnt = {}; tk.forEach(t => { if (t.due && t.due > t0 && t.due <= addDays(t0, 7)) cnt[t.due] = (cnt[t.due] || 0) + 1; }); const bz = Object.entries(cnt).sort((a, b) => b[1] - a[1])[0];
    if (bz && bz[1] >= 3 && typeof mv20Open === 'function') o.push(['bz', '⚖️', Lx(fmtLong(bz[0]) + ' yoğun (' + bz[1] + ' iş)', fmtLong(bz[0]) + ' is busy (' + bz[1] + ')'), Lx('Birkaçını başka güne taşı', 'Move a few'), () => mv20Open(), 7]);
    const nd = tk.filter(t => !t.due).length; if (nd >= 2 && typeof up18Open === 'function') o.push(['nd', '📌', Lx(nd + ' tarihsiz işe gün ver', 'Date ' + nd + ' undated tasks'), Lx('Hızlı planlama ekranı', 'Quick planner'), () => up18Open(), 6]);
    if (nd) o.push(['dc', '🎲', Lx('Tarihsiz bir işi zarla bugüne çek', 'Roll an undated task into today'), Lx('Kararsızlığa şans', 'Let chance decide'), () => dice21(), 3]);
    const pp = tk.find(t => (t.post || 0) >= 3); if (pp) o.push(['pp', '✂️', Lx('“' + pp.title + '” ' + pp.post + ' kez ertelendi', '“' + pp.title + '” was postponed ' + pp.post + '×'), Lx('Küçük parçalara böl ya da vazgeç', 'Split it or drop it'), A21('edit-task', { id: pp.id }), 8]);
    if (typeof fz16Open === 'function') o.push(['fz', '🕳', Lx('Bu hafta boş zamanını bul', 'Find free time this week'), Lx('Takvimdeki boşluklar', 'Gaps in your calendar'), () => fz16Open(), 2]);
    const nf = nf21(); if (nf) o.push(['nf', '🌤', Lx('Sıradaki boş gün: ' + fmtLong(nf), 'Next free day: ' + fmtLong(nf)), Lx('Dinlenmeye ya da büyük bir işe', 'For rest or a big task'), () => toast(fmtLong(nf)), 1]);
    return o; },
  pencere: () => { const t0 = t21(), o = [];
    if (!tdGet(lineKey(t0), '')) o.push(['ln', '✎', Lx('Bugünün satırını henüz yazmadın', 'No line for today yet'), Lx('Tek cümle yeter', 'One sentence is enough'), () => { const e = $('.jr18, .pen-c.line'); if (e) e.scrollIntoView({ block: 'start', behavior: 'smooth' }); }, 8]);
    const n = (typeof lineAll === 'function' ? lineAll() : []).length; if (n >= 5) o.push(['wd', '☁️', Lx('Son 30 günün kelimelerine bak', 'See your words of the month'), Lx(n + ' satırdan çıkarılır', 'From ' + n + ' lines'), () => words21(), 5]);
    o.push(['ag', '⏳', Lx('Bir hafta, bir ay, bir yıl önce bugün', 'A week, a month, a year ago'), Lx('Geriye kısa bir bakış', 'A quick look back'), () => ago21(), 4]);
    if (new Date().getDate() >= 25 && n) o.push(['mo', '🗒', Lx('Ay bitiyor: bu ayı nota dök', 'Month ending: save it as a note'), Lx('Satırların Bilgi’ye tek not olur', 'Your lines become one note'), () => month21(), 6]);
    return o; },
  info: () => { const a = notes21(), o = [], old = Date.now() - 90 * 86400000;
    const ol = a.filter(n => (n.updated || 0) < old && !n.pinned); if (ol.length >= 3) o.push(['ol', '🗄', Lx(ol.length + ' not 3 aydır açılmadı', ol.length + ' notes untouched for 3 months'), Lx('Birine göz at, gerekmiyorsa arşivle', 'Review or archive'), () => openNote(ol[Math.floor(Math.random() * ol.length)]), 6]);
    const dl = a.find(n => n.kind === 'list' && (n.items || []).length && (n.items || []).every(i => i.done)); if (dl) o.push(['dl', '✅', Lx('“' + (dl.title || '') + '” listesi tamamen bitti', '“' + (dl.title || '') + '” list is all done'), Lx('Aç, temizle ya da yeniden kullan', 'Clear or reuse it'), () => openNote(dl), 7]);
    const ut = a.filter(n => !(n.title || '').trim()).length; if (ut >= 2) o.push(['ut', '🏷', Lx(ut + ' başlıksız not var', ut + ' untitled notes'), Lx('Başlık aramayı kolaylaştırır', 'Titles help search'), () => openNote(a.find(n => !(n.title || '').trim())), 4]);
    o.push(['dn', '📅', Lx('Bugünün notunu aç', 'Open today’s note'), Lx('Tarihli bir sayfa, her gün bir tane', 'One dated page a day'), () => dnote21(), 3]);
    if (a.length >= 3) o.push(['rn', '🎲', Lx('Rastgele bir notu yeniden oku', 'Reread a random note'), Lx('Unuttuğun fikirler', 'Forgotten ideas'), () => rnote21(), 2]);
    return o; },
  mail: () => { const o = [];
    if (typeof Mail === 'undefined' || !Mail.on()) { o.push(['cn', '✉️', Lx('Gmail’i bağla', 'Connect Gmail'), Lx('Gelen kutusu, abonelikler, hatırlatmalar', 'Inbox, subscriptions, reminders'), A21('gm-connect'), 9]); o.push(['ex', '📤', Lx('Bağlamadan önce: neler yapılabilir?', 'What can it do?'), Lx('Okundu, arşiv, görev ve not', 'Read, archive, tasks, notes'), () => toast(Lx('Bağlayınca mailleri okuyabilir, arşivleyebilir, göreve ve nota çevirebilirsin', 'Once connected you can read, archive and turn mail into tasks')), 1]); return o; }
    if (Mail.unread > 20) o.push(['ur', '📭', Lx(Mail.unread + ' okunmamış: hepsini okundu say', Mail.unread + ' unread: mark all read'), Lx('Kutuyu sıfırla', 'Inbox zero'), A21('g15-allread'), 8]);
    if (typeof ts19Open === 'function') o.push(['ts', '👥', Lx('En çok yazanlara bak', 'See top senders'), Lx('Abonelikleri ayıklamak için', 'To prune subscriptions'), () => ts19Open(), 4]);
    const sn = tdGet('mailSnooze', {}) || {}, ns = Object.keys(sn).length; if (ns) o.push(['sn', '⏰', Lx(ns + ' ertelenmiş mail', ns + ' snoozed'), Lx('Zamanı gelince geri gelir', 'They come back on time'), () => toast(Lx(ns + ' mail ertelendi', ns + ' snoozed')), 3]);
    return o; },
  tools: () => { const o = [], k = lastTool21();
    if (k) { const t = TOOLS.find(x => x[0] === k); o.push(['lt', '↩️', Lx('Kaldığın yerden: ', 'Resume: ') + tr(t[1]), Lx('Son açtığın araç', 'Your last tool'), () => ACTIONS['tool-open']({ dataset: { k } }), 6]); }
    o.push(['pm', '⏱', Lx('25 dakikalık bir odak turu başlat', 'Start a 25-min focus'), Lx('Odak sayacı', 'Focus timer'), () => ACTIONS['tool-open']({ dataset: { k: 'pomo' } }), 4]);
    o.push(['dc', '🎲', Lx('Kararsız mısın? Karar verici', 'Undecided? Let it pick'), Lx('Zar, yazı-tura, listeden seç', 'Dice, coin, pick'), () => ACTIONS['tool-open']({ dataset: { k: 'decide' } }), 2]);
    if ('wakeLock' in navigator) o.push(['wk', '💡', Lx('Tarif ya da sayaç için ekranı açık tut', 'Keep the screen on'), Lx('Uygulama öndeyken', 'While the app is open'), () => wake21(), 1]);
    return o; },
  games: () => { const o = []; let mins = 0; try { mins = g17Time()[0]; } catch (e) { /* */ }
    const lv = lvSug21(); if (lv.length) { const x = lv[0]; o.push(['lv', '📈', Lx(x.name + ': son 3 oyunu kazandın', x.name + ': won your last 3'), Lx('Bir üst seviye: ', 'Next level: ') + x.to[1], () => { gLvSet(x.g, x.to[0]); ACTIONS['game-open']({ dataset: { k: x.g } }); }, 8]); }
    try { const G = gw19Stats(), goal = +settings().gw19 || 5; if (G.won < goal) { const hide = settings().gameHide || [], sug = GAMES.filter(g => !hide.includes(g[0]) && GDEF[g[0]]).sort((a, b) => (G.last[a[0]] || 0) - (G.last[b[0]] || 0))[0];
      if (sug) o.push(['gw', '🎯', Lx('Haftalık hedefe ' + (goal - G.won) + ' galibiyet var', (goal - G.won) + ' wins to weekly goal'), Lx('En uzun süredir oynamadığın: ', 'Least recent: ') + sug[1], () => ACTIONS['game-open']({ dataset: { k: sug[0] } }), 6]); } } catch (e) { /* */ }
    if (!mins) o.push(['ch', '🧩', Lx('Bugün henüz oynamadın: günün oyunu', 'Not played today: daily pick'), Lx('Rastgele bir oyun aç', 'Open a random game'), A21('g14-rand'), 5]);
    o.push(['pd', '🗓', Lx('Oyun günlerine bak', 'See your play days'), Lx('Son 12 hafta', 'Last 12 weeks'), () => openSheet(sheetHead(Lx('Oyun günlerin', 'Play days')) + '<div class="sheet-body">' + playDays21() + '</div>'), 2]);
    return o; },
  menu: () => { const o = [], last = +lsGet('pusula.lastExport', '0');
    if (!Drive.on() && (!last || Date.now() - last > 7 * 86400000)) o.push(['bk', '💾', Lx('Bir haftadır yedek yok', 'No backup for a week'), Lx('Dosyaya kaydet ya da paylaş', 'Save or share a file'), A21('share-backup'), 9]);
    if (typeof NEW54 !== 'undefined') o.push(['nw', '✨', Lx('6.0’da neler değişti?', 'What’s new in 6.0?'), Lx('Arayüzler, saat, katlanır başlıklar', 'Looks, clock, collapsible sections'), A21('nw13-open'), 5]);
    o.push(['pa', '🕰', Lx('Geçmişten bir an', 'A moment from the past'), Lx('Eski bir satır, iş ya da not', 'An old line, task or note'), () => past21(), 3]);
    o.push(['nm', '🏷', Lx('Bölüm adlarını değiştir', 'Rename sections'), Lx('Yeni ad paketleri', 'New name packs'), () => openNames(), 2]);
    return o; },
  settings: () => { const o = [], st = settings(), sc = st.ui21s || {}, best = UI21_K.slice().sort((a, b) => (sc[b] || 0) - (sc[a] || 0))[0];
    if (!Drive.on()) o.push(['dr', '☁️', Lx('Google Drive ile eşitle', 'Sync with Google Drive'), Lx('Verilerin cihazlar arasında taşınır', 'Data follows you across devices'), A21('drive-open'), 8]);
    if ((sc[best] || 0) >= 2 && st.ui21 !== best) o.push(['pn', '📌', Lx(ui21Name(best) + ' en sevdiğin: sabitle', ui21Name(best) + ' is your favorite: pin it'), Lx('Her gün o gelir', 'It stays every day'), A21('ui21-pin', { k: best }), 7]);
    else o.push(['ui', '🎨', Lx('Bugünün arayüzünü puanla', 'Rate today’s look'), Lx('Şu an: ', 'Now: ') + ui21Name(ui21Cur()), () => ui21Open(), 5]);
    o.push(['hp', '📳', st.hap21 ? Lx('Dokunsal geri bildirimi kapat', 'Turn haptics off') : Lx('Dokunsal geri bildirimi aç', 'Turn haptics on'), Lx('Dokunuşlarda hafif titreşim', 'A light buzz on taps'), A21('hap21'), 2]);
    return o; }
};
function sg21Html() {
  if (settings().sg21off) return ''; const page = q16Key(), g = S21[page]; if (!g) return '';
  let a = []; try { a = g().filter(Boolean); } catch (e) { console.warn('sg21', e); return ''; }
  const x = sg21X(); a = a.filter(s => !x.includes(page + ':' + s[0])).sort((p, q) => q[5] - p[5]).slice(0, 3); if (!a.length) return '';
  a.forEach(s => { SG21_FN[page + ':' + s[0]] = s[4]; });
  return '<section class="card sg21" data-c21d="1"><div class="c21-hd sg21-h">' + icon('bulb21', 'sm') + '<b>' + Lx('Öneriler', 'Suggestions') + '</b></div>' + a.map(s => '<div class="sg21-r"><button class="sg21-go" data-act="sg21-go" data-id="' + esc(page + ':' + s[0]) + '"><span class="sg21-e">' + s[1] + '</span><span class="sg21-t"><span class="u">' + esc(s[2]) + '</span><small>' + esc(s[3]) + '</small></span></button><button class="icon-btn sm sg21-x" data-act="sg21-x" data-id="' + esc(page + ':' + s[0]) + '" aria-label="' + esc(Lx('Bugün gösterme', 'Hide today')) + '">' + icon('x', 'sm') + '</button></div>').join('') + '</section>';
}
function sg21Inject(html) { // ilk ipucu/sekme/arama satırlarından sonra, içeriğin başına
  const s = sg21Html(); if (!s) return html;
  const tpl = document.createElement('template'); tpl.innerHTML = html; const kids = [...tpl.content.children];
  let at = kids.find(e => !e.matches('.tip,.plan-seg,.seg.plan-seg,.search,.set13-q,.v2-hero,.fresh-back,.r19,.r21,.ag-top,.qc16'));
  if (S.tab === 'pencere') { const p = tpl.content.querySelector('.pen'); at = p || at; }
  const w = document.createElement('template'); w.innerHTML = s; if (at) at.before(w.content); else tpl.content.appendChild(w.content);
  return tpl.innerHTML;
}
(function () { const ds = domSet; window.domSet = function (el, html) { if (el && el.id === 'view' && typeof html === 'string') { try { html = sg21Inject(html); } catch (e) { console.warn('sg21i', e); } } return ds.call(this, el, html); }; })();
Object.assign(ACTIONS, {
  'sg21-go': el => { const f = SG21_FN[el.dataset.id]; if (f) f(); },
  'sg21-x': el => { const ids = sg21X().concat(el.dataset.id); lsSet('pusula.sg21x', JSON.stringify({ d: today(), ids })); render(); toast(Lx('Bugün bu öneri gösterilmeyecek', 'Hidden for today'), { label: Lx('Geri al', 'Undo'), fn: () => { lsSet('pusula.sg21x', JSON.stringify({ d: today(), ids: ids.filter(i => i !== el.dataset.id) })); render(); } }); },
  'hap21': async () => { const st = settings(); st.hap21 = !st.hap21; await save(st, { silent: true }); render(); toast(st.hap21 ? Lx('Dokunsal geri bildirim açık', 'Haptics on') : Lx('Dokunsal geri bildirim kapalı', 'Haptics off')); },
  'sg21-tog': async () => { const st = settings(); st.sg21off = !st.sg21off; await save(st, { silent: true }); render(); },
  'c21-tog': async () => { const st = settings(); st.c21off = !st.c21off; await save(st, { silent: true }); render(); }
});

/* ===================== 7) Verileri sıfırla: yalnız düğmeyle, iki onay, 14 gün geri alınabilir ===================== */
const r21Info = () => { try { const r = JSON.parse(lsGet('pusula.r600', 'null')); return r && Date.now() < r.until ? r : null; } catch (e) { return null; } };
const r21Gone = () => [...S.items.values()].filter(i => !i.deleted && i.type !== 'settings' && i.type !== 'devnote' && !(i.type === 'tooldata' && R19_KEEP_TD(String(i.key || ''))));
function r21Ask(step) {
  const n = r21Gone().length;
  if (step === 1) return openSheet(sheetHead(Lx('Verileri sıfırla', 'Reset data')) + '<div class="sheet-body r21-sh"><p>' + Lx('İçerik ve özellikler aynı kalır; senin eklediklerin silinir: görevler, etkinlikler, notlar, alışkanlıklar, hedefler, günlük satırları, oyun verileri, beğeniler ve bölüm adları.', 'Features stay; what you added is cleared: tasks, events, notes, habits, goals, journal, game data, likes and names.') + '</p>' +
    '<p class="muted sm">' + Lx('Kalanlar: Google bağlantıların, görünüm ayarların ve arayüz seçimin. Silmeden önce tam yedek alınır; 14 gün içinde tek dokunuşla geri yükleyebilirsin.', 'Kept: Google connections, appearance and look. A full backup is taken first; restore within 14 days.') + '</p>' +
    '<div class="r21-b"><button class="btn" data-act="close-sheet">' + Lx('Vazgeç', 'Cancel') + '</button><button class="btn danger" data-act="r21-2">' + Lx('Devam', 'Continue') + '</button></div></div>');
  openSheet(sheetHead(Lx('Emin misin?', 'Are you sure?')) + '<div class="sheet-body r21-sh"><p><b>' + Lx(n + ' kayıt silinecek.', n + ' records will be removed.') + '</b> ' + Lx('Drive bağlıysa diğer cihazlarında da silinir.', 'If Drive is on, other devices follow.') + '</p><p class="muted sm">' + Lx('Yedek 14 gün Ayarlar › Google ve yedek bölümünde durur.', 'The backup stays 14 days in Settings › Data.') + '</p>' +
    '<div class="r21-b"><button class="btn" data-act="close-sheet">' + Lx('Hayır, kalsın', 'No, keep') + '</button><button class="btn danger" data-act="r21-go">' + icon('trash', 'sm') + Lx('Evet, sıfırla', 'Yes, reset') + '</button></div></div>');
}
async function r21Reset() {
  if (!migReady()) return toast(Lx('Veriler yükleniyor, biraz sonra dene', 'Still loading, try again shortly'));
  const gone = r21Gone(), st = settings();
  if (gone.length) { const data = backupData(); data.label = Lx('6.0 sıfırlaması öncesi', 'Before the 6.0 reset');
    try { await DB.setMeta('snap:r600', data); lsSet('pusula.r600', JSON.stringify({ at: Date.now(), n: gone.length, until: Date.now() + 14 * 86400000 })); lsSet('pusula.r600dis', ''); } catch (e) { return toast(Lx('Yedek alınamadı, hiçbir şey silinmedi', 'Backup failed, nothing removed')); } }
  const now = Date.now(), put = [];
  for (const it of gone) { const o = { id: it.id, type: it.type, deleted: true, created: it.created || now, updated: now, _dd: 1 }; if (it.type === 'tooldata') o.key = it.key; if (it.type === 'tag' && it.scope) o.scope = it.scope; if (it.gev) o.gev = it.gev; S.items.set(o.id, o); put.push(o); }
  if (put.length) { await DB.putMany(put); if (typeof thumbCache !== 'undefined') thumbCache.clear(); }
  st.titles = {}; st.ironicKeep = {}; st.titleStyle = 'classic'; R19_SET.forEach(k => { delete st[k]; }); delete st.ui21s;
  if (Array.isArray(st.custom) && st.custom.length) { st.custom = []; st.today = (st.today || []).filter(x => !String(x.k).startsWith('c:')); }
  st.gSalt = uid(); await save(st, { silent: true });
  ['pusula.c21', 'pusula.sg21x', 'pusula.ui21u', 'pusula.br21'].forEach(k => lsSet(k, k === 'pusula.c21' ? '{}' : ''));
  S.noteColor = ''; S.noteArch = false;
  if (typeof Cal !== 'undefined' && Cal.ready()) Cal.flushRoutines().catch(() => {});
  Drive.schedule(300); setTimeout(() => Drive.flushNow(), 600);
  closeSheet(); S.tab = 'today'; render();
  toast(Lx('Sıfırlandı · ' + gone.length + ' kayıt yedekte', 'Reset · ' + gone.length + ' records backed up'), { label: Lx('Geri yükle', 'Restore'), fn: () => r21Restore() }, 9000);
}
async function r21Restore() {
  const d = await DB.getMeta('snap:r600'); if (!d) return toast(Lx('Yedek bulunamadı', 'Backup not found'));
  await restoreSnapshot('r600');
  const st = settings(); if (!st.g510reset) { st.g510reset = 1; await save(st, { silent: true }); } // eski otomatik sıfırlama asla yeniden çalışmasın
  lsSet('pusula.r600dis', '1'); render();
}
document.addEventListener('DOMContentLoaded', () => setTimeout(async () => { try { const r = JSON.parse(lsGet('pusula.r600', 'null')); if (r && Date.now() >= r.until) { await DB.delMeta('snap:r600'); lsSet('pusula.r600', 'null'); } } catch (e) { /* */ } }, 9500));
(function () {
  const vt = viewToday;
  window.viewToday = function () {
    const h = vt.apply(this, arguments), r = r21Info(); if (!r || lsGet('pusula.r600dis', '') || Date.now() - r.at > 7 * 86400000) return h;
    return '<section class="card fresh-back r21"><div class="fb-t">' + icon('undo', 'sm') + '<b>' + Lx('Veriler sıfırlandı', 'Your data was reset') + '</b></div><p>' + Lx('Yedekte ' + r.n + ' kayıt var. Geri yüklersen her şey sıfırlamadan önceki hâline döner.', 'The backup has ' + r.n + ' records.') + '</p>' +
      '<div class="fb-b"><button class="btn primary" data-act="r21-restore">' + Lx('Geri yükle', 'Restore') + '</button><button class="btn" data-act="r21-dis">' + Lx('Tamam', 'OK') + '</button></div></section>' + h;
  };
})();
Object.assign(ACTIONS, {
  'r21-1': () => r21Ask(1), 'r21-2': () => r21Ask(2), 'r21-go': () => r21Reset(), 'r21-restore': () => r21Restore(),
  'r21-dis': () => { lsSet('pusula.r600dis', '1'); render(); toast(Lx('Yedek 14 gün Ayarlar’da duruyor', 'The backup stays in Settings for 14 days')); }
});

/* ===================== 8) Ayarlar satırları ===================== */
(function () {
  const vs = viewSettings;
  window.viewSettings = function () {
    const h = vs.apply(this, arguments); if (S.tab !== 'settings' || (S.setQ || '').trim().length >= 2) return h;
    const sub = lsGet('pusula.setSub', 'look'), st = settings(), sw = (act, on) => '<button class="switch ' + (on ? 'on' : '') + '" data-act="' + act + '" role="switch" aria-checked="' + !!on + '"><i></i></button>';
    const i0 = h.indexOf('<div class="s4">'); if (i0 < 0) return h; const at = i0 + '<div class="s4">'.length;
    let add = '';
    if (sub === 'look') { const cur = ui21Cur(), mode = st.ui21 || 'auto';
      add = '<div class="set-sub">' + Lx('Arayüz', 'Look') + '</div><div class="ui21-strip">' + UI21_K.concat('klasik').map(k => '<button class="ui21-sc' + (k === cur ? ' on' : '') + '" data-act="ui21-try" data-k="' + k + '">' + ui21Mini(k) + '<span>' + esc(ui21Name(k)) + '</span>' + (mode === k ? '<i>' + icon('pin', 'xs') + '</i>' : '') + '</button>').join('') + '</div>' +
        '<div class="set-row click" role="button" tabindex="0" data-act="ui21"><div class="grow"><div>' + (mode === 'auto' ? Lx('Her gün değişiyor', 'Changes daily') : Lx('Sabit: ', 'Pinned: ') + esc(ui21Name(mode))) + '</div><div class="sub">' + Lx('Puanla, sabitle, döngüden çıkar', 'Rate, pin, remove from rotation') + (cur !== 'klasik' ? ' · ' + Lx('Renk temaları yalnız Klasik’te geçerli', 'Color themes apply in Classic only') : '') + '</div></div>' + icon('right', 'sm') + '</div>' +
        '<div class="set-row"><div class="grow"><div>' + Lx('Katlanır başlıklar', 'Collapsible sections') + '</div><div class="sub">' + Lx('Sayfalar uzamaz; üstteki çift ok hepsini açar/kapatır', 'Pages stay short; the double arrow toggles all') + '</div></div>' + sw('c21-tog', !st.c21off) + '</div>' +
        '<div class="set-row click" role="button" tabindex="0" data-act="c21-reset"><div class="grow"><div>' + Lx('Başlık durumlarını sıfırla', 'Reset section states') + '</div><div class="sub">' + Lx('Hangi başlık açık, hangisi kapalı: varsayılana döner', 'Back to defaults') + '</div></div>' + icon('undo', 'sm') + '</div>' +
        '<div class="set-row"><div class="grow"><div>' + Lx('Analog saat', 'Analog clock') + '</div><div class="sub">' + Lx('Bugün’de, dış halkası ilerlemeni gösterir', 'On Today, its ring shows progress') + '</div></div>' + sw('ck21-tog', !st.ck21off) + '</div>';
    } else if (sub === 'use') {
      add = '<div class="set-row"><div class="grow"><div>' + Lx('Öneri kartları', 'Suggestion cards') + '</div><div class="sub">' + Lx('Her sayfanın başında duruma göre 3 tek dokunuşluk öneri', '3 one-tap suggestions on each page') + '</div></div>' + sw('sg21-tog', !st.sg21off) + '</div>' +
        '<div class="set-row"><div class="grow"><div>' + Lx('Dokunsal geri bildirim', 'Haptic feedback') + '</div><div class="sub">' + Lx('Düğmelere basınca hafif titreşim (destekleyen telefonlarda)', 'A light buzz on taps') + '</div></div>' + sw('hap21', !!st.hap21) + '</div>' +
        '<div class="set-row click" role="button" tabindex="0" data-act="names"><div class="grow"><div>' + Lx('Bölüm adları', 'Section names') + '</div><div class="sub">' + Lx('Ad paketleri: Seyir, Defter dili, Gökyüzü…', 'Name packs') + '</div></div>' + icon('right', 'sm') + '</div>';
    } else if (sub === 'data') { const r = r21Info();
      add = '<div class="set-sub">' + Lx('Sıfırlama', 'Reset') + '</div>' + (r ? '<div class="set-row click" role="button" tabindex="0" data-act="r21-restore"><div class="grow"><div>' + Lx('Sıfırlama yedeğini geri yükle', 'Restore the reset backup') + '</div><div class="sub">' + Lx(r.n + ' kayıt · ' + Math.max(1, Math.ceil((r.until - Date.now()) / 86400000)) + ' gün daha duracak', r.n + ' records · ' + Math.ceil((r.until - Date.now()) / 86400000) + ' days left') + '</div></div>' + icon('undo', 'sm') + '</div>' : '') +
        '<div class="set-row click danger" role="button" tabindex="0" data-act="r21-1"><div class="grow"><div>' + Lx('Verileri sıfırla', 'Reset data') + '</div><div class="sub">' + Lx('İçerik kalır, eklediklerin silinir · önce yedek, 14 gün geri alınabilir', 'Your entries are cleared · backed up, restorable for 14 days') + '</div></div>' + icon('trash', 'sm') + '</div>';
      const k = h.lastIndexOf('</div>'); return h.slice(0, k) + add + h.slice(k);
    }
    return h.slice(0, at) + add + h.slice(at);
  };
})();
ACTIONS['ck21-tog'] = async () => { const st = settings(); if (st.ck21off) delete st.ck21off; else st.ck21off = 1; await save(st, { silent: true }); render(); };
ACTIONS['pa21-again'] = () => past21();

/* ===================== sürüm notları ===================== */
HIST.unshift(['6.0', 'Beş sakin arayüz (Defter, Çizgi, Şerit, Gece, Pano) her gün biri; Klasik seçenek olarak kaldı. Tüm başlıklar katlanır, üstte hepsini aç/kapa. Bugün’de analog saat. Yeni bölüm adları sayfası ve ad paketleri. Her sayfada 3 öneri ve 3 yenilik. Ayarlar’da verileri sıfırlama düğmesi (14 gün geri alınabilir).']);
NEW54.splice(0, NEW54.length,
  ['🎨', 'Arayüz', 'Beş yeni, daha sade arayüz: Defter, Çizgi, Şerit, Gece, Pano. Her gün biri gelir; Bugün’deki palet simgesinden dene, 👍/👎 ile puanla, beğendiğini sabitle. Eski görünüm “Klasik” olarak duruyor.'],
  ['↕️', 'Katlanır başlıklar', 'Her başlık açılıp kapanır; sayfalar uzamaz. Üstteki çift ok hepsini birden açar/kapatır. Hızlı şerit artık yalnız simge.'],
  ['🕰', 'Analog saat', 'Bugün’de; dış halkası görev, gün, hafta ya da yıl ilerlemeni gösterir. Dokununca büyük saat ve dünya saatleri. Ara sıra küçük bir sürpriz.'],
  ['🏷', 'Bölüm adları', 'Yeni sayfa: ad paketleri (Seyir, Defter dili, Gökyüzü, Ev hali, Esprili, Tek kelime), “Şaşırt beni”, tek tek düzenleme.'],
  ['💡', 'Öneriler', 'Her sayfanın başında duruma göre 3 tek dokunuşluk öneri; istemediğini bugünlük gizle.'],
  ['🌅', 'Bugün', 'Bugün bitirdiklerin, en verimli saatin, mola hatırlatıcı.'],
  ['📅', 'Ajanda', 'Sıradaki boş gün, haftayı panoya kopyala, tarihsiz bir işi zarla bugüne çek.'],
  ['🔭', 'Ufuk', 'Son 30 günün kelimeleri, bu ayı nota dök, bir hafta/ay/yıl önce bugün.'],
  ['📝', 'Bilgi', 'Rastgele not, bugünün notu, tüm notları .md indir.'],
  ['✉️', 'Posta', 'Maili yazdır, okuma süresi, aynı göndericiden son mailler.'],
  ['🧮', 'Araçlar', 'Son araç, araç kullanımın, ekranı açık tut.'],
  ['🎮', 'Oyunlar', 'Seviye önerisi, oyun günlerin (12 hafta), rekorlarını paylaş.'],
  ['☰', 'Menü', 'Son eklenenler, geçmişten bir an, gizlilik bulanıklığı.'],
  ['⚙️', 'Ayarlar', 'Arayüz bölümü, başlık durumlarını sıfırla, dokunsal geri bildirim; Google ve yedek › Sıfırlama: verileri sıfırla (iki onay, önce yedek, 14 gün geri alınabilir).']);
