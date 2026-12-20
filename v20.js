/* PUSULA 5.11 — oyunda yazarken yenilenme yok; oyun salonu, istatistikler ve oyun içi özet baştan; her sayfaya iki yenilik */

/* ===================== oyunlar: her tuşta tahta zıplamasın ===================== */
/* Neden: her tuşta oyun yeniden çiziliyor, yeni tahtada önceki küçültme yok; g15Fit bir kare sonra küçültüyordu.
   Ekran bir an büyüyüp küçülüyor, "yenileniyor" gibi görünüyordu. Ölçülen boyut saklanır ve yeni tahtaya boyamadan önce verilir. */
const FIT20 = new Map(), FIT20_SEL = G15_BOARD + ', .tk-g, .mm-g';
const fit20Key = (w, b) => w.id + '|' + String(b.className).split(' ')[0] + '|' + b.childElementCount;
function fit20Save() {
  $$('#toolBody > [id$=Wrap]').forEach(w => {
    const b = w.querySelector(FIT20_SEL); if (b && b.style.maxWidth) FIT20.set(fit20Key(w, b), b.style.maxWidth);
    const cb = w.querySelector('.cd-board'); if (cb) { const v = cb.style.getPropertyValue('--pg'); if (v) FIT20.set(w.id + '|pg|' + cb.childElementCount, v); }
  });
}
function fit20Apply() {
  $$('#toolBody > [id$=Wrap]').forEach(w => {
    const b = w.querySelector(FIT20_SEL); if (b && !b.style.maxWidth) { const v = FIT20.get(fit20Key(w, b)); if (v) { b.style.maxWidth = v; b.style.marginLeft = b.style.marginRight = 'auto'; } }
    const cb = w.querySelector('.cd-board'); if (cb && !cb.style.getPropertyValue('--pg')) { const v = FIT20.get(w.id + '|pg|' + cb.childElementCount); if (v) cb.style.setProperty('--pg', v); }
  });
}
(function () { const f = g15Fit; window.g15Fit = function () { const r = f.apply(this, arguments); fit20Save(); return r; }; const f2 = g19Fit; window.g19Fit = function () { const r = f2.apply(this, arguments); fit20Save(); return r; }; })();
document.addEventListener('DOMContentLoaded', () => { const r = $('#sheetRoot'); if (r) new MutationObserver(fit20Apply).observe(r, { childList: true, subtree: true }); }); // mikro görev: boyamadan önce
window.addEventListener('resize', () => FIT20.clear());

/* ===================== oyun simgeleri ===================== */
Object.assign(ICONS, {
  tk20: '<circle cx="7.5" cy="7.5" r="3.2"/><rect x="13.3" y="4.3" width="6.4" height="6.4" rx="1.4"/><rect x="4.3" y="13.3" width="6.4" height="6.4" rx="1.4"/><circle cx="16.5" cy="16.5" r="3.2"/>',
  cards20: '<rect x="3.5" y="5" width="9" height="13" rx="2" transform="rotate(-8 8 11.5)"/><rect x="11.5" y="5" width="9" height="13" rx="2" transform="rotate(8 16 11.5)"/>'
});
GAMES.forEach(g => { if (g[0] === 'takuzu') g[3] = 'tk20'; if (g[0] === 'memory') g[3] = 'cards20'; });

/* ===================== oyun salonu: baştan ===================== */
/* Eski salon katman katman büyümüştü (salon kartı, süre sınırı çipleri, grafik, görev, hedef, düzenleme, büyük döşemeler).
   Yeni düzen: kısa bir başlık kartı, "Günün" kartı, sık ve sade oyun ızgarası. Süre sınırı, hedef, grafik ve rekorlar İstatistikler'de. */
