/* PUSULA 5.0 — oyunlar: tip + zorluk, yeni ayarlar, genel istatistik */

/* ===================== tip × zorluk ===================== */
const Z4 = [['easy', 'Kolay'], ['mid', 'Orta'], ['hard', 'Zor'], ['expert', 'Uzman']];
const Z4N = [['easy', 'Kolay'], ['normal', 'Normal'], ['hard', 'Zor'], ['expert', 'Uzman']];
const Z3N = [['easy', 'Kolay'], ['normal', 'Normal'], ['hard', 'Zor']];
const Z3M = [['easy', 'Kolay'], ['mid', 'Orta'], ['hard', 'Zor']];
const MINE_D = { easy: 0.12, mid: 0.16, hard: 0.2, expert: 0.24 };
const SD8_GIV = { 6: { easy: 22, mid: 18, hard: 15, expert: 12 }, 9: { easy: 40, mid: 32, hard: 27, expert: 23 } };
const W8_TRIES = { easy: 7, normal: 6, hard: 6, expert: 5 };
const BK8_Z = { easy: { joker: true, time: 90, tmin: 101, tmax: 400, steps: 3 }, normal: { joker: true, time: 60, tmin: 101, tmax: 999, steps: 3 }, hard: { joker: false, time: 45, tmin: 400, tmax: 999, steps: 4 } };
const NN8_Z = { easy: { d: [0.58, 0.7] }, mid: { d: [0.52, 0.64] }, hard: { d: [0.48, 0.6], noHelp: true } };
const HU8_Z = { easy: { time: 180, min: 3 }, normal: { time: 120, min: 3 }, hard: { time: 90, min: 4 } };
const CD8_COLS = { 4: 6, 5: 7, 6: 8 };
const CD8_Z = { easy: { rep: false, tries: 12 }, normal: { rep: true, tries: 10 }, hard: { rep: true, tries: 8 } };
const G8 = {
  mines: { tip: [['8', '8×8'], ['10', '10×10'], ['12', '12×12'], ['16', '16×16']], zor: Z4, def: '10-easy',
    d: (t, z) => { const n = Math.round(t * t * MINE_D[z]); MS_LV[t + '-' + z] = [+t, +t, n]; return t + '×' + t + ' · ' + Lx(n + ' mayın', n + ' mines'); } },
  sudoku: { tip: [['6', '6×6 Mini'], ['9', '9×9 Klasik']], zor: Z4, def: '9-easy',
    d: (t, z) => Lx(SD8_GIV[t][z] + ' hazır rakam · ', SD8_GIV[t][z] + ' givens · ') + (z === 'easy' || z === 'mid' ? Lx('hatalar kırmızı', 'mistakes in red') : z === 'hard' ? Lx('hatalar görünmez', 'mistakes hidden') : Lx('hata görünmez, ipucu yok', 'no mistakes shown, no hints')) },
  wordtr: { tip: [['4', '4 harf'], ['5', '5 harf'], ['6', '6 harf']], zor: Z4N, def: '5-normal',
    d: (t, z) => { W_TRIES[t + '-' + z] = W8_TRIES[z]; return Lx(W8_TRIES[z] + ' hak', W8_TRIES[z] + ' tries') + (z === 'hard' || z === 'expert' ? Lx(' · bulunan harfleri kullanmak zorunlu', ' · revealed letters must be used') : ''); } },
  bkbi: { tip: [['7', '7 harf'], ['8', '8 harf'], ['9', '9 harf']], zor: Z3N, def: '8-normal',
    d: (t, z) => { const P = BK8_Z[z]; BK_LV[t + '-' + z] = Object.assign({ n: +t }, P); return Lx(t + ' harf', t + ' letters') + (P.joker ? Lx(' + joker', ' + joker') : Lx(' · jokersiz', ' · no joker')) + ' · ' + P.time + Lx(' sn', ' s') + (z === 'easy' ? Lx(' · küçük hedef', ' · small target') : z === 'hard' ? Lx(' · büyük hedef', ' · big target') : ''); } },
  nono: { tip: [['5', '5×5'], ['10', '10×10'], ['15', '15×15'], ['20', '20×20']], zor: Z3M, def: '10-mid',
    d: (t, z) => { NN_LV[t + '-' + z] = Object.assign({ n: +t }, NN8_Z[z]); return t + '×' + t + (z === 'easy' ? Lx(' · dolu resim, ipucu var', ' · dense, hints on') : z === 'mid' ? Lx(' · ipucu ve kontrol var', ' · hints and checks') : Lx(' · seyrek, ipucu ve kontrol yok', ' · sparse, no hints or checks')); } },
  hunt: { tip: [['4', '4×4'], ['5', '5×5'], ['6', '6×6']], zor: Z3N, def: '4-normal',
    d: (t, z) => { const P = HU8_Z[z]; HU_LV[t + '-' + z] = { n: +t, time: P.time, min: P.min }; return t + '×' + t + ' · ' + fmtClock(P.time * 1000) + Lx(' · en az ' + P.min + ' harf', ' · min ' + P.min + ' letters'); } },
  code: { tip: [['4', '4 yer'], ['5', '5 yer'], ['6', '6 yer']], zor: Z3N, def: '4-normal',
    d: (t, z) => { const P = CD8_Z[z]; CD_LV[t + '-' + z] = { len: +t, cols: CD8_COLS[t], rep: P.rep, tries: P.tries }; return Lx(t + ' yer · ' + CD8_COLS[t] + ' renk · ', t + ' slots · ' + CD8_COLS[t] + ' colours · ') + (P.rep ? Lx('renk tekrar edebilir', 'colours can repeat') : Lx('tekrar yok', 'no repeats')) + ' · ' + Lx(P.tries + ' hak', P.tries + ' tries'); } }
};
G8.worden = Object.assign({}, G8.wordtr);
const g8Split = (g, lv) => { const s = String(lv || ''); return s.includes('-') ? s.split('-') : G8[g].def.split('-'); };
function g8Build() { // GDEF'in seviye listesi artık tip × zorluk ikilileri
  Object.keys(G8).forEach(g => {
    const D = G8[g]; GDEF[g].lv = []; GDEF[g].def = D.def;
    D.tip.forEach(t => D.zor.forEach(z => { GDEF[g].lv.push([t[0] + '-' + z[0], t[1] + ' · ' + z[1], D.d(t[0], z[0])]); }));
  });
}
g8Build();
const g8Desc = (g, lv) => (GDEF[g].lv.find(x => x[0] === lv) || GDEF[g].lv[0])[2];
window.gLvBar = (g, cur, act) => {
  const D = G8[g]; if (!D) return '';
  const [t, z] = g8Split(g, cur);
  const row = (lab, list, isTip) => '<div class="g8-row"><span class="g8-lab">' + tr(lab) + '</span><div class="seg tool-seg g8-seg">' + list.map(x => { const v = isTip ? x[0] + '-' + z : t + '-' + x[0], on = isTip ? x[0] === t : x[0] === z; return '<button class="' + (on ? 'on' : '') + '" data-act="' + act + '" data-v="' + v + '">' + tr(x[1]) + '</button>'; }).join('') + '</div></div>';
  return '<div class="g8-lv">' + row('Tip', D.tip, true) + row('Zorluk', D.zor, false) + '<p class="muted sm g-lv-d">' + esc(g8Desc(g, t + '-' + z)) + ((g === 'wordtr' || g === 'worden') && WG.mode === 'daily' ? ' · ' + esc(Lx('her ayarın kendi günlük kelimesi var', 'each setting has its own daily word')) : '') + '</p></div>';
};

