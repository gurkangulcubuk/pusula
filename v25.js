/* PUSULA 7.1 — tek tek hallet kartları, oyun istatistikleri geri, tahmini süreler, bütün sayfalar altta (arayüzler v26.js'te) */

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
  const t0 = today(), cfg = Object.assign(agCfg(), { done: true }), hb = planOn('habits') ? list('habit').filter(h => habitScheduled(h, t0)) : [], hd = hb.filter(h => (h.log || {})[t0]).length, late = agOverdue(cfg).filter(x => !x.done), all = agDay(t0, cfg), open = all.filter(x => !x.done && !x.soft), work = late.concat(open).filter(x => x.t === 'task' || x.t === 'routine' || (x.t === 'life' && !x.soft));
  const min = work.reduce((a, x) => a + (x.t === 'life' ? x.min || 3 : est25(S.items.get(x.id))), 0), n = hNow25(), ev = open.filter(x => x.t === 'event' && x.time && hOf25(x.time) >= n).reduce((a, x) => a + (x.end ? Math.max(0, hOf25(x.end) - hOf25(x.time)) * 60 : 60), 0);
  const end = n * 60 + min + ev; return { late, all, open, work, min, left: work.length + hb.length - hd, done: all.filter(x => x.done).length + hd, tot: all.filter(x => !x.soft).length + late.length + hb.length, end: end < 1440 ? m2hm(Math.round(end / 5) * 5) : '' };
}
/* oyunlar: üç kez bitirdiğin seviyede kendi ortalaman, yoksa makul süre */
const PAR25 = { mines: { 8: 90, 10: 150, 12: 240, 16: 420 }, sudoku: { 6: 240, 9: 660 }, wordtr: { 4: 120, 5: 180, 6: 240 }, nono: { 5: 60, 10: 300, 15: 900, 20: 1920 }, code: { 4: 150, 5: 240, 6: 330 }, takuzu: { 6: 90, 8: 210, 10: 420, 12: 720 }, memory: { 16: 60, 20: 90, 24: 120, 30: 180 } };
PAR25.worden = PAR25.wordtr; const ZK25 = { easy: 0.75, mid: 1, normal: 1, hard: 1.45, expert: 2.1 };
function gt25(g, lv) { const s = gS(g, lv); if (GDEF[g].unit === 'time' && s.n >= 3) return Math.max(1, Math.round(s.sum / s.n / 60)); const [t, z] = g8Split(g, lv); if (g === 'hunt') return Math.max(1, Math.round(({ easy: 180, normal: 120, hard: 90 })[z] / 60)); if (g === 'bkbi') return 2; return Math.max(1, Math.round(((PAR25[g] || {})[t] || 180) * (ZK25[z] || 1) / 60)); }

