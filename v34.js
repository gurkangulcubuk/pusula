/* PUSULA 8.2 — dönemli ödeme, projede adımlar, nedenini söyleyen noktalar */

/* ===================== 1) Uzun ödeme: dönem dönem tutar, ay ay liste ===================== */
const ymS34 = m => { const t = parseYmd(m + '-01').toLocaleDateString(TR, { month: 'short', year: 'numeric' }); return t.charAt(0).toLocaleUpperCase(TR) + t.slice(1); };
const walHas34 = w => ['gelir', 'sabit'].includes(w.kind) || (w.kind === 'borc' && w.cnt > 1);
const wEnd34 = w => w.kind === 'borc' ? ymA(w.from, Math.max(1, w.cnt || 1) - 1) : (w.to || ''); // boşsa süresiz
function walMore34(q, nw) { // ekleme formunun devamı
  if (!nw || !['gelir', 'sabit', 'borc'].includes(q.kind)) return []; const L = [];
  if (q.kind === 'borc') L.push({ k: 'm1', l: Lx('İlk taksit hangi ay?', 'First installment month'), t: 'month', h: Lx('Daha önce başladıysa o ayı seç, geçen aylar ödendi sayılır. Boş bırakırsan sıradaki ay.', 'Pick the past month if it already started; earlier months count as paid.') });
  L.push({ k: 'chg', l: Lx('Tutar ileride değişecek mi?', 'Will the amount change?'), t: 'seg', o: [['no', Lx('Hayır', 'No')], ['art', Lx('Düzenli artar', 'Rises')], ['don', Lx('Dönem dönem', 'By period')]], h: q.chg === 'don' ? Lx('Kaydedince dönemleri tek tek yazacağın sayfa açılır.', 'You’ll enter the periods next.') : '' });
  if (q.chg === 'art') L.push(...rise34()); return L;
}
const rise34 = () => [{ k: 'ev', l: Lx('Kaç ayda bir?', 'Every how many months?'), t: 'seg', o: [[3, '3'], [6, '6'], [12, '12'], [24, '24']] }, { k: 'un', l: Lx('Artış nasıl?', 'Increase by'), t: 'seg', o: [['y', Lx('Yüzde', 'Percent')], ['t', Lx('Tutar', 'Amount')]] }, { k: 'by', l: Lx('Ne kadar? (% ya da ₺)', 'How much? (% or ₺)'), t: 'num', ph: Lx('Ör. 25', 'e.g. 25') }];
function gen34(w, start, q) { // start ayından itibaren düzenli artış; süresizde 5 yıl yazılır
  const end = wEnd34(w) || ymA(start, 59), keep = (w.st || []).filter(s => s.m < start), ev = +q.ev || 12; let a = wBase(w, ymA(start, -1)), out = keep.slice();
  for (let m = start, i = 0; m <= end && i < 200; m = ymA(m, ev), i++) { a = q.un === 't' ? a + +q.by : Math.round(a * (1 + +q.by / 100)); out.push({ m, a }); } return out;
}
function walNew34(q) { // yeni kayıt: geçmiş aylar ödendi, artış yazıldı; true dönerse plan sayfası açılır
  const c = q.chg, r = { ev: q.ev, un: q.un, by: q.by }, t0 = today(), ok = walHas34(q); ['chg', 'ev', 'un', 'by', 'm1'].forEach(k => delete q[k]);
  if (ok && c === 'art') q.st = gen34(q, ymA(q.from, +r.ev || 12), r);
  if (q.kind === 'borc') { q.mo = Object.assign({}, q.mo || {}); for (let i = 0; i < (q.cnt || 1); i++) { const m = ymA(q.from, i); if (wDue(q, m) >= t0) break; q.mo[m] = { p: 1, a: wBase(q, m), au: 1 }; } }
  return ok && (c === 'art' || c === 'don');
}
const walOpen34 = (w, m) => w.kind === 'borc' && w.cnt > 1 ? plan34(w.id, (m || '').slice(0, 4)) : walEdit30(w, m);
let PL34 = null;
const per34 = w => { // dönemler: [{ m, e, a, n, i }]
  const end = wEnd34(w), S1 = (w.st || []).map((s, i) => ({ m: s.m, a: +s.a || 0, i })).filter(s => s.m > w.from && (!end || s.m <= end)), P = [{ m: w.from, a: +w.amt || 0, i: -1 }].concat(S1);
  return P.map((p, x) => { const e = P[x + 1] ? ymA(P[x + 1].m, -1) : end; return Object.assign(p, { e, n: e ? ymD(p.m, e) + 1 : 0 }); });
};
function plan34(id, y) {
  const w = S.items.get(id); if (!w || w.deleted) return; const cur = today().slice(0, 7), P = per34(w), end = wEnd34(w), loan = w.kind === 'borc', last = end || [ymA(cur, 12), ymA(((w.st || []).slice(-1)[0] || { m: cur }).m, 11)].sort().pop(), no = m => ymD(w.from, m) + 1;
  const all = []; for (let m = w.from, i = 0; m <= last && i < 720; m = ymA(m, 1), i++) all.push(m); const Y = [...new Set(all.map(m => m.slice(0, 4)))]; if (!PL34 || PL34.id !== id) PL34 = { id, y: '' }; if (y != null) PL34.y = Y.includes(y) ? y : Y.find(z => z >= cur.slice(0, 4)) || Y[Y.length - 1];
  const T = all.reduce((a, m) => a + (wAmt(w, m) || 0), 0), left = loan ? wLeft(w) : 0, pn = all.filter(m => wM(w, m).p).length, st0 = cur < w.from ? w.from : cur, nxt = P.find(p => p.m > st0);
  const top = loan ? '<div class="pl34-t"><div><small>' + Lx('Kalan', 'Left') + '</small><b>' + tl30(left) + '</b></div><div><small>' + Lx('Ödenen', 'Paid') + '</small><b>' + tl30(T - left) + '</b></div><div><small>' + Lx('Toplam', 'Total') + '</small><b>' + tl30(T) + '</b></div></div><i class="pl34-b"><u style="width:' + (T ? (T - left) / T * 100 : 0).toFixed(1) + '%"></u></i><p class="pl34-s">' + Lx(pn + '/' + all.length + ' taksit ödendi, son taksit ' + ymN(end).toLocaleLowerCase(TR), pn + '/' + all.length + ' paid, ends ' + ymN(end)) + '</p>'
    : '<div class="pl34-t"><div><small>' + (st0 === cur ? Lx('Bu ay', 'This month') : Lx('İlk ay, ', 'First, ') + esc(ymS34(st0))) + '</small><b>' + tl30(wAmt(w, st0)) + '</b></div>' + (nxt ? '<div><small>' + esc(ymS34(nxt.m)) + Lx(' itibarıyla', '') + '</small><b>' + tl30(nxt.a) + '</b></div>' : '') + '</div>';
  const sc = $('#sheetRoot.open .pl34'), y0 = sc ? sc.scrollTop : 0;
  openSheet(sheetHead(esc(w.title)) + '<div class="sheet-body pl34">' + top + (w.kind === 'gelir' ? '<button class="ln34 mh35-l" data-act="mh35" data-id="' + w.id + '"><small>' + (w.brut ? Lx('Brütten hesaplandı' + (w.brut.z ? ', %' + numIn(w.brut.z) + ' zamla' : '') + (w.brut.est ? ', vergi dilimleri tahmini' : ''), 'Calculated from gross' + (w.brut.est ? ', estimated brackets' : '')) : Lx('Brütten ay ay hesapla', 'Calculate from gross')) + '</small>' + icon('chevr24', 'sm') + '</button>' : '') + (w.brut ? '' : head30(Lx('Dönemler', 'Periods')) + '<div class="rw30">' + P.map(p => { const on = p.m <= cur && (!p.e || p.e >= cur); return '<button class="r30 b" data-act="pl34-s" data-i="' + p.i + '"><span class="r30-m"><b>' + esc(ymS34(p.m)) + (p.e ? (p.e === p.m ? '' : ' – ' + esc(ymS34(p.e))) : Lx(' ve sonrası', ' onwards')) + '</b><small>' + (loan ? Lx(no(p.m) + (p.n > 1 ? '–' + no(p.e) : '') + '. taksit', '#' + no(p.m) + (p.n > 1 ? '–' + no(p.e) : '')) : p.n ? Lx(p.n + ' ay', p.n + ' months') : Lx('süresiz', 'open-ended')) + (on ? Lx(', şu an', ', now') : '') + '</small></span><b class="r30-a">' + tl30(p.a) + '</b>' + icon('chevr24', 'sm') + '</button>'; }).join('') + '</div><div class="pl34-f"><button class="btn" data-act="pl34-s" data-i="new">' + icon('plus', 'sm') + ' ' + Lx('Dönem ekle', 'Add period') + '</button><button class="btn" data-act="pl34-g">' + Lx('Düzenli artış', 'Regular rise') + '</button></div>') +
    head30(Lx('Ay ay', 'Month by month')) + '<div class="yr34">' + Y.map(z => { const M = all.filter(m => m.slice(0, 4) === z), op = PL34.y === z, d = M.filter(m => wM(w, m).p).length; return '<button class="yr34-h" data-act="pl34-y" data-y="' + z + '" aria-expanded="' + op + '"><b>' + z + '</b><small>' + (w.kind === 'gelir' ? Lx(M.length + ' ay', M.length + ' months') : Lx(d + '/' + M.length + ' ödendi', d + '/' + M.length + ' paid')) + '</small><span>' + tl30(M.reduce((a, m) => a + (wAmt(w, m) || 0), 0)) + '</span>' + icon(op ? 'up' : 'down', 'sm') + '</button>' +
      (op ? '<div class="rw30">' + M.map(m => { const x = wM(w, m), p = !!x.p, late = !p && w.kind !== 'gelir' && wDue(w, m) < today(), df = x.a != null && x.a !== wBase(w, m); return '<div class="r30' + (p ? ' ok' : '') + '">' + (w.kind === 'gelir' ? '' : tick30('pl34-p', 'data-m="' + m + '"', p, Lx('Ödendi', 'Paid'))) + '<button class="r30-m" data-act="pl34-m" data-m="' + m + '"><b>' + (isEn() ? esc(ymS34(m).split(' ')[0]) + ' ' + (+wDue(w, m).slice(8)) : (+wDue(w, m).slice(8)) + ' ' + esc(ymS34(m).split(' ')[0])) + '</b><small>' + (loan ? no(m) + Lx('. taksit', '') : '') + (late ? (loan ? ', ' : '') + '<span class="danger">' + Lx('ödenmedi', 'unpaid') + '</span>' : '') + (df ? Lx(' bu ay farklı', ' different') : '') + (x.n ? ' ' + esc(x.n) : '') + '</small></button><b class="r30-a">' + tl30(wAmt(w, m)) + '</b></div>'; }).join('') + '</div>' : ''); }).join('') + '</div></div><div class="sheet-foot"><button class="btn" data-act="pl34-e">' + icon('pen', 'sm') + ' ' + Lx('Adı, günü, süresi', 'Name, day, length') + '</button><button class="btn primary" data-act="close-sheet">' + Lx('Tamam', 'Done') + '</button></div>');
  const n = $('#sheetRoot .pl34'); if (n && y0) n.scrollTop = y0;
}
const back34 = (id, msg, undo) => setTimeout(() => { plan34(id); if (msg) say26(msg, undo ? async () => { await undo(); if (PL34 && $('#sheetRoot.open .pl34')) plan34(id); } : null); }, 110);
const st34 = async (w, L, msg) => { const o = (w.st || []).slice(); w.st = L.slice().sort((a, b) => a.m.localeCompare(b.m)); await put30(w); back34(w.id, msg, async () => { w.st = o; await put30(w); }); };
function step34(w, i) { // tek dönem: hangi aydan, ne kadar
  const cur = today().slice(0, 7), nw = i === 'new', base = i === '-1', s = nw || base ? null : (w.st || [])[+i], P = per34(w), lp = P[P.length - 1].m, sug = [ymA(lp, 12), ymA(cur, 1)].sort().pop(), end = wEnd34(w); if (!nw && !base && !s) return;
  form30({ title: nw ? Lx('Yeni dönem', 'New period') : base ? Lx('İlk dönem', 'First period') : Lx('Dönemi düzenle', 'Edit period'), v: { m: nw ? (end && sug > end ? '' : sug) : base ? w.from : s.m, a: nw ? null : base ? +w.amt : s.a, how: 't' }, focus: nw ? 'a' : '',
    fields: q => [base ? null : { k: 'm', l: Lx('Hangi aydan itibaren?', 'From which month?'), t: 'month' }, nw ? { k: 'how', l: Lx('Nasıl yazacaksın?', 'Enter as'), t: 'seg', o: [['t', Lx('Yeni tutar', 'New amount')], ['y', Lx('Yüzde artış', 'Percent rise')]] } : null, { k: 'a', l: q.how === 'y' ? Lx('Artış (%)', 'Rise (%)') : Lx('Aylık tutar (₺)', 'Monthly amount (₺)'), t: 'num', h: Lx('Ödediğin aylar değişmez.', 'Months already paid stay as they are.') }],
    check: q => base ? (q.a > 0 ? null : ['a', Lx('Tutarı yaz', 'Enter an amount')]) : !/^\d{4}-\d{2}$/.test(q.m || '') ? ['m', Lx('Ayı seç', 'Pick a month')] : q.m <= w.from ? ['m', Lx('İlk aydan sonrasını seç', 'Pick a later month')] : end && q.m > end ? ['m', Lx('Ödeme ', 'It ends ') + ymN(end).toLocaleLowerCase(TR) + Lx(' ayında bitiyor', '')] : !(q.a > 0) ? ['a', Lx('Tutarı yaz', 'Enter an amount')] : null,
    save: async q => { if (base) { const o = w.amt; w.amt = q.a; await put30(w); return back34(w.id, Lx('Kaydedildi', 'Saved'), async () => { w.amt = o; await put30(w); }); } const L = (w.st || []).filter((x, j) => (nw || j !== +i) && x.m !== q.m), a = q.how === 'y' ? Math.round(wBase(w, ymA(q.m, -1)) * (1 + q.a / 100)) : q.a; await st34(w, L.concat({ m: q.m, a }), ymS34(q.m) + Lx(' itibarıyla ', ': ') + tl30(a)); },
    del: nw || base ? null : async () => st34(w, (w.st || []).filter((x, j) => j !== +i), Lx('Dönem silindi', 'Period deleted')) });
}
function riseEdit34(w) {
  const cur = today().slice(0, 7), end = wEnd34(w); let m = ymA(w.from, 12); while (m <= cur) m = ymA(m, 12);
  form30({ title: Lx('Düzenli artış', 'Regular rise'), v: { m, ev: 12, un: 'y', by: null }, focus: 'by', fields: () => [{ k: 'm', l: Lx('İlk artış hangi ay?', 'First rise in'), t: 'month', h: Lx('Bu aydan sonraki dönemler yeniden yazılır, öncesi kalır.' + (end ? '' : ' 5 yıl için yazılır.'), 'Later periods are rewritten, earlier ones stay.') }].concat(rise34()),
    check: q => !/^\d{4}-\d{2}$/.test(q.m || '') || q.m <= w.from ? ['m', Lx('İlk aydan sonrasını seç', 'Pick a later month')] : end && q.m > end ? ['m', Lx('Ödeme daha önce bitiyor', 'It ends before that')] : !(q.by > 0) ? ['by', Lx('Ne kadar artacağını yaz', 'Enter the increase')] : null, save: async q => { const L = gen34(w, q.m, q); await st34(w, L, Lx(L.filter(s => s.m >= q.m).length + ' dönem yazıldı', 'Periods written')); } });
}
function month34(w, m) { // yalnız bu ay: farklı tutar ve not
  const x = wM(w, m), b = wBase(w, m); form30({ title: w.title + ', ' + ymN(m).toLocaleLowerCase(TR), v: { a: wAmt(w, m), n: x.n || '' }, fields: () => [{ k: 'a', l: Lx('Bu ayın tutarı (₺)', 'This month (₺)'), t: 'num', h: Lx('Yalnız bu ay değişir. Dönem tutarı: ', 'Only this month changes. Period amount: ') + tl30(b) }, { k: 'n', l: Lx('Not', 'Note'), ph: Lx('Ör. ara ödeme dahil', 'e.g. includes extra') }],
    check: q => q.a == null || isNaN(q.a) || q.a < 0 ? ['a', Lx('Tutarı yaz', 'Enter an amount')] : null,
    save: async q => { const o = clone(w.mo || {}), y = Object.assign({}, wM(w, m)); if (q.a === b && !y.p) delete y.a; else if (q.a !== y.a) { y.a = q.a; delete y.au; } if (nm30(q.n)) y.n = nm30(q.n); else delete y.n; w.mo = Object.assign({}, w.mo || {}); if (Object.keys(y).length) w.mo[m] = y; else delete w.mo[m]; await put30(w); back34(w.id, Lx('Kaydedildi', 'Saved'), async () => { w.mo = o; await put30(w); }); } });
}
const cur34 = () => PL34 && S.items.get(PL34.id);
Object.assign(ACTIONS, {
  'pl34': el => { const id = el.dataset.id; closeSheet(); setTimeout(() => plan34(id, today().slice(0, 4)), 90); }, 'pl34-y': el => { PL34.y = PL34.y === el.dataset.y ? '' : el.dataset.y; plan34(PL34.id); },
  'pl34-s': el => { const w = cur34(); if (w) step34(w, el.dataset.i); }, 'pl34-g': () => { const w = cur34(); if (w) riseEdit34(w); }, 'pl34-m': el => { const w = cur34(); if (w) month34(w, el.dataset.m); }, 'pl34-e': () => { const w = cur34(); if (w) walEdit30(w, today().slice(0, 7)); },
  'pl34-p': async el => { const w = cur34(); if (!w) return; const m = el.dataset.m, u = await walPay30(w, m); render(); plan34(w.id); say26(ymS34(m) + (wM(w, m).p ? Lx(' ödendi', ' paid') : Lx(' işareti kalktı', ' unmarked')), async () => { await u(); if ($('#sheetRoot.open .pl34')) plan34(w.id); }); }
});