/* ----- eski seviyeleri yeni ikililere taşı (bir kez) ----- */
const G8_OLD = {
  mines: { easy: '10-easy', mid: '12-mid', hard: '16-mid', expert: '16-hard' },
  sudoku: { easy: '9-easy', mid: '9-mid', hard: '9-hard', expert: '9-expert' },
  wordtr: { easy: '5-easy', normal: '5-normal', hard: '5-hard', expert: '5-expert' },
  worden: { easy: '5-easy', normal: '5-normal', hard: '5-hard', expert: '5-expert' },
  bkbi: { easy: '9-easy', normal: '8-normal', hard: '8-hard' },
  nono: { easy: '5-mid', mid: '10-mid', hard: '15-mid', expert: '20-hard' },
  hunt: { easy: '5-easy', normal: '4-normal', hard: '4-hard' },
  code: { easy: '4-easy', normal: '4-normal', hard: '5-normal', expert: '5-hard' }
};
const g8Map = (g, lv) => (G8_OLD[g] && G8_OLD[g][lv]) || lv;
function g8Migrate() {
  const mv = (from, to) => { const v = tdGet(from, null); if (v == null) return; if (tdGet(to, null) == null) tdSet(to, v); tdDelPrefix(from); };
  Object.keys(G8_OLD).forEach(g => Object.keys(G8_OLD[g]).forEach(o => {
    const n = G8_OLD[g][o];
    mv(G_NS + 'st.' + g + '.' + o, G_NS + 'st.' + g + '.' + n); mv(G_NS + 'mo.' + g + '.' + o, G_NS + 'mo.' + g + '.' + n);
    if (g === 'wordtr' || g === 'worden') mv(G_NS + 'word.' + g.slice(4) + '.daily.' + o, G_NS + 'word.' + g.slice(4) + '.daily.' + n);
    if (g === 'bkbi') mv(G_NS + 'bkbi.day.' + o, G_NS + 'bkbi.day.' + n);
  }));
  const c = gCfg(); Object.keys(c).forEach(g => { if (G8_OLD[g]) c[g] = g8Map(g, c[g]); }); tdSet(G_NS + 'cfg', c);
  [['mines', 'mines'], ['sudoku', 'sudoku'], ['nono', 'nono'], ['code', 'code'], ['hunt', 'hunt'], ['bkbi', 'bkbi.play'], ['wordtr', 'word.tr.free'], ['worden', 'word.en.free']].forEach(([g, k]) => {
    const s = tdGet(G_NS + k, null); if (s && s.lv && !String(s.lv).includes('-')) { s.lv = g8Map(g, s.lv); if (g === 'sudoku') s.n = 9; tdSet(G_NS + k, s); }
  });
}
(function () {
  const tick = () => { if (!migReady()) return; clearInterval(tm); const st = settings(); if (st.g50lv) return; g8Migrate(); st.g50lv = 1; save(st, { silent: true }); };
  const tm = setInterval(tick, 2500); setTimeout(tick, 1900);
})();

