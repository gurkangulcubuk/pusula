/* PUSULA 7.3 — titremeyen açılış, kaldığın yerden devam, tek hesaplı oyun boyutu, geliştirilmiş beş arayüz, her sayfaya üç yenilik */

/* ===================== 1) Çizim: çubuklar yalnız değişince, yeni sayfa tek karede ===================== */
/* Neden: her çizimde alt menü üç kez baştan yazılıyor, seçili düğme her seferinde yeniden genişliyordu; sayfa geçişinde de
   eski sayfa yenisine dönüştürülüp üstüne soluklaşma geliyordu. İkisi birden "yeniden yükleniyor" gibi görünüyordu. */
const W27 = { t0: 0, first: true, depth: 0, page: '', game: null, ready: false };
const page27 = () => [S.tab, S.tab === 'plan' ? S.planSub : S.tab === 'info' ? S.infoSub : S.tab === 'tools' ? S.toolsSub : ''].join('|');
(function () {
  const ds = domSet;
  window.domSet = function (el, html) {
    if (el && el.id === 'view' && typeof html === 'string') { const k = page27(); if (k !== W27.page) { const boot = !W27.page && window.SHOWN27 === k; W27.page = k; if (!boot) el.textContent = ''; } }
    return ds.call(this, el, html);
  };
  const rn = render;
  window.render = function () {
    if (W27.depth) return rn.apply(this, arguments);
    if (W27.first && S.loaded) { W27.first = false; try { restore27(); } catch (e) { console.warn('restore27', e); } }
    const real = ['tabbar', 'topActions'].map(id => document.getElementById(id)); const box = document.createElement('div'); box.hidden = true;
    real.forEach(e => e && box.append(e.cloneNode(true))); document.body.prepend(box); W27.depth = 1; let r;
    v2Last = S.tab + '|' + (S.tab === 'plan' ? S.planSub : S.tab === 'info' ? S.infoSub : S.tab === 'money' ? S.moneySub : S.tab === 'tools' ? S.toolsSub : ''); // eski soluklaşma çalışmasın
    try { r = rn.apply(this, arguments); }
    finally {
      W27.depth = 0; box.remove();
      real.forEach((e, i) => { const n = box.children[i]; if (!e || !n) return; if (e.className !== n.className) e.className = n.className; if (e.innerHTML !== n.innerHTML) morphdom(e, n, { childrenOnly: true, onBeforeElUpdated: (a, b) => !a.isEqualNode(b) }); });
      const tb = real[0], on = tb && tb.querySelector('.tab.on'); if (on && tb.scrollWidth > tb.clientWidth + 4) tb.scrollLeft = on.offsetLeft - tb.clientWidth / 2 + on.offsetWidth / 2;
    }
    if (S.loaded && !W27.ready) { W27.ready = true; W27.t0 = Date.now(); after27(); }
    return r;
  };
})();

/* ===================== 2) Kaldığın yer: sayfa, bölüm, kaydırma, açık oyun ===================== */
const KEEP27 = () => { const v = settings().keep27; return (v == null ? 30 : +v) * 60000; };
const where27 = () => ({ t: Date.now(), d: today(), tab: S.tab, prev: S.prevTab, plan: S.planSub, info: S.infoSub, tools: S.toolsSub, set: S.setSub, ag: S.agSub, view: S.agView, sel: S.calSel, mon: S.calMonth, o: Object.assign({}, O26), in: IN26, z: { m: Z26.m, i: Z26.i }, y: Math.round(window.scrollY), g: open27() });
const open27 = () => { const w = $('#sheetRoot.open #toolBody > [id$=Wrap]'); return !w || !G15_GAMEW.includes(w.id) ? null : W27.game || (gp27 && gp27[0]) || null; };
function restore27() {
  if (/[?&]go=/.test(location.search)) return;
  const w = lsj('pusula.where', null), st = settings();
  if (w && w.d === today() && Date.now() - w.t < KEEP27() && w.tab) {
    S.tab = w.tab; S.prevTab = w.prev; if (w.plan) S.planSub = w.plan; if (w.info) S.infoSub = w.info; if (w.tools) S.toolsSub = w.tools; if (w.set) S.setSub = w.set; if (w.ag) S.agSub = w.ag; S.agView = w.view || null; if (w.sel) S.calSel = w.sel; S.calMonth = w.mon || null;
    Object.assign(O26, w.o || {}); if (w.z) { Object.assign(Z26.m, w.z.m); Object.assign(Z26.i, w.z.i); }
    if (S.tab !== 'today' && !(history.state && history.state.tab)) history.pushState({ tab: 1 }, ''); // geri tuşu uygulamadan çıkmasın, Bugün'e dönsün
    if (w.in && (ui21Cur() === 'ekran' || (S.tab === 'pencere' && in33(O26.pencere)))) { IN26 = true; try { if (!(history.state && history.state.s26)) history.pushState({ tab: 1, s26: 1 }, ''); } catch (e) { /* */ } }
    W27.back = { y: w.y || 0, g: w.g || null }; return;
  }
  let k = st.startTab || 'today'; if (k === 'last') k = lsGet('pusula.lastTab', 'today'); // eskiden önce Bugün çiziliyor, sonra seçtiğin sayfaya atlıyordu
  if (k !== 'today' && k !== 'settings' && (k === 'pencere' || k === 'menu' || navAvail(k) || NAV5.includes(k))) { S.tab = k; if (!(history.state && history.state.tab)) history.pushState({ tab: 1 }, ''); }
}
function after27() {
  const b = W27.back; W27.back = null; window.READY27 = true;
  if (b) { if (window.BOOT27 && !b.g) $('#sheetRoot').innerHTML = ''; if (Math.abs(window.scrollY - b.y) > 2) window.scrollTo(0, b.y); if (b.g && ACTIONS['game-open'] && GAMES.some(g => g[0] === b.g)) { try { const sr = $('#sheetRoot'); sr.className = ''; sr.innerHTML = ''; ACTIONS['game-open']({ dataset: { k: b.g } }); } catch (e) { console.warn('game27', e); } } }
  const R = document.documentElement; requestAnimationFrame(() => requestAnimationFrame(() => R.classList.remove('boot27')));
  if (window.TAP27) { const k = window.TAP27; window.TAP27 = null; if (k !== S.tab) ACTIONS.tab({ dataset: { k } }); }
}
/* ekranın son hâli saklanır; bir dahaki açılışta kod yüklenmeden ilk karede bu görünür (index.html) */
const fonts27 = () => { const cs = getComputedStyle(document.documentElement), fam = (cs.getPropertyValue('--font') + ',' + cs.getPropertyValue('--disp')).toLowerCase(), out = []; [...document.styleSheets].forEach(s => { let R; try { R = s.cssRules; } catch (e) { return; } [...R].forEach(r => { if (!(r instanceof CSSFontFaceRule)) return; const f = r.style.getPropertyValue('font-family').replace(/["']/g, '').toLowerCase(), u = /url\(["']?([^"')]+)/.exec(r.style.getPropertyValue('src')); if (u && fam.includes(f)) out.push(u[1]); }); }); return [...new Set(out)].slice(0, 4); };
function save27() {
  if (!W27.ready || !S.loaded || S.ink || S.noteEd) { if (S.ink || S.noteEd) lsSet('pusula.where', ''); return; }
  try {
    const R = document.documentElement, w = where27(); lsSet('pusula.where', JSON.stringify(w));
    const a = {}; [...R.attributes].forEach(x => { if (x.name !== 'class') a[x.name] = x.value; });
    const old = lsj('pusula.boot', null), st = settings(), first = !st.startTab || st.startTab === 'last' ? 'today' : st.startTab, v = $('#view').innerHTML, sh = $('#sheetRoot');
    const P = { h: v.length < 300000 ? v : '', ti: $('#pageTitle').textContent, tc: $('#pageTitle').className, ta: $('#topActions').innerHTML, tb: $('#tabbar').innerHTML, k: page27(), y: w.y, s: w.g && sh.innerHTML.length < 300000 ? sh.innerHTML : '' };
    const b = { v: VERSION, d: today(), t: w.t, keep: KEEP27(), tab: S.tab, a, cls: R.classList.contains('has-cmd') ? 'has-cmd' : '', m: ($('meta[name=theme-color]') || {}).content, sys: st.theme === 'system' || st.theme === 'auto', f: fonts27(), last: P, st: first };
    b.home = S.tab === first && !(S.tab === 'today' && IN26) ? Object.assign({}, P, { y: 0, s: '' }) : old && old.v === VERSION && old.d === b.d && old.st === first && old.a && old.a['data-ui21'] === a['data-ui21'] ? old.home : null;
    localStorage.setItem('pusula.boot', JSON.stringify(b));
  } catch (e) { try { localStorage.removeItem('pusula.boot'); } catch (x) { /* */ } }
}
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') save27(); });
window.addEventListener('pagehide', save27);
try { history.scrollRestoration = 'manual'; } catch (e) { /* */ }
(function () {
  const go = ACTIONS['game-open']; ACTIONS['game-open'] = el => { const k = el && el.dataset && el.dataset.k; gp27 = null; const r = go(el); W27.game = k || null; return r; };
  const cs = closeSheet; window.closeSheet = function () { W27.game = null; return cs.apply(this, arguments); };
  const os = openSheet; window.openSheet = function (h, o) { W27.game = null; return os.apply(this, arguments); };
})();

/* yeni sürüm: ekrandayken sayfayı yenilemez; arka plana geçince kendiliğinden kurulur, dönünce kaldığın yerdesin */
let sw27T = 0; document.addEventListener('visibilitychange', () => {
  clearTimeout(sw27T); if (document.visibilityState !== 'hidden' || !S.waitingSW) return;
  sw27T = setTimeout(() => { if (document.visibilityState === 'hidden' && S.waitingSW && !S.ink && !S.noteEd && !busy27()) { save27(); S.waitingSW.postMessage('skip'); } }, 1500);
});
const busy27 = () => { const r = $('#sheetRoot'); return (r.classList.contains('open') && !W27.game) || !!(typeof TM !== 'undefined' && TM.t && TM.t.end) || [...document.querySelectorAll('#view input:not([type=checkbox]):not([type=range]), #view textarea, #cmdIn')].some(i => document.activeElement === i && i.value); };

/* ===================== 3) Oyun boyutu: tek hesap, boyamadan önce ===================== */
/* Neden: üç ayrı küçültücü tahtayı çizimden sonra ölçüp daraltıyor, yer açılınca geri büyütmüyordu (klavye açılıp kapanınca küçük kalan oyunlar).
   Şimdi: tahta önce doğal boyunda ölçülür, sığan en büyük boy bulunur, ekran boyu değişmedikçe aynı kalır. */
window.g15Fit = window.g19Fit = window.fit20Apply = function () {};
const FT27 = new Map(), BRD27 = '.ms, .sd8, .sd, .nn-grid, .hu-grid, .tk-g, .mm-g';
let gp27 = null; (function () { const gp = gPanel; window.gPanel = function (g, lv) { gp27 = [g, lv]; return gp.apply(this, arguments); }; })();
function low27(w, st) { let b = 0; w.querySelectorAll('button, .sd-pad, .cd-pal, .cd-help, .hu-acts, .w-acts').forEach(e => { if (e.closest('#g7Panel,.g-stats') || (st && (st.compareDocumentPosition(e) & Node.DOCUMENT_POSITION_FOLLOWING))) return; const r = e.getBoundingClientRect(); if (r.height && r.bottom > b) b = r.bottom; }); return b; }
function fit27() {
  const w = $('#toolBody > [id$=Wrap]'); if (!w || !w.offsetParent) return;
  if (gp27 && G15_GAMEW.includes(w.id) && !$('#gs25') && w.querySelector('button')) strip25(gp27[0], gp27[1]); // özet satırı sonradan gelip oyunu 43 piksel itiyordu
  if (w.id === 'bkWrap' || w.id === 'wdWrap') return;
  const b = w.querySelector(BRD27), cb = b ? null : w.querySelector('.cd-board'); if (!b && !cb) return;
  const ky = [w.id, innerWidth, innerHeight, b ? String(b.className).split(' ')[0] + b.childElementCount + (b.style.cssText.replace(/max-width[^;]*;?|margin[^;]*;?/g, '')) : 'pg' + cb.childElementCount + '-' + cb.querySelectorAll('.cd-row:first-child .cd-peg, .cd-row:first-child .cd-slot').length].join('|');
  const put = v => { if (b) { b.style.maxWidth = v ? v + 'px' : ''; if (v) b.style.marginLeft = b.style.marginRight = 'auto'; } else if (v) cb.style.setProperty('--pg', v + 'px'); else cb.style.removeProperty('--pg'); };
  if (FT27.has(ky)) { const v = FT27.get(ky), cur = b ? b.style.maxWidth : cb.style.getPropertyValue('--pg'); if (cur !== (v ? v + 'px' : '')) put(v); return; }
  put(0); const st = w.querySelector('.g-stats'), sc = g15Scroller(w), top = sc === document.scrollingElement ? 0 : sc.scrollTop, lim = sc === document.scrollingElement ? innerHeight : Math.min(innerHeight, sc.getBoundingClientRect().bottom), over = () => low27(w, st) + top - (lim - 8);
  let v = 0;
  if (b) { const n = b.getBoundingClientRect().width; for (let i = 0; i < 4; i++) { const o = over(), r = b.getBoundingClientRect(); if (o <= 0 || !r.height) break; const nx = Math.max(n * 0.6, Math.floor(r.width * (r.height - o) / r.height) - 1); if (nx >= r.width - 0.5) break; v = Math.floor(nx); put(v); } }
  else {
    const peg = cb.querySelector('.cd-peg, .cd-slot'), rows = cb.querySelectorAll('.cd-row').length || 1; let cur = peg ? peg.getBoundingClientRect().width : 30; const max = Math.min(42, cur + 10), wide = () => cb.scrollWidth > cb.clientWidth + 1 || w.scrollWidth > w.clientWidth + 1 || [...cb.querySelectorAll('.cd-row')].some(r => r.scrollWidth > r.clientWidth + 1);
    for (let i = 0; i < 4; i++) { const o = over(); if (o <= 0) break; const nx = Math.max(18, Math.floor(cur - o / rows - 0.5)); if (nx >= cur) break; cur = v = nx; put(v); }
    if (!v) for (let t = Math.floor(cur) + 2; t <= max; t += 2) { put(t); if (over() > 0 || wide()) { put(v); break; } v = t; }
    while (wide() && (v || cur) > 16) { v = Math.floor((v || cur) - 1); put(v); }
  }
  FT27.set(ky, v);
}
document.addEventListener('DOMContentLoaded', () => { const r = $('#sheetRoot'); if (r) new MutationObserver(fit27).observe(r, { childList: true, subtree: true }); });
(function () { let W = innerWidth, H = innerHeight; window.addEventListener('resize', () => { const a = document.activeElement, kb = a && /INPUT|TEXTAREA/.test(a.tagName) && innerWidth === W && innerHeight < H; W = innerWidth; if (!kb) H = innerHeight; if (!kb) fit27(); }); })();
if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { FT27.clear(); fit27(); });
document.addEventListener('DOMContentLoaded', () => setTimeout(() => { if (navigator.onLine !== false && typeof wLoad === 'function') [5, 6, 4].reduce((p, L) => p.then(() => wLoad('tr', L)), Promise.resolve()).catch(() => {}); }, 6000)); // kelime listesi önceden hazır: oyunda yükleniyor yazısı çıkmasın

