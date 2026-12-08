'use strict';
/* PUSULA 3.0 — Yeni yapı (8 Aralık 2026: "uygulamanın yapısını değiştir, şaşırt").
   1 Temiz sayfa: Google bağlantıları dışında her şeyi sıfırlama (seçmeli, öncesinde yerel yedek)
   2 Alt menü: 4 yer + Menü; hangi 4 bölümün altta duracağı seçilir. Menü: tüm bölümler tek ekranda
   3 Ajanda: görev, etkinlik, Google Takvim, tekrarlı iş ve ödemeler tek akışta (Liste · Hafta · Ay), ayarlanabilir
   4 Eylem kartı: her kayda dokununca Tamamla · Ertele · Bu seferlik atla · İptal et · Düzenle
   5 Cüzdan: Özet blokları ve hızlı düğmeler düzenlenebilir, açılış sekmesi seçilebilir */

Object.assign(ICONS, {
  menu: '<circle cx="6" cy="6" r="1.6"/><circle cx="12" cy="6" r="1.6"/><circle cx="18" cy="6" r="1.6"/><circle cx="6" cy="12" r="1.6"/><circle cx="12" cy="12" r="1.6"/><circle cx="18" cy="12" r="1.6"/><circle cx="6" cy="18" r="1.6"/><circle cx="12" cy="18" r="1.6"/><circle cx="18" cy="18" r="1.6"/>',
  agenda: '<rect x="3.5" y="5" width="17" height="15.5" rx="3"/><path d="M3.5 10h17M8 3v4M16 3v4M7.5 14h3M13.5 14h3M7.5 17.5h3"/>',
  skip: '<path d="M5 6l7 6-7 6zM13 6l7 6-7 6z"/>',
  ban: '<circle cx="12" cy="12" r="8.5"/><path d="M6 6l12 12"/>',
  later: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/><path d="M17 3.5l3 3"/>',
  broom: '<path d="M14 4l-4 8M7 12h8l2 8H5z"/><path d="M9 16v4M13 16v4"/>'
});
lsSet('pusula.v2tour', '1'); // 2.0 tanıtımı yerine 3.0 karşılaması gelir

/* ----- başlıklar ----- */
Object.assign(TITLES, {
  agenda: { tr: ['Ajanda', 'Takvim-i Vekayi'], en: ['Agenda', 'The Daily Chronicle'] },
  menu: { tr: ['Menü', 'Her şey burada'], en: ['Menu', 'Everything’s here'] }
});
Object.assign(TITLE_OPTS, {
  agenda: { tr: [['Ajanda', 'Program'], ['Takvim-i Vekayi', 'Zaman makinesi', 'Sıra sende']], en: [['Agenda', 'Schedule'], ['The Daily Chronicle', 'Time machine', 'Your move']] },
  menu: { tr: [['Menü', 'Tüm bölümler'], ['Her şey burada', 'Kumanda odası', 'Alet edevat']], en: [['Menu', 'All sections'], ['Everything’s here', 'Control room', 'Bits and bobs']] }
});
['agenda', 'menu'].forEach(k => { TITLE_SUGGEST[k] = { tr: TITLE_OPTS[k].tr[1], en: TITLE_OPTS[k].en[1] }; });
SEC_COL.agenda = SEC_COL.plan; SEC_COL.menu = SEC_COL.settings;

/* ===================== 2: alt menü + Menü ===================== */
const NAV_IC = { today: 'today', agenda: 'agenda', money: 'wallet', info: 'info', plan: 'goal', mail: 'mail', tools: 'tools', menu: 'menu' };
const NAV_CAND = ['today', 'agenda', 'money', 'info', 'plan', 'mail', 'tools'];
function navKeys() {
  const n = settings().nav; const ok = k => NAV_CAND.includes(k) && (k !== 'mail' || typeof Mail !== 'undefined') && (k !== 'plan' || planSubs().length) && (k !== 'info' || infoSubs().length);
  const v = (Array.isArray(n) ? n : ['today', 'agenda', 'money', 'info']).filter(ok).slice(0, 4);
  return v.length ? v : ['today'];
}
window.visibleTabs = function () { return NAV_CAND.concat('menu').map(k => ({ k, icon: NAV_IC[k] })); };
(function () {
  const orig = viewSettings;
  window.viewSettings = function () {
    if (S.tab === 'agenda') return viewAgenda();
    if (S.tab === 'menu') return viewMenu();
    return orig().replace(/<div class="set-sub">Alt menü<\/div>[\s\S]*?(?=<div class="set-sub">Bilgi<\/div>)/, '<div class="set-sub">Alt menü</div><div class="set-row click" data-act="nav-edit">' + icon('menu') + '<div class="grow"><div>' + tr('Alt menüyü düzenle') + '</div><div class="sub">' + tr('Altta hangi 4 bölüm dursun; gerisi Menü’de') + '</div></div>' + icon('right') + '</div>');
  };
  const prevEye = v2Eye;
  window.v2Eye = function () {
    if (S.tab === 'agenda') return parseYmd(S.calSel || today()).toLocaleDateString(TR, { month: 'long', year: 'numeric' });
    if (S.tab === 'menu') return 'PUSULA ' + VERSION;
    return prevEye();
  };
  const orig2 = render;
  window.render = function () {
    orig2.apply(this, arguments);
    if (S.tab === 'agenda' || S.tab === 'menu') { $('#pageTitle').textContent = T(S.tab); $('#pageTitle').classList.toggle('long', T(S.tab).length > 10); }
    if (S.tab === 'menu') $('#fab').hidden = true;
    const nav = navKeys(), cur = S.tab === 'settings' ? '' : nav.includes(S.tab) ? S.tab : 'menu';
    $('#tabbar').innerHTML = nav.concat('menu').map(k => '<button class="tab ' + (cur === k ? 'on' : '') + '" data-act="tab" data-k="' + k + '">' + icon(NAV_IC[k]) + '<span class="u">' + esc(TL(k)) + '</span></button>').join('');
  };
  const go = ACTIONS.go;
  ACTIONS.go = el => { const k = el.dataset.k; if (k === 'tasks' || k === 'calendar' || k === 'routines') { if (k === 'calendar') { S.calSel = today(); S.calMonth = null; } S.agView = null; return navTo('agenda'); } return go(el); };
  const fab = ACTIONS.fab;
  ACTIONS.fab = el => S.tab === 'agenda' ? agNewSheet(S.calSel || today()) : fab(el);
  const tab = ACTIONS.tab;
  ACTIONS.tab = el => { if (el.dataset.k === 'money' && S.tab !== 'money') S.moneySub = settings().wStart || 'summary'; if (el.dataset.k === 'agenda' && S.tab !== 'agenda') S.agView = null; return tab(el); };
})();
function navTo(k, sub) {
  if (k === 'plan' && sub) S.planSub = sub; if (k === 'info' && sub) S.infoSub = sub; if (k === 'tools' && sub) { S.toolsSub = sub; lsSet('pusula.toolsSub', sub); }
  if (k === 'settings') return ACTIONS['open-settings']();
  if (S.tab === k) { window.scrollTo(0, 0); return render(); }
  ACTIONS.tab({ dataset: { k } });
}
function viewMenu() {
  const T2 = (k, ic, act, label, sub) => '<button class="mn-tile" data-act="mn-go" data-k="' + act + '">' + icon(ic) + '<b class="u">' + esc(label) + '</b>' + (sub ? '<span>' + sub + '</span>' : '') + '</button>';
  const open = list('task').filter(t => !t.done).length, t0 = today();
  const tiles = [T2('agenda', 'agenda', 'agenda', T('agenda'), tr('Her şey tek akışta'))];
  if (planOn('tasks')) tiles.push(T2('tasks', 'task', 'plan:tasks', T('tasks'), open + ' ' + tr('bekleyen')));
  if (planOn('calendar')) tiles.push(T2('calendar', 'event', 'plan:calendar', T('calendar'), tr('Ay · Hafta · Gün')));
  if (planOn('routines')) tiles.push(T2('routines', 'repeat', 'plan:routines', T('routines'), list('routine').length + ' ' + tr('iş')));
  if (planOn('habits')) tiles.push(T2('habits', 'habit', 'plan:habits', T('habits'), list('habit').filter(h => (h.log || {})[t0]).length + '/' + list('habit').filter(h => habitScheduled(h, t0)).length + ' ' + tr('bugün')));
  tiles.push(T2('money', 'wallet', 'money', T('money'), tr('Bakiye, hareket, ödeme')));
  if (settings().notes) tiles.push(T2('notes', 'note', 'info:notes', T('notes'), list('note').length + ' ' + tr('not')));
  customMods().forEach(m => tiles.push(T2('c', CTYPES[m.type][2], (m.home === 'info' ? 'info:' : 'plan:') + 'c:' + m.id, m.name, tr(CTYPES[m.type][0]))));
  if (typeof Mail !== 'undefined') tiles.push(T2('mail', 'mail', 'mail', T('mail'), Mail.on() ? 'Gmail' : tr('Bağlı değil')));
  tiles.push(T2('tools', 'tools', 'tools:tools', T('tools'), tr('Hesap, odak, çevirici…')));
  tiles.push(T2('games', 'dice', 'tools:games', tr('Oyunlar'), tr('Mayın, Sudoku, Kelime…')));
  const nav = navKeys();
  const row = (act, ic, t, d) => '<button class="row mn-row" data-act="' + act + '">' + icon(ic, 'sm') + '<div class="row-main"><div class="row-title">' + tr(t) + '</div>' + (d ? '<div class="row-meta">' + tr(d) + '</div>' : '') + '</div>' + icon('right', 'sm') + '</button>';
  return '<button class="mn-search" data-act="gsearch">' + icon('find', 'sm') + '<span>' + tr('Her yerde ara: görev, not, harcama…') + '</span></button>' +
    '<div class="mn-grid">' + tiles.join('') + '</div>' +
    '<div class="section-title"><span>' + tr('Alt menü') + '</span><button class="link" data-act="nav-edit">' + tr('Düzenle') + '</button></div>' +
    '<div class="mn-nav">' + nav.map(k => '<span>' + icon(NAV_IC[k], 'sm') + '<b class="u">' + esc(TL(k)) + '</b></span>').join('') + '<span class="mn-nav-m">' + icon('menu', 'sm') + '<b>' + esc(TL('menu')) + '</b></span></div>' +
    '<div class="card mn-list">' + row('open-settings', 'settings', 'Ayarlar', 'Görünüm, başlıklar, Google, yedek') + row('undo-open', 'undo', 'Son işlemler', 'Geri alınabilen son 20 işlem') +
    (typeof dnOpen === 'function' ? row('devnotes', 'idea', 'Güncelleme notları', 'Aklına geleni yaz, bana aktar') : '') +
    row('tour-open', 'today', 'PUSULA 3.0 tanıtımı', '') + row('fresh-open', 'broom', 'Temiz sayfa', 'Google bağlantıları dışında her şeyi sıfırla') + '</div>';
}
function navEdit() {
  const st = settings(), nav = navKeys();
  const rest = NAV_CAND.filter(k => !nav.includes(k) && (k !== 'mail' || typeof Mail !== 'undefined'));
  const r = (k, i, on) => '<div class="set-row">' + icon(NAV_IC[k], 'sm') + '<div class="grow u">' + esc(TL(k)) + '</div>' + (on ? '<div class="order-btns"><button class="icon-btn" data-act="nav-mv" data-i="' + i + '" data-dir="-1" ' + (i === 0 ? 'disabled' : '') + ' aria-label="Yukarı">' + icon('up') + '</button><button class="icon-btn" data-act="nav-mv" data-i="' + i + '" data-dir="1" ' + (i === nav.length - 1 ? 'disabled' : '') + ' aria-label="Aşağı">' + icon('down') + '</button></div>' : '') +
    '<button class="switch ' + (on ? 'on' : '') + '" data-act="nav-tg" data-k="' + k + '" aria-label="Aç/kapat"></button></div>';
  openSheet(sheetHead(tr('Alt menü')) + '<div class="sheet-body"><p class="muted sm" style="margin-top:0">' + tr('Altta en fazla 4 bölüm durur; en sağda hep Menü olur. Altta olmayanlar Menü’den açılır.') + '</p>' +
    '<div class="set-sub">' + tr('Altta') + ' (' + nav.length + '/4)</div>' + nav.map((k, i) => r(k, i, true)).join('') +
    (rest.length ? '<div class="set-sub">' + tr('Menü’de') + '</div>' + rest.map(k => r(k, 0, false)).join('') : '') + '</div>', { onClose: () => setTimeout(render, 0) });
}

