'use strict';
/* PUSULA 1.25 — Cüzdan sadeleşti: 4 sekme (Özet · Hareketler · Ödemeler · Hesaplar).
   Planlı ve Düzenli tek "Ödemeler" sekmesinde birleşti; Özet'in başında toplam bakiye ve tek dokunuşla Gider/Gelir/Transfer var;
   Hareketler'deki seyrek kullanılan düğmeler "⋯" menüsüne taşındı; kayıt ekranında son kullanılan kategoriler öne çıkar. */
Object.assign(TITLES, { mPay: { tr: ['Ödemeler', 'Sıradakiler'], en: ['Payments', 'Who’s next'] } });
Object.assign(TITLE_OPTS, { mPay: { tr: [['Ödemeler', 'Yaklaşanlar'], ['Sıradakiler', 'Kapıdakiler', 'Takvimdeki misafirler']], en: [['Payments', 'Upcoming'], ['Who’s next', 'Knock knock', 'Guests on the calendar']] } });
TITLE_SUGGEST.mPay = { tr: TITLE_OPTS.mPay.tr[1], en: TITLE_OPTS.mPay.en[1] };
if (S.moneySub === 'plan' || S.moneySub === 'regular') S.moneySub = 'pay';

window.viewMoney = function () {
  moneyAuto();
  if (S.moneySub === 'plan' || S.moneySub === 'regular') S.moneySub = 'pay';
  const subs = [{ k: 'summary', label: T('mSummary') }, { k: 'moves', label: T('mMoves') }, { k: 'pay', label: T('mPay') }, { k: 'accounts', label: T('mAccounts') }];
  const h = subSeg(subs, S.moneySub, 'money-sub').replace('class="seg plan-seg"', 'class="seg plan-seg w-tabs"');
  if (S.moneySub === 'moves') return h + wMoves();
  if (S.moneySub === 'pay') return h + wPay();
  if (S.moneySub === 'accounts') return h + viewAccounts();
  return h + wSummary();
};

