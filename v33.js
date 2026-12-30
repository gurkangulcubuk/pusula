/* PUSULA 8.1 — sade kullanım: tek sıra hızlı düğme, her sayfada tek artı, değişmeyen yapı */

/* ===================== 1) Sade arayüz: varsayılan ve sabit ===================== */
(function () {
  const L0 = ['#F3F5F7', '#FFFFFF', '#E8ECF0', '#151A21', '#555F6C', '#606B79', '#DCE1E7'], D0 = ['#0C0F13', '#181D23', '#242B33', '#EEF1F5', '#A5AEBA', '#8E99A6', '#2B323B'], u = { n: ['Sade', 'Simple'], d: ['Üstte tek sıra düğme, altında düz bölümler, gerisi içerik', 'One row of buttons, plain sections, the rest is content'], r: [12, 16] };
  [['L', L0, 0], ['D', D0, 1]].forEach(x => Object.defineProperty(u, x[0], { configurable: true, enumerable: true, get: () => { const a = AC28[acOf28('sade')]; return x[1].concat(x[2] ? [a[2], a[3]] : [a[1], '#FFFFFF']); } }));
  const old = Object.assign({}, Object.getOwnPropertyDescriptors(UI21)); Object.keys(UI21).forEach(k => delete UI21[k]); UI21.sade = u; Object.keys(old).forEach(k => Object.defineProperty(UI21, k, old[k])); UI21_K.splice(0, UI21_K.length, ...Object.keys(UI21));
  AD28.sade = 'mavi'; window.ui21Auto = () => 'sade'; // arayüz artık günden güne değişmez
  const mi = ui21Mini; window.ui21Mini = function (k) {
    if (k !== 'sade') return mi.apply(this, arguments); const dk = currentTheme() === 'dark', p = dk ? u.D : u.L, a = p[7], q = dk ? '#3A434E' : '#C9D0D8', r = (x, y, w, h, f, z) => '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (z == null ? 1.5 : z) + '" fill="' + f + '"/>';
    return '<svg class="mini24" viewBox="0 0 90 110" aria-hidden="true"><clipPath id="m33s"><rect width="90" height="110" rx="9"/></clipPath><g clip-path="url(#m33s)"><rect width="90" height="110" fill="' + p[0] + '"/>' + r(8, 8, 32, 5, p[3]) + r(7, 19, 76, 14, p[1], 4) + [12, 27, 42, 57, 72].map((x, i) => r(x, 23, 6, 6, i ? q : a, 2)).join('') + r(8, 40, 14, 3, p[3]) + r(28, 40, 14, 3, q) + r(48, 40, 14, 3, q) + r(8, 45, 14, 1.6, a) + r(0, 46.6, 90, .8, p[6], 0) + [55, 66, 77, 88].map((y, i) => r(8, y, 5, 5, q, 2.5) + r(18, y + 1.2, [44, 32, 50, 26][i], 2.6, p[4])).join('') + r(70, 80, 13, 13, a, 4) + r(0, 97, 90, 13, p[1], 0) + [13, 29, 45, 61, 77].map((x, i) => r(x - 2.5, 101, 5, 5, i ? q : a)).join('') + '</g><rect x=".5" y=".5" width="89" height="109" rx="8.500" fill="none" stroke="' + p[6] + '"/></svg>';
  };
})();
const sd33 = () => ui21Cur() === 'sade';
const in33 = id => sd33() && ['alis', 'spor', 'cuzdan', 'tarih', 'ufuk'].includes(id); // Hayatım'ın içine girilen bölümleri