/* ===================== 3: Ajanda ===================== */
const AG_DEF = { view: 'list', range: 14, types: { task: true, event: true, routine: true, pay: true }, done: false, overdue: true, undated: true, tap: 'card' };
function agCfg() { const c = settings().agenda || {}; return Object.assign({}, AG_DEF, c, { types: Object.assign({}, AG_DEF.types, c.types || {}) }); }
async function agSet(patch) { const st = settings(); st.agenda = Object.assign(agCfg(), patch); await saveSettings(); }
const AG_T = { task: ['Görev', 'task'], event: ['Etkinlik', 'event'], routine: ['Tekrarlı', 'repeat'], pay: ['Ödeme', 'wallet'] };
function doneToday(id) { const t = S.items.get(id); return !!(t && t.done && t.doneAt && ymd(new Date(t.doneAt)) === today()); }
const attrOf = (a, k) => { const m = new RegExp('data-' + k + '="([^"]*)"').exec(a || ''); return m ? m[1] : ''; };
function payOn(r, d) {
  if (!r || r.paused || !r.next || r.undated || d < r.next) return false; if (d === r.next) return true; if (!r.rec) return false;
  let x = r.next; for (let i = 0; i < 400; i++) { x = nextOcc(x, r.rec); if (r.rec.until && x > r.rec.until) return false; if (x === d) return true; if (x > d) return false; }
  return false;
}
function agDay(d, cfg) {
  const out = [];
  (typeof dayItems === 'function' ? dayItems(d) : []).forEach(x => {
    const t = x.k === 'task' ? 'task' : x.k === 'rt' ? 'routine' : 'event'; if (!cfg.types[t]) return;
    if (x.k === 'task' && x.done && !cfg.done && !doneToday(attrOf(x.attr, 'id'))) return; // 4.2.3: bugün bitirilen yerinde kalsın, satırlar kaymasın
    out.push({ t, k: x.k, time: x.time, end: x.end, title: x.title, done: x.done, color: x.color, rep: x.rep, id: attrOf(x.attr, 'id'), gid: attrOf(x.attr, 'gid'), d });
  });
  if (cfg.types.pay && typeof regs === 'function') regs().forEach(r => { if (payOn(r, d)) out.push({ t: 'pay', k: 'pay', time: r.time || '', title: r.title, r, id: r.id, d, rep: !!r.rec }); });
  return out.sort((a, b) => (a.time ? 1 : 0) - (b.time ? 1 : 0) || (a.time || '').localeCompare(b.time || ''));
}
function agOverdue(cfg) {
  const t0 = today(), out = [];
  if (cfg.types.task && planOn('tasks')) list('task').filter(t => t.due && t.due < t0 && (!t.done || doneToday(t.id))).sort(taskSort).forEach(t => out.push({ t: 'task', k: 'task', time: t.time || '', title: t.title, id: t.id, d: t.due, late: t.done ? '' : t.due, done: !!t.done }));
  if (cfg.types.routine) list('routine').filter(r => r.next && r.next < t0).forEach(r => out.push({ t: 'routine', k: 'rt', time: r.time || '', title: r.title, id: r.id, d: r.next, late: r.next, rep: true }));
  if (cfg.types.pay && typeof regs === 'function') regs().filter(r => r.next && r.next < t0 && !r.paused && r.mode !== 'auto' && !r.undated).forEach(r => out.push({ t: 'pay', k: 'pay', time: r.time || '', title: r.title, r, id: r.id, d: r.next, late: r.next, rep: !!r.rec }));
  return out;
}
function agRow(x) {
  const c = x.t === 'pay' ? (x.r.dir === 'in' ? 'in' : 'out') : '';
  const chk = x.t === 'task' ? '<button class="check ' + (x.done ? 'on' : '') + '" data-act="toggle-task" data-id="' + x.id + '" aria-label="Tamamla">' + icon('check') + '</button>'
    : x.t === 'routine' ? '<button class="check" data-act="rt-done" data-id="' + x.id + '" aria-label="Yaptım">' + icon('check') + '</button>'
    : x.t === 'pay' && x.r.mode !== 'auto' ? '<button class="check" data-act="reg-pay" data-id="' + x.id + '" aria-label="Ödendi">' + icon('check') + '</button>' : '<span class="ag-nochk"></span>';
  const meta = [tr(AG_T[x.t][0])];
  if (x.k === 'gev') { const e = Cal.findEvent(x.gid); if (e && e.calName) meta[0] = esc(e.calName); }
  if (x.late) meta.push('<span class="danger">' + esc(relDay(x.late)) + '</span>');
  if (x.rep) meta.push(icon('repeat', 'xs'));
  return '<div class="ag-row t-' + x.t + (x.done ? ' done' : '') + '" data-act="ag-open" data-t="' + (x.k === 'gev' ? 'gev' : x.t) + '" data-id="' + esc(x.id || '') + '" data-gid="' + esc(x.gid || '') + '" data-d="' + x.d + '">' + chk +
    '<span class="ag-time">' + (x.time ? x.time + (x.end ? '<small>' + x.end + '</small>' : '') : '') + '</span><span class="ag-bar"' + (x.color ? ' style="background:' + esc(x.color) + '"' : '') + '></span>' +
    '<span class="ag-main"><span class="ag-title u">' + esc(x.title) + '</span><span class="ag-meta">' + meta.join(' · ') + '</span></span>' +
    (x.t === 'pay' ? '<b class="ag-amt ' + (c === 'in' ? 'pos' : 'neg') + '">' + fmtTL(c === 'in' ? x.r.amount : -x.r.amount, true) + '</b>' : '') + '</div>';
}
function agEnsureCal(from, days) {
  if (!Cal.ready() || Cal.busy) return;
  const ms = new Set(); for (let i = 0; i <= days; i += 7) ms.add(addDays(from, i).slice(0, 7)); ms.add(addDays(from, days).slice(0, 7));
  ms.forEach(m => { if (!Cal.fetched[m] || Date.now() - Cal.fetched[m] > 300000) { Cal.fetched[m] = Date.now(); Cal.fetchMonth(m).then(() => { if (S.tab === 'agenda' && !$('#sheetRoot').classList.contains('open')) bgRender(); }).catch(e => console.warn(e)); } });
}
function agStrip(sel, cfg) {
  const ws = addDays(sel, -dow(sel)), t0 = today();
  let h = '<div class="ag-strip"><button class="icon-btn" data-act="ag-week" data-n="-7" aria-label="' + esc(tr('Önceki hafta')) + '">' + icon('left', 'sm') + '</button>';
  for (let i = 0; i < 7; i++) { const d = addDays(ws, i), n = agDay(d, cfg).length; h += '<button class="ag-sd' + (d === sel ? ' sel' : '') + (d === t0 ? ' today' : '') + '" data-act="ag-day" data-d="' + d + '"><span>' + DAYS[i] + '</span><b>' + (+d.slice(8)) + '</b><i>' + (n ? '•'.repeat(Math.min(3, n)) : '') + '</i></button>'; }
  return h + '<button class="icon-btn" data-act="ag-week" data-n="7" aria-label="' + esc(tr('Sonraki hafta')) + '">' + icon('right', 'sm') + '</button></div>';
}
function agDayHead(d) {
  const t0 = today(), rel = d === t0 ? tr('Bugün') : d === addDays(t0, 1) ? tr('Yarın') : d === addDays(t0, -1) ? tr('Dün') : '';
  const dt = parseYmd(d);
  return '<div class="ag-dh' + (d === t0 ? ' today' : '') + '"><b class="ag-dn">' + dt.getDate() + '</b><span class="ag-dw">' + dt.toLocaleDateString(TR, { weekday: 'long' }) + '<small>' + dt.toLocaleDateString(TR, { month: 'long' }) + (rel ? ' · ' + rel : '') + '</small></span><button class="icon-btn ag-add" data-act="ag-add" data-d="' + d + '" aria-label="' + esc(tr('Ekle')) + '">' + icon('plus', 'sm') + '</button></div>';
}
function agList(cfg) {
  const t0 = today(), start = S.calSel || t0, days = cfg.range + (S.agMore || 0);
  agEnsureCal(start, days);
  let h = agStrip(start, cfg);
  if (cfg.overdue && start <= t0) { const ov = agOverdue(cfg); if (ov.length) h += '<div class="ag-sec danger">' + icon('clock', 'sm') + '<span>' + tr('Gecikmiş') + '</span><b>' + ov.length + '</b></div><div class="card ag-card">' + ov.map(agRow).join('') + '</div>'; }
  let shown = 0;
  for (let i = 0; i < days; i++) {
    const d = addDays(start, i), its = agDay(d, cfg);
    if (!its.length && i > 0) continue; shown++;
    h += '<div class="ag-day">' + agDayHead(d) + (its.length ? '<div class="card ag-card">' + its.map(agRow).join('') + '</div>' : '<button class="ag-empty" data-act="ag-add" data-d="' + d + '">' + tr('Bu gün boş. Eklemek için dokun.') + '</button>') + '</div>';
  }
  h += '<button class="btn block ag-more" data-act="ag-more">' + icon('down', 'sm') + ' <span>' + Lx(days + ' günden sonrası: +' + 14 + ' gün', 'Show 14 more days') + '</span></button>';
  if (cfg.undated) {
    const und = (cfg.types.task && planOn('tasks') ? list('task').filter(t => !t.done && !t.due).map(t => ({ t: 'task', k: 'task', time: '', title: t.title, id: t.id, d: '' })) : [])
      .concat(cfg.types.pay && typeof regs === 'function' ? regs().filter(r => r.undated && !r.paused).map(r => ({ t: 'pay', k: 'pay', time: '', title: r.title, r, id: r.id, d: '' })) : []);
    if (und.length) h += '<div class="ag-sec">' + icon('tag', 'sm') + '<span>' + tr('Tarihsiz') + '</span><b>' + und.length + '</b></div><div class="card ag-card">' + und.map(agRow).join('') + '</div>';
  }
  return h;
}
function viewAgenda() {
  const cfg = agCfg(), v = S.agView || cfg.view; if (!S.calSel) S.calSel = today();
  const views = [['list', 'Liste'], ['week', 'Hafta'], ['month', 'Ay']];
  const chips = Object.keys(AG_T).map(k => '<button class="chip sm ag-f ' + (cfg.types[k] ? 'on' : '') + '" data-act="ag-type" data-k="' + k + '">' + icon(AG_T[k][1], 'xs') + ' ' + tr(AG_T[k][0] === 'Tekrarlı' ? 'Tekrarlı işler' : AG_T[k][0] + 'ler').replace('Ödemeler', tr('Ödemeler')) + '</button>').join('');
  let h = '<div class="ag-top"><div class="seg ag-views">' + views.map(x => '<button class="' + (v === x[0] ? 'on' : '') + '" data-act="ag-view" data-v="' + x[0] + '">' + tr(x[1]) + '</button>').join('') + '</div>' +
    '<button class="icon-btn ag-today" data-act="ag-today" aria-label="' + esc(tr('Bugün')) + '">' + icon('today', 'sm') + '</button><button class="icon-btn ag-gear" data-act="ag-settings" aria-label="' + esc(tr('Ajanda ayarları')) + '">' + icon('settings', 'sm') + '</button></div>';
  if (v === 'list' && settings().agChips) h += '<div class="chips ag-chips">' + chips + '</div>'; // 4.1: süzgeçler çark simgesinde
  if (v === 'week') return h + viewCalWeek();
  if (v === 'month') return h + viewCalMonth();
  return h + agList(cfg);
}
function agSettings() {
  const c = agCfg();
  const sw = (k, t, d, on) => '<div class="set-row"><div class="grow"><div>' + tr(t) + '</div>' + (d ? '<div class="sub">' + tr(d) + '</div>' : '') + '</div><button class="switch ' + (on ? 'on' : '') + '" data-act="ag-sw" data-k="' + k + '" aria-label="Aç/kapat"></button></div>';
  const sg = (k, opts, cur) => '<div class="seg">' + opts.map(o => '<button class="' + (String(cur) === String(o[0]) ? 'on' : '') + '" data-act="ag-cfg" data-k="' + k + '" data-v="' + o[0] + '">' + tr(o[1]) + '</button>').join('') + '</div>';
  openSheet(sheetHead(tr('Ajanda ayarları')) + '<div class="sheet-body">' +
    '<div class="set-sub">' + tr('Açılınca') + '</div>' + sg('view', [['list', 'Liste'], ['week', 'Hafta'], ['month', 'Ay']], c.view) +
    '<div class="set-sub">' + tr('Listede kaç gün') + '</div>' + sg('range', [[7, '7 gün'], [14, '14 gün'], [30, '30 gün'], [60, '60 gün']], c.range) +
    '<div class="set-sub">' + tr('Neler görünsün') + '</div>' + sw('t.task', 'Görevler', '', c.types.task) + sw('t.event', 'Etkinlikler', 'PUSULA ve Google Takvim', c.types.event) + sw('t.routine', 'Tekrarlı işler', '', c.types.routine) + sw('t.pay', 'Ödemeler', 'Planlı ve düzenli ödemeler', c.types.pay) +
    '<div class="set-sub">' + tr('Liste') + '</div>' + sw('overdue', 'Gecikmişler en üstte', '', c.overdue) + sw('undated', 'Tarihsizler en altta', 'Tarihi olmayan görev ve borçlar', c.undated) + sw('done', 'Tamamlanan görevler de görünsün', '', c.done) +
    '<div class="set-sub">' + tr('Bir kayda dokununca') + '</div>' + sg('tap', [['card', 'Eylem kartı'], ['edit', 'Düzenleme ekranı']], c.tap) +
    '<p class="muted sm">' + tr('Eylem kartında: Tamamla, Ertele, Bu seferlik atla, İptal et ve Düzenle. Bu seçim görevler, takvim, tekrarlı işler ve ödemelerin hepsinde geçerli.') + '</p></div>', { onClose: () => setTimeout(render, 0) });
}
function agNewSheet(d) {
  const o = (k, ic, t, s) => '<button class="quick-opt" data-act="ag-new" data-k="' + k + '" data-d="' + d + '">' + icon(ic) + '<span>' + tr(t) + '</span>' + (s ? '<small>' + tr(s) + '</small>' : '') + '</button>';
  openSheet(sheetHead(esc(relDay(d) === fmtShort(d) ? fmtLong(d) : relDay(d) + ' · ' + fmtShort(d))) + '<div class="sheet-body"><div class="quick-grid">' +
    (planOn('tasks') ? o('task', 'task', 'Görev') : '') + o('event', 'event', 'Etkinlik') + (planOn('routines') ? o('routine', 'repeat', 'Tekrarlı iş') : '') +
    (typeof editReg === 'function' ? o('pay', 'wallet', 'Ödeme', 'tek seferlik') + o('reg', 'repeat', 'Düzenli ödeme', 'her ay vb.') : '') + '</div></div>');
}