/* ---------- Özet ---------- */
const wTot = () => accts().reduce((a, x) => a + acctBal(x), 0);
function wHero() {
  const as = accts();
  let h = '<section class="card w-hero">';
  if (as.length) {
    const tot = wTot();
    h += '<div class="w-hero-top"><span>' + tr('Toplam bakiye') + '</span><button class="link sm" data-act="bal-update">' + tr('Bakiyeleri güncelle') + '</button></div>' +
      '<b class="w-total ' + (tot < 0 ? 'neg' : '') + '">' + fmtTL(tot) + '</b>' +
      '<div class="w-accts">' + as.map(a => '<button class="w-acct" data-act="acct-moves" data-id="' + a.id + '"><span class="u"><i style="background:' + (a.color || 'var(--accent)') + '"></i>' + esc(a.name) + '</span><b class="' + (acctBal(a) < 0 ? 'neg' : '') + '">' + fmtTL(acctBal(a)) + '</b></button>').join('') + '</div>';
  } else h += '<div class="w-hero-top"><span>' + tr('Toplam bakiye') + '</span></div><p class="muted sm" style="margin:4px 0 8px">' + tr('Hesaplarını eklersen bakiyen burada görünür; her harcamayı yazman da gerekmez, arada bankadaki bakiyeyi yazman yeter.') + '</p><button class="btn block" data-act="acct-new">' + icon('bank', 'sm') + ' <span>' + tr('Hesap ekle') + '</span></button>';
  h += '<div class="w-quick"><button class="btn out" data-act="w-add" data-d="out">' + icon('expense', 'sm') + ' <span>' + tr('Gider') + '</span></button><button class="btn in" data-act="w-add" data-d="in">' + icon('income', 'sm') + ' <span>' + tr('Gelir') + '</span></button>' + (as.length > 1 ? '<button class="btn" data-act="xfer-new">' + icon('xfer', 'sm') + ' <span>' + tr('Transfer') + '</span></button>' : '') + '</div>';
  return h + '</section>';
}
function wSummary() {
  const m = S.mMonth, arr = txIn(m), prev = txIn(shiftM(m, -1));
  const inc = sumDir(arr, 'in'), exp = sumDir(arr, 'out'), pexp = sumDir(prev, 'out');
  let h = wHero();
  if (ctrs().length) h += ctrSection(true);
  // bekleyen ve yaklaşan ödemeler (14 gün)
  const due = regDue(), lim = addDays(today(), 14), soon = regs().filter(r => r.next && r.next > today() && r.next <= lim && !r.paused).sort((a, b) => a.next.localeCompare(b.next));
  if (due.length || soon.length) {
    h += '<div class="section-title"><span>' + tr('Yaklaşan ödemeler') + (due.length ? '<span class="count">' + due.length + '</span>' : '') + '</span><button class="link" data-act="money-sub" data-k="pay">' + tr('Tümü') + ' ›</button></div><div class="card">' + due.concat(soon).slice(0, 5).map(regRow).join('') + '</div>';
  }
  // bu ay
  h += '<div class="section-title w-month"><button class="icon-btn" data-act="m-month" data-n="-1" aria-label="' + esc(tr('Önceki ay')) + '">' + icon('left', 'sm') + '</button><span>' + monthLabel(m) + '</span><button class="icon-btn" data-act="m-month" data-n="1" aria-label="' + esc(tr('Sonraki ay')) + '">' + icon('right', 'sm') + '</button></div>' +
    '<div class="card w-month-c"><div class="w-trio"><div><span>' + tr('Gelir') + '</span><b class="pos">' + fmtTL(inc) + '</b></div><div><span>' + tr('Gider') + '</span><b class="neg">' + fmtTL(exp) + '</b></div><div><span>' + tr('Kalan') + '</span><b class="' + (inc - exp >= 0 ? 'pos' : 'neg') + '">' + fmtTL(inc - exp, true) + '</b></div></div>' +
    (pexp > 0 && exp > 0 ? (() => { const ch = Math.round((exp - pexp) / pexp * 100); return '<p class="muted sm w-cmp">' + Lx('Gider geçen aya göre ' + (ch >= 0 ? '%' + ch + ' fazla' : '%' + (-ch) + ' az'), 'Spending ' + (ch >= 0 ? ch + '% more' : (-ch) + '% less') + ' than last month') + '</p>'; })() : '');
  const byCat = {}; arr.filter(t => t.dir === 'out').forEach(t => { byCat[t.cat || ''] = (byCat[t.cat || ''] || 0) + t.amount; });
  const cats = Object.keys(byCat).sort((a, b) => byCat[b] - byCat[a]);
  if (cats.length) {
    const top = S.wAllCats ? cats : cats.slice(0, 5);
    h += '<div class="w-bars">' + top.map(c => { const cc = mcat(c), p = Math.round(byCat[c] / exp * 100); return '<div class="m-bar" data-act="m-cat-filter" data-k="' + c + '"><div class="m-bar-top"><span><i style="background:' + cc.color + '"></i>' + esc(cc.name) + '</span><span><b>' + fmtTL(byCat[c]) + '</b> <span class="muted">%' + p + '</span></span></div><div class="m-bar-track"><i style="width:' + p + '%;background:' + cc.color + '"></i></div></div>'; }).join('') + '</div>' +
      (cats.length > 5 ? '<button class="link sm w-more" data-act="w-allcats">' + (S.wAllCats ? tr('Daha az') : Lx('+' + (cats.length - 5) + ' kategori daha', '+' + (cats.length - 5) + ' more')) + '</button>' : '');
  } else h += '<p class="muted sm" style="margin:10px 0 2px">' + tr('Bu ay henüz gider yok.') + '</p>';
  h += '</div>';
  h += budgetHtml(m);
  // en çok kazandıran işler
  const byLink = {}; arr.filter(t => t.dir === 'in' && t.link).forEach(t => { const k = t.link.id; byLink[k] = byLink[k] || { title: (S.items.get(k) || {}).title || t.link.title, sum: 0, n: 0, t: t.link.t, id: k }; byLink[k].sum += t.amount; byLink[k].n++; });
  const topL = Object.values(byLink).sort((a, b) => b.sum - a.sum);
  if (topL.length) h += '<div class="section-title"><span>' + tr('En çok kazandıran işler') + '</span></div><div class="card">' + topL.slice(0, 6).map(x => '<div class="row" data-act="' + (x.t === 'routine' ? 'rt-edit' : 'edit-task') + '" data-id="' + x.id + '"><div class="row-main"><div class="row-title">' + esc(x.title) + '</div><div class="row-meta">' + x.n + ' ' + tr('kayıt') + '</div></div><b class="pos">' + fmtTL(x.sum, true) + '</b></div>').join('') + '</div>';
  return h;
}