const gName = g => tr((GAMES.find(y => y[0] === g) || [g, g])[1]);
function g20Today() { const x = tdGet(G_NS + 'today', null), L = x && x.d === today() ? x.L : []; return { n: L.length, w: L.filter(r => r.won).length, min: g17Time()[0] }; }
function g20Daily() {
  const st = lang => { const lv = gLv('word' + lang), s = tdGet(G_NS + 'word.' + lang + '.daily.' + lv, null); return !s || s.day !== today() || (!s.guesses.length && !s.done) ? '' : s.done ? (s.won ? '✓ ' + s.guesses.length + '/' + wTries(lv) : '✗') : '…'; };
  const bk = (() => { const d = tdGet(G_NS + 'bkbi.day.' + gLv('bkbi'), null); if (!d || d.date !== today()) return ''; const n = d.rounds.reduce((a, r) => a + (r.k ? 1 : 0) + (r.i ? 1 : 0), 0); return n ? n + '/8' : ''; })();
  return [['wordtr', Lx('Günün kelimesi', 'Word of the day'), st('tr')], ['worden', 'Wordle', st('en')], ['bkbi', Lx('BKBİ turları', 'Daily rounds'), bk]];
}
function g20Best(g) { // en çok oynanan seviyenin rekoru
  const A = g8AllStats().filter(a => a.g === g && a.s.played); if (!A.length) return null;
  const a = A.sort((x, y) => y.s.played - x.s.played)[0], n = A.reduce((t, x) => t + x.s.played, 0);
  return { n, rec: a.s.best != null ? g8BestTxt(g, a.lv, a.s.best) : '', lv: a.lvName };
}
function hub20() {
  const st = settings(), T = g20Today(), sk = gStreak(), goal = +st.gw19 || 5, G = gw19Stats(), pct = Math.min(100, Math.round(G.won / goal * 100));
  const last = lsGet('pusula.lastGame', ''), hide = st.gameHide || [], fav = st.gameFav || [];
  let h = '<section class="g20-h"><div class="g20-ht"><b>' + Lx('Oyun salonu', 'Game room') + '</b>' + (sk ? '<span class="g20-sk">🔥 ' + Lx(sk + ' gün', sk + ' days') + '</span>' : '') + '</div>' +
    '<div class="g20-nums"><div><b>' + T.n + '</b><span>' + Lx('bugün oyun', 'games today') + '</span></div><div><b>' + T.w + '</b><span>' + Lx('galibiyet', 'wins') + '</span></div><div><b>' + T.min + '</b><span>' + Lx('dakika', 'minutes') + '</span></div><div class="g20-gl" data-act="gw19-set"><b>' + G.won + '<small>/' + goal + '</small></b><span>' + Lx('hafta hedefi', 'weekly goal') + '</span><i style="--p:' + pct + '%"></i></div></div>' +
    '<div class="g20-acts"><button class="chip sm" data-act="g14-rand">🎲 ' + Lx('Rastgele', 'Random') + '</button>' + (last && GDEF[last] ? '<button class="chip sm" data-act="game-open" data-k="' + last + '">▶ ' + esc(gName(last)) + '</button>' : '') + '<button class="chip sm" data-act="g8-stats">📈 ' + Lx('İstatistikler', 'Stats') + '</button></div></section>';
  // günün
  const c = chalToday(), done = !!(tdGet(G_NS + 'chal', {}) || {})[today()];
  h += '<section class="g20-d"><div class="g20-dc' + (done ? ' ok' : '') + '"><span class="g20-dt">🏅</span><div class="grow"><small>' + Lx('Günün görevi', 'Daily challenge') + '</small><div>' + (done ? '✓ ' : '') + esc(Lx(c[1], c[2])) + '</div></div>' +
    (done ? '' : '<button class="btn sm-btn primary" data-act="game-open" data-k="' + c[0] + '">' + Lx('Oyna', 'Play') + '</button><button class="icon-btn" data-act="g17-rr-chal" aria-label="' + esc(Lx('Başka görev', 'Another')) + '">↻</button>') + '</div>' +
    '<div class="g20-dl">' + g20Daily().map(([k, n, s]) => '<button class="g20-dp' + (s ? ' on' : '') + '" data-act="game-open" data-k="' + k + '"><span>' + esc(n) + '</span><b>' + (s || Lx('oyna', 'play')) + '</b></button>').join('') + '</div></section>';
  // oyunlar
  const L = GAMES.filter(g => GDEF[g[0]] && !hide.includes(g[0])).sort((a, b) => (fav.includes(b[0]) ? 1 : 0) - (fav.includes(a[0]) ? 1 : 0));
  h += '<div class="g20-sh"><b>' + Lx('Oyunlar', 'Games') + '</b><button class="link sm" data-act="ed20">' + Lx('Düzenle', 'Edit') + (hide.length ? ' · ' + Lx(hide.length + ' gizli', hide.length + ' hidden') : '') + '</button></div><div class="g20-grid">' +
    L.map(g => { const k = g[0], b = g20Best(k), un = typeof g7Unfinished === 'function' && g7Unfinished(k);
      const sub = un ? '<em>⏸ ' + Lx('Yarım kaldı', 'Unfinished') + '</em>' : b ? (b.rec ? '🏆 ' + esc(b.rec) + ' · ' : '') + Lx(b.n + ' oyun', b.n + ' games') : esc(tr(g[2]));
      return '<button class="g20-t" data-act="game-open" data-k="' + k + '" style="--tc:' + (G14_COL[k] || 'var(--accent)') + '"><span class="g20-i">' + icon(g[3]) + '</span><span class="g20-tx"><b>' + esc(tr(g[1])) + (fav.includes(k) ? ' <i>★</i>' : '') + '</b><small>' + sub + '</small></span></button>'; }).join('') + '</div>';
  return h;
}
(function () {
  const vt = viewTools;
  window.viewTools = function () {
    const h = vt.apply(this, arguments); if (S.toolsSub !== 'games') return h;
    const a = h.indexOf('<div class="seg plan-seg"'); if (a < 0) return h; const b = h.indexOf('</div>', a); if (b < 0) return h;
    return h.slice(0, b + 6) + hub20();
  };
})();
function ed20Open() {
  const st = settings(), hide = st.gameHide || [], fav = st.gameFav || [];
  openSheet(sheetHead(Lx('Oyunları düzenle', 'Edit games')) + '<div class="sheet-body"><p class="muted sm" style="margin-top:0">' + Lx('★ ile öne al, anahtarla salonda göster ya da gizle. Gizlenen oyunun kayıtları silinmez.', 'Star to pin, switch to show or hide.') + '</p><div class="card">' +
    GAMES.filter(g => GDEF[g[0]]).map(g => '<div class="set-row" style="--tc:' + (G14_COL[g[0]] || 'var(--accent)') + '"><span class="g20-i sm">' + icon(g[3]) + '</span><div class="grow">' + esc(tr(g[1])) + '</div><button class="icon-btn g20-star' + (fav.includes(g[0]) ? ' on' : '') + '" data-act="ed20-fav" data-k="' + g[0] + '" aria-label="' + esc(Lx('Öne al', 'Pin')) + '">★</button><button class="switch ' + (hide.includes(g[0]) ? '' : 'on') + '" data-act="ed20-hide" data-k="' + g[0] + '" aria-label="' + esc(Lx('Göster', 'Show')) + '"></button></div>').join('') + '</div></div>');
}
Object.assign(ACTIONS, {
  'ed20': () => ed20Open(),
  'ed20-fav': async el => { const st = settings(), k = el.dataset.k, L = st.gameFav || []; st.gameFav = L.includes(k) ? L.filter(x => x !== k) : L.concat(k); await save(st, { silent: true }); ed20Open(); render(); },
  'ed20-hide': async el => { const st = settings(), k = el.dataset.k, L = st.gameHide || []; st.gameHide = L.includes(k) ? L.filter(x => x !== k) : L.concat(k); await save(st, { silent: true }); ed20Open(); render(); }
});
ACTIONS['g14-rand'] = () => { const hide = settings().gameHide || [], P = GAMES.filter(g => GDEF[g[0]] && !hide.includes(g[0])), g = P[Math.floor(Math.random() * P.length)]; if (!g) return; toast('🎲 ' + tr(g[1])); setTimeout(() => ACTIONS['game-open']({ dataset: { k: g[0] } }), 350); };

/* ===================== oyun içi istatistik: tek satır özet, dokununca ayrıntı ===================== */
const GP20_OPEN = {};
(function () {
  const gp = gPanel;
  window.gPanel = function (g, lv) {
    const full = gp.apply(this, arguments), s = gS(g, lv), pct = s.played ? Math.round(s.won / s.played * 100) : 0;
    const best = s.best != null ? gFmt(g, s.best) : '—';
    return '<details class="g-stats gs20"' + (GP20_OPEN[g] ? ' open' : '') + ' data-g="' + g + '"><summary><span class="gs20-l">' + esc(gLvName(g, lv)) + '</span>' +
      '<span><b>' + s.played + '</b> ' + Lx('oyun', 'games') + '</span><span><b>%' + pct + '</b></span><span>🏆 <b>' + esc(best) + '</b></span>' + (s.streak ? '<span>🔥 <b>' + s.streak + '</b></span>' : '') + '<span class="gs20-c">' + icon('down', 'sm') + '</span></summary>' +
      '<div class="gs20-b">' + full + '<button class="btn block gs20-how" data-act="how20" data-g="' + g + '">❔ ' + Lx('Nasıl oynanır?', 'How to play') + '</button></div></details>';
  };
})();
document.addEventListener('toggle', e => { const d = e.target; if (d.classList && d.classList.contains('gs20')) GP20_OPEN[d.dataset.g] = d.open; }, true);

