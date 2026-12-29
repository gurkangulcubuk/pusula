/* PUSULA 6.1 — oyunlar: ortak puan düzeni, gerçekten fark eden zorluklar, düzelen tahtalar */

/* ===================== 1) Harf değerleri ===================== */
/* Türkçe: uygulamanın kendi sözlüğündeki (46.495 kelime) kullanım sıklığına göre. Az geçen harf daha değerli. İngilizce: bilinen kelime oyunu değerleri. */
const HV22 = { a: 1, e: 1, i: 1, l: 1, k: 1, m: 1, r: 1, t: 1, n: 1, 'ı': 1, s: 2, u: 2, o: 3, d: 3, y: 3, 'ü': 3, z: 3, 'ş': 3, b: 4, c: 4, 'ç': 4, p: 4, h: 5, g: 5, v: 6, f: 6, 'ö': 7, 'ğ': 8, j: 10 };
const HF22 = { a: 12.6, e: 8.7, i: 7.1, l: 7.0, k: 6.6, m: 5.7, r: 5.2, t: 4.8, n: 4.7, 'ı': 4.5, s: 4.0, u: 3.1, o: 2.5, d: 2.4, y: 2.3, 'ü': 2.2, z: 2.2, 'ş': 2.0, b: 1.9, c: 1.6, 'ç': 1.5, p: 1.5, h: 1.3, g: 1.1, v: 1.1, f: 1.0, 'ö': 0.9, 'ğ': 0.6, j: 0.2 };
const HVE22 = { a: 1, b: 3, c: 3, d: 2, e: 1, f: 4, g: 2, h: 4, i: 1, j: 8, k: 5, l: 1, m: 3, n: 1, o: 1, p: 3, q: 10, r: 1, s: 1, t: 1, u: 1, v: 4, w: 4, x: 8, y: 4, z: 10 };
const hv22 = (w, en) => Array.from(w || '').reduce((t, c) => t + ((en ? HVE22 : HV22)[c] || 0), 0);
const hl22 = n => n <= 3 ? 1 : n === 4 ? 1.5 : n === 5 ? 2 : n === 6 ? 2.5 : n === 7 ? 3 : 4; // uzunluk katsayısı
function harf22Open() {
  const G = {}; Object.keys(HV22).forEach(c => { (G[HV22[c]] = G[HV22[c]] || []).push(c); });
  openSheet(sheetHead(Lx('Harf değerleri', 'Letter values')) + '<div class="sheet-body hv22"><p class="muted sm" style="margin-top:0">' + Lx('Değerler, uygulamanın 46 bin kelimelik sözlüğünde harfin ne kadar az geçtiğine göre. Kelimenin puanı = harflerin toplamı × uzunluk katsayısı × zorluk.', 'Rarer letters in the dictionary are worth more.') + '</p>' +
    Object.keys(G).map(Number).sort((a, b) => a - b).map(v => '<div class="hv22-r"><b>' + v + '</b><div>' + G[v].map(c => '<span>' + UP(c) + '<small>%' + String(HF22[c]).replace('.', ',') + '</small></span>').join('') + '</div></div>').join('') +
    '<div class="set-sub">' + Lx('Uzunluk katsayısı', 'Length factor') + '</div><div class="hv22-l">' + [3, 4, 5, 6, 7, 8].map(n => '<div><b>×' + String(hl22(n)).replace('.', ',') + '</b><small>' + (n === 8 ? '8+' : n) + Lx(' harf', ' letters') + '</small></div>').join('') + '</div></div>');
}

