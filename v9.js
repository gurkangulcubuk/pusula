/* PUSULA 5.0 — sadeleşme: mali alan kapalı, Planla Ajanda'da, tek ekleme yolu, sade üst çubuk ve ayarlar;
   uzun bas menüsü ve sabah özeti bildirimi */

/* ===================== tek seferlik geçiş ===================== */
(function () {
  const tick = async () => {
    if (!migReady()) return; clearInterval(tm); const st = settings(); let ch = false;
    if (!st.g50money) { // kullanıcı isteği (16 Aralık): mali alan şimdilik tamamen kalksın; kayıtlar silinmez, Ayarlar › Diğer'den geri açılır
      st.tabs = (st.tabs || []).map(x => x.k === 'money' ? Object.assign({}, x, { on: false }) : x);
      if (!st.tabs.some(x => x.k === 'money')) st.tabs.push({ k: 'money', on: false });
      st.g50money = 1; ch = true;
    }
    if (!st.g50set) { // eski temalar, ton, vurgu ve klasik arayüz kalktı
      st.accent = 'theme'; st.tone = 'net'; if (st.ui === 'classic') st.ui = 'v2';
      if (typeof PAL5_ORDER !== 'undefined' && !PAL5_ORDER.includes(st.themeId)) st.themeId = 'zaman';
      st.g50set = 1; ch = true;
    }
    if (ch) { await save(st, { silent: true }); render(); }
  };
  const tm = setInterval(tick, 2500); setTimeout(tick, 2100);
})();

/* ===================== mali alan kapalıyken hiçbir yerde görünmesin ===================== */
const moneyIds = () => new Set(S.items && [...S.items.values()].filter(i => i.type === 'regpay').map(i => i.id));
(function () {
  const ma = moneyAuto; window.moneyAuto = async function () { if (!moneyOn()) return; return ma(); };
  if (typeof moneyAlerts === 'function') { const al = moneyAlerts; window.moneyAlerts = function () { return moneyOn() ? al() : []; }; }
  const po = payOn; window.payOn = (r, d) => moneyOn() && po(r, d);
  const ac = agCfg; window.agCfg = function () { const c = ac(); if (!moneyOn()) c.types = Object.assign({}, c.types, { pay: false }); return c; };
  const rd = remDue; window.remDue = function () { const out = rd(); if (moneyOn()) return out; const ids = moneyIds(); return out.filter(x => !ids.has(String(x.key || '').split('|')[0])); };
  document.addEventListener('DOMContentLoaded', () => { if (typeof Bridge !== 'undefined') { const up = Bridge.upcoming; Bridge.upcoming = function () { let out = up.call(this); if (!moneyOn()) { const ids = moneyIds(); out = out.filter(x => !ids.has(String(x.tag || '').split('|')[0])); } return out.concat(g9Morning()).sort((a, b) => a.at - b.at); }; } }); // 5.4: bridge.js sonra yükleniyor; setTimeout(0) bridge.js'ten önce çalışabiliyordu, sayfa yüklenince sar
  const na = navAvail; window.navAvail = k => k !== 'plan' && (k !== 'money' || moneyOn()) && na(k);
  const cp = cmdParse;
  window.cmdParse = function (raw) {
    const r = cp(raw); if (!r || moneyOn() || !(r.amount > 0)) return r;
    r.title = (r.title ? r.title + ' ' : '') + fmtNum(r.amount); delete r.amount; delete r.dir;
    r.kind = (EV_WORDS.test(r.raw) && (r.due || r.time)) ? 'event' : 'task'; return r;
  };
  const wd = weekData; window.weekData = function () { const w = wd(); if (!moneyOn()) Object.assign(w, { inc: 0, exp: 0, byC: {}, topC: [], ctr: [], nPays: [] }); return w; };
  const ow = openWeekly; window.openWeekly = function () { const r = ow.apply(this, arguments); if (!moneyOn()) $$('#sheetRoot .m-tile.in,#sheetRoot .m-tile.out').forEach(x => x.remove()); return r; };
})();

