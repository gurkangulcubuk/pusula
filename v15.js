/* PUSULA 5.6 — oyunlar ekrana tek seferde sığar; her sayfaya iki yenilik */

/* ===================== oyunlar: sığdır ===================== */
/* seviye seçici tek satır: dokununca açılır, seçince kapanır */
const G15_LVO = {};
(function () {
  const lb = gLvBar;
  window.gLvBar = function (g) {
    const h = lb.apply(this, arguments); if (!h || h.indexOf('g8-lv') < 0) return h;
    const on = [...h.matchAll(/<button class="on"[^>]*>([^<]*)<\/button>/g)].map(m => m[1]);
    const desc = (/<p class="muted sm g-lv-d">([\s\S]*?)<\/p>/.exec(h) || [])[1] || '';
    return '<div class="g15-lv' + (G15_LVO[g] ? ' open' : '') + '" data-g="' + g + '"><button class="g15-lvb" data-act="g15-lv" aria-expanded="' + !!G15_LVO[g] + '"><b>' + on.join(' · ') + '</b><span>' + desc + '</span>' + icon('down', 'sm') + '</button>' + h + '</div>';
  };
})();
ACTIONS['g15-lv'] = el => { const w = el.closest('.g15-lv'), g = w.dataset.g; G15_LVO[g] = !G15_LVO[g]; w.classList.toggle('open', G15_LVO[g]); el.setAttribute('aria-expanded', G15_LVO[g]); };
document.addEventListener('click', e => { const b = e.target.closest && e.target.closest('.g15-lv .g8-lv button'); if (b) G15_LVO[b.closest('.g15-lv').dataset.g] = false; }, true);
/* tahta, ekranın altına taşarsa küçülür; yer açılırsa geri büyür */
const G15_BOARD = '.wgrid, .ms, .sd8, .sd, .nn-grid, .hu-grid';
function g15Scroller(el) { for (let p = el.parentElement; p; p = p.parentElement) { const s = getComputedStyle(p).overflowY; if ((s === 'auto' || s === 'scroll') && p.scrollHeight > p.clientHeight) return p; } return document.scrollingElement; }
function g15Fit() {
  const w = $('#toolBody > [id$=Wrap]'); if (!w || !w.offsetParent || w.id === 'bkWrap') return;
  const st = w.querySelector('.g-stats'), sc = g15Scroller(w), lim = sc === document.scrollingElement ? innerHeight : Math.min(innerHeight, sc.getBoundingClientRect().bottom);
  let bottom = 0;
  w.querySelectorAll('button, .wkb, .sd-pad, .cd-pal, .hu-acts, .w-acts').forEach(e => { if (e.closest('#g7Panel') || (st && !(st.compareDocumentPosition(e) & Node.DOCUMENT_POSITION_PRECEDING))) return; const r = e.getBoundingClientRect(); if (r.height && r.bottom > bottom) bottom = r.bottom; });
  if (!bottom) return;
  const over = bottom + (sc.scrollTop || 0) - (lim - 8);
  const b = w.querySelector(G15_BOARD);
  if (b) {
    const r = b.getBoundingClientRect(); if (!r.height) return;
    if (over > 2) { b.style.maxWidth = Math.max(Math.floor(r.width * 0.5), Math.floor(r.width * (r.height - over) / r.height)) + 'px'; b.style.marginLeft = b.style.marginRight = 'auto'; }
    else if (over < -40 && b.style.maxWidth) b.style.maxWidth = Math.floor(r.width * (r.height - over - 16) / r.height) + 'px';
    return;
  }
  const cb = w.querySelector('.cd-board'); if (!cb) return;
  const peg = cb.querySelector('.cd-peg'), rows = cb.querySelectorAll('.cd-row').length || 1, cur = peg ? peg.getBoundingClientRect().width : 30;
  if (over > 2) cb.style.setProperty('--pg', Math.max(18, Math.floor(cur - over / rows - 1)) + 'px');
  else if (over < -30 && cb.style.getPropertyValue('--pg')) cb.style.setProperty('--pg', Math.min(30, Math.floor(cur + (-over - 10) / rows)) + 'px');
}
let g15T = 0; const g15Sched = () => { cancelAnimationFrame(g15T); g15T = requestAnimationFrame(() => setTimeout(g15Fit, 20)); };
document.addEventListener('DOMContentLoaded', () => { const r = $('#sheetRoot'); if (r) new MutationObserver(g15Sched).observe(r, { childList: true, subtree: true }); });
window.addEventListener('resize', g15Sched);