/* ===================== 4: Eylem kartı ===================== */
const ORIG_ED = { task: ACTIONS['edit-task'], routine: ACTIONS['rt-edit'], pay: ACTIONS['reg-edit'], event: ACTIONS['edit-event'], gev: ACTIONS['gev-edit'] };
function actOpenFromEl(el, t) { openAct(t, el.dataset.id || '', el.dataset.gid || '', el.dataset.d || ''); }
Object.assign(ACTIONS, {
  'edit-task': el => agCfg().tap === 'edit' ? ORIG_ED.task(el) : actOpenFromEl(el, 'task'),
  'rt-edit': el => agCfg().tap === 'edit' ? ORIG_ED.routine(el) : actOpenFromEl(el, 'routine'),
  'reg-edit': el => agCfg().tap === 'edit' ? ORIG_ED.pay(el) : actOpenFromEl(el, 'pay'),
  'edit-event': el => agCfg().tap === 'edit' ? ORIG_ED.event(el) : actOpenFromEl(el, 'event'),
  'gev-edit': el => agCfg().tap === 'edit' ? ORIG_ED.gev(el) : actOpenFromEl(el, 'gev')
});
let ACT = null;
function actItem(a) { return a.t === 'gev' ? Cal.findEvent(a.gid) : S.items.get(a.id); }
function openAct(t, id, gid, d) {
  const a = { t, id, gid, d }, it = actItem(a); if (!it || it.deleted) return;
  if (t === 'event' && !d) a.d = it.date;
  ACT = a;
  const t0 = today(); let when = '', title = it.title, rec = null, notes = '', done = '', amt = '', kind = AG_T[t === 'gev' ? 'event' : t][0];
  if (t === 'task') { when = it.due ? relDay(it.due) + (it.due === t0 || it.due === addDays(t0, 1) ? ' · ' + fmtShort(it.due) : '') + (it.time ? ' · ' + it.time : '') : tr('Tarihsiz'); rec = taskRec(it); notes = it.notes; done = it.done ? (it.cancelled ? tr('İptal edildi') : tr('Tamamlandı')) : ''; }
  if (t === 'routine') { when = it.next ? relDay(it.next) + (it.time ? ' · ' + it.time : '') : '—'; rec = it.rec; notes = it.notes; }
  if (t === 'pay') { when = it.undated ? tr('Tarihi belli değil') : it.next ? relDay(it.next) : '—'; rec = it.rec; amt = fmtTL(it.dir === 'in' ? it.amount : -it.amount, true); kind = it.dir === 'in' ? tr('Gelir') : tr('Ödeme'); if (it.paused) done = tr('Durduruldu'); }
  if (t === 'event') { when = relDay(a.d) + (it.allDay || !it.start ? ' · ' + tr('Tüm gün') : ' · ' + it.start + (it.end ? '–' + it.end : '')); rec = it.rec; notes = it.notes; }
  if (t === 'gev') { when = relDay(it.date) + (it.allDay || !it.start ? ' · ' + tr('Tüm gün') : ' · ' + it.start + (it.end ? '–' + it.end : '')); notes = it.notes; kind = it.calName || 'Google'; }
  const B = (act, ic, label, cls, extra) => '<button class="act-b ' + (cls || '') + '" data-act="' + act + '"' + (extra || '') + '>' + icon(ic, 'sm') + '<span>' + tr(label) + '</span></button>';
  const canDone = (t === 'task' && !it.done) || t === 'routine' || (t === 'pay' && !it.paused);
  const canMove = t !== 'gev' && !(t === 'event' && it.rec) && !(t === 'task' && it.done);
  const recur = !!rec && !(t === 'task' && it.done);
  let acts = '';
  if (canDone) acts += B('ac-done', 'check', t === 'routine' ? 'Yaptım' : t === 'pay' ? (it.dir === 'in' ? 'Geldi' : 'Ödendi') : 'Tamamla', 'primary');
  if (t === 'task' && it.done) acts += B('ac-reopen', 'undo', 'Yeniden aç', 'primary');
  if (recur) acts += B('ac-skip', 'skip', t === 'pay' ? 'Bu ödemeyi atla' : 'Bu seferlik atla');
  acts += B('ac-cancel', 'ban', t === 'task' ? (recur ? 'Tekrarı bitir' : 'İptal et') : t === 'routine' ? 'Tamamen bitir' : t === 'pay' ? (rec ? 'Düzenli ödemeyi bitir' : 'Ödemeyi iptal et') : t === 'event' && rec ? 'Tüm tekrarları sil' : 'Etkinliği iptal et', 'danger');
  const move = canMove ? '<div class="act-move"><span class="act-lbl">' + icon('later', 'sm') + tr('Ertele') + '</span><div class="chips">' +
    [[1, 'Yarın'], [2, '2 gün'], [7, '1 hafta'], [30, '1 ay']].map(x => '<button class="chip sm" data-act="ac-move" data-n="' + x[0] + '">' + tr(x[1]) + '</button>').join('') +
    '<label class="chip sm act-date">' + icon('event', 'xs') + '<input type="date" id="acDate" aria-label="' + esc(tr('Tarih seç')) + '"></label></div></div>' : '';
  openSheet('<div class="act-head t-' + (t === 'gev' ? 'event' : t) + '"><span class="act-kind">' + icon(AG_T[t === 'gev' ? 'event' : t][1], 'xs') + esc(kind) + '</span><button class="icon-btn" data-act="close-sheet" aria-label="Kapat">' + icon('x') + '</button></div>' +
    '<div class="sheet-body act-body"><h2 class="act-title u">' + esc(title) + '</h2><div class="act-when">' + esc(when) + (rec ? ' · ' + icon('repeat', 'xs') + ' ' + esc(recText(rec)) : '') + (amt ? ' · <b>' + amt + '</b>' : '') + (done ? ' · <span class="act-st">' + esc(done) + '</span>' : '') + '</div>' +
    (notes ? '<p class="act-notes u">' + esc(String(notes).slice(0, 240)) + '</p>' : '') +
    '<div class="act-grid">' + acts + '</div>' + move +
    '<div class="act-foot">' + B('ac-edit', 'pen', 'Düzenle') + (t === 'event' && rec ? B('ac-occ', 'x', 'Sadece bu günü sil') : '') + B('ac-del', 'trash', 'Sil') + '</div></div>');
}
function mirror(t, it) { if (t === 'task') Cal.upsertTask(it); else if (t === 'routine') { if (it.toCal) Cal.upsertRoutine(it); else if (it.deleted && it.gev && Cal.ready()) Cal.del(it.gev.cal, it.gev.id).catch(() => {}); } else if (t === 'pay' && typeof regMirror === 'function') regMirror(it); }
async function withUndo(it, t, msg, fn) {
  const snap = clone(strip(it)); await fn(); mirror(t, it); closeSheet(); render();
  toast(msg, { label: tr('Geri al'), fn: async () => { Object.keys(it).forEach(k => { if (!(k in snap) && !k.startsWith('_')) delete it[k]; }); Object.assign(it, snap); it.deleted = !!snap.deleted; await save(it); mirror(t, it); } });
}
Object.assign(ACTIONS, {
  'ac-done': async () => { const a = ACT, it = actItem(a); if (!it) return; closeSheet();
    if (a.t === 'task') return toggleTask(it.id); if (a.t === 'routine') return routineDone(it.id); if (a.t === 'pay') return payWithUndo(it); },
  'ac-reopen': async () => { const it = actItem(ACT); if (!it) return; closeSheet(); return toggleTask(it.id); },
  'ac-move': async el => { const a = ACT, it = actItem(a); if (!it) return; const n = +el.dataset.n, base = a.t === 'task' ? it.due : a.t === 'event' ? it.date : it.next;
    const to = n === 1 ? addDays(today(), 1) : addDays(base && base > today() ? base : today(), n); return actMoveTo(to); },
  'ac-skip': async () => { const a = ACT, it = actItem(a); if (!it) return;
    if (a.t === 'event') return withUndo(it, 'event', tr('Bu günkü tekrar atlandı'), async () => { it.exdates = (it.exdates || []).concat(a.d); await save(it, { silent: true }); });
    if (a.t === 'pay') return withUndo(it, 'pay', tr('Bu ödeme atlandı'), async () => { await regPay(it, true); });
    if (a.t === 'task') { const rc = taskRec(it); let n = nextOcc(it.due || today(), rc); while (n <= today() && it.due && it.due < today()) n = nextOcc(n, rc); if (rc.until && n > rc.until) return ACTIONS['ac-cancel']();
      return withUndo(it, 'task', Lx('Atlandı · sonraki: ', 'Skipped · next: ') + relDay(n), async () => { it.due = n; await save(it, { silent: true }); }); }
    if (a.t === 'routine') { const n = nextOcc(it.next || today(), it.rec); return withUndo(it, 'routine', Lx('Atlandı · sonraki: ', 'Skipped · next: ') + relDay(n), async () => { it.next = n; await save(it, { silent: true }); }); } },
  'ac-cancel': async () => { const a = ACT, it = actItem(a); if (!it) return;
    if (a.t === 'gev') { S.draft = Object.assign({}, it); return ORIG_DEL_EV(); }
    if (a.t === 'task') return withUndo(it, 'task', tr('Görev iptal edildi'), async () => { it.cancelled = true; it.done = true; it.doneAt = Date.now(); await save(it, { silent: true }); });
    const msg = a.t === 'routine' ? tr('Tekrarlı iş bitirildi') : a.t === 'pay' ? tr('Ödeme iptal edildi') : tr('Etkinlik iptal edildi');
    if (a.t === 'routine' && it.gev && Cal.ready()) Cal.del(it.gev.cal, it.gev.id).catch(() => {});
    return withUndo(it, a.t, msg, async () => { await remove(it, { silent: true }); }); },
  'ac-occ': async () => { const a = ACT, it = actItem(a); if (!it) return; return withUndo(it, 'event', tr('Bu günkü tekrar silindi'), async () => { it.exdates = (it.exdates || []).concat(a.d); await save(it, { silent: true }); }); },
  'ac-del': async () => { const a = ACT, it = actItem(a); if (!it) return;
    if (a.t === 'gev') { S.draft = Object.assign({}, it); return ORIG_DEL_EV(); }
    if (a.t === 'routine' && it.gev && Cal.ready()) Cal.del(it.gev.cal, it.gev.id).catch(() => {});
    return withUndo(it, a.t, tr('Silindi'), async () => { await remove(it, { silent: true }); }); },
  'ac-edit': () => { const a = ACT, it = actItem(a); if (!it) return; closeSheet();
    setTimeout(() => { if (a.t === 'task') editTask(it); else if (a.t === 'routine') editRoutine(it); else if (a.t === 'pay') editReg(it); else if (a.t === 'event') editEvent(it, a.d); else editEvent(null, null, it); }, 30); }
});
const ORIG_DEL_EV = ACTIONS['delete-event'];
async function actMoveTo(to) {
  const a = ACT, it = actItem(a); if (!it || !to) return;
  const msg = Lx('Ertelendi · ', 'Moved · ') + relDay(to);
  if (a.t === 'task') return withUndo(it, 'task', msg, async () => { it.due = to; await save(it, { silent: true }); });
  if (a.t === 'routine') return withUndo(it, 'routine', msg, async () => { it.next = to; await save(it, { silent: true }); });
  if (a.t === 'pay') return withUndo(it, 'pay', msg, async () => { it.next = to; it.undated = false; await save(it, { silent: true }); });
  if (a.t === 'event') return withUndo(it, 'event', msg, async () => { it.date = to; await save(it, { silent: true }); });
}
document.addEventListener('change', e => { if (e.target.id === 'acDate' && e.target.value) actMoveTo(e.target.value); });
(function () { // iptal edilen görev: listede "iptal" yazar; tiki kaldırınca iptal de kalkar
  const tr0 = taskRow;
  window.taskRow = function (t) { const h = tr0(t); return t.cancelled && t.done ? h.replace('<div class="row-title">', '<div class="row-title"><span class="cx-tag">' + tr('iptal') + '</span>') : h; };
  const tg = toggleTask;
  window.toggleTask = async function (id) { const t = S.items.get(id); if (t && t.done && t.cancelled) { t.cancelled = false; } return tg(id); };
})();