/* ---------- Hareketler ---------- */
function wMoves() {
  const arr = movesFiltered();
  let h = monthNav() +
    '<div class="w-mtools"><div class="search">' + icon('search') + '<input id="mSearch" placeholder="' + esc(tr('Harcamalarda ara')) + '" value="' + esc(S.mQ) + '" autocomplete="off"></div><button class="icon-btn w-menu-b" data-act="w-moves-menu" aria-label="' + esc(tr('Diğer')) + '">' + icon('dots') + '</button></div>' +
    '<div class="m-filter"><div class="chips">' + [['all', 'Tümü'], ['out', 'Gider'], ['in', 'Gelir'], ['xfer', 'Transfer']].map(x => '<button class="chip sm ' + (S.mDir === x[0] ? 'on' : '') + '" data-act="m-dir" data-k="' + x[0] + '">' + tr(x[1]) + '</button>').join('') +
    (S.mDir.startsWith('cat:') ? '<button class="chip sm on" data-act="m-dir" data-k="all">' + esc(mcat(S.mDir.slice(4)).name) + ' ✕</button>' : '') +
    (S.mAcct ? '<button class="chip sm on" data-act="w-acct-clear">' + esc(acctName(S.mAcct)) + ' ✕</button>' : '') + '</div></div>';
  const tin = sumDir(arr, 'in'), tout = sumDir(arr, 'out');
  h += '<div class="mail-tools"><span class="muted sm">' + arr.length + ' ' + tr('kayıt') + (tin ? ' · <span class="pos">' + fmtTL(tin, true) + '</span>' : '') + (tout ? ' · <span class="neg">' + fmtTL(-tout, true) + '</span>' : '') + '</span>' + (S.mSel ? '<button class="link" data-act="tx-select">' + tr('Seçimi bitir') + '</button>' : '') + '</div>';
  if (!arr.length) return h + '<div class="card"><div class="empty">' + tr(S.mQ || S.mDir !== 'all' || S.mAcct ? 'Bu filtreyle kayıt yok.' : 'Bu ay için kayıt yok. Sağ alttaki + ile ekle.') + '</div></div>';
  let day = '';
  arr.forEach(t => { if (t.date !== day) { if (day) h += '</div>'; day = t.date; const ds = arr.filter(x => x.date === day); const net = sumDir(ds, 'in') - sumDir(ds, 'out'); h += '<div class="section-title tx-day"><span>' + relDayLong(day) + '</span><span class="muted sm">' + (net ? fmtTL(net, true) : '') + '</span></div><div class="card ' + (S.mSel ? 'selecting' : '') + '">'; } h += txRow(t); });
  h += '</div>';
  if (S.mSel) { const n = S.mSel.size; h += '<div class="sel-bar"><div class="sb-top"><b>' + n + '</b> <span>' + tr('seçili') + '</span><button class="link" data-act="tx-pick-all">' + tr(n === arr.length ? 'Hiçbirini seçme' : 'Hepsini seç') + '</button><button class="icon-btn" data-act="tx-select" aria-label="' + esc(tr('Kapat')) + '">' + icon('x', 'sm') + '</button></div><div class="sb-acts">' +
    [['cat', 'tag', 'Kategori'], ['acct', 'bank', 'Hesap'], ['link', 'task', 'İşe bağla'], ['del', 'trash', 'Sil']].map(b => '<button class="sb-act" data-act="tx-bulk" data-k="' + b[0] + '" ' + (n ? '' : 'disabled') + '>' + icon(b[1], 'sm') + '<span>' + tr(b[2]) + '</span></button>').join('') + '</div></div>'; }
  return h;
}
function wMovesMenu() {
  const it = (act, ic, t, d) => '<button class="row w-mi" data-act="' + act + '">' + icon(ic, 'sm') + '<div class="row-main"><div class="row-title">' + tr(t) + '</div><div class="row-meta">' + tr(d) + '</div></div></button>';
  openSheet(sheetHead(tr('Hareketler')) + '<div class="sheet-body"><div class="card">' +
    it('w-mi-bulk', 'lines', 'Toplu yaz', 'Birkaç harcamayı satır satır yaz') +
    it('w-mi-import', 'upload2', 'İçe aktar', 'Banka ekstresi (Excel, CSV)') +
    it('w-mi-export', 'download', 'Dışa aktar', 'Excel ya da CSV olarak indir') +
    it('w-mi-select', 'check', 'Seç', 'Birden fazla kaydı birlikte düzenle ya da sil') +
    it('w-mi-cats', 'tag', 'Kategoriler ve bütçeler', 'Kategori ekle, renk ve aylık limit ver') +
    (accts().length ? '<label class="field" style="padding:10px 14px 12px"><span>' + tr('Hesaba göre süz') + '</span><select class="input" id="wAcctF"><option value="">' + tr('Tüm hesaplar') + '</option>' + acctOptions(S.mAcct) + '</select></label>' : '') +
    '</div></div>');
}