/* ===================== Oyunlar: son 7 gün, mola hatırlatıcı ===================== */
(function () {
  const vt = viewTools;
  window.viewTools = function () {
    const h = vt.apply(this, arguments); if (S.toolsSub !== 'games' || h.indexOf('<div class="gh14-b">') < 0) return h;
    const D = typeof gDays === 'function' ? gDays() : {}, days = Array.from({ length: 7 }, (_, i) => addDays(today(), i - 6)), mx = Math.max(1, ...days.map(d => D[d] || 0)), tot = days.reduce((a, d) => a + (D[d] || 0), 0);
    const ch = '<div class="g15-gw"><span>' + Lx('Son 7 gün · ' + tot + ' oyun', 'Last 7 days · ' + tot + ' games') + '</span><span class="g13-bars">' + days.map(d => '<i class="' + (d === today() ? 'on' : '') + '" style="--h:' + Math.round((D[d] || 0) / mx * 100) + '%" title="' + esc(fmtShort(d) + ': ' + (D[d] || 0)) + '"><b>' + DAYS[dow(d)].slice(0, 1) + '</b></i>').join('') + '</span></div>';
    return h.replace('<div class="gh14-b">', ch + '<div class="gh14-b">');
  };
})();
const G15_GAMEW = ['msWrap', 'sdWrap', 'wdWrap', 'bkWrap', 'nnWrap', 'huWrap', 'cdWrap'];
let g15Play = 0, g15Warn = 0;
setInterval(() => {
  const w = $('#toolBody > [id$=Wrap]'); if (document.hidden || !w || !G15_GAMEW.includes(w.id) || settings().g15break === false) { if (!w) g15Play = Math.max(0, g15Play - 60); return; }
  g15Play += 60;
  if (g15Play >= 30 * 60 && Date.now() - g15Warn > 60 * 60000) { g15Warn = Date.now(); g15Play = 0; toast('👀 ' + Lx('Yarım saattir oynuyorsun. Gözlerine 20 saniye mola ver: uzağa bak.', 'You’ve played for 30 minutes. Rest your eyes: look far away for 20 seconds.'), { label: Lx('Kapat', 'Off'), fn: async () => { settings().g15break = false; await saveSettings(); toast(Lx('Mola hatırlatıcısı kapandı', 'Break reminder off')); } }, 9000); }
}, 60000);

/* ===================== Bugün: günün önceliği, günü paylaş ===================== */
const dayTop = () => { const x = tdGet('dayTop', null); return x && x.d === today() ? S.items.get(x.id) : null; };
(function () {
  const vh = v2Hero;
  window.v2Hero = function () {
    let h = vh.apply(this, arguments); const t = dayTop(); if (!t || t.deleted) return h;
    const row = '<div class="g15-top' + (t.done ? ' done' : '') + '"><button class="check ' + (t.done ? 'on' : '') + '" data-act="toggle-task" data-id="' + t.id + '" aria-label="Tamamla">' + icon('check') + '</button><span><small>⭐ ' + Lx('Günün önceliği', 'Today’s priority') + '</small><b class="u">' + esc(t.title) + '</b></span><button class="icon-btn" data-act="g15-top-x" aria-label="' + esc(Lx('Kaldır', 'Remove')) + '">' + icon('x', 'sm') + '</button></div>';
    const ks = ['<div class="cd13', '<div class="g13-free', '<button class="g13-week', '<div class="v2-tiles'].map(k => h.indexOf(k)).filter(i => i >= 0), i = ks.length ? Math.min(...ks) : h.lastIndexOf('</div>');
    return h.slice(0, i) + row + h.slice(i);
  };
  const gm = g9Menu;
  window.g9Menu = function () {
    const r = gm.apply(this, arguments), p = $('#g9Pop'), m = p && p.querySelector('[data-act="g9-more"]');
    const it = ACT && ACT.t === 'task' ? S.items.get(ACT.id) : null;
    if (m && it && !it.done) { const on = (dayTop() || {}).id === ACT.id; m.insertAdjacentHTML('beforebegin', '<button class="g9-pb" data-act="g15-top">' + icon('star', 'sm') + '<span>' + (on ? Lx('Öncelikten çıkar', 'Remove priority') : Lx('Günün önceliği yap', 'Make today’s priority')) + '</span></button>'); const b = p.getBoundingClientRect(); if (b.bottom > innerHeight - 12) p.style.top = Math.max(12, innerHeight - b.height - 12) + 'px'; }
    return r;
  };
  const vt = viewToday;
  window.viewToday = function () {
    return vt.apply(this, arguments).replace(/(<div class="t4-head"><b>[^<]*<\/b>)/, '$1<button class="icon-btn g15-share" data-act="g15-day-share" aria-label="' + esc(Lx('Günü paylaş', 'Share day')) + '">' + icon('share', 'sm') + '</button>');
  };
})();
Object.assign(ACTIONS, {
  'g15-top': () => { const a = ACT; g9Close(); if (!a) return; const on = (dayTop() || {}).id === a.id; tdSet('dayTop', on ? null : { d: today(), id: a.id }); render(); if (!on) toast('⭐ ' + Lx('Bugünün önceliği bu', 'This is today’s priority')); },
  'g15-top-x': () => { tdSet('dayTop', null); render(); },
  'g15-day-share': () => { const c = agCfg(), ov = agOverdue(c).filter(x => !x.done), its = agDay(today(), c), t = dayTop(); g13Share(fmtLong(today()), fmtLong(today()) + '\n' + (t ? '⭐ ' + t.title + '\n' : '') + its.map(x => (x.done ? '✓ ' : '• ') + (x.time ? x.time + ' ' : '') + x.title).join('\n') + (ov.length ? '\n' + Lx('Gecikmiş: ', 'Overdue: ') + ov.map(x => x.title).join(', ') : '') + (its.length || ov.length ? '' : Lx('Boş gün', 'Free day')) + '\n— PUSULA'); }
});