Object.assign(ACTIONS, {
  'ag-view': el => { S.agView = el.dataset.v; render(); },
  'ag-day': el => { S.calSel = el.dataset.d; S.calMonth = el.dataset.d.slice(0, 7); S.agMore = 0; render(); },
  'ag-week': el => { S.calSel = addDays(S.calSel || today(), +el.dataset.n); S.calMonth = S.calSel.slice(0, 7); S.agMore = 0; render(); },
  'ag-today': () => { S.calSel = today(); S.calMonth = null; S.agMore = 0; window.scrollTo(0, 0); render(); },
  'ag-more': () => { S.agMore = (S.agMore || 0) + 14; render(); },
  'ag-type': async el => { const c = agCfg(); c.types[el.dataset.k] = !c.types[el.dataset.k]; await agSet({ types: c.types }); },
  'ag-settings': () => agSettings(),
  'ag-sw': async el => { const c = agCfg(), k = el.dataset.k; if (k.startsWith('t.')) c.types[k.slice(2)] = !c.types[k.slice(2)]; else c[k] = !c[k]; const st = settings(); st.agenda = c; await save(st, { silent: true }); el.classList.toggle('on'); },
  'ag-cfg': async el => { const c = agCfg(), k = el.dataset.k; c[k] = k === 'range' ? +el.dataset.v : el.dataset.v; if (k === 'view') S.agView = null; const st = settings(); st.agenda = c; await save(st, { silent: true }); $$('button', el.parentNode).forEach(b => b.classList.toggle('on', b === el)); },
  'ag-open': el => { const t = el.dataset.t; if (agCfg().tap === 'edit') return ORIG_ED[t] && ORIG_ED[t](el); openAct(t, el.dataset.id, el.dataset.gid, el.dataset.d); },
  'ag-add': el => agNewSheet(el.dataset.d),
  'ag-new': el => { const d = el.dataset.d, k = el.dataset.k; closeSheet();
    setTimeout(() => {
      if (k === 'task') { editTask(); const i = $('#sheetRoot [name=due]'); if (i) i.value = d; }
      else if (k === 'event') editEvent(null, d);
      else if (k === 'routine') { editRoutine(); if (S.draft) S.draft.next = d; const n = $('#sheetRoot [name=next]'); if (n) n.value = d; }
      else if (k === 'pay') editReg(null, { rec: null, next: d });
      else if (k === 'reg') editReg(null, { next: d });
    }, 40); },
  'mn-go': el => { const k = el.dataset.k, p = k.split(':'); if (p[0] === 'agenda') S.agView = null; navTo(p[0], p.slice(1).join(':') || null); },
  'nav-edit': () => navEdit(),
  'nav-tg': async el => { const st = settings(), nav = navKeys(), k = el.dataset.k; if (nav.includes(k)) { if (nav.length === 1) return toast(tr('En az bir bölüm kalmalı')); st.nav = nav.filter(x => x !== k); } else { if (nav.length >= 4) return toast(tr('Altta en fazla 4 bölüm olabilir; önce birini kaldır')); st.nav = nav.concat(k); } await save(st, { silent: true }); navEdit(); },
  'nav-mv': async el => { const st = settings(), nav = navKeys().slice(), i = +el.dataset.i, j = i + +el.dataset.dir; if (j < 0 || j >= nav.length) return; [nav[i], nav[j]] = [nav[j], nav[i]]; st.nav = nav; await save(st, { silent: true }); navEdit(); }
});
(function () { // Hafta görünümünde güne dokununca Ajanda listesinde o güne git
  const od = ACTIONS['cal-open-day'];
  if (od) ACTIONS['cal-open-day'] = el => { if (S.tab === 'agenda') { S.calSel = el.dataset.d; S.calMonth = S.calSel.slice(0, 7); S.agView = 'list'; window.scrollTo(0, 0); return render(); } return od(el); };
})();