/* ===================== 2) Ortak puan ===================== */
const ZK22 = { easy: 1, mid: 1.5, normal: 1.5, hard: 2, expert: 3 };
const zk22 = (g, lv) => ZK22[g8Split(g, lv)[1]] || 1;
const n22 = x => String(Math.round(x * 100) / 100).replace('.', isEn() ? '.' : ',');
const clamp22 = (x, a, b) => Math.max(a, Math.min(b, x));
/* taban × zorluk × hız × temizlik. par: o tahta için makul süre (sn) */
function pt22(base, z, secs, par, minus, notes) {
  const sp = par ? clamp22(par / Math.max(1, secs), 0.5, 2) : 1, cl = clamp22(1 - minus, 0.3, 1), rows = [[Lx('Bitirme puanı', 'Finish points'), Math.round(base)], [Lx('Zorluk', 'Difficulty'), '×' + n22(z)]];
  if (par) rows.push([Lx('Hız', 'Speed'), '×' + n22(sp)]); if (cl < 1) rows.push([notes || Lx('Yardım', 'Help'), '×' + n22(cl)]);
  return { p: Math.max(1, Math.round(base * z * sp * cl)), rows };
}
function ms3bv() { // tahtayı bitirmek için gereken en az dokunuş: gerçek zorluk ölçüsü
  const N = MS.cells.length, seen = new Uint8Array(N); let n = 0; const near = msNearF;
  for (let i = 0; i < N; i++) { if (seen[i] || MS.cells[i].m || MS.cells[i].c) continue; n++; const st = [i]; while (st.length) { const j = st.pop(); if (seen[j]) continue; seen[j] = 1; if (!MS.cells[j].c) near(j).forEach(k => { if (!seen[k]) st.push(k); }); } }
  for (let i = 0; i < N; i++) if (!seen[i] && !MS.cells[i].m) n++;
  return n;
}
/* 8.0: bütün oyunlar aynı ölçüde. Taban = Orta seviyede makul dakika × 30. Böylece zor seviye her zaman kolaydan, büyük boy her zaman küçükten fazla kazandırır; dakika başına kazanç oyundan oyuna benzer kalır (yaklaşık 40). */
const PB22 = { sudoku: { 6: 120, 9: 330 }, nono: { 5: 30, 10: 150, 15: 450, 20: 960 }, code: { 4: 75, 5: 120, 6: 165 }, takuzu: { 6: 45, 8: 105, 10: 210, 12: 360 }, memory: { 16: 30, 20: 45, 24: 60, 30: 90 } };
const pb22 = (g, lv) => PB22[g][g8Split(g, lv)[0]] || 100;
const par22 = (g, lv) => { const [t, z] = g8Split(g, lv); return ((PAR25[g] || {})[t] || 180) * (ZK25[z] || 1); };
const CALC22 = {
  mines: (lv, r) => { const b = ms3bv(); if (!r.won) { const op = MS.cells.filter(c => c.o && !c.m).length / Math.max(1, MS.cells.length - MS.n); return { p: Math.round(b * zk22('mines', lv) * op), rows: [[Lx('Açılan alan', 'Opened'), '%' + Math.round(op * 100)]] }; } const f = ({ 8: 45, 10: 75, 12: 120, 16: 210 })[g8Split('mines', lv)[0]] || 75; return pt22((b * 2.8 + f) / 2, zk22('mines', lv), r.v, (b * 5.5 + par22('mines', lv)) / 2, (MS.hits || 0) * 0.25, Lx('Patlayan mayın', 'Mines hit')); },
  sudoku: (lv, r) => !r.won ? null : pt22(pb22('sudoku', lv), zk22('sudoku', lv), r.v, par22('sudoku', lv), SD.hints * 0.1 + SD.mist * 0.04, Lx('Hata ve ipucu', 'Mistakes, hints')),
  word: (lv, r, en) => { const s = WG.s; if (!s) return null; const hv = hv22(s.target, en) * 3; if (!r.won) { const gs = s.guesses.map(x => wScore(x, s.target)), g = Math.max(0, ...gs.map(x => x.filter(y => y === 'g').length)); return g ? { p: g * 3, rows: [[Lx('Bulunan harf', 'Letters found'), g]] } : null; }
    const left = wTries(lv) - s.guesses.length, L = Array.from(s.target).length, z = zk22('wordtr', lv), base = L * 8 + left * 15 + hv, cl = s.hint ? 0.7 : 1; return { p: Math.round(base * z * cl), rows: [[Lx('Kelime', 'Word'), L * 8], [Lx('Kalan hak', 'Tries left'), '+' + left * 15], [Lx('Harf değeri', 'Letter value'), '+' + hv], [Lx('Zorluk', 'Difficulty'), '×' + n22(z)]].concat(cl < 1 ? [[Lx('Harf açtın', 'Hint'), '×0,7']] : []) }; },
  nono: (lv, r) => !r.won ? null : pt22(pb22('nono', lv), zk22('nono', lv), r.v, par22('nono', lv), (NN.hints || 0) * 0.1 + (NN.mist || 0) * 0.05 + (NN.checks || 0) * 0.05, Lx('Hata ve ipucu', 'Mistakes, hints')),
  code: (lv, r) => { const L = CD_LV[lv]; if (!r.won) { const b = Math.max(0, ...CD.rows.map(x => x.b)); return b ? { p: b * 4, rows: [[Lx('Yerinde renk', 'Placed'), b]] } : null; } return pt22(pb22('code', lv) * (0.8 + 0.07 * (L.tries - CD.rows.length)), zk22('code', lv), Math.round((CD.end - CD.start) / 1000), par22('code', lv), 0); },
  takuzu: (lv, r) => !r.won ? null : pt22(pb22('takuzu', lv), zk22('takuzu', lv), r.v, par22('takuzu', lv), TK.hints * 0.1, Lx('İpucu', 'Hints')),
  memory: (lv, r) => { const p = MM.n / 2; if (!r.won) return MM.found.length ? { p: MM.found.length * 2, rows: [[Lx('Bulunan çift', 'Pairs'), MM.found.length / 2]] } : null; const acc = clamp22(p * 1.7 / MM.moves, 0.5, 1.5), z = zk22('memory', lv), sp = clamp22(par22('memory', lv) / Math.max(1, r.v), 0.6, 1.6), B = pb22('memory', lv); return { p: Math.round(B * z * acc * sp), rows: [[Lx('Çiftler', 'Pairs'), B], [Lx('Zorluk', 'Difficulty'), '×' + n22(z)], [Lx('İsabet', 'Accuracy'), '×' + n22(acc)], [Lx('Hız', 'Speed'), '×' + n22(sp)]] }; },
  hunt: (lv, r) => ({ p: r.v || 0, rows: [[Lx('Kelime', 'Words'), HU ? HU.found.length : ''], [Lx('Zorluk (içinde)', 'Difficulty (included)'), '×' + n22(zk22('hunt', lv))]] })
};
CALC22.wordtr = (lv, r) => CALC22.word(lv, r, false); CALC22.worden = (lv, r) => CALC22.word(lv, r, true);
const pg22 = g => Object.assign({ tot: 0, n: 0, best: {}, d: {} }, tdGet(G_NS + 'pt.' + g, null) || {});
function pAdd22(g, lv, p) { // toplam, seviye rekoru, gün gün
  const x = clone(pg22(g)), t0 = today(), prev = x.best[lv]; x.tot += p; x.n++; x.s = x.s || {}; const q = x.s[lv] = x.s[lv] || { t: 0, n: 0 }; q.t += p; q.n++; x.d[t0] = (x.d[t0] || 0) + p; const ks = Object.keys(x.d).sort(); while (ks.length > 60) delete x.d[ks.shift()];
  const rec = prev != null && p > prev; if (prev == null || p > prev) x.best[lv] = p; tdSet(G_NS + 'pt.' + g, x); return rec;
}
const pTot22 = () => GAMES.reduce((t, g) => t + pg22(g[0]).tot, 0);
const pDay22 = d => GAMES.reduce((t, g) => t + (pg22(g[0]).d[d] || 0), 0);
const RANK22 = [[0, 'Çaylak', 'Rookie', '🌱'], [500, 'Meraklı', 'Curious', '🔍'], [1500, 'Oyuncu', 'Player', '🎯'], [4000, 'Kurt', 'Veteran', '🐺'], [9000, 'Usta', 'Master', '🛠'], [18000, 'Üstat', 'Grandmaster', '🎓'], [35000, 'Efsane', 'Legend', '👑']];
function rank22(t) { let i = 0; while (i < RANK22.length - 1 && t >= RANK22[i + 1][0]) i++; const c = RANK22[i], n = RANK22[i + 1]; return { i, name: Lx(c[1], c[2]), e: c[3], next: n, pct: n ? Math.round((t - c[0]) / (n[0] - c[0]) * 100) : 100 }; }
const LAST22 = {}; // oyun → son bitişin puan dökümü
(function () {
  const gr = gRec;
  window.gRec = function (g, lv, r) {
    r = r || {}; const quit = r.x && r.x.quit; let c = null;
    if (g === 'mines' && r.won && MS && MS.hits) r.noBest = true;
    if (!quit && !(r.x && r.x.gave) && g !== 'bkbi') try { c = CALC22[g] ? CALC22[g](lv, r) : null; } catch (e) { console.warn('puan', g, e); }
    if (c) r.x = Object.assign({}, r.x || {}, { p: c.p });
    const t0 = pTot22(), out = gr.call(this, g, lv, r);
    try {
      if (g === 'hunt' || g === 'bkbi') { const s = gS(g, lv); if (s.sv !== 2) { s.sv = 2; tdSet(G_NS + 'st.' + g + '.' + lv, s); } }
      if (c && c.p) { const rec = pAdd22(g, lv, c.p); LAST22[g] = Object.assign({ lv, rec, won: !!r.won }, c); rankUp22(t0); } else LAST22[g] = quit ? null : { lv, p: 0, rows: [], won: !!r.won };
      setTimeout(() => { const e = $('#toolBody .end22'); if (e) e.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); }, 900);
    } catch (e) { console.warn('puan', e); }
    return out;
  };
})();
function rankUp22(t0) { const a = rank22(t0), b = rank22(pTot22()); if (b.i > a.i) setTimeout(() => { toast(b.e + ' ' + Lx('Yeni unvan: ', 'New rank: ') + b.name + '!', null, 6000); if (typeof g8Confetti === 'function') g8Confetti(); }, 1600); }
const DONE22 = { mines: () => MS && MS.ended, sudoku: () => SD && SD.done, wordtr: () => WG.s && WG.s.done, worden: () => WG.s && WG.s.done, nono: () => NN && NN.done, code: () => CD && CD.done, hunt: () => HU && HU.done, takuzu: () => TK && TK.done, memory: () => MM && MM.done };
function end22(g, lv) { // bitiş kartı: puan ve dökümü
  const L = LAST22[g]; if (!L || L.lv !== lv || !DONE22[g] || !DONE22[g]()) return '';
  return '<div class="end22' + (L.won ? ' ok' : '') + '"><div class="end22-p"><b>' + L.p + '</b><span>' + Lx('puan', 'pts') + (L.rec ? ' · 🏆 ' + Lx('puan rekoru', 'best score') : '') + '</span></div><div class="end22-r">' + L.rows.map(x => '<span>' + esc(x[0]) + ' <b>' + esc(String(x[1])) + '</b></span>').join('') + '</div></div>';
}
(function () {
  const gp = gPanel;
  window.gPanel = function (g, lv) {
    const b = pg22(g).best[lv]; let h = gp.apply(this, arguments);
    if (b != null && g !== 'hunt') h = h.replace('<span class="gs20-c">', '<span>⭐ <b>' + b + '</b></span><span class="gs20-c">');
    return end22(g, lv) + h;
  };
})();
/* Kelime Avı ve BKBİ'nin puan ölçüsü değişti: eski rekor "old" alanında saklanır, yeni ölçü sıfırdan başlar (oyun sayısı ve geçmiş kalır) */
function mig22() {
  S.items.forEach(it => { if (it.deleted || it.type !== 'tooldata') return; const m = /^g2\.(st|mo)\.(hunt|bkbi)\.(.+)$/.exec(String(it.key || '')); if (!m) return; const v = tdGet(it.key, null); if (!v || v.sv === 2) return; const x = clone(v);
    if (m[1] === 'st') { if (x.n || x.best != null) x.old = { best: x.best, sum: x.sum, n: x.n }; x.best = null; x.sum = 0; x.n = 0; } else Object.keys(x).forEach(k => { if (x[k] && typeof x[k] === 'object') { x[k].best = null; x[k].sum = 0; x[k].n = 0; } });
    x.sv = 2; tdSet(it.key, x); });
}
document.addEventListener('DOMContentLoaded', () => { const f = () => { if (!S.loaded || !migReady()) return setTimeout(f, 700); try { mig22(); } catch (e) { console.warn('mig22', e); } }; setTimeout(f, 1500); });