/* ===================== 4) Ortak: kısayol ekleme, seçenek sayfası ===================== */
Object.assign(ICONS, {
  many27: '<path d="M4 7l1.6 1.6L8.5 5.5M4 13l1.6 1.6 2.9-3.1M4 19l1.6 1.6 2.9-3.1M12 7h8M12 13h8M12 19h8"/>',
  late27: '<circle cx="10" cy="13" r="6.5"/><path d="M10 9.5V13l2.5 1.5M16.5 5H21l-3.5 4H21"/>',
  order27: '<path d="M7 4v15M7 19l-3-3M7 19l3-3M13 6h7M13 11h5M13 16h3"/>',
  week27: '<rect x="4" y="5" width="16" height="15" rx="2.5"/><path d="M4 9.5h16M9.3 9.5V20M14.7 9.5V20"/>',
  hours27: '<path d="M12 12V3.5A8.5 8.5 0 1 1 4.6 16.2z"/><path d="M8.5 4.3A8.5 8.5 0 0 0 3.6 13L9 10.5"/>',
  eyeoff27: '<path d="M4 4l16 16M9.5 6.2A9 9 0 0 1 12 5.8c6 0 9.5 6.2 9.5 6.2a16 16 0 0 1-2.7 3.4M6.3 7.8A15.500 15.500 0 0 0 2.500 12S6 18.200 12 18.200a9 9 0 0 0 3.900-.9"/>',
  again27: '<path d="M19.500 12a7.500 7.500 0 1 1-2.400-5.500M19.500 4v4h-4"/>',
  trace27: '<circle cx="5" cy="12" r="1.900"/><circle cx="12" cy="12" r="1.900"/><circle cx="19" cy="12" r="1.900"/><path d="M6.900 12h3.200M13.900 12h3.200"/>',
  box27: '<path d="M3 7h11v9H3zM14 10h4l3 3v3h-7z"/><circle cx="7.500" cy="17.500" r="1.800"/><circle cx="17" cy="17.500" r="1.800"/>',
  wait27: '<path d="M4 6h16v11H9l-5 3.500z"/><path d="M9 11.500h.01M12 11.500h.01M15 11.500h.01"/>',
  pause27: '<path d="M8.500 5.500v13M15.500 5.500v13"/>',
  table27: '<rect x="4" y="5" width="16" height="14" rx="2"/><path d="M4 10h16M4 14.500h16M10 5v14"/>',
  hand27: '<path d="M4 8h13M4 8l3.500-3.500M4 8l3.500 3.500M20 16H7M20 16l-3.500-3.500M20 16l-3.500 3.500"/>',
  num27: '<path d="M9 4L7 20M17 4l-2 16M4.500 9h16M3.500 15h16"/>'
});
const add27 = (p, at, L) => L.forEach((x, i) => { // [kimlik, simge, ad, ad (en), uzun ad, iş]
  QA16[p].push([x[0], '•', x[4], x[5]]); KS26[p].splice(at + i, 0, [x[0], x[1], x[2], x[3]]);
});
const chips27 = (act, L, cur, ex) => '<div class="chips">' + L.map(x => '<button class="chip ' + (String(cur) === String(x[0]) ? 'on' : '') + '" data-act="' + act + '" data-v="' + esc(x[0]) + '"' + (ex || '') + '>' + esc(x[1]) + '</button>').join('') + '</div>';
const sheet27 = (t, body, foot) => { const o = $('#sheetRoot.open .s27'), y = o && o.dataset.t === t ? o.scrollTop : 0; openSheet(sheetHead(esc(t)) + '<div class="sheet-body s27" data-t="' + esc(t) + '">' + body + '</div>' + (foot ? '<div class="sheet-foot">' + foot + '</div>' : '')); const n = $('#sheetRoot .s27'); if (y && n) n.scrollTop = y; };
const no27 = t => '<p class="em26">' + t + '</p>';

/* ===================== 5) Bugün: toplu bitir, geciktim, sıra ===================== */
let MN27 = null;
const mnList27 = () => list('task').filter(t => !t.done && t.due && t.due <= today()).sort((a, b) => a.due.localeCompare(b.due) || (a.time || '99').localeCompare(b.time || '99'));
function many27() {
  const L = mnList27(); if (!MN27) MN27 = new Set(); [...MN27].forEach(i => { if (!L.some(t => t.id === i)) MN27.delete(i); }); const n = MN27.size, all = n === L.length;
  if (!L.length) return sheet27(Lx('Toplu işlem', 'Several at once'), no27(Lx('Bugün bekleyen görev yok', 'No open tasks today')));
  sheet27(Lx('Toplu işlem', 'Several at once'), '<button class="mn27 h" data-act="mn27-all"><i class="' + (all ? 'on' : '') + '">' + icon('check', 'sm') + '</i><b>' + (all ? Lx('Hiçbirini seçme', 'Select none') : Lx('Hepsini seç', 'Select all')) + '</b><small>' + L.length + '</small></button>' +
    L.map(t => '<button class="mn27" data-act="mn27-t" data-id="' + t.id + '" aria-pressed="' + MN27.has(t.id) + '"><i class="' + (MN27.has(t.id) ? 'on' : '') + '">' + icon('check', 'sm') + '</i><b class="u">' + esc(t.title) + '</b><small' + (t.due < today() ? ' class="late"' : '') + '>' + (t.due < today() ? relDay(t.due) : t.time || '') + '</small></button>').join(''),
  '<div class="mn27-f">' + [['done', 'check', Lx('Bitti', 'Done')], ['1', 'later', Lx('Yarına', 'Tomorrow')], ['7', 'agenda', Lx('Haftaya', 'Next week')], ['del', 'trash', Lx('Sil', 'Delete')]].map(x => '<button class="btn' + (x[0] === 'done' ? ' primary' : '') + '" data-act="mn27-do" data-v="' + x[0] + '"' + (n ? '' : ' disabled') + '>' + icon(x[1], 'sm') + '<span>' + x[2] + '</span></button>').join('') + '</div>');
}
Object.assign(ACTIONS, {
  'mn27-t': el => { const i = el.dataset.id; MN27.has(i) ? MN27.delete(i) : MN27.add(i); many27(); },
  'mn27-all': () => { const L = mnList27(); MN27 = MN27.size === L.length ? new Set() : new Set(L.map(t => t.id)); many27(); },
  'mn27-do': async el => {
    const v = el.dataset.v, T = mnList27().filter(t => MN27.has(t.id)); if (!T.length) return; const old = T.map(t => [t, { due: t.due, post: t.post, done: t.done, doneAt: t.doneAt, deleted: false }]); MN27 = null; closeSheet();
    const tq = window.toast; if (v === 'done') { window.toast = () => {}; try { for (const t of T) await toggleTask(t.id); } finally { window.toast = tq; } } else for (const t of T) { if (v === 'del') t.deleted = true; else t.due = addDays(today(), +v); await svT25(t); }
    render();  toast(Lx(T.length + ' iş ' + ({ done: 'bitti', 1: 'yarına alındı', 7: 'haftaya alındı', del: 'silindi' })[v], T.length + ' tasks updated'), { label: tr('Geri al'), fn: async () => { for (const [t, o] of old) { Object.assign(t, o); if (o.doneAt === undefined) delete t.doneAt; await svT25(t); } render(); } }, 8000);
  }
});
/* geciktim: günün kalan saatli işlerini birlikte ileri alır */
let LT27 = 30;
function late27List() {
  const n = new Date(), now = n.getHours() * 60 + n.getMinutes(), t0 = today(), out = [];
  list('task').forEach(t => { if (!t.done && t.due === t0 && t.time && mm26(t.time) >= now - 30) out.push({ it: t, s: mm26(t.time), e: null }); });
  eventsOn(t0).forEach(e => { if (!e.allDay && e.start && !e.grp && mm26(e.start) >= now - 30) out.push({ it: e, s: mm26(e.start), e: e.end ? mm26(e.end) : null, fix: !!e.rec }); });
  return out.sort((a, b) => a.s - b.s);
}
function late27() {
  const L = late27List(), T = Lx('Geciktim', 'Running late'); if (!L.length) return sheet27(T, no27(Lx('Bugün kaydırılacak saatli iş kalmadı', 'Nothing timed left today')));
  const ok = x => !x.fix && (x.e == null ? x.s : x.e) + LT27 < 1440, n = L.filter(ok).length;
  sheet27(T, chips27('lt27', [[10, '10 dk'], [15, '15 dk'], [30, '30 dk'], [45, '45 dk'], [60, '1 sa'], [90, '1,5 sa']].map(x => [x[0], isEn() ? x[1].replace('dk', 'min').replace('sa', 'h') : x[1]]), LT27) + '<div class="lt27">' + L.map(x => '<div class="' + (ok(x) ? '' : 'no') + '"><b class="u">' + esc(x.it.title) + '</b><small>' + (x.fix ? Lx('tekrarlı, yerinde kalır', 'recurring, stays') : ok(x) ? m2hm(x.s) + ' → <em>' + m2hm(x.s + LT27) + '</em>' : Lx('gece yarısını geçer, yerinde kalır', 'past midnight, stays')) + '</small></div>').join('') + '</div>',
  '<button class="btn primary" data-act="lt27-go"' + (n ? '' : ' disabled') + '>' + Lx(n + ' işi ' + LT27 + ' dk ileri al', 'Move ' + n + ' by ' + LT27 + ' min') + '</button>');
}
Object.assign(ACTIONS, {
  'lt27': el => { LT27 = +el.dataset.v; late27(); },
  'lt27-go': async () => {
    const L = late27List().filter(x => !x.fix && (x.e == null ? x.s : x.e) + LT27 < 1440), old = L.map(x => [x.it, { time: x.it.time, start: x.it.start, end: x.it.end }]);
    for (const x of L) { if (x.it.type === 'task') x.it.time = m2hm(x.s + LT27); else { x.it.start = m2hm(x.s + LT27); if (x.e != null) x.it.end = m2hm(x.e + LT27); } await svT25(x.it); }
    closeSheet(); render(); toast(Lx(L.length + ' iş ' + LT27 + ' dk ileri alındı', L.length + ' moved'), { label: tr('Geri al'), fn: async () => { for (const [t, o] of old) { Object.keys(o).forEach(k => { if (o[k] !== undefined) t[k] = o[k]; }); await svT25(t); } render(); } }, 8000);
  }
});
/* sıra: gün akışı, kısa işler, önemliler */
const OR27 = () => [['', Lx('Gün sırası', 'By time')], ['kisa', Lx('Kısa önce', 'Short first')], ['onem', Lx('Önemli önce', 'Priority')]];
(function () {
  const f = PAGE24.today; PAGE24.today = function (c) {
    const li = c.querySelector('.t4-list'), v = lsGet('pusula.or27', '');
    if (li) { const R = [...li.querySelectorAll('.ag-row')], open = R.filter(r => !r.querySelector('.check.on'));
      const id = r => { const x = r.querySelector('[data-id]') || r; return S.items.get((r.dataset && r.dataset.id) || x.dataset.id); };
      if (v && R.length > 1) { const key = r => { const t = id(r); if (r.querySelector('.check.on')) return 1e6; if (!t || t.type === 'event') return 9e5; return v === 'kisa' ? est25(t) : -(+t.priority || 0) * 1000 + (t.due && t.due < today() ? 0 : 1); }; const S2 = R.map((r, i) => [key(r), i, r]).sort((a, b) => a[0] - b[0] || a[1] - b[1]); li.replaceChildren(...S2.map(x => x[2])); }
      if (open.length > 2 || v) li.insertAdjacentHTML('beforebegin', '<div class="or27 t4-list27">' + OR27().map(x => '<button class="' + (x[0] === v ? 'on' : '') + '" data-act="or27" data-v="' + x[0] + '">' + x[1] + '</button>').join('') + '</div>'); }
    return f.apply(this, arguments);
  };
  const t = SEC26.today; SEC26.today = function (c) { const o = c.querySelector('.or27'); if (o) o.remove(); const s = t.apply(this, arguments); if (o && s[0]) s[0].els.unshift(o); return s; };
})();
Object.assign(ACTIONS, { 'or27': el => { lsSet('pusula.or27', el.dataset.v); render(); } });
add27('today', 1, [['many', 'many27', 'Toplu', 'Several', 'Birçok işi birden bitir, ertele', () => { MN27 = null; many27(); }], ['late', 'late27', 'Geciktim', 'Late', 'Kalan saatli işleri ileri al', late27]]);
QA16.today.push(['ord', '•', 'İşleri sırala', () => { const L = OR27().map(x => x[0]), i = (L.indexOf(lsGet('pusula.or27', '')) + 1) % L.length; lsSet('pusula.or27', L[i]); if (O26.today !== 'isler') O26.today = 'isler'; render(); toast(OR27()[i][1]); }]); KS26.today.splice(4, 0, ['ord', 'order27', 'Sırala', 'Sort']);