/* ===================== 5: Cüzdan düzenlenebilir ===================== */
const WB_DEF = [['hero', 'Bakiye kartı ve hızlı düğmeler'], ['counters', 'Sayaçlar'], ['upcoming', 'Yaklaşan ödemeler'], ['month', 'Bu ay (gelir, gider, kategoriler)'], ['budget', 'Bütçeler'], ['earners', 'En çok kazandıran işler']];
function wBlocks() { const cur = (settings().wBlocks || []).filter(b => WB_DEF.some(d => d[0] === b.k)); WB_DEF.forEach(d => { if (!cur.some(b => b.k === d[0])) cur.push({ k: d[0], on: true }); }); return cur; }
const WQ = { out: ['w-add', 'expense', 'Gider', 'out', ' data-d="out"'], in: ['w-add', 'income', 'Gelir', 'in', ' data-d="in"'], xfer: ['xfer-new', 'xfer', 'Transfer', ''], bulk: ['bulk-write', 'lines', 'Toplu yaz', ''], bal: ['bal-update', 'sync', 'Bakiye', ''], ctr: ['ctr-new', 'plus', 'Sayaç', ''] };
function wQuick(as) {
  const q = (settings().wQuick || ['out', 'in', 'xfer']).filter(k => WQ[k] && (k !== 'xfer' || as.length > 1)); if (!q.length) return '';
  return '<div class="w-quick n' + q.length + '">' + q.map(k => { const b = WQ[k]; return '<button class="btn ' + b[3] + '" data-act="' + b[0] + '"' + (b[4] || '') + '>' + icon(b[1], 'sm') + ' <span>' + tr(b[2]) + '</span></button>'; }).join('') + '</div>';
}
function wBlocksSheet() {
  const st = settings(), bl = wBlocks(), q = st.wQuick || ['out', 'in', 'xfer'];
  openSheet(sheetHead(tr('Cüzdanı düzenle')) + '<div class="sheet-body">' +
    '<div class="set-sub">' + tr('Özet’te neler, hangi sırayla') + '</div>' + bl.map((b, i) => '<div class="set-row"><div class="grow">' + tr(WB_DEF.find(d => d[0] === b.k)[1]) + '</div><div class="order-btns"><button class="icon-btn" data-act="wb-mv" data-i="' + i + '" data-dir="-1" ' + (i === 0 ? 'disabled' : '') + ' aria-label="Yukarı">' + icon('up') + '</button><button class="icon-btn" data-act="wb-mv" data-i="' + i + '" data-dir="1" ' + (i === bl.length - 1 ? 'disabled' : '') + ' aria-label="Aşağı">' + icon('down') + '</button></div><button class="switch ' + (b.on ? 'on' : '') + '" data-act="wb-tg" data-i="' + i + '" aria-label="Aç/kapat"></button></div>').join('') +
    '<div class="set-sub">' + tr('Bakiye kartındaki düğmeler') + '</div><div class="chips">' + Object.keys(WQ).map(k => '<button class="chip ' + (q.includes(k) ? 'on' : '') + '" data-act="wq-tg" data-k="' + k + '">' + icon(WQ[k][1], 'xs') + ' ' + tr(WQ[k][2]) + '</button>').join('') + '</div>' +
    '<div class="set-sub">' + tr('Cüzdan açılınca') + '</div><div class="seg">' + [['summary', T('mSummary')], ['moves', T('mMoves')], ['pay', T('mPay')], ['accounts', T('mAccounts')]].map(x => '<button class="u ' + ((st.wStart || 'summary') === x[0] ? 'on' : '') + '" data-act="wstart" data-v="' + x[0] + '">' + esc(x[1]) + '</button>').join('') + '</div>' +
    '<button class="link" data-act="wb-reset" style="margin-top:12px">' + tr('Varsayılana döndür') + '</button></div>', { onClose: () => setTimeout(render, 0) });
}
Object.assign(ACTIONS, {
  'w-blocks': () => wBlocksSheet(),
  'wb-mv': async el => { const st = settings(), bl = wBlocks(), i = +el.dataset.i, j = i + +el.dataset.dir; if (j < 0 || j >= bl.length) return; [bl[i], bl[j]] = [bl[j], bl[i]]; st.wBlocks = bl; await save(st, { silent: true }); wBlocksSheet(); },
  'wb-tg': async el => { const st = settings(), bl = wBlocks(); bl[+el.dataset.i].on = !bl[+el.dataset.i].on; st.wBlocks = bl; await save(st, { silent: true }); el.classList.toggle('on'); },
  'wq-tg': async el => { const st = settings(), q = (st.wQuick || ['out', 'in', 'xfer']).slice(), k = el.dataset.k; st.wQuick = q.includes(k) ? q.filter(x => x !== k) : q.concat(k); await save(st, { silent: true }); el.classList.toggle('on'); },
  'wstart': async el => { settings().wStart = el.dataset.v; await save(settings(), { silent: true }); $$('button', el.parentNode).forEach(b => b.classList.toggle('on', b === el)); },
  'wb-reset': async () => { const st = settings(); delete st.wBlocks; delete st.wQuick; delete st.wStart; await save(st, { silent: true }); wBlocksSheet(); }
});