/* ===================== 3) Zorluklar ===================== */
const HU22 = { easy: { time: 180, min: 3, z: 'easy' }, normal: { time: 120, min: 3, z: 'normal' }, hard: { time: 90, min: 4, z: 'hard' } };
const SH22 = { easy: 2, mid: 1, hard: 0, expert: 0 }; // Mayın: can sayısı
const NNCHK22 = 3, TKH22 = { easy: 99, mid: 3 };
G8.mines.tip = [['8', '8×8'], ['10', '10×10'], ['12', '12×12'], ['16', '12×20']];
G8.mines.d = (t, z) => { const w = t === '16' ? 12 : +t, h = t === '16' ? 20 : +t, n = Math.round(w * h * MINE_D[z]); MS_LV[t + '-' + z] = [w, h, n]; return n + Lx(' mayın · ', ' mines · ') + (SH22[z] ? '❤️'.repeat(SH22[z]) + Lx(' ilk ' + (SH22[z] > 1 ? SH22[z] + ' mayın' : 'mayın') + ' affedilir', ' shield') : z === 'hard' ? Lx('can yok', 'no shield') : Lx('can yok, şans gerekebilir', 'no shield, may need luck')); };
G8.sudoku.d = (t, z) => SD8_GIV[t][z] + Lx(' hazır rakam · ', ' givens · ') + ({ easy: Lx('hatalar kırmızı, notları doldurabilirsin', 'mistakes in red, auto-notes'), mid: Lx('hatalar kırmızı', 'mistakes in red'), hard: Lx('hata görünmez, 3 ipucu', 'mistakes hidden, 3 hints'), expert: Lx('basit yolla çözülmez, ipucu yok', 'needs advanced logic, no hints') })[z];
const WP22 = { easy: [0, 0.35], normal: [0.2, 0.7], hard: [0.5, 1], expert: [0.65, 1] }; // cevap havuzu: sıklık sırasındaki dilim
[G8.wordtr, G8.worden].forEach(G => { G.d = (t, z) => { W_TRIES[t + '-' + z] = W8_TRIES[z]; return Lx(W8_TRIES[z] + ' hak · ', W8_TRIES[z] + ' tries · ') + ({ easy: Lx('çok bilinen kelimeler, 1 harf açabilirsin', 'common words, one hint'), normal: Lx('günlük kelimeler', 'everyday words'), hard: Lx('az geçen kelimeler, bulunan harf zorunlu', 'rarer words, must reuse letters'), expert: Lx('en az geçenler, bulunan harf zorunlu', 'rarest words, must reuse letters') })[z]; }; });
G8.bkbi.d = (t, z) => { const P = BK8_Z[z]; BK_LV[t + '-' + z] = Object.assign({ n: +t, z }, P); return P.time + Lx(' sn · ', ' s · ') + ({ easy: Lx('joker, küçük hedef, en uzun kelimenin boyu görünür', 'joker, small target, longest length shown'), normal: Lx('joker, 3 basamaklı hedef', 'joker, 3-digit target'), hard: Lx('joker yok, iki büyük sayı, hedef 400+', 'no joker, two big numbers, target 400+') })[z]; };
G8.nono.d = (t, z) => { NN_LV[t + '-' + z] = Object.assign({ n: +t }, NN8_Z[z]); return ({ easy: Lx('kolay açılan resim, yanlış kare hemen düzelir', 'opens easily, mistakes corrected'), mid: Lx('ipucu var, 3 kontrol hakkı', 'hints, 3 checks'), hard: Lx('zor açılan resim, yardım yok', 'opens slowly, no help') })[z]; };
G8.hunt.d = (t, z) => { const P = HU22[z]; HU_LV[t + '-' + z] = { n: +t, time: P.time, min: P.min, z }; return fmtClock(P.time * 1000) + Lx(' · en az ' + P.min + ' harf · ', ' · min ' + P.min + ' · ') + ({ easy: Lx('bol kelime, 5+ harf +5 sn', 'word-rich board, 5+ letters +5 s'), normal: Lx('normal harfler', 'normal board'), hard: Lx('nadir harfler, yanlış kelime −3 sn', 'rare letters, wrong word −3 s') })[z]; };
const CDC22 = { 4: { easy: 5, normal: 6, hard: 8 }, 5: { easy: 6, normal: 7, hard: 8 }, 6: { easy: 7, normal: 8, hard: 8 } };
const CDT22 = { easy: 10, normal: 9, hard: 7 };
G8.code.d = (t, z) => { const c = CDC22[t][z], tr0 = CDT22[z] + (t === '6' ? 1 : 0); CD_LV[t + '-' + z] = { len: +t, cols: c, rep: z !== 'easy', tries: tr0, z }; return Lx(c + ' renk · ' + tr0 + ' hak · ', c + ' colours · ' + tr0 + ' tries · ') + ({ easy: Lx('tekrar yok, ipucu yuvanın altında', 'no repeats, clue under each slot'), normal: Lx('renk tekrar edebilir', 'repeats allowed'), hard: Lx('renk tekrar eder, az hak', 'repeats, few tries') })[z]; };
G8.takuzu.d = (t, z) => ({ easy: Lx('bol ipucu, hatalar kırmızı', 'many givens, mistakes in red'), mid: Lx('az hazır kare, hatalar kırmızı, 3 ipucu', 'fewer givens, 3 hints'), hard: Lx('en az hazır kare, hata görünmez, ipucu yok', 'fewest givens, no help') })[z];
const mmLim22 = (n, z) => z === 'hard' ? Math.ceil(n / 2 * 2.5) : z === 'normal' ? n * 2 : 0;
G8.memory.d = (t, z) => ({ easy: Lx('başta 4 sn hepsi açık, hamle sınırı yok', 'shown for 4 s, no move limit'), normal: Lx('en çok ' + mmLim22(+t, z) + ' hamle', 'at most ' + mmLim22(+t, z) + ' moves'), hard: Lx('benzer kartlar, ' + mmLim22(+t, z) + ' hamle, kartlar yer değiştirir', 'look-alikes, ' + mmLim22(+t, z) + ' moves, cards swap') })[z];
g8Build();

/* seviye dışarıdan değişmişse (salon, öneri, başka cihaz) ya da eski oyun bitmişse yeni tahta açılır */
(function () {
  const go = ACTIONS['game-open'];
  const saved = g => tdGet(G_NS + (g.startsWith('word') ? 'word.' + g.slice(4) + '.free' : g), null);
  ACTIONS['game-open'] = el => {
    const g = el && el.dataset && el.dataset.k;
    try {
      if (GDEF[g] && g !== 'bkbi' && g !== 'hunt') {
        if (typeof playFlush === 'function') playFlush();
        const t = saved(g), mid = { mines: x => x.started && !x.ended, sudoku: x => !x.done && x.cur && x.cur.some((v, i) => v && !x.puz[i]), nono: x => !x.done && x.grid && x.grid.some(r => r.some(v => v)), code: x => !x.done && x.rows && x.rows.length, wordtr: x => !x.done && x.guesses.length, worden: x => !x.done && x.guesses.length, takuzu: x => x.started && !x.done, memory: x => x.started && !x.done }[g];
        const dead = t && (!mid(t) && (t.lv !== gLv(g) || t.done || t.ended)); const bad = t && g === 'mines' && MS_LV[t.lv] && !mid(t) && t.w !== MS_LV[t.lv][0];
        if (!t || dead || bad) { if (t) tdDelPrefix(G_NS + (g.startsWith('word') ? 'word.' + g.slice(4) + '.free' : g)); if (g === 'mines') MS = null; if (g === 'sudoku') SD = null; if (g === 'nono') NN = null; if (g === 'code') CD = null; if (g === 'takuzu') TK = null; if (g === 'memory') MM = null; }
      }
    } catch (e) { console.warn('ac22', e); }
    return go(el);
  };
})();

/* ----- Mayın: Kolay 2, Orta 1 can ----- */
const mines22Left = () => Math.max(0, (SH22[g8Split('mines', MS.lv)[1]] || 0) - (MS.hits || 0));
(function () {
  const mo = msOpen, mr = minesRender;
  window.msOpen = function (i) {
    const c = MS.cells[i];
    if (c && c.m && !c.o && !c.f && !MS.ended && !MS.first && mines22Left() > 0) { MS.hits = (MS.hits || 0) + 1; c.f = 1; c.hit = 1; if (navigator.vibrate) navigator.vibrate([90, 40, 90]); const l = mines22Left(); toast('💥 ' + Lx('Mayındı! ' + (l ? l + ' canın kaldı' : 'Son canın gitti'), 'Mine! ' + (l ? l + ' shield left' : 'No shields left'))); return; }
    return mo.apply(this, arguments);
  };
  window.minesRender = function () {
    const r = mr.apply(this, arguments), w = $('#msWrap'); if (!w || !MS) return r;
    const tot = SH22[g8Split('mines', MS.lv)[1]] || 0, top = $('.g-top', w); if (tot && top && !$('.hp22', w)) { const l = mines22Left(); $$('.g-score', top).pop().insertAdjacentHTML('afterend', '<div class="g-score hp22" aria-label="' + Lx('Can', 'Shields') + '">' + '❤️'.repeat(l) + '<i>' + '❤️'.repeat(tot - l) + '</i></div>'); }
    $$('.mc', w).forEach((el, i) => { const c = MS.cells[i]; if (c && c.hit) { el.textContent = '✹'; el.classList.add('hit22'); } }); return r;
  };
  const mf = msFlag; window.msFlag = function (i) { if (MS && MS.cells[i] && MS.cells[i].hit) return; return mf.apply(this, arguments); };
})();

/* ----- Sudoku: zorluk mantık düzeyine göre ----- */
function sd22Singles(p, n) { // yalnız "tek aday" ve "tek yer" ile biter mi
  const g = p.slice(), [br, bc] = sd8Dims(n), full = (1 << (n + 1)) - 2, U = [];
  for (let i = 0; i < n; i++) { U.push(Array.from({ length: n }, (_, k) => i * n + k)); U.push(Array.from({ length: n }, (_, k) => k * n + i)); }
  for (let r = 0; r < n; r += br) for (let c = 0; c < n; c += bc) { const u = []; for (let a = 0; a < br; a++) for (let b = 0; b < bc; b++) u.push((r + a) * n + c + b); U.push(u); }
  const at = Array.from({ length: n * n }, () => []); U.forEach((u, k) => u.forEach(i => at[i].push(k)));
  let ch = true;
  while (ch) { ch = false; const um = U.map(u => u.reduce((m, i) => m | (g[i] ? 1 << g[i] : 0), 0)), cand = i => g[i] ? 0 : full & ~(um[at[i][0]] | um[at[i][1]] | um[at[i][2]]);
    const put = (i, b) => { g[i] = 31 - Math.clz32(b); at[i].forEach(k => { um[k] |= b; }); ch = true; };
    for (let i = 0; i < n * n; i++) { const m = cand(i); if (m && !(m & (m - 1))) put(i, m); }
    for (const u of U) for (let v = 1; v <= n; v++) { const b = 1 << v; let c = -1, k = 0; for (const i of u) if (cand(i) & b) { k++; c = i; } if (k === 1) put(c, b); }
  }
  return g.every(v => v);
}
(function () {
  const nw = sdNew;
  window.sdNew = function (lv) {
    if (!GDEF.sudoku.lv.some(x => x[0] === lv)) lv = gLv('sudoku'); const z = g8Split('sudoku', lv)[1], t0 = performance.now(); let best = null;
    for (let k = 0; k < 60; k++) { nw(lv); const e = sd22Singles(SD.puz, SD.n); if (z === 'expert' ? !e : z === 'hard' ? true : e) { best = SD; break; } if (performance.now() - t0 > 1500) break; }
    if (best) SD = best; playSave(G_NS + 'sudoku', sdSnap());
  };
  const hi = ACTIONS['sd-hint'];
  ACTIONS['sd-hint'] = el => { if (SD && sd8Z() === 'hard' && (SD.hints || 0) >= 3) return toast(Lx('Zor’da 3 ipucu hakkın vardı', 'Only 3 hints on Hard')); return hi(el); };
  ACTIONS['sd22-notes'] = () => { if (!SD || SD.done) return; const n = SD.n, [br, bc] = sd8Dims(n); for (let i = 0; i < n * n; i++) { if (SD.cur[i]) continue; let m = (1 << (n + 1)) - 2; const r = (i / n) | 0, c = i % n; for (let k = 0; k < n * n; k++) { const v = SD.cur[k]; if (!v) continue; const rr = (k / n) | 0, cc = k % n; if (rr === r || cc === c || (((rr / br) | 0) === ((r / br) | 0) && ((cc / bc) | 0) === ((c / bc) | 0))) m &= ~(1 << v); } SD.notes[i] = m; } playSave(G_NS + 'sudoku', sdSnap()); sudokuRender(); toast(Lx('Olabilecek rakamlar yazıldı', 'Candidates filled')); };
  const sr = sudokuRender;
  window.sudokuRender = function () { const r = sr.apply(this, arguments), b = $('#sdWrap [data-act="sd-hint"]'); if (b && SD) { if (sd8Z() === 'hard') b.innerHTML = '<span>' + Lx('İpucu ', 'Hint ') + Math.max(0, 3 - (SD.hints || 0)) + '</span>'; if (sd8Z() === 'easy' && !SD.done) b.insertAdjacentHTML('afterend', '<button class="btn" data-act="sd22-notes">' + Lx('Doldur', 'Fill') + '</button>'); } return r; };
})();