/* ===================== Ajanda: erteleme sayacı, ajandada ara ===================== */
let g15Pf = 0; const g15Mark = () => { g15Pf = Date.now(); };
(function () {
  const mv = ACTIONS['ac-move']; ACTIONS['ac-move'] = el => { if (ACT && ACT.t === 'task') g15Mark(); return mv(el); };
  window.addEventListener('pointerup', () => { if (typeof SW !== 'undefined' && SW && SW.on && SW.dx < -70) g15Mark(); }, true);
  const sv = save;
  window.save = async function (it) {
    if (it && it.type === 'task' && !it.done && Date.now() - g15Pf < 1500) { g15Pf = 0; it.post = (it.post || 0) + 1; }
    return sv.apply(this, arguments);
  };
  const ar = agRow;
  window.agRow = function (x) {
    let h = ar.apply(this, arguments); if (x.t !== 'task' || x.done) return h; const t = S.items.get(x.id);
    if (t && t.post >= 2) h = h.replace('<span class="ag-meta">', '<span class="ag-meta"><span class="g15-post" title="' + esc(Lx(t.post + ' kez ertelendi', 'Postponed ' + t.post + ' times')) + '">↻' + t.post + '</span> ');
    return h;
  };
  const al = agList;
  window.agList = function () {
    const h = al.apply(this, arguments), box = '<div class="search g15-agq">' + icon('search') + '<input id="g15AgQ" placeholder="' + esc(Lx('Ajandada ara', 'Search agenda')) + '" value="' + esc(S.agQ || '') + '" autocomplete="off" enterkeyhint="search"></div>';
    return box + h;
  };
})();
function g15AgFilter() {
  const q = lower((S.agQ || '').trim()); $$('#view .ag-row').forEach(r => { r.hidden = !!q && !lower(r.textContent).includes(q); });
  $$('#view .ag-dh').forEach(d => { let n = d.nextElementSibling, any = false; while (n && !n.classList.contains('ag-dh')) { if (n.querySelector && [...n.querySelectorAll('.ag-row')].some(x => !x.hidden)) any = true; if (n.classList.contains('ag-row') && !n.hidden) any = true; n = n.nextElementSibling; } d.hidden = !!q && !any; });
}
document.addEventListener('input', e => { if (e.target.id !== 'g15AgQ') return; S.agQ = e.target.value; g15AgFilter(); });
(function () { const rn = render; window.render = function () { rn.apply(this, arguments); if (S.tab === 'agenda' && S.agQ) g15AgFilter(); }; })();

/* ===================== Bilgi: nottan hatırlatma, aramada vurgulama ===================== */
(function () {
  const on = openNote;
  window.openNote = function () {
    const r = on.apply(this, arguments), m = $('#noteMore');
    if (m && !m.querySelector('[data-act="g15-note-rem"]')) m.insertAdjacentHTML('beforeend', '<button class="btn sm-btn" data-act="g15-note-rem">⏰ <span>' + Lx('Yarın 09:00’da hatırlat', 'Remind me tomorrow 09:00') + '</span></button>');
    return r;
  };
  const nl = notesList;
  window.notesList = function () {
    const h = nl.apply(this, arguments), q = (S.noteQuery || '').trim(); if (q.length < 2) return h;
    const rx = new RegExp(esc(q).replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'gi');
    return h.replace(/>([^<]+)</g, (m, t) => '>' + t.replace(rx, '<mark>$&</mark>') + '<');
  };
})();
ACTIONS['g15-note-rem'] = async () => {
  const E = S.noteEd; if (!E) return; const m = $('#noteMore'); if (m) m.classList.add('hide'); const d = E.d, title = noteTitle(d) || Lx('Not', 'Note');
  const t = { id: uid(), type: 'task', title: '📝 ' + title, notes: (d.body || '').slice(0, 400), due: addDays(today(), 1), time: '09:00', remind: [0], priority: 0, repeat: 'none', tags: [], done: false };
  await save(t, { silent: true }); if (typeof Cal !== 'undefined') Cal.upsertTask(t);
  toast(Lx('Yarın 09:00’da hatırlatırım', 'I’ll remind you tomorrow at 09:00'), { label: tr('Geri al'), fn: async () => { t.deleted = true; await save(t, { silent: true }); if (typeof Cal !== 'undefined') Cal.upsertTask(t); } });
};