/* ===================== 2) Hızlı sıra: beş düğme, kaymaz, her sayfada aynı yerde ===================== */
const HZ33 = { // sayfanın düğmeleri; Sırayla başta, Tümü sonda
  today: () => [new Date().getHours() >= 15 || new Date().getHours() < 4 ? 'close' : 'am', 'focus', 'late'], agenda: () => ['fill', 'free', 'wtpl'], pencere: () => ['sp', 'slp', 'mood'], info: () => ['sort', 'view', 'tags', 'bulk'],
  mail: () => ['refresh', 'unread', 'search'], tools: () => ['t5', 't25', 'units', 'calc'], games: () => ['last', 'rand', 'stats', 'pts']
};
const SQ33 = ['today', 'agenda', 'pencere', 'mail']; // sırayla bitirilecek işi olan sayfalar
const nx33 = k => SQ33.includes(k) ? 3 : 4;
const ks33 = (k, id) => (KS26[k] || []).find(x => x[0] === id && q16All(k).some(q => q[0] === id));
function ids33(k) { const c = (settings().qs33 || {})[k], ok = L => L.filter(i => ks33(k, i)).slice(0, nx33(k)); const L = Array.isArray(c) ? ok(c) : []; return L.length ? L : ok(HZ33[k] ? HZ33[k]() : []); }
const wk33 = k => { try { return k === 'pencere' ? IS26.pencere() : Q25[k](); } catch (e) { console.warn('wk33', e); return []; } };
function hz33(k) {
  if (!HZ33[k] || (k === 'mail' && !Mail.on())) return ''; const n = SQ33.includes(k) ? wk33(k).length : 0;
  const b = (act, ic, t, o, c, m) => '<button class="hz-b' + (c || '') + '" data-act="' + act + '" data-k="' + k + '"' + (o || '') + '><i>' + icon(ic) + (m ? '<em>' + (m > 99 ? '99' : m) + '</em>' : '') + '</i><span>' + t + '</span></button>';
  return '<div class="hz33" role="group" aria-label="' + Lx('Hızlı düğmeler', 'Quick buttons') + '">' + (SQ33.includes(k) ? b('seq33', 'p_play', Lx('Sırayla', 'One by one'), '', n ? ' p' : '', n) : '') + ids33(k).map(i => { const x = ks33(k, i); return b('q16-run', x[1], Lx(x[2], x[3]), ' data-id="' + i + '"'); }).join('') + b('all33', 'grid', Lx('Tümü', 'All')) + '</div>';
}
const nm33 = k => k === 'games' ? tr('Oyunlar') : TL(k);
function all33(k) { // bu sayfada yapılabilen her şey, simge ve adıyla
  k = k || q16Key(); const L = (KS26[k] || []).filter(x => ks33(k, x[0]) && !(k === 'menu' && ['gm', 'tl', 'ml', 'find', 'settings', 'look', 'weekly', 'badges', 'undo', 'nav'].includes(x[0]))), al = k === 'today' ? computeAlerts().length : 0;
  sheet27(nm33(k), '<div class="al33">' + L.map(x => '<button data-act="q16-run" data-k="' + k + '" data-id="' + x[0] + '"><i>' + icon(x[1]) + '</i><span>' + Lx(x[2], x[3]) + '</span></button>').join('') + '</div><div class="al33-f">' + (HZ33[k] ? '<button class="btn" data-act="ed33" data-k="' + k + '">' + Lx('Üstteki düğmeleri seç', 'Choose the top buttons') + '</button>' : '') + (TOURS28[k] ? '<button class="btn" data-act="tour28">' + Lx('Bu sayfa nasıl kullanılır?', 'How to use this page') + '</button>' : '') + (al ? '<button class="btn" data-act="alerts">' + Lx('Uyarılar', 'Alerts') + ' (' + al + ')</button>' : '') + '</div>');
}
function ed33(k) {
  const on = ids33(k), n = nx33(k); sheet27(Lx('Üstteki düğmeler', 'Top buttons'), '<p class="muted sm" style="margin-top:0">' + Lx(n + ' tane seç. Yenisini seçince en eskisi çıkar.', 'Pick ' + n + '. A new pick replaces the oldest.') + '</p><div class="al33 pk">' + KS26[k].filter(x => ks33(k, x[0])).map(x => '<button class="' + (on.includes(x[0]) ? 'on' : '') + '" data-act="ed33-t" data-k="' + k + '" data-id="' + x[0] + '" aria-pressed="' + on.includes(x[0]) + '"><i>' + icon(x[1]) + '</i><span>' + Lx(x[2], x[3]) + '</span></button>').join('') + '</div>', '<button class="btn" data-act="ed33-d" data-k="' + k + '">' + Lx('Baştaki hâli', 'Reset') + '</button><button class="btn primary" data-act="close-sheet">' + Lx('Tamam', 'Done') + '</button>');
}
const ed33Put = async (k, L) => { const st = settings(), q = Object.assign({}, st.qs33 || {}); if (L) q[k] = L; else delete q[k]; st.qs33 = q; await save(st, { silent: true }); render(); ed33(k); };
Object.assign(ACTIONS, {
  'all33': el => all33(el.dataset.k), 'ed33': el => ed33(el.dataset.k), 'ed33-d': el => ed33Put(el.dataset.k, null),
  'ed33-t': el => { const k = el.dataset.k, id = el.dataset.id, L = ids33(k).slice(), i = L.indexOf(id); if (i >= 0) { if (L.length === 1) return toast(Lx('En az bir düğme kalsın', 'Keep at least one')); L.splice(i, 1); } else { L.push(id); while (L.length > nx33(k)) L.shift(); } return ed33Put(k, L); },
  'more24': () => all33(q16Key()), 'seq33': el => seq33(el.dataset.k)
});

/* ===================== 3) Sırayla: bekleyenler tek tek, ardından günün boş yerleri ===================== */
const AR33 = { today: ['mood', 'goal', 'close'], pencere: ['sl', 'kg', 'ln', 'q', 'act', 'yg'] };
const ar33 = k => { const ok = AR33[k] || []; return al26(k).filter(a => ok.includes(a.id)).map(a => ({ id: 'a' + a.id, ar: a, k: Lx('Günün boş yeri', 'To fill in'), t: a.k, acts: [], main: [], open: () => {} })); };
Object.assign(QT25, { today: ['Sırayla', 'One by one'], agenda: ['Sırayla', 'One by one'], pencere: ['Sırayla', 'One by one'], mail: ['Okunmamışlar sırayla', 'Unread, one by one'] });
function seq33(k) { const L = wk33(k).concat(ar33(k)); if (!L.length) return toast(k === 'mail' ? Lx('Okunmamış posta yok', 'No unread mail') : Lx('Bekleyen bir şey yok', 'Nothing waiting')); DK25 = { k, L, i: 0, n: 0, h: [], at: Date.now() }; dk25Draw(); }
(function () {
  const dd = dk25Draw; window.dk25Draw = function () {
    const D = DK25, c = D && D.L[D.i], a = c && c.ar; if (!a) return dd.apply(this, arguments); const N = D.L.length, t = QT25[D.k], keep = D;
    const b = a.txt ? '<textarea class="input" id="sq33I" rows="' + (a.id === 'kg' ? 1 : 2) + '" maxlength="400"' + (a.id === 'kg' ? ' inputmode="decimal"' : '') + ' placeholder="' + esc(a.ph || '') + '" aria-label="' + esc(a.k) + '"></textarea><button class="btn primary dk-m" data-act="sq33-s">' + icon('check', 'sm') + ' ' + Lx('Kaydet', 'Save') + '</button>' : a.pick ? '<div class="sq33-p' + (a.id === 'mood' ? ' em' : '') + '">' + a.pick.map(o => '<button data-act="sq33-p" data-v="' + o[0] + '">' + esc(o[1]) + '</button>').join('') + '</div>' : '<button class="btn primary dk-m" data-act="sq33-g">' + a.b + '</button>';
    S.sheetClose = null; openSheet(sheetHead(Lx(t[0], t[1])) + '<div class="sheet-body dk25"><div class="dk-p"><i style="width:' + Math.round(D.i / N * 100) + '%"></i></div><div class="dk-n"><span>' + (D.i + 1) + '/' + N + '</span><span>' + Lx((N - D.i) + ' kaldı', (N - D.i) + ' left') + '</span></div><div class="dk-c"><small>' + esc(c.k) + '</small><h3>' + esc(a.k) + '</h3></div>' + b + '<div class="dk-f"><button class="btn" data-act="dk25-u"' + (D.h.length ? '' : ' disabled') + '>' + icon('undo', 'sm') + ' ' + Lx('Geri al', 'Undo') + '</button><button class="btn" data-act="dk25-s">' + Lx('Geç', 'Skip') + ' ' + icon('chevr24', 'sm') + '</button></div></div>', { onClose: () => { if (DK25 === keep) { DK25 = null; render(); } } });
  };
  const cur = () => DK25 && DK25.L[DK25.i] && DK25.L[DK25.i].ar;
  Object.assign(ACTIONS, {
    'sq33-p': el => { const a = cur(), v = el.dataset.v; if (a) return dk25Do(async () => { await a.set(v); }); },
    'sq33-s': () => { const a = cur(), i = $('#sq33I'), v = ((i || {}).value || '').trim(); if (!a) return; if (!v) return i && i.focus(); if (a.id === 'kg') { const n = numTR(v); if (!(n > 20 && n < 400)) return toast(Lx('Kilonu rakamla yaz, ör. 78,5', 'Type a number')); } return dk25Do(async () => { await a.txt(v); }); },
    'sq33-g': () => { const a = cur(); if (!a) return; if (a.id === 'act') return dk25Do(async () => { await a.go(); }); DK25 = null; closeSheet(); setTimeout(a.go, 80); }
  });
  document.addEventListener('keydown', e => { if (e.key === 'Enter' && !e.shiftKey && e.target.id === 'sq33I') { e.preventDefault(); ACTIONS['sq33-s'](); } });
})();

