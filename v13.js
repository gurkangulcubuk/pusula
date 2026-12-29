/* PUSULA 5.4 — Pencere'nin adı Ufuk; her sayfaya yenilikler; oyunlar gerçekçi (games2.js, v4.js'te) */

/* ===================== Ufuk (eski adı Pencere; anahtar hâlâ 'pencere') ===================== */
TITLES.pencere = { tr: ['Hayatım', 'Hayat bilgisi'], en: ['My life', 'Life skills'] };
TITLE_OPTS.pencere = { tr: [['Hayatım', 'Ben'], ['Hayat bilgisi', 'Yönetim kurulu', 'Kontrol odası']], en: [['My life', 'Me'], ['Life skills', 'The board', 'Control room']] };
TITLE_SUGGEST.pencere = { tr: TITLE_OPTS.pencere.tr[1], en: TITLE_OPTS.pencere.en[1] };
Object.assign(NEW_FLAGS, { g54ufuk: 1 });
(function () { // bir kez: elle "Pencere" seçilmiş başlığı kaldır
  const tick = async () => { if (!migReady()) return; clearInterval(tm); const st = settings(); if (st.g54ufuk) return; st.g54ufuk = 1; if (st.titles && /^(Pencere|Window|Dünyaya bakış|World view)$/.test(st.titles.pencere || '')) delete st.titles.pencere; await save(st, { silent: true }); render(); };
  const tm = setInterval(tick, 2500); setTimeout(tick, 2700);
})();
const dsOf = t => { const x = new Date(t); return x.getFullYear() + '-' + pad(x.getMonth() + 1) + '-' + pad(x.getDate()); };
const g13Share = async (title, text) => { try { if (navigator.share) { await navigator.share({ title, text }); return; } } catch (e) { if (e && e.name === 'AbortError') return; } try { await navigator.clipboard.writeText(text); toast(Lx('Kopyalandı', 'Copied')); } catch (e) { toast(Lx('Kopyalanamadı', 'Could not copy')); } };

/* ===================== Geri sayımlar (Ajanda'dan eklenir, Bugün'de de görünür) ===================== */
const cdList = () => (tdGet('countdowns', []) || []).filter(x => x && x.d && x.t);
const cdLeft = d => Math.round((parseYmd(d) - parseYmd(today())) / 86400000);
function cdChips(edit) {
  const L = cdList().filter(x => cdLeft(x.d) >= 0).sort((a, b) => a.d.localeCompare(b.d));
  if (!L.length && !edit) return '';
  return '<div class="cd13">' + L.map(x => { const n = cdLeft(x.d); return '<button class="cd13-c' + (n === 0 ? ' now' : '') + '" data-act="cd13-edit" data-id="' + esc(x.id) + '"><span>' + esc(x.e || '🎯') + '</span><b class="u">' + esc(x.t) + '</b><small>' + (n === 0 ? Lx('Bugün!', 'Today!') : n === 1 ? Lx('yarın', 'tomorrow') : Lx(n + ' gün', n + ' days')) + '</small></button>'; }).join('') +
    (edit ? '<button class="cd13-c add" data-act="cd13-edit">' + icon('plus', 'xs') + '<b>' + Lx('Geri sayım', 'Countdown') + '</b></button>' : '') + '</div>';
}
function cdEdit(id) {
  const x = cdList().find(c => c.id === id) || { id: '', t: '', d: addDays(today(), 7), e: '🎯' };
  const EM = ['🎯', '🏖️', '🎂', '✈️', '🎉', '💍', '🎓', '⚽', '🎄', '❤️'];
  openSheet(sheetHead(id ? Lx('Geri sayım', 'Countdown') : Lx('Yeni geri sayım', 'New countdown')) + '<div class="sheet-body">' +
    '<input class="input big" id="cd13T" placeholder="' + esc(Lx('Ne için? (ör. Tatil)', 'What for? (e.g. Holiday)')) + '" value="' + esc(x.t) + '" autocomplete="off">' +
    '<label class="field"><span>' + tr('Tarih') + '</span><input type="date" class="input" id="cd13D" value="' + esc(x.d) + '" min="' + today() + '"></label>' +
    '<div class="chips cd13-em">' + EM.map(e => '<button type="button" class="chip ' + (e === x.e ? 'on' : '') + '" data-act="cd13-em" data-v="' + e + '">' + e + '</button>').join('') + '</div>' +
    '<p class="muted sm">' + Lx('Bugün ekranında ve Ajanda’nın üstünde gün gün sayar.', 'Counts down on Today and at the top of Agenda.') + '</p></div>' +
    '<div class="sheet-foot">' + (id ? '<button class="btn danger-ghost" data-act="cd13-del" data-id="' + esc(id) + '">' + icon('trash') + ' ' + tr('Sil') + '</button>' : '') + '<button class="btn primary" data-act="cd13-save" data-id="' + esc(id || '') + '">' + tr('Kaydet') + '</button></div>', { onClose: () => setTimeout(render, 0) });
}
Object.assign(ACTIONS, {
  'cd13-edit': el => cdEdit(el.dataset.id || ''),
  'cd13-em': el => { $$('#sheetRoot .cd13-em .chip').forEach(b => b.classList.toggle('on', b === el)); },
  'cd13-save': el => {
    const t = ($('#cd13T') || {}).value.trim(), d = ($('#cd13D') || {}).value, e = ($('#sheetRoot .cd13-em .chip.on') || { dataset: {} }).dataset.v || '🎯';
    if (!t) { $('#cd13T').classList.add('err'); return; } if (!d) return;
    const L = cdList().filter(c => cdLeft(c.d) >= -30), id = el.dataset.id || uid(), o = L.find(c => c.id === id);
    if (o) Object.assign(o, { t, d, e }); else L.push({ id, t, d, e });
    tdSet('countdowns', L); closeSheet(); toast(Lx(t + ': ' + cdLeft(d) + ' gün', t + ': ' + cdLeft(d) + ' days'));
  },
  'cd13-del': el => { const L = cdList(), x = L.find(c => c.id === el.dataset.id); tdSet('countdowns', L.filter(c => c.id !== el.dataset.id)); closeSheet(); if (x) toast(Lx('Silindi', 'Deleted'), { label: tr('Geri al'), fn: () => { tdSet('countdowns', cdList().concat(x)); render(); } }); }
});