/* ---------- Ödemeler (Planlı + Düzenli) ---------- */
function wFlowRow(e, run) {
  const r = e.r, c = mcat(r.cat), due = e.first && r.next <= today() && r.mode !== 'auto';
  return '<div class="row flow-row ' + (e.short ? 'short' : '') + '" data-act="reg-edit" data-id="' + r.id + '"><span class="tx-dot" style="background:' + c.color + '">' + icon(r.dir === 'in' ? 'income' : 'expense', 'xs') + '</span>' +
    '<div class="row-main"><div class="row-title u">' + esc(r.title) + '</div><div class="row-meta"><span class="' + (e.over ? 'danger' : '') + '">' + (e.over ? Lx('gecikti · ', 'late · ') + fmtShort(e.real) : relDay(e.date)) + '</span>' + (r.rec ? '<span>' + icon('repeat', 'xs') + '</span>' : '<span>' + tr('tek sefer') + '</span>') + (r.mode === 'auto' ? '<span>' + tr('otomatik') + '</span>' : '') + (e.acct ? '<span class="u">' + esc(e.acct.name) + '</span>' : '') + '</div>' +
    (run ? '<div class="flow-after">' + (e.short ? '<b class="neg">' + Lx(fmtTL(e.short) + ' eksik', fmtTL(e.short) + ' short') + '</b>' : '<span>' + tr('sonra') + ' <b>' + fmtTL(e.after) + '</b></span>') + '</div>' : '') + '</div>' +
    '<div class="reg-right"><b class="' + (r.dir === 'in' ? 'pos' : 'neg') + '">' + fmtTL(e.amt, true) + '</b>' + (due ? '<span class="reg-btns"><button class="btn sm-btn primary" data-act="reg-pay" data-id="' + r.id + '">' + (r.dir === 'in' ? tr('Geldi') : tr('Ödendi')) + '</button></span>' : '') + '</div></div>';
}
function wPay() {
  const days = S.mFlowDays, evs = flowEvents(days), has = accts().length, run = has ? flowRun(evs) : null;
  let h = '<div class="w-pay-top"><div class="chips m-days">' + [30, 90, 180, 365].map(d => '<button class="chip sm ' + (days === d ? 'on' : '') + '" data-act="flow-days" data-n="' + d + '">' + Lx(d === 365 ? '1 yıl' : d + ' gün', d === 365 ? '1 year' : d + ' days') + '</button>').join('') + '</div>' +
    '<button class="btn primary sm-btn" data-act="w-pay-new">' + icon('plus', 'sm') + ' <span>' + tr('Ödeme') + '</span></button></div>';
  if (run) h += '<div class="m-tiles w-tiles"><div class="m-tile"><span>' + tr('Şu an') + '</span><b>' + fmtTL(run.start) + '</b></div><div class="m-tile ' + (run.tot < 0 ? 'neg' : '') + '"><span>' + Lx(days === 365 ? '1 yıl sonra' : days + ' gün sonra', days === 365 ? 'In 1 year' : 'In ' + days + ' days') + '</span><b>' + fmtTL(run.tot) + '</b></div><div class="m-tile ' + (run.low.v < 0 ? 'neg' : '') + '"><span>' + tr('En düşük') + ' · ' + fmtShort(run.low.d) + '</span><b>' + fmtTL(run.low.v) + '</b></div></div>' +
    '<button class="w-flow-sw muted sm" data-act="flow-all">' + (flowAll() ? '☑' : '☐') + ' ' + tr('Gelirler ve düzenli ödemeler de hesaba katılsın') + '</button>';
  // tarihi belli olmayanlar
  const und = regs().filter(r => r.undated && !r.paused);
  if (und.length) {
    const out = und.filter(r => r.dir !== 'in').reduce((a, r) => a + r.amount, 0), inn = und.filter(r => r.dir === 'in').reduce((a, r) => a + r.amount, 0);
    h += '<div class="section-title"><span>' + tr('Tarihi belli değil') + '</span><span class="muted sm">' + [out ? Lx('borç ', 'owe ') + fmtTL(out) : '', inn ? Lx('alacak ', 'owed ') + fmtTL(inn) : ''].filter(Boolean).join(' · ') + '</span></div><div class="card">' +
      und.map(r => { const c = mcat(r.cat); return '<div class="row flow-row" data-act="reg-edit" data-id="' + r.id + '"><span class="tx-dot" style="background:' + c.color + '">' + icon(r.dir === 'in' ? 'income' : 'expense', 'xs') + '</span><div class="row-main"><div class="row-title u">' + esc(r.title) + '</div><div class="row-meta"><span>' + tr(r.dir === 'in' ? 'alacak · tarihsiz' : 'borç · tarihsiz') + '</span></div></div>' +
        '<div class="reg-right"><b class="' + (r.dir === 'in' ? 'pos' : 'neg') + '">' + fmtTL(r.dir === 'in' ? r.amount : -r.amount, true) + '</b><span class="reg-btns"><button class="btn sm-btn primary" data-act="reg-pay" data-id="' + r.id + '">' + (r.dir === 'in' ? tr('Geldi') : tr('Ödendi')) + '</button></span></div></div>'; }).join('') + '</div>';
  }
  // zaman çizelgesi
  if (evs.length) {
    let mon = '';
    evs.forEach(e => { const m = monthOf(e.date); if (m !== mon) { if (mon) h += '</div>'; mon = m; h += '<div class="section-title"><span>' + monthLabel(m) + '</span></div><div class="card">'; } h += wFlowRow(e, run); });
    h += '</div>';
  } else if (!und.length) h += '<div class="card"><div class="empty">' + tr('Yaklaşan ödeme yok. Kira, fatura, abonelik ya da ileride yapacağın bir ödemeyi “+ Ödeme” ile ekle.') + '</div></div>';
  // düzenli kalemler
  const rs = regs().filter(r => r.rec);
  if (rs.length) {
    const mon = rs.filter(r => !r.paused && r.next).reduce((a, r) => { const per = { day: 30, week: 4.33, month: 1, year: 1 / 12 }[r.rec.unit] / Math.max(1, r.rec.every || 1) * (r.rec.unit === 'week' && r.rec.wdays && r.rec.wdays.length ? r.rec.wdays.length : 1); a[r.dir] += r.amount * per; return a; }, { in: 0, out: 0 });
    h += '<details class="w-regs"' + (S.wRegsOpen ? ' open' : '') + '><summary class="section-title"><span>' + tr('Düzenli kalemler') + '<span class="count">' + rs.length + '</span></span><span class="muted sm">' + Lx('aylık ', 'monthly ') + '<span class="neg">' + fmtTL(Math.round(mon.out)) + '</span>' + (mon.in ? ' · <span class="pos">+' + fmtTL(Math.round(mon.in)) + '</span>' : '') + '</span></summary><div class="card">' + rs.map(regRow).join('') + '</div></details>';
  }
  return h;
}