/* ===================== 1: Temiz sayfa ===================== */
const FRESH = [
  ['plan', 'Görevler, etkinlikler, tekrarlı işler', ['task', 'event', 'routine'], 'task'],
  ['habits', 'Alışkanlıklar ve hedefler', ['habit', 'goal']],
  ['notes', 'Notlar ve kalem notları', ['note', 'inkbg'], 'note'],
  ['money', 'Cüzdan: hesaplar, hareketler, ödemeler, sayaçlar', ['acct', 'tx', 'regpay', 'counter']],
  ['custom', 'Kendi bölümlerin', ['citem']],
  ['tools', 'Oyun skorları ve araç verileri', ['tooldata']],
  ['dev', 'Güncelleme notları', ['devnote']],
  ['settings', 'Ayarlar, tema, başlıklar, kart düzenleri', []]
];
const FRESH_LS = ['acc', 'bannerDay', 'calView', 'dis', 'fc', 'finger', 'fired', 'fold', 'mFlowDays', 'moneySub', 'noteKind', 'noteSort', 'penSeen', 'remindDay', 'tips', 'toolsSub', 'gs'];
async function freshStart(sel) {
  await autoSnapshot(true, Lx('Temiz sayfa öncesi', 'Before clean slate'));
  const types = new Set(), tagScopes = new Set(), now = Date.now(), put = [];
  FRESH.forEach(f => { if (!sel.includes(f[0])) return; f[2].forEach(x => types.add(x)); if (f[3]) tagScopes.add(f[3]); });
  S.items.forEach(it => {
    if (it.deleted || it.type === 'settings') return;
    if (types.has(it.type) || (it.type === 'tag' && tagScopes.has(it.scope))) { it.deleted = true; it.updated = now; it._dd = 1; put.push(it); }
  });
  await DB.putMany(put); thumbCache.clear();
  const st = settings();
  if (sel.includes('settings')) {
    const keep = { gmail: st.gmail, bridge: st.bridge, gAuto: st.gAuto, lang: st.lang, v2init: 1, ui: 'v2' };
    Object.keys(st).forEach(k => { if (!['id', 'type', 'created', 'updated', '_ft', '_dd', '_dirty'].includes(k)) delete st[k]; });
    Object.assign(st, clone(DEFAULT_SETTINGS), keep, { themeId: 'pusula', accent: 'theme', cards: 'filled' });
    Object.keys(keep).forEach(k => { if (keep[k] === undefined) delete st[k]; });
    FRESH_LS.forEach(k => { try { localStorage.removeItem('pusula.' + k); } catch (e) { /* yok */ } });
  } else if (sel.includes('custom')) { st.custom = []; st.today = st.today.filter(x => !String(x.k).startsWith('c:')); }
  st.v3seen = 1; await save(st, { silent: true });
  S.tab = 'today'; S.planSub = null; S.infoSub = null; S.moneySub = 'summary'; S.calSel = today(); S.calMonth = null;
  if (Cal.ready()) Cal.flushRoutines().catch(() => {});
  Drive.schedule(300); render();
  toast(Lx(put.length + ' kayıt silindi · temiz sayfa', put.length + ' records removed · clean slate'), { label: tr('Yedekler'), fn: () => openSnapshots() }, 9000);
}
function freshBody() {
  const n = {}; S.items.forEach(it => { if (!it.deleted) n[it.type] = (n[it.type] || 0) + 1; });
  return '<div class="fresh-list">' + FRESH.map(f => { const c = f[2].reduce((a, x) => a + (n[x] || 0), 0); return '<button class="fresh-it" data-act="fresh-tg" data-k="' + f[0] + '"><span class="fr-box">' + icon('check', 'sm') + '</span><span class="grow">' + tr(f[1]) + '</span>' + (f[2].length ? '<small>' + c + '</small>' : '') + '</button>'; }).join('') + '</div>' +
    '<p class="fresh-keep">' + icon('cloud', 'sm') + '<span>' + tr('Kalır: Google Drive eşitlemesi, Google Takvim, Gmail ve PUSULA köprüsü. Google Takvim’deki kendi etkinliklerine dokunulmaz.') + '</span></p>' +
    '<p class="muted sm">' + tr('Silmeden önce bu cihaza yedek alınır: Ayarlar › Otomatik yedekler’den geri dönebilirsin. Silinenler diğer cihazından da kalkar.') + '</p>';
}
const freshSel = () => $$('#sheetRoot .fresh-it.on').map(b => b.dataset.k);
function openFresh(intro) {
  openSheet((intro ? '' : sheetHead(tr('Temiz sayfa'))) + '<div class="sheet-body fresh">' + (intro ? '<div class="w3-top"><span class="w3-badge">3.0</span><h2>' + tr('Temiz sayfa') + '</h2><p>' + tr('PUSULA’nın yapısı değişti. İstersen her şeye sıfırdan başla: işaretlediklerin silinir.') + '</p></div>' : '') +
    freshBody() + '</div><div class="sheet-foot fresh-foot"><button class="btn" data-act="fresh-skip">' + tr(intro ? 'Verilerim kalsın' : 'Vazgeç') + '</button><button class="btn primary danger-bg" data-act="fresh-go">' + icon('broom', 'sm') + ' <span>' + tr('Sıfırla') + '</span></button></div>',
    { onClose: () => { S.freshAsked = 1; } });
}
Object.assign(ACTIONS, {
  'fresh-open': () => openFresh(false),
  'fresh-tg': el => el.classList.toggle('on'),
  'fresh-skip': () => closeSheet(),
  'fresh-go': async () => { if (Drive.on() && !Drive.sessOk) { toast(tr('Önce Google Drive ile eşitlenmeli; eşitleyip tekrar dene')); return gSync(true); } const sel = freshSel(); if (!sel.length) return toast(tr('Silinecek bir şey seçmedin')); if (!ask(Lx('Seçtiklerin kalıcı olarak silinecek (önce yedek alınır). Emin misin?', 'The selected data will be deleted (a backup is taken first). Are you sure?'))) return; closeSheet(); await freshStart(sel); freshCheck(); }
});