/* ===================== Planla artık Ajanda'nın içinde ===================== */
function agSubs() {
  const out = [['flow', Lx('Akış', 'Timeline')]];
  planSubs().forEach(x => { if (x.k !== 'calendar') out.push([x.k, x.label]); });
  return out;
}
(function () {
  const va = viewAgenda;
  window.viewAgenda = function () {
    const subs = agSubs(); if (!subs.some(x => x[0] === S.agSub)) S.agSub = lsGet('pusula.agSub', 'flow'); if (!subs.some(x => x[0] === S.agSub)) S.agSub = 'flow';
    const k = S.agSub, seg = subs.length > 1 ? '<div class="seg plan-seg g9-agsub">' + subs.map(x => '<button class="u ' + (x[0] === k ? 'on' : '') + '" data-act="ag-sub" data-k="' + x[0] + '">' + esc(x[1]) + '</button>').join('') + '</div>' : '';
    let body;
    if (k === 'tasks') body = viewTasks().replace(/<form class="quick-add" data-form="quick-task">[\s\S]*?<\/form>/, '');
    else if (k === 'routines') body = viewRoutines();
    else if (k === 'habits') body = viewHabits();
    else if (k.startsWith('c:')) body = viewCustom(k.slice(2));
    else body = va();
    return seg + body;
  };
  const go = ACTIONS.go;
  const SUBOF = { tasks: 'tasks', routines: 'routines', habits: 'habits', calendar: 'flow' };
  ACTIONS.go = el => { const k = el.dataset.k; const sub = SUBOF[k] || (k && k.startsWith('c:') && (cmod(k.slice(2)) || {}).home === 'plan' ? k : null); if (sub) { if (k === 'tasks') S.taskFilter = 'open'; if (k === 'calendar') { S.calSel = today(); S.calMonth = null; S.agView = null; } S.agSub = sub; lsSet('pusula.agSub', sub); return navTo('agenda'); } return go(el); };
  const nt = navTo;
  window.navTo = function (k, sub) { if (k === 'plan') { S.agSub = sub === 'calendar' || !sub ? 'flow' : sub; lsSet('pusula.agSub', S.agSub); k = 'agenda'; sub = null; } return nt(k, sub); };
})();
ACTIONS['ag-sub'] = el => { S.agSub = el.dataset.k; lsSet('pusula.agSub', S.agSub); window.scrollTo(0, 0); render(); };

/* ===================== tek ekleme yolu: alttaki yazma kutusu ===================== */
ACTIONS['ag-add'] = el => {
  const d = el.dataset.d; S.calSel = d; S.calMonth = d.slice(0, 7); render();
  setTimeout(() => { const i = $('#cmdIn'); if (!i) return; const rel = relDay(d); i.placeholder = Lx((rel === fmtShort(d) ? fmtLong(d) : rel + ' · ' + fmtShort(d)) + ' için yaz…', 'Write for ' + fmtShort(d) + '…'); i.focus(); }, 60);
};
window.dnTopButton = () => '';
(function () {
  const r = render;
  window.render = function () {
    r.apply(this, arguments);
    $('#fab').hidden = true;
    $$('#topActions [data-act="alerts"]').forEach(x => x.remove()); // uyarılar Bugün'deki çipte
    const sb = $('#syncBtn'); if (sb && !sb.classList.contains('warn')) sb.remove(); // eşitleme yalnız dokunmak gerekince görünür
    const ci = $('#cmdIn'); if (ci && !moneyOn() && document.activeElement !== ci && !(S.tab === 'agenda' && S.calSel && S.calSel !== today())) ci.placeholder = tr('Yaz: yarın 10 diş hekimi · her pazartesi spor · not: …');
  };
})();