/* ===================== Posta: hepsini okundu yap, sonra oku ===================== */
(function () {
  if (typeof viewInbox !== 'function') return;
  const vi = viewInbox;
  window.viewInbox = function () {
    const h = vi.apply(this, arguments), un = (Mail.msgs || []).filter(x => (x.labels || []).includes('UNREAD')).length;
    if (!un) return h;
    const btn = '<button class="link sm g15-allread" data-act="g15-allread">' + Lx('Hepsini okundu yap (' + un + ')', 'Mark all read (' + un + ')') + '</button>';
    return h.indexOf('<div class="g13-mailday">') >= 0 ? h.replace(/(<div class="g13-mailday">[\s\S]*?)<\/div>/, '$1 ' + btn + '</div>') : '<div class="g13-mailday">' + btn + '</div>' + h;
  };
  const om = openMail;
  window.openMail = async function (id) {
    const r = om.apply(this, arguments), box = $('#sheetRoot .mail-acts');
    if (box && !box.querySelector('[data-act="g15-mlater"]')) box.insertAdjacentHTML('beforeend', '<button class="mact" data-act="g15-mlater" data-id="' + esc(id) + '">🔖<span>' + Lx('Sonra oku', 'Read later') + '</span></button>');
    return r;
  };
})();
ACTIONS['g15-allread'] = async () => {
  const L = (Mail.msgs || []).filter(x => (x.labels || []).includes('UNREAD')); let n = 0;
  toast(Lx('İşaretleniyor…', 'Marking…'));
  for (const m of L) { try { await Mail.modify(m.id, [], ['UNREAD']); m.labels = (m.labels || []).filter(l => l !== 'UNREAD'); n++; } catch (e) { /* sonraki */ } }
  if (typeof Mail.refreshCounts === 'function') Mail.refreshCounts().catch(() => {});
  render(); toast(Lx(n + ' mail okundu olarak işaretlendi', n + ' marked as read'));
};
ACTIONS['g15-mlater'] = el => { const m = gmFind(el.dataset.id); if (m) laterAdd(m.subject || tr('(konusuz)'), gmLink(m), m.from.name || m.from.email); };

/* ===================== Araçlar: aramada birim çevirme ve tarih hesabı ===================== */
const U15 = { km: ['l', 1000], m: ['l', 1], cm: ['l', 0.01], mm: ['l', 0.001], mil: ['l', 1609.344], ft: ['l', 0.3048], 'inç': ['l', 0.0254], yd: ['l', 0.9144], kg: ['w', 1], g: ['w', 0.001], lb: ['w', 0.45359237], oz: ['w', 0.028349523], l: ['v', 1], ml: ['v', 0.001], gal: ['v', 3.785411784], c: ['t'], f: ['t'], 'km/s': ['s', 1], mph: ['s', 1.609344] };
const U_ALIAS = { mi: 'mil', mile: 'mil', miles: 'mil', inch: 'inç', in: 'inç', inc: 'inç', lbs: 'lb', pound: 'lb', litre: 'l', lt: 'l', '°c': 'c', '°f': 'f', santigrat: 'c', fahrenheit: 'f', kmh: 'km/s', 'km/h': 'km/s', metre: 'm', gram: 'g', kilo: 'kg', feet: 'ft', foot: 'ft' };
const U_DEF = { km: 'mil', mil: 'km', m: 'ft', ft: 'm', cm: 'inç', 'inç': 'cm', mm: 'inç', yd: 'm', kg: 'lb', lb: 'kg', g: 'oz', oz: 'g', l: 'gal', gal: 'l', ml: 'oz', c: 'f', f: 'c', 'km/s': 'mph', mph: 'km/s' };
const uKey = s => { s = lower(String(s || '').trim()); return U15[s] ? s : U_ALIAS[s] || ''; };
function unitConv(q) {
  const m = /^(-?[\d.,]+)\s*([a-zçğıöşü°/]+)\s*(?:(?:to|->|→|=|kaç|in|ise)\s+)?([a-zçğıöşü°/]+)?\s*(?:eder|ediyor|yapar)?\??$/i.exec(String(q).trim()); if (!m) return null;
  const v = parseFloat(m[1].replace(/\.(?=\d{3}(\D|$))/g, '').replace(',', '.')), a = uKey(m[2]); let b = m[3] ? uKey(m[3]) : U_DEF[a];
  if (isNaN(v) || !a || !b || a === b) return null; const A = U15[a], B = U15[b]; if (A[0] !== B[0]) return null;
  let r; if (A[0] === 't') r = a === 'c' ? v * 9 / 5 + 32 : (v - 32) * 5 / 9; else if (a === 'ml' && b === 'oz') r = v / 29.5735; else r = v * A[1] / B[1];
  const lab = u => ({ c: '°C', f: '°F' })[u] || u;
  return [fmtNum(v) + ' ' + lab(a), (Math.abs(r) >= 100 ? Math.round(r * 10) / 10 : Math.round(r * 1000) / 1000).toLocaleString(TR) + ' ' + lab(b)];
}
function dateCalc(q) {
  const m = /^(\d{1,4})\s*(gün|hafta|ay|yıl|day|days|week|weeks|month|months|year|years)\s*(sonra|önce|later|ago|after|before)$/i.exec(String(q).trim()); if (!m) return null;
  const n = +m[1] * (/önce|ago|before/i.test(m[3]) ? -1 : 1), u = lower(m[2]).replace(/s$/, ''); const d = parseYmd(today());
  if (/gün|day/.test(u)) d.setDate(d.getDate() + n); else if (/hafta|week/.test(u)) d.setDate(d.getDate() + 7 * n); else if (/ay|month/.test(u)) d.setMonth(d.getMonth() + n); else d.setFullYear(d.getFullYear() + n);
  const ds = d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
  return [String(q).trim(), parseYmd(ds).toLocaleDateString(TR, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })];
}
(function () {
  const gs = gsearchResults;
  window.gsearchResults = function (q) {
    const x = unitConv(q) || dateCalc(q); if (!x) return gs.apply(this, arguments);
    return '<div class="card g13-calc"><span class="muted sm">' + esc(x[0]) + ' =</span><b>' + esc(x[1]) + '</b><button class="btn" data-act="g13-copy" data-v="' + esc(x[1]) + '">' + Lx('Kopyala', 'Copy') + '</button></div>';
  };
})();