/* ===================== Sudoku: 6×6 ve 9×9 ===================== */
const sd8Dims = n => n === 6 ? [2, 3] : [3, 3]; // kutu: satır × sütun
function sd8Solve(g, n, count) {
  const [br, bc] = sd8Dims(n), full = ((1 << (n + 1)) - 2), rows = Array(n).fill(0), cols = Array(n).fill(0), box = Array(n).fill(0), empty = [];
  const bx = (r, c) => ((r / br) | 0) * (n / bc) + ((c / bc) | 0);
  for (let i = 0; i < n * n; i++) { const v = g[i], r = (i / n) | 0, c = i % n; if (v) { const b = 1 << v; rows[r] |= b; cols[c] |= b; box[bx(r, c)] |= b; } else empty.push(i); }
  let found = 0;
  const rec = k => {
    if (k === empty.length) { found++; return found >= count; }
    let best = -1, bm = 0, bcnt = 99;
    for (let t = k; t < empty.length; t++) { const i = empty[t], r = (i / n) | 0, c = i % n, m = ~(rows[r] | cols[c] | box[bx(r, c)]) & full; let cnt = 0; for (let v = 1; v <= n; v++) if (m & (1 << v)) cnt++; if (cnt < bcnt) { bcnt = cnt; best = t; bm = m; if (cnt <= 1) break; } }
    if (!bcnt) return false;
    [empty[k], empty[best]] = [empty[best], empty[k]];
    const i = empty[k], r = (i / n) | 0, c = i % n, x = bx(r, c), vals = [];
    for (let v = 1; v <= n; v++) if (bm & (1 << v)) vals.push(v);
    if (count === 1) vals.sort(() => Math.random() - 0.5);
    for (const v of vals) { const b = 1 << v; g[i] = v; rows[r] |= b; cols[c] |= b; box[x] |= b; if (rec(k + 1)) return true; rows[r] &= ~b; cols[c] &= ~b; box[x] &= ~b; g[i] = 0; }
    [empty[k], empty[best]] = [empty[best], empty[k]];
    return false;
  };
  rec(0); return found;
}
window.sdNew = function (lv) {
  if (!GDEF.sudoku.lv.some(x => x[0] === lv)) lv = gLv('sudoku');
  const [t, z] = lv.split('-'), n = +t, N = n * n, sol = Array(N).fill(0); sd8Solve(sol, n, 1);
  const puz = sol.slice(), order = Array.from({ length: N }, (_, i) => i).sort(() => Math.random() - 0.5); let giv = N;
  for (const i of order) { if (giv <= SD8_GIV[n][z]) break; const keep = puz[i]; puz[i] = 0; if (sd8Solve(puz.slice(), n, 2) !== 1) puz[i] = keep; else giv--; }
  SD = { lv, n, sol, puz, cur: puz.slice(), notes: Array(N).fill(0), mist: 0, hints: 0, start: Date.now(), acc: 0, done: false };
  sdSel = -1; playSave(G_NS + 'sudoku', sdSnap());
};
const sd8Z = () => g8Split('sudoku', SD.lv)[1];
const sd8Err = () => ['easy', 'mid'].includes(sd8Z());
const sd8Help = () => sd8Z() !== 'expert';
window.openSudoku = function () {
  const t = tdGet(G_NS + 'sudoku', null);
  if (t && t.sol && t.puz) { if (!String(t.lv).includes('-')) { t.lv = g8Map('sudoku', t.lv); t.n = 9; } if (!t.n) t.n = Math.round(Math.sqrt(t.sol.length)); SD = t; }
  if (!SD || !SD.n) sdNew(gLv('sudoku'));
  SD.start = Date.now();
  toolSheet(T_('Sudoku'), '<div id="sdWrap"></div>', () => { if (SD) playSave(G_NS + 'sudoku', sdSnap(), true); clearInterval(sdIv); });
  sudokuRender(); clearInterval(sdIv);
  sdIv = setInterval(() => { const el = $('#sdTime'); if (!el) { clearInterval(sdIv); return; } if (!SD.done) el.textContent = fmtClock(SD.acc + Date.now() - SD.start); }, 1000);
};
window.sudokuRender = function () {
  const w = $('#sdWrap'); if (!w || !SD) return; const n = SD.n, [br, bc] = sd8Dims(n), err = sd8Err(), lives = gSet('sudoku').lives;
  const selV = sdSel >= 0 ? SD.cur[sdSel] : 0, sr = (sdSel / n) | 0, sc = sdSel % n, bxOf = (r, c) => ((r / br) | 0) * 10 + ((c / bc) | 0);
  let cells = '';
  for (let i = 0; i < n * n; i++) {
    const v = SD.cur[i], given = SD.puz[i], r = (i / n) | 0, c = i % n;
    const same = sdSel >= 0 && (r === sr || c === sc || bxOf(r, c) === bxOf(sr, sc));
    const wrong = v && !given && v !== SD.sol[i] && (err || SD.done);
    const inner = v ? v : SD.notes[i] ? '<span class="nt n' + n + '">' + Array.from({ length: n }, (_, k) => '<i>' + (SD.notes[i] & (1 << (k + 1)) ? k + 1 : '') + '</i>').join('') + '</span>' : '';
    cells += '<button class="sc ' + (given ? 'g ' : '') + (i === sdSel ? 'sel ' : same ? 'hl ' : '') + (selV && v === selV ? 'same ' : '') + (wrong ? 'bad ' : '') + (r && r % br === 0 ? 'bt ' : '') + (c && c % bc === 0 ? 'bl' : '') + '" data-act="sd-cell" data-i="' + i + '">' + inner + '</button>';
  }
  const empty = SD.cur.filter(v => !v).length;
  w.innerHTML = gLvBar('sudoku', SD.lv, 'sd-lv') +
    '<div class="g-top"><div class="g-score"><span>' + tr('Süre') + '</span><b id="sdTime">' + fmtClock(SD.done ? SD.acc : SD.acc + Date.now() - SD.start) + '</b></div>' +
    (err || SD.done || lives ? '<div class="g-score"><span>' + tr('Hata') + '</span><b>' + SD.mist + (lives ? '/3' : '') + '</b></div>' : '<div class="g-score"><span>' + tr('Boş') + '</span><b>' + empty + '</b></div>') + '<button class="btn" data-act="sd-new">' + tr('Yeni') + '</button></div>' +
    (SD.done && SD.gave ? '<div class="w-end">' + (SD.lost3 ? Lx('3 hata yaptın, oyun bitti.', 'Three mistakes, game over.') : tr('Çözüm gösterildi')) + '</div>' : '') +
    '<div class="sd8 n' + n + '" style="--n:' + n + '">' + cells + '</div>' +
    '<div class="sd-pad" style="grid-template-columns:repeat(' + n + ',1fr)">' + Array.from({ length: n }, (_, k) => k + 1).map(d => '<button class="sp" data-act="sd-num" data-n="' + d + '">' + d + '<small>' + (n - SD.cur.filter(v => v === d).length || '') + '</small></button>').join('') + '</div>' +
    '<div class="tool-actions"><button class="btn ' + (sdNotes ? 'primary' : '') + '" data-act="sd-notes">' + icon('pen', 'sm') + ' <span>' + tr('Not') + '</span></button><button class="btn" data-act="sd-erase">' + tr('Sil') + '</button>' + (sd8Help() ? '<button class="btn" data-act="sd-hint">' + tr('İpucu') + '</button>' : '') + (SD.done ? '' : '<button class="btn" data-act="sd-give">' + tr('Pes et') + '</button>') + '</div>' +
    gPanel('sudoku', SD.lv);
  translateTree(w); g7Post('sudoku');
};
window.sdCheckDone = function () {
  if (SD.cur.every((v, i) => v === SD.sol[i])) {
    SD.done = true; SD.acc += Date.now() - SD.start; const secs = Math.round(SD.acc / 1000);
    gRec('sudoku', SD.lv, { won: true, v: secs, noBest: SD.hints > 0, x: { note: (SD.mist ? Lx(SD.mist + ' hata', SD.mist + ' mistakes') : '') + (SD.hints ? Lx(' · ' + SD.hints + ' ipucu', ' · ' + SD.hints + ' hints') : '') } });
    toast(Lx('Tebrikler! ' + fmtClock(SD.acc), 'Well done! ' + fmtClock(SD.acc)));
  } else if (SD.cur.every(v => v) && !sd8Err()) toast(tr('Bütün kareler dolu ama bir yerde hata var'));
};
Object.assign(ACTIONS, {
  'sd-num': el => {
    if (sdSel < 0 || SD.done || SD.puz[sdSel]) return; const n = +el.dataset.n, i = sdSel;
    if (sdNotes) SD.notes[i] ^= (1 << n);
    else {
      SD.cur[i] = n; SD.notes[i] = 0;
      if (n !== SD.sol[i]) { SD.mist++; if ((sd8Err() || gSet('sudoku').lives) && navigator.vibrate) navigator.vibrate(80); }
      else if (gSet('sudoku').autonote) { const N = SD.n, [br, bc] = sd8Dims(N), r = (i / N) | 0, c = i % N; for (let k = 0; k < N * N; k++) { const rr = (k / N) | 0, cc = k % N; if (rr === r || cc === c || (((rr / br) | 0) === ((r / br) | 0) && ((cc / bc) | 0) === ((c / bc) | 0))) SD.notes[k] &= ~(1 << n); } }
      if (gSet('sudoku').lives && SD.mist >= 3) { SD.acc += Date.now() - SD.start; SD.done = true; SD.gave = true; SD.lost3 = true; SD.cur = SD.sol.slice(); gRec('sudoku', SD.lv, { won: false, x: { note: Lx('3 hata', '3 mistakes') } }); }
      else sdCheckDone();
    }
    playSave(G_NS + 'sudoku', sdSnap()); sudokuRender();
  },
  'sd-hint': () => { if (SD.done || !sd8Help()) return; const i = sdSel >= 0 && SD.cur[sdSel] !== SD.sol[sdSel] ? sdSel : SD.cur.findIndex((v, k) => v !== SD.sol[k]); if (i < 0) return; SD.cur[i] = SD.sol[i]; SD.notes[i] = 0; sdSel = i; SD.hints = (SD.hints || 0) + 1; sdCheckDone(); playSave(G_NS + 'sudoku', sdSnap()); sudokuRender(); }
});