/* ---------- kayıt ekranı: hızlı tarih ve sık kategoriler ---------- */
(function () {
  const origChips = txCatChips;
  window.txCatChips = function (dir, sel) { // son 90 günde en çok kullanılanlar öne
    const since = addDays(today(), -90), n = {}; list('tx').forEach(t => { if (t.dir === dir && t.date >= since && t.cat) n[t.cat] = (n[t.cat] || 0) + 1; });
    const cs = mcats().filter(c => c.dir === dir), ord = cs.slice().sort((a, b) => (n[b.id] || 0) - (n[a.id] || 0) || cs.indexOf(a) - cs.indexOf(b));
    return ord.map(c => '<button type="button" class="chip sm ' + (c.id === sel ? 'on' : '') + '" data-act="tx-cat" data-id="' + c.id + '"><i class="cdot" style="background:' + c.color + '"></i>' + esc(c.name) + '</button>').join('') || origChips(dir, sel);
  };
  const origEd = editTx;
  window.editTx = function (t, preset) {
    origEd(t, preset);
    const di = $('#sheetRoot [name=date]'); if (!di) return;
    const chips = '<div class="chips w-dchips">' + [[0, 'Bugün'], [-1, 'Dün'], [-2, '2 gün önce']].map(x => '<button type="button" class="chip sm ' + (di.value === addDays(today(), x[0]) ? 'on' : '') + '" data-act="w-date" data-n="' + x[0] + '">' + tr(x[1]) + '</button>').join('') + '</div>';
    const row = di.closest('.field-row') || di; row.insertAdjacentHTML('afterend', chips);
  };
})();
document.addEventListener('change', e => {
  if (e.target.name === 'date' && $('#sheetRoot .w-dchips')) $$('#sheetRoot .w-dchips .chip').forEach(c => c.classList.toggle('on', addDays(today(), +c.dataset.n) === e.target.value));
  if (e.target.id === 'wAcctF') { S.mAcct = e.target.value; closeSheet(); render(); }
});
document.addEventListener('keydown', e => { // tutar kutusunda Enter = kaydet
  if (e.key === 'Enter' && e.target.name === 'amt' && $('#sheetRoot [data-act=tx-save]')) { e.preventDefault(); ACTIONS['tx-save'](); }
});