/* ===================== Ufuk: dünya saatleri, söz paylaş ve beğen ===================== */
const CITIES = [['İstanbul', 'Europe/Istanbul'], ['Londra', 'Europe/London'], ['Berlin', 'Europe/Berlin'], ['Paris', 'Europe/Paris'], ['Amsterdam', 'Europe/Amsterdam'], ['Moskova', 'Europe/Moscow'], ['Dubai', 'Asia/Dubai'], ['Bakü', 'Asia/Baku'], ['Tahran', 'Asia/Tehran'], ['Delhi', 'Asia/Kolkata'], ['Pekin', 'Asia/Shanghai'], ['Tokyo', 'Asia/Tokyo'], ['Sidney', 'Australia/Sydney'], ['New York', 'America/New_York'], ['Chicago', 'America/Chicago'], ['Los Angeles', 'America/Los_Angeles'], ['Toronto', 'America/Toronto'], ['São Paulo', 'America/Sao_Paulo']];
PEN_SEC.clock = ['Dünya saatleri', 'World clocks']; PEN_DEF.splice(PEN_DEF.indexOf('sky'), 0, 'clock');
const clockList = () => { const c = penCfg().clocks; return Array.isArray(c) && c.length ? c : ['Europe/London', 'America/New_York', 'Asia/Tokyo']; };
PEN_VIEW.clock = function () {
  const now = new Date(), me = now.getTimezoneOffset();
  const row = tz => { const c = CITIES.find(x => x[1] === tz); if (!c) return ''; let t = '', off = 0; try { t = now.toLocaleTimeString(TR, { timeZone: tz, hour: '2-digit', minute: '2-digit' }); const loc = new Date(now.toLocaleString('en-US', { timeZone: tz })), here = new Date(now.toLocaleString('en-US')); off = Math.round((loc - here) / 3600000); } catch (e) { return ''; }
    const hh = +t.slice(0, 2), night = hh < 7 || hh >= 22; return '<div class="ck15"><span>' + (night ? '🌙' : '☀️') + '</span><b>' + esc(c[0]) + '</b><small>' + (off ? (off > 0 ? '+' : '') + off + Lx(' sa', ' h') : Lx('aynı saat', 'same time')) + '</small><i>' + t + '</i></div>'; };
  void me;
  return '<section class="card pen-c clock">' + penHead('clock', '<button class="icon-btn" data-act="ck15-edit" aria-label="' + esc(Lx('Şehirleri seç', 'Pick cities')) + '">' + icon('settings', 'sm') + '</button>') + clockList().map(row).join('') + '</section>';
};
ACTIONS['ck15-edit'] = () => {
  const L = clockList();
  openSheet(sheetHead(Lx('Dünya saatleri', 'World clocks')) + '<div class="sheet-body"><p class="muted sm" style="margin-top:0">' + Lx('En çok 4 şehir seç.', 'Pick up to 4 cities.') + '</p><div class="chips">' + CITIES.map(c => '<button class="chip ' + (L.includes(c[1]) ? 'on' : '') + '" data-act="ck15-tg" data-tz="' + c[1] + '">' + esc(c[0]) + '</button>').join('') + '</div></div>', { onClose: () => setTimeout(render, 0) });
};
ACTIONS['ck15-tg'] = async el => { let L = clockList().slice(); const tz = el.dataset.tz; if (L.includes(tz)) L = L.filter(x => x !== tz); else { if (L.length >= 4) return toast(Lx('En çok 4 şehir', 'Up to 4 cities')); L.push(tz); } await penPut(c => { c.clocks = L; }); el.classList.toggle('on', L.includes(tz)); };
setInterval(() => { if (S.tab === 'pencere' && !document.hidden && !$('#sheetRoot').classList.contains('open') && document.activeElement && document.activeElement.id !== 'penLine') bgRender(); }, 60000);
const sozFav = () => tdGet('sozFav', []) || [];
(function () {
  const sv = PEN_VIEW.soz;
  PEN_VIEW.soz = function () {
    const s = soz(sozOff), fav = sozFav().some(x => x[0] === s[0]), n = sozFav().length;
    return sv().replace('</section>', '<div class="pen-b sz15"><button class="btn" data-act="sz15-fav" aria-label="' + esc(Lx('Beğen', 'Like')) + '">' + (fav ? '♥' : '♡') + '</button><button class="btn" data-act="sz15-share" aria-label="' + esc(Lx('Paylaş', 'Share')) + '">' + icon('share', 'sm') + '</button>' + (n ? '<button class="link sm" data-act="sz15-list">' + Lx('Beğendiklerin · ' + n, 'Liked · ' + n) + '</button>' : '') + '</div></section>');
  };
  const sn = ACTIONS['soz-next']; ACTIONS['soz-next'] = el => { sn(el); if (S.tab === 'pencere') bgRender(); };
})();
Object.assign(ACTIONS, {
  'sz15-fav': () => { const s = soz(sozOff); let L = sozFav(); L = L.some(x => x[0] === s[0]) ? L.filter(x => x[0] !== s[0]) : [s].concat(L).slice(0, 100); tdSet('sozFav', L); render(); },
  'sz15-share': () => { const s = soz(sozOff); g13Share(Lx('Günün sözü', 'Quote'), '“' + s[0] + '”\n— ' + s[1]); },
  'sz15-list': () => openSheet(sheetHead(Lx('Beğendiğin sözler', 'Liked quotes')) + '<div class="sheet-body">' + sozFav().map(s => '<div class="sz15-q"><q>' + esc(s[0]) + '</q><span>— ' + esc(s[1]) + '</span></div>').join('') + '</div>')
});