/* ===================== Kelime / Wordle: 4, 5 ve 6 harf ===================== */
const WD8 = {};
const wLen = lv => +String(lv).split('-')[0] || 5;
async function wLoad(lang, L) {
  const k = lang + L; if (WD8[k]) return WD8[k];
  if (L === 5) { WD8[k] = await wordsLoad(lang); return WD8[k]; }
  const txt = await (await fetch('words-' + lang + '-' + L + '.txt')).text();
  const [a, v] = txt.split('\n'); const split = s => { const out = [], arr = Array.from(s || ''); for (let i = 0; i + L <= arr.length; i += L) out.push(arr.slice(i, i + L).join('')); return out; };
  const answers = split(a); WD8[k] = { answers, valid: new Set(split(v).concat(answers)) }; return WD8[k];
}
const wList = (lang, lv) => WD8[lang + wLen(lv)];
window.wordFor = (lang, mode, lv) => {
  lv = lv || gLv('word' + lang); const d = wList(lang, lv), ans = d.answers;
  if (mode === 'daily') { const r = rngOf(seedOf('w|' + lang + '|' + lv + '|' + today())); return ans[Math.floor(r() * ans.length)]; }
  return ans[rnd(ans.length)];
};
window.wState = (lang, mode) => {
  if (mode === 'daily') g7WordPast(lang);
  const lv = gLv('word' + lang), L = wLen(lv); let s = tdGet(w6Key(lang, mode, lv), null);
  const fresh = () => ({ day: mode === 'daily' ? today() : undefined, target: wordFor(lang, mode, lv), guesses: [], cur: '', done: false, won: false, lv });
  if (mode === 'daily') { if (!s || s.day !== today() || !s.target || Array.from(s.target).length !== L) s = fresh(); s.lv = lv; }
  else if (!s || !s.target || !W_TRIES[s.lv] || !String(s.lv).includes('-') || (s.lv !== lv && !s.guesses.length && !s.done) || Array.from(s.target).length !== wLen(s.lv)) s = fresh();
  return s;
};
window.wScore = function (guess, target) {
  const g = Array.from(guess), t = Array.from(target), L = t.length, res = Array(L).fill('b'), left = {};
  for (let i = 0; i < L; i++) { if (g[i] === t[i]) res[i] = 'g'; else left[t[i]] = (left[t[i]] || 0) + 1; }
  for (let i = 0; i < L; i++) if (res[i] !== 'g' && left[g[i]]) { res[i] = 'y'; left[g[i]]--; }
  return res;
};
window.wHardCheck = function (s, guess) {
  const C = WCFG[WG.lang], g = Array.from(guess);
  for (const prev of s.guesses) {
    const sc = wScore(prev, s.target), p = Array.from(prev), need = {};
    for (let i = 0; i < p.length; i++) if (sc[i] === 'g' && g[i] !== p[i]) return Lx((i + 1) + '. harf ' + C.up(p[i]) + ' olmalı', 'Letter ' + (i + 1) + ' must be ' + C.up(p[i]));
    for (let i = 0; i < p.length; i++) if (sc[i] !== 'b') need[p[i]] = (need[p[i]] || 0) + 1;
    for (const x in need) if (g.filter(y => y === x).length < need[x]) return Lx('Tahminde ' + C.up(x) + ' olmalı', 'Guess must contain ' + C.up(x));
  }
  return '';
};
const W8_F = [['f', 'g', 'ğ', 'ı', 'o', 'd', 'r', 'n', 'h', 'p'], ['u', 'i', 'e', 'a', 'ü', 't', 'k', 'm', 'l', 'y', 'ş'], ['ENTER', 'j', 'ö', 'v', 'c', 'ç', 'z', 's', 'b', 'DEL']];
window.openWord = async function (lang) {
  WG.lang = lang; WG.s = null; toolSheet(WCFG[lang].title, '<div id="wdWrap"><div class="empty">' + tr('Kelimeler yükleniyor…') + '</div></div>');
  try { await Promise.all([4, 5, 6].map(L => wLoad(lang, L))); } catch (e) { const w = $('#wdWrap'); if (w) w.innerHTML = '<div class="empty">' + tr('Kelime listesi yüklenemedi.') + '</div>'; return; }
  WG.s = wState(lang, WG.mode); wordRender();
};
window.wordRender = function () {
  const w = $('#wdWrap'); if (!w || !WG.s || !wList(WG.lang, WG.s.lv)) return; const C = WCFG[WG.lang], s = WG.s, L = wLen(s.lv), T = wTries(s.lv);
  const letterState = {}; s.guesses.forEach(g => wScore(g, s.target).forEach((r, i) => { const x = Array.from(g)[i], p = letterState[x]; if (r === 'g' || (r === 'y' && p !== 'g') || !p) letterState[x] = r === 'b' && p ? p : r; }));
  let rows = '';
  for (let r = 0; r < T; r++) {
    const g = s.guesses[r], sc = g ? wScore(g, s.target) : null, letters = g ? Array.from(g) : (r === s.guesses.length && !s.done ? Array.from(s.cur) : []);
    rows += '<div class="wr ' + (r === s.guesses.length && !s.done ? 'cur' : '') + '" style="grid-template-columns:repeat(' + L + ',1fr)">' + Array.from({ length: L }, (_, i) => '<div class="wt ' + (sc ? sc[i] : letters[i] ? 'f' : '') + '">' + (letters[i] ? C.up(letters[i]) : '') + '</div>').join('') + '</div>';
  }
  const rowsKb = WG.lang === 'tr' && gSet('wordtr').kb === 'f' ? W8_F : C.rows;
  const kb = rowsKb.map(row => '<div class="kr">' + row.map(k => '<button class="kk ' + (k.length > 1 ? 'wide ' : '') + (letterState[k] || '') + '" data-act="wd-key" data-k="' + k + '">' + (k === 'ENTER' ? tr('Gir') : k === 'DEL' ? '⌫' : C.up(k)) + '</button>').join('') + '</div>').join('');
  const ds = wDailyStreak();
  w.innerHTML = '<div class="seg tool-seg"><button class="' + (WG.mode === 'daily' ? 'on' : '') + '" data-act="wd-mode" data-v="daily">' + tr('Günün kelimesi') + '</button><button class="' + (WG.mode === 'free' ? 'on' : '') + '" data-act="wd-mode" data-v="free">' + tr('Serbest') + '</button></div>' +
    gLvBar(wGame(), s.lv, 'wd-lv') +
    '<div class="wgrid L' + L + (T > 6 ? ' t7' : '') + '" id="wGrid">' + rows + '</div>' +
    (s.done ? '<div class="w-end">' + (s.won ? tr('Bildin!') : s.gave ? Lx('Pes ettin. Kelime: ', 'You gave up. Word: ') : Lx('Kelime: ', 'Word: ')) + ' <b>' + C.up(s.target) + '</b>' + (WG.mode === 'free' ? ' <button class="btn" data-act="wd-next">' + tr('Yeni kelime') + '</button>' : '<span class="muted sm"> · ' + tr('Yarın yeni kelime') + '</span>') + '</div>'
      : '<div class="w-acts"><span class="muted sm">' + Lx((T - s.guesses.length) + ' hakkın kaldı', (T - s.guesses.length) + ' tries left') + (WG.mode === 'daily' && ds.streak ? ' · ' + Lx('günlük seri ' + ds.streak, 'daily streak ' + ds.streak) : '') + '</span><button class="link" data-act="wd-give">' + tr('Pes et, kelimeyi göster') + '</button></div>') +
    '<div class="wkb">' + kb + '</div>' + gPanel(wGame(), s.lv);
  translateTree(w); g7Post(wGame());
};
window.wordKey = function (k) {
  const s = WG.s; if (!s || s.done) return; const C = WCFG[WG.lang], L = wLen(s.lv), cur = Array.from(s.cur);
  if (k === 'DEL') { cur.pop(); s.cur = cur.join(''); }
  else if (k === 'ENTER') {
    if (cur.length < L) { wShake(); return toast(Lx(L + ' harf gerekli', L + ' letters needed')); }
    if (!wList(WG.lang, s.lv).valid.has(s.cur)) { wShake(); return toast(tr('Listede yok')); }
    const z = g8Split(wGame(), s.lv)[1]; if (z === 'hard' || z === 'expert') { const m = wHardCheck(s, s.cur); if (m) { wShake(); return toast(m); } }
    s.guesses.push(s.cur); s.cur = '';
    const won = s.guesses[s.guesses.length - 1] === s.target;
    if (won || s.guesses.length >= wTries(s.lv)) wFinish(s, won, false);
  } else if (C.alpha.test(k) && cur.length < L) { cur.push(k); s.cur = cur.join(''); }
  wSave(WG.lang, WG.mode, s); wordRender();
};
Object.assign(ACTIONS, {
  'wd-lv': async el => {
    const v = el.dataset.v, s = WG.s; if (!s || s.lv === v) return;
    if (WG.mode === 'free' && wdMid()) { if (!ask(G7_QL())) return; s.done = true; g7Quit(wGame(), s.lv, C_up(s.target) + ' · ' + Lx('yarıda bırakıldı', 'abandoned')); }
    try { await wLoad(WG.lang, wLen(v)); } catch (e) { return toast(tr('Kelime listesi yüklenemedi.')); }
    gLvSet(wGame(), v);
    if (WG.mode === 'free') { WG.s = { target: wordFor(WG.lang, 'free', v), guesses: [], cur: '', done: false, won: false, lv: v }; wSave(WG.lang, 'free', WG.s); }
    else WG.s = wState(WG.lang, 'daily');
    wordRender();
  },
  'wd-next': () => { const lv = gLv(wGame()); WG.s = { target: wordFor(WG.lang, 'free', lv), guesses: [], cur: '', done: false, won: false, lv }; wSave(WG.lang, 'free', WG.s); wordRender(); }
});