/* ===================== 6) Ajanda: haftada sürükle, hafta şablonu, saatler nereye gitti ===================== */
let DG27 = null;
document.addEventListener('pointerdown', e => {
  const b = e.target.closest && e.target.closest('.wk26 .wg-b'); if (!b || b.disabled) return; const it = S.items.get(b.dataset.id), x = e.clientX, y = e.clientY;
  const st = { b, it, x, y, id: e.pointerId, on: false }; st.t = setTimeout(() => {
    if (DG27 !== st) return; if (!it || b.classList.contains('fl') || (it.type === 'event' && (it.rec || it.grp)) || (it.type === 'task' && (it.rec || (it.repeat && it.repeat !== 'none'))) || !['event', 'task'].includes(it.type)) { DG27 = null; st.b.dataset.nc = 1; return toast(b.classList.contains('fl') || (it && it.grp) ? Lx('Doldurduğun aralık: Doldur’dan düzenle', 'Edit it from Fill') : Lx('Bu iş buradan taşınmaz, dokunup düzenle', 'Tap to edit this one')); }
    st.on = true; const g = b.closest('.wg26'); st.g = g; st.H = parseFloat(getComputedStyle(g).getPropertyValue('--h')); st.a = +g.dataset.a * 60; st.cols = [...g.querySelectorAll('.wg-d')].map(c => [c.getBoundingClientRect(), c.dataset.d]); st.dy = y - b.getBoundingClientRect().top; st.r = b.getBoundingClientRect(); b.classList.add('dg27'); b.insertAdjacentHTML('beforeend', '<em class="dgt27"></em>'); if (navigator.vibrate) navigator.vibrate(20); mv27(st, x, y);
  }, 330); DG27 = st;
});
function mv27(st, x, y) {
  let i = st.cols.findIndex(c => x >= c[0].left && x < c[0].right); if (i < 0) { let bd = 1e9; st.cols.forEach((c, j) => { if (!c[0].width) return; const q = Math.min(Math.abs(x - c[0].left), Math.abs(x - c[0].right)); if (q < bd) { bd = q; i = j; } }); } const len = st.it.type === 'event' && st.it.end ? Math.max(15, mm26(st.it.end) - mm26(st.it.start)) : 30, top = st.g.getBoundingClientRect().top, m = Math.max(0, Math.min(1440 - len, Math.round(((y - st.dy - top) / st.H * 60 + st.a) / 15) * 15));
  st.d = st.cols[i][1]; st.m = m; st.len = len; st.b.style.transform = 'translate(' + (st.cols[i][0].left - st.cols[st.cols.findIndex(c => st.r.left >= c[0].left - 1 && st.r.left < c[0].right)][0].left) + 'px,' + (top + (m - st.a) / 60 * st.H - (st.r.top - (st.sy0 || 0))) + 'px)'; const t = st.b.querySelector('.dgt27'); if (t) t.textContent = m2hm(m);
}
document.addEventListener('pointermove', e => { const s = DG27; if (!s) return; if (!s.on) { if (Math.hypot(e.clientX - s.x, e.clientY - s.y) > 9) { clearTimeout(s.t); DG27 = null; } return; } mv27(s, e.clientX, e.clientY); });
document.addEventListener('touchmove', e => { if (DG27 && DG27.on) e.preventDefault(); }, { passive: false });
const end27 = async (e, cancel) => {
  const s = DG27; if (!s) return; clearTimeout(s.t); DG27 = null; if (!s.on) return; s.b.dataset.nc = 1; NC27 = Date.now(); const it = s.it, ev = it.type === 'event', o = ev ? { date: it.date, start: it.start, end: it.end } : { due: it.due, time: it.time }; if (cancel || (ev ? it.date === s.d && mm26(it.start) === s.m : it.due === s.d && mm26(it.time) === s.m)) return render();
  if (ev) { it.date = s.d; it.start = m2hm(s.m); if (it.end) it.end = m2hm(Math.min(1439, s.m + s.len)); } else { it.due = s.d; it.time = m2hm(s.m); } await svT25(it); render(); toast(it.title.slice(0, 30) + ': ' + relDay(s.d) + ' ' + m2hm(s.m), { label: tr('Geri al'), fn: async () => { Object.assign(it, o); await svT25(it); render(); } }, 7000);
};
let NC27 = 0; document.addEventListener('pointerup', e => end27(e)); document.addEventListener('pointercancel', e => end27(e, true));
document.addEventListener('click', e => { if (Date.now() - NC27 < 400 && e.target.closest && e.target.closest('.wk26')) { e.stopImmediatePropagation(); e.preventDefault(); } }, true);

/* haftanın saatleri */
function hrs27(ws) {
  const M = {}, add = (t, c, m, k) => { const n = t.trim(), x = M[lower(n)] = M[lower(n)] || { n, c, m: 0, k }; x.m += m; if (!x.c && c) x.c = c; };
  for (let i = 0; i < 7; i++) { const d = addDays(ws, i); eventsOn(d).concat(Cal.on() ? Cal.forDate(d) : []).forEach(e => { if (e.allDay || !e.start) return; add(e.title || Lx('Adsız', 'Untitled'), e.color, Math.max(15, (e.end ? mm26(e.end) : mm26(e.start) + 60) - mm26(e.start) + (e.end === '23:59' ? 1 : 0)), 'e'); }); list('task').forEach(t => { if (t.due === d && t.time) add(t.title, '', est25(t), 't'); }); }
  const L = Object.values(M).sort((a, b) => b.m - a.m); return { L, tot: L.reduce((a, x) => a + x.m, 0) };
}
const hm27 = m => { if (m < 60) return m + Lx(' dk', ' min'); const h = Math.round(m / 6) / 10; return h.toLocaleString(TR, { maximumFractionDigits: 1 }) + Lx(' sa', ' h'); };
function hours27(ws) {
  ws = ws || weekStart(S.calSel || today()); const R = hrs27(ws), P = hrs27(addDays(ws, -7)).tot, f = d => parseYmd(d).toLocaleDateString(TR, { day: 'numeric', month: 'short' }), mx = R.L.length ? R.L[0].m : 1, df = R.tot - P;
  sheet27(Lx('Saatlerin nereye gidiyor?', 'Where your hours go'), '<div class="cal-head hr27-h"><button class="icon-btn" data-act="hr27" data-d="' + addDays(ws, -7) + '" aria-label="' + Lx('Önceki hafta', 'Previous week') + '">' + icon('left') + '</button><b>' + f(ws) + ' – ' + f(addDays(ws, 6)) + '</b><button class="icon-btn" data-act="hr27" data-d="' + addDays(ws, 7) + '" aria-label="' + Lx('Sonraki hafta', 'Next week') + '">' + icon('right') + '</button></div>' +
    (R.L.length ? '<p class="hr27-t"><b>' + hm27(R.tot) + '</b> ' + Lx('dolu', 'planned') + (P ? ', ' + (df === 0 ? Lx('geçen haftayla aynı', 'same as last week') : Lx('geçen haftadan ' + hm27(Math.abs(df)) + (df > 0 ? ' fazla' : ' az'), hm27(Math.abs(df)) + (df > 0 ? ' more' : ' less') + ' than last week')) : '') + '</p>' + R.L.slice(0, 14).map(x => '<div class="hr27"><span><b class="u">' + esc(x.n) + '</b><em>' + hm27(x.m) + '</em></span><i><u style="width:' + Math.max(2, x.m / mx * 100).toFixed(1) + '%;background:' + esc(x.c || 'var(--accent)') + '"></u></i></div>').join('') : no27(Lx('Bu hafta saatli bir şey yok. Doldur ile bir kerede ekleyebilirsin.', 'Nothing timed this week.'))));
}
ACTIONS['hr27'] = el => hours27(el.dataset.d);
(function () {
  const vw = viewCalWeek; window.viewCalWeek = function () { const h = vw.apply(this, arguments), R = hrs27(weekStart(S.calSel || today())); return h + (R.tot ? '<button class="hr27-l" data-act="hr27" data-d="' + weekStart(S.calSel || today()) + '">' + icon('hours27', 'sm') + '<span><b>' + Lx('Haftada ' + hm27(R.tot) + ' dolu', hm27(R.tot) + ' planned') + '</b><small class="u">' + esc(R.L.slice(0, 3).map(x => x.n.slice(0, 18) + ' ' + hm27(x.m)).join(', ')) + '</small></span>' + icon('right', 'sm') + '</button>' : '') + '<p class="f-hint wk27-h">' + Lx('Bir işi basılı tutup başka saate ya da güne sürükleyebilirsin.', 'Hold an item and drag it to another time or day.') + '</p>'; };
})();
/* hafta şablonu */
const wt27 = () => (tdGet('wkTpl', []) || []).filter(x => x && x.items);
function wtMake27(ws) { const it = []; for (let i = 0; i < 7; i++) { const d = addDays(ws, i); eventsOn(d).forEach(e => { if (!e.rec && !e.grp) it.push({ w: i, k: 'e', t: e.title, s: e.allDay ? '' : e.start || '', e: e.allDay ? '' : e.end || '', c: e.color || '' }); }); list('task').forEach(t => { if (t.due === d && !t.rec && (!t.repeat || t.repeat === 'none')) it.push({ w: i, k: 't', t: t.title, s: t.time || '', p: t.priority || 0 }); }); } return it; }
function wtpl27() {
  const ws = weekStart(S.calSel || today()), n = wtMake27(ws).length, L = wt27(), nx = addDays(ws, 7), f = d => parseYmd(d).toLocaleDateString(TR, { day: 'numeric', month: 'short' });
  sheet27(Lx('Hafta şablonu', 'Week templates'), '<p class="muted sm" style="margin-top:0">' + Lx('Beğendiğin bir haftayı sakla, istediğin haftaya tek dokunuşla kur. Tekrarlı işler ve doldurduğun aralıklar zaten kendiliğinden geldiği için şablona girmez.', 'Save a week and lay it onto any other. Recurring items are left out.') + '</p>' +
    (n ? '<div class="kz-w wt27-n"><input class="kz-in27" id="wt27N" maxlength="40" placeholder="' + esc(Lx('Ad ver, ör. Yoğun hafta', 'Name, e.g. Busy week')) + '" autocomplete="off"><button class="kz-x p" data-act="wt27-s" aria-label="' + Lx('Sakla', 'Save') + '">' + icon('check', 'sm') + '</button></div><p class="f-hint">' + Lx(f(ws) + ' haftasındaki ' + n + ' iş saklanır', n + ' items of the week of ' + f(ws)) + '</p>' : no27(Lx('Seçili haftada saklanacak iş yok', 'Nothing to save this week'))) +
    L.map((t, i) => '<div class="wt27"><div><b class="u">' + esc(t.n) + '</b><small>' + Lx(t.items.length + ' iş', t.items.length + ' items') + '</small></div><button class="btn" data-act="wt27-a" data-i="' + i + '" data-d="' + ws + '">' + f(ws) + '</button><button class="btn" data-act="wt27-a" data-i="' + i + '" data-d="' + nx + '">' + f(nx) + '</button><button class="icon-btn" data-act="wt27-x" data-i="' + i + '" aria-label="' + Lx('Sil', 'Delete') + '">' + icon('trash', 'sm') + '</button></div>').join(''));
}
Object.assign(ACTIONS, {
  'wt27-s': () => { const i = $('#wt27N'), n = (i.value || '').trim(); if (!n) { i.focus(); return toast(Lx('Bir ad yaz', 'Give it a name')); } tdSet('wkTpl', wt27().concat({ n, items: wtMake27(weekStart(S.calSel || today())) }).slice(-12)); wtpl27(); toast(Lx('Şablon saklandı', 'Saved')); },
  'wt27-x': el => { const L = wt27(), x = L[+el.dataset.i]; if (!x || !ask(Lx('“' + x.n + '” şablonu silinsin mi? Takvimindeki işler kalır.', 'Delete this template?'))) return; L.splice(+el.dataset.i, 1); tdSet('wkTpl', L); wtpl27(); },
  'wt27-a': async el => {
    const t = wt27()[+el.dataset.i], ws = el.dataset.d; if (!t) return; const made = [];
    for (const x of t.items) { const d = addDays(ws, x.w), o = x.k === 'e' ? { id: uid(), type: 'event', title: x.t, date: d, allDay: !x.s, start: x.s, end: x.e, notes: '', color: x.c || '', rec: null, remind: [] } : { id: uid(), type: 'task', title: x.t, notes: '', due: d, time: x.s || null, priority: x.p || 0, repeat: 'none', rec: null, tags: [], remind: [], done: false }; await svT25(o); made.push(o); }
    S.calSel = ws < today() && addDays(ws, 6) >= today() ? today() : ws; S.calMonth = S.calSel.slice(0, 7); closeSheet(); if (S.tab !== 'agenda') navTo('agenda'); flow26('week'); open26('week'); render(); toast(Lx(made.length + ' iş haftaya kuruldu', made.length + ' items added'), { label: tr('Geri al'), fn: async () => { for (const o of made) { o.deleted = true; await svT25(o); } render(); } }, 9000);
  }
});
add27('agenda', 2, [['wtpl', 'week27', 'Şablon', 'Template', 'Haftayı şablon olarak sakla, kur', wtpl27], ['hrs', 'hours27', 'Saatler', 'Hours', 'Haftanın saatleri nereye gidiyor', () => hours27()], ['drag', 'hand27', 'Taşı', 'Move', 'Haftada sürükleyerek taşı', () => { flow26('week'); open26('week'); render(); toast(Lx('Bir işi basılı tut, sonra sürükle', 'Hold an item, then drag'), null, 5000); }]]);