/* ===================== 2) Uzun iş: projeyi tarihli adımlara böl; her adım Ajanda'da kendi gününde ===================== */
function steps34(id) {
  const p = S.items.get(id); if (!p || p.deleted) return; const L = pTasks34(p), dn = L.filter(t => t.done).length, d0 = ($('#st34D') || {}).value || '';
  openSheet(sheetHead(esc(p.title)) + '<div class="sheet-body st34" data-id="' + id + '">' + (L.length ? '<i class="pl34-b"><u style="width:' + (dn / L.length * 100).toFixed(0) + '%"></u></i><p class="pl34-s">' + Lx(dn + '/' + L.length + ' adım bitti', dn + '/' + L.length + ' steps done') + (p.due ? Lx(', son tarih ', ', due ') + fmtShort(p.due) : '') + '</p>' : '<p class="fl30-p">' + Lx('Uzun işi parçalara böl. Tarih verdiğin adım, günü gelince Bugün’de ve Ajanda’da çıkar.', 'Break it up. Dated steps show on Today and Agenda.') + '</p>') +
    '<div class="rw30">' + L.map(t => '<div class="r30' + (t.done ? ' ok' : '') + '">' + tick30('st34-ok', 'data-id="' + t.id + '"', t.done, Lx('Bitti', 'Done')) + '<button class="r30-m" data-act="st34-e" data-id="' + t.id + '"><b>' + esc(t.title) + '</b><small>' + (t.due ? '<span class="' + (!t.done && t.due < today() ? 'danger' : '') + '">' + esc(fmtShort(t.due)) + '</span>' : Lx('tarihsiz', 'no date')) + '</small></button></div>').join('') + '</div>' +
    '<div class="st34-a"><input class="input" id="st34I" maxlength="200" autocomplete="off" enterkeyhint="done" placeholder="' + esc(Lx('Yeni adım', 'New step')) + '" aria-label="' + esc(Lx('Yeni adım', 'New step')) + '"><input class="input" id="st34D" type="date" value="' + esc(d0) + '" aria-label="' + esc(Lx('Adımın tarihi', 'Step date')) + '"><button class="btn primary" data-act="st34-n">' + Lx('Ekle', 'Add') + '</button></div></div><div class="sheet-foot"><button class="btn" data-act="st34-p">' + icon('pen', 'sm') + ' ' + Lx('Projeyi düzenle', 'Edit project') + '</button><button class="btn primary" data-act="close-sheet">' + Lx('Tamam', 'Done') + '</button></div>');
}
const sid34 = () => ($('#sheetRoot .st34') || { dataset: {} }).dataset.id;
Object.assign(ACTIONS, {
  'st34': el => steps34(el.dataset.id), 'st34-p': () => { const p = S.items.get(sid34()); if (p) projEdit30(p); }, 'st34-ok': async el => { const id = sid34(); await toggleTask(el.dataset.id); render(); steps34(id); }, 'st34-e': el => { const id = el.dataset.id; closeSheet(); setTimeout(() => editTask(S.items.get(id)), 90); },
  'st34-n': async () => { const id = sid34(), i = $('#st34I'), v = nm30(i && i.value), d = ($('#st34D') || {}).value || ''; if (!v) return i && i.focus(); i.value = ''; const t = await newTask26(v, d); t.proj = id; await put30(t); render(); steps34(id); const n = $('#st34I'); if (n) n.focus(); }
});
document.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.id === 'st34I') { e.preventDefault(); ACTIONS['st34-n'](); } });