/* ===================== 6: tanıtım ===================== */
const TOUR3 = [
  null,
  { v: 'nav', t: 'Yeni alt menü', d: 'Altta 4 bölüm ve Menü var. Menü’de her şey tek ekranda: Görevler, Takvim, Alışkanlıklar, Posta, Araçlar, Oyunlar, Ayarlar. Altta hangi 4 bölümün duracağını Menü › Alt menü › Düzenle’den sen seçersin.' },
  { v: 'agenda', t: 'Ajanda', d: 'Görevler, etkinlikler, Google Takvim, tekrarlı işler ve ödemeler tek akışta. Üstte haftanın günleri; Liste, Hafta ve Ay arasında geçebilirsin. Çark simgesinden ne görüneceğini, kaç gün gösterileceğini ve nasıl açılacağını ayarla.' },
  { v: 'act', t: 'Eylem kartı', d: 'Hangi kayda dokunursan dokun önce bu kart açılır: Tamamla, Ertele (yarın, 1 hafta, tarih seç), Bu seferlik atla, İptal et, Düzenle, Sil. Planı iptal etmek artık tek dokunuş, ve hepsi geri alınabilir.' },
  { v: 'wallet', t: 'Cüzdan senin düzeninde', d: 'Özet’in altındaki “Özeti düzenle”den blokları sırala ya da gizle, bakiye kartındaki düğmeleri seç (Gider, Gelir, Transfer, Toplu yaz, Bakiye, Sayaç) ve Cüzdan’ın hangi sekmeyle açılacağını belirle.' }
];
function tour3Vis(k) {
  const c = s => SEC_COL[s][currentTheme() === 'dark' ? 0 : 1];
  if (k === 'nav') return '<div class="tv-nav">' + ['today', 'agenda', 'money', 'info'].map((s, i) => '<span' + (i === 1 ? ' class="on"' : '') + '>' + icon(NAV_IC[s]) + (i === 1 ? '<b>' + esc(TL('agenda')) + '</b>' : '') + '</span>').join('') + '<span>' + icon('menu') + '</span></div>';
  if (k === 'agenda') return '<div class="tv-ag">' + [['09:00', 'task', 'Faturaları öde'], ['13:30', 'event', 'Diş hekimi'], ['', 'pay', 'Kira']].map(r => '<div class="tv-ag-r t-' + r[1] + '"><span>' + (r[0] || '—') + '</span><i></i><b>' + tr(r[2]) + '</b></div>').join('') + '</div>';
  if (k === 'act') return '<div class="tv-act"><span class="p">' + icon('check', 'xs') + tr('Tamamla') + '</span><span>' + icon('later', 'xs') + tr('Ertele') + '</span><span>' + icon('skip', 'xs') + tr('Atla') + '</span><span class="d">' + icon('ban', 'xs') + tr('İptal et') + '</span></div>';
  return '<div class="tv-wb">' + ['Bakiye kartı', 'Yaklaşan ödemeler', 'Bu ay'].map((x, i) => '<div style="--c:' + c('money') + '"><span>⋮⋮</span><b>' + tr(x) + '</b><i class="' + (i === 1 ? '' : 'on') + '"></i></div>').join('') + '</div>';
}
function openTour3(i) {
  i = Math.max(1, Math.min(TOUR3.length - 1, i || 1));
  const s = TOUR3[i], last = i === TOUR3.length - 1;
  openSheet('<div class="tour"><button class="icon-btn tour-x" data-act="tour-end" aria-label="Kapat">' + icon('x') + '</button><div class="tour-vis">' + tour3Vis(s.v) + '</div><h2>' + tr(s.t) + '</h2><p>' + tr(s.d) + '</p>' +
    '<div class="tour-dots">' + TOUR3.slice(1).map((x, j) => '<i class="' + (j + 1 === i ? 'on' : '') + '"></i>').join('') + '</div>' +
    '<div class="tour-foot">' + (i > 1 ? '<button class="btn" data-act="tour-go" data-i="' + (i - 1) + '">' + tr('Geri') + '</button>' : '<button class="btn" data-act="tour-end">' + tr('Atla') + '</button>') +
    '<button class="btn primary" data-act="' + (last ? 'tour-end' : 'tour-go') + '" data-i="' + (i + 1) + '">' + tr(last ? 'Başlayalım' : 'İleri') + '</button></div></div>');
}
window.openTour = i => openTour3(i ? i : 1);
ACTIONS['tour-open'] = () => openTour3(1);
/* 3.0.1: açılışta Temiz sayfa artık hiç sorulmaz (kapatılınca yeniden soruyordu ve yanlışlıkla sıfırlamaya yol açtı).
   Bunun yerine: son 7 günde Temiz sayfa yapıldıysa Bugün'ün başında "geri yükle" kartı çıkar. */
let freshSnap = null;
async function freshCheck() {
  try {
    const l = (await DB.getMeta('snaps')) || [];
    const s = l.find(x => x.label === 'Temiz sayfa öncesi' || x.label === 'Before clean slate');
    freshSnap = s && Date.now() - s.at < 7 * 86400000 && lsGet('pusula.freshDis', '') !== s.id ? s : null;
    if (freshSnap && S.tab === 'today' && !$('#sheetRoot').classList.contains('open')) bgRender();
  } catch (e) { /* yok */ }
}
setTimeout(freshCheck, 700);
(function () {
  const orig = viewToday;
  window.viewToday = function () {
    const h = orig(); if (!freshSnap) return h;
    const at = new Date(freshSnap.at), when = relDay(ymd(at)) + ' ' + pad(at.getHours()) + ':' + pad(at.getMinutes());
    return '<section class="card fresh-back"><div class="fb-t">' + icon('undo', 'sm') + '<b>' + tr('Silinen verilerin geri gelebilir') + '</b></div><p>' + Lx(when + ' “Temiz sayfa” ile veriler silindi. Hemen öncesinde alınan yedekte ' + freshSnap.n + ' kayıt var; geri yüklersen her şey o ana döner ve diğer cihazına da gider.', 'Data was cleared with “Clean slate” at ' + when + '. The backup taken just before holds ' + freshSnap.n + ' records; restoring brings everything back and syncs to your other device.') + '</p>' +
      '<div class="fb-b"><button class="btn primary" data-act="fresh-restore">' + tr('Geri yükle') + '</button><button class="btn" data-act="fresh-dis">' + tr('Gerek yok') + '</button></div></section>' + h;
  };
})();
Object.assign(ACTIONS, {
  'fresh-restore': async () => { if (!freshSnap) return; const id = freshSnap.id; await restoreSnapshot(id); const l = (await DB.getMeta('snaps')) || []; if (l.some(x => x.label === 'Geri yüklemeden önce' && Date.now() - x.at < 60000)) { lsSet('pusula.freshDis', id); freshSnap = null; render(); } },
  'fresh-dis': () => { if (!freshSnap) return; if (!ask(Lx('Bu yedek Ayarlar › Otomatik yedekler’de kalır, oradan sonra da geri yükleyebilirsin. Kart kapansın mı?', 'The backup stays in Settings › Automatic backups. Hide this card?'))) return; lsSet('pusula.freshDis', freshSnap.id); freshSnap = null; render(); }
});