Object.assign(ACTIONS, {
  'w-add': el => editTx(null, { dir: el.dataset.d, cat: '' }),
  'w-allcats': () => { S.wAllCats = !S.wAllCats; render(); },
  'w-acct-clear': () => { S.mAcct = ''; render(); },
  'w-moves-menu': () => wMovesMenu(),
  'w-mi-bulk': () => { closeSheet(); setTimeout(() => ACTIONS['bulk-write'](), 60); },
  'w-mi-import': () => { closeSheet(); setTimeout(() => ACTIONS['m-import'](), 60); },
  'w-mi-export': () => { closeSheet(); setTimeout(() => ACTIONS['m-export'](), 60); },
  'w-mi-select': () => { closeSheet(); setTimeout(() => { if (!S.mSel) ACTIONS['tx-select'](); }, 60); },
  'w-mi-cats': () => { closeSheet(); setTimeout(() => ACTIONS['m-cats'](), 60); },
  'w-pay-new': () => editReg(),
  'w-date': el => { const i = $('#sheetRoot [name=date]'); if (!i) return; i.value = addDays(today(), +el.dataset.n); $$('#sheetRoot .w-dchips .chip').forEach(c => c.classList.toggle('on', c === el)); }
});
document.addEventListener('toggle', e => { if (e.target.classList && e.target.classList.contains('w-regs')) S.wRegsOpen = e.target.open; }, true);

(function () {
  const add = { 'Ödemeler': 'Payments', 'Toplam bakiye': 'Total balance', 'Bakiyeleri güncelle': 'Update balances', 'Hesap ekle': 'Add account', 'Gider': 'Expense', 'Gelir': 'Income', 'Transfer': 'Transfer', 'Kalan': 'Left', 'Yaklaşan ödemeler': 'Upcoming payments', 'Tümü': 'All',
    'Hesaplarını eklersen bakiyen burada görünür; her harcamayı yazman da gerekmez, arada bankadaki bakiyeyi yazman yeter.': 'Add your accounts to see your balance here. You don’t have to log every expense; updating the bank balance now and then is enough.',
    'Bu ay henüz gider yok.': 'No expenses this month yet.', 'Daha az': 'Less', 'Diğer': 'More', 'Bu filtreyle kayıt yok.': 'No entries for this filter.', 'Bu ay için kayıt yok. Sağ alttaki + ile ekle.': 'No entries this month. Add one with + at the bottom right.',
    'Toplu yaz': 'Quick list', 'Birkaç harcamayı satır satır yaz': 'Type several expenses line by line', 'İçe aktar': 'Import', 'Banka ekstresi (Excel, CSV)': 'Bank statement (Excel, CSV)', 'Dışa aktar': 'Export', 'Excel ya da CSV olarak indir': 'Download as Excel or CSV', 'Seç': 'Select',
    'Birden fazla kaydı birlikte düzenle ya da sil': 'Edit or delete several entries at once', 'Kategoriler ve bütçeler': 'Categories and budgets', 'Kategori ekle, renk ve aylık limit ver': 'Add categories, colours and monthly limits', 'Hesaba göre süz': 'Filter by account',
    'tek sefer': 'one-off', 'Ödeme': 'Payment', 'Şu an': 'Now', 'Gelirler ve düzenli ödemeler de hesaba katılsın': 'Include income and regular payments', 'Yaklaşan ödeme yok. Kira, fatura, abonelik ya da ileride yapacağın bir ödemeyi “+ Ödeme” ile ekle.': 'No upcoming payments. Add rent, bills, subscriptions or a future payment with “+ Payment”.',
    'Düzenli kalemler': 'Regular items', 'Bugün': 'Today', 'Dün': 'Yesterday', '2 gün önce': '2 days ago', 'seçili': 'selected', 'Önceki ay': 'Previous month', 'Sonraki ay': 'Next month' };
  for (const k in add) if (!(k in EN)) EN[k] = add[k];
})();