/* ===================== genel istatistik sayfası: baştan ===================== */
let ST20_R = 14;
window.openGStats = function () {
  const A = g8AllStats(), H = []; A.forEach(a => a.s.hist.forEach(x => H.push(Object.assign({ g: a.g, lv: a.lv, lvName: a.lvName }, x))));
  H.sort((a, b) => b.t - a.t);
  const t0 = today(), dayOf = t => ymd(new Date(t)), [tm, wm] = g17Time(), G = gw19Stats(), st = settings(), goal = +st.gw19 || 5, lim = +st.gLimit || 0;
  const wk = H.filter(x => x.t >= parseYmd(addDays(t0, -dow(t0))).getTime()), wkW = wk.filter(x => x.won).length;
  // grafik
  const days = Array.from({ length: ST20_R }, (_, i) => addDays(t0, i - ST20_R + 1)), C = {}; H.forEach(x => { const d = dayOf(x.t); if (d >= days[0]) { const c = C[d] = C[d] || [0, 0]; c[x.won ? 0 : 1]++; } });
  const mx = Math.max(1, ...days.map(d => (C[d] || [0, 0])[0] + (C[d] || [0, 0])[1]));
  const chart = '<div class="st20-ch" style="--n:' + ST20_R + '">' + days.map(d => { const c = C[d] || [0, 0]; return '<div class="st20-c' + (d === t0 ? ' t' : '') + '" title="' + esc(fmtShort(d)) + '"><i class="w" style="height:' + (c[0] / mx * 100) + '%"></i><i class="l" style="height:' + (c[1] / mx * 100) + '%"></i></div>'; }).join('') + '</div><div class="st20-ax"><span>' + fmtShort(days[0]) + '</span><span>' + Lx('bugün', 'today') + '</span></div>';
  // oyunlar
  const rows = GAMES.filter(g => GDEF[g[0]]).map(g => { const L = A.filter(a => a.g === g[0] && a.s.played); const n = L.reduce((t, a) => t + a.s.played, 0), w = L.reduce((t, a) => t + a.s.won, 0), lastT = Math.max(0, ...L.map(a => a.s.hist.length ? a.s.hist[a.s.hist.length - 1].t : 0)); return { g, L, n, w, lastT }; }).sort((a, b) => b.n - a.n);
  const gRow = r => '<details class="st20-g" style="--tc:' + (G14_COL[r.g[0]] || 'var(--accent)') + '"><summary><span class="g20-i sm">' + icon(r.g[3]) + '</span><div class="grow"><b>' + esc(tr(r.g[1])) + '</b><small>' + (r.n ? Lx(r.n + ' oyun · %' + Math.round(r.w / r.n * 100) + ' kazanma · son ' + relDay(dayOf(r.lastT)).toLocaleLowerCase(TR), r.n + ' games · ' + Math.round(r.w / r.n * 100) + '% won') : Lx('henüz oynanmadı', 'not played yet')) + '</small></div>' + (r.n ? icon('down', 'sm') : '') + '</summary>' +
    (r.n ? '<div class="st20-lv">' + r.L.sort((a, b) => b.s.played - a.s.played).map(a => '<div><span>' + esc(tr(a.lvName)) + '</span><span>' + a.s.played + '</span><span>%' + Math.round(a.s.won / a.s.played * 100) + '</span><b>' + (a.s.best != null ? esc(g8BestTxt(a.g, a.lv, a.s.best)) : '—') + '</b></div>').join('') + '<button class="btn sm-btn" data-act="st20-play" data-k="' + r.g[0] + '">' + Lx('Oyna', 'Play') + '</button></div>' : '') + '</details>';
  // rekor anları
  const R = (tdGet(G_NS + 'recs', []) || []).slice(0, 8);
  const recH = R.length ? '<div class="card st20-r">' + R.map(x => '<div><span class="dot" style="background:' + (G14_COL[x.g] || 'var(--accent)') + '"></span><span class="grow">' + esc(gName(x.g)) + ' <small>' + esc(gLvName(x.g, x.lv)) + '</small></span><b>' + esc(gFmt(x.g, x.v)) + '</b><small>' + relDay(dayOf(x.t)) + '</small></div>').join('') + '</div>' : '<p class="muted sm">' + Lx('Bir seviyede rekorunu kırınca burada birikir.', 'Your record-breaking moments collect here.') + '</p>';
  const lastH = H.slice(0, 10).map(x => '<div class="st20-h"><span class="dot" style="background:' + (G14_COL[x.g] || 'var(--accent)') + '"></span><span class="grow">' + esc(gName(x.g)) + ' <small>' + esc(tr(x.lvName)) + '</small></span><span class="' + (x.won ? 'ok' : 'no') + '">' + (x.won ? (x.v != null ? esc(gFmt(x.g, x.v)) : '✓') : '✗') + '</span><small>' + relDay(dayOf(x.t)) + '</small></div>').join('');
  const body = '<div class="st20-top"><div><b>' + H.length + '</b><span>' + Lx('toplam oyun', 'total games') + '</span></div><div><b>%' + (H.length ? Math.round(H.filter(x => x.won).length / H.length * 100) : 0) + '</b><span>' + Lx('kazanma', 'won') + '</span></div><div><b>' + gStreak() + '</b><span>' + Lx('gün serisi', 'day streak') + '</span></div><div><b>' + wm + '</b><span>' + Lx('dk · 7 gün', 'min · 7 days') + '</span></div></div>' +
    '<div class="card st20-cc"><div class="st20-cht"><b>' + Lx('Günlere göre', 'By day') + '</b><span class="chips">' + [7, 14, 30].map(n => '<button class="chip sm' + (ST20_R === n ? ' on' : '') + '" data-act="st20-r" data-n="' + n + '">' + Lx(n + ' gün', n + ' d') + '</button>').join('') + '</span></div>' + chart + '<div class="st20-lg"><span><i class="w"></i>' + Lx('kazandı', 'won') + '</span><span><i class="l"></i>' + Lx('kaybetti', 'lost') + '</span><span class="muted">' + Lx('Bu hafta ' + wk.length + ' oyun, ' + wkW + ' galibiyet', 'This week ' + wk.length + ' games, ' + wkW + ' wins') + '</span></div></div>' +
    '<div class="card st20-set"><div class="set-row"><div class="grow"><div>' + Lx('Haftalık hedef', 'Weekly goal') + '</div><div class="sub">' + Lx(G.won + '/' + goal + ' galibiyet', G.won + '/' + goal + ' wins') + '</div></div><span class="chips">' + [3, 5, 10, 20].map(n => '<button class="chip sm' + (goal === n ? ' on' : '') + '" data-act="st20-goal" data-n="' + n + '">' + n + '</button>').join('') + '</span></div>' +
    '<div class="set-row"><div class="grow"><div>' + Lx('Günlük süre sınırı', 'Daily time limit') + '</div><div class="sub">' + Lx('bugün ' + tm + ' dk oynadın', tm + ' min today') + '</div></div><span class="chips">' + [0, 15, 30, 60].map(n => '<button class="chip sm' + (lim === n ? ' on' : '') + '" data-act="st20-lim" data-n="' + n + '">' + (n ? n + Lx(' dk', 'm') : Lx('yok', 'off')) + '</button>').join('') + '</span></div></div>' +
    '<div class="set-sub">' + Lx('Oyunlar', 'Games') + '</div><div class="card st20-gs">' + rows.map(gRow).join('') + '</div>' +
    '<div class="set-sub">' + Lx('Rekor anların', 'Record moments') + '</div>' + recH +
    (lastH ? '<div class="set-sub">' + Lx('Son oyunlar', 'Recent games') + '</div><div class="card st20-hs">' + lastH + '</div>' : '');
  openSheet(sheetHead(Lx('Oyun istatistikleri', 'Game stats')) + '<div class="sheet-body st20">' + body + '</div>');
};
Object.assign(ACTIONS, {
  'st20-r': el => { ST20_R = +el.dataset.n; openGStats(); },
  'st20-goal': async el => { const st = settings(); st.gw19 = +el.dataset.n; await save(st, { silent: true }); openGStats(); },
  'st20-lim': async el => { const st = settings(); st.gLimit = +el.dataset.n; await save(st, { silent: true }); openGStats(); },
  'st20-play': el => { closeSheet(); setTimeout(() => ACTIONS['game-open']({ dataset: { k: el.dataset.k } }), 80); },
  'rk19': () => openGStats()
});