/* ===================== Ayarlar: her şey tek yerde ===================== */
function g9OtherBody() {
  const st = settings(), row = (act, ic, t, sub) => '<div class="set-row click" data-act="' + act + '">' + icon(ic) + '<div class="grow"><div>' + tr(t) + '</div>' + (sub ? '<div class="sub">' + sub + '</div>' : '') + '</div>' + icon('right') + '</div>';
  const sw = (act, t, d, on, extra) => '<div class="set-row"><div class="grow"><div>' + tr(t) + '</div>' + (d ? '<div class="sub">' + tr(d) + '</div>' : '') + '</div><button class="switch ' + (on ? 'on' : '') + '" data-act="' + act + '"' + (extra || '') + ' aria-label="Aç/kapat"></button></div>';
  const custom = (customMods().length ? customMods().map(m => '<div class="set-row cmod-row"><div class="grow"><input class="input slim" data-cmod-name="' + m.id + '" value="' + esc(m.name) + '" autocomplete="off"><div class="sub"><span>' + tr(CTYPES[m.type][0]) + '</span> · <span>' + (m.home === 'info' ? tr('Bilgi sekmesinde') : Lx('Ajanda’da', 'in Agenda')) + '</span></div></div><button class="icon-btn" data-act="cmod-home" data-id="' + m.id + '" aria-label="' + esc(tr('Sekmeyi değiştir')) + '">' + icon(m.home === 'info' ? 'info' : 'agenda') + '</button><button class="icon-btn" data-act="cmod-del" data-id="' + m.id + '" aria-label="' + esc(tr('Sil')) + '">' + icon('trash') + '</button></div>').join('') : '<p class="muted sm" style="margin:4px 0 8px">' + tr('Henüz yok. Liste, not defteri, sayaç ya da kayıt defteri olarak kendi bölümünü ekle.') + '</p>') + '<button class="btn block" data-act="cmod-new">' + icon('plus') + ' ' + tr('Yeni bölüm ekle') + '</button>';
  const modules = '<div class="set-sub">' + Lx('Ajanda sekmeleri', 'Agenda tabs') + '</div>' + orderRows('plan', st.plan, { tasks: tr('Görevler'), calendar: Lx('Akış (takvim)', 'Timeline'), routines: tr('Tekrarlı işler'), habits: tr('Alışkanlıklar & hedefler') }) +
    '<div class="set-sub">' + tr('Bilgi') + '</div>' + sw('notes-toggle', 'Notlar ve kalem notları', '', st.notes) + row('tpl-manage', 'template', 'Not şablonları', tr('Alışveriş, valiz, toplantı, günlük… aç-kapat, düzenle, kendi şablonunu ekle')) +
    '<div class="set-row"><div class="grow"><div>' + tr('Yeni kalem notu kâğıdı') + '</div></div><div class="seg" style="max-width:240px">' + PAPERS.map(p => '<button class="' + (st.paper === p ? 'on' : '') + '" data-act="set-paper" data-k="' + p + '">' + tr({ blank: 'Boş', lines: 'Çizgili', grid: 'Kareli' }[p]) + '</button>').join('') + '</div></div>' +
    '<div class="set-sub">' + tr('Etiketler') + '</div>' + row('manage-tags', 'tag', 'Görev etiketleri', String(tagsOf('task').length)).replace('data-act="manage-tags"', 'data-act="manage-tags" data-scope="task"') + row('manage-tags', 'tag', 'Not etiketleri', String(tagsOf('note').length)).replace('data-act="manage-tags"', 'data-act="manage-tags" data-scope="note"');
  const alerts = (typeof remindSettingsHtml === 'function' ? remindSettingsHtml() : '') + '<p class="muted sm" style="margin:10px 0 4px">' + tr('Sağ üstteki zilde ve Bugün ekranının üstündeki şeritte görünür. Bir uyarıyı gizlersen o gün bir daha gösterilmez.').replace('Sağ üstteki zilde ve ', '') + '</p>' +
    sw('alert-toggle', 'Bugün ekranında uyarı şeridi', '', (st.alerts || {}).banner !== false, ' data-k="banner"') + Object.keys(ALERT_TYPES).filter(k => k !== 'money' || moneyOn()).map(k => sw('alert-toggle', ALERT_TYPES[k], '', (st.alerts || {})[k] !== false, ' data-k="' + k + '"')).join('');
  return acc('custom', Lx('Kendi bölümlerin', 'Your sections'), 'plus', custom) + acc('todaycards', tr('Bugün ekranı'), 'task', orderRows('today', st.today, CARD_LABELS)) + acc('alerts', tr('Uyarılar'), 'bell', alerts) +
    (typeof gmailSettingsBody === 'function' ? acc('gmail', 'Gmail', 'mail', gmailSettingsBody()) : '') + acc('modules', Lx('Bölümler ve etiketler', 'Sections & tags'), 'plan', modules) +
    '<div class="set-sub">' + tr('Mali alan') + '</div>' + sw('g9-money', Lx('Cüzdan', 'Wallet'), moneyOn() ? Lx('Açık', 'On') : Lx('Kapalı · kayıtların silinmedi, açınca hepsi geri gelir', 'Off · your records are kept'), moneyOn()) +
    '<div class="set-sub">' + tr('Diğer') + '</div>' + row('badges', 'medal', 'Rozetler', '') + (typeof openWeekly === 'function' ? row('weekly', 'today', 'Haftalık özet', '') : '') + row('undo-open', 'undo', 'Son işlemler', '') + (typeof dnOpen === 'function' ? row('devnotes', 'idea', 'Güncelleme notları', dnOpen().length + ' ' + tr('bekleyen not')) : '') +
    row('g8-stats', 'chart', Lx('Oyun istatistikleri', 'Game statistics'), '') + row('tour-open', 'today', 'Tanıtım', '') + row('fresh-open', 'broom', 'Temiz sayfa', tr('Google bağlantıları dışında her şeyi sıfırla'));
}
(function () {
  const vs = viewSettings;
  window.viewSettings = function () {
    let h = vs(); if (S.tab !== 'settings') return h;
    h = h.replace('data-k="adv">' + tr('Gelişmiş') + '<', 'data-k="adv">' + tr('Diğer') + '<');
    const sub = lsGet('pusula.setSub', 'look'), i = h.indexOf('<div class="s4">');
    if (sub === 'adv' && i >= 0) return h.slice(0, i) + '<div class="s4">' + g9OtherBody() + '</div>';
    if (sub === 'look' && i >= 0 && typeof uxSwitches === 'function') return h.slice(0, -6) + uxSwitches(settings()) + '</div>';
    if (sub === 'use' && i >= 0) { const m = g9MCfg(); return h.slice(0, -6) + '<div class="set-sub">' + Lx('Sabah özeti', 'Morning summary') + '</div><div class="set-row"><div class="grow"><div>' + Lx('Her sabah günün özeti bildirim olarak gelsin', 'Daily summary notification') + '</div><div class="sub">' + Lx('Görev, etkinlik ve tekrarlı işlerin; PUSULA köprüsü bağlıysa uygulama kapalıyken de gelir', 'Tasks, events and routines; works when the app is closed if the bridge is linked') + '</div></div><button class="switch ' + (m.on ? 'on' : '') + '" data-act="g9-morning" aria-label="Aç/kapat"></button></div>' + (m.on ? '<div class="set-row"><div class="grow">' + Lx('Saat', 'Time') + '</div><input type="time" class="input slim" id="g9MTime" style="max-width:120px" value="' + m.time + '"></div>' : '') + '</div>'; }
    return h;
  };
})();
Object.assign(ACTIONS, {
  'g9-money': async () => { const st = settings(), on = !moneyOn(); st.tabs = (st.tabs || []).map(x => x.k === 'money' ? Object.assign({}, x, { on }) : x); if (!st.tabs.some(x => x.k === 'money')) st.tabs.push({ k: 'money', on }); await saveSettings(); toast(on ? Lx('Cüzdan açıldı', 'Wallet on') : Lx('Cüzdan kapandı; kayıtlar duruyor', 'Wallet off; records kept')); },
  'g9-morning': async () => { const st = settings(); st.morning = Object.assign(g9MCfg(), { on: !g9MCfg().on }); await saveSettings(); if (typeof Bridge !== 'undefined') Bridge.syncState(true).catch(() => {}); }
});
document.addEventListener('change', async e => { if (e.target.id !== 'g9MTime' || !e.target.value) return; const st = settings(); st.morning = Object.assign(g9MCfg(), { time: e.target.value }); await saveSettings(); if (typeof Bridge !== 'undefined') Bridge.syncState(true).catch(() => {}); });