/* ===================== Menü: ipucu, sık açtıkların ===================== */
const TIP15 = [
  ['Uzun bas', 'Ajanda ve Bugün’de bir satıra basılı tutunca hızlı menü açılır: ertele, tamamla, günün önceliği yap.'],
  ['Arama kutusu hesap yapar', 'Üstteki aramaya “1250*12”, “5 km mil” ya da “45 gün sonra” yaz.'],
  ['Geri sayım', 'Ajanda’nın üstündeki “+ Geri sayım” ile tatil, doğum günü gibi günleri say; Bugün’de görünür.'],
  ['Yazma kutusu anlar', 'Alttaki kutuya “her pazartesi 9 spor” yaz; tekrarlı görev olur.'],
  ['Sonra oku', 'Ufuk’taki Merak kutusu ve maillerden 🔖 ile sonra okunacakları biriktir.'],
  ['Günü kapat', 'Akşam 7’den sonra Bugün’ün altında: yapılmayanları yarına taşı, günü bir cümleyle yaz.'],
  ['Bir satır', 'Ufuk’ta her güne bir cümle yaz; bir yıl sonra “Geçen yıl bugün” olarak karşına çıkar.'],
  ['Ayarlarda ara', 'Ayarlar’ın en üstündeki kutuya ne aradığını yaz; dört alt sayfayı birden tarar.'],
  ['Oyun ayarları', 'Her oyunun sağ üstündeki çarktan o oyuna özel ayarlar açılır.'],
  ['Seviye seçici', 'Oyunlarda üstteki tek satıra dokununca tip ve zorluk seçimi açılır.'],
  ['Veri sağlığı', 'Ayarlar › Google ve yedek › Veri sağlığı: kayıt sayıları ve eşitleme durumu.'],
  ['Sabah özeti', 'Ayarlar › Kullanım’da sabah özeti bildiriminin saatini değiştirebilirsin.']
];
const menuUse = () => tdGet('menuUse', {}) || {};
(function () {
  const track = (act, key, label) => { const f = ACTIONS[act]; ACTIONS[act] = el => { try { const k = act + ':' + (el && el.dataset ? el.dataset.k || '' : ''), u = Object.assign({}, menuUse()); u[k] = { n: ((u[k] || {}).n || 0) + 1, at: Date.now() }; tdSet('menuUse', u); } catch (e) { /* yok */ } return f(el); }; };
  ['game-open', 'tool-open', 'mn-go'].forEach(a => ACTIONS[a] && track(a));
  const vm = viewMenu;
  window.viewMenu = function () {
    const h = vm.apply(this, arguments), u = menuUse(), name = k => { const i = k.indexOf(':'), a = k.slice(0, i), v = k.slice(i + 1); if (a === 'game-open') { const g = GAMES.find(x => x[0] === v); return g ? ['🎲', tr(g[1])] : null; } if (a === 'tool-open') { const t = TOOLS.find(x => x[0] === v); return t ? ['🧰', tr(t[1])] : null; } if (a === 'mn-go') return v === 'pencere' ? ['🔭', TL('pencere')] : v.startsWith('tools') ? ['🧰', tr(v === 'tools:games' ? 'Oyunlar' : 'Araçlar')] : (TITLES[v.split(':').pop()] ? ['›', TL(v.split(':').pop())] : TITLES[v.split(':')[0]] ? ['›', TL(v.split(':')[0])] : null); return null; };
    const top = Object.keys(u).filter(k => u[k].n >= 2).sort((a, b) => u[b].n - u[a].n).map(k => [k, name(k)]).filter(x => x[1]).slice(0, 4);
    const fav = top.length ? '<div class="mn15-fav"><span class="muted sm">' + Lx('Sık açtıkların', 'Most used') + '</span><div>' + top.map(([k, n]) => { const i = k.indexOf(':'), a = k.slice(0, i), v = k.slice(i + 1); return '<button class="chip" data-act="' + a + '" data-k="' + esc(v) + '">' + n[0] + ' ' + esc(n[1]) + '</button>'; }).join('') + '</div></div>' : '';
    const i = (+lsGet('pusula.tipOff', '0') + dayNo(today())) % TIP15.length, tp = TIP15[i];
    const tip = '<div class="card mn15-tip"><div><b>💡 ' + esc(tr(tp[0])) + '</b><p>' + esc(tp[1]) + '</p></div><button class="link sm" data-act="mn15-tip">' + Lx('Başka', 'Another') + '</button></div>';
    return h.replace('<div class="m6">', '<div class="m6">' + fav + tip);
  };
})();
ACTIONS['mn15-tip'] = () => { lsSet('pusula.tipOff', String((+lsGet('pusula.tipOff', '0') + 1) % 1000)); render(); };