/* ===================== ayarlar: yeni seçenekler ve gruplar ===================== */
G7DEF.common = [['autoNew', 'bool', 'Bitince yeni oyunu kendiliğinden başlat', false, '2 saniye sonra'], ['fx', 'bool', 'Kazanınca kutlama', true],
  ['big', 'bool', 'Büyük kareler', false, 'Kareler ve harfler daha iri'], ['hideTime', 'bool', 'Süreyi gizle', false, 'Süre yine kaydedilir'], ['stats', 'bool', 'İstatistikleri oyunun altında göster', true], ['vib', 'bool', 'Titreşim', true]];
G7DEF.mines = G7DEF.mines.concat([['qmark', 'bool', 'Soru işareti', false, 'Basılı tutunca: bayrak → ? → boş']]);
G7DEF.sudoku = G7DEF.sudoku.concat([['lives', 'bool', '3 hatada oyun biter', false, 'Klasik zorlu mod; hatalar sayılır']]);
G7DEF.wordtr = G7DEF.wordtr.concat([['kb', 'seg', 'Klavye', [['q', 'Q klavye'], ['f', 'F klavye']], 'q']]);
G7DEF.hunt = G7DEF.hunt.concat([['sort', 'bool', 'Bulduklarını alfabetik sırala', false]]);
const G8_GRP = { autoNew: 'Oynanış', long: 'Oynanış', chord: 'Oynanış', qmark: 'Oynanış', autonote: 'Oynanış', lives: 'Oynanış', timer: 'Oynanış', time: 'Oynanış', autox: 'Oynanış', kb: 'Oynanış', sort: 'Oynanış',
  sound: 'Ses ve titreşim', vib: 'Ses ve titreşim', fx: 'Ses ve titreşim' }; // gerisi Görünüm