/* ----- Kelime / Wordle: seviyeye göre kelime havuzu, Kolay'da harf açma ----- */
window.wordFor = (lang, mode, lv) => {
  lv = lv || gLv('word' + lang); const all = wList(lang, lv).answers, [a, b] = WP22[g8Split('word' + lang, lv)[1]] || [0, 1], ans = all.slice(Math.floor(all.length * a), Math.ceil(all.length * b));
  if (mode === 'daily') { const r = rngOf(seedOf('w|' + lang + '|' + lv + '|' + today())); return ans[Math.floor(r() * ans.length)]; }
  return ans[rnd(ans.length)];
};
(function () {
  const wr = wordRender;
  window.wordRender = function () {
    const r = wr.apply(this, arguments), w = $('#wdWrap'), s = WG.s; if (!w || !s) return r; const easy = g8Split(wGame(), s.lv)[1] === 'easy', C = WCFG[WG.lang];
    if (s.done) { const kb = $('.wkb', w); if (kb) kb.remove(); }
    else { if (easy && !s.hint) { const a = $('.w-acts', w); if (a) a.insertAdjacentHTML('beforeend', '<button class="link" data-act="wd22-hint">💡 ' + Lx('Harf aç', 'Reveal') + '</button>'); }
      if (s.hint) { const row = $('.wr.cur', w), c = row && row.children[s.hint.i]; if (c && !c.textContent) { c.textContent = C.up(s.hint.c); c.classList.add('hint22'); } } }
    return r;
  };
  ACTIONS['wd22-hint'] = () => { const s = WG.s; if (!s || s.done || s.hint) return; const T = Array.from(s.target), known = new Set(); s.guesses.forEach(g => wScore(g, s.target).forEach((x, i) => { if (x === 'g') known.add(i); })); const free = T.map((_, i) => i).filter(i => !known.has(i)); if (!free.length) return; const i = free[Math.floor(Math.random() * free.length)]; s.hint = { i, c: T[i] }; tdSet(w6Key(WG.lang, WG.mode, s.lv), Object.assign({}, s, { cur: '' })); wordRender(); };
})();

/* ----- Nonogram: zorluk, çözülme sırasına göre ----- */
function nn22Pass(rows, cols, n) { // kaç turda çözülüyor: az tur = kolay açılır
  const g = Array.from({ length: n }, () => new Array(n).fill(-1)); let ch = true, k = 0;
  while (ch && k < 60) { ch = false; k++; for (let r = 0; r < n; r++) { const a = nnSolveLine(g[r].slice(), rows[r]); if (!a) return 99; a.forEach((v, c) => { if (v !== -1 && g[r][c] === -1) { g[r][c] = v; ch = true; } }); } for (let c = 0; c < n; c++) { const a = nnSolveLine(g.map(x => x[c]), cols[c]); if (!a) return 99; a.forEach((v, r) => { if (v !== -1 && g[r][c] === -1) { g[r][c] = v; ch = true; } }); } }
  return k;
}
window.nnNew = function (lv) {
  const L = NN_LV[lv] || NN_LV['10-mid'], n = L.n, z = g8Split('nono', lv)[1], w = $('#nnWrap'); if (w) w.innerHTML = '<div class="empty">' + tr('Bulmaca hazırlanıyor…') + '</div>';
  setTimeout(() => {
    const t0 = performance.now(); let P = null, best = z === 'easy' ? 1e9 : -1;
    for (let k = 0; k < (z === 'mid' ? 1 : 8); k++) { const p = nnGen(n, L.d); if (!p) continue; const s = z === 'mid' ? 0 : nn22Pass(p.rows, p.cols, n); if (!P || (z === 'easy' ? s < best : s > best)) { P = p; best = s; } if (performance.now() - t0 > 900) break; }
    if (!P) return toast(tr('Bulmaca üretilemedi, tekrar dene'));
    NN = Object.assign(P, { lv, size: n, mode: 'fill', grid: Array.from({ length: n }, () => new Array(n).fill(0)), acc: 0, start: Date.now(), hints: 0, mist: 0, checks: 0, done: false }); playSave(G_NS + 'nono', NN); nnRender();
  }, 30);
};
let nn22Cur = null; // büyük tahtalarda imleç [satır, sütun]
(function () {
  const ns = nnSet;
  window.nnSet = function (r, c, v, quiet) {
    if (v === 1 && g8Split('nono', NN.lv)[1] === 'easy' && !nnSol()[r][c]) { ns(r, c, 2, quiet); NN.mist = (NN.mist || 0) + 1; const el = $('#nnGrid .nn-c[data-r="' + r + '"][data-c="' + c + '"]'); if (el) el.classList.add('miss22'); if (nnDrag) nnDrag.want = 2; if (navigator.vibrate) navigator.vibrate(60); return; }
    return ns.apply(this, arguments);
  };
  const nr = nnRender;
  window.nnRender = function () {
    const r = nr.apply(this, arguments), g = $('#nnGrid'), w = $('#nnWrap'); if (!g || !NN) return r; const n = NN.size, z = g8Split('nono', NN.lv)[1];
    const rl = Math.max(...NN.rows.map(x => x.length)), cl = Math.max(...NN.cols.map(x => x.length)), k = n >= 20 ? 0.95 : n >= 15 ? 0.85 : n >= 10 ? 0.62 : 0.5;
    g.style.gridTemplateColumns = 'minmax(0,' + (rl * k + 0.6).toFixed(2) + 'fr) repeat(' + n + ',minmax(0,1fr))'; g.style.gridTemplateRows = 'auto'; g.classList.add('g22', 's' + n); g.style.setProperty('--cl22', cl);
    const chk = $('[data-act="nn-check"]', w); if (chk && z === 'mid') chk.textContent = Lx('Kontrol ', 'Check ') + Math.max(0, NNCHK22 - (NN.checks || 0)); if (chk && z === 'easy') chk.remove();
    if (n >= 15 && !NN.done) {
      if (!nn22Cur || nn22Cur[0] >= n || nn22Cur[1] >= n) nn22Cur = [Math.floor(n / 2), Math.floor(n / 2)];
      const [cr, cc] = nn22Cur; $$('.nn-c', g).forEach(e => { if (+e.dataset.r === cr || +e.dataset.c === cc) e.classList.add('ln22'); if (+e.dataset.r === cr && +e.dataset.c === cc) e.classList.add('cu22'); });
      const md = $('.nn-mode', w); if (md) md.outerHTML = '<div class="nn22-pad"><div class="nn22-info"><span>' + Lx('Satır ', 'Row ') + (cr + 1) + '</span><b>' + NN.rows[cr].join(' ') + '</b><span>' + Lx('Sütun ', 'Col ') + (cc + 1) + '</span><b>' + NN.cols[cc].join(' ') + '</b></div><div class="nn22-k">' + [['l', 'left'], ['u', 'up'], ['d', 'down'], ['r', 'right']].map(x => '<button class="btn" data-act="nn22-mv" data-k="' + x[0] + '" aria-label="' + x[0] + '">' + icon(x[1], 'sm') + '</button>').join('') + '<button class="btn primary" data-act="nn22-put" data-v="1">■ ' + Lx('Boya', 'Fill') + '</button><button class="btn" data-act="nn22-put" data-v="2">✕</button></div></div>';
    }
    return r;
  };
  const ck = ACTIONS['nn-check']; ACTIONS['nn-check'] = el => { if (!NN || NN.done) return; if ((NN.checks || 0) >= NNCHK22) return toast(Lx('3 kontrol hakkın bitti', 'No checks left')); NN.checks = (NN.checks || 0) + 1; const r = ck(el); const b = $('#nnWrap [data-act="nn-check"]'); if (b) b.textContent = Lx('Kontrol ', 'Check ') + Math.max(0, NNCHK22 - NN.checks); return r; };
  Object.assign(ACTIONS, {
    'nn22-mv': el => { const n = NN.size, k = el.dataset.k, [r, c] = nn22Cur; nn22Cur = [(r + (k === 'd' ? 1 : k === 'u' ? n - 1 : 0)) % n, (c + (k === 'r' ? 1 : k === 'l' ? n - 1 : 0)) % n]; nnRender(); },
    'nn22-put': el => { if (!NN || NN.done) return; const [r, c] = nn22Cur, v = +el.dataset.v; nnSet(r, c, NN.grid[r][c] === v ? 0 : v); playSave(G_NS + 'nono', NN); nnRender(); nnCheckWin(); }
  });
  // büyük tahtada dokunmak imleci taşır, sürüklemek boyar
  document.addEventListener('pointerdown', e => { const c = e.target.closest && e.target.closest('#nnGrid .nn-c'); if (!c || !NN || NN.done || NN.size < 15 || !nnDrag) return; const r = +c.dataset.r, k = +c.dataset.c; NN.grid[r][k] = nnDrag.orig; c.classList.toggle('f', nnDrag.orig === 1); c.classList.toggle('x', nnDrag.orig === 2); nn22Cur = [r, k]; nnDrag.tap22 = true; });
  document.addEventListener('pointermove', () => { if (nnDrag && nnDrag.tap22 && nnDrag.axis) { nnDrag.tap22 = false; nnSet(nnDrag.r, nnDrag.c, nnDrag.want, true); } });
})();