/* ===================== sabah özeti ===================== */
function g9MCfg() { return Object.assign({ on: true, time: '08:00' }, settings().morning || {}); }
function g9DaySummary(d) {
  const cfg = agCfg(), its = agDay(d, cfg).filter(x => !x.done), ov = d === today() ? agOverdue(cfg).filter(x => !x.done).length : 0;
  const n = t => its.filter(x => x.t === t).length, parts = [];
  if (n('task')) parts.push(Lx(n('task') + ' görev', n('task') + ' tasks')); if (n('event')) parts.push(Lx(n('event') + ' etkinlik', n('event') + ' events')); if (n('routine')) parts.push(Lx(n('routine') + ' tekrarlı iş', n('routine') + ' routines'));
  const first = its.find(x => x.time);
  let body = parts.length ? parts.join(' · ') + (first ? Lx(' · ilki ' + first.time + ' ' + first.title, ' · first ' + first.time + ' ' + first.title) : '') : Lx('Takvimin boş görünüyor.', 'Your day looks free.');
  if (ov) body += Lx(' · ' + ov + ' gecikmiş', ' · ' + ov + ' overdue');
  return body;
}
function g9Hash(s) { let h = 0; for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0; return (h >>> 0).toString(36); }
function g9Morning() {
  const m = g9MCfg(); if (!m.on) return []; const out = [], now = Date.now(), st = settings();
  for (let i = 0; i <= 7; i++) {
    const d = addDays(today(), i), p = parseYmd(d); p.setHours(+m.time.slice(0, 2), +m.time.slice(3, 5), 0, 0); const at = p.getTime();
    if (at <= now + 60000 || at > now + 7 * 86400000) continue;
    const body = g9DaySummary(d);
    out.push({ at, tag: 'sum-' + d + '-' + g9Hash(body), title: '☀️ ' + Lx('Günaydın', 'Good morning') + (st.name ? ', ' + st.name : '') + ' · ' + fmtShort(d), body, data: {}, actions: [] });
  }
  return out;
}