window.g7PanelHtml = function (g) {
  const v = gSet(g), groups = { 'Oynanış': '', 'Görünüm': '', 'Ses ve titreşim': '' };
  g7Defs(g).forEach(d => {
    const [k, type, label] = d, desc = type === 'seg' ? d[5] : d[4], grp = G8_GRP[k] || 'Görünüm';
    groups[grp] += type === 'bool'
      ? '<div class="set-row"><div class="grow"><div>' + tr(label) + '</div>' + (desc ? '<div class="sub">' + tr(desc) + '</div>' : '') + '</div><button class="switch ' + (v[k] ? 'on' : '') + '" data-act="g7-set" data-k="' + k + '" aria-label="' + esc(tr(label)) + '"></button></div>'
      : '<div class="set-row g8-segrow"><div class="grow"><div>' + tr(label) + '</div>' + (desc ? '<div class="sub">' + tr(desc) + '</div>' : '') + '</div><div class="seg tool-seg">' + d[3].map(o => '<button class="' + (v[k] === o[0] ? 'on' : '') + '" data-act="g7-set" data-k="' + k + '" data-v="' + o[0] + '">' + tr(o[1]) + '</button>').join('') + '</div></div>';
  });
  return '<div class="g7-ph"><b>' + Lx('Oyun ayarları', 'Game settings') + '</b><button class="link" data-act="g7-gear">' + tr('Kapat') + '</button></div>' +
    Object.keys(groups).filter(x => groups[x]).map(x => '<div class="g7-sub">' + tr(x) + '</div>' + groups[x]).join('') +
    '<div class="g8-pfoot"><button class="btn" data-act="g8-stats">' + icon('chart', 'sm') + ' <span>' + Lx('Tüm oyun istatistikleri', 'All game stats') + '</span></button><button class="link" data-act="g8-reset-set">' + Lx('Ayarları varsayılana döndür', 'Reset settings') + '</button></div>';
};
ACTIONS['g8-reset-set'] = () => { const g = S.g7cur; if (!g || !ask(Lx('Bu oyunun ayarları varsayılana dönsün mü?', 'Reset this game’s settings?'))) return; tdSet(G_NS + 'set.' + g, {}); if (g === 'bkbi') tdSet(G_NS + 'bkbi.cfg', { timer: true }); g7Rerender(g); };
/* görünüm ve oynanış ayarlarını uygula */
(function () {
  const post = g7Post;
  window.g7Post = function (g) {
    post(g); const w = $('#' + G7_WRAPID[g]); if (!w || S.g7cur !== g) return; const v = gSet(g);
    w.classList.toggle('g8-big', !!v.big); w.classList.toggle('g8-notime', !!v.hideTime);
    if (g === 'mines' && MS) w.style.setProperty('--msw', MS.w);
    if (g === 'mines' && MS) $$('.mc', w).forEach((el, i) => { const c = MS.cells[i]; if (c && c.q && !c.o && !c.f) { el.textContent = '?'; el.classList.add('q'); } });
    if (g === 'hunt' && v.sort) { const f = $('.hu-found', w); if (f) Array.from(f.children).sort((a, b) => a.textContent.localeCompare(b.textContent, 'tr')).forEach(x => f.appendChild(x)); }
  };
  const mf = msFlag;
  window.msFlag = function (i) {
    const c = MS && MS.cells[i]; if (!c || c.o || MS.ended) return;
    if (!gSet('mines').qmark) { c.q = 0; return mf(i); }
    if (c.f) { c.f = 0; c.q = 1; } else if (c.q) c.q = 0; else c.f = 1;
    minesRender();
  };
})();
/* kazanınca kutlama; bitince yeni oyun */
const G8_NEW = { mines: 'ms-new', sudoku: 'sd-new', nono: 'nn-new', code: 'cd-new', hunt: 'hu-new', wordtr: 'wd-next', worden: 'wd-next' };
(function () {
  const rec = gRec;
  window.gRec = function (g, lv, r) {
    const out = rec(g, lv, r), x = r.x || {};
    if (S.g7cur === g && !x.quit) {
      const v = gSet(g);
      if (r.won && v.fx && g !== 'bkbi') g8Confetti();
      if (v.autoNew && G8_NEW[g] && !(g.startsWith('word') && WG.mode !== 'free')) setTimeout(() => { if (S.g7cur !== g) return; const done = { mines: () => MS && MS.ended, sudoku: () => SD && SD.done, nono: () => NN && NN.done, code: () => CD && CD.done, hunt: () => HU && HU.done, wordtr: () => WG.s && WG.s.done, worden: () => WG.s && WG.s.done }[g](); if (done) ACTIONS[G8_NEW[g]](); }, 2200);
    }
    return out;
  };
})();
function g8Confetti() {
  if (settings().calm) return; const box = document.createElement('div'); box.className = 'g8-conf'; const cols = ['#F59E0B', '#22C55E', '#3B82F6', '#EF4444', '#A855F7', '#14B8A6'];
  for (let i = 0; i < 46; i++) { const p = document.createElement('i'); p.style.cssText = 'left:' + (Math.random() * 100) + '%;background:' + cols[i % cols.length] + ';animation-delay:' + (Math.random() * 0.4).toFixed(2) + 's;animation-duration:' + (1.4 + Math.random() * 1.1).toFixed(2) + 's;transform:rotate(' + Math.round(Math.random() * 360) + 'deg)'; box.appendChild(p); }
  document.body.appendChild(box); setTimeout(() => box.remove(), 3000);
}