/* ===================== 7) Notlar: hatırlat, gizle, listeyi baştan kullan ===================== */
const nt27 = n => (n.title || (n.kind === 'list' ? ((n.items || [])[0] || {}).t : (n.body || '').split('\n')[0]) || Lx('Adsız not', 'Untitled')).slice(0, 60);
const days27 = () => { const t = today(); return [[addDays(t, 1), Lx('Yarın', 'Tomorrow')], [addDays(t, 3), Lx('3 gün sonra', 'In 3 days')], [addDays(t, 7), Lx('Haftaya', 'Next week')], [addDays(t, 30), Lx('Bir ay sonra', 'In a month')]]; };
let LK27 = null;
function look27(id) {
  if (id) LK27 = id; const n = LK27 && S.items.get(LK27), W = list('note').filter(x => x.look).sort((a, b) => a.look.localeCompare(b.look)), T = Lx('Notu hatırlat', 'Bring a note back');
  const pick = list('note').filter(x => !x.archived).sort((a, b) => (b.updated || 0) - (a.updated || 0)).slice(0, 12);
  if (!pick.length) return sheet27(T, no27(Lx('Önce bir not yaz', 'Write a note first')));
  sheet27(T, (n ? '<div class="lk27"><b class="u">' + esc(nt27(n)) + '</b><button class="link" data-act="lk27-0">' + Lx('Başka not', 'Another note') + '</button></div>' + chips27('lk27-d', days27(), n.look) + '<div class="f-t dt"><input type="date" class="input" id="lk27D" min="' + today() + '" value="' + (n.look || addDays(today(), 1)) + '" aria-label="' + Lx('Gün', 'Day') + '"><button class="btn primary" data-act="lk27-d">' + Lx('Bu gün', 'This day') + '</button></div>' : '<p class="muted sm" style="margin-top:0">' + Lx('Seçtiğin gün, not Bugün sayfasının başında çıkar.', 'The note shows at the top of Today on that day.') + '</p>' + pick.map(x => '<button class="mn27" data-act="lk27" data-id="' + x.id + '">' + icon(x.kind === 'list' ? 'list' : x.kind === 'ink' ? 'pen' : 'note', 'sm') + '<b class="u">' + esc(x.hide ? Lx('Gizli not', 'Hidden note') : nt27(x)) + '</b><small>' + (x.look ? relDay(x.look) : '') + '</small></button>').join('')) +
    (W.length ? '<div class="set-sub">' + Lx('Bekleyenler', 'Waiting') + '</div>' + W.map(x => '<div class="wt27"><div><b class="u">' + esc(x.hide ? Lx('Gizli not', 'Hidden note') : nt27(x)) + '</b><small>' + relDay(x.look) + '</small></div><button class="icon-btn" data-act="lk27-x" data-id="' + x.id + '" aria-label="' + Lx('Kaldır', 'Remove') + '">' + icon('x', 'sm') + '</button></div>').join('') : ''));
}
const nset27 = async (id, o) => { const n = S.items.get(id); if (!n) return; Object.assign(n, o); if (S.noteEd && S.noteEd.d && S.noteEd.d.id === id) Object.assign(S.noteEd.d, o); await save(n, { silent: true }); };
Object.assign(ACTIONS, {
  'lk27': el => look27(el.dataset.id), 'lk27-0': () => { LK27 = null; look27(); },
  'lk27-d': async el => { const d = el.dataset.v || ($('#lk27D') || {}).value, n = S.items.get(LK27); if (!n || !d) return; await nset27(n.id, { look: d }); LK27 = null; closeSheet(); render(); toast(Lx('Not ' + relDay(d).toLocaleLowerCase(TR) + ' Bugün’de çıkacak', 'It will show on ' + relDay(d))); },
  'lk27-x': async el => { await nset27(el.dataset.id, { look: null }); look27(); render(); },
  'lk27-o': async el => { const n = S.items.get(el.dataset.id); if (!n) return; await nset27(n.id, { look: null }); openNote(n); toast(Lx('Bakıldı sayıldı', 'Marked as seen'), { label: Lx('Yarın yine çıksın', 'Again tomorrow'), fn: () => nset27(n.id, { look: addDays(today(), 1) }) }, 5000); },
  'hd27': async el => { const n = S.items.get(el.dataset.id); if (!n) return; await nset27(n.id, { hide: !n.hide }); hide27(); render(); },
  'ru27': async el => { const n = S.items.get(el.dataset.id); if (!n) return; const old = clone(n.items); await nset27(n.id, { items: n.items.map(i => Object.assign({}, i, { done: false })) }); reuse27(); render(); toast(Lx('Liste baştan, ' + n.items.length + ' madde', 'List reset'), { label: tr('Geri al'), fn: async () => { await nset27(n.id, { items: old }); render(); } }); }
});
const hide27 = () => { const L = list('note').filter(x => !x.archived).sort((a, b) => (b.hide ? 1 : 0) - (a.hide ? 1 : 0) || (b.updated || 0) - (a.updated || 0)); sheet27(Lx('Not gizle', 'Hide notes'), L.length ? '<p class="muted sm" style="margin-top:0">' + Lx('Gizlediğin notun yazısı listede bulanık durur, dokununca açılır. Yanından bakan okuyamaz; şifre değildir.', 'Hidden notes are blurred in the list until you open them. Not a password.') + '</p>' + L.slice(0, 40).map(x => '<div class="wt27"><div><b class="u">' + esc(nt27(x)) + '</b></div><button class="switch ' + (x.hide ? 'on' : '') + '" data-act="hd27" data-id="' + x.id + '" aria-label="' + Lx('Gizle', 'Hide') + '"></button></div>').join('') : no27(Lx('Önce bir not yaz', 'Write a note first'))); };
const reuse27 = () => { const L = list('note').filter(x => !x.archived && x.kind === 'list' && (x.items || []).length).sort((a, b) => (b.updated || 0) - (a.updated || 0)); sheet27(Lx('Listeyi baştan kullan', 'Use a list again'), L.length ? '<p class="muted sm" style="margin-top:0">' + Lx('Market, valiz gibi tekrar eden listelerde bütün işaretleri kaldırır, maddeler kalır.', 'Unticks everything, items stay.') + '</p>' + L.map(x => { const d = x.items.filter(i => i.done).length; return '<div class="wt27"><div><b class="u">' + esc(nt27(x)) + '</b><small>' + Lx(d + '/' + x.items.length + ' işaretli', d + '/' + x.items.length + ' ticked') + '</small></div><button class="btn" data-act="ru27" data-id="' + x.id + '"' + (d ? '' : ' disabled') + '>' + Lx('Baştan', 'Reset') + '</button></div>'; }).join('') : no27(Lx('Henüz listen yok', 'No lists yet'))); };
(function () {
  const hd = r => { const n = S.items.get(r.dataset.id); return !!(n && n.type === 'note' && n.hide); };
  const f = PAGE24.info; PAGE24.info = function (c) { const r = f.apply(this, arguments); c.querySelectorAll('.note-card[data-id],.wd-n[data-id],[data-act="open-note"][data-id]').forEach(e => { if (hd(e)) e.classList.add('hid27'); }); return r; };
  const q = Q25.info; Q25.info = function () { return q.apply(this, arguments).filter(c => { const n = S.items.get(String(c.id).slice(1)); return !(n && n.hide); }); };
  const h = hero24; window.hero24 = function () { const L = list('note').filter(n => n.look && n.look <= today() && !n.archived); return h.apply(this, arguments).replace('</section>', L.slice(0, 3).map(n => '<button class="n26 nl27" data-act="lk27-o" data-id="' + n.id + '">' + icon('note', 'sm') + '<span class="u">' + esc(n.hide ? Lx('Gizli not', 'Hidden note') : nt27(n)) + '</span><small>' + Lx('bugün bakacaktın', 'to look at today') + '</small></button>').join('') + '</section>'); };
  const on = openNote; window.openNote = function () { const r = on.apply(this, arguments), m = $('#noteMore'), E = S.noteEd; if (m && E && E.d && E.d.id && S.items.get(E.d.id) && !m.querySelector('[data-act="ne27-l"]')) m.insertAdjacentHTML('beforeend', '<button class="btn sm-btn" data-act="ne27-l">' + icon('bell', 'sm') + ' <span>' + Lx('Hatırlat', 'Remind') + '</span></button><button class="btn sm-btn" data-act="ne27-h">' + icon('eyeoff27', 'sm') + ' <span>' + (E.d.hide ? Lx('Gizliliği kaldır', 'Unhide') : Lx('Listede gizle', 'Hide in list')) + '</span></button>'); return r; };
})();
Object.assign(ACTIONS, {
  'ne27-l': async () => { const E = S.noteEd; if (!E) return; const id = E.d.id; if (typeof noteSave === 'function') await noteSave(); closeSheet(); setTimeout(() => look27(id), 90); },
  'ne27-h': async () => { const E = S.noteEd; if (!E) return; const v = !E.d.hide; await nset27(E.d.id, { hide: v }); $('#noteMore').classList.add('hide'); toast(v ? Lx('Listede bulanık duracak', 'Blurred in the list') : Lx('Artık görünüyor', 'Visible again')); }
});
add27('info', 5, [['look', 'bell', 'Hatırlat', 'Remind', 'Notu seçtiğin gün hatırlat', () => { LK27 = null; look27(); }], ['hide', 'eyeoff27', 'Gizle', 'Hide', 'Notu listede gizle', hide27], ['reuse', 'again27', 'Baştan', 'Reuse', 'Listeyi baştan kullan', reuse27]]);

/* ===================== 8) Ufuk: haftanın izi, ortak saat, kendi sözün ===================== */
const TR27K = () => [['s', Lx('Satır', 'Line'), d => !!String(tdGet(lineKey(d), '') || '').trim()], ['q', Lx('Soru', 'Question'), d => !!String(tdGet('pen.q.' + d, '') || '').trim()], ['a', Lx('Aksiyon', 'Action'), d => !!(aksLog().d || {})[d]]];
const trace27 = (n, big) => { const t0 = today(), K = TR27K(), D = Array.from({ length: n }, (_, i) => addDays(t0, i - n + 1)); return K.map(k => '<div class="tc27-r"><span>' + k[1] + '</span>' + D.map(d => '<i class="' + (k[2](d) ? 'on' : '') + (d === t0 ? ' t' : '') + '"></i>').join('') + '</div>').join('') + (big ? '' : '<div class="tc27-r d"><span></span>' + D.map(d => '<small>' + DAYS[dow(d)].slice(0, 2) + '</small>').join('') + '</div>'); };
function trace27Open() {
  const K = TR27K(), t0 = today(), w = [4, 3, 2, 1, 0].map(k => { const ws = addDays(weekStart(t0), -7 * k); return [ws, Array.from({ length: 7 }, (_, i) => addDays(ws, i))]; }), cnt = d => K.filter(k => k[2](d)).length; let st = 0; for (let d = cnt(t0) ? t0 : addDays(t0, -1); cnt(d) && st < 400; d = addDays(d, -1)) st++;
  sheet27(Lx('Ufuk izin', 'Your trace'), '<p class="hr27-t"><b>' + st + Lx(' gün', st === 1 ? ' day' : ' days') + '</b> ' + Lx('üst üste en az bir kutuyu doldurdun', 'in a row') + '</p><div class="tc27-m"><span></span>' + DAYS.map(d => '<small>' + d.slice(0, 2) + '</small>').join('') + w.map(x => '<span>' + parseYmd(x[0]).toLocaleDateString(TR, { day: 'numeric', month: 'short' }) + '</span>' + x[1].map(d => '<i class="n' + cnt(d) + (d > t0 ? ' f' : '') + (d === t0 ? ' t' : '') + '">' + (d > t0 ? '' : +d.slice(8)) + '</i>').join('')).join('') + '</div><p class="f-hint">' + Lx('Koyu gün: satır, soru ve aksiyonun üçü de tamam.', 'Dark: all three done.') + '</p>');
}
ACTIONS['tc27'] = trace27Open;
let OS27 = null;
function meet27() {
  const L = clockList().map(z => CITIES.find(c => c[1] === z)).filter(Boolean), now = new Date(), off = z => { try { return Math.round((new Date(now.toLocaleString('en-US', { timeZone: z })) - new Date(now.toLocaleString('en-US'))) / 60000); } catch (e) { return 0; } }; if (OS27 == null) OS27 = now.getHours() * 60 + (now.getMinutes() < 30 ? 0 : 30);
  const Z = [[Lx('Sen', 'You'), 0]].concat(L.map(c => [c[0], off(c[1])])), st = m => { const h = ((m % 1440) + 1440) % 1440 / 60; return h >= 9 && h < 18 ? 2 : h >= 8 && h < 22 ? 1 : 0; }, sc = m => Math.min(...Z.map(z => st(m + z[1]))), best = v => { const r = []; for (let m = 0; m < 1440; m += 30) if (sc(m) >= v) { const l = r[r.length - 1]; if (l && l[1] === m) l[1] = m + 30; else r.push([m, m + 30]); } return r; }, b2 = best(2), b1 = best(1), B = b2.length ? b2 : b1;
  const day = m => m < 0 ? Lx(' (dün)', ' (prev day)') : m >= 1440 ? Lx(' (yarın)', ' (next day)') : '', tag = s => [Lx('uykuda', 'asleep'), Lx('uyanık', 'awake'), Lx('mesaide', 'at work')][s];
  sheet27(Lx('Ortak saat', 'Common time'), '<div class="os27-c"><b id="os27B">' + m2hm(OS27) + '</b><small>' + Lx('senin saatinle', 'your time') + '</small></div><input type="range" id="os27" min="0" max="1410" step="30" value="' + OS27 + '" aria-label="' + Lx('Saat', 'Time') + '"><div class="os27">' + Z.slice(1).map(z => { const m = OS27 + z[1], s = st(m); return '<div class="s' + s + '"><b>' + esc(z[0]) + '</b><small>' + tag(s) + day(m) + '</small><i>' + m2hm(((m % 1440) + 1440) % 1440) + '</i></div>'; }).join('') + '</div><p class="f-s">' + (B.length ? '<b>' + (b2.length ? Lx('Herkes mesaide: ', 'Everyone at work: ') : Lx('Herkes uyanık: ', 'Everyone awake: ')) + '</b>' + B.slice(0, 3).map(r => m2hm(r[0]) + '–' + (r[1] === 1440 ? '24:00' : m2hm(r[1]))).join(', ') : Lx('Hepsinin birden uyanık olduğu saat yok', 'No time when everyone is awake')) + '</p>',
  '<button class="btn" data-act="ck15-edit">' + Lx('Şehirleri seç', 'Cities') + '</button><button class="btn primary" data-act="os27-s">' + Lx('Saatleri paylaş', 'Share times') + '</button>');
}
ACTIONS['os27-s'] = () => { const o = z => Math.round((new Date(new Date().toLocaleString('en-US', { timeZone: z })) - new Date(new Date().toLocaleString('en-US'))) / 60000); g13Share(Lx('Ortak saat', 'Common time'), Lx('Benim saatimle ', 'My time ') + m2hm(OS27) + '\n' + clockList().map(z => CITIES.find(c => c[1] === z)).filter(Boolean).map(c => c[0] + ' ' + m2hm((((OS27 + o(c[1])) % 1440) + 1440) % 1440)).join('\n')); };
document.addEventListener('input', e => { if (e.target.id !== 'os27') return; OS27 = +e.target.value; const keep = e.target; const b = $('#os27B'); if (b) b.textContent = m2hm(OS27); clearTimeout(W27.os); W27.os = setTimeout(() => { if (document.contains(keep)) { const y = document.activeElement === keep; meet27(); if (y) { const n = $('#os27'); if (n) n.focus({ preventScroll: true }); } } }, 160); });
const mq27 = () => (tdGet('mySoz', []) || []).filter(x => Array.isArray(x) && x[0]);
(function () { const z = soz; window.soz = function (off) { const L = mq27(); if (L.length) { const d = parseYmd(today()), n = Math.floor((d - new Date(d.getFullYear(), 0, 0)) / 86400000) + (off || 0); if (((n % 3) + 3) % 3 === 0) return L[(((n / 3) % L.length) + L.length) % L.length | 0]; } return z.apply(this, arguments); }; })();
const myq27 = () => sheet27(Lx('Kendi sözün', 'Your own quotes'), '<p class="muted sm" style="margin-top:0">' + Lx('Sevdiğin sözleri ekle. Üç günde bir seninkilerden biri günün sözü olur.', 'Every third day one of yours is the quote of the day.') + '</p><textarea class="input" id="mq27T" rows="3" maxlength="280" placeholder="' + esc(Lx('Söz', 'Quote')) + '"></textarea><div class="kz-w mq27"><input class="kz-in27" id="mq27W" maxlength="60" placeholder="' + esc(Lx('Kimin? Boşsa senin', 'By whom? Empty: you')) + '" autocomplete="off"><button class="kz-x p" data-act="mq27-s">' + Lx('Ekle', 'Add') + '</button></div>' + mq27().map((x, i) => '<div class="wt27"><div><b class="u">' + esc(x[0]) + '</b><small class="u">' + esc(x[1]) + '</small></div><button class="icon-btn" data-act="mq27-x" data-i="' + i + '" aria-label="' + Lx('Sil', 'Delete') + '">' + icon('trash', 'sm') + '</button></div>').join(''));
Object.assign(ACTIONS, {
  'mq27-s': () => { const t = $('#mq27T').value.trim(), w = $('#mq27W').value.trim(); if (!t) { $('#mq27T').focus(); return; } tdSet('mySoz', [[t, w || settings().name || Lx('Ben', 'Me')]].concat(mq27()).slice(0, 60)); myq27(); render(); toast(Lx('Söz eklendi', 'Added')); },
  'mq27-x': el => { const L = mq27(), i = +el.dataset.i, x = L[i]; L.splice(i, 1); tdSet('mySoz', L); myq27(); render(); toast(Lx('Söz silindi', 'Deleted'), { label: tr('Geri al'), fn: () => { const M = mq27(); M.splice(i, 0, x); tdSet('mySoz', M); render(); } }); }
});
(function () { const f = SEC26.pencere; SEC26.pencere = function (c) { const s = f.apply(this, arguments), p = s[0]; if (p && p.els.length) { const t = document.createElement('template'); t.innerHTML = '<button class="tc27" data-act="tc27" aria-label="' + Lx('Ufuk izin, son 7 gün', 'Last 7 days') + '">' + trace27(7) + '</button>'; p.els.push(t.content.firstChild); } return s; }; })();
add27('pencere', 2, [['trace', 'trace27', 'İzim', 'Trace', 'Satır, soru, aksiyon: haftalar', trace27Open], ['meet', 'globe26', 'Ortak saat', 'Meet', 'Şehirlerle ortak saat bul', () => { OS27 = null; meet27(); }], ['myq', 'pen', 'Sözüm', 'My quote', 'Kendi sözünü ekle', myq27]]);