/* ----- Kelime Avı: baştan ----- */
const huW22 = (z) => { const o = {}; Object.keys(HF22).forEach(c => { o[c] = Math.pow(HF22[c], z === 'hard' ? 0.72 : 1); }); return o; };
function huGrid22(n, z) {
  const W = huW22(z), ks = Object.keys(W), sum = ks.reduce((a, k) => a + W[k], 0), VW = 'aeıioöuü'; let g;
  for (let k = 0; k < 40; k++) { g = Array.from({ length: n * n }, () => { let x = Math.random() * sum; for (const c of ks) { x -= W[c]; if (x <= 0) return c; } return 'a'; }); const v = g.filter(c => VW.includes(c)).length / g.length; if (v >= 0.34 && v <= 0.52) break; }
  return g;
}
window.huNew = async function (lv) {
  const L = HU_LV[lv] || HU_LV['4-normal'], w = $('#huWrap'); if (w) w.innerHTML = '<div class="empty">' + tr('Harfler karıştırılıyor…') + '</div>';
  let W, P; try { W = await bkWords(); P = await huPrefixes(); } catch (e) { if (w) w.innerHTML = '<div class="empty">' + tr('Sözlük yüklenemedi; internete bağlanıp tekrar dene.') + '</div>'; return; }
  let g, sol = []; const want = L.z === 'easy' ? L.n * L.n * 3 : L.z === 'normal' ? L.n * L.n : 6, t0 = performance.now(); let bs = null;
  for (let k = 0; k < 12; k++) { g = huGrid22(L.n, L.z); sol = huSolve(g, L.n, L.min, W, P); if (!bs || sol.length > bs.sol.length) bs = { g, sol }; if (sol.length >= want || performance.now() - t0 > 700) break; }
  const cells = shuffleR(Math.random, [...Array(L.n * L.n).keys()]), mul = {}; mul[cells[0]] = 'k2'; for (let i = 1; i <= L.n - 3 + 1; i++) mul[cells[i]] = 'h3';
  HU = { lv, n: L.n, min: L.min, z: L.z, grid: bs.g, sol: bs.sol, mul, found: [], pts: {}, score: 0, end: Date.now() + L.time * 1000, path: [], done: false, msg: '' };
  if (gSet('hunt').time === 'off') { HU.untimed = true; HU.end = Date.now() + HU_FAR; }
  g7HuSave(true); huRender(); clearInterval(huIv); huIv = setInterval(huTick, 250);
};
function huWord22(path) { // yoldaki harflerin değeri, özel kareler, uzunluk, zorluk
  let s = 0, m = 1; path.forEach(i => { const v = HV22[HU.grid[i]] || 0, x = (HU.mul || {})[i]; s += v * (x === 'h3' ? 3 : 1); if (x === 'k2') m *= 2; });
  return Math.max(1, Math.round(s * m * hl22(path.length) * zk22('hunt', HU.lv)));
}
const huEst22 = w => Math.round(hv22(w) * hl22(Array.from(w).length) * zk22('hunt', HU.lv));
window.g7HuSave = function (now) {
  if (!HU) return; const left = HU.untimed ? null : (HU.paused ? HU.left : Math.max(0, HU.end - Date.now()));
  playSave(HU_KEY, { lv: HU.lv, n: HU.n, min: HU.min, z: HU.z, grid: HU.grid, sol: HU.sol, mul: HU.mul, found: HU.found, pts: HU.pts, score: HU.score, done: HU.done, untimed: !!HU.untimed, left }, now);
};
window.huTry = function () {
  if (!HU || HU.done) return; const path = HU.path.slice(), word = path.map(i => HU.grid[i]).join(''); HU.path = []; HU.pts = HU.pts || {};
  const L = Array.from(word).length; HU.msgCls = 'bad';
  if (L < HU.min) HU.msg = Lx('En az ' + HU.min + ' harf', 'At least ' + HU.min + ' letters');
  else if (HU.found.includes(word)) HU.msg = UP(word) + ' · ' + tr('zaten var');
  else if (HU.sol.includes(word)) {
    const p = huWord22(path); HU.found.push(word); HU.pts[word] = p; HU.score += p; HU.msgCls = 'ok'; HU.msg = UP(word) + ' +' + p;
    if (HU.z === 'easy' && L >= 5 && !HU.untimed) { HU.end += 5000; HU.msg += ' · +5 sn'; }
    if (navigator.vibrate && !settings().calm) navigator.vibrate(25); g7HuSave(); if (HU.found.length === HU.sol.length) return huFinish();
  } else { HU.msg = UP(word) + ' · ' + tr('sözlükte yok'); if (HU.z === 'hard' && !HU.untimed) { HU.end -= 3000; HU.msg += ' · −3 sn'; } }
  huRender();
};
window.huRender = function () {
  const w = $('#huWrap'); if (!w) return; if (!HU) { w.innerHTML = ''; return; }
  const cur = HU.path.map(i => HU.grid[i]).join(''), P = HU.pts || {}, M = HU.mul || {};
  let h = gLvBar('hunt', HU.lv, 'hu-lv', !HU.done) + '<div class="g-top"><span class="g-score">' + icon('clock', 'sm') + '<b id="huTime">' + (HU.untimed ? '∞' : fmtClock(Math.max(0, HU.end - Date.now()))) + '</b></span><span class="g-score"><b>' + HU.score + '</b> ' + tr('puan') + '</span><span class="g-score"><b>' + HU.found.length + '</b>/' + HU.sol.length + '</span>' + (HU.done ? '<button class="btn primary sm-btn" data-act="hu-new">' + tr('Yeni oyun') + '</button>' : '<button class="btn sm-btn" data-act="hu-end">' + tr('Bitir') + '</button>') + '</div>';
  h += '<div class="hu-word ' + (HU.msgCls || '') + (!cur && !HU.msg ? ' hint' : '') + '">' + (cur ? esc(UP(cur)) + (HU.path.length >= HU.min ? '<small>' + huWord22(HU.path) + '</small>' : '') : esc(HU.msg || tr('Harfleri sürükle ya da sırayla dokun'))) + '</div>';
  h += '<div class="hu-grid n' + HU.n + (HU.done ? ' over' : '') + '" id="huGrid">' + HU.grid.map((c, i) => '<button class="hu-c' + (HU.path.includes(i) ? ' on' : '') + (HU.path[HU.path.length - 1] === i ? ' last' : '') + (M[i] ? ' ' + M[i] : '') + '" data-i="' + i + '">' + esc(UP(c)) + '<small>' + HV22[c] + '</small>' + (M[i] ? '<em>' + (M[i] === 'k2' ? 'K×2' : 'H×3') + '</em>' : '') + '</button>').join('') + '</div>';
  if (!HU.done) h += '<div class="hu-acts"><button class="btn" data-act="hu-clear" ' + (HU.path.length ? '' : 'disabled') + '>' + icon('x', 'sm') + ' <span>' + tr('Sil') + '</span></button><button class="btn primary" data-act="hu-send" ' + (HU.path.length >= HU.min ? '' : 'disabled') + '>' + icon('check', 'sm') + ' <span>' + tr('Gönder') + '</span></button><button class="btn" data-act="harf22" aria-label="' + Lx('Harf değerleri', 'Letter values') + '">?</button></div>';
  h += '<div class="hu-found">' + HU.found.slice().reverse().map(x => '<span>' + esc(UP(x)) + '<small>+' + (P[x] != null ? P[x] : huEst22(x)) + '</small></span>').join('') + '</div>';
  if (HU.done) { const miss = HU.sol.filter(x => !HU.found.includes(x)).map(x => [x, huEst22(x)]).sort((a, b) => b[1] - a[1]); if (miss.length) h += '<div class="hu-miss"><b>' + Lx('Kaçırdığın en değerliler', 'Best words you missed') + '</b> <span class="muted sm">(' + miss.length + ')</span><div>' + miss.slice(0, 18).map(x => '<span>' + esc(UP(x[0])) + ' <small>' + x[1] + '</small></span>').join('') + '</div></div>'; }
  h += gPanel('hunt', HU.lv); w.innerHTML = h; translateTree(w); g7Post('hunt');
};
ACTIONS['harf22'] = () => { const o = HU && !HU.done; if (o) return toast(Lx('K×2 kelimeyi, H×3 harfi katlar. Köşedeki sayı harfin değeri; tam tablo Oyunlar sayfasında.', 'K×2 doubles the word, H×3 triples the letter.'), null, 5000); harf22Open(); };