/* ===================== genel istatistik sayfası ===================== */
function g8AllStats() {
  const out = []; GAMES.forEach(gm => { const g = gm[0]; if (!GDEF[g]) return; GDEF[g].lv.forEach(l => { const s = gS(g, l[0]); if (s.played) out.push({ g, name: gm[1], icon: gm[3], lv: l[0], lvName: l[1], s }); }); });
  return out;
}
function g8BestTxt(g, lv, v) { if (v == null) return '—'; const u = GDEF[g].unit; if (u === 'tries') { G4CTX = g; try { return v + '/' + wTries(lv); } finally { G4CTX = null; } } return u === 'time' ? fmtClock(v * 1000) : String(v); }
function openGStats() {
  const all = g8AllStats(), hist = [];
  all.forEach(a => a.s.hist.forEach(h => hist.push(Object.assign({ g: a.g, name: a.name, lv: a.lv, lvName: a.lvName }, h))));
  hist.sort((a, b) => b.t - a.t);
  const played = all.reduce((n, a) => n + a.s.played, 0), wl = all.filter(a => GDEF[a.g].unit !== 'score'), wp = wl.reduce((n, a) => n + a.s.played, 0), ww = wl.reduce((n, a) => n + a.s.won, 0);
  const days = new Set(hist.map(h => ymd(new Date(h.t))));
  let streak = 0; for (let d = today(); days.has(d); d = addDays(d, -1)) streak++;
  let longest = 0, run = 0; Array.from(days).sort().forEach((d, i, arr) => { run = i && addDays(arr[i - 1], 1) === d ? run + 1 : 1; longest = Math.max(longest, run); });
  const per = {}; all.forEach(a => { const p = per[a.g] = per[a.g] || { g: a.g, name: a.name, icon: a.icon, played: 0, won: 0, last: 0, top: null }; p.played += a.s.played; p.won += a.s.won; const lt = a.s.hist.length ? a.s.hist[a.s.hist.length - 1].t : 0; p.last = Math.max(p.last, lt); if (!p.top || a.s.played > p.top.s.played) p.top = a; });
  const fav = Object.values(per).sort((a, b) => b.played - a.played)[0];
  // son 30 gün
  const d30 = []; for (let i = 29; i >= 0; i--) { const d = addDays(today(), -i); d30.push([d, hist.filter(h => ymd(new Date(h.t)) === d).length]); }
  const mx = Math.max(1, ...d30.map(x => x[1]));
  let h = '';
  if (!played) h = '<div class="empty">' + Lx('Henüz oyun oynanmadı. Bir oyun bitince burada görünür.', 'No games yet.') + '</div>';
  else {
    h += '<div class="g-tiles g8-sum">' + [[played, Lx('Oyun', 'Games')], [wp ? '%' + Math.round(ww / wp * 100) : '—', Lx('Kazanma', 'Win rate')], [days.size, Lx('Oynanan gün', 'Days played')], [streak, Lx('Gün serisi', 'Day streak')], [longest, Lx('En uzun seri', 'Longest streak')], [fav ? esc(tr(fav.name)) : '—', Lx('En çok', 'Most played')]].map(t => '<div><b>' + t[0] + '</b><span>' + t[1] + '</span></div>').join('') + '</div>';
    h += '<div class="g7-sub">' + Lx('Son 30 gün', 'Last 30 days') + '</div><div class="g-chart g8-chart">' + d30.map(x => '<i class="' + (x[0] === today() ? 'best' : '') + '" style="height:' + (x[1] ? Math.max(6, Math.round(x[1] / mx * 100)) : 2) + '%" title="' + esc(fmtShort(x[0]) + ' · ' + x[1]) + '"></i>').join('') + '</div><div class="g-chart-l muted sm"><span>' + fmtShort(d30[0][0]) + '</span><span>' + Lx('bugün', 'today') + '</span></div>';
    const s6 = typeof g6MonthSum === 'function' ? g6MonthSum() : null;
    if (s6) h += '<p class="muted sm">' + Lx('Bu ay ' + s6.p + ' oyun, ' + s6.w + ' galibiyet' + (s6.lp ? ' · geçen ay ' + s6.lp + ' oyun' : ''), 'This month ' + s6.p + ' games, ' + s6.w + ' wins') + '</p>';
    h += '<div class="g7-sub">' + Lx('Oyunlar', 'Games') + '</div><div class="g8-games">' + Object.values(per).sort((a, b) => b.played - a.played).map(p => {
      const u = GDEF[p.g].unit, t = p.top;
      return '<button class="g8-game" data-act="game-open" data-k="' + p.g + '">' + icon(p.icon) + '<div class="grow"><b>' + esc(tr(p.name)) + '</b><span class="muted sm">' + Lx(p.played + ' oyun', p.played + ' games') + (u !== 'score' ? ' · %' + Math.round(p.won / p.played * 100) + Lx(' kazanma', ' won') : '') + ' · ' + Lx('son ', 'last ') + shortDate(p.last) + '</span><span class="sm">' + Lx('En çok: ', 'Most: ') + esc(t.lvName) + ' · ' + Lx('rekor ', 'best ') + g8BestTxt(p.g, t.lv, t.s.best) + '</span></div>' + icon('right', 'sm') + '</button>';
    }).join('') + '</div>';
    h += '<div class="g7-sub">' + Lx('Rekorlar', 'Records') + '</div><div class="g-lvtab g8-rec"><div class="g-lvrow head"><span>' + Lx('Oyun', 'Game') + '</span><span>' + Lx('Tip · zorluk', 'Type · level') + '</span><span>' + Lx('Oyun', 'Played') + '</span><span>' + Lx('Rekor', 'Best') + '</span></div>' +
      all.slice().sort((a, b) => a.name.localeCompare(b.name, 'tr') || b.s.played - a.s.played).map(a => '<div class="g-lvrow"><span>' + esc(tr(a.name)) + '</span><span>' + esc(a.lvName) + '</span><span>' + a.s.played + '</span><b>' + (a.s.best != null ? '🏆 ' : '') + g8BestTxt(a.g, a.lv, a.s.best) + '</b></div>').join('') + '</div>';
    h += '<div class="g7-sub">' + Lx('Son oyunlar', 'Recent games') + '</div><div class="card g8-recent">' + hist.slice(0, 20).map(x => '<div class="gh-row"><span>' + shortDate(x.t) + '</span><span class="grow">' + esc(tr(x.name)) + ' <span class="muted sm">' + esc(x.lvName) + '</span></span><b>' + (x.won ? (x.v != null ? gFmt(x.g, x.v) : '✓') : x.gave ? tr('pes edildi') : x.quit ? Lx('yarım', 'quit') : '✗') + '</b></div>').join('') + '</div>';
  }
  toolSheet(Lx('Oyun istatistikleri', 'Game statistics'), '<div id="gsWrap">' + h + '</div>');
}
ACTIONS['g8-stats'] = () => { if ($('#sheetRoot').classList.contains('open')) { closeSheet(); setTimeout(openGStats, 60); } else openGStats(); };
ICONS.chart = ICONS.chart || '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>';
/* Oyunlar sekmesindeki ay özetinde ve Menü'de istatistik bağlantısı */
(function () {
  const vt = viewTools;
  window.viewTools = () => { const h = vt(); if (S.toolsSub !== 'games') return h; return h.replace('<div class="tool-grid">', '<button class="btn block g8-statbtn" data-act="g8-stats">' + icon('chart', 'sm') + ' <span>' + Lx('Tüm oyun istatistikleri', 'All game stats') + '</span></button><div class="tool-grid">'); };
})();