/* ===================== 3) Noktalar nedenini söyler: girince aynı nokta ve yazısı, bakınca söner ===================== */
const mailNew34 = () => { const n = Mail.important || 0, s = +lsGet('pusula.mailSeen', '0') || 0; if (n < s) lsSet('pusula.mailSeen', String(n)); return n > s; }; // son bakıştan beri yeni önemli posta
const apoL34 = () => { try { const c = penOn('apo') && APO.data(); return c ? c.items.filter(x => x.unread) : []; } catch (e) { return []; } };
const apoSeen34 = () => lsGet('pusula.apoLook', '').split(',');
const apoNew34 = () => { const s = apoSeen34(); return apoL34().filter(x => !s.includes(String(x.id))).length; };
(function () {
  const rn = render; window.render = function () {
    if (S.tab === 'mail' && typeof Mail !== 'undefined' && Mail.on()) lsSet('pusula.mailSeen', String(Mail.important || 0));
    const r = rn.apply(this, arguments); try {
      const uf = S.tab === 'pencere' && (sd33() ? IN26 && O26.pencere === 'ufuk' : O26.pencere === 'ufuk'); if (uf && apoNew34()) { lsSet('pusula.apoLook', apoL34().map(x => x.id).join(',')); document.querySelectorAll('#tabbar .pen-dot').forEach(e => e.remove()); }
      const pd = $('#tabbar .pen-dot'); if (pd && !apoNew34()) pd.remove();
      const lb = (k, t) => { const b = $('#tabbar [data-k="' + k + '"]'); if (b) { if (t) b.setAttribute('aria-label', (b.textContent || '').trim() + ', ' + t); else if (b.hasAttribute('aria-label')) b.removeAttribute('aria-label'); } }; const an = apoNew34(), mo = typeof Mail !== 'undefined' && Mail.on() ? Mail.important || 0 : 0, mn = mo && mailNew34();
      lb('pencere', an ? Lx(an + ' yeni Aposto sayısı', an + ' new Aposto issues') : ''); lb('menu', mn ? Lx(mo + ' önemli okunmamış posta', mo + ' important unread') : '');
      const why = (b, t, dot) => { if (!b) return; let s = b.querySelector('small'); if (!s) { b.insertAdjacentHTML('beforeend', '<small></small>'); s = b.querySelector('small'); } s.classList.add('wh34'); s.classList.toggle('d', !!dot); s.textContent = t; };
      if (S.tab === 'pencere') { const n = apoL34().length; if (n) why($('#view .uf30'), Lx(n + ' okunmamış Aposto sayısı', n + ' unread Aposto issues'), an); }
      if (S.tab === 'menu' && mo) why($('#view [data-act="tab"][data-k="mail"]'), Lx(mo + ' önemli', mo + ' important'), mn);
    } catch (e) { console.warn('dots34', e); } return r;
  };
})();