/* ===================== Ayarlar: ayarları dışa/içe aktar, sürüm geçmişi ===================== */
(function () {
  const vs = viewSettings;
  window.viewSettings = function () {
    const h = vs.apply(this, arguments); if (S.tab !== 'settings' || (S.setQ || '').trim().length >= 2) return h;
    const sub = lsGet('pusula.setSub', 'look'), k = h.lastIndexOf('</div>');
    if (sub === 'data') return h.slice(0, k) + '<div class="set-row click" data-act="st15-export">' + icon('download') + '<div class="grow"><div>' + Lx('Ayarları dosyaya kaydet', 'Save settings to a file') + '</div><div class="sub">' + Lx('Yalnız ayarlar: tema, ad, alt menü, bölüm adları, Ufuk düzeni…', 'Settings only: theme, name, menus, titles…') + '</div></div></div><label class="set-row click">' + icon('upload') + '<div class="grow"><div>' + Lx('Ayarları dosyadan yükle', 'Load settings from a file') + '</div><div class="sub">' + Lx('Kayıtlara dokunmaz; Google bağlantıların kalır', 'Records untouched; Google links stay') + '</div></div><input type="file" id="st15Imp" accept="application/json,.json" hidden></label>' + h.slice(k);
    if (sub === 'adv') return h.slice(0, k) + '<div class="set-row click" data-act="st15-hist">' + icon('clock') + '<div class="grow"><div>' + Lx('Sürüm geçmişi', 'Version history') + '</div><div class="sub">' + Lx('Hangi sürümde ne geldi', 'What came in each version') + '</div></div>' + icon('right') + '</div>' + h.slice(k);
    return h;
  };
})();
const ST15_KEEP = ['id', 'type', 'bridge', 'gmail', 'gAuto', '_ft', 'created', 'updated', '_dd', '_dirty'];
ACTIONS['st15-export'] = () => { const s = JSON.parse(JSON.stringify(settings())); ST15_KEEP.forEach(k => delete s[k]); downloadText(JSON.stringify({ app: 'PUSULA', kind: 'settings', version: VERSION, saved: new Date().toISOString(), settings: s }, null, 1), 'pusula-ayarlar-' + today() + '.json'); toast(Lx('Ayarlar indirildi', 'Settings downloaded')); };
document.addEventListener('change', async e => {
  if (e.target.id !== 'st15Imp' || !e.target.files || !e.target.files[0]) return; const f = e.target.files[0]; e.target.value = '';
  try {
    const j = JSON.parse(await f.text()); if (j.app !== 'PUSULA' || j.kind !== 'settings' || !j.settings) throw new Error(Lx('Bu bir PUSULA ayar dosyası değil', 'Not a PUSULA settings file'));
    if (!ask(Lx('Ayarların bu dosyadakilerle değiştirilsin mi? Kayıtların ve Google bağlantıların etkilenmez. Önce bir yedek alınır.', 'Replace your settings with this file? Records and Google links stay. A backup is taken first.'))) return;
    await autoSnapshot(true, Lx('Ayar yükleme öncesi', 'Before settings import'));
    const st = settings(); Object.keys(j.settings).forEach(k => { if (!ST15_KEEP.includes(k)) st[k] = j.settings[k]; }); await saveSettings(); toast(Lx('Ayarlar yüklendi', 'Settings loaded'));
  } catch (err) { toast(err.message || String(err)); }
});
const HIST = [
  ['5.6', 'Oyunlar ekrana sığıyor (tek satır seviye seçici, tahta kendini küçültüyor); günün önceliği, günü paylaş, erteleme sayacı, ajandada ara, nottan hatırlatma, dünya saatleri, söz beğen, aramada birim ve tarih, menüde ipucu, ayar dosyası, bu liste.'],
  ['5.5', 'Cüzdan uygulamadan kalktı; Cüzdan ve oyun sıfırlama düğmesi; oyun salonu ve oyun renkleri.'],
  ['5.4', 'Gerçekçi oyunlar (BKBİ, Kelime Avı, Nonogram); Pencere → Ufuk; geri sayımlar, yıl özeti, ayarlarda arama, veri sağlığı.'],
  ['5.3', 'Pencere sayfası: Aposto, günün sözü, fotoğraf, tarihte bugün, günün aksiyonu, bir satır, gökyüzü, zaman çizgisi, merak kutusu.'],
  ['5.2', 'Her açılışta yeni renk, akıcı pencereler, hava durumu, günün fotoğrafı, günü sesli oku, tam gün kutlaması.'],
  ['5.1', 'Günün sözü ve Tarihte bugün; İ ve I düzeltmesi.'],
  ['5.0', 'Oyunlarda tip × zorluk, genel istatistik; Planla Ajanda’ya katıldı; uzun bas menüsü; sabah özeti.'],
  ['4.4', 'Oyun ayarları, yarım oyunlar, i/ı ayrımı.'],
  ['4.3', 'Ayarların kendi kendine sıfırlanması düzeldi; aylık oyun rekorları.'],
  ['4.2', 'Yeni paletler, Calibri, tüm bölümlü alt menü, bölüm adları.'],
  ['4.0', 'Tek yazma kutusu, Bugün tek liste, Kelime Avı ve Şifre, Rozetler, Günü kapat.'],
  ['3.0', 'Ajanda, Eylem kartı, Temiz sayfa.'],
  ['2.0', 'Pusula teması ve yeni arayüz.']
];
ACTIONS['st15-hist'] = () => openSheet(sheetHead(Lx('Sürüm geçmişi', 'Version history')) + '<div class="sheet-body">' + HIST.map(x => '<div class="nw13"><span class="hs15">' + x[0] + '</span><div><p class="muted sm" style="margin:2px 0 0">' + esc(x[1]) + '</p></div></div>').join('') + '</div>');