(function () {
  const add = { 'Tip': 'Type', 'Zorluk': 'Difficulty', '4 harf': '4 letters', '5 harf': '5 letters', '6 harf': '6 letters', '7 harf': '7 letters', '8 harf': '8 letters', '9 harf': '9 letters', '4 yer': '4 slots', '5 yer': '5 slots', '6 yer': '6 slots', '6×6 Mini': '6×6 Mini', '9×9 Klasik': '9×9 Classic',
    'Oynanış': 'Gameplay', 'Görünüm': 'Appearance', 'Ses ve titreşim': 'Sound & vibration', 'Bitince yeni oyunu kendiliğinden başlat': 'Start a new game automatically', '2 saniye sonra': 'after 2 seconds', 'Kazanınca kutlama': 'Celebrate wins', 'Büyük kareler': 'Large board',
    'Kareler ve harfler daha iri': 'Bigger cells and letters', 'Süreyi gizle': 'Hide the timer', 'Süre yine kaydedilir': 'Time is still recorded', 'Soru işareti': 'Question marks', 'Basılı tutunca: bayrak → ? → boş': 'Long press: flag → ? → empty', '3 hatada oyun biter': 'Game over after 3 mistakes',
    'Klasik zorlu mod; hatalar sayılır': 'Classic hard mode; mistakes count', 'Klavye': 'Keyboard', 'Q klavye': 'Q keyboard', 'F klavye': 'F keyboard', 'Bulduklarını alfabetik sırala': 'Sort found words A–Z', 'Hata': 'Mistakes', 'Not': 'Notes', 'Günün kelimesi': 'Word of the day', 'Serbest': 'Free play' };
  for (const k in add) if (!(k in EN)) EN[k] = add[k];
})();