/* ===================== 4) Tek artı: her şey buradan eklenir ===================== */
let AD33 = null;
const ask33 = (t, ph, val, fn) => { ASK33 = fn; sheet27(t, '<textarea class="input" id="ask33" rows="3" maxlength="400" placeholder="' + esc(ph) + '" aria-label="' + esc(t) + '">' + esc(val || '') + '</textarea>', '<button class="btn primary" data-act="ask33">' + Lx('Kaydet', 'Save') + '</button>'); setTimeout(() => { const i = $('#ask33'); if (i) i.focus(); }, 80); };
let ASK33 = null;
ACTIONS['ask33'] = async () => { const i = $('#ask33'), v = ((i || {}).value || '').trim(); if (!ASK33) return; if (!v) return i && i.focus(); const f = ASK33; ASK33 = null; closeSheet(); await f(v); render(); };
const line33 = () => { const k = lineKey(today()), o = String(tdGet(k, '') || ''); ask33(Lx('Bugünden bir satır', 'One line about today'), Lx('Aklında kalan tek cümle', 'One sentence'), o, async v => { tdSet(k, v.slice(0, 280)); say26(Lx('Günlüğe yazıldı', 'Saved'), async () => o ? tdSet(k, o) : tdDelPrefix(k)); }); };
const sleep33 = () => { const t0 = today(), u = sg30(t0).u; sheet27(Lx('Dün gece kaç saat uyudun?', 'Hours slept last night?'), '<div class="sq33-p">' + [4, 5, 6, 7, 8, 9, 10].map(h => '<button class="' + (u === h ? 'on' : '') + '" data-act="sl33" data-v="' + h + '">' + h + '</button>').join('') + '</div>'); };
ACTIONS['sl33'] = el => { const t0 = today(), o = sg30(t0).u, v = +el.dataset.v; sgPut30(t0, { u: v }); closeSheet(); render(); say26(Lx('Uykun yazıldı: ', 'Sleep: ') + v + Lx(' saat', ' h'), async () => sgPut30(t0, { u: o == null ? null : o })); };
q26Set('pencere', 'line', line33); q26Set('pencere', 'slp', sleep33);
const T33 = {
  plan: [Lx('Plan', 'Plan'), [['ev', 'event', 'Etkinlik', 'Event', d => editEvent(null, d)], ['rt', 'repeat', 'Tekrarlı iş', 'Routine', () => editRoutine()], ['pj', 'box26', 'Proje', 'Project', () => projEdit30(null, 'proje')], ['wt', 'later', 'Beklediğim', 'Waiting', () => waitEdit30(null)], ['im', 'flag', 'Önemli tarih', 'Date', () => impEdit30(null)], ['cd', 'clock', 'Geri sayım', 'Countdown', () => ACTIONS['cd13-edit'](q16El('cd13-edit', {}))], ['td', 'percent', 'Taksit, borç', 'Loan', () => walEdit30(null, null, 'borc')], ['fl', 'fill26', 'Saat aralığı', 'Time range', () => fill26Open()], ['jb', 'user26', 'İş başvurusu', 'Job', () => projEdit30(null, 'is')]]],
  life: [Lx('Hayatım', 'Life'), [['wa', 'purse30', 'Ödeme', 'Bill', () => walEdit30(null, null, 'sabit')], ['gl', 'purse30', 'Gelir', 'Income', () => walEdit30(null, null, 'gelir')], ['sl', 'bed30', 'Uyku', 'Sleep', sleep33], ['kg', 'scale30', 'Kilo', 'Weight', () => ACTIONS['kg30']()], ['hb', 'habit', 'Alışkanlık', 'Habit', () => editHabit()], ['hg', 'goal', 'Hedef', 'Goal', () => editGoal()], ['ln', 'line25', 'Günlük', 'Journal', line33]]],
  note: [Lx('Not', 'Note'), [['nt', 'note', 'Yazı', 'Text', () => openNote()], ['li', 'list', 'Liste', 'List', () => openNote(null, { kind: 'list' })], ['ik', 'pen', 'Kalem', 'Pen', () => openInk()], ['vo', 'mic', 'Sesli', 'Voice', () => ACTIONS['new-voice'](q16El('new-voice', {}))], ['tp', 'template', 'Şablon', 'Template', () => openTplPicker()]]]
};
const ord33 = () => S.tab === 'info' ? ['note', 'plan', 'life'] : S.tab === 'pencere' ? ['life', 'plan', 'note'] : ['plan', 'life', 'note'];
function add33Open(o) {
  o = o || {}; AD33 = { d: o.d || '' }; const d = AD33.d, nt = S.tab === 'info' && !d, h = d && d !== today() ? relDay(d) + Lx(' için ekle', ', add') : Lx('Ekle', 'Add'); S.sheetClose = null;
  openSheet(sheetHead(esc(h)) + '<div class="sheet-body ad33"><div class="ad33-w"><input class="input" id="ad33I" autocomplete="off" enterkeyhint="done" maxlength="400" placeholder="' + esc(nt ? Lx('Notunu yaz', 'Type a note') : Lx('Ne yapacaksın? Ör. yarın 10 diş', 'e.g. tomorrow 10 dentist')) + '" aria-label="' + esc(nt ? Lx('Yeni not', 'New note') : Lx('Yeni iş', 'New task')) + '" data-n="' + (nt ? 1 : '') + '"><button class="btn primary" data-act="ad33-s" aria-label="' + Lx('Kaydet', 'Save') + '">' + icon('check', 'sm') + '</button></div><p class="ad33-r" id="ad33R" aria-live="polite"></p>' +
    ord33().map(g => '<div class="ad33-g"><b>' + T33[g][0] + '</b><div class="al33">' + T33[g][1].filter(x => x[0] !== 'vo' || window.SpeechRecognition || window.webkitSpeechRecognition).map(x => '<button data-act="ad33" data-g="' + g + '" data-id="' + x[0] + '"><i>' + icon(x[1]) + '</i><span>' + Lx(x[2], x[3]) + '</span></button>').join('') + '</div></div>').join('') + '</div>');
  if (o && o.v) { const i = $('#ad33I'); i.value = o.v; } ad33Live(); if (['today', 'agenda'].includes(S.tab) || (o && o.v)) setTimeout(() => { const i = $('#ad33I'); if (i) i.focus(); }, 90);
}
const ad33Read = v => { const i = $('#ad33I'); if (i && i.dataset.n) return { kind: 'note', body: v }; const r = cmdParse(v); if (r && !r.due && AD33 && AD33.d && r.kind !== 'note') r.due = AD33.d; return r; };
function ad33Live() { // yazarken nereye gideceğini söyler
  const i = $('#ad33I'), p = $('#ad33R'), v = i && i.value.trim(); if (!p) return; if (!v) { p.textContent = i && i.dataset.n ? '' : Lx('Yaz, gün ve saati ben anlarım', 'Type it; I’ll catch the day and time'); return; } const r = ad33Read(v); if (!r) return; const ev = r.kind !== 'note' && (!!r.time || r.kind === 'event');
  p.innerHTML = '<b>' + (r.kind === 'note' ? Lx('Notlara', 'To notes') : ev ? Lx('Takvime', 'To calendar') : Lx('İşlere', 'To tasks')) + '</b>' + (r.kind === 'note' ? '' : ', ' + esc(relDay(r.due || today()).toLocaleLowerCase(TR)) + (r.time ? ' ' + r.time : '') + (r.rec ? Lx(', tekrarlı', ', repeats') : ''));
}
let ad33B = 0;
async function ad33Save() {
  const i = $('#ad33I'), v = i && i.value.trim(); if (!i || ad33B) return; if (!v) return i.focus(); ad33B = 1;
  try {
    const r = ad33Read(v); if (!r) return; i.value = '';
    if (r.kind === 'note') { const n = await newNote26({ body: r.body || v }); closeSheet(); render(); return say26(Lx('Not kaydedildi', 'Note saved'), gone26(n)); }
    const ev = !!r.time || r.kind === 'event', due = r.due || today(); let it;
    if (!ev) { it = await newTask26(r.title || r.raw, due); if (r.rec) { it.rec = r.rec; await save(it, { silent: true }); } }
    else { const h = r.time ? +r.time.slice(0, 2) : 0; it = { id: uid(), type: 'event', title: r.title || r.raw, date: due, allDay: !r.time, start: r.time || '', end: r.time ? pad(Math.min(23, h + 1)) + ':' + (h === 23 ? '59' : r.time.slice(3)) : '', notes: '', color: '', rec: r.rec || null, remind: [] }; await save(it, { silent: true }); }
    closeSheet(); render(); say26((ev ? Lx('Takvime eklendi: ', 'Added: ') : Lx('İş eklendi: ', 'Task added: ')) + relDay(due) + (r.time ? ' ' + r.time : ''), gone26(it));
  } catch (e) { i.value = v; toast(e.message); } finally { ad33B = 0; }
}
document.addEventListener('input', e => { if (e.target.id === 'ad33I') ad33Live(); });
document.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.id === 'ad33I') { e.preventDefault(); ad33Save(); } });
Object.assign(ACTIONS, {
  'add24': () => add33Open(S.tab === 'agenda' && S.calSel && S.calSel !== today() && (S.s26 || []).some(x => ['list', 'week', 'month'].includes(x.id) && (x.on || x.id === O26.agenda)) ? { d: S.calSel } : null), 'ad33-s': () => ad33Save(), 'ag-add': el => { const d = el.dataset.d; if (d) { S.calSel = d; S.calMonth = d.slice(0, 7); render(); } add33Open({ d }); },
  'ad33': el => { const x = T33[el.dataset.g][1].find(y => y[0] === el.dataset.id), d = (AD33 && AD33.d) || (S.tab === 'agenda' && S.calSel) || today(); if (!x) return; closeSheet(); setTimeout(() => x[4](d), 70); },
  'fz16-pick': el => { closeSheet(); setTimeout(() => add33Open({ d: el.dataset.d, v: el.dataset.t + ' ' }), 80); }
});
q26Set('today', 'write', () => add33Open()); q26Set('agenda', 'write', () => add33Open({ d: S.calSel }));
window.add24 = function () { // artı: beş ana sayfada, hep sağ altta
  let b = $('#add24'); if (!b) { document.body.insertAdjacentHTML('beforeend', '<button id="add24" data-act="add24">' + icon('plus') + '</button>'); b = $('#add24'); }
  cmd24(false); b.hidden = !['today', 'agenda', 'pencere', 'info', 'menu'].includes(S.tab); b.setAttribute('aria-label', Lx('Ekle', 'Add'));
};