/* ===================== uzun bas menüsü ===================== */
const G9_ROWS = '[data-act="ag-open"],[data-act="edit-task"],[data-act="rt-edit"],[data-act="edit-event"],[data-act="gev-edit"]';
let g9Lp = null, g9Swallow = 0;
function g9Type(el) {
  const a = el.dataset.act;
  if (a === 'ag-open') return { t: el.dataset.t, id: el.dataset.id || '', gid: el.dataset.gid || '', d: el.dataset.d || '' };
  if (a === 'edit-task') return { t: 'task', id: el.dataset.id, gid: '', d: '' };
  if (a === 'rt-edit') return { t: 'routine', id: el.dataset.id, gid: '', d: '' };
  if (a === 'edit-event') return { t: 'event', id: el.dataset.id, gid: '', d: el.dataset.d || '' };
  return { t: 'gev', id: '', gid: el.dataset.gid, d: '' };
}
function g9Close() { const p = $('#g9Pop'); if (p) p.remove(); }
function g9Menu(el, x, y) {
  const a = g9Type(el); if (a.t === 'pay') return; const it = actItem(a); if (!it || it.deleted) return;
  if (a.t === 'event' && !a.d) a.d = it.date; ACT = a;
  const B = (act, ic, label, extra, cls) => '<button class="g9-pb ' + (cls || '') + '" data-act="' + act + '"' + (extra || '') + '>' + icon(ic, 'sm') + '<span>' + tr(label) + '</span></button>';
  let h = '';
  if (a.t === 'task') h = it.done ? B('ac-reopen', 'undo', 'Yeniden aç') + B('ac-del', 'trash', 'Sil', '', 'danger') : B('ac-done', 'check', 'Tamamla') + B('ac-move', 'later', 'Yarına ertele', ' data-n="1"') + B('ac-move', 'later', '1 hafta ertele', ' data-n="7"') + B('ac-edit', 'pen', 'Düzenle') + B('ac-del', 'trash', 'Sil', '', 'danger');
  else if (a.t === 'routine') h = B('ac-done', 'check', 'Yaptım') + B('ac-skip', 'skip', 'Bu seferlik atla') + B('ac-move', 'later', 'Yarına ertele', ' data-n="1"') + B('ac-edit', 'pen', 'Düzenle');
  else if (a.t === 'event') h = (it.rec ? B('ac-occ', 'x', 'Sadece bu günü sil') : B('ac-move', 'later', 'Yarına taşı', ' data-n="1"')) + B('ac-edit', 'pen', 'Düzenle') + B('ac-del', 'trash', 'Sil', '', 'danger');
  else h = B('ac-edit', 'pen', 'Düzenle');
  h += B('g9-more', 'right', 'Diğer seçenekler');
  g9Close(); const p = document.createElement('div'); p.id = 'g9Pop'; p.className = 'g9-pop';
  p.innerHTML = '<div class="g9-pt u">' + esc(it.title || '') + '</div>' + h; document.body.appendChild(p); translateTree(p);
  const W = window.innerWidth, H = window.innerHeight, r = p.getBoundingClientRect();
  p.style.left = Math.max(12, Math.min(W - r.width - 12, x - r.width / 2)) + 'px'; p.style.top = Math.max(12, Math.min(H - r.height - 12, y + 12)) + 'px';
  if (navigator.vibrate && !settings().calm) navigator.vibrate(15);
}
document.addEventListener('pointerdown', e => {
  if (e.target.closest && e.target.closest('#g9Pop')) return; g9Close();
  const el = e.target.closest && e.target.closest(G9_ROWS); if (!el || e.target.closest('.check,button.check,input')) return;
  clearTimeout(g9Lp && g9Lp.t); g9Lp = { el, x: e.clientX, y: e.clientY, t: setTimeout(() => { g9Swallow = Date.now(); g9Menu(el, g9Lp.x, g9Lp.y); g9Lp = null; }, 480) };
}, true);
document.addEventListener('pointermove', e => { if (g9Lp && Math.hypot(e.clientX - g9Lp.x, e.clientY - g9Lp.y) > 10) { clearTimeout(g9Lp.t); g9Lp = null; } }, true);
['pointerup', 'pointercancel'].forEach(ev => document.addEventListener(ev, () => { if (g9Lp) { clearTimeout(g9Lp.t); g9Lp = null; } }, true));
document.addEventListener('click', e => { if (Date.now() - g9Swallow < 700 && !(e.target.closest && e.target.closest('#g9Pop'))) { e.preventDefault(); e.stopPropagation(); g9Swallow = 0; } }, true);
document.addEventListener('click', e => { if (e.target.closest && e.target.closest('#g9Pop [data-act]')) setTimeout(g9Close, 0); });
document.addEventListener('contextmenu', e => { if (e.target.closest && e.target.closest(G9_ROWS)) e.preventDefault(); });
window.addEventListener('scroll', g9Close, { passive: true });
ACTIONS['g9-more'] = () => { const a = ACT; g9Close(); if (a) openAct(a.t, a.id, a.gid, a.d); };

(function () {
  const add = { 'Akış': 'Timeline', 'Diğer': 'More', 'Mali alan': 'Finance', 'Yarına ertele': 'Postpone to tomorrow', '1 hafta ertele': 'Postpone a week', 'Yarına taşı': 'Move to tomorrow', 'Diğer seçenekler': 'More options', 'Yeniden aç': 'Reopen', 'Bu seferlik atla': 'Skip this time', 'Sadece bu günü sil': 'Delete this day only',
    'Yaz: yarın 10 diş hekimi · her pazartesi spor · not: …': 'Type: dentist tomorrow 10 · gym every monday · note: …' };
  for (const k in add) if (!(k in EN)) EN[k] = add[k];
})();