/* ===================== 9) Posta: cevap bekleyenler, kargo ve bilet, mektubu dinle ===================== */
async function wait27() {
  const T = Lx('Cevap bekleyenler', 'Waiting for a reply'); if (!Mail.on()) return toast(Lx('Önce Gmail’i bağla', 'Connect Gmail first')); sheet27(T, no27(Lx('Gönderdiklerine bakılıyor', 'Checking your sent mail')));
  try {
    const r = await Mail.api('/messages?maxResults=30&q=' + encodeURIComponent('in:sent older_than:2d newer_than:21d')), th = [...new Set((r.messages || []).map(m => m.threadId))].slice(0, 20), out = [];
    await gmPool(th, 5, async id => { const x = await Mail.api('/threads/' + id + '?format=metadata&metadataHeaders=To&metadataHeaders=Subject'), M = x.messages || [], l = M[M.length - 1]; if (!l || !(l.labelIds || []).includes('SENT')) return null; const h = n => (((l.payload || {}).headers || []).find(y => y.name.toLowerCase() === n) || {}).value || ''; const a = gmAddr(h('to').split(',')[0]); out.push({ id: l.id, th: id, to: a.name || a.email, s: h('subject') || tr('(konusuz)'), d: +l.internalDate }); return 1; });
    W27.wait = out.sort((a, b) => a.d - b.d); wait27Draw();
  } catch (e) { sheet27(T, no27(esc(e.message || Lx('Bakılamadı, sonra dene', 'Try again later')))); }
}
function wait27Draw() {
  const L = W27.wait || []; sheet27(Lx('Cevap bekleyenler', 'Waiting for a reply'), L.length ? '<p class="muted sm" style="margin-top:0">' + Lx('Son sözün sende kaldığı, 2 günden eski yazışmalar.', 'Threads older than 2 days where you wrote last.') + '</p>' + L.map((x, i) => '<div class="wt27"><div><b class="u">' + esc(x.s) + '</b><small class="u">' + esc(x.to) + ', ' + Lx(Math.floor((Date.now() - x.d) / 864e5) + ' gün önce', Math.floor((Date.now() - x.d) / 864e5) + ' days ago') + '</small></div><a class="icon-btn" href="https://mail.google.com/mail/u/0/#all/' + esc(x.th) + '" target="_blank" rel="noopener" aria-label="' + Lx('Gmail’de aç', 'Open in Gmail') + '">' + icon('open', 'sm') + '</a><button class="btn" data-act="wt27-r" data-i="' + i + '">' + Lx('Yarın sor', 'Ask tomorrow') + '</button></div>').join('') : no27(Lx('Cevap beklediğin yazışma yok', 'Nothing is waiting')));
}
ACTIONS['wt27-r'] = async el => { const x = W27.wait[+el.dataset.i]; if (!x) return; const t = { id: uid(), type: 'task', title: Lx('Cevabı sor: ', 'Follow up: ') + x.to, notes: x.s + '\nhttps://mail.google.com/mail/u/0/#all/' + x.th, due: addDays(today(), 1), time: null, priority: 0, repeat: 'none', rec: null, tags: [], remind: [], done: false }; await svT25(t); W27.wait.splice(+el.dataset.i, 1); wait27Draw(); render(); toast(Lx('Yarına görev eklendi', 'Task added for tomorrow'), { label: tr('Geri al'), fn: gone26(t) }); };
const MQ27 = { ship: 'newer_than:30d {kargo "kargoya verildi" "teslim edildi" "siparişiniz" "takip numarası" "tracking number" "has shipped" "out for delivery"}', trip: 'newer_than:120d {"e-bilet" "biniş kartı" "boarding pass" rezervasyon "booking confirmation" "uçuş" pnr "otobüs bileti"}' };
const mq27Go = k => { if (!Mail.on()) return toast(Lx('Önce Gmail’i bağla', 'Connect Gmail first')); if (S.tab !== 'mail') navTo('mail'); gq19(Mail.q === MQ27[k] ? '' : MQ27[k]); };
ACTIONS['mq27'] = el => mq27Go(el.dataset.v);
(function () {
  if (typeof viewInbox === 'function') { const vi = viewInbox; window.viewInbox = function () { let h = vi.apply(this, arguments); if (!Mail.on()) return h; const mine = [['ship', Lx('Kargo', 'Parcels')], ['trip', Lx('Bilet', 'Tickets')]].map(x => '<button class="chip sm ' + (Mail.q === MQ27[x[0]] ? 'on' : '') + '" data-act="mq27" data-v="' + x[0] + '">' + x[1] + '</button>').join(''); h = h.includes('<div class="chips gm16f">') ? h.replace('<div class="chips gm16f">', '<div class="chips gm16f">' + mine) : '<div class="chips gm16f">' + mine + '</div>' + h; return h.replace(/(id="gmSearch"[\s\S]*?value=")([^"]*)"/, (m, a) => Mail.q === MQ27.ship || Mail.q === MQ27.trip ? a + '"' : m); }; }
  const om = openMail; window.openMail = async function () { const p = om.apply(this, arguments); const a = $('#sheetRoot .mail-acts'); if (a && window.speechSynthesis && !a.querySelector('[data-act="ms27"]')) a.insertAdjacentHTML('beforeend', '<button class="mact" data-act="ms27">' + icon('sound26', 'sm') + '<span>' + Lx('Dinle', 'Listen') + '</span></button>'); return p; };
  const cs = closeSheet; window.closeSheet = function () { try { if (W27.say) { speechSynthesis.cancel(); W27.say = 0; } } catch (e) { /* */ } return cs.apply(this, arguments); };
})();
const mtext27 = m => { let t = m.text || ''; if (!t && m.html) { const d = new DOMParser().parseFromString(m.html, 'text/html'); d.querySelectorAll('style,script,head').forEach(e => e.remove()); t = d.body.textContent; } return (t || m.snippet || '').replace(/https?:\/\/\S+/g, Lx('bağlantı', 'link')).split(/\n\s*(?:>|On .+ wrote:|.+ şunu yazdı:|-{4,})/)[0].replace(/\s+/g, ' ').trim().slice(0, 6000); };
ACTIONS['ms27'] = el => {
  const m = Mail.cur, sy = window.speechSynthesis; if (!m || !sy) return; const lb = el.querySelector('span'); if (W27.say) { sy.cancel(); W27.say = 0; lb.textContent = Lx('Dinle', 'Listen'); return; } if (m.text == null && m.html == null) return toast(Lx('Mail açılıyor, bir saniye', 'Loading the email'));
  const T = [Lx((m.from.name || '') + ' yazmış. ' + (m.subject || ''), (m.from.name || '') + ' writes. ' + (m.subject || ''))].concat(mtext27(m).match(/[^.!?]+[.!?]*/g) || []), en = (mtext27(m).match(/\b(the|and|you|for|your)\b/gi) || []).length > 5; W27.say = 1; lb.textContent = Lx('Durdur', 'Stop'); sy.cancel();
  T.forEach((s, i) => { const u = new SpeechSynthesisUtterance(s.trim()); u.lang = i && en ? 'en-US' : isEn() ? 'en-US' : 'tr-TR'; if (i === T.length - 1) u.onend = () => { W27.say = 0; if (document.contains(lb)) lb.textContent = Lx('Dinle', 'Listen'); }; sy.speak(u); });
};
add27('mail', 2, [['wait', 'wait27', 'Cevapsız', 'Waiting', 'Cevap beklediğin yazışmalar', wait27], ['ship', 'box27', 'Kargo', 'Parcels', 'Kargo ve sipariş postaları', () => mq27Go('ship')], ['trip', 'flag', 'Bilet', 'Tickets', 'Bilet ve rezervasyonlar', () => mq27Go('trip')]]);

/* ===================== 10) Araçlar: turlu sayaç, hepsine çevir, karar listeleri ve takımlar ===================== */
const TU27 = { w: 40, r: 20, n: 8, i: 0, ph: '', end: 0, left: 0, run: false, iv: 0 }, TUP27 = [[40, 20, 8, 'Spor', 'Workout'], [30, 30, 10, 'Koşu', 'Running'], [180, 60, 3, 'Boks', 'Boxing'], [1500, 300, 4, 'Çalışma', 'Work'], [2700, 600, 3, 'Uzun çalışma', 'Long work']];
const tus27 = s => s < 60 ? s + Lx(' sn', ' s') : s % 60 ? fmtClock(s * 1000) : s / 60 + Lx(' dk', ' min');
function rounds27() { toolSheet(Lx('Turlu sayaç', 'Rounds'), '<div id="tuBox"></div>', () => { tu27Stop(); }); tu27Draw(); }
const tu27Stop = () => { clearInterval(TU27.iv); TU27.iv = 0; TU27.run = false; TU27.ph = ''; TU27.i = 0; try { keepAwake(!!(TM.t.run || PM.run)); } catch (e) { /* */ } };
function tu27Next() { const T = TU27; if (T.ph === 'w' && T.i < T.n && T.r) { T.ph = 'r'; T.left = T.r * 1000; } else if (T.ph === 'w' && T.i >= T.n) { tu27Stop(); beep(5); if (navigator.vibrate) navigator.vibrate([200, 100, 200, 100, 400]); toast(Lx('Bütün turlar bitti', 'All rounds done')); tu27Draw(); return false; } else { T.i++; T.ph = 'w'; T.left = T.w * 1000; } T.end = Date.now() + T.left; beep(T.ph === 'w' ? 2 : 1, T.ph === 'w' ? 880 : 520); if (navigator.vibrate) navigator.vibrate(T.ph === 'w' ? [120, 60, 120] : 120); return true; }
function tu27Tick() { const T = TU27; if (!T.run) return; T.left = T.end - Date.now(); if (T.left <= 0 && !tu27Next()) return; const c = $('#tuC'); if (c) { c.textContent = fmtClock(Math.ceil(T.left / 1000) * 1000); if (c.dataset.ph !== T.ph + T.i) tu27Draw(); const p = $('#tuP'); if (p) p.style.width = (100 - T.left / ((T.ph === 'w' ? T.w : T.r) * 10)) + '%'; } }
function tu27Draw() {
  const w = $('#tuBox'), T = TU27; if (!w) return; const tot = T.w * T.n + T.r * (T.n - 1), st = (k, lb, a, b, s) => '<div class="tu27-s"><span>' + lb + '</span><button class="icon-btn" data-act="tu27-s" data-k="' + k + '" data-n="-1" aria-label="' + Lx('Azalt', 'Less') + '">−</button><b>' + (k === 'n' ? T.n : tus27(T[k])) + '</b><button class="icon-btn" data-act="tu27-s" data-k="' + k + '" data-n="1" aria-label="' + Lx('Artır', 'More') + '">+</button></div>';
  w.innerHTML = T.ph ? '<div class="tu27 ' + T.ph + '"><small>' + (T.ph === 'w' ? Lx('Çalış', 'Go') : Lx('Dinlen', 'Rest')) + '</small><b id="tuC" data-ph="' + T.ph + T.i + '">' + fmtClock(Math.ceil(T.left / 1000) * 1000) + '</b><div class="bar"><i id="tuP"></i></div><p>' + Lx(T.i + '. tur, toplam ' + T.n, 'Round ' + T.i + ' of ' + T.n) + '</p><div class="tu27-d">' + Array.from({ length: T.n }, (_, i) => '<i class="' + (i < T.i - (T.ph === 'w' ? 1 : 0) ? 'on' : i === T.i - 1 && T.ph === 'w' ? 'c' : '') + '"></i>').join('') + '</div></div><div class="tool-actions"><button class="btn primary" data-act="tu27-p">' + (T.run ? Lx('Duraklat', 'Pause') : Lx('Devam', 'Resume')) + '</button><button class="btn" data-act="tu27-x">' + Lx('Bitir', 'End') + '</button></div>'
    : '<div class="chips tu27-c">' + TUP27.map((p, i) => '<button class="chip ' + (p[0] === T.w && p[1] === T.r && p[2] === T.n ? 'on' : '') + '" data-act="tu27-q" data-i="' + i + '">' + Lx(p[3], p[4]) + '</button>').join('') + '</div>' + st('w', Lx('Çalış', 'Work')) + st('r', Lx('Dinlen', 'Rest')) + st('n', Lx('Tur', 'Rounds')) + '<p class="f-s">' + Lx('Toplam ', 'Total ') + '<b>' + fmtClock(tot * 1000) + '</b></p><div class="tool-actions"><button class="btn primary" data-act="tu27-p">' + Lx('Başlat', 'Start') + '</button></div><p class="muted sm center">' + Lx('Her geçişte ses ve titreşim verir, ekran kapanmaz.', 'Beeps at every switch and keeps the screen on.') + '</p>';
}
Object.assign(ACTIONS, {
  'tu27': rounds27, 'tu27-q': el => { const p = TUP27[+el.dataset.i]; TU27.w = p[0]; TU27.r = p[1]; TU27.n = p[2]; tu27Draw(); },
  'tu27-s': el => { const k = el.dataset.k, d = +el.dataset.n, v = TU27[k], q = k === 'n' ? 1 : v < 60 || (v === 60 && d < 0) ? 5 : v < 300 || (v === 300 && d < 0) ? 30 : 60; TU27[k] = Math.max(k === 'r' ? 0 : k === 'n' ? 1 : 5, Math.min(k === 'n' ? 30 : 5400, v + d * q)); tu27Draw(); },
  'tu27-p': () => { const T = TU27; unlockAudio(); if (T.run) { T.run = false; T.left = T.end - Date.now(); } else { if (!T.ph) { T.i = 1; T.ph = 'w'; T.left = T.w * 1000; } T.end = Date.now() + T.left; T.run = true; try { keepAwake(true); } catch (e) { /* */ } if (!T.iv) T.iv = setInterval(tu27Tick, 200); } tu27Draw(); },
  'tu27-x': () => { tu27Stop(); tu27Draw(); }
});
(function () {
  const t = timerRender; window.timerRender = function () { const r = t.apply(this, arguments), w = $('#tmWrap'); if (w && TM.mode === 'timer' && !TM.t.run && !w.querySelector('[data-act="tu27"]')) w.insertAdjacentHTML('beforeend', '<button class="btn block" data-act="tu27">' + icon('again27', 'sm') + ' ' + Lx('Turlu say: çalış, dinlen, tekrarla', 'Rounds: work, rest, repeat') + '</button>'); return r; };
  // birim: sık çevirdiklerin tek dokunuşta
  const ur = unitsRender; window.unitsRender = function () { const r = ur.apply(this, arguments), w = $('#unWrap'); if (!w) return r; const L = uf27(), k = UV.cat + '|' + UV.from + '|' + UV.to, on = L.includes(k), nm = x => { const [c, f, t] = x.split('|'); try { const D = unitDefs(c); return D[f][0] + ' → ' + D[t][0]; } catch (e) { return ''; } }; w.insertAdjacentHTML('afterbegin', '<div class="chips uf27">' + L.map((x, i) => nm(x) ? '<button class="chip ' + (x === k ? 'on' : '') + '" data-act="uf27" data-i="' + i + '">' + esc(nm(x)) + '</button>' : '').join('') + '<button class="chip" data-act="uf27-s">' + icon('star', 'xs') + ' ' + (on ? Lx('Çifti çıkar', 'Remove pair') : Lx('Bu çifti sakla', 'Keep this pair')) + '</button></div>'); return r; };
  // karar: kayıtlı listeler ve takımlara bölme
  const dr = decideRender; window.decideRender = function () { const r = dr.apply(this, arguments), t = $('#dcList'); if (!t) return r; const L = dl27(), f = t.closest('.field'); if (L.length) f.insertAdjacentHTML('beforebegin', '<div class="chips dl27">' + L.map((x, i) => '<button class="chip" data-act="dl27" data-i="' + i + '">' + esc(x.n) + '</button>').join('') + '</div>'); f.insertAdjacentHTML('afterend', '<div class="dl27-b"><button class="btn" data-act="dl27-s">' + Lx('Listeyi sakla', 'Save list') + '</button><button class="btn" data-act="dl27-t">' + Lx('Takımlara böl', 'Split into teams') + '</button></div>'); return r; };
})();
const uf27 = () => (tdGet('unFav', []) || []).filter(x => typeof x === 'string' && x.split('|').length === 3);
Object.assign(ACTIONS, {
  'uf27': el => { const x = uf27()[+el.dataset.i]; if (!x) return; [UV.cat, UV.from, UV.to] = x.split('|'); unitsRender(); if (RATE_CATS[UV.cat]) fxLoad(); },
  'uf27-s': () => { const k = UV.cat + '|' + UV.from + '|' + UV.to, L = uf27(), on = L.includes(k); tdSet('unFav', on ? L.filter(x => x !== k) : L.concat(k).slice(-8)); unitsRender(); toast(on ? Lx('Çıkarıldı', 'Removed') : Lx('Saklandı, üstte duruyor', 'Kept, it is on top')); }
});
document.addEventListener('change', e => { if ((e.target.id === 'unFrom' || e.target.id === 'unTo') && $('#unWrap')) setTimeout(() => { if ($('#unWrap')) unitsRender(); }, 0); });
const dl27 = () => (tdGet('dcLists', []) || []).filter(x => x && x.t), dv27 = () => ($('#dcList').value || '').split('\n').map(x => x.trim()).filter(Boolean);
let TM27 = 2;
function team27() { const L = W27.team || [], a = L.slice(); for (let i = a.length - 1; i > 0; i--) { const j = rnd(i + 1); [a[i], a[j]] = [a[j], a[i]]; } const G = Array.from({ length: TM27 }, () => []); a.forEach((x, i) => G[i % TM27].push(x)); W27.teams = G; const w = $('#dcRes'); if (!w) return; w.className = 'dc-result tm27'; w.innerHTML = '<div class="chips">' + [2, 3, 4, 5, 6].filter(n => n <= L.length).map(n => '<button class="chip ' + (n === TM27 ? 'on' : '') + '" data-act="tm27" data-v="' + n + '">' + Lx(n + ' takım', n + ' teams') + '</button>').join('') + '</div>' + G.map((g, i) => '<div><b>' + Lx((i + 1) + '. takım', 'Team ' + (i + 1)) + '</b><span class="u">' + esc(g.join(', ')) + '</span></div>').join(''); }
Object.assign(ACTIONS, {
  'dl27': el => { const x = dl27()[+el.dataset.i]; if (!x) return; DC.list = x.t; tdSet('decideList', x.t); DC.last = ''; decideRender(); toast(x.n, { label: Lx('Listeyi sil', 'Delete list'), fn: () => { const L = dl27(); L.splice(+el.dataset.i, 1); tdSet('dcLists', L); decideRender(); } }); },
  'dl27-s': () => { const v = dv27(); if (v.length < 2) return toast(Lx('En az iki seçenek yaz', 'Write at least two')); const n = v.slice(0, 2).join(', ').slice(0, 24), t = v.join('\n'), L = dl27().filter(x => x.t !== t); DC.list = t; tdSet('decideList', t); tdSet('dcLists', [{ n, t }].concat(L).slice(0, 12)); decideRender(); toast(Lx('Liste saklandı, üstte duruyor', 'Saved, it is on top')); },
  'dl27-t': () => { const v = dv27(); if (v.length < 2) return toast(Lx('Her satıra bir isim yaz', 'One name per line')); DC.list = v.join('\n'); tdSet('decideList', DC.list); W27.team = v; TM27 = Math.min(TM27, v.length); team27(); }, 'tm27': el => { TM27 = +el.dataset.v; team27(); }
});
add27('tools', 3, [['rounds', 'again27', 'Turlu sayaç', 'Rounds', 'Çalış, dinlen, tekrarla sayacı', rounds27], ['fav', 'star', 'Sık çevir', 'My pairs', 'Sık çevirdiğin birimleri sakla', () => { ACTIONS['tool-open']({ dataset: { k: 'units' } }); setTimeout(() => { const i = $('#unVal'); if (i) { i.focus(); i.select(); } }, 80); }], ['team', 'user26', 'Takım böl', 'Teams', 'Listeyi sakla, takımlara böl', () => { DC.mode = 'list'; DC.last = ''; ACTIONS['tool-open']({ dataset: { k: 'decide' } }); }]]);

/* ===================== 11) Oyunlar: duraklat, rekorla yarış, aynısını baştan ===================== */
const GT27 = { // süreli oyunlar: açık oyun, geçen süre (ms), süreyi kaydır
  mines: [() => MS && MS.started && !MS.ended, () => Date.now() - MS.started, d => { MS.started += d; }], sudoku: [() => SD && !SD.done, () => SD.acc + Date.now() - SD.start, d => { SD.start += d; }],
  nono: [() => NN && NN.sol && !NN.done, () => (NN.acc || 0) + Date.now() - NN.start, d => { NN.start += d; }], takuzu: [() => TK && TK.started && !TK.done, () => TK.ms, () => {}], memory: [() => MM && MM.started && !MM.done, () => MM.ms, () => {}]
};
let PS27 = null;
const cur27 = () => { const g = open27(); return g && GT27[g] ? g : null; };
const AG27 = { sudoku: 1, nono: 1, takuzu: 1 };
function pause27(auto) {
  const g = cur27(); if (!g || !GT27[g][0]() || PS27) return; const sh = $('#sheetRoot .sheet'); if (!sh) return; PS27 = { g, last: Date.now(), t: GT27[g][1]() };
  PS27.iv = setInterval(() => { if (!PS27) return; const n = Date.now(); GT27[PS27.g][2](n - PS27.last); PS27.last = n; }, 250);
  sh.insertAdjacentHTML('beforeend', '<div id="ps27" role="dialog" aria-label="' + Lx('Oyun durdu', 'Paused') + '"><div><small>' + (auto ? Lx('Sen yokken durdurdum', 'Paused while you were away') : Lx('Oyun durdu', 'Paused')) + '</small><b>' + fmtClock(PS27.t) + '</b><button class="btn primary" data-act="ps27-go">' + icon('p_play', 'sm') + ' ' + Lx('Devam et', 'Resume') + '</button>' + (AG27[g] ? '<button class="btn" data-act="ag27">' + icon('again27', 'sm') + ' ' + Lx('Bulmacayı baştan çöz', 'Start this puzzle over') + '</button>' : '') + '<button class="btn" data-act="close-sheet">' + Lx('Oyundan çık', 'Leave') + '</button></div></div>');
}
const resume27 = () => { if (!PS27) return; const n = Date.now(); GT27[PS27.g][2](n - PS27.last); clearInterval(PS27.iv); PS27 = null; const p = $('#ps27'); if (p) p.remove(); };
(function () {
  const t = g19Tick; window.g19Tick = function () { if (PS27) return; return t.apply(this, arguments); };
  const cs = closeSheet; window.closeSheet = function () { if (PS27) resume27(); return cs.apply(this, arguments); };
  // özet satırı: süreli oyunda duraklat düğmesi ve rekora kalan süre
  const s = strip25; window.strip25 = function (g, lv) {
    const r = s.apply(this, arguments), b = $('#gs25'); if (!b) return r; let w = $('#gw27'); if (!w) { w = document.createElement('div'); w.id = 'gw27'; b.before(w); w.append(b); } let p = $('#pb27'); const on = !!GT27[g];
    if (on && !p) { w.insertAdjacentHTML('beforeend', '<button id="pb27" data-act="ps27" aria-label="' + Lx('Duraklat', 'Pause') + '">' + icon('pause27') + '</button>'); p = $('#pb27'); } if (p) p.hidden = !on; pace27(); return r;
  };
  const rc = gRec; window.gRec = function (g, lv) { const o = { sudoku: () => SD, nono: () => NN, takuzu: () => TK }[g], st = o && o(); if (st && st.again) { setTimeout(() => toast(Lx('Bildiğin bulmaca, istatistiğe yazılmadı', 'Known puzzle, not counted')), 700); return { s: gS(g, lv), rec: false }; } return rc.apply(this, arguments); };
})();
function pace27() {
  const g = cur27(), b = $('#gs25'); if (!g || !b) return; const p = $('#pb27'), mid = !!GT27[g][0](); if (p) p.disabled = !mid; if (PS27 || !gp27 || gp27[0] !== g) return; const s = gS(g, gp27[1]), c = b.lastElementChild; if (!c || !mid || s.best == null) return;
  const d = s.best * 1000 - GT27[g][1](), t = fmtClock(Math.abs(d)), k = d >= 0 ? Lx('rekora var', 'to best') : Lx('rekoru geçti', 'over best'); if (c.className !== 'pc27' + (d < 0 ? ' x' : '')) { c.className = 'pc27' + (d < 0 ? ' x' : ''); c.innerHTML = '<b></b><small></small>'; b._h = ''; } if (c.firstChild.textContent !== t) c.firstChild.textContent = t; if (c.lastChild.textContent !== k) c.lastChild.textContent = k;
}
setInterval(() => { if (!document.hidden) pace27(); }, 500);
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') pause27(true); });
Object.assign(ACTIONS, {
  'ps27': () => pause27(), 'ps27-go': () => resume27(),
  'ag27': () => {
    const g = PS27 ? PS27.g : cur27(); if (!g || !AG27[g]) return; resume27(); const T = { sudoku: SD, nono: NN, takuzu: TK }[g], fin = !!T.done;
    if (g === 'sudoku') { SD.cur = SD.puz.slice(); SD.notes = Array(SD.cur.length).fill(0); SD.undo = []; sdSel = -1; ['gave', 'won', 'lost3'].forEach(k => delete SD[k]); if (fin) { SD.acc = 0; SD.mist = 0; SD.hints = 0; } SD.start = Date.now() - (fin ? 0 : Date.now() - SD.start); }
    if (g === 'nono') { NN.grid = NN.grid.map(r => r.map(() => 0)); if (fin) { NN.acc = 0; NN.hints = 0; NN.mist = 0; NN.checks = 0; NN.start = Date.now(); } ['won', 'gave'].forEach(k => delete NN[k]); }
    if (g === 'takuzu') { TK.cur = TK.puz.slice(); tkUndo = []; TK.hl = null; if (fin) { TK.ms = 0; TK.hints = 0; TK.started = false; } TK.won = false; }
    if (fin) T.again = 1; T.done = false; playSave(G_NS + g, g === 'sudoku' ? sdSnap() : T); ({ sudoku: sudokuRender, nono: nnRender, takuzu: tkRender })[g](); if ($('#gs25')) strip25(g, T.lv); toast(fin ? Lx('Aynı bulmaca, baştan', 'Same puzzle again') : Lx('Temizlendi, süre işliyor', 'Cleared, clock keeps running'));
  }
});
document.addEventListener('DOMContentLoaded', () => { const r = $('#sheetRoot'); if (r) new MutationObserver(() => { const g = cur27(); if (!g || !AG27[g] || $('#ag27B')) return; const T = { sudoku: SD, nono: NN, takuzu: TK }[g], e = T && T.done && $('#toolBody .end22'); if (e) e.insertAdjacentHTML('afterend', '<button class="btn block" id="ag27B" data-act="ag27">' + icon('again27', 'sm') + ' ' + Lx('Aynısını baştan çöz', 'Solve it again') + '</button>'); }).observe(r, { childList: true, subtree: true }); });
const gAsk27 = (L, t, fn) => sheet27(t, '<div class="mo24-g nw24">' + L.map(k => { const g = GAMES.find(x => x[0] === k); return '<button data-act="gk27" data-k="' + k + '" data-f="' + fn + '">' + icon(g[3], 'sm') + '<span>' + esc(tr(g[1])) + '</span></button>'; }).join('') + '</div>');
ACTIONS['gk27'] = el => { const k = el.dataset.k, f = el.dataset.f; closeSheet(); setTimeout(() => { ACTIONS['game-open']({ dataset: { k } }); if (f === 'again') setTimeout(() => { const T = { sudoku: SD, nono: NN, takuzu: TK }[k]; if (T && T.puz || T && T.sol) ACTIONS['ag27'](); }, 700); }, 80); };
QA16.games.push(['race', '•', 'Rekorla yarış', () => { const L = ['mines', 'sudoku', 'nono', 'takuzu', 'memory'].filter(g => gS(g, gLv(g)).best != null); if (!L.length) return toast(Lx('Önce süreli bir oyunu kazan, sonra kendi rekorunla yarışırsın', 'Win a timed game first')); gAsk27(L, Lx('Hangisinde rekorunla yarışacaksın?', 'Race your best in'), 'race'); }], ['again', '•', 'Aynı bulmacayı baştan çöz', () => { const L = Object.keys(AG27).filter(g => tdGet(G_NS + g, null)); if (!L.length) return toast(Lx('Önce Sudoku, Nonogram ya da Takuzu aç', 'Open a puzzle first')); gAsk27(L, Lx('Hangi bulmacayı baştan?', 'Which puzzle again?'), 'again'); }], ['pause', '•', 'Yarım kalana dön', () => { const L = GAMES.filter(g => GDEF[g[0]] && g7Unfinished(g[0])).map(g => g[0]); if (!L.length) return toast(Lx('Yarım kalan oyun yok', 'No unfinished game')); L.length === 1 ? ACTIONS['game-open']({ dataset: { k: L[0] } }) : gAsk27(L, Lx('Yarım kalanlar', 'Unfinished'), ''); }]);
KS26.games.splice(2, 0, ['pause', 'pause27', 'Yarım kalan', 'Resume'], ['race', 'timer26', 'Rekorla yarış', 'Race'], ['again', 'again27', 'Aynısı', 'Same again']);

/* ===================== 12) Menü: önündeki 7 gün, sayılarla, yenilikleri dene ===================== */
function next27() {
  const D = Array.from({ length: 7 }, (_, i) => { const d = addDays(today(), i), L = agDay(d, agCfg()).filter(x => !x.done), m = L.reduce((a, x) => a + (x.time ? x.end ? Math.max(15, mm26(x.end) - mm26(x.time)) : x.t === 'task' ? est25(S.items.get(x.id)) : 60 : x.t === 'task' ? est25(S.items.get(x.id)) : 0), 0); return [d, L.length, m]; }), mx = Math.max(60, ...D.map(x => x[2]));
  return '<section class="card nx27"><b>' + Lx('Önündeki 7 gün', 'Next 7 days') + '</b><div>' + D.map(x => '<button data-act="nx27" data-d="' + x[0] + '" aria-label="' + esc(relDay(x[0]) + ', ' + x[1] + Lx(' iş', ' items')) + '"><i><u style="height:' + Math.round(x[2] / mx * 100) + '%"></u></i><em>' + (x[1] || '') + '</em><small>' + (x[0] === today() ? Lx('Bugün', 'Today') : DAYS[dow(x[0])]) + '</small></button>').join('') + '</div></section>';
}
ACTIONS['nx27'] = el => { const d = el.dataset.d; if ($('#sheetRoot').classList.contains('open')) closeSheet(); S.calSel = d; S.calMonth = d.slice(0, 7); flow26('list'); O26.agenda = 'list'; if (S.tab !== 'agenda') { navTo('agenda'); flow26('list'); S.calSel = d; } if (ui21Cur() !== 'ekran') open26('list'); render(); };
(function () { const vm = viewMenu; window.viewMenu = function () { const h = vm.apply(this, arguments); return next27() + h; }; })();
function nums27() {
  const T = list('task'), N = list('note'), E = list('event'), H = list('habit'), D = typeof gDays === 'function' ? gDays() : {}, all = [...S.items.values()].filter(x => !x.deleted && x.created), f = all.length ? Math.min(...all.map(x => x.created)) : Date.now(), g = GAMES.filter(x => GDEF[x[0]]).reduce((a, x) => a + gAg25(x[0]).n, 0), w = N.reduce((a, n) => a + String(n.body || '').split(/\s+/).filter(Boolean).length, 0), ln = (() => { let c = 0; for (let i = 0; i < 366; i++) if (String(tdGet(lineKey(addDays(today(), -i)), '') || '').trim()) c++; return c; })();
  const R = [[T.filter(t => t.done).length, Lx('biten görev', 'tasks done'), 'check'], [T.filter(t => !t.done).length, Lx('bekleyen görev', 'open tasks'), 'task'], [E.length, Lx('etkinlik', 'events'), 'agenda'], [N.length, Lx('not', 'notes'), 'note'], [w, Lx('kelime yazdın', 'words written'), 'text'], [ln, Lx('gün günlük tuttun', 'journal days'), 'line25'], [H.reduce((a, h) => a + Object.keys(h.log || {}).length, 0), Lx('alışkanlık işareti', 'habit ticks'), 'habit'], [g, Lx('oyun', 'games'), 'dice'], [Object.keys(D).length, Lx('gün oyun oynadın', 'gaming days'), 'medal']].filter(x => x[0]);
  sheet27(Lx('Sayılarla PUSULA', 'PUSULA in numbers'), '<p class="hr27-t"><b>' + Math.max(1, Math.round((Date.now() - f) / 864e5) + 1) + Lx('. gün', ' days') + '</b> ' + Lx('ilk kaydından beri', 'since your first entry') + '</p>' + (R.length ? '<div class="nm27">' + R.map(x => '<div>' + icon(x[2]) + '<b>' + x[0].toLocaleString(TR) + '</b><small>' + x[1] + '</small></div>').join('') + '</div>' : no27(Lx('Kayıt ekledikçe burası dolacak', 'It fills up as you go'))));
}
const TRY27 = () => [['today', ['many', 'late', 'ord']], ['agenda', ['wtpl', 'hrs', 'drag']], ['info', ['look', 'hide', 'reuse']], ['pencere', ['trace', 'meet', 'myq']], ['mail', ['wait', 'ship', 'trip']], ['tools', ['rounds', 'fav', 'team']], ['games', ['pause', 'race', 'again']], ['menu', ['nx', 'nums', 'try']], ['settings', ['week', 'hand', 'keep']]];
function try27() {
  const seen = lsj('pusula.try27', {}) || {}, L = TRY27(), tot = 27, n = Object.keys(seen).length;
  sheet27(Lx('Yenilikleri dene', 'Try what’s new'), '<p class="hr27-t"><b>' + n + '/' + tot + '</b> ' + Lx('denedin', 'tried') + '</p>' + L.map(p => '<div class="set-sub">' + esc((IT27[p[0]] || (() => T(p[0])))()) + '</div>' + p[1].map(id => { const q = QA16[p[0]].find(x => x[0] === id), k = KS26[p[0]].find(x => x[0] === id), s = seen[p[0] + id]; return q && k ? '<button class="mn27" data-act="tr27" data-p="' + p[0] + '" data-id="' + id + '">' + icon(k[1], 'sm') + '<b>' + esc(isEn() ? k[3] : q[2]) + '</b><small>' + (s ? Lx('denedin', 'tried') : Lx('Dene', 'Try')) + '</small></button>' : ''; }).join('')).join(''));
}
const IT27 = { games: () => Lx('Oyunlar', 'Games'), settings: () => tr('Ayarlar') };
ACTIONS['tr27'] = el => { const p = el.dataset.p, id = el.dataset.id, s = lsj('pusula.try27', {}) || {}; s[p + id] = 1; lsSet('pusula.try27', JSON.stringify(s)); closeSheet(); setTimeout(() => { if (p === 'games') { S.toolsSub = 'games'; if (S.tab !== 'tools') navTo('tools', 'games'); else render(); } else if (p === 'settings') { S.prevTab = S.tab; S.tab = 'settings'; render(); } else if (S.tab !== p) navTo(p); setTimeout(() => { const x = QA16[p].find(y => y[0] === id); if (x) x[3](); }, 60); }, 90); };
add27('menu', 1, [['nx', 'week27', '7 gün', '7 days', 'Önündeki 7 gün', () => sheet27(Lx('Önündeki 7 gün', 'Next 7 days'), next27())], ['nums', 'num27', 'Sayılarla', 'Numbers', 'PUSULA sayılarla', nums27], ['try', 'sparkle', 'Yeni', 'New', 'Yenilikleri tek tek dene', try27]]);

/* ===================== 13) Ayarlar: her güne bir arayüz, düğme tarafı, kaldığın yer süresi ===================== */
const wk27 = () => { const w = settings().wk27 || {}; return Array.from({ length: 7 }, (_, i) => UI21[w[i]] ? w[i] : UI21_K[i % UI21_K.length]); };
(function () {
  const c = ui21Cur; window.ui21Cur = function () { if (settings().ui21 === 'hafta') { const t = ui21Try(); return UI21[t] ? t : wk27()[dow(today())]; } return c.apply(this, arguments); };
  const at = applyTheme; window.applyTheme = function () { const r = at.apply(this, arguments); document.documentElement.dataset.hand = settings().hand27 === 'sag' ? 'sag' : 'sol'; return r; };
  const vs = viewSettings; window.viewSettings = function () {
    const h = vs.apply(this, arguments); if (S.tab !== 'settings' || (S.setQ || '').trim().length >= 2) return h; const sub = lsGet('pusula.setSub', 'look'); if (sub !== 'look' && sub !== 'use') return h;
    const t = document.createElement('template'); t.innerHTML = h; const s = t.content.querySelector('.s4'); if (!s) return h;
    if (sub === 'look') { const g = s.querySelector('.ui24w'); if (g) { const p = g.querySelector('p'); if (p && settings().ui21 === 'hafta') p.textContent = Lx('Her gün kendi arayüzüyle geliyor. Birine dokunursan o kalır.', 'Each day has its own look. Tap one to keep it.'); g.insertAdjacentHTML('beforeend', '<div class="set-row click" role="button" tabindex="0" data-act="wk27"><div class="grow"><div>' + Lx('Her güne bir arayüz', 'A look for each day') + '</div><div class="sub">' + (settings().ui21 === 'hafta' ? esc(Lx('Açık, bugün ', 'On, today ') + ui21Name(ui21Cur())) : Lx('Kapalı', 'Off')) + '</div></div>' + icon('right', 'sm') + '</div><div class="set-row click" role="button" tabindex="0" data-act="hn27"><div class="grow"><div>' + Lx('Şerit ve işaretler hangi tarafta?', 'Rail and ticks on which side?') + '</div><div class="sub">' + (settings().hand27 === 'sag' ? Lx('Sağda, sağ başparmağın altında', 'Right') : Lx('Solda', 'Left')) + '</div></div>' + icon('right', 'sm') + '</div>'); } }
    else { const st = [...s.querySelectorAll('[data-act="st16-start"]')].pop(), at2 = st && st.closest('.chips'); (at2 || s).insertAdjacentHTML(at2 ? 'afterend' : 'beforeend', '<div class="set-row click" role="button" tabindex="0" data-act="kp27"><div class="grow"><div>' + Lx('Kaldığın yerden devam', 'Pick up where you left off') + '</div><div class="sub">' + kn27(settings().keep27) + '</div></div>' + icon('right', 'sm') + '</div>'); }
    return t.innerHTML;
  };
})();
const KP27 = () => [[0, Lx('Kapalı', 'Off')], [30, Lx('30 dakika', '30 minutes')], [120, Lx('2 saat', '2 hours')], [1440, Lx('Bütün gün', 'All day')]], kn27 = v => (KP27().find(x => x[0] === (v == null ? 30 : +v)) || KP27()[1])[1];
const week27 = () => { const W = wk27(), on = settings().ui21 === 'hafta', N = ['Pazartesi', 'Salı', 'Çarşamba', 'Perşembe', 'Cuma', 'Cumartesi', 'Pazar'], n = dow(today()); sheet27(Lx('Her güne bir arayüz', 'A look for each day'), '<div class="wk27-o"><span>' + (on ? Lx('Açık', 'On') : Lx('Kapalı', 'Off')) + '</span><button class="switch ' + (on ? 'on' : '') + '" data-act="wk27-t" aria-label="' + Lx('Her güne bir arayüz', 'A look for each day') + '"></button></div>' + W.map((k, i) => '<div class="wk27-r' + (i === n ? ' t' : '') + '"><b>' + (isEn() ? ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'][i] : N[i]) + '</b><select class="input" data-wk27="' + i + '" aria-label="' + N[i] + '">' + UI21_K.map(x => '<option value="' + x + '"' + (x === k ? ' selected' : '') + '>' + esc(ui21Name(x)) + '</option>').join('') + '</select></div>').join('')); };
const set27 = async o => { const st = settings(); Object.assign(st, o); await save(st, { silent: true }); applyTheme(); render(); };
document.addEventListener('change', async e => { const i = e.target.dataset && e.target.dataset.wk27; if (i == null) return; const w = {}; wk27().forEach((k, j) => { w[j] = k; }); w[i] = e.target.value; await set27({ wk27: w, ui21: 'hafta', u26: 1 }); week27(); });
const hand27 = () => sheet27(Lx('Şerit ve işaretler hangi tarafta?', 'Rail and ticks on which side?'), '<p class="muted sm" style="margin-top:0">' + Lx('Kenar arayüzündeki şerit ve görevlerin işaret kutusu bu tarafa geçer.', 'Moves the side rail and the task ticks.') + '</p>' + chips27('hn27-s', [['sol', Lx('Solda', 'Left')], ['sag', Lx('Sağda', 'Right')]], settings().hand27 === 'sag' ? 'sag' : 'sol')), keep27 = () => sheet27(Lx('Kaldığın yerden devam', 'Pick up where you left off'), '<p class="muted sm" style="margin-top:0">' + Lx('Uygulama kapanıp yeniden açılınca aynı sayfa, aynı bölüm ve açık oyun geri gelir. Ne kadar süre hatırlasın?', 'Reopens the same page, section and game. For how long?') + '</p>' + chips27('kp27-s', KP27(), settings().keep27 == null ? 30 : settings().keep27));
Object.assign(ACTIONS, {
  'wk27': week27, 'hn27': hand27, 'kp27': keep27,
  'wk27-t': async () => { const on = settings().ui21 === 'hafta', w = {}; wk27().forEach((k, j) => { w[j] = k; }); await set27(on ? { ui21: ui21Cur() } : { ui21: 'hafta', wk27: w, u26: 1 }); week27(); },
  'hn27-s': async el => { await set27({ hand27: el.dataset.v }); hand27(); }, 'kp27-s': async el => { await set27({ keep27: +el.dataset.v }); keep27(); toast(kn27(+el.dataset.v)); }
});
add27('settings', 1, [['week', 'week27', 'Her güne biri', 'Weekly', 'Her güne bir arayüz', week27], ['hand', 'hand27', 'Sağ sol', 'Side', 'Şerit ve işaretler sağda mı solda mı', hand27], ['keep', 'clock', 'Devam', 'Resume', 'Kaldığın yerden devam süresi', keep27]]);

/* ===================== 14) Beş arayüz: her birinin kendi inceliği ===================== */
const pvT27 = L => { const o = []; L.forEach(e => (e.matches('b,h3,.u') ? [e] : [...e.querySelectorAll('h3,b.u,.ag-t,.pt23 b,.set-row .grow>div:first-child,.otd-h b,b')]).forEach(x => { const t = x.textContent.trim().replace(/\s+/g, ' '); if (t.length > 2 && t.length < 34 && !/^[\d%.,:/ ]+$/.test(t) && !o.includes(t)) o.push(t); })); return o.slice(0, 3).join(', '); };
function pv27(k, s) { // kapalı çekmecenin altında ne olduğu
  if (k === 'pencere' || s.id === 'proj' || s.id === 'wait') return pv30(s.id);
  try {
    const t0 = today(), nm = (L, f) => L.slice(0, 2).map(f).join(', ');
    if (k === 'agenda') { const od = list('task').filter(t => !t.done); return { list: () => { const L = agDay(t0, agCfg()).filter(x => !x.done); return L.length ? Lx('Bugün ' + L.length + ' iş', L.length + ' today') : Lx('Bugün boş', 'Free today'); }, week: () => { const h = hrs27(weekStart(S.calSel || t0)).tot; return h ? hm27(h) + Lx(' dolu', ' planned') : Lx('Saatli iş yok', 'Nothing timed'); }, month: () => parseYmd(S.calSel || t0).toLocaleDateString(TR, { month: 'long', year: 'numeric' }), tasks: () => { const u = od.filter(t => !t.due).length; return Lx(od.length + ' bekliyor', od.length + ' open') + (u ? Lx(', ' + u + ' tarihsiz', ', ' + u + ' undated') : ''); }, routines: () => nm(list('routine'), r => r.title), habits: () => nm(list('habit'), h => h.title) }[s.id]?.() || ''; }
    if (k === 'info') { const L = list('note').filter(n => (s.id === 'arch') === !!n.archived && (['all', 'arch'].includes(s.id) || (n.kind || 'text') === s.id)).sort((a, b) => (b.updated || 0) - (a.updated || 0)); return nm(L, n => n.hide ? Lx('Gizli not', 'Hidden note') : nt27(n).slice(0, 22)); }
    if (k === 'today' && s.id === 'plan') { const g = wgGet().items || []; return g.length ? nm(g, x => x.t) : Lx('Haftanın hedefini yaz', 'Set a goal for the week'); }
    if (k === 'today' && s.id === 'gun') { const d = dayGet(t0) || {}; return d.mood != null ? Lx('Bugün ', 'Today ') + MOODS[d.mood] : Lx('Bugün nasılsın?', 'How are you today?'); }
    if (k === 'tools' || k === 'games') return s.id === 'games' ? (() => { const u = GAMES.filter(g => GDEF[g[0]] && g7Unfinished(g[0])); return u.length ? Lx('Yarım: ', 'Unfinished: ') + tr(u[0][1]) : Lx(GAMES.length + ' oyun', GAMES.length + ' games'); })() : nm(TOOLS, t => tr(t[1]));
    if (k === 'settings') return { look: () => ui21Name(ui21Cur()) + ', ' + ((FONT24.find(f => f[0] === settings().font) || [])[1] || ''), use: () => Lx('Açılış, bildirim, sesler', 'Start, alerts, sounds'), data: () => Drive.on() || Cal.on() ? Lx('Google bağlı', 'Google connected') : Lx('Google bağlı değil', 'Google not connected'), adv: () => 'PUSULA ' + VERSION }[s.id]?.() || '';
    return s.els ? pvT27(s.els) : '';
  } catch (e) { return ''; }
}
(function () {
  const ag = SEC26.agenda; SEC26.agenda = function (c) { const s = (ag || seg26)(c); if (s) s.forEach(x => { if (x.id === 'tasks') x.n = list('task').filter(t => !t.done && (!t.due || t.due < today())).length || ''; if (x.id === 'habits') x.n = planOn('habits') ? list('habit').filter(h => habitScheduled(h, today()) && !(h.log || {})[today()]).length || '' : ''; }); return s; };
  const b26 = build26; window.build26 = function (k, c) {
    const r = b26.apply(this, arguments), sk = ui21Cur(), L = S.s26 || []; try {
      if (sk === 'cekmece') c.querySelectorAll('.dr26:not(.on)>.dr-h').forEach(b => { const s = L.find(x => x.id === b.dataset.i), t = s && pv27(k, s), n = b.querySelector('span'); if (t && n) n.insertAdjacentHTML('beforeend', '<small class="u">' + esc(t) + '</small>'); });
      if (sk === 'ekran') { const b = c.querySelector('.bk26'); if (b) { const w = document.createElement('div'); w.className = 'sb27'; b.before(w); w.append(b); w.insertAdjacentHTML('beforeend', '<nav>' + L.map(s => '<button class="' + (s.name === (b.textContent || '').trim() ? 'on' : '') + '" style="--sc:' + ch26(s.ic) + '" data-act="s26" data-i="' + esc(s.id) + '" aria-label="' + esc(s.name) + '">' + icon(s.ic) + '</button>').join('') + '</nav>'); } }
      if (sk === 'kenar') c.querySelectorAll('.kn-b span').forEach(e => { if (e.textContent === 'Alışkanlıklar') e.textContent = 'Alışkan\u00adlıklar'; });
    } catch (e) { console.warn('look27', e); } return r;
  };
  // kumanda: aşağı kaydırırken panel çekilir, yukarı kaydırınca ya da durunca başa dönünce gelir; tutamaçtan parmakla da kapanır
  let y0 = 0, acc = 0; const fold = on => { const p = $('#view .kp26'); if (!p) return document.documentElement.classList.remove('kpf27'); if (on) { const t = p.querySelector('.kp-t'); p.style.setProperty('--ky', Math.max(0, p.offsetHeight - (t ? 72 : 22)) + 'px'); } document.documentElement.classList.toggle('kpf27', on); };
  window.addEventListener('scroll', () => { if (ui21Cur() !== 'kumanda' || S.tab == null) return; const y = window.scrollY, d = y - y0; y0 = y; acc = Math.sign(d) === Math.sign(acc) ? acc + d : d; const end = y + innerHeight > document.documentElement.scrollHeight - 30, F = document.documentElement.classList.contains('kpf27'); if (y < 24 || end) { if (F) fold(false); return; } if (!F && acc > 36 && !(document.activeElement && document.activeElement.closest && document.activeElement.closest('.kp26 input'))) fold(true); else if (F && acc < -20) fold(false); }, { passive: true });
  let hy = null; document.addEventListener('pointerdown', e => { hy = e.target.closest && e.target.closest('.kp-h') ? e.clientY : null; if (document.documentElement.classList.contains('kpf27') && e.target.closest && e.target.closest('.kp-h')) { fold(false); hy = 'x'; } });
  document.addEventListener('click', e => { if (hy === 'x' && e.target.closest && e.target.closest('.kp-h')) { hy = null; e.stopImmediatePropagation(); e.preventDefault(); } }, true);
  document.addEventListener('pointerup', e => { if (hy == null || hy === 'x') return; const d = e.clientY - hy, cl = lsGet('pusula.kp26', '') === '1'; hy = null; if ((d > 26 && !cl) || (d < -26 && cl)) ACTIONS['kp26'](); });
  const rn = render; window.render = function () { const p = page27(); if (p !== W27.fp) { W27.fp = p; document.documentElement.classList.remove('kpf27'); y0 = 0; acc = 0; } return rn.apply(this, arguments); };
})();

HIST.unshift(['7.3', 'Açılış titremesi ve sayfa geçişindeki yenilenme bitti, uygulama kaldığın yerden (açık oyun dâhil) devam ediyor. Oyunların boyu tek hesapla, bir daha küçük kalmıyor. Yeni sürüm dosyaları doğrulanıp arka planda kuruluyor. Beş arayüz geliştirildi, her sayfaya üç yenilik geldi.']);
NEW54.splice(0, NEW54.length,
  ['🚀', 'Açılış', 'Uygulama açılırken son ekranın hemen görünür. 30 dakika içinde dönersen aynı sayfada, aynı oyundasın.'],
  ['🧩', 'Oyunlar', 'Ekran boyuna göre bir kez ölçülür, küçük kalmaz. Duraklat, rekorla yarış, aynı bulmacayı baştan çöz.'],
  ['✅', 'Bugün', 'Birçok işi birden bitir ya da ertele. Geciktiysen kalan saatli işleri birlikte ileri al. İşleri kısa ya da önemliye göre sırala.'],
  ['📅', 'Ajanda', 'Haftada bir işi basılı tutup sürükle. Beğendiğin haftayı şablon yap. Saatlerin nereye gittiğini gör.'],
  ['📝', 'Notlar', 'Notu seçtiğin gün hatırlat, listede gizle, listeyi baştan kullan.'],
  ['🌅', 'Ufuk', 'Haftanın izi, şehirlerle ortak saat, günün sözüne kendi sözlerin.'],
  ['📮', 'Posta', 'Cevap beklediğin yazışmalar, kargo ve bilet postaları, mektubu dinle.'],
  ['🧰', 'Araçlar', 'Turlu sayaç, sık çevirdiğin birimler tek dokunuşta, liste sakla ve takımlara böl.'],
  ['☰', 'Menü ve Ayarlar', 'Önündeki 7 gün, sayılarla PUSULA, yenilikleri dene. Her güne bir arayüz, şerit tarafı, devam süresi.']);