/* ----- Bir Kelime Bir İşlem: puanlama ve zorluk ----- */
(function () {
  const bi = bkIslem; window.bkIslem = function (r, P) { if (!P || P.z !== 'hard') return bi.apply(this, arguments); const big = shuffleR(r, [25, 50, 75, 100]), nums = [1, 2, 3, 4].map(() => 1 + Math.floor(r() * 9)).concat(big.slice(0, 2)); return { nums: shuffleR(r, nums), target: P.tmin + Math.floor(r() * (P.tmax - P.tmin + 1)), sol: null }; };
})();
function bkPts22(p, left) { // p: {part, R, J, word, joker, tiles} → {score, rows, ok, w}
  const z = ZK22[g8Split('bkbi', p.lv)[1]] || 1;
  if (p.part === 'k') {
    const L = p.R.k.letters, ws = p.word || [], w = ws.map(x => x.i === p.J ? p.joker : L[x.i]).join(''), n = Array.from(w).length, ok = n >= 3 && BKW && BKW.all.has(w), jk = ws.some(x => x.i === p.J);
    if (!ok) return { score: 0, rows: [], ok, w, n }; const base = ws.reduce((t, x) => t + (x.i === p.J ? 0 : HV22[L[x.i]] || 0), 0), P0 = BK_LV[p.lv] || {}, best = bkLongest(L, P0.joker), top = n >= best.best;
    const rows = [[Lx('Harfler', 'Letters'), base], [Lx('Uzunluk', 'Length'), '×' + n22(hl22(n))]]; let s = base * hl22(n); if (!jk && P0.joker) { s += 5; rows.push([Lx('Jokersiz', 'No joker'), '+5']); } if (top) { s += 10; rows.push([Lx('En uzunu buldun', 'Longest'), '+10']); } if (z !== 1) rows.push([Lx('Zorluk', 'Difficulty'), '×' + n22(z)]);
    return { score: Math.round(s * z), rows, ok, w, n, jk, best };
  }
  const t = p.R.i.target; let d = 999; (p.tiles || []).forEach(x => { d = Math.min(d, Math.abs(x.v - t)); }); const near = clamp22(20 - d * 2, 0, 20), rows = [[d ? Lx(d + ' uzak', d + ' off') : Lx('Tam isabet', 'Exact'), d ? near : 30]]; let s = d ? near : 30;
  if (!d && left > 0) { const b = Math.round(left * 10); s += b; if (b) rows.push([Lx('Süre', 'Time'), '+' + b]); }
  if (d && s) { const b = bkSolve(p.R.i.nums, t); if (b.d === d) { s += 10; rows.push([Lx('Daha iyisi yoktu', 'Best possible'), '+10']); } }
  if (z !== 1 && s) rows.push([Lx('Zorluk', 'Difficulty'), '×' + n22(z)]); return { score: Math.round(s * z), rows, d };
}
window.g7BkScore = p => bkPts22(p, 0).score;
window.bkSubmit = function (timeout) {
  if (!BK || BK.res) return; clearInterval(bkIv); const P = bkP(), left = BK.end ? Math.max(0, (BK.end - Date.now()) / 1000 / P.time) : 0, r = bkPts22({ lv: BK.lv, part: BK.part, R: BK.R, J: BK.J, word: BK.word, joker: BK.joker, tiles: BK.tiles }, left);
  if (BK.part === 'k') BK.res = { ok: r.ok, score: r.score, rows: r.rows, best: r.best || bkLongest(BK.R.k.letters, P.joker), msg: !r.w ? (timeout ? tr('Süre doldu.') : tr('Kelime yazmadın.')) : r.ok ? Lx('“' + UP(r.w) + '” geçerli · ' + r.n + ' harf', '“' + UP(r.w) + '” is valid') : Lx('“' + UP(r.w) + '” sözlükte yok.', '“' + UP(r.w) + '” is not in the dictionary.') };
  else BK.res = { score: r.score, rows: r.rows, msg: r.d === 0 ? tr('Tam isabet!') : Lx('Hedefe ' + r.d + ' uzaktasın.', r.d + ' away from the target.') };
  if (BK.res.score) beep(1, 990); const t0 = pTot22(); if (BK.res.score) { pAdd22('bkbi', BK.lv, BK.res.score); rankUp22(t0); }
  if (BK.mode === 'day') {
    const d = bkDay(); d.rounds[BK.idx][BK.part] = d.rounds[BK.idx][BK.part] || { score: BK.res.score }; BK.day = d;
    const tot = d.rounds.reduce((a, x) => a + (x.k ? x.k.score : 0) + (x.i ? x.i.score : 0), 0); playSave(G_NS + 'bkbi.day.' + BK.lv, d, true);
    if (d.rounds.every(x => x.k && x.i) && !d.rec) { d.rec = 1; playSave(G_NS + 'bkbi.day.' + BK.lv, d, true); gRec('bkbi', BK.lv, { won: true, v: tot, x: { note: fmtShort(d.date) } }); }
  }
  g7BkClear(); bkRender();
};
(function () {
  const kh = bkKelimeHtml, ih = bkIslemHtml, hh = bkHomeHtml, rows = () => BK.res && BK.res.rows && BK.res.rows.length ? '<div class="end22-r">' + BK.res.rows.map(x => '<span>' + esc(x[0]) + ' <b>' + esc(String(x[1])) + '</b></span>').join('') + '</div>' : '';
  window.bkKelimeHtml = function () {
    let h = kh.apply(this, arguments); const L = BK.R.k.letters; h = h.replace(/(<button class="bk-tile [^"]*" data-act="bk-letter" data-i="(\d+)"[^>]*>)([^<]*)</g, (m, a, i, c) => a + c + '<small>' + (HV22[L[i]] || '') + '</small><');
    if (!BK.res && bkP().z === 'easy') { if (!BK.R.lg22) BK.R.lg22 = bkLongest(L, true).best; h = h.replace('<div class="bk-word">', '<p class="muted sm bk22-t">' + Lx('Bu harflerle en uzun kelime ' + BK.R.lg22 + ' harf', 'Longest word: ' + BK.R.lg22 + ' letters') + '</p><div class="bk-word">'); }
    return h.replace(/(<div class="bk-score">[^<]*<\/div>)/, (m) => m + rows());
  };
  window.bkIslemHtml = function () { return ih.apply(this, arguments).replace(/(<div class="bk-score">[^<]*<\/div>)/, m => m + rows()); };
  window.bkHomeHtml = function () { return hh.apply(this, arguments).replace(/<p class="muted sm">[^<]*(Puanlama|Scoring|letter)[^<]*<\/p>/, '<p class="muted sm">' + Lx('Puanlama: kelimede harf değerleri toplamı × uzunluk katsayısı; jokersiz +5, en uzunu bulursan +10. İşlemde tam isabet 30 + kalan süre; yaklaştıkça 20’ye kadar, daha iyisi yoksa +10. Zorluk ×1 / ×1,5 / ×2.', 'Word: letter values × length; no joker +5, longest +10. Numbers: exact 30 + time; closer is better.') + ' <button class="link sm" data-act="harf22">' + Lx('Harf değerleri', 'Letter values') + '</button></p>'); };
})();

/* ----- Şifre: baştan çizim, Kolay'da yerinde ipucu ----- */
window.codeRender = function () {
  const w = $('#cdWrap'); if (!w || !CD) return; const L = CD_LV[CD.lv] || CD_LV['4-normal'], easy = L.z === 'easy' || g8Split('code', CD.lv)[1] === 'easy', T = Math.max(L.tries, CD.rows.length);
  let h = gLvBar('code', CD.lv, 'cd-lv', CD.rows.length > 0 && !CD.done) + '<div class="g-top"><span class="g-score"><b>' + CD.rows.length + '</b>/' + L.tries + ' ' + tr('deneme') + '</span><span class="cd22-s">' + CD.code.map(c => CD.done ? cdPeg(c) : '<i class="cd-peg q">?</i>').join('') + '</span>' + (CD.done ? '<button class="btn primary sm-btn" data-act="cd-new">' + tr('Yeni oyun') + '</button>' : '<button class="btn sm-btn" data-act="cd-give">' + tr('Pes et') + '</button>') + '</div>';
  h += '<div class="cd-board cd22" style="--n:' + L.len + '">';
  for (let r = 0; r < T; r++) {
    const row = CD.rows[r], isCur = !CD.done && r === CD.rows.length; if (!row && !isCur && CD.done) break;
    const at = i => row ? (row.g[i] === CD.code[i] ? 'g' : CD.code.includes(row.g[i]) ? 'y' : 'n') : '';
    const pegs = Array.from({ length: L.len }, (_, i) => row ? cdPeg(row.g[i], easy ? 'at ' + at(i) : '') : isCur ? '<button class="cd-slot" data-act="cd-unset" data-i="' + i + '" aria-label="' + (i + 1) + '">' + cdPeg(CD.cur[i] != null ? CD.cur[i] : -1, CD.cur[i] != null ? '' : 'e now') + '</button>' : cdPeg(-1, 'e')).join('');
    const pins = easy ? '' : '<span class="cd-pins">' + (row ? Array.from({ length: L.len }, (_, i) => '<b class="' + (i < row.b ? 'bk' : i < row.b + row.w ? 'wt' : '') + '"></b>').join('') : '') + '</span>';
    h += '<div class="cd-row' + (isCur ? ' cur' : row ? ' old' : '') + '"><span class="cd-n">' + (r + 1) + '</span><span class="cd-pegs">' + pegs + '</span>' + pins + '</div>';
  }
  h += '</div>';
  if (CD.done) h += '<div class="w-end ' + (CD.won ? 'ok' : '') + '">' + (CD.won ? Lx(CD.rows.length + '. denemede çözdün! ', 'Solved in ' + CD.rows.length + '! ') + fmtClock((CD.end || Date.now()) - CD.start) : tr('Şifre yukarıda. Bir dahakine!')) + '</div>';
  else h += '<div class="cd-pal">' + Array.from({ length: L.cols }, (_, i) => '<button class="cd-pc" data-act="cd-pick" data-c="' + i + '" style="--c:' + CD_COL[i] + '" ' + (!L.rep && CD.cur.includes(i) ? 'disabled' : '') + ' aria-label="' + (i + 1) + '"></button>').join('') + '</div>' +
    '<div class="hu-acts"><button class="btn" data-act="cd-back" ' + (CD.cur.some(x => x != null) ? '' : 'disabled') + '>' + icon('undo', 'sm') + ' <span>' + tr('Geri') + '</span></button><button class="btn primary" data-act="cd-try" ' + (CD.cur.filter(x => x != null).length === L.len ? '' : 'disabled') + '>' + icon('check', 'sm') + ' <span>' + tr('Dene') + '</span></button></div>' +
    '<p class="muted sm cd-help">' + (easy ? Lx('Yeşil halka: yeri doğru · sarı halka: renk var, yeri yanlış · soluk: yok', 'Green ring: right place · yellow: wrong place · faded: not in code') : tr('● dolu: renk de yeri de doğru · ○ boş: renk var ama yeri yanlış')) + '</p>';
  h += gPanel('code', CD.lv); w.innerHTML = h; translateTree(w); g7Post('code');
};

/* ----- Takuzu: Orta'da 3 ipucu ----- */
(function () { const th = ACTIONS['tk-hint']; ACTIONS['tk-hint'] = el => { if (TK && !TK.done && TK.hints >= (TKH22[TK.z] || 0)) return toast(Lx('İpucu hakkın bitti', 'No hints left')); return th(el); }; const r0 = tkRender; window.tkRender = function () { const r = r0.apply(this, arguments), b = $('#tkWrap [data-act="tk-hint"]'); if (b && TK && TK.z === 'mid') b.textContent = '💡 ' + Math.max(0, 3 - TK.hints); return r; }; })();

/* ----- Hafıza: Normal'de hamle sınırı, Zor'da kartlar yer değiştirir ----- */
(function () {
  const mn = mmNew, mr = mmRender;
  window.mmNew = function (lv) { mn(lv); if (MM && MM.peek) { clearTimeout(mmTo); const me = MM; mmTo = setTimeout(() => { if (MM !== me) return; MM.peek = false; mmRender(); }, 4000); } if (MM) MM.miss = 0; };
  window.mmRender = function () { const r = mr.apply(this, arguments), L = MM && mmLim22(MM.n, MM.z), s = $('#mmWrap .g-score'); if (L && s && MM.z === 'normal') s.innerHTML = s.innerHTML.replace(' · ' + MM.moves + Lx(' hamle', ' moves'), ' · ' + MM.moves + '/' + L + Lx(' hamle', ' moves')); if (MM && MM.sw) $$('#mmWrap .mm-k').forEach((e, i) => { if (MM.sw.includes(i)) e.classList.add('sw22'); }); return r; };
  ACTIONS['mm-k'] = el => {
    if (!MM || MM.done || MM.peek || MM.busy) return; const i = +el.dataset.i, lim = mmLim22(MM.n, MM.z); if (MM.found.includes(i) || MM.open.includes(i)) return;
    const lose = () => { MM.done = true; gRec('memory', MM.lv, { won: false }); };
    MM.sw = null; MM.started = true; MM.open.push(i); if (MM.open.length < 2) { mmRender(); return; }
    MM.moves++; const [a, b] = MM.open;
    if (MM.cards[a] === MM.cards[b]) {
      MM.found.push(a, b); MM.open = []; beep(1, 660);
      if (MM.found.length === MM.n) { MM.done = true; MM.won = true; gRec('memory', MM.lv, { won: true, v: Math.max(1, Math.round(MM.ms / 1000)), x: { note: MM.moves + Lx(' hamle', ' moves') } }); beep(2, 880); if (typeof g8Confetti === 'function') g8Confetti(); }
      else if (lim && MM.moves >= lim) lose(); playSave(G_NS + 'memory', MM); mmRender(); return;
    }
    MM.busy = true; MM.miss = (MM.miss || 0) + 1; mmRender(); const me = MM;
    mmTo = setTimeout(() => {
      if (MM !== me) return; MM.open = []; MM.busy = false;
      if (lim && MM.moves >= lim) lose();
      else if (MM.z === 'hard' && MM.miss % 5 === 0) { const f = MM.cards.map((_, k) => k).filter(k => !MM.found.includes(k)); if (f.length >= 4) { const x = f.splice(Math.floor(Math.random() * f.length), 1)[0], y = f[Math.floor(Math.random() * f.length)]; [MM.cards[x], MM.cards[y]] = [MM.cards[y], MM.cards[x]]; MM.sw = [x, y]; toast('🔀 ' + Lx('İki kart yer değiştirdi', 'Two cards swapped')); } }
      playSave(G_NS + 'memory', MM); mmRender();
    }, MM.z === 'easy' ? 1200 : MM.z === 'normal' ? 800 : 600);
  };
})();

/* ===================== 4) Salon ve istatistik: puan ve unvan ===================== */
function g22Plan() { // Günün üçlüsü: her gün üç farklı oyun; üçü de bitince +150
  const P = GAMES.map(g => g[0]).filter(g => GDEF[g] && g !== 'bkbi' && !(settings().gameHide || []).includes(g)), r = rngOf(seedOf('uclu|' + today())), L = shuffleR(r, P).slice(0, 3), done = L.map(g => gS22Today(g)); return { L, done, all: L.length === 3 && done.every(Boolean) };
}
const gS22Today = g => { const x = tdGet(G_NS + 'today', null); return !!(x && x.d === today() && x.L.some(r => r.g === g && r.won)); };
function trio22() { const T = g22Plan(), k = G_NS + 'uclu', d = tdGet(k, null); if (!T.all || (d && d.d === today())) return; tdSet(k, { d: today(), n: ((d && d.n) || 0) + 1 }); const t0 = pTot22(), x = clone(pg22(T.L[0])); x.tot += 150; x.d[today()] = (x.d[today()] || 0) + 150; tdSet(G_NS + 'pt.' + T.L[0], x); setTimeout(() => toast('🎉 ' + Lx('Günün üçlüsü tamam: +150 puan', 'Daily trio done: +150'), null, 6000), 2400); rankUp22(t0); }
(function () { const gr = gRec; window.gRec = function () { const r = gr.apply(this, arguments); try { trio22(); } catch (e) { console.warn(e); } return r; }; })();
window.hub20 = function () {
  const st = settings(), T = g20Today(), sk = gStreak(), goal = +st.gw19 || 5, G = gw19Stats(), tot = pTot22(), R = rank22(tot), last = lsGet('pusula.lastGame', ''), hide = st.gameHide || [], fav = st.gameFav || [];
  let h = '<section class="g20-h g22-h"><div class="g22-rk"><span class="g22-e">' + R.e + '</span><div class="grow"><b>' + esc(R.name) + '</b><small>' + (R.next ? Lx(fmtNum(R.next[0] - tot) + ' puan sonra ' + R.next[1], fmtNum(R.next[0] - tot) + ' pts to ' + R.next[2]) : Lx('En üst unvan', 'Top rank')) + '</small></div><div class="g22-t"><b>' + fmtNum(tot) + '</b><small>' + Lx('toplam puan', 'total points') + '</small></div></div><i class="g22-b"><u style="width:' + R.pct + '%"></u></i>' +
    '<div class="g20-nums"><div><b>' + fmtNum(pDay22(today())) + '</b><span>' + Lx('bugün puan', 'today') + '</span></div><div><b>' + T.w + '<small>/' + T.n + '</small></b><span>' + Lx('kazandın', 'won') + '</span></div><div><b>' + sk + '</b><span>' + Lx('gün serisi', 'day streak') + '</span></div><div class="g20-gl" data-act="gw19-set"><b>' + G.won + '<small>/' + goal + '</small></b><span>' + Lx('hafta hedefi', 'weekly goal') + '</span><i style="--p:' + Math.min(100, Math.round(G.won / goal * 100)) + '%"></i></div></div>' +
    '<div class="g20-acts"><button class="chip sm" data-act="g14-rand">🎲 ' + Lx('Rastgele', 'Random') + '</button>' + (last && GDEF[last] ? '<button class="chip sm" data-act="game-open" data-k="' + last + '">▶ ' + esc(gName(last)) + '</button>' : '') + '<button class="chip sm" data-act="g8-stats">📈 ' + Lx('İstatistik', 'Stats') + '</button><button class="chip sm" data-act="puan22">❔ ' + Lx('Puanlar', 'Scoring') + '</button></div></section>';
  const P = g22Plan(), c = chalToday(), cd = !!(tdGet(G_NS + 'chal', {}) || {})[today()];
  h += '<section class="g20-d g22-d"><div class="g22-tr"><div class="g22-trh"><b>' + Lx('Günün üçlüsü', 'Daily trio') + '</b><small>' + (P.all ? '✓ +150' : Lx('üçünü de kazan: +150 puan', 'win all three: +150')) + '</small></div><div class="g22-tg">' + P.L.map((k, i) => { const g = GAMES.find(x => x[0] === k); return '<button data-act="game-open" data-k="' + k + '" class="' + (P.done[i] ? 'ok' : '') + '" style="--tc:' + (G14_COL[k] || 'var(--accent)') + '"><span class="g20-i sm">' + icon(P.done[i] ? 'check' : g[3]) + '</span><span>' + esc(tr(g[1])) + '</span></button>'; }).join('') + '</div></div>' +
    '<div class="g20-dc' + (cd ? ' ok' : '') + '"><span class="g20-dt">🏅</span><div class="grow"><small>' + Lx('Günün görevi', 'Daily challenge') + '</small><div>' + (cd ? '✓ ' : '') + esc(Lx(c[1], c[2])) + '</div></div>' + (cd ? '' : '<button class="btn sm-btn primary" data-act="game-open" data-k="' + c[0] + '">' + Lx('Oyna', 'Play') + '</button><button class="icon-btn" data-act="g17-rr-chal" aria-label="' + esc(Lx('Başka görev', 'Another')) + '">↻</button>') + '</div>' +
    '<div class="g20-dl">' + g20Daily().map(([k, n, s]) => '<button class="g20-dp' + (s ? ' on' : '') + '" data-act="game-open" data-k="' + k + '"><span>' + esc(n) + '</span><b>' + (s || Lx('oyna', 'play')) + '</b></button>').join('') + '</div></section>';
  const L = GAMES.filter(g => GDEF[g[0]] && !hide.includes(g[0])).sort((a, b) => (fav.includes(b[0]) ? 1 : 0) - (fav.includes(a[0]) ? 1 : 0));
  h += '<div class="g20-sh"><b>' + Lx('Oyunlar', 'Games') + '</b><button class="link sm" data-act="ed20">' + Lx('Düzenle', 'Edit') + (hide.length ? ' · ' + Lx(hide.length + ' gizli', hide.length + ' hidden') : '') + '</button></div><div class="g20-grid">' +
    L.map(g => { const k = g[0], p = pg22(k), bs = Math.max(0, ...Object.values(p.best)), b = g20Best(k), un = typeof g7Unfinished === 'function' && g7Unfinished(k), sub = un ? '<em>⏸ ' + Lx('Yarım kaldı', 'Unfinished') + '</em>' : bs ? '⭐ ' + fmtNum(bs) + ' · ' + esc(gLvName(k, gLv(k)).split(' · ').pop()) : b ? Lx(b.n + ' oyun', b.n + ' games') : esc(gLvName(k, gLv(k)));
      return '<button class="g20-t" data-act="game-open" data-k="' + k + '" style="--tc:' + (G14_COL[k] || 'var(--accent)') + '"><span class="g20-i">' + icon(g[3]) + '</span><span class="g20-tx"><b>' + esc(tr(g[1])) + (fav.includes(k) ? ' <i>★</i>' : '') + '</b><small>' + sub + '</small></span></button>'; }).join('') + '</div>';
  return h;
};
function puan22Open() {
  const R = [['Mayın tarlası', 'Boyu ve en az kaç dokunuşla biteceği × zorluk × hız. Harcadığın her can %25 düşürür. Kaybedersen açtığın alan kadar puan.'], ['Sudoku', '6×6 taban 120, 9×9 taban 330; × zorluk × hız. Hata %4, ipucu %10 düşürür.'], ['Kelime ve Wordle', '(Harf × 8 + kalan hak × 15 + harf değerleri × 3) × zorluk.'], ['Kelime Avı', 'Harf değerleri × uzunluk × zorluk. K×2 kelimeyi, H×3 harfi katlar.'], ['Bir Kelime Bir İşlem', 'Kelime: harf değerleri × uzunluk, jokersiz +5, en uzunu +10. İşlem: tam isabet 30 + süre.'], ['Nonogram', 'Taban 30, 150, 450, 960 (5’ten 20’ye); × zorluk × hız. Yanlış kare, kontrol ve ipucu düşürür.'], ['Şifre', 'Taban 75, 120, 165 (4, 5, 6 yer); kalan her hak artırır; × zorluk × hız.'], ['Takuzu', 'Taban 45, 105, 210, 360 (6’dan 12’ye); × zorluk × hız. İpucu %10 düşürür.'], ['Hafıza', 'Taban 30, 45, 60, 90 (16’dan 30 karta); × zorluk × isabet × hız.']];
  openSheet(sheetHead(Lx('Puanlar nasıl hesaplanır?', 'How scoring works')) + '<div class="sheet-body pu22"><p class="muted sm" style="margin-top:0">' + Lx('Zorluk katsayısı: Kolay ×1 · Orta/Normal ×1,5 · Zor ×2 · Uzman ×3. Hız: oyuna göre makul süreden hızlıysan ×2’ye kadar, yavaşsan en az ×0,5. Ölçü bütün oyunlarda aynı: normal hızda oynayınca dakikada yaklaşık 40 puan. Oyun bitince döküm ekranda çıkar.', 'Easy ×1, Normal ×1.5, Hard ×2, Expert ×3. Speed ×0.5–×2.') + '</p>' + R.map(x => '<div class="pu22-r"><b>' + x[0] + '</b><p>' + x[1] + '</p></div>').join('') + '<button class="btn block" data-act="harf22">' + Lx('Harf değerleri tablosu', 'Letter values') + '</button><div class="set-sub">' + Lx('Unvanlar', 'Ranks') + '</div><div class="pu22-k">' + RANK22.map(r => '<div class="' + (rank22(pTot22()).name === Lx(r[1], r[2]) ? 'on' : '') + '"><span>' + r[3] + '</span><b>' + Lx(r[1], r[2]) + '</b><small>' + fmtNum(r[0]) + '+</small></div>').join('') + '</div></div>');
}
ACTIONS['puan22'] = () => puan22Open();
(function () { const os = openGStats; window.openGStats = function () { const r = os.apply(this, arguments), b = $('#sheetRoot .st20'); if (b && !$('.st22', b)) { const t = pTot22(), R = rank22(t), L = GAMES.filter(g => GDEF[g[0]]).map(g => [g, pg22(g[0]).tot]).filter(x => x[1]).sort((a, b2) => b2[1] - a[1]), mx = L.length ? L[0][1] : 1; b.insertAdjacentHTML('afterbegin', '<div class="card st22"><div class="g22-rk"><span class="g22-e">' + R.e + '</span><div class="grow"><b>' + esc(R.name) + '</b><small>' + (R.next ? '%' + R.pct + ' → ' + Lx(R.next[1], R.next[2]) : '') + '</small></div><div class="g22-t"><b>' + fmtNum(t) + '</b><small>' + Lx('toplam puan', 'points') + '</small></div></div>' + L.map(x => '<div class="st22-r" style="--tc:' + (G14_COL[x[0][0]] || 'var(--accent)') + '"><span>' + esc(tr(x[0][1])) + '</span><i><u style="width:' + Math.max(3, Math.round(x[1] / mx * 100)) + '%"></u></i><b>' + fmtNum(x[1]) + '</b></div>').join('') + (L.length ? '' : '<p class="muted sm">' + Lx('Yeni puan düzeni bu sürümle başladı; oynadıkça dolar.', 'The new scoring started with this version.') + '</p>') + '</div>'); } return r; }; })();
/* günün görevi eşikleri ve anlatımlar yeni ölçüye göre */
CHAL.forEach(c => { if (c[0] === 'hunt') { c[1] = 'Kelime Avı’nda tek turda 80 puan topla'; c[2] = 'Score 80 in one round of Word Hunt'; c[3] = r => r.v >= 80; } });
Object.assign(HOW20, {
  mines: HOW20.mines + ' Kolay’da 2, Orta’da 1 canın var: bastığın ilk mayın oyunu bitirmez.',
  hunt: 'Komşu harfleri sürükleyerek ya da sırayla dokunarak kelime kur. Her harfin köşesinde değeri yazar; az kullanılan harf daha değerli. K×2 karesi kelimeyi ikiye, H×3 karesi harfi üçe katlar. Kolay’da uzun kelime süre kazandırır, Zor’da yanlış kelime 3 saniye götürür.',
  code: 'Gizli renk dizisini bul. ● doğru renk doğru yerde, ○ doğru renk yanlış yerde. Kolay’da ipucu her rengin kendi halkasında görünür: yeşil yeri doğru, sarı yeri yanlış.',
  nono: HOW20.nono + ' 15×15 ve üstünde dokunmak imleci taşır; Boya ve ✕ düğmeleriyle boyarsın, sürüklersen doğrudan boyar.',
  memory: 'Kartları ikişer çevir, eşlerini bul. Kolay’da başta hepsi görünür. Normal’de hamle sınırı var. Zor’da kartlar benzer ve her 5 yanlışta iki kart yer değiştirir.'
});