/* ===================== Oyunlar: rekor anları, nasıl oynanır ===================== */
(function () {
  const gr = gRec;
  window.gRec = function (g, lv, r) {
    let b0 = null; try { b0 = gS(g, lv).best; } catch (e) { /* yok */ }
    const out = gr.apply(this, arguments);
    try { const b1 = gS(g, lv).best; if (r && r.won && b1 != null && b1 !== b0 && r.v === b1) { const L = (tdGet(G_NS + 'recs', []) || []).slice(); L.unshift({ g, lv, v: b1, t: Date.now() }); tdSet(G_NS + 'recs', L.slice(0, 30)); } } catch (e) { /* yok */ }
    return out;
  };
})();
const HOW20 = {
  mines: 'Kareleri aç; açılan sayı çevresindeki 8 karede kaç mayın olduğunu söyler. Mayın olduğunu düşündüğün yere bayrak koy (basılı tut). Mayınsız bütün kareleri açınca kazanırsın. İlk dokunuş hep güvenli; tahminsiz tahta açıkken her adım mantıkla bulunur.',
  sudoku: 'Her satır, sütun ve kutuda her rakam bir kez olur (6×6’da 1–6, 9×9’da 1–9). Bir kareye dokun, alttan rakam seç. “Not” ile küçük adaylar yazabilirsin.',
  wordtr: 'Gizli kelimeyi tahmin et. Yeşil: harf doğru yerde. Sarı: harf kelimede var ama başka yerde. Gri: harf yok. Her seviyenin her gün kendi kelimesi var; Serbest’te istediğin kadar oynarsın.',
  worden: 'İngilizce kelime oyunu. Yeşil doğru yer, sarı başka yer, gri yok. Her seviyenin günlük kelimesi ayrıdır.',
  bkbi: 'Kelime turunda verilen harflerle en uzun kelimeyi yaz (joker bir harfin yerine geçer). İşlem turunda sayıları dört işlemle birleştirip hedefe en yakın sonucu bul. Tam sonuç her zaman mümkün olmayabilir.',
  nono: 'Satır ve sütun başındaki sayılar o hatta art arda boyanacak kare gruplarını söyler (sırasıyla, aralarında en az bir boşlukla). Boya ve çarpı modlarıyla resmi ortaya çıkar.',
  hunt: 'Harflere sürükleyerek ya da sırayla dokunarak komşu harflerden kelime kur. Uzun kelime daha çok puan. Süre bitmeden olabildiğince çok kelime bul.',
  code: 'Gizli renk dizisini bul. Her denemeden sonra ● doğru renk doğru yerde, ○ doğru renk yanlış yerde demektir. Haklarını bitirmeden kodu çöz.',
  takuzu: 'Her kareyi ● ya da ■ yap. Yan yana ya da alt alta üç aynı şekil olmaz. Her satır ve sütunda iki şekil eşit sayıda olur. İki satır (ya da iki sütun) birebir aynı olamaz. Tahmin gerekmez; her adım kurallardan çıkar.',
  memory: 'Kartları ikişer ikişer çevir. Aynı resimse açık kalır, değilse kapanır. Bütün eşleri en az hamlede ve en kısa sürede bul. Zor seviyede kartlar birbirine benzer ve hamle sınırı vardır.'
};
ACTIONS['how20'] = el => { const g = el.dataset.g, t = HOW20[g]; if (!t) return; const box = el.parentNode.querySelector('.how20'); if (box) { box.remove(); return; } el.insertAdjacentHTML('afterend', '<div class="card how20"><b>' + esc(gName(g)) + '</b><p>' + esc(t) + '</p></div>'); };