/* ----- EN ----- */
(function () {
  const add = {
    'Ajanda': 'Agenda', 'Menü': 'Menu', 'Liste': 'List', 'Hafta': 'Week', 'Ay': 'Month', 'Ajanda ayarları': 'Agenda settings', 'Önceki hafta': 'Previous week', 'Sonraki hafta': 'Next week', 'Gecikmiş': 'Overdue', 'Tarihsiz': 'No date',
    'Bu gün boş. Eklemek için dokun.': 'Nothing this day. Tap to add.', 'Görevler': 'Tasks', 'Etkinlikler': 'Events', 'Tekrarlı işler': 'Recurring', 'Ödemeler': 'Payments', 'Görev': 'Task', 'Etkinlik': 'Event', 'Tekrarlı': 'Recurring', 'Ödeme': 'Payment',
    'Açılınca': 'Opens with', 'Listede kaç gün': 'Days in list', '7 gün': '7 days', '14 gün': '14 days', '30 gün': '30 days', '60 gün': '60 days', 'Neler görünsün': 'What to show', 'PUSULA ve Google Takvim': 'PUSULA and Google Calendar', 'Planlı ve düzenli ödemeler': 'Planned and regular payments',
    'Gecikmişler en üstte': 'Overdue on top', 'Tarihsizler en altta': 'Undated at the bottom', 'Tarihi olmayan görev ve borçlar': 'Tasks and debts without a date', 'Tamamlanan görevler de görünsün': 'Show completed tasks', 'Bir kayda dokununca': 'Tapping an item opens', 'Eylem kartı': 'Action card', 'Düzenleme ekranı': 'Editor',
    'Eylem kartında: Tamamla, Ertele, Bu seferlik atla, İptal et ve Düzenle. Bu seçim görevler, takvim, tekrarlı işler ve ödemelerin hepsinde geçerli.': 'The action card has Complete, Postpone, Skip this time, Cancel and Edit. This applies to tasks, calendar, recurring items and payments.',
    'tek seferlik': 'one-off', 'Düzenli ödeme': 'Regular payment', 'her ay vb.': 'monthly etc.', 'Tekrarlı iş': 'Recurring task', 'Yaptım': 'Done it', 'Geldi': 'Received', 'Ödendi': 'Paid', 'Tamamla': 'Complete', 'Yeniden aç': 'Reopen', 'Bu ödemeyi atla': 'Skip this payment', 'Bu seferlik atla': 'Skip this time',
    'Tekrarı bitir': 'End the series', 'İptal et': 'Cancel', 'Tamamen bitir': 'End it', 'Düzenli ödemeyi bitir': 'End the regular payment', 'Ödemeyi iptal et': 'Cancel the payment', 'Tüm tekrarları sil': 'Delete all repeats', 'Etkinliği iptal et': 'Cancel the event', 'Ertele': 'Postpone', '2 gün': '2 days', '1 hafta': '1 week', '1 ay': '1 month',
    'Tarih seç': 'Pick a date', 'Düzenle': 'Edit', 'Sadece bu günü sil': 'Delete just this day', 'İptal edildi': 'Cancelled', 'Tamamlandı': 'Done', 'Durduruldu': 'Paused', 'Tarihi belli değil': 'No set date', 'Gelir': 'Income', 'Bu günkü tekrar atlandı': 'This occurrence skipped', 'Bu ödeme atlandı': 'Payment skipped',
    'Görev iptal edildi': 'Task cancelled', 'Tekrarlı iş bitirildi': 'Recurring task ended', 'Ödeme iptal edildi': 'Payment cancelled', 'Etkinlik iptal edildi': 'Event cancelled', 'Bu günkü tekrar silindi': 'This occurrence deleted', 'iptal': 'cancelled',
    'Her yerde ara: görev, not, harcama…': 'Search everywhere: tasks, notes, spending…', 'Her şey tek akışta': 'Everything in one stream', 'bekleyen': 'open', 'Ay · Hafta · Gün': 'Month · Week · Day', 'iş': 'items', 'bugün': 'today', 'Bakiye, hareket, ödeme': 'Balance, moves, payments', 'not': 'notes', 'Bağlı değil': 'Not connected',
    'Hesap, odak, çevirici…': 'Calculator, focus, converter…', 'Oyunlar': 'Games', 'Mayın, Sudoku, Kelime…': 'Mines, Sudoku, Word…', 'Alt menü': 'Bottom bar', 'Ayarlar': 'Settings', 'Görünüm, başlıklar, Google, yedek': 'Look, titles, Google, backup', 'Son işlemler': 'Recent actions', 'Geri alınabilen son 20 işlem': 'Last 20 undoable actions',
    'Güncelleme notları': 'Update notes', 'Aklına geleni yaz, bana aktar': 'Jot it down, pass it on', 'PUSULA 3.0 tanıtımı': 'PUSULA 3.0 tour', 'Temiz sayfa': 'Clean slate', 'Google bağlantıları dışında her şeyi sıfırla': 'Reset everything except Google connections',
    'Alt menüyü düzenle': 'Edit bottom bar', 'Altta hangi 4 bölüm dursun; gerisi Menü’de': 'Pick 4 sections for the bar; the rest live in Menu', 'Altta en fazla 4 bölüm durur; en sağda hep Menü olur. Altta olmayanlar Menü’den açılır.': 'Up to 4 sections sit in the bar; Menu is always on the right. Everything else opens from Menu.',
    'Altta': 'In the bar', 'Menü’de': 'In Menu', 'En az bir bölüm kalmalı': 'Keep at least one section', 'Altta en fazla 4 bölüm olabilir; önce birini kaldır': 'The bar holds 4 sections; remove one first',
    'Bakiye kartı ve hızlı düğmeler': 'Balance card and quick buttons', 'Sayaçlar': 'Counters', 'Yaklaşan ödemeler': 'Upcoming payments', 'Bu ay (gelir, gider, kategoriler)': 'This month (income, spending, categories)', 'Bütçeler': 'Budgets', 'En çok kazandıran işler': 'Top earning tasks',
    'Gider': 'Expense', 'Transfer': 'Transfer', 'Toplu yaz': 'Bulk entry', 'Bakiye': 'Balance', 'Sayaç': 'Counter', 'Cüzdanı düzenle': 'Customize wallet', 'Özet’te neler, hangi sırayla': 'What Summary shows, in which order', 'Bakiye kartındaki düğmeler': 'Buttons on the balance card', 'Cüzdan açılınca': 'Wallet opens with', 'Varsayılana döndür': 'Reset to default', 'Özeti düzenle': 'Customize summary',
    'Görevler, etkinlikler, tekrarlı işler': 'Tasks, events, recurring items', 'Alışkanlıklar ve hedefler': 'Habits and goals', 'Notlar ve kalem notları': 'Notes and pen notes', 'Cüzdan: hesaplar, hareketler, ödemeler, sayaçlar': 'Wallet: accounts, transactions, payments, counters', 'Kendi bölümlerin': 'Your sections', 'Oyun skorları ve araç verileri': 'Game scores and tool data', 'Ayarlar, tema, başlıklar, kart düzenleri': 'Settings, theme, titles, layouts',
    'Kalır: Google Drive eşitlemesi, Google Takvim, Gmail ve PUSULA köprüsü. Google Takvim’deki kendi etkinliklerine dokunulmaz.': 'Kept: Google Drive sync, Google Calendar, Gmail and the PUSULA bridge. Your own Google Calendar events are untouched.',
    'Silmeden önce bu cihaza yedek alınır: Ayarlar › Otomatik yedekler’den geri dönebilirsin. Silinenler diğer cihazından da kalkar.': 'A backup is saved on this device first: you can restore it from Settings › Automatic backups. Deleted items disappear from your other device too.',
    'PUSULA’nın yapısı değişti. İstersen her şeye sıfırdan başla: işaretlediklerin silinir.': 'PUSULA has a new structure. Start fresh if you like: whatever you tick gets deleted.', 'Verilerim kalsın': 'Keep my data', 'Vazgeç': 'Cancel', 'Sıfırla': 'Reset', 'Silinecek bir şey seçmedin': 'Nothing selected', 'Silinen verilerin geri gelebilir': 'Your deleted data can come back', 'Geri yükle': 'Restore', 'Gerek yok': 'No need', 'Önce Google Drive ile eşitlenmeli; eşitleyip tekrar dene': 'Sync with Google Drive first, then try again', 'Yedekler': 'Backups',
    'Yeni alt menü': 'New bottom bar', 'Cüzdan senin düzeninde': 'Your wallet, your layout', 'Faturaları öde': 'Pay the bills', 'Diş hekimi': 'Dentist', 'Kira': 'Rent', 'Atla': 'Skip', 'Bakiye kartı': 'Balance card', 'Bu ay': 'This month',
    'Altta 4 bölüm ve Menü var. Menü’de her şey tek ekranda: Görevler, Takvim, Alışkanlıklar, Posta, Araçlar, Oyunlar, Ayarlar. Altta hangi 4 bölümün duracağını Menü › Alt menü › Düzenle’den sen seçersin.': 'The bar holds 4 sections plus Menu. Menu has everything on one screen: Tasks, Calendar, Habits, Mail, Tools, Games, Settings. Pick which 4 sit in the bar from Menu › Bottom bar › Edit.',
    'Görevler, etkinlikler, Google Takvim, tekrarlı işler ve ödemeler tek akışta. Üstte haftanın günleri; Liste, Hafta ve Ay arasında geçebilirsin. Çark simgesinden ne görüneceğini, kaç gün gösterileceğini ve nasıl açılacağını ayarla.': 'Tasks, events, Google Calendar, recurring items and payments in one stream. The week runs across the top; switch between List, Week and Month. Use the gear to choose what shows, how many days, and how it opens.',
    'Hangi kayda dokunursan dokun önce bu kart açılır: Tamamla, Ertele (yarın, 1 hafta, tarih seç), Bu seferlik atla, İptal et, Düzenle, Sil. Planı iptal etmek artık tek dokunuş, ve hepsi geri alınabilir.': 'Tap any item and this card opens first: Complete, Postpone (tomorrow, 1 week, pick a date), Skip this time, Cancel, Edit, Delete. Cancelling a plan is one tap now, and it can all be undone.',
    'Özet’in altındaki “Özeti düzenle”den blokları sırala ya da gizle, bakiye kartındaki düğmeleri seç (Gider, Gelir, Transfer, Toplu yaz, Bakiye, Sayaç) ve Cüzdan’ın hangi sekmeyle açılacağını belirle.': 'Use “Customize summary” at the bottom of Summary to reorder or hide blocks, choose the balance-card buttons (Expense, Income, Transfer, Bulk entry, Balance, Counter) and pick the tab Wallet opens with.'
  };
  for (const k in add) if (!(k in EN)) EN[k] = add[k];
})();