(function () { // eski arayüzlerde Ufuk kutusu görünmüyorsa nedeni sayfanın üstünde tek satır
  const pp = PAGE24.pencere; PAGE24.pencere = function (c) { if (pp) pp.apply(this, arguments); const n = apoNew34(), b = c.querySelector('.p26'); if (sd33() || !n || !b || c.querySelector('.uf30') || O26.pencere === 'ufuk') return; const h = el26('<button class="ln34" data-act="lt30" data-k="ufuk"><small class="wh34 d">' + Lx(n + ' okunmamış Aposto sayısı', n + ' unread Aposto issues') + '</small>' + icon('chevr24', 'sm') + '</button>'), z = b.querySelector(':scope>.hz33'); if (z) z.after(h); else b.prepend(h); };
})();

/* ===================== 4) Oyun kayıtları: bir kez silindi haberi, istenirse geri getirme ===================== */
const g82I = () => { try { const i = JSON.parse(lsGet('pusula.g82', 'null')); return i && Date.now() - i.at < 30 * 864e5 && i.n ? i : null; } catch (e) { return null; } };
(function () {
  const r27 = restore27; window.restore27 = function () { if ([...S.items.values()].some(i => !i.deleted && isGameData(i) && g82Old(i))) { try { const w = JSON.parse(lsGet('pusula.where', 'null')); if (w) { ['game', 'g', 'tool', 'sheet'].forEach(k => delete w[k]); lsSet('pusula.where', JSON.stringify(w)); } } catch (e) { /* */ } } return r27.apply(this, arguments); };
  const vs = viewSettings; window.viewSettings = function () { const h = vs.apply(this, arguments), i = g82I(); if (!i || !h.includes('data-act="g14-reset"')) return h; return h.replace(/<div class="set-row click danger" data-act="g14-reset">/, '<div class="set-row click" role="button" tabindex="0" data-act="g82-back">' + icon('undo') + '<div class="grow"><div>' + Lx('Silinen oyun kayıtlarını geri getir', 'Restore game data') + '</div><div class="sub">' + Lx(fmtShort(ymd(new Date(i.at))) + ', ' + i.n + ' kayıt, 30 gün saklanır', i.n + ' records, kept 30 days') + '</div></div></div>$&'); };
  ACTIONS['g82-back'] = async () => { const d = await DB.getMeta('snap:g82'); if (!d) return toast(Lx('Yedek bulunamadı', 'No backup')); if (!ask(Lx(d.items.length + ' oyun kaydı geri gelsin mi? Şimdiki puanların yerine geçer.', 'Restore ' + d.items.length + ' records? They replace current scores.'))) return; const now = Date.now(); for (const x of d.items) { const o = Object.assign({}, x, { gz: 1, salt: g16Salt(), deleted: false, updated: now }); S.items.set(o.id, o); await save(o, { silent: true }); } render(); toast(Lx('Oyun kayıtların geri geldi', 'Restored')); };
})();

/* ===================== 5) Sürüm bilgisi ve tur ===================== */
HIST.unshift(['8.2', 'Uzun ödemeler dönem dönem: taksitin ya da kiranın tutarı hangi aydan sonra ne olacak, toplam ve kalan, ay ay liste. Projeler tarihli adımlara bölünüyor. Menüdeki noktalar nedenini söylüyor. Oyun kayıtları isteğinle sıfırlandı.']);
NEW54.splice(0, NEW54.length,
  ['📆', 'Dönemli ödeme', 'Artıdan Taksit, borç: kaç ay, hangi aydan sonra ne kadar. Yüzdeyle düzenli artış da yazılır.'],
  ['🧾', 'Ay ay liste', 'Ödemeye dokun: kalan, ödenen, toplam ve her ay tek tek. Bir ayı farklı yazabilir, not düşebilirsin.'],
  ['🪜', 'Projede adımlar', 'Uzun işi tarihli adımlara böl; her adım kendi gününde Bugün’de ve Ajanda’da.'],
  ['🔴', 'Noktaların nedeni', 'Sayfaya girince noktanın neden çıktığı yazar, bakınca söner.']);