/* ===================== Bugün: yarını planla, iş paketleri; akşam satır hatırlatması ===================== */
function ym20Open() {
  const t0 = today(), tm = addDays(t0, 1), L = list('task').filter(t => !t.done && (!t.due || t.due <= t0)).sort(taskSort).slice(0, 30), N = list('task').filter(t => !t.done && t.due === tm);
  S.ym20 = new Set();
  openSheet(sheetHead(Lx('Yarını planla', 'Plan tomorrow')) + '<div class="sheet-body"><p class="muted sm" style="margin-top:0">' + Lx('Yarın ' + (N.length ? N.length + ' işin zaten var. ' : 'henüz işin yok. ') + 'Aşağıdan yarına almak istediklerine dokun.', 'Tap what you want to move to tomorrow.') + '</p>' +
    (L.length ? '<div class="card">' + L.map(t => '<button class="ym20 tr19" data-act="ym20-t" data-id="' + t.id + '"><span class="ym20-c">' + icon('check', 'sm') + '</span><div class="grow"><b class="u">' + esc(t.title) + '</b><small>' + (t.due ? (t.due < t0 ? Lx('gecikmiş · ', 'overdue · ') : Lx('bugün · ', 'today · ')) + fmtShort(t.due) : Lx('tarihsiz', 'no date')) + '</small></div></button>').join('') + '</div>' : '<div class="empty">' + Lx('Taşınacak iş yok', 'Nothing to move') + '</div>') +
    '<div class="tool-actions"><button class="btn primary" data-act="ym20-go">' + Lx('Yarına al', 'Move to tomorrow') + '</button></div></div>');
}
Object.assign(ACTIONS, {
  'ym20': () => ym20Open(),
  'ym20-t': el => { const id = el.dataset.id; if (S.ym20.has(id)) S.ym20.delete(id); else S.ym20.add(id); el.classList.toggle('on', S.ym20.has(id)); const b = $('[data-act="ym20-go"]'); if (b) b.textContent = Lx('Yarına al', 'Move') + (S.ym20.size ? ' (' + S.ym20.size + ')' : ''); },
  'ym20-go': async () => { const tm = addDays(today(), 1), L = [...(S.ym20 || [])].map(id => S.items.get(id)).filter(Boolean); if (!L.length) return toast(Lx('Önce iş seç', 'Pick tasks first')); const before = L.map(t => [t, t.due]); for (const t of L) { t.due = tm; await save(t, { silent: true }); if (typeof Cal !== 'undefined') Cal.upsertTask(t); } closeSheet(); render(); toast(Lx(L.length + ' iş yarına alındı', L.length + ' moved'), { label: Lx('Geri al', 'Undo'), fn: async () => { for (const [t, d] of before) { t.due = d; await save(t, { silent: true }); } render(); } }); }
});
const pk20 = () => (tdGet('packs', []) || []).filter(p => p && p.n);
function pk20Open() {
  const P = pk20();
  openSheet(sheetHead(Lx('İş paketleri', 'Task packs')) + '<div class="sheet-body"><p class="muted sm" style="margin-top:0">' + Lx('Sık yaptığın iş listelerini paket olarak sakla (sabah düzeni, yolculuk öncesi, haftalık temizlik…). Tek dokunuşla hepsi bugüne eklenir.', 'Save task lists you repeat; add them all for today in one tap.') + '</p>' +
    (P.length ? P.map((p, i) => '<div class="card pk20"><div class="pk20-h"><b class="u">' + esc(p.n) + '</b><small>' + p.items.length + Lx(' iş', ' tasks') + '</small><button class="btn sm-btn primary" data-act="pk20-go" data-i="' + i + '">' + Lx('Bugüne ekle', 'Add today') + '</button><button class="icon-btn" data-act="pk20-x" data-i="' + i + '" aria-label="Sil">' + icon('trash', 'sm') + '</button></div><p class="muted sm u">' + esc(p.items.join(' · ')) + '</p></div>').join('') : '') +
    '<div class="card pk20-new"><input class="input" id="pk20N" maxlength="40" placeholder="' + esc(Lx('Paket adı: Sabah düzeni', 'Pack name')) + '"><textarea class="input" id="pk20I" rows="4" placeholder="' + esc(Lx('Her satıra bir iş:\nYatağı topla\nİlaçları al\nSu iç', 'One task per line')) + '"></textarea><button class="btn block" data-act="pk20-add">＋ ' + Lx('Paketi kaydet', 'Save pack') + '</button></div></div>');
}
Object.assign(ACTIONS, {
  'pk20': () => pk20Open(),
  'pk20-add': () => { const n = (($('#pk20N') || {}).value || '').trim(), items = (($('#pk20I') || {}).value || '').split('\n').map(x => x.trim()).filter(Boolean).slice(0, 30); if (!n || !items.length) return toast(Lx('Ad ve en az bir iş yaz', 'Name and at least one task')); tdSet('packs', pk20().filter(p => p.n !== n).concat({ n, items }).slice(-12)); pk20Open(); },
  'pk20-x': el => { const P = pk20().slice(); const p = P[+el.dataset.i]; if (!p || !ask(Lx('“' + p.n + '” paketi silinsin mi? (Eklenmiş işler kalır.)', 'Delete this pack?'))) return; P.splice(+el.dataset.i, 1); tdSet('packs', P); pk20Open(); },
  'pk20-go': async el => { const p = pk20()[+el.dataset.i]; if (!p) return; const ids = []; for (const t of p.items) { const o = { id: uid(), type: 'task', title: t, notes: '', due: today(), time: null, priority: 0, repeat: 'none', tags: [], done: false }; await save(o, { silent: true }); ids.push(o.id); } closeSheet(); S.tab = 'today'; render(); toast(Lx('📦 ' + ids.length + ' iş bugüne eklendi', ids.length + ' tasks added'), { label: Lx('Geri al', 'Undo'), fn: async () => { for (const id of ids) { const o = S.items.get(id); if (o) await remove(o, { silent: true }); } render(); } }); }
});
(function () {
  const vt = viewToday;
  window.viewToday = function () {
    let h = vt.apply(this, arguments); const hr = new Date().getHours(), add = [];
    if (hr >= 17) add.push('<button class="tl19" data-act="ym20">🗓 ' + Lx('Yarını planla', 'Plan tomorrow') + '</button>');
    if (hr >= 21 && typeof lineGet === 'function' && !lineGet(today())) add.push('<button class="tl19" data-act="ln20">✍️ ' + Lx('Bugüne bir satır yaz', 'Write today’s line') + '</button>');
    if (!add.length) return h;
    if (h.indexOf('<div class="tl19-w">') >= 0) return h.replace('<div class="tl19-w">', '<div class="tl19-w">' + add.join(''));
    const k = h.indexOf('<div class="t4-head"'); return k < 0 ? h : h.slice(0, k) + '<div class="tl19-w">' + add.join('') + '</div>' + h.slice(k);
  };
})();
QA16.today.push(['plan', '🗓', 'Yarını planla', () => ym20Open()], ['pack', '📦', 'İş paketleri', () => pk20Open()]);

/* ===================== Ajanda: günü taşı, gün notu ===================== */
function mv20Open() {
  const src = S.calSel || today(), L = list('task').filter(t => !t.done && t.due === src);
  if (!L.length) return toast(Lx(fmtShort(src) + ' gününde bitmemiş görev yok', 'No open tasks on ' + fmtShort(src)));
  const days = Array.from({ length: 7 }, (_, i) => addDays(src, i + 1));
  openSheet(sheetHead(Lx('Günü taşı', 'Move day')) + '<div class="sheet-body"><p class="muted sm" style="margin-top:0">' + Lx(relDay(src) + ' gününün bitmemiş ' + L.length + ' görevi seçtiğin güne taşınır. Etkinliklere dokunulmaz.', L.length + ' open tasks will move.') + '</p><div class="card sch19">' + L.map(t => '<div class="sch19-r"><b>' + (t.time || '—') + '</b><span class="u">' + esc(t.title) + '</span></div>').join('') + '</div><div class="chips">' + days.map(d => '<button class="chip" data-act="mv20-go" data-s="' + src + '" data-d="' + d + '">' + relDay(d) + '</button>').join('') + '<button class="chip" data-act="mv20-go" data-s="' + src + '" data-d="">' + Lx('Tarihsiz', 'No date') + '</button></div></div>');
}
ACTIONS['mv20-go'] = async el => {
  const src = el.dataset.s, dst = el.dataset.d || null, L = list('task').filter(t => !t.done && t.due === src), before = L.map(t => [t, t.due]);
  for (const t of L) { t.due = dst; await save(t, { silent: true }); if (typeof Cal !== 'undefined') Cal.upsertTask(t); }
  closeSheet(); render(); toast(Lx(L.length + ' görev taşındı', L.length + ' moved'), { label: Lx('Geri al', 'Undo'), fn: async () => { for (const [t, d] of before) { t.due = d; await save(t, { silent: true }); if (typeof Cal !== 'undefined') Cal.upsertTask(t); } render(); } });
};
const dn20 = d => (tdGet('dn20.' + d, '') || '').trim();
function dn20Open(d0) {
  const d = d0 || S.calSel || today();
  openSheet(sheetHead(Lx('Gün notu', 'Day note')) + '<div class="sheet-body"><p class="muted sm" style="margin-top:0">' + Lx('Güne kısa bir not iliştir: “İzinliyim”, “Annemlerdeyim”, “Ev taşınıyor”… Ajanda’da gün başlığının altında görünür.', 'A short note shown under the day in the agenda.') + '</p><input type="date" class="input" id="dn20D" value="' + d + '"><input class="input" id="dn20T" maxlength="80" value="' + esc(dn20(d)) + '" placeholder="' + esc(Lx('Not', 'Note')) + '"><div class="tool-actions">' + (dn20(d) ? '<button class="btn" data-act="dn20-x">' + Lx('Sil', 'Delete') + '</button>' : '') + '<button class="btn primary" data-act="dn20-ok">' + Lx('Kaydet', 'Save') + '</button></div></div>');
}
Object.assign(ACTIONS, {
  'mv20': () => mv20Open(), 'dn20': el => dn20Open(el && el.dataset && el.dataset.d),
  'dn20-ok': () => { const d = ($('#dn20D') || {}).value, t = (($('#dn20T') || {}).value || '').trim(); if (!d) return; if (t) tdSet('dn20.' + d, t); else tdDelPrefix('dn20.' + d); closeSheet(); render(); },
  'dn20-x': () => { const d = ($('#dn20D') || {}).value; if (d) tdDelPrefix('dn20.' + d); closeSheet(); render(); }
});
document.addEventListener('change', e => { if (e.target.id !== 'dn20D') return; const t = $('#dn20T'); if (t) t.value = dn20(e.target.value); });
(function () { const dh = agDayHead; window.agDayHead = function (d) { const h = dh.apply(this, arguments), n = dn20(d); return n ? h + '<button class="dn20" data-act="dn20" data-d="' + d + '">📌 <span class="u">' + esc(n) + '</span></button>' : h; }; })();
QA16.agenda.push(['move', '➡️', 'Günü taşı', () => mv20Open()], ['dnote', '📌', 'Gün notu', () => dn20Open()]);