/* ===================== Bugün: boş zaman, son 7 gün, geri sayımlar ===================== */
const hm2m = s => { const p = String(s || '').split(':'); return p.length === 2 ? +p[0] * 60 + +p[1] : null; };
const m2hm = m => pad(Math.floor(m / 60) % 24) + ':' + pad(m % 60);
function freeSlot() {
  const t0 = today(), now = new Date(), nowM = now.getHours() * 60 + now.getMinutes(), busy = [];
  const add = (s, e) => { const a = hm2m(s); if (a == null) return; let b = hm2m(e); if (b == null || b <= a) b = a + 30; busy.push([a, b]); };
  if (planOn('tasks')) list('task').filter(t => !t.done && t.due === t0 && t.time).forEach(t => add(t.time));
  eventsOn(t0).filter(e => !e.allDay && e.start).forEach(e => add(e.start, e.end));
  if (Cal.on()) Cal.forDate(t0).filter(e => !e.allDay && e.start).forEach(e => add(e.start, e.end));
  list('routine').filter(r => r.time && routineOn(r, t0)).forEach(r => add(r.time));
  if (!busy.length) return null;
  busy.sort((a, b) => a[0] - b[0]);
  let cur = Math.max(nowM, 8 * 60); cur = Math.ceil(cur / 15) * 15; const END = 22 * 60;
  for (const [a, b] of busy.concat([[END, END]])) { if (a - cur >= 60 && cur < END) return [cur, Math.min(a, END)]; cur = Math.max(cur, b); }
  return null;
}
function weekDone() {
  const days = Array.from({ length: 7 }, (_, i) => addDays(today(), i - 6)), c = {}; days.forEach(d => { c[d] = 0; });
  list('task').forEach(t => { if (t.done && t.doneAt) { const d = dsOf(t.doneAt); if (d in c) c[d]++; } if (t.lastDone) { const d = dsOf(t.lastDone); if (d in c) c[d]++; } });
  list('habit').forEach(h => Object.keys(h.log || {}).forEach(d => { if (d in c) c[d]++; }));
  list('routine').forEach(r => (r.hist || []).forEach(x => { if (x.d in c) c[x.d]++; }));
  return days.map(d => [d, c[d]]);
}
(function () {
  const vh = v2Hero;
  window.v2Hero = function () {
    let h = vh.apply(this, arguments);
    const fs = freeSlot(), wd = weekDone(), tot = wd.reduce((a, x) => a + x[1], 0), mx = Math.max(1, ...wd.map(x => x[1]));
    const extra = cdChips(false) +
      (fs ? '<div class="g13-free">🕊️ ' + Lx(m2hm(fs[0]) + '–' + m2hm(fs[1]) + ' arası boşsun', 'Free ' + m2hm(fs[0]) + '–' + m2hm(fs[1])) + '</div>' : '') +
      (tot ? '<button class="g13-week" data-act="weekly" aria-label="' + esc(Lx('Haftalık özet', 'Weekly summary')) + '"><span class="g13-wl">' + Lx('Son 7 gün · ' + tot + ' iş', 'Last 7 days · ' + tot + ' done') + '</span><span class="g13-bars">' + wd.map(([d, n]) => '<i class="' + (d === today() ? 'on' : '') + '" style="--h:' + Math.round(n / mx * 100) + '%" title="' + esc(fmtShort(d) + ': ' + n) + '"><b>' + DAYS[dow(d)].slice(0, 1) + '</b></i>').join('') + '</span></button>' : '');
    if (!extra) return h;
    let i = h.indexOf('<div class="v2-tiles'); if (i < 0) i = h.lastIndexOf('</div>'); return h.slice(0, i) + extra + h.slice(i); // döşemeler sonda kalsın (v4 onları sondan siliyor)
  };
})();