/* ===================== 3) Hızlı yönetim: her sayfada aynı yerde, bekleyenleri tek tek ===================== */
const svT25 = async t => { await save(t, { silent: true }); if (t.type === 'task') Cal.upsertTask(t); };
const back25 = (t, o) => async () => { Object.assign(t, o); Object.keys(o).forEach(k => { if (o[k] === undefined) delete t[k]; }); await svT25(t); };
const mv25 = (t, d) => async () => { const o = { due: t.due, post: t.post }; if (t.due && d > t.due && t.due >= today()) t.post = (t.post || 0) + 1; t.due = d; await svT25(t); return back25(t, o); };
const rm25 = t => async () => { t.deleted = true; await svT25(t); return back25(t, { deleted: false }); };
const sat25 = () => { const t0 = today(), n = (5 - dow(t0) + 7) % 7; return addDays(t0, n || 7); };
function task25(id, un) {
  const t = S.items.get(id), t0 = today(), late = t.due && t.due < t0;
  return { id: 't' + id, k: un ? Lx('Günü yok', 'No date') : late ? Lx('Gecikmiş, ', 'Late, ') + (d => /\d/.test(d) ? d : d.toLocaleLowerCase(TR))(relDay(t.due)) : relDay(t.due) + (t.time ? ' ' + t.time : ''), late, t: t.title, s: (t.notes || '').slice(0, 140), dur: t,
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
  today: () => { const t0 = today(), D = agDay(t0, agCfg()).filter(x => !x.done); return late25().concat(D.filter(x => x.t === 'task').map(x => task25(x.id)), D.filter(x => x.t === 'routine').map(x => rout25(x.id)), agOverdue(agCfg()).concat(D).filter(x => x.t === 'life' && !x.done && !x.soft).map(card30), planOn('habits') ? list('habit').filter(h => habitScheduled(h, t0) && !(h.log || {})[t0]).map(habit25) : []); },
  agenda: () => { const t0 = today(), t7 = addDays(t0, 7); return late25().concat(free25(), list('task').filter(t => !t.done && t.due > t0 && t.due <= t7).sort(taskSort).map(t => task25(t.id))); },
  info: () => list('note').filter(n => !n.archived && !n.pinned && n.kind !== 'ink').sort((a, b) => (a.updated || 0) - (b.updated || 0)).slice(0, 20).map(note25),
  pencere: () => laterList().map(later25),
  mail: () => Mail.on() ? Mail.msgs.filter(m => (m.labels || []).includes('UNREAD')).slice(0, 30).map(mail25) : [],
  tools: () => TOOLS.map(tool25),
  games: () => { const un = GAMES.filter(g => GDEF[g[0]] && g7Unfinished(g[0])), P = g22Plan(), rest = P.L.filter((k, i) => !P.done[i] && !un.some(g => g[0] === k)).map(k => GAMES.find(g => g[0] === k)); return un.map(g => game25(g, true)).concat(rest.map(g => game25(g, false))); },
  menu: () => Q25.today().concat(free25(), Q25.mail(), Q25.pencere()),
  settings: () => { const st = settings(); return [set25('ui21', Lx('Arayüz', 'Look'), UI21_K.map(k => [k, ui21Name(k)]), ui21Cur()), set25('theme', Lx('Açık mı, koyu mu?', 'Light or dark?'), [['light', Lx('Açık', 'Light')], ['dark', Lx('Koyu', 'Dark')], ['auto', Lx('Telefona uy', 'Auto')]], st.theme), set25('font', Lx('Yazı tipi', 'Font'), FONT24.map(f => [f[0], f[1]]), st.font), set25('fs', Lx('Yazı boyu', 'Text size'), [['0.8', '%80'], ['0.9', '%90'], ['1.0', '%100']], (Number(st.fs) || 1).toFixed(1))]; }
};
const QT25 = { info: ['Notları tek tek gez', 'Go through notes'], tools: ['Araçları tek tek düzenle', 'Edit tools'], games: ['Sıradaki oyunlar', 'Next games'], settings: ['Sırayla ayarla', 'Set up'], menu: ['Hepsini tek tek hallet', 'Clear everything'], pencere: ['Okunacakları bitir', 'Clear reading'], mail: ['Okunmamışları bitir', 'Clear unread'] };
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
  return '<button class="rk24 hs25" data-act="g8-stats"><span class="hs-t"><span class="rk24-e">' + R.e + '</span><span class="grow"><b>' + esc(R.name) + '</b><small>' + (R.next ? Lx(esc(R.next[1]) + ' olmana ' + fmtNum(R.next[0] - tot) + ' puan', fmtNum(R.next[0] - tot) + ' to ' + esc(R.next[2])) : '') + (pDay22(today()) ? Lx((R.next ? ', b' : 'B') + 'ugün +' + fmtNum(pDay22(today())), ', +' + fmtNum(pDay22(today())) + ' today') : '') + '</small></span><span class="rk24-p"><b>' + fmtNum(tot) + '</b><small>' + Lx('puan', 'pts') + '</small></span></span><i class="hs-b"><u style="width:' + R.pct + '%"></u></i>' +
    '<span class="hs-g">' + [[n, Lx('oyun', 'games')], ['%' + (n ? Math.round(w / n * 100) : 0), Lx('kazanma', 'won')], [gStreak(), Lx('gün üst üste', 'day streak')], [wm + Lx(' dk', 'm'), Lx('son 7 gün', '7 days')]].map(x => '<span><b>' + x[0] + '</b><small>' + x[1] + '</small></span>').join('') + '</span>' +
    '<span class="hs-c">' + days.map(d => '<span class="' + (d === today() ? 'on' : '') + '"><i style="height:' + Math.round((D[d] || 0) / mx * 34) + 'px"></i><small>' + DAYS[dow(d)].slice(0, 2) + '</small></span>').join('') + '</span></button>' +
    '<div class="h3-24"><b>' + Lx('Bugün', 'Today') + '</b><small>' + (P.all ? Lx('Üçü de tamam, +150 puan', 'All three done, +150') : Lx(nd + '/3, ' + ab25(tm3) + ', üçünü kazanınca +150 puan', nd + '/3, ' + ab25(tm3) + ', win all for +150')) + '</small></div><div class="tr24">' + P.L.map((k, i) => { const g = GAMES.find(x => x[0] === k); return '<button data-act="game-open" data-k="' + k + '" class="' + (P.done[i] ? 'ok' : '') + '" style="--tc:' + (G14_COL[k] || 'var(--accent)') + '">' + icon(P.done[i] ? 'check' : g[3]) + '<span>' + esc(tr(g[1])) + '</span></button>'; }).join('') + '</div>' +
    '<div class="h3-24"><b>' + Lx('Bütün oyunlar', 'All games') + '</b></div><div class="gg24 gg25">' + L.map(g => { const k = g[0], lv = gLv(k), q = lvNm24(k, lv), un = g7Unfinished(k), s = gAg25(k); return '<button data-act="game-open" data-k="' + k + '" style="--tc:' + (G14_COL[k] || 'var(--accent)') + '">' + icon(g[3]) + '<span><b>' + esc(tr(g[1])) + '</b><small>' + (un ? '<em>' + Lx('Yarım kaldı, devam et', 'Unfinished, continue') + '</em>' : esc(q[0] + ', ' + q[1].toLocaleLowerCase(TR))) + '</small></span><span class="gg25-s"><span>' + (s.n ? Lx(s.n + ' oyun', s.n + ' games') + ', %' + Math.round(s.w / s.n * 100) : Lx('Daha oynamadın', 'Not played yet')) + '</span><span>' + (pg22(k).tot ? '<b>' + fmtNum(pg22(k).tot) + '</b> ' + Lx('puan', 'pts') : s.best ? '🏆 ' + esc(s.best) : '~' + gt25(k, lv) + Lx(' dk', ' min')) + '</span></span></button>'; }).join('') + '</div>';
};
/* oyun ekranında başlığın altında tek satır istatistik; dokununca hepsi */
function strip25(g, lv) {
  const top = $('#sheetRoot .ed-top'); if (!top || !GDEF[g]) return; const s = gS(g, lv), u = GDEF[g].unit, sc = u === 'score';
  const h = (s.played ? [[s.played, Lx('oyun', 'games')], sc ? [s.n ? Math.round(s.sum / s.n) : '-', Lx('ortalama', 'average')] : ['%' + Math.round(s.won / s.played * 100), Lx('kazanma', 'won')], [s.best == null ? '-' : u === 'time' ? fmtClock(s.best * 1000) : s.best + (sc ? '' : Lx('. deneme', '')), Lx('rekor', 'best')], sc ? [s.streak, Lx('seri', 'streak')] : [pg22(g).best[lv] == null ? '-' : fmtNum(pg22(g).best[lv]), Lx('en iyi puan', 'best pts')]] : [[Lx('İlk oyun', 'First game'), Lx('bu seviyede', 'at this level')]]).concat([['~' + gt25(g, lv) + Lx(' dk', 'm'), Lx('sürer', 'takes')]]).map(x => '<span><b>' + x[0] + '</b><small>' + x[1] + '</small></span>').join('');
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