/* ===================== Bu sürümde yeni ===================== */
NEW54.splice(0, NEW54.length,
  ['🎮', 'Oyunlar ekrana sığıyor', 'Seviye seçici tek satır (dokununca açılır); tahta gerekirse kendini küçültüyor. Oyun salonunda son 7 gün; yarım saatlik oyunda göz molası hatırlatması.'],
  ['🌅', 'Bugün', 'Uzun bas › “Günün önceliği yap” üstte yıldızla durur; listenin başlığından günü paylaş.'],
  ['📅', 'Ajanda', '2 kez ve fazlası ertelenen işlerde ↻ sayacı; ajandada ara.'],
  ['🔭', 'Ufuk', 'Dünya saatleri (şehirleri seç); sözü beğen ve paylaş.'],
  ['📝', 'Bilgi', 'Not menüsünde “Yarın hatırlat”; aramada eşleşen kelimeler vurgulanıyor.'],
  ['✉️', 'Posta', '“Hepsini okundu yap”; mailde 🔖 Sonra oku.'],
  ['🧰', 'Araçlar', 'Aramada birim çevirme (5 km mil, 30 c f) ve tarih hesabı (45 gün sonra).'],
  ['☰', 'Menü', 'Günün ipucu; sık açtıkların en üstte.'],
  ['⚙️', 'Ayarlar', 'Ayarları dosyaya kaydet ve yükle; sürüm geçmişi.']);
if (lsGet('pusula.newv', '') !== VERSION) { lsSet('pusula.newv', VERSION); lsSet('pusula.new54', ''); }