/* ===================== Ajanda: geri sayımlar, haftanın yükü, günü paylaş ===================== */
(function () {
  const al = agList;
  window.agList = function (cfg) {
    let h = al.apply(this, arguments);
    const start = S.calSel || today(), cnt = Array.from({ length: 7 }, (_, i) => { const d = addDays(start, i); return [d, agDay(d, cfg).filter(x => !x.done).length]; });
    const tot = cnt.reduce((a, x) => a + x[1], 0), top = cnt.slice().sort((a, b) => b[1] - a[1])[0];
    const load = tot ? '<div class="g13-load">' + Lx('Önümüzdeki 7 gün: ' + tot + ' iş', 'Next 7 days: ' + tot + ' items') + (top[1] > 1 ? Lx(' · en yoğun ' + parseYmd(top[0]).toLocaleDateString(TR, { weekday: 'long' }) + ' (' + top[1] + ')', ' · busiest ' + parseYmd(top[0]).toLocaleDateString(TR, { weekday: 'long' }) + ' (' + top[1] + ')') : '') + cnt.map(x => '<i style="--h:' + Math.round(x[1] / Math.max(1, top[1]) * 100) + '%"></i>').join('') + '</div>' : '';
    const ins = cdChips(true) + load, k = h.search(/<div class="(ag-sec|ag-day)/);
    return k < 0 ? h + ins : h.slice(0, k) + ins + h.slice(k);
  };
  const dh = agDayHead;
  window.agDayHead = function (d) { return dh.apply(this, arguments).replace('<button class="icon-btn ag-add"', '<button class="icon-btn ag-share" data-act="g13-day-share" data-d="' + d + '" aria-label="' + esc(Lx('Günü paylaş', 'Share day')) + '">' + icon('share', 'sm') + '</button><button class="icon-btn ag-add"'); };
})();
ICONS.share = ICONS.share || '<path d="M12 4v11M8 8l4-4 4 4"/><path d="M5 13v6h14v-6"/>';
ACTIONS['g13-day-share'] = el => {
  const d = el.dataset.d, its = agDay(d, agCfg());
  const txt = fmtLong(d) + '\n' + (its.length ? its.map(x => (x.done ? '✓ ' : '• ') + (x.time ? x.time + ' ' : '') + x.title).join('\n') : Lx('Boş gün', 'Free day')) + '\n— PUSULA';
  g13Share(fmtLong(d), txt);
};

/* ===================== Bilgi: liste notlarında ilerleme, kaldığın not ===================== */
(function () {
  const nl = notesList;
  window.notesList = function () {
    let h = nl.apply(this, arguments);
    list('note').filter(n => n.kind === 'list' && (n.items || []).length).forEach(n => {
      const it = n.items, dn = it.filter(i => i.done).length, p = Math.round(dn / it.length * 100), k = h.indexOf('data-id="' + n.id + '"'); if (k < 0) return;
      const e = h.indexOf('>', k) + 1; h = h.slice(0, e) + '<i class="nc13-p' + (p === 100 ? ' full' : '') + '" style="--p:' + p + '%" title="' + dn + '/' + it.length + '"></i>' + h.slice(e);
    });
    return h;
  };
  const vn = viewNotes;
  window.viewNotes = function () {
    const h = vn.apply(this, arguments), n = list('note').filter(x => x.updated && Date.now() - x.updated < 3 * 86400000).sort((a, b) => b.updated - a.updated)[0];
    if (!n || S.noteQuery) return h;
    const chip = '<button class="g13-last" data-act="open-note" data-id="' + n.id + '">' + icon(n.kind === 'ink' ? 'pen' : n.kind === 'list' ? 'list' : 'note', 'xs') + '<span>' + Lx('Kaldığın yer:', 'Pick up:') + '</span><b class="u">' + esc(noteTitle(n)) + '</b><small>' + relDay(dsOf(n.updated)) + '</small></button>';
    const i = h.indexOf('<div id="notesList">'); return i < 0 ? h : h.slice(0, i) + chip + h.slice(i);
  };
})();

/* ===================== Posta: yarın hatırlat, okuma süresi, günün posta özeti ===================== */
(function () {
  if (typeof openMail !== 'function') return;
  const om = openMail;
  window.openMail = async function (id) {
    const r = om.apply(this, arguments); const box = $('#sheetRoot .mail-acts');
    if (box && !box.querySelector('[data-act="g13-snooze"]')) box.insertAdjacentHTML('afterbegin', '<button class="mact" data-act="g13-snooze" data-id="' + esc(id) + '">' + icon('clock', 'sm') + '<span>' + Lx('Yarın hatırlat', 'Remind tomorrow') + '</span></button>');
    await r; const m = gmFind(id), hd = $('#sheetRoot .mail-head');
    if (m && hd && !hd.querySelector('.g13-rt')) { const txt = m.text || String(m.html || '').replace(/<style[\s\S]*?<\/style>|<[^>]+>/g, ' ') || m.snippet || '', w = txt.split(/\s+/).filter(Boolean).length; if (w > 40) hd.insertAdjacentHTML('beforeend', '<div class="muted sm g13-rt">📖 ' + Lx('≈ ' + Math.max(1, Math.round(w / 200)) + ' dk okuma', '≈ ' + Math.max(1, Math.round(w / 200)) + ' min read') + '</div>'); }
    return r;
  };
  ACTIONS['g13-snooze'] = async el => {
    const m = gmFind(el.dataset.id); if (!m) return;
    const t = { id: uid(), type: 'task', title: '✉ ' + (m.subject || tr('(konusuz)')), notes: (m.from.name ? m.from.name + ' <' + m.from.email + '>' : m.from.email) + '\n' + gmLink(m), due: addDays(today(), 1), time: '09:00', remind: [0], priority: 0, repeat: 'none', tags: [], done: false };
    await save(t, { silent: true }); if (typeof Cal !== 'undefined') Cal.upsertTask(t);
    let arch = false; try { await Mail.modify(m.id, [], ['INBOX']); arch = true; if (typeof gmDropLocal === 'function') gmDropLocal(m.id); } catch (e) { /* arşivlenemese de görev durur */ }
    closeSheet();
    toast(Lx('Yarın 09:00’da hatırlatırım' + (arch ? ', gelen kutundan kaldırdım' : ''), 'I’ll remind you tomorrow at 09:00'), { label: tr('Geri al'), fn: async () => { t.deleted = true; await save(t); if (typeof Cal !== 'undefined') Cal.upsertTask(t); if (arch) { try { await Mail.modify(m.id, ['INBOX'], []); Mail.fetchedAt = 0; render(); } catch (e) { /* yok */ } } } });
  };
  if (typeof viewInbox !== 'function') return;
  const vi = viewInbox;
  window.viewInbox = function () {
    const h = vi.apply(this, arguments), L = (Mail.msgs || []).filter(x => x && x.date && dsOf(x.date) === today());
    if (!L.length) return h;
    const by = {}; L.forEach(x => { const k = (x.from && (x.from.name || x.from.email)) || '?'; by[k] = (by[k] || 0) + 1; });
    const top = Object.entries(by).sort((a, b) => b[1] - a[1])[0], un = L.filter(x => (x.labels || []).includes('UNREAD')).length;
    const line = '<div class="g13-mailday">📬 ' + Lx('Bugün ' + L.length + ' mail', L.length + ' today') + (un ? Lx(' · ' + un + ' okunmamış', ' · ' + un + ' unread') : Lx(' · hepsi okundu ✓', ' · all read ✓')) + (top[1] > 1 ? ' · <span class="u">' + esc(top[0]) + '</span> ×' + top[1] : '') + '</div>';
    return line + h;
  };
})();

/* ===================== Araçlar: sık kullanılanlar önde, aramada hesap makinesi ===================== */
const toolUse = () => tdGet('toolUse', {}) || {};
(function () {
  const to = ACTIONS['tool-open'];
  ACTIONS['tool-open'] = el => { const u = Object.assign({}, toolUse()), k = el.dataset.k; u[k] = { n: ((u[k] || {}).n || 0) + 1, at: Date.now() }; tdSet('toolUse', u); return to(el); };
  const vt = viewTools;
  window.viewTools = function () {
    if (S.toolsSub === 'games') return vt.apply(this, arguments);
    const u = toolUse(), bak = TOOLS.slice(); TOOLS.sort((a, b) => ((u[b[0]] || {}).n || 0) - ((u[a[0]] || {}).n || 0));
    let h; try { h = vt.apply(this, arguments); } finally { TOOLS.splice(0, TOOLS.length, ...bak); }
    const ago = t => { const m = Math.round((Date.now() - t) / 60000); return m < 60 ? Lx(Math.max(1, m) + ' dk önce', Math.max(1, m) + ' min ago') : m < 1440 ? Lx(Math.round(m / 60) + ' sa önce', Math.round(m / 60) + ' h ago') : Lx(Math.round(m / 1440) + ' gün önce', Math.round(m / 1440) + ' d ago'); };
    Object.keys(u).forEach(k => { if (!u[k] || !u[k].at) return; const re = new RegExp('(data-act="tool-open" data-k="' + k + '">[\\s\\S]*?<span class="tt-desc">[\\s\\S]*?</span>)'); h = h.replace(re, '$1<span class="tt-last">' + Lx('son: ', 'last: ') + ago(u[k].at) + '</span>'); });
    const top = Object.keys(u).filter(k => (u[k].n || 0) >= 3).sort((a, b) => u[b].n - u[a].n)[0];
    if (top) h = h.replace('data-act="tool-open" data-k="' + top + '"', 'data-act="tool-open" data-k="' + top + '" data-fav="1"');
    return h;
  };
})();
function calcEvalQ(q) { // hızlı hesap (arama ve Araçlar): hesap makinesinin calcEval'ini ezmesin diye ayrı ad (5.11.1)
  let s = String(q).trim().replace(/−/g, '-').replace(/×/g, '*').replace(/÷/g, '/').replace(/\s+/g, '').replace(/(\d)\.(?=\d{3}(\D|$))/g, '$1').replace(/,/g, '.');
  if (/^\d{4}-\d{1,2}(-\d{1,2})?$/.test(s) || !/^[\d.+\-*/()%^]+$/.test(s) || !/\d[+\-*/%^]/.test(s) || s.length > 80) return null;
  s = s.replace(/(\d+(?:\.\d+)?)%/g, '($1/100)').replace(/\^/g, '**');
  try { const v = Function('"use strict";return (' + s + ')')(); return typeof v === 'number' && isFinite(v) ? v : null; } catch (e) { return null; }
}
(function () {
  const gs = gsearchResults;
  window.gsearchResults = function (q) {
    const v = calcEvalQ(q), base = String(q || '').trim().length >= 2 ? gs.apply(this, arguments) : '';
    if (v == null) return base || gs.apply(this, arguments);
    const out = v.toLocaleString(TR, { maximumFractionDigits: 8 });
    return '<div class="card g13-calc"><span class="muted sm">' + esc(String(q).trim()) + ' =</span><b>' + out + '</b><button class="btn" data-act="g13-copy" data-v="' + esc(out) + '">' + Lx('Kopyala', 'Copy') + '</button></div>' + (/class="section-title"/.test(base) ? base : '');
  };
})();
ACTIONS['g13-copy'] = async el => { try { await navigator.clipboard.writeText(el.dataset.v); toast(Lx('Kopyalandı', 'Copied')); } catch (e) { toast(el.dataset.v); } };

/* ===================== Oyunlar: günün görevi ve oyun serisi ===================== */
const CHAL = [
  ['mines', 'Mayın Tarlası’nda bir oyun kazan', 'Win a game of Minesweeper', r => r.won],
  ['sudoku', 'Bir Sudoku çöz', 'Solve a Sudoku', r => r.won],
  ['wordtr', 'Kelime’yi 4 tahminde ya da daha azında bil', 'Solve Kelime in 4 guesses or fewer', r => r.won && r.v != null && r.v <= 4],
  ['nono', 'Bir Nonogram’ı ipucusuz çöz', 'Solve a Nonogram without hints', r => r.won && !(NN && NN.hints)],
  ['hunt', 'Kelime Avı’nda tek turda 15 puan topla', 'Score 15 in one round of Word Hunt', r => r.v >= 15],
  ['code', 'Şifre’yi 6 denemede ya da daha azında kır', 'Crack the Code in 6 tries or fewer', r => r.won && r.v != null && r.v <= 6],
  ['bkbi', 'Bir Kelime Bir İşlem’de günün 4 turunu bitir', 'Finish all 4 BKBİ rounds today', r => r.won],
  ['worden', 'Wordle’ı çöz', 'Solve Wordle', r => r.won]
];
const chalToday = () => { const d = today(), p = parseYmd(d), n = Math.round((p - new Date(p.getFullYear(), 0, 0)) / 86400000); return CHAL[(n * 5 + p.getFullYear() + (typeof chalShift === 'function' ? chalShift() : 0)) % CHAL.length]; }; // 5.8: sıfırlama ve “Başka görev” günün görevini değiştirir
const gDays = () => tdGet(G_NS + 'days', {}) || {};
function gStreak() { const D = gDays(); let n = 0, d = today(); if (!D[d]) d = addDays(d, -1); while (D[d]) { n++; d = addDays(d, -1); } return n; }
(function () {
  const gr = gRec;
  window.gRec = function (g, lv, r) {
    const out = gr.apply(this, arguments);
    try {
      const t0 = today(), D = Object.assign({}, gDays()); D[t0] = (D[t0] || 0) + 1; Object.keys(D).sort().slice(0, -400).forEach(k => delete D[k]); tdSet(G_NS + 'days', D);
      const c = chalToday(), done = tdGet(G_NS + 'chal', {}) || {};
      if (!done[t0] && c[0] === g && c[3](r || {})) { const nd = Object.assign({}, done); nd[t0] = 1; Object.keys(nd).sort().slice(0, -400).forEach(k => delete nd[k]); tdSet(G_NS + 'chal', nd); setTimeout(() => { toast('🏅 ' + Lx('Günün görevi tamam!', 'Daily challenge done!')); if (typeof g8Confetti === 'function') g8Confetti(); }, 900); }
    } catch (e) { console.warn(e); }
    return out;
  };
  const vt = viewTools;
  window.viewTools = function () {
    const h = vt.apply(this, arguments); if (S.toolsSub !== 'games') return h;
    const c = chalToday(), done = !!(tdGet(G_NS + 'chal', {}) || {})[today()], st = gStreak(), chN = Object.keys(tdGet(G_NS + 'chal', {}) || {}).length;
    const card = '<div class="card g13-chal' + (done ? ' done' : '') + '"><div class="g13-ch-h"><b>🏅 ' + Lx('Günün görevi', 'Daily challenge') + '</b>' + (st ? '<span>🔥 ' + Lx(st + ' gündür oynuyorsun', st + '-day streak') + '</span>' : '') + '</div>' +
      '<p>' + (done ? '✓ ' : '') + esc(Lx(c[1], c[2])) + '</p>' + (done ? '<small class="muted">' + Lx('Tamamlandı · toplam ' + chN + ' görev', 'Done · ' + chN + ' total') + '</small>' : '<button class="btn sm-btn" data-act="game-open" data-k="' + c[0] + '">' + Lx('Oyna', 'Play') + '</button>') + '</div>';
    const i = h.indexOf('<button class="btn block g8-statbtn"'); return i < 0 ? card + h : h.slice(0, i) + card + h.slice(i);
  };
})();
/* BKBİ: işlem turunda en iyi sonuç arka planda hesaplansın, "Bitir"de beklenmesin */
(function () { const bs = bkStart; window.bkStart = function () { const r = bs.apply(this, arguments); if (BK && BK.part === 'i' && BK.R && !BK.R.i.best) setTimeout(() => { try { if (BK && BK.R && BK.part === 'i') bkSolved(); } catch (e) { /* sonra */ } }, 400); return r; }; })();

/* ===================== Ufuk: sonra oku, takvimler ===================== */
PEN_SEC.later = ['Sonra oku', 'Read later']; PEN_DEF.splice(PEN_DEF.indexOf('wiki') + 1, 0, 'later');
const laterList = () => (tdGet('pen.later', []) || []).filter(x => x && x.u);
function laterAdd(t, u, src) { const L = laterList(); if (L.some(x => x.u === u)) return toast(Lx('Zaten listede', 'Already saved')); L.unshift({ t, u, s: src || '', at: Date.now() }); tdSet('pen.later', L.slice(0, 60)); toast('🔖 ' + Lx('Sonra oku listesine eklendi', 'Saved for later')); bgRender(); }
PEN_VIEW.later = function () {
  const L = laterList(); if (!L.length) return '';
  return '<section class="card pen-c later">' + penHead('later', '<span class="muted sm">' + L.length + '</span>') + L.slice(0, 8).map((x, i) => '<div class="lt13"><a href="' + esc(x.u) + '" target="_blank" rel="noopener" class="u">' + esc(x.t) + '</a><small>' + esc(x.s) + '</small><button class="icon-btn" data-act="lt13-done" data-i="' + i + '" aria-label="' + esc(Lx('Okudum', 'Done')) + '">' + icon('check', 'sm') + '</button></div>').join('') + '</section>';
};
ACTIONS['lt13-done'] = el => { const L = laterList(), x = L.splice(+el.dataset.i, 1)[0]; tdSet('pen.later', L); render(); if (x) toast(Lx('Okundu', 'Read'), { label: tr('Geri al'), fn: () => { tdSet('pen.later', [x].concat(laterList())); render(); } }); };
ACTIONS['lt13-wiki'] = () => { const d = wikiData(); if (d && d.u) laterAdd(d.t, d.u, Lx('Vikipedi', 'Wikipedia')); };
ACTIONS['lt13-apo'] = el => { const c = APO.data(), x = c && c.items.find(i => i.id === el.dataset.id); if (x) laterAdd(x.subject || 'Aposto', 'https://mail.google.com/mail/u/0/#all/' + x.id, x.from); };
(function () {
  const wv = PEN_VIEW.wiki; PEN_VIEW.wiki = function () { const h = wv(); return wikiData() ? h.replace('<div class="pen-b">', '<div class="pen-b"><button class="btn" data-act="lt13-wiki" aria-label="' + esc(Lx('Sonra oku', 'Read later')) + '">🔖</button>') : h; };
  const av = PEN_VIEW.apo; PEN_VIEW.apo = function () { const h = av(), c = APO.data(); if (!c || !c.items.length) return h; return h.replace(/(<button class="apo-top[^>]*data-id="([^"]+)">[\s\S]*?<\/button>)/, '$1<button class="link sm lt13-apo" data-act="lt13-apo" data-id="$2">🔖 ' + Lx('Sonra oku', 'Read later') + '</button>'); };
  const tv = PEN_VIEW.time; PEN_VIEW.time = function () { const h = tv(), c = calLine(); return c ? h.replace(/<\/section>$/, '<p class="muted sm tl-cal">' + c + '</p></section>') : h; };
})();
/* Hicri (Ümmülkurâ, Diyanet takviminden 1 gün sapabilir) ve Rumi (Jülyen ay-günü, yıl Mart'ta başlar, fark 584) */
const RUMI_AY = ['Kânunusani', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran', 'Temmuz', 'Ağustos', 'Eylül', 'Teşrinievvel', 'Teşrinisani', 'Kânunuevvel'];
function rumiOf(ds) {
  const p = parseYmd(ds), a = Math.floor((14 - (p.getMonth() + 1)) / 12), y = p.getFullYear() + 4800 - a, m = p.getMonth() + 1 + 12 * a - 3;
  const jdn = p.getDate() + Math.floor((153 * m + 2) / 5) + 365 * y + Math.floor(y / 4) - Math.floor(y / 100) + Math.floor(y / 400) - 32045;
  const c = jdn + 32082, d = Math.floor((4 * c + 3) / 1461), e = c - Math.floor(1461 * d / 4), mm = Math.floor((5 * e + 2) / 153);
  const day = e - Math.floor((153 * mm + 2) / 5) + 1, mon = mm + 3 - 12 * Math.floor(mm / 10), yr = d - 4800 + Math.floor(mm / 10);
  return day + ' ' + RUMI_AY[mon - 1] + ' ' + (yr - (mon >= 3 ? 584 : 585));
}
function calLine() {
  if (isEn()) return '';
  let hc = ''; try { hc = new Intl.DateTimeFormat('tr-TR-u-ca-islamic-umalqura', { day: 'numeric', month: 'long', year: 'numeric' }).format(parseYmd(today())).replace(/^\s*(AH|Hicri)\.?\s*|\s*(AH|Hicri)\.?\s*$/gi, ''); } catch (e) { hc = ''; }
  return (hc ? 'Hicri ≈ ' + esc(hc) + ' · ' : '') + 'Rumi ' + esc(rumiOf(today()));
}

/* ===================== Menü: yıl özeti, bu sürümde yeni ===================== */
function yearData(Y) {
  const yy = String(Y), inY = t => t && dsOf(t).startsWith(yy), mon = {};
  const tasks = list('task').filter(t => t.done && inY(t.doneAt)); tasks.forEach(t => { const m = dsOf(t.doneAt).slice(5, 7); mon[m] = (mon[m] || 0) + 1; });
  const hab = list('habit').reduce((a, h) => a + Object.keys(h.log || {}).filter(d => d.startsWith(yy)).length, 0);
  const rt = list('routine').reduce((a, r) => a + (r.hist || []).filter(x => String(x.d).startsWith(yy)).length, 0);
  const notes = list('note').filter(n => inY(n.created)).length, events = list('event').filter(e => String(e.date).startsWith(yy)).length;
  const fl = tdGet('focusLog', {}) || {}, focus = Object.keys(fl).filter(d => d.startsWith(yy)).reduce((a, d) => a + ((fl[d] || {}).m || 0), 0);
  let games = 0; S.items.forEach(it => { if (it.type === 'tooldata' && !it.deleted && String(it.key).startsWith(G_NS + 'mo.') && it.v) Object.keys(it.v).forEach(m => { if (m.startsWith(yy)) games += (it.v[m] || {}).p || 0; }); });
  const lines = [...S.items.values()].filter(it => it.type === 'tooldata' && !it.deleted && String(it.key).startsWith('pen.line.' + yy) && it.v).length;
  const acts = Object.keys((tdGet('pen.act', null) || { d: {} }).d || {}).filter(d => d.startsWith(yy)).length;
  const bm = Object.entries(mon).sort((a, b) => b[1] - a[1])[0];
  return { tasks: tasks.length, hab, rt, notes, events, focus, games, lines, acts, bm };
}
function openYear() {
  const Y = new Date().getFullYear(), d = yearData(Y), MN = i => new Date(Y, +i - 1, 1).toLocaleDateString(TR, { month: 'long' });
  const tiles = [[d.tasks, Lx('görev bitti', 'tasks done'), '✅'], [d.hab, Lx('alışkanlık işareti', 'habit check-ins'), '🔥'], [d.rt, Lx('tekrarlı iş yapıldı', 'chores done'), '🔁'], [d.events, Lx('etkinlik', 'events'), '📅'],
    [d.notes, Lx('yeni not', 'new notes'), '📝'], [Math.round(d.focus / 60), Lx('saat odak', 'focus hours'), '⏱️'], [d.games, Lx('oyun oynandı', 'games played'), '🎲'], [d.acts, Lx('günün aksiyonu', 'daily actions'), '⚡'], [d.lines, Lx('günlük satırı', 'journal lines'), '✍️']].filter(x => x[0] > 0);
  openSheet(sheetHead(Y + Lx(' özeti', ' in review')) + '<div class="sheet-body yr13"><p class="muted">' + Lx('PUSULA’da bu yıl neler yaptın:', 'Your year in PUSULA:') + '</p>' +
    (tiles.length ? '<div class="yr13-g">' + tiles.map(x => '<div class="yr13-t"><span>' + x[2] + '</span><b>' + fmtNum(x[0]) + '</b><small>' + x[1] + '</small></div>').join('') + '</div>' : '<div class="empty">' + Lx('Henüz yeterli kayıt yok.', 'Not enough data yet.') + '</div>') +
    (d.bm ? '<p class="yr13-l">' + Lx('En verimli ayın <b>' + MN(d.bm[0]) + '</b> (' + d.bm[1] + ' görev).', 'Your most productive month was <b>' + MN(d.bm[0]) + '</b> (' + d.bm[1] + ' tasks).') + '</p>' : '') +
    (tiles.length ? '<button class="btn block" data-act="yr13-share">' + icon('share', 'sm') + ' <span>' + Lx('Paylaş', 'Share') + '</span></button>' : '') + '</div>');
}
ACTIONS['yr13-open'] = () => openYear();
ACTIONS['yr13-share'] = () => { const Y = new Date().getFullYear(), d = yearData(Y); g13Share('PUSULA ' + Y, 'PUSULA ' + Y + Lx(' özetim', ' in review') + '\n✅ ' + d.tasks + Lx(' görev', ' tasks') + ' · 🔥 ' + d.hab + Lx(' alışkanlık', ' habits') + ' · 🔁 ' + d.rt + ' · 📝 ' + d.notes + (d.games ? ' · 🎲 ' + d.games : '')); };
const NEW54 = [
  ['🎲', 'Oyunlar gerçekçi', 'BKBİ’de harfler ve hedef sayı yarışmadaki gibi rastgele; tam sonuç her zaman yok, sonda ulaşılabilecek en iyi sonuç gösteriliyor. Kelime Avı tahtası tek atış, Nonogram’lar resme benziyor.'],
  ['🏅', 'Oyunlar', 'Her gün bir “Günün görevi” ve oyun serisi.'],
  ['🌅', 'Bugün', 'Boş zaman aralığın, son 7 günün grafiği ve geri sayımlar.'],
  ['📅', 'Ajanda', 'Geri sayım ekle, önümüzdeki 7 günün yükü, günü paylaş.'],
  ['🔭', 'Ufuk', 'Yeni adı Ufuk. Sonra oku listesi; Zaman çizgisinde Hicri ve Rumi tarih.'],
  ['📝', 'Bilgi', 'Liste notlarında ilerleme çubuğu, “Kaldığın yer”.'],
  ['✉️', 'Posta', '“Yarın hatırlat”, okuma süresi, günün posta özeti.'],
  ['🧰', 'Araçlar', 'Sık kullandığın araç önde, son kullanım; aramaya işlem yazınca sonucu verir (ör. 1250*12).'],
  ['☰', 'Menü', 'Yıl özeti ve bu liste.'],
  ['⚙️', 'Ayarlar', 'Ayarlarda arama, Veri sağlığı sayfası.']
];
function openNew() { openSheet(sheetHead(Lx('Bu sürümde yeni', 'What’s new') + ' · ' + VERSION) + '<div class="sheet-body">' + NEW54.map(x => '<div class="nw13"><span>' + x[0] + '</span><div><b>' + esc(tr(x[1])) + '</b><p class="muted sm">' + esc(x[2]) + '</p></div></div>').join('') + '</div>'); lsSet('pusula.new54', '1'); }
ACTIONS['nw13-open'] = () => openNew();
(function () {
  const vm = viewMenu;
  window.viewMenu = function () {
    const h = vm.apply(this, arguments), Y = new Date().getFullYear(), seen = lsGet('pusula.new54', '') === '1';
    const row = (act, ic, t, m) => '<button class="m5-row" data-act="' + act + '">' + '<span class="i sm m13-e">' + ic + '</span><span class="m5-t">' + t + '</span>' + (m ? '<span class="m5-m">' + m + '</span>' : '') + icon('right', 'sm') + '</button>';
    const g = '<div class="m5-g">' + row('nw13-open', '✨', Lx('Bu sürümde yeni', 'What’s new'), seen ? '' : '<b class="m13-dot">' + Lx('yeni', 'new') + '</b>') + row('yr13-open', '🗓️', Y + Lx(' özeti', ' in review'), '') + '</div>';
    return h.replace('<div class="m6">', '<div class="m6">' + g);
  };
})();

/* ===================== Ayarlar: arama, veri sağlığı ===================== */
(function () {
  const vs = viewSettings;
  window.viewSettings = function () {
    if (S.tab !== 'settings') return vs.apply(this, arguments);
    const box = '<div class="search set13-q">' + icon('search') + '<input id="set13Q" placeholder="' + esc(Lx('Ayarlarda ara', 'Search settings')) + '" value="' + esc(S.setQ || '') + '" autocomplete="off" enterkeyhint="search"></div>';
    const q = lower((S.setQ || '').trim());
    if (q.length < 2) { const h = vs.apply(this, arguments), k = h.indexOf('<div class="seg plan-seg">'); return k < 0 ? box + h : h.slice(0, k) + box + h.slice(k); }
    const keep = lsGet('pusula.setSub', 'look'), keepS = S.setSub, rows = [], seen = new Set();
    for (const k of ['look', 'use', 'data', 'adv']) {
      lsSet('pusula.setSub', k); S.setSub = k; let h = '';
      try { h = vs.apply(this, arguments); } catch (e) { h = ''; }
      const t = document.createElement('div'); t.innerHTML = h;
      t.querySelectorAll('.set-row').forEach(r => { const txt = lower(r.textContent.replace(/\s+/g, ' ')); if (txt.includes(q) && !seen.has(txt)) { seen.add(txt); rows.push(r.outerHTML); } });
      t.querySelectorAll('.set-sub').forEach(r => { const nx = r.nextElementSibling, txt = lower(r.textContent); if (txt.includes(q) && nx && !nx.classList.contains('set-row') && !nx.classList.contains('set-sub') && !seen.has(txt)) { seen.add(txt); rows.push(r.outerHTML + nx.outerHTML); } });
    }
    lsSet('pusula.setSub', keep); S.setSub = keepS;
    return box + (rows.length ? '<div class="s4">' + rows.join('') + '</div>' : '<div class="empty">' + Lx('Eşleşen ayar yok', 'No matching setting') + '</div>');
  };
})();
document.addEventListener('input', e => { if (e.target.id !== 'set13Q') return; S.setQ = e.target.value; clearTimeout(S.setQT); S.setQT = setTimeout(() => { const a = document.activeElement; render(); const i = $('#set13Q'); if (i && a && a.id === 'set13Q') { i.focus(); i.setSelectionRange(i.value.length, i.value.length); } }, 250); });
(function () { const cs = ACTIONS['close-settings']; ACTIONS['close-settings'] = el => { S.setQ = ''; return cs(el); }; })();
(function () {
  const vs = viewSettings;
  window.viewSettings = function () {
    const h = vs.apply(this, arguments); if (S.tab !== 'settings' || (S.setQ || '').trim().length >= 2 || lsGet('pusula.setSub', 'look') !== 'data') return h;
    const row = '<div class="set-row click" data-act="dh13-open">' + icon('goal') + '<div class="grow"><div>' + Lx('Veri sağlığı', 'Data health') + '</div><div class="sub">' + Lx('Kayıt sayıları, eşitleme, depolama ve olası sorunlar', 'Counts, sync, storage and possible issues') + '</div></div>' + icon('right') + '</div>';
    const k = h.lastIndexOf('</div>'); return h.slice(0, k) + row + h.slice(k);
  };
})();
async function openHealth() {
  const by = {}, del = {}; let dirty = 0;
  S.items.forEach(it => { const t = it.type || '?'; if (it.deleted) del[t] = (del[t] || 0) + 1; else by[t] = (by[t] || 0) + 1; if (it._dd) dirty++; });
  const NM = { task: 'Görev', event: 'Etkinlik', routine: 'Tekrarlı iş', habit: 'Alışkanlık', goal: 'Hedef', note: 'Not', tag: 'Etiket', citem: 'Kendi bölüm kaydı', tooldata: 'Araç ve oyun verisi', devnote: 'Güncelleme notu', settings: 'Ayarlar', tx: 'Cüzdan hareketi', regpay: 'Ödeme', acct: 'Hesap', counter: 'Sayaç', inkbg: 'Kalem notu arka planı' };
  const issues = [];
  const bad = list('task').filter(t => t.due && !/^\d{4}-\d\d-\d\d$/.test(t.due)).length; if (bad) issues.push(Lx(bad + ' görevin tarihi bozuk', bad + ' tasks with a broken date'));
  const noTitle = list('task').filter(t => !String(t.title || '').trim()).length; if (noTitle) issues.push(Lx(noTitle + ' başlıksız görev', noTitle + ' untitled tasks'));
  const orphan = list('citem').filter(i => !cmod(i.mod)).length; if (orphan) issues.push(Lx(orphan + ' kayıt silinmiş bir bölüme ait (görünmüyor)', orphan + ' items belong to a deleted section'));
  if (Drive.on() && Drive.cfg && Drive.cfg.lastOk && Date.now() - Drive.cfg.lastOk > 3 * 86400000) issues.push(Lx('Drive ile 3 günden uzun süredir eşitlenmedi', 'Not synced with Drive for over 3 days'));
  if (dirty > 50) issues.push(Lx(dirty + ' değişiklik Drive’a gönderilmeyi bekliyor', dirty + ' changes waiting to sync'));
  let est = ''; try { if (navigator.storage && navigator.storage.estimate) { const e = await navigator.storage.estimate(); est = (e.usage / 1048576).toFixed(1) + ' MB' + (e.quota ? ' / ' + Math.round(e.quota / 1048576) + ' MB' : ''); } } catch (e) { /* yok */ }
  let snaps = 0; try { snaps = ((await DB.getMeta('snaps')) || []).length; } catch (e) { /* yok */ }
  const size = (new Blob([Drive.payload()]).size / 1024).toFixed(0);
  const r = (a, b) => '<div class="set-row"><div class="grow">' + a + '</div><b>' + b + '</b></div>';
  openSheet(sheetHead(Lx('Veri sağlığı', 'Data health')) + '<div class="sheet-body">' +
    '<div class="dh13-ok ' + (issues.length ? 'warn' : '') + '">' + (issues.length ? '⚠️ ' + issues.map(esc).join('<br>⚠️ ') : '✓ ' + Lx('Sorun bulunmadı', 'No problems found')) + '</div>' +
    '<div class="set-sub">' + Lx('Kayıtlar', 'Records') + '</div>' + Object.keys(by).sort((a, b) => by[b] - by[a]).map(t => r(esc(tr(NM[t] || t)), by[t] + (del[t] ? ' <small class="muted">+' + del[t] + Lx(' silindi', ' deleted') + '</small>' : ''))).join('') +
    '<div class="set-sub">' + Lx('Eşitleme ve depolama', 'Sync & storage') + '</div>' + r('Google Drive', Drive.on() ? (Drive.cfg && Drive.cfg.lastOk ? new Date(Drive.cfg.lastOk).toLocaleString(TR, { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }) : '—') : Lx('Kapalı', 'Off')) +
    r(Lx('Gönderilmeyi bekleyen', 'Waiting to sync'), dirty) + r(Lx('Yedek dosyası boyutu', 'Backup size'), size + ' KB') + (est ? r(Lx('Cihazda kullanılan', 'Used on device'), est) : '') + r(Lx('Otomatik yedek', 'Auto backups'), snaps) +
    '<p class="muted sm">' + Lx('Silinen kayıtlar, öteki cihazların da silindiğini öğrenmesi için iz olarak tutulur; içerikleri yoktur.', 'Deleted records are kept as markers so other devices learn about deletions.') + '</p>' +
    (Drive.on() ? '<button class="btn block" data-act="sync-now">' + icon('sync') + ' <span>' + tr('Şimdi eşitle') + '</span></button>' : '') + '</div>');
}
ACTIONS['dh13-open'] = () => openHealth();