const de33 = e => { const w = document.createTreeWalker(e, NodeFilter.SHOW_TEXT); let n; while ((n = w.nextNode())) n.nodeValue = n.nodeValue.replace(/^\s*(?:[\p{Extended_Pictographic}\uFE0F\u200D✎]+\s*)+/u, ''); }; // düğme ve satır başındaki süs simgeleri
function done33() { // bugün biten her şey: iş, ödeme, antrenman, alışkanlık
  const t0 = today(), tm = x => x ? new Date(x).toLocaleTimeString(TR, { hour: '2-digit', minute: '2-digit' }) : '', D = day25().all.filter(x => x.done), ids = D.map(x => x.id); // geciken bir iş bugün bitince de sayılır
  return D.map(x => ({ t: x.title, s: tm((S.items.get(x.id) || {}).doneAt) })).concat(list('task').filter(t => doneOn(t, t0) && !t.cancelled && !ids.includes(t.id)).map(t => ({ t: t.title, s: tm(t.doneAt) })), planOn('habits') ? list('habit').filter(h => habitScheduled(h, t0) && (h.log || {})[t0]).map(h => ({ t: h.title, s: Lx('alışkanlık', 'habit') })) : []);
}

/* ===================== 5) Bugün: gecikenler ve bugün ayrı başlıkta, plan ve günlük tek bölümde ===================== */
(function () {
  const t = SEC26.today; SEC26.today = function (c) {
    const s = t.apply(this, arguments), W = s[0], P = s.find(x => x.id === 'plan'), G = s.find(x => x.id === 'gun'), v = lsGet('pusula.or27', '');
    if (W) {
      const o = W.els.findIndex(e => e.matches && e.matches('.or27')), has = o >= 0; if (has) W.els.splice(o, 1); const L = W.els.find(e => e.matches && e.matches('.t4-list'));
      const sb = has || v ? '<button class="od33" data-act="od33">' + icon('sort', 'sm') + esc((OR27().find(x => x[0] === v) || OR27()[0])[1]) + '</button>' : '';
      if (L) {
        const R = [...L.children].filter(e => e.matches('.ag-row')), O = agOverdue(agCfg()), late = v ? [] : R.filter(e => !e.classList.contains('d3') && O.some(x => x.id === e.dataset.id && (!e.dataset.d || !x.d || x.d === e.dataset.d))), rest = R.filter(e => !late.includes(e)), tk = late.some(e => { const x = S.items.get(e.dataset.id); return x && x.type === 'task'; }), hd = (n, q, b, cls) => el26('<div class="gh33' + (cls || '') + '"><b>' + n + '</b><em>' + q + '</em>' + b + '</div>');
        if (late.length) { L.append(hd(Lx('Gecikmiş', 'Overdue'), late.length, tk ? '<button class="link" data-act="ov-all-today">' + Lx('İşleri bugüne al', 'Move tasks to today') + '</button>' : '', ' l')); late.forEach((e, i) => { L.append(e); if (i > 2 && !S.late33) e.classList.add('x33'); }); if (late.length > 3) L.append(el26('<button class="mo33" data-act="late33">' + (S.late33 ? Lx('Daha az göster', 'Show less') : Lx((late.length - 3) + ' tane daha', (late.length - 3) + ' more')) + '</button>')); }
        const open = rest.filter(e => !e.classList.contains('done')).length; if (rest.length) { L.append(hd(v ? Lx('Hepsi', 'All') : tr('Bugün'), open, sb)); rest.forEach(e => L.append(e)); }
      }
      if (L && !L.querySelector('.ag-row')) L.textContent = '';
      W.els.forEach(e => { if (e.matches && e.matches('.t4-empty')) e.innerHTML = '<b>' + Lx('Bugün boş', 'Nothing today') + '</b><span>' + Lx('Sağ alttaki artıyla iş ekle ya da günün tadını çıkar.', 'Add something with the plus button.') + '</span>'; });
    }
    if (P && G) { // Günüm: ruh hâli, günün akışı, haftanın hedefleri, notlar
      const pe = P.els.filter(e => e.matches), pick = q => pe.filter(e => e.matches(q)), h = x => el26('<div class="gt33">' + x + '</div>').firstChild, md = mood30(today()), tl = pick('.tl17'), tb = pick('.tl19-w'), wg = pick('.wg16'), ot = G.els.filter(e => !(e.matches && e.matches('.md18'))).concat(pe.filter(e => !e.matches('.tl17,.tl19-w,.wg16,.wg16-empty')));
      const mo = el26('<div class="md30-p">' + MOODS.map((m, x) => '<button class="' + (md === x ? 'on' : '') + '" data-act="md30" data-v="' + x + '" aria-label="' + Lx('Ruh hâli ' + (x + 1) + '/5', 'Mood ' + (x + 1) + '/5') + '">' + m + '</button>').join('') + '</div>').firstChild, ge = el26('<button class="ln33" data-act="wg16-edit">' + icon('goal') + '<span><b>' + Lx('Hedeflerini yaz', 'Write your goals') + '</b><small>' + Lx('Bu hafta bitince iyi hissedeceğin en çok 3 şey', 'Up to three things for this week') + '</small></span>' + icon('chevr24', 'sm') + '</button>').firstChild;
      G.els = [h(Lx('Bugün nasılsın?', 'How are you today?')), mo].concat(tl.length || tb.length ? [h(Lx('Günün akışı', 'Your day'))] : [], tl, tb, [h(Lx('Haftanın hedefleri', 'Goals of the week'))], wg.length ? wg : [ge], ot.length ? [h(Lx('Notlar', 'Notes'))] : [], ot); G.els.forEach(e => { if (e !== mo) de33(e); }); G.name = Lx('Günüm', 'My day'); s.splice(s.indexOf(P), 1);
    }
    const B = s.find(x => x.id === 'biten'); if (B) { const L = done33(); B.n = L.length; B.els = [el26(L.length ? '<div class="dn33">' + L.map(x => '<div>' + icon('check', 'sm') + '<span>' + esc(x.t) + '</span><small>' + x.s + '</small></div>').join('') + '</div>' : '<div class="t4-empty"><b>' + Lx('Henüz biten yok', 'Nothing done yet') + '</b><span>' + Lx('Bitirdiğin her şey gün boyu burada birikir.', 'Everything you finish today collects here.') + '</span></div>').firstChild]; }
    return s;
  };
  Object.assign(ACTIONS, { 'late33': () => { S.late33 = !S.late33; render(); }, 'od33': () => sheet27(Lx('İşleri sırala', 'Sort tasks'), '<div class="ls33">' + OR27().map(x => '<button data-act="od33-s" data-v="' + x[0] + '"><span>' + x[1] + '</span>' + (lsGet('pusula.or27', '') === x[0] ? icon('check', 'sm') : '') + '</button>').join('') + '</div>'), 'od33-s': el => { lsSet('pusula.or27', el.dataset.v); closeSheet(); render(); } });
  const o26 = O26; let td = o26.today === 'plan' ? 'gun' : o26.today; Object.defineProperty(o26, 'today', { configurable: true, enumerable: true, get: () => td, set: v => { td = v === 'plan' ? 'gun' : v; } });
  const h = hero24; window.hero24 = function (H) {
    if (!sd33()) return h.apply(this, arguments); const D = day25(), dn = done33().length, tot = Math.max(D.tot + dn - D.done, dn), nx = v2Next(), nd = nx && nx.d === today(), wx = H.querySelector('.vh-wx:not(.ask)'), A = computeAlerts().filter(a => /^(backup|sync|update)/.test(a.id));
    return '<section class="h26 h33"><div class="h33-t"><b>' + esc(parseYmd(today()).toLocaleDateString(TR, { day: 'numeric', month: 'long', weekday: 'long' })) + '</b>' + (wx ? wx.outerHTML : '') + '</div><p><span>' + (D.left ? Lx(D.left + ' iş kaldı', D.left + ' left') + (D.end ? Lx(', ' + D.end + ' gibi biter', ', done by ' + D.end) : '') : dn ? Lx('Hepsi bitti, eline sağlık', 'All done, well played') : Lx('Bekleyen iş yok', 'Nothing waiting')) + '</span>' + (tot > 1 ? '<b>' + dn + '/' + tot + '</b>' : '') + '</p>' + (tot > 1 ? '<div class="gp28" role="img" aria-label="' + Lx(tot + ' işten ' + dn + ' tanesi bitti', dn + ' of ' + tot + ' done') + '"><i><u style="width:' + Math.round(dn / tot * 100) + '%"></u></i></div>' : '') +
      (nd ? '<button class="n26" data-act="' + nx.x.act + '" ' + nx.x.attr + '>' + icon('clock', 'sm') + '<b>' + nx.x.time + '</b><span class="u">' + esc(nx.x.title) + '</span><small>' + v2Until(nx.d, nx.x.time) + '</small></button>' : '') + (A.length ? '<button class="v2-alert warn" data-act="alerts">' + icon('bell', 'xs') + '<span class="u">' + esc(A[0].text) + '</span></button>' : '') + '</section>';
  };
})();