/* ===================== Ufuk: bir anı; (Bugün'deki akşam hatırlatması yukarıda) ===================== */
ACTIONS['ln20'] = () => { S.tab = 'pencere'; render(); setTimeout(() => { const c = $('.pen-c.line') || $('[data-pen="line"]'); if (c) c.scrollIntoView({ block: 'start', behavior: 'smooth' }); const i = c && c.querySelector('input,textarea'); if (i) i.focus(); }, 120); };
function an20() {
  const lim = addDays(today(), -7), D = []; S.items.forEach(it => { if (it.type === 'tooldata' && !it.deleted && /^pen\.line\.\d{4}-\d\d-\d\d$/.test(String(it.key))) { const d = String(it.key).slice(9); if (d <= lim && lineGet(d)) D.push(d); } });
  if (!D.length) return toast(Lx('Bir haftadan eski satırın olunca burada anılar çıkar', 'Memories appear once you have lines older than a week'));
  const d = D[Math.floor(Math.random() * D.length)];
  openSheet(sheetHead(Lx('Bir anı', 'A memory')) + '<div class="sheet-body"><div class="card an20"><small>' + fmtLong(d) + ' ' + d.slice(0, 4) + ' · ' + Lx(daysBetween(d, today()) + ' gün önce', daysBetween(d, today()) + ' days ago') + '</small><p class="u">“' + esc(lineGet(d)) + '”</p></div><div class="tool-actions"><button class="btn" data-act="an20">🎲 ' + Lx('Başka bir anı', 'Another') + '</button></div></div>');
}
ACTIONS['an20'] = () => an20();
(function () { const lv = PEN_VIEW.line; PEN_VIEW.line = function () { const h = lv.apply(this, arguments); return h.replace(/<\/section>\s*$/, '<button class="link sm an20-l" data-act="an20">🎲 ' + Lx('Bir anı', 'A memory') + '</button></section>'); }; })();

/* ===================== Bilgi: bul ve değiştir, listede bitenler ===================== */
(function () {
  const on = openNote;
  window.openNote = function (n) {
    const r = on.apply(this, arguments), m = $('#noteMore'), d = S.noteEd && S.noteEd.d; if (!m || !d || m.querySelector('[data-act="fr20"]')) return r;
    if (d.kind === 'list') m.insertAdjacentHTML('beforeend', '<button class="btn sm-btn" data-act="ls20" data-m="end">⤓ <span>' + Lx('Bitenleri sona al', 'Done to bottom') + '</span></button><button class="btn sm-btn" data-act="ls20" data-m="del">✓ <span>' + Lx('Bitenleri temizle', 'Clear done') + '</span></button>');
    else if (d.kind !== 'ink') m.insertAdjacentHTML('beforeend', '<button class="btn sm-btn" data-act="fr20">🔎 <span>' + Lx('Bul ve değiştir', 'Find & replace') + '</span></button>');
    return r;
  };
})();
Object.assign(ACTIONS, {
  'fr20': () => { if ($('#fr20')) { $('#fr20').remove(); return; } const b = $('#noteBody'); if (!b) return; b.insertAdjacentHTML('beforebegin', '<div class="fr20" id="fr20"><input class="input slim" id="fr20A" placeholder="' + esc(Lx('Bul', 'Find')) + '"><input class="input slim" id="fr20B" placeholder="' + esc(Lx('Yerine', 'Replace with')) + '"><button class="btn sm-btn primary" data-act="fr20-go">' + Lx('Değiştir', 'Replace') + '</button></div>'); const m = $('#noteMore'); if (m) m.classList.add('hide'); setTimeout(() => $('#fr20A').focus(), 50); },
  'fr20-go': () => { const b = $('#noteBody'), a = ($('#fr20A') || {}).value || '', c = ($('#fr20B') || {}).value || ''; if (!b || !a) return; const parts = b.value.split(a), n = parts.length - 1; if (!n) return toast(Lx('Bulunamadı', 'Not found')); b.value = parts.join(c); b.dispatchEvent(new Event('input', { bubbles: true })); toast(Lx(n + ' yer değişti', n + ' replaced')); },
  'ls20': async el => {
    const E = S.noteEd; if (!E || E.d.kind !== 'list') return; const d = E.d, it = d.items || [], dn = it.filter(i => i.done);
    if (!dn.length) return toast(Lx('Biten madde yok', 'Nothing done'));
    if (el.dataset.m === 'del') { if (!ask(Lx(dn.length + ' biten madde silinsin mi?', 'Delete ' + dn.length + ' done items?'))) return; d.items = it.filter(i => !i.done); } else d.items = it.filter(i => !i.done).concat(dn);
    E.saved = true; await save(d, { silent: true }); const id = d.id; closeSheet(); setTimeout(() => openNote(S.items.get(id)), 80);
  }
});