/* ===================== 6) Sade yapı: sayfanın dizilişi ===================== */
function sade33(k, o) {
  const { box, body, secs, cur, search } = o, add = h => { if (h) box.append(el26(h)); }, tab = (s, on, n, i) => '<button class="sd-b' + (on ? ' on' : '') + '" data-act="s26" data-i="' + esc(i || s.id) + '" aria-pressed="' + !!on + '"><span>' + esc(n || s.name) + '</span>' + (s.n ? '<em>' + s.n + '</em>' : '') + '</button>', row = hz33(k), tabs = L => L.length > 1 ? '<nav class="sd-t" aria-label="' + Lx('Bölümler', 'Sections') + '">' + L.join('') + '</nav>' : '';
  box.querySelectorAll(':scope>.y26').forEach(e => e.remove()); body.classList.add('sb33'); if (search) search.remove();
  if (k === 'pencere') { if (IN26 && cur && cur.id !== 'genel') box.classList.add('in33'); else add(row); return box.append(body); }
  if (k === 'agenda') {
    const C = ['list', 'week', 'month'], V = secs.filter(s => C.includes(s.id)), R = ['tasks', 'proj', 'wait', 'routines', 'habits'].map(i => secs.find(s => s.id === i)).filter(Boolean).concat(secs.filter(s => !C.includes(s.id) && !['tasks', 'proj', 'wait', 'routines', 'habits'].includes(s.id))), on = cur && C.includes(cur.id); if (on) lsSet('pusula.cal33', cur.id);
    const v = V.find(s => s.id === lsGet('pusula.cal33', 'list')) || V[0], nm = { routines: Lx('Tekrarlı', 'Repeating') }; add(row); if (search) box.append(search); add(tabs((v ? [tab({ id: v.id }, on, Lx('Takvim', 'Calendar'))] : []).concat(R.map(s => tab(s, s === cur, nm[s.id])))));
    if (on && V.length > 1) { const w3 = lsGet('pusula.wk28', '') === '3', vb = (id, v, n, x) => '<button class="' + (x ? 'on' : '') + '" data-act="vw33" data-i="' + id + '" data-v="' + v + '" aria-pressed="' + !!x + '">' + n + '</button>'; add('<div class="vw33" role="group" aria-label="' + Lx('Görünüm', 'View') + '">' + V.map(s => s.id === 'week' ? vb('week', '3', Lx('3 gün', '3 days'), s === cur && w3) + vb('week', '', Lx('Hafta', 'Week'), s === cur && !w3) : vb(s.id, '', esc(s.name), s === cur)).join('') + '</div>'); body.querySelectorAll('.g328').forEach(e => e.remove()); }
    const g = on && cur.id === 'list' && !(S.agQ || '').trim() && body.querySelector('.ag-sec.danger'); if (g) { const op = !!S.agl33; let e = g.nextElementSibling; while (e && !e.matches('.ag-day,.ag-sec')) { if (!op) e.classList.add('x33'); e = e.nextElementSibling; } const q = (g.querySelector('b') || {}).textContent || ''; g.replaceWith(el26('<button class="gl33" data-act="agl33" aria-expanded="' + op + '"><b>' + Lx('Gecikmiş', 'Overdue') + '</b><em>' + q + '</em>' + icon(op ? 'up' : 'down', 'sm') + '</button>')); }
    return box.append(body);
  }
  if (k === 'menu') { // önce gidilecek yerler, sonra diğerleri, en altta haftan
    const all = [...body.querySelectorAll('.r24')], f = body.querySelector('.f24'), nx = body.querySelector('.nx27'), T = all.filter(b => (b.dataset.act === 'tab' && ['mail', 'tools', 'agenda', 'info', 'pencere'].includes(b.dataset.k)) || (b.dataset.act === 'mn-go')), g = document.createElement('div'); if (f) box.append(f);
    g.className = 'mt33'; T.forEach(b => { b.className = 'mt-b'; const s = b.querySelector('svg:last-child'); if (s) s.remove(); g.append(b); }); if (T.length) box.append(g); body.querySelectorAll('.g24').forEach(c => { if (!c.querySelector('.r24')) c.remove(); }); if (nx) nx.remove(); box.append(body); const l = body.querySelector('.g24:last-of-type') || body; l.insertAdjacentHTML('beforeend', '<button class="r24" data-act="all33" data-k="menu">' + icon('more24', 'sm') + '<span>' + Lx('Daha fazlası', 'More') + '</span>' + icon('chevr24', 'sm') + '</button>'); if (nx) box.append(nx); return;
  }
  add(row); if (search) box.append(search); if (!['tools', 'games'].includes(k)) add(tabs(secs.map(s => tab(s, s === cur)))); box.append(body);
}
(function () {
  const TT = { alis: ['Alışkanlık ve hedef', 'Habits and goals'], spor: ['Spor ve uyku', 'Fitness and sleep'], cuzdan: ['Cüzdan', 'Wallet'], tarih: ['Tarihler', 'Dates'], ufuk: ['Ufuk', 'Horizon'] };
  const rn = render; window.render = function () {
    const r = rn.apply(this, arguments); try {
      const T1 = $('#pageTitle'), k = q16Key(), inP = S.tab === 'pencere' && sd33() && IN26 && TT[O26.pencere], sub = ['mail', 'tools'].includes(S.tab) && !navKeys().includes(S.tab), tb = $('.topbar-inner'); let b = $('#bk33');
      if (!b && tb) { tb.insertAdjacentHTML('afterbegin', '<button id="bk33" class="icon-btn" data-act="bk33" hidden>' + icon('left') + '</button>'); b = $('#bk33'); }
      if (b) { b.hidden = !(inP || sub); b.setAttribute('aria-label', inP ? Lx('Hayatım’a dön', 'Back to My life') : Lx('Menüye dön', 'Back to Menu')); }
      if (T1 && inP) { T1.textContent = Lx(TT[O26.pencere][0], TT[O26.pencere][1]); T1.classList.toggle('long', T1.textContent.length > 16); } else if (T1 && k === 'games' && sub) T1.textContent = tr('Oyunlar');
      const n = $('#view .sd-t'), o = n && n.querySelector('.on'); if (o && n.scrollWidth > n.clientWidth) { const x = o.offsetLeft - n.offsetLeft; if (x < n.scrollLeft || x + o.offsetWidth > n.scrollLeft + n.clientWidth) n.scrollLeft = Math.max(0, x - 40); }
    } catch (e) { console.warn('top33', e); } return r;
  };
  ACTIONS['agl33'] = () => { S.agl33 = !S.agl33; render(); }; ACTIONS['vw33'] = el => { if (el.dataset.i === 'week') lsSet('pusula.wk28', el.dataset.v); const c = (S.s26 || []).find(x => x.id === el.dataset.i); if (c && c.on) return render(); return ACTIONS['s26'](el); };
  ACTIONS['bk33'] = () => { if (S.tab === 'pencere' && IN26) return ACTIONS['s26-b'](); navTo('menu'); window.scrollTo(0, 0); };
  const s = ACTIONS['s26']; ACTIONS['s26'] = function () { const y = window.scrollY, r = s.apply(this, arguments); if (sd33()) { const n = $('#view .sd-t'); if (n) { n.style.position = 'static'; const t = n.getBoundingClientRect().top + window.scrollY - 54; n.style.position = ''; if (y > t) window.scrollTo(0, Math.max(0, t)); } } return r; };
})();

(function () { // Güne başla ve Günü kapat zaten sıradaysa ayrıca kart olmaz; vakti gelince düğmesinde "şimdi" yazar
  const pt = PAGE24.today; PAGE24.today = function (c) { pt.apply(this, arguments); if (!sd33()) return; const f = c.querySelector('.fc30 [data-act="fl30"]'), b = f && c.querySelector('.hz33 [data-id="' + (f.dataset.k === 'am' ? 'am' : 'close') + '"]'); if (b) { f.closest('.fc30').remove(); b.querySelector('i').insertAdjacentHTML('beforeend', '<em class="nw">' + Lx('şimdi', 'now') + '</em>'); } };
})();

/* ===================== 7) Tur metinleri ===================== */
(function () {
  const plus = t => ['#add24', Lx('Ekle', 'Add'), t], sec = x => [NV28()[0], NV28()[1], NV28()[2] + (x ? ' ' + x : '')], hz = t => ['.hz33', Lx('Hızlı düğmeler', 'Quick buttons'), t + ' ' + Lx('Tümü’nde bu sayfada yapabildiğin her şey var.', 'All shows everything you can do here.')];
  TOURS28.today = () => [hz(Lx('Sırayla’ya bas: bekleyen işler tek tek gelir, bitir, ertele ya da geç.', 'One by one brings waiting items up one at a time.')), ['.ag-row:has(.check)', Lx('İşlerin', 'Your tasks'), Lx('Yuvarlağa dokun, biter. Yazıya dokun, açılır. Satırı basılı tut, seçenekler çıkar.', 'Tap the circle to finish, the text to open, hold for options.')], sec(), plus(Lx('Her sayfada aynı yerde. İş, not, ödeme, uyku, tarih: hepsini buradan eklersin.', 'Same place on every page. Add anything from here.'))];
  TOURS28.agenda = () => [hz(Lx('Doldur, mesai gibi tekrar eden saatleri bir kerede yazar.', 'Fill writes repeating hours at once.')), sec(Lx('Projeler ve kimden ne beklediğin de burada.', 'Projects and waiting live here too.')), ['.ag-strip', Lx('Gün şeridi', 'Day strip'), Lx('Güne dokun, o gün açılır. Noktalar o günün işlerini gösterir, oklar haftayı değiştirir.', 'Tap a day to open it. Dots are items.')]];
  TOURS28.pencere = () => [hz(Lx('Bekleyen ödeme, uyku ve günün satırı Sırayla’da.', 'Payments, sleep and today’s line are in One by one.')), ['.md30', Lx('Ruh hâlin', 'Your mood'), Lx('Bugünü işaretle; son 7 günün üstte durur.', 'Tap how today feels.')], ['.lg30t', Lx('Kutular', 'Tiles'), Lx('Kutuya dokun, içine gir; sol üstteki okla çık. Rengi değişen kutu ilgi istiyor.', 'Tap a tile to go in, the arrow to come back.')]];
  TOURS28.info = () => [hz(Lx('Notları sırala, görünümünü değiştir, etiketle.', 'Sort, change the view, tag.')), sec(), plus(Lx('Yeni not buradan: yazı, liste, kalem ya da sesle.', 'Start a note: text, list, pen or voice.'))];
  TOURS28.menu = () => [['.f24', Lx('Özellik ara', 'Find a feature'), Lx('Aradığın özelliğin adını yaz, doğrudan oraya götürür.', 'Type a feature’s name to jump to it.')], ['.mt33,.r24,.gi26', Lx('Posta, Araçlar, Oyunlar', 'Mail, Tools, Games'), Lx('Buradan açılır; geri okuyla Menü’ye dönersin.', 'They open from here; the arrow brings you back.')]];
})();