/* ===================== Posta: maildeki bağlantılar, sessiz saatlerde bildirim yok ===================== */
(function () {
  const om = openMail;
  window.openMail = async function (id) { const r = await om.apply(this, arguments), box = $('#sheetRoot .mail-acts'); if (box && !box.querySelector('[data-act="lk20"]')) box.insertAdjacentHTML('beforeend', '<button class="mact" data-act="lk20">🔗<span>' + Lx('Bağlantılar', 'Links') + '</span></button>'); return r; };
  if (typeof gmNotify === 'function') { const gn = gmNotify; window.gmNotify = function () { if (typeof qh19Now === 'function' && qh19Now()) return; return gn.apply(this, arguments); }; }
})();
ACTIONS['lk20'] = () => {
  const b = $('#gmBody'); if (!b) return; const seen = new Set(), L = [];
  b.querySelectorAll('a[href]').forEach(a => { const u = a.getAttribute('href') || ''; if (!/^https?:\/\//i.test(u) || seen.has(u)) return; seen.add(u); let host = ''; try { host = new URL(u).hostname.replace(/^www\./, ''); } catch (e) { return; } L.push([(a.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 70) || host, host, u]); });
  const old = $('#lk20'); if (old) { old.remove(); return; }
  b.insertAdjacentHTML('beforebegin', '<div class="card lk20" id="lk20">' + (L.length ? L.slice(0, 40).map(x => '<a class="tr19" href="' + esc(x[2]) + '" target="_blank" rel="noopener noreferrer"><div class="grow"><b class="u">' + esc(x[0]) + '</b><small>' + esc(x[1]) + '</small></div>' + icon('right', 'sm') + '</a>').join('') : '<div class="empty">' + Lx('Bu mailde bağlantı yok', 'No links in this email') + '</div>') + '</div>');
};

/* ===================== Araçlar (hızlı hesap): sayı listesi özeti, rastgele ===================== */
function nl20(q) {
  const m = /^(ort|ortalama|toplam|özet|ozet|avg|sum)\s+(.+)$/i.exec(String(q).trim()); if (!m) return null;
  const N = m[2].split(/[\s;]+|,\s+/).map(x => parseFloat(x.replace(/\.(?=\d{3}(\D|$))/g, '').replace(',', '.'))).filter(x => !isNaN(x)); if (N.length < 2) return null;
  const s = N.reduce((a, b) => a + b, 0), f = x => x.toLocaleString(TR, { maximumFractionDigits: 2 }), so = N.slice().sort((a, b) => a - b), md = so.length % 2 ? so[(so.length - 1) / 2] : (so[so.length / 2 - 1] + so[so.length / 2]) / 2;
  return Lx('ortalama ' + f(s / N.length) + ' · toplam ' + f(s) + ' · orta değer ' + f(md) + ' · en küçük ' + f(so[0]) + ' · en büyük ' + f(so[so.length - 1]) + ' · ' + N.length + ' sayı', 'avg ' + f(s / N.length) + ' · sum ' + f(s) + ' · median ' + f(md) + ' · min ' + f(so[0]) + ' · max ' + f(so[so.length - 1]));
}
function rn20(q) {
  q = lower(String(q).trim()); const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1)); let m;
  if ((m = /^(?:rastgele|random|sayı seç)\s+(-?\d+)\s*[-–]\s*(-?\d+)$/.exec(q))) { const a = Math.min(+m[1], +m[2]), b = Math.max(+m[1], +m[2]); return '🎲 ' + R(a, b) + Lx(' (' + a + '–' + b + ' arası)', ' (' + a + '–' + b + ')'); }
  if ((m = /^(\d)?\s*zar$/.exec(q))) { const n = Math.min(9, +(m[1] || 1)), D = Array.from({ length: n }, () => R(1, 6)); return '🎲 ' + D.join(' + ') + (n > 1 ? ' = ' + D.reduce((a, b) => a + b, 0) : ''); }
  if (/^(yazı tura|yazı mı tura mı|yazi tura|coin)$/.test(q)) return Math.random() < 0.5 ? Lx('🪙 Yazı', '🪙 Heads') : Lx('🪙 Tura', '🪙 Tails');
  return null;
}
const qc20 = q => nl20(q) || rn20(q);
(function () {
  const qc = qc16Calc; window.qc16Calc = function (q) { const r = qc20(q); return r ? r : qc.apply(this, arguments); };
  const gs = gsearchResults; window.gsearchResults = function (q) { const r = qc20(q); if (!r) return gs.apply(this, arguments); return '<div class="card g13-calc"><span class="muted sm">' + esc(q) + ' =</span><b>' + esc(r) + '</b><button class="btn" data-act="g13-copy" data-v="' + esc(r) + '">' + Lx('Kopyala', 'Copy') + '</button></div>'; };
})();

/* ===================== Menü: haftanın özeti, hızlı hatırlatma ===================== */
function wk20() {
  const t0 = today(), a = parseYmd(addDays(t0, -dow(t0))).getTime(); let done = 0, notes = 0;
  list('task').forEach(t => { if (t.done && (t.doneAt || 0) >= a) done++; }); list('note').forEach(n => { if ((n.created || 0) >= a) notes++; });
  let games = 0; try { g8AllStats().forEach(x => x.s.hist.forEach(h => { if (h.t >= a) games++; })); } catch (e) { /* yok */ }
  let foc = 0; try { const F = tdGet('focusLog', {}) || {}; for (let d = addDays(t0, -dow(t0)); d <= t0; d = addDays(d, 1)) foc += ((F[d] || {}).m || 0); } catch (e) { /* yok */ }
  return Lx('Bu hafta: ' + done + ' iş bitti · ' + notes + ' yeni not · ' + games + ' oyun' + (foc ? ' · ' + fmtM(foc).trim() + ' odak' : ''), 'This week: ' + done + ' done · ' + notes + ' notes · ' + games + ' games');
}
(function () {
  const vm = viewMenu;
  window.viewMenu = function () { const h = vm.apply(this, arguments); return h.replace(/(<div class="mn19">)/, '<div class="wk20" data-act="weekly">📊 ' + esc(wk20()) + '</div>$1').replace('<button class="chip sm" data-act="rn19">', '<button class="chip sm" data-act="hr20">⏰ ' + Lx('Hatırlat', 'Remind me') + '</button><button class="chip sm" data-act="rn19">'); };
})();
function hr20Open() {
  openSheet(sheetHead(Lx('Hızlı hatırlatma', 'Quick reminder')) + '<div class="sheet-body"><input class="input big" id="hr20T" maxlength="120" placeholder="' + esc(Lx('Neyi hatırlatayım? (çamaşırı as, fırını kapat…)', 'What should I remind you of?')) + '"><div class="chips" style="margin-top:10px">' + [[10, '10 dk'], [20, '20 dk'], [30, '30 dk'], [60, '1 sa'], [120, '2 sa'], [240, '4 sa']].map(x => '<button class="chip" data-act="hr20-go" data-m="' + x[0] + '">' + Lx(x[1], x[1].replace('dk', 'min').replace('sa', 'h')) + '</button>').join('') + '</div><p class="muted sm">' + Lx('Bugüne saatli bir görev açılır ve zamanında hatırlatılır (uygulama açıkken; Google Takvim bağlıysa kapalıyken de).', 'Creates a timed task for today with a reminder.') + '</p></div>');
  setTimeout(() => { const i = $('#hr20T'); if (i) i.focus(); }, 80);
}
ACTIONS['hr20'] = () => hr20Open();
ACTIONS['hr20-go'] = async el => {
  const t = (($('#hr20T') || {}).value || '').trim(); if (!t) { const i = $('#hr20T'); if (i) { i.classList.add('err'); i.focus(); } return; }
  const at = new Date(Date.now() + +el.dataset.m * 60000); if (ymd(at) !== today()) return toast(Lx('Bu süre yarına taşıyor; görev olarak ekle', 'That crosses midnight'));
  const o = { id: uid(), type: 'task', title: t, notes: '', due: today(), time: pad(at.getHours()) + ':' + pad(at.getMinutes()), priority: 0, repeat: 'none', tags: [], done: false, remind: [0] };
  await save(o, { silent: true }); if (typeof Cal !== 'undefined') Cal.upsertTask(o); closeSheet(); render(); toast('⏰ ' + Lx(o.time + '’te hatırlatırım', 'I’ll remind you at ' + o.time));
};

/* ===================== Ayarlar: son değiştirdiklerin, kalın yazı ===================== */
const SET20_L = { theme: 'Mod', themeId: 'Renkler', fs: 'Yazı boyutu', font: 'Yazı tipi', name: 'Adın', lang: 'Dil', startTab: 'Açılış sayfası', mute: 'Sessiz mod', qh19: 'Sessiz saatler', hc19: 'Yüksek kontrast', big19: 'Büyük dokunma alanları', bold20: 'Kalın yazı', calm: 'Sade hareket', radius: 'Köşeler', accentCustom: 'Vurgu rengi', autoDark: 'Otomatik koyu mod', titles: 'Bölüm adları', titleStyle: 'Ad stili', gLimit: 'Günlük oyun süresi', gw19: 'Haftalık oyun hedefi', hideDone: 'Bitenleri gizle', top319: 'Sadece 3', bed19: 'Yatma saati', nav5: 'Alt menü', today: 'Bugün ekranı', morning: 'Sabah özeti', gmail: 'Gmail', pen: 'Ufuk bölümleri', qa16: 'Hızlı şerit', qa16off: 'Hızlı şerit', gameHide: 'Gizlenen oyunlar', gameFav: 'Öne alınan oyunlar', toolHide: 'Gizlenen araçlar', menuHide: 'Gizlenen menü satırları', density: 'Satır aralığı', cards: 'Alanlar', agenda: 'Ajanda', alerts: 'Uyarılar', wx: 'Hava durumu', wxLoc: 'Konum', remindSound: 'Hatırlatma sesi', gAuto: 'Google oturumu', headFont: 'Başlık yazı tipi', secMode: 'Bölüm rengi' };
function set20Recent() {
  const st = settings(), F = st._ft || {}, B = {};
  Object.keys(F).forEach(k => { const top = k.split('\u0001')[0]; if (!SET20_L[top]) return; B[top] = Math.max(B[top] || 0, F[k] || 0); });
  return Object.entries(B).sort((a, b) => b[1] - a[1]).slice(0, 8);
}
(function () {
  const at = applyTheme; window.applyTheme = function () { const r = at.apply(this, arguments); document.documentElement.toggleAttribute('data-bold', !!settings().bold20); return r; };
  const vs = viewSettings;
  window.viewSettings = function () {
    const h = vs.apply(this, arguments); if (S.tab !== 'settings' || (S.setQ || '').trim().length >= 2) return h;
    const sub = lsGet('pusula.setSub', 'look'), k = h.lastIndexOf('</div>'), st = settings();
    if (sub === 'look') return h.slice(0, k) + '<div class="set-row"><div class="grow"><div>' + Lx('Kalın yazı', 'Bold text') + '</div><div class="sub">' + Lx('Bütün yazılar bir kademe kalınlaşır, küçük yazılar daha kolay okunur', 'All text one step bolder') + '</div></div><button class="switch ' + (st.bold20 ? 'on' : '') + '" data-act="bold20" role="switch" aria-checked="' + !!st.bold20 + '"><i></i></button></div>' + h.slice(k);
    if (sub === 'adv') { const R = set20Recent(); return R.length ? h.slice(0, k) + '<div class="set-sub">' + Lx('Son değiştirdiğin ayarlar', 'Recently changed settings') + '</div><div class="card set20">' + R.map(([key, t]) => '<div class="set20-r"><span>' + esc(tr(SET20_L[key])) + '</span><small>' + new Date(t).toLocaleString(TR, { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }) + '</small></div>').join('') + '</div>' + h.slice(k) : h; }
    return h;
  };
})();
ACTIONS['bold20'] = async () => { const st = settings(); st.bold20 = !st.bold20; await saveSettings(); };

/* ===================== Bu sürümde yeni ===================== */
HIST.unshift(['5.11', 'Oyunlarda yazarken ekranın yenilenir gibi zıplaması düzeldi; oyun salonu, oyun içi istatistik ve genel istatistik sayfası baştan; her sayfaya iki yenilik.']);
NEW54.splice(0, NEW54.length,
  ['🎮', 'Oyunlar', 'Yazarken ve dokunurken tahta artık zıplamıyor. Salon sadeleşti: kısa özet, Günün kartı, sık oyun ızgarası. Oyunun altındaki istatistik tek satır; dokununca ayrıntı. İstatistikler sayfası yenilendi: günlere göre grafik, hedef ve süre sınırı, oyun oyun seviyeler, rekor anların, son oyunlar. Her oyunda “Nasıl oynanır?”.'],
  ['🌅', 'Bugün', 'Yarını planla (akşamları), iş paketleri (sık yaptığın iş listelerini tek dokunuşla ekle).'],
  ['📅', 'Ajanda', 'Günü taşı (bir günün bitmemiş görevlerini başka güne), gün notu (“İzinliyim” gibi).'],
  ['🔭', 'Ufuk', 'Bir anı (eski satırlarından rastgele biri); akşam 21’den sonra satır yazmadıysan Bugün’de hatırlatma.'],
  ['📝', 'Bilgi', 'Bul ve değiştir; liste notunda bitenleri sona al ya da temizle.'],
  ['✉️', 'Posta', 'Maildeki bağlantılar tek listede; sessiz saatlerde mail bildirimi gelmez.'],
  ['🧮', 'Araçlar', 'Hızlı hesapta sayı listesi özeti (“ort 12 15 18”) ve rastgele (“rastgele 1-100”, “2 zar”, “yazı tura”).'],
  ['☰', 'Menü', 'Haftanın özeti satırı, hızlı hatırlatma (“10 dk sonra hatırlat”).'],
  ['⚙️', 'Ayarlar', 'Son değiştirdiğin ayarlar (Diğer), kalın yazı (Görünüm).']);