/* ===================== 8) Bir kez: sade arayüze geçiş; hiçbir kayda dokunmaz ===================== */
NEW_FLAGS.g90 = 1;
(function () {
  const tick = async () => {
    if (!migReady()) return; const st = settings(); if (!st.g80) return; clearInterval(tm); if (st.g90) return; const o = ui21Cur(); st.g90 = 1; st.u26 = 1; if (o !== 'sade') st.ac28 = Object.assign({}, st.ac28 || {}, { sade: acOf28(o) }); st.ui21 = 'sade'; IN26 = false;
    st.tour28 = Object.assign({}, st.tour28 || {}); let L = {}; try { L = JSON.parse(lsGet('pusula.tour28', '{}')) || {}; } catch (e) { /* */ } ['today', 'agenda', 'pencere', 'info', 'menu'].forEach(k => { delete st.tour28[k]; delete L[k]; }); lsSet('pusula.tour28', JSON.stringify(L)); lsSet('pusula.ui21t', ''); await save(st, { silent: true }); applyTheme(); render();
  };
  const tm = setInterval(tick, 1300); setTimeout(tick, 1350);
})();
HIST.unshift(['8.1', 'Yeni sade arayüz: her sayfada aynı yerde tek sıra düğme, bekleyenleri tek tek getiren Sırayla, her şeyi ekleyen tek artı. Arayüz artık günden güne değişmiyor; eski beşi Ayarlar’da.']);
NEW54.splice(0, NEW54.length,
  ['▶️', 'Sırayla', 'Bekleyen işler tek tek gelir. Bitir, ertele ya da geç; geri alabilirsin.'],
  ['➕', 'Tek artı', 'Her sayfada sağ altta. İş, not, ödeme, uyku, tarih: hepsi oradan eklenir.'],
  ['🧘', 'Sade arayüz', 'Tek sıra düğme, düz bölümler. Her gün değişmez. Eski beşi Ayarlar, Arayüz’de.'],
  ['❤️', 'Hayatım', 'Kutuya dokun, içine gir; sol üstteki okla çık. Sekme kalabalığı kalktı.']);
