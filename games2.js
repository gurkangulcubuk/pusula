'use strict';
/* PUSULA 1.16 — Bir Kelime Bir İşlem (günün turları + serbest) ve Nonogram. tools.js'in yardımcılarını kullanır. */
GAMES.push(['bkbi', 'Bir Kelime Bir İşlem', 'Harflerle en uzun kelime, sayılarla hedef', 'calc'], ['nono', 'Nonogram', 'Sayılara göre boya, resmi bul', 'grid']);
(function () {
  const orig = ACTIONS['game-open'];
  ACTIONS['game-open'] = el => { const k = el.dataset.k; if (k === 'bkbi') { unlockAudio(); return openBkbi(); } if (k === 'nono') { unlockAudio(); return openNono(); } return orig(el); };
})();

/* ----- ortak: tohumlu rastgele ----- */
function seedOf(s) { let h = 1779033703 ^ s.length; for (let i = 0; i < s.length; i++) { h = Math.imul(h ^ s.charCodeAt(i), 3432918353); h = h << 13 | h >>> 19; } return h >>> 0; }
function rngOf(seed) { let a = seed >>> 0; return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const pick = (r, arr) => arr[Math.floor(r() * arr.length)];
function shuffleR(r, arr) { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }

/* ===================== Bir Kelime Bir İşlem ===================== */
const TR_ABC = Array.from('abcçdefgğhıijklmnoöprsştuüvyz');
const UP = s => String(s).toLocaleUpperCase('tr-TR');
let BKW = null; // { all: Set, byLen: {n: []} }
async function bkWords() {
  if (BKW) return BKW;
  const txt = await (await fetch('words-tr-all.txt')).text();
  const all = txt.split('\n').map(x => x.trim()).filter(Boolean); const byLen = {};
  all.forEach(w => { const n = Array.from(w).length; (byLen[n] = byLen[n] || []).push(w); });
  BKW = { all: new Set(all), list: all, byLen }; return BKW;
}
const BK_SETS = 4; // günde 4 tur: her tur bir kelime + bir işlem
/* 1.25 seviyeler: harf sayısı, joker, süre, hedef aralığı */
const BK_LV = { easy: { n: 9, joker: true, time: 90, tmin: 101, tmax: 400, steps: 3 }, normal: { n: 8, joker: true, time: 60, tmin: 101, tmax: 999, steps: 3 }, hard: { n: 8, joker: false, time: 45, tmin: 400, tmax: 999, steps: 4 } };
const bkP = () => BK_LV[BK && BK.lv] || BK_LV.normal;
/* 5.4: gerçek yarışmadaki gibi: harfler torbadan rastgele (Türkçe harf sıklığına göre, 3-4 sesli), içinden n harfli kelime çıkması garanti değil */
const BK_VOW = { a: 12, e: 9, i: 8.6, 'ı': 5.1, u: 3.2, o: 2.5, 'ü': 1.9, 'ö': 0.8 };
const BK_CON = { n: 7.5, r: 6.9, l: 5.9, k: 4.7, d: 4.6, m: 3.8, y: 3.3, t: 3, s: 3, b: 2.8, 'ş': 1.8, z: 1.5, g: 1.3, 'ç': 1.2, h: 1.2, 'ğ': 1.1, v: 1, c: 1, p: 0.8, f: 0.5, j: 0.1 };
function bkDraw(r, W, used) { const ks = Object.keys(W); for (let t = 0; t < 50; t++) { let x = r() * ks.reduce((a, k) => a + W[k], 0), k = ks[0]; for (const c of ks) { x -= W[c]; if (x <= 0) { k = c; break; } } const lim = /[ğj]/.test(k) ? 1 : 2; if ((used[k] || 0) < lim) { used[k] = (used[k] || 0) + 1; return k; } } return 'a'; }
function bkKelime(r, n) {
  n = n || 8; const v = n <= 7 ? 3 : n === 8 ? (r() < 0.5 ? 3 : 4) : (r() < 0.6 ? 4 : r() < 0.5 ? 3 : 5), used = {}, out = [];
  for (let i = 0; i < n; i++) out.push(bkDraw(r, i < v ? BK_VOW : BK_CON, used));
  return { letters: shuffleR(r, out), seed: '' };
}
/* 5.4: 5 tek basamaklı sayı + 25/50/75/100'den biri; hedef 3 basamaklı rastgele. Tam sonuca ulaşmak her zaman mümkün değil; en iyi sonuç sonradan hesaplanır */
function bkIslem(r, P) {
  P = P || BK_LV.normal;
  const nums = [1, 2, 3, 4, 5].map(() => 1 + Math.floor(r() * 9)).concat([pick(r, [25, 50, 75, 100])]);
  return { nums: shuffleR(r, nums), target: P.tmin + Math.floor(r() * (P.tmax - P.tmin + 1)), sol: null };
}
/* tüm işlem ağacını tarar; tam sonuç varsa hemen durur, yoksa en yakını bulur. Yalnız sonuca giden adımlar döner */
function bkSolve(nums, target) {
  let best = { d: Infinity, v: null, st: [] }; const st = [];
  for (const v of nums) { const d = Math.abs(v - target); if (d < best.d) best = { d, v, st: [] }; }
  const rec = vals => {
    for (let i = 0; i < vals.length; i++) for (let j = i + 1; j < vals.length; j++) {
      let a = vals[i], b = vals[j]; if (b > a) [a, b] = [b, a];
      const rest = vals.filter((_, k) => k !== i && k !== j), res = [[a + b, '+']];
      if (a > b) res.push([a - b, '−']); if (b > 1) res.push([a * b, '×']); if (b > 1 && a % b === 0) res.push([a / b, '÷']);
      for (const [x, op] of res) {
        st.push({ a, b, op, r: x }); const d = Math.abs(x - target);
        if (d < best.d) { best = { d, v: x, st: st.slice() }; if (!d) return true; }
        if (rest.length && rec(rest.concat(x))) return true;
        st.pop();
      }
    }
    return false;
  };
  if (best.d) rec(nums.slice());
  const need = [best.v], keep = []; // sonuca katkısı olmayan adımları at
  for (let i = best.st.length - 1; i >= 0; i--) { const s = best.st[i], k = need.indexOf(s.r); if (k >= 0) { need.splice(k, 1); keep.unshift(s); need.push(s.a, s.b); } }
  return { d: best.d, v: best.v, steps: keep.map(s => s.a + ' ' + s.op + ' ' + s.b + ' = ' + s.r) };
}
function bkRound(seedStr, P) { const r = rngOf(seedOf(seedStr)); return { k: bkKelime(r, P.n), i: bkIslem(r, P) }; }
function bkLongest(letters, jok) { // harfler (+ joker) ile yazılabilecek en uzun kelimeler
  const cnt = {}; letters.forEach(c => { cnt[c] = (cnt[c] || 0) + 1; });
  let best = 0, out = [];
  for (const w of BKW.list) {
    const a = Array.from(w); if (a.length < best || a.length > letters.length + 1) continue;
    const c = Object.assign({}, cnt); let joker = jok === false ? 0 : 1, ok = true;
    for (const ch of a) { if (c[ch]) c[ch]--; else if (joker) joker--; else { ok = false; break; } }
    if (!ok) continue; if (a.length > best) { best = a.length; out = []; } out.push(w);
  }
  return { best, words: out.slice(0, 8) };
}
/* durum: günlük turlar playSave('bkbi.day') ile eşitlenir; serbest oyun cihazda */
let BK = null;
function bkDay() {
  const d = today(); let s = tdGet(G_NS + 'bkbi.day.' + BK.lv, null);
  if (!s || s.date !== d) s = { date: d, rounds: Array.from({ length: BK_SETS }, () => ({ k: null, i: null })) };
  return s;
}
const bkCfg = () => Object.assign({ timer: true }, tdGet(G_NS + 'bkbi.cfg', {}));
async function openBkbi() {
  toolSheet(T_('Bir Kelime Bir İşlem'), '<div id="bkWrap"><div class="empty">' + tr('Kelimeler yükleniyor…') + '</div></div>', () => { clearInterval(bkIv); }); // günlük sonuç her tur bitişinde birleştirilerek yazılır; kapatınca yazmaz
  try { await bkWords(); } catch (e) { const w = $('#bkWrap'); if (w) w.innerHTML = '<div class="empty">' + tr('Kelime listesi yüklenemedi; bir kez internete bağlıyken aç.') + '</div>'; return; }
  BK = { view: 'home', lv: gLv('bkbi') }; BK.day = bkDay(); bkRender();
}
let bkIv = null;
function bkStart(mode, idx, part) {
  const P = bkP(), seed = mode === 'day' ? 'bkbi|' + BK.day.date + '|' + (BK.lv === 'normal' ? '' : BK.lv + '|') + idx : 'free|' + Date.now();
  const R = bkRound(seed, P); const k = part || 'k'; BK.J = R.k.letters.length; // joker'in sırası
  BK.mode = mode; BK.idx = idx; BK.part = k; BK.R = R; BK.view = 'play';
  BK.word = []; BK.joker = ''; BK.tiles = R.i.nums.map((v, n) => ({ id: 'n' + n, v, used: false })); BK.steps = []; BK.sel = null; BK.op = null; BK.res = null;
  const t = bkCfg().timer ? P.time : 0; BK.end = t ? Date.now() + t * 1000 : 0;
  clearInterval(bkIv); if (t) bkIv = setInterval(() => { const el = $('#bkTime'); if (!el || BK.view !== 'play' || BK.res) return clearInterval(bkIv); const s = Math.ceil((BK.end - Date.now()) / 1000); el.textContent = Math.max(0, s); el.classList.toggle('warn', s <= 10); if (s <= 0) { clearInterval(bkIv); beep(2, 440); bkSubmit(true); } }, 250);
  bkRender();
}
function bkRender() {
  const w = $('#bkWrap'); if (!w || !BK) return;
  w.innerHTML = BK.view === 'home' ? bkHomeHtml() : BK.part === 'k' ? bkKelimeHtml() : bkIslemHtml(); translateTree(w);
}
function bkHomeHtml() {
  const d = BK.day, tot = d.rounds.reduce((a, r) => a + (r.k ? r.k.score : 0) + (r.i ? r.i.score : 0), 0), done = d.rounds.filter(r => r.k && r.i).length;
  return gLvBar('bkbi', BK.lv, 'bk-lv') + '<p class="muted sm" style="margin-top:0">' + tr('Kelime: harflerle en uzun kelimeyi kur. İşlem: 6 sayıyla hedefe ulaş. Her gün her seviyede 4 tur yeni bulmaca gelir; telefonda ve tablette aynıdır.') + '</p>' +
    '<div class="section-title"><span>' + tr('Günün turları') + '</span><span class="muted sm">' + done + '/' + BK_SETS + ' · ' + Lx(tot + ' puan', tot + ' pts') + '</span></div><div class="card bk-days">' +
    d.rounds.map((r, i) => '<div class="bk-day"><b>' + Lx((i + 1) + '. tur', 'Round ' + (i + 1)) + '</b>' +
      '<button class="btn ' + (r.k ? '' : 'primary') + '" data-act="bk-play" data-i="' + i + '" data-p="k" ' + (r.k ? 'disabled' : '') + '>' + tr('Kelime') + (r.k ? ' · ' + r.k.score : '') + '</button>' +
      '<button class="btn ' + (r.i ? '' : 'primary') + '" data-act="bk-play" data-i="' + i + '" data-p="i" ' + (r.i ? 'disabled' : '') + '>' + tr('İşlem') + (r.i ? ' · ' + r.i.score : '') + '</button></div>').join('') + '</div>' +
    '<div class="tool-actions"><button class="btn" data-act="bk-free" data-p="k">' + tr('Serbest kelime') + '</button><button class="btn" data-act="bk-free" data-p="i">' + tr('Serbest işlem') + '</button></div>' +
    '<div class="set-row"><div class="grow"><div>' + tr('Süre sınırı') + '</div><div class="sub">' + Lx(bkP().time + ' sn', bkP().time + ' s') + '</div></div><button type="button" class="switch ' + (bkCfg().timer ? 'on' : '') + '" data-act="bk-timer" aria-label="Aç/kapat"></button></div>' +
    gPanel('bkbi', BK.lv) +
    '<p class="muted sm">' + tr('Puanlama: kelimede harf başına 1 puan, jokeri kullanmazsan +3. İşlemde tam isabet 10, 1–5 uzak 7, 6–10 uzak 5 puan.') + '</p>';
}
const bkTimer = () => BK.end && !BK.res ? '<b id="bkTime" class="bk-time">' + Math.max(0, Math.ceil((BK.end - Date.now()) / 1000)) + '</b>' : '';
const bkHead = t => '<div class="bk-head"><button class="link" data-act="bk-home">‹ ' + tr('Turlar') + '</button><b>' + t + '</b>' + bkTimer() + '</div>';
function bkKelimeHtml() {
  const L = BK.R.k.letters, used = BK.word.map(x => x.i), J = BK.J, P = bkP();
  const tiles = L.map((c, i) => '<button class="bk-tile ' + (used.includes(i) ? 'used' : '') + '" data-act="bk-letter" data-i="' + i + '" ' + (BK.res ? 'disabled' : '') + '>' + UP(c) + '</button>').join('') +
    (P.joker ? '<button class="bk-tile joker ' + (used.includes(J) ? 'used' : '') + '" data-act="bk-joker" ' + (BK.res ? 'disabled' : '') + '>' + (BK.joker ? UP(BK.joker) : '?') + '</button>' : '');
  const word = BK.word.map(x => x.i === J ? '<span class="j">' + UP(BK.joker) + '</span>' : UP(L[x.i])).join('');
  let h = bkHead(Lx((BK.mode === 'day' ? (BK.idx + 1) + '. tur · ' : '') + 'Kelime', (BK.mode === 'day' ? 'Round ' + (BK.idx + 1) + ' · ' : '') + 'Word')) + '<div class="bk-tiles">' + tiles + '</div>' +
    '<div class="bk-word">' + (word || '<span class="muted">' + tr('Harflere dokun') + '</span>') + '</div>';
  if (BK.pickJ) h += '<div class="bk-abc">' + TR_ABC.map(c => '<button class="bk-key" data-act="bk-jset" data-c="' + c + '">' + UP(c) + '</button>').join('') + '</div>';
  if (!BK.res) return h + '<div class="tool-actions"><button class="btn" data-act="bk-back" aria-label="' + Lx('Geri al', 'Undo') + '">' + icon('back', 'sm') + '</button><button class="btn" data-act="bk-clear">' + tr('Temizle') + '</button><button class="btn primary" data-act="bk-submit">' + tr('Kontrol et') + '</button></div>';
  const r = BK.res;
  return h + '<div class="card bk-res"><div class="bk-score">' + (r.ok ? '+' + r.score : '0') + '</div><p>' + esc(r.msg) + '</p><p class="muted sm">' + Lx('En uzun: ', 'Longest: ') + r.best.words.map(x => '<b>' + UP(x) + '</b>').join(', ') + ' (' + Lx(r.best.best + ' harf', r.best.best + ' letters') + ')</p></div>' + bkNextBtn();
}
function bkIslemHtml() {
  const R = BK.R.i; const best = bkBest();
  const tiles = BK.tiles.map(t => '<button class="bk-num ' + (t.used ? 'used' : '') + (BK.sel === t.id ? ' sel' : '') + (t.made ? ' made' : '') + '" data-act="bk-num" data-id="' + t.id + '" ' + (BK.res || t.used ? 'disabled' : '') + '>' + t.v + '</button>').join('');
  let h = bkHead(Lx((BK.mode === 'day' ? (BK.idx + 1) + '. tur · ' : '') + 'İşlem', (BK.mode === 'day' ? 'Round ' + (BK.idx + 1) + ' · ' : '') + 'Numbers')) +
    '<div class="bk-target">' + R.target + '</div><div class="bk-nums">' + tiles + '</div>' +
    '<div class="bk-ops">' + ['+', '−', '×', '÷'].map(o => '<button class="bk-op ' + (BK.op === o ? 'on' : '') + '" data-act="bk-op" data-o="' + o + '" ' + (BK.res ? 'disabled' : '') + '>' + o + '</button>').join('') + '</div>' +
    '<div class="bk-steps">' + (BK.steps.length ? BK.steps.map(s => '<div>' + s.a + ' ' + s.op + ' ' + s.b + ' = <b>' + s.r + '</b></div>').join('') : '<span class="muted sm">' + tr('Bir sayı, bir işlem, bir sayı seç') + '</span>') + '</div>' +
    (best ? '<p class="muted sm bk-near">' + Lx('En yakın: ', 'Closest: ') + '<b>' + best.v + '</b> (' + (best.d ? Lx(best.d + ' uzak', best.d + ' off') : tr('tam isabet')) + ')</p>' : '');
  if (!BK.res) return h + '<div class="tool-actions"><button class="btn" data-act="bk-undo" ' + (BK.steps.length ? '' : 'disabled') + '>' + tr('Geri al') + '</button><button class="btn primary" data-act="bk-submit">' + tr('Bitir') + '</button></div>';
  const r = BK.res;
  return h + '<div class="card bk-res"><div class="bk-score">' + (r.score ? '+' + r.score : '0') + '</div><p>' + esc(r.msg) + '</p>' + bkSolHtml() + '</div>' + bkNextBtn();
}
function bkSolved() { const R = BK.R.i; if (!R.best) { const b = bkSolve(R.nums, R.target); R.best = b; R.sol = b.steps; } return R.best; }
function bkSolHtml() {
  const b = bkSolved(), mine = bkBest(), st = '<div class="bk-steps sol">' + b.steps.map(s => '<div>' + s + '</div>').join('') + '</div>';
  if (!b.d) return '<p class="muted sm">' + Lx('Tam sonuç mümkündü. Bir çözüm:', 'An exact answer was possible:') + '</p>' + st;
  return '<p class="muted sm">' + Lx('Bu sayılarla tam sonuç yok. Ulaşılabilecek en yakın: <b>' + b.v + '</b> (' + b.d + ' uzak)', 'No exact answer with these numbers. Best possible: <b>' + b.v + '</b> (' + b.d + ' off)') + (mine && mine.d === b.d ? Lx(' · sen de en iyisini buldun 👏', ' · you found the best 👏') : '') + '</p>' + st;
}
function bkNextBtn() {
  if (BK.mode !== 'day') return '<div class="tool-actions"><button class="btn" data-act="bk-home">' + tr('Turlar') + '</button><button class="btn primary" data-act="bk-free" data-p="' + BK.part + '">' + tr('Yeni bulmaca') + '</button></div>';
  const d = BK.day; let nx = null; for (let i = 0; i < BK_SETS && !nx; i++) { if (!d.rounds[i].k) nx = [i, 'k']; else if (!d.rounds[i].i) nx = [i, 'i']; }
  return '<div class="tool-actions"><button class="btn" data-act="bk-home">' + tr('Turlar') + '</button>' + (nx ? '<button class="btn primary" data-act="bk-play" data-i="' + nx[0] + '" data-p="' + nx[1] + '">' + tr('Sıradaki') + '</button>' : '') + '</div>';
}
function bkBest() { const t = BK.R.i.target; let b = null; BK.tiles.forEach(x => { const d = Math.abs(x.v - t); if (!b || d < b.d) b = { v: x.v, d }; }); return b; }
function bkSubmit(timeout) {
  if (!BK || BK.res) return; clearInterval(bkIv);
  if (BK.part === 'k') {
    const L = BK.R.k.letters, J = BK.J, w = BK.word.map(x => x.i === J ? BK.joker : L[x.i]).join(''); const best = bkLongest(L, bkP().joker);
    const ok = Array.from(w).length >= 3 && BKW.all.has(w); const jk = BK.word.some(x => x.i === J);
    const score = ok ? Array.from(w).length + (jk ? 0 : 3) : 0;
    BK.res = { ok, score, best, msg: !w ? (timeout ? tr('Süre doldu.') : tr('Kelime yazmadın.')) : ok ? Lx('“' + UP(w) + '” geçerli · ' + Array.from(w).length + ' harf' + (jk ? '' : ' · jokersiz +3'), '“' + UP(w) + '” is valid · ' + Array.from(w).length + ' letters' + (jk ? '' : ' · no joker +3')) : Lx('“' + UP(w) + '” sözlükte yok.', '“' + UP(w) + '” is not in the dictionary.') };
  } else {
    const b = bkBest(); const d = b ? b.d : 999; const score = d === 0 ? 10 : d <= 5 ? 7 : d <= 10 ? 5 : 0;
    BK.res = { score, msg: d === 0 ? tr('Tam isabet!') : Lx('Hedefe ' + d + ' uzaktasın.', d + ' away from the target.') };
  }
  BK.res.score && beep(1, 990);
  if (BK.mode === 'day') {
    const d = bkDay(); d.rounds[BK.idx][BK.part] = d.rounds[BK.idx][BK.part] || { score: BK.res.score }; BK.day = d; // diğer cihazın sonuçlarıyla birleştir
    const tot = d.rounds.reduce((a, r) => a + (r.k ? r.k.score : 0) + (r.i ? r.i.score : 0), 0);
    playSave(G_NS + 'bkbi.day.' + BK.lv, d, true);
    if (d.rounds.every(r => r.k && r.i) && !d.rec) { d.rec = 1; playSave(G_NS + 'bkbi.day.' + BK.lv, d, true); gRec('bkbi', BK.lv, { won: true, v: tot, x: { note: fmtShort(d.date) } }); }
  }
  bkRender();
}
Object.assign(ACTIONS, {
  'bk-play': el => bkStart('day', +el.dataset.i, el.dataset.p),
  'bk-free': el => bkStart('free', 0, el.dataset.p),
  'bk-home': () => { clearInterval(bkIv); BK.view = 'home'; BK.day = bkDay(); bkRender(); },
  'bk-timer': () => { tdSet(G_NS + 'bkbi.cfg', Object.assign(bkCfg(), { timer: !bkCfg().timer })); bkRender(); },
  'bk-lv': el => { gLvSet('bkbi', el.dataset.v); BK.lv = el.dataset.v; BK.view = 'home'; BK.day = bkDay(); bkRender(); },
  'bk-letter': el => { const i = +el.dataset.i; if (BK.word.some(x => x.i === i)) return; BK.word.push({ i }); bkRender(); },
  'bk-joker': () => { if (BK.word.some(x => x.i === BK.J)) return; BK.pickJ = !BK.pickJ; bkRender(); },
  'bk-jset': el => { BK.joker = el.dataset.c; BK.pickJ = false; BK.word.push({ i: BK.J }); bkRender(); },
  'bk-back': () => { const x = BK.word.pop(); if (x && x.i === BK.J) BK.joker = ''; bkRender(); },
  'bk-clear': () => { BK.word = []; BK.joker = ''; BK.pickJ = false; bkRender(); },
  'bk-submit': () => bkSubmit(false),
  'bk-num': el => {
    const t = BK.tiles.find(x => x.id === el.dataset.id); if (!t || t.used) return;
    if (!BK.sel || !BK.op) { BK.sel = BK.sel === t.id ? null : t.id; BK.op = BK.sel ? BK.op : null; return bkRender(); }
    if (BK.sel === t.id) { BK.sel = null; BK.op = null; return bkRender(); }
    const a = BK.tiles.find(x => x.id === BK.sel), op = BK.op; let r;
    if (op === '+') r = a.v + t.v; else if (op === '−') r = a.v - t.v; else if (op === '×') r = a.v * t.v; else r = t.v ? a.v / t.v : NaN;
    if (!(r > 0) || r % 1) return toast(tr(op === '÷' ? 'Tam bölünmüyor' : 'Sonuç pozitif tam sayı olmalı'));
    a.used = true; t.used = true; const nt = { id: 'm' + BK.steps.length + '_' + Date.now(), v: r, used: false, made: true }; BK.tiles.push(nt);
    BK.steps.push({ a: a.v, b: t.v, op, r, ids: [a.id, t.id], nid: nt.id }); BK.sel = null; BK.op = null;
    if (r === BK.R.i.target) { beep(1, 1200); setTimeout(() => bkSubmit(false), 350); }
    bkRender();
  },
  'bk-op': el => { if (!BK.sel) return toast(tr('Önce bir sayı seç')); BK.op = BK.op === el.dataset.o ? null : el.dataset.o; bkRender(); },
  'bk-undo': () => { const s = BK.steps.pop(); if (!s) return; BK.tiles = BK.tiles.filter(x => x.id !== s.nid); s.ids.forEach(id => { const x = BK.tiles.find(y => y.id === id); if (x) x.used = false; }); bkRender(); }
});

/* ===================== Nonogram ===================== */
function nnClues(line) { const out = []; let run = 0; line.forEach(v => { if (v === 1) run++; else if (run) { out.push(run); run = 0; } }); if (run) out.push(run); return out.length ? out : [0]; }
function nnSolveLine(cells, clue) { // tüm yerleşimleri dene; kesişimi döndür (null = çelişki)
  const n = cells.length, k = clue[0] === 0 ? [] : clue; let acc = null;
  const place = (ci, pos, arr) => {
    if (ci === k.length) { for (let i = pos; i < n; i++) { if (cells[i] === 1) return; arr[i] = 0; } if (!acc) acc = arr.slice(); else for (let i = 0; i < n; i++) if (acc[i] !== arr[i]) acc[i] = -1; return; }
    const len = k[ci], rest = k.slice(ci + 1).reduce((a, b) => a + b + 1, 0);
    for (let s = pos; s + len + rest <= n; s++) {
      let ok = true; for (let i = pos; i < s; i++) if (cells[i] === 1) { ok = false; break; } if (!ok) break;
      for (let i = s; i < s + len; i++) if (cells[i] === 0) { ok = false; break; }
      if (ok && s + len < n && cells[s + len] === 1) ok = false;
      if (!ok) continue;
      for (let i = pos; i < s; i++) arr[i] = 0; for (let i = s; i < s + len; i++) arr[i] = 1; if (s + len < n) arr[s + len] = 0;
      place(ci + 1, s + len + 1, arr);
      if (acc && acc.every(v => v === -1)) return;
    }
  };
  place(0, 0, new Array(n).fill(0)); return acc;
}
function nnSolvable(rows, cols, n) {
  const g = Array.from({ length: n }, () => new Array(n).fill(-1)); let changed = true, guard = 0;
  while (changed && guard++ < 200) {
    changed = false;
    for (let r = 0; r < n; r++) { const res = nnSolveLine(g[r], rows[r]); if (!res) return false; res.forEach((v, c) => { if (v !== -1 && g[r][c] === -1) { g[r][c] = v; changed = true; } }); }
    for (let c = 0; c < n; c++) { const col = g.map(row => row[c]); const res = nnSolveLine(col, cols[c]); if (!res) return false; res.forEach((v, r) => { if (v !== -1 && g[r][c] === -1) { g[r][c] = v; changed = true; } }); }
  }
  return g.every(row => row.every(v => v !== -1));
}
const NN_LV = { easy: { n: 5, d: [0.52, 0.64] }, mid: { n: 10, d: [0.52, 0.64] }, hard: { n: 15, d: [0.5, 0.6] }, expert: { n: 20, d: [0.5, 0.58], noHelp: true } };
/* 5.4: rastgele kumlanma yerine resme benzeyen bulmacalar: kümelenmiş, çoğu zaman simetrik şekiller; yine tek çözümlü */
function nnGen(n, dd) {
  const r = rngOf(Date.now() ^ (Math.random() * 1e9)); dd = dd || [0.52, 0.64];
  const ok = sol => { if (sol.some(row => !row.includes(1)) || sol[0].some((_, c) => !sol.some(row => row[c]))) return null; const rows = sol.map(nnClues), cols = sol[0].map((_, c) => nnClues(sol.map(row => row[c]))); return nnSolvable(rows, cols, n) ? { n, sol: sol.map(x => x.join('')).join('/'), rows, cols } : null; };
  for (let a = 0; a < 400; a++) {
    const p = dd[0] + r() * (dd[1] - dd[0]); let g = Array.from({ length: n }, () => Array.from({ length: n }, () => r() < p ? 1 : 0));
    for (let k = 0, it = n <= 5 ? 0 : n <= 10 ? 1 : 2; k < it; k++) g = g.map((row, y) => row.map((v, x) => { let s = 0; for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) { const yy = y + dy, xx = x + dx; s += yy < 0 || yy >= n || xx < 0 || xx >= n ? (r() < p ? 1 : 0) : g[yy][xx]; } return s >= 5 ? 1 : s <= 3 ? 0 : v; }));
    if (r() < 0.6) for (let y = 0; y < n; y++) for (let x = 0; x < n / 2; x++) g[y][n - 1 - x] = g[y][x];
    const fill = g.flat().reduce((x, y) => x + y, 0) / (n * n); if (fill < dd[0] - 0.12 || fill > dd[1] + 0.08) continue;
    const res = ok(g); if (res) return res;
  }
  for (let a = 0; a < 300; a++) { const dens = dd[0] + r() * (dd[1] - dd[0]); const res = ok(Array.from({ length: n }, () => Array.from({ length: n }, () => r() < dens ? 1 : 0))); if (res) return res; }
  return null;
}
let NN = null, nnIv = null;
function openNono() {
  const t = tdGet(G_NS + 'nono', null); if (t && t.sol && !t.done && NN_LV[t.lv]) NN = t;
  toolSheet(T_('Nonogram'), '<div id="nnWrap"></div>', () => { if (NN && NN._chg) { nnAcc(); NN._chg = false; playSave(G_NS + 'nono', NN, true); } clearInterval(nnIv); });
  if (!NN || !NN.lv) NN = { mode: 'fill', lv: gLv('nono') }; if (!NN.sol || NN.done) nnNew(NN.lv); else { NN.start = Date.now(); nnRender(); }
  clearInterval(nnIv); nnIv = setInterval(() => { const el = $('#nnTime'); if (!el) return clearInterval(nnIv); if (NN && !NN.done) el.textContent = fmtClock((NN.acc || 0) + Date.now() - NN.start); }, 1000);
}
function nnAcc() { if (NN && NN.start && !NN.done) { NN.acc = (NN.acc || 0) + Date.now() - NN.start; NN.start = Date.now(); } }
function nnNew(lv) {
  const L = NN_LV[lv] || NN_LV.mid, n = L.n; const w = $('#nnWrap'); if (w) w.innerHTML = '<div class="empty">' + tr('Bulmaca hazırlanıyor…') + '</div>';
  setTimeout(() => { const p = nnGen(n, L.d); if (!p) return toast(tr('Bulmaca üretilemedi, tekrar dene')); NN = Object.assign(p, { lv, size: n, mode: (NN && NN.mode) || 'fill', grid: Array.from({ length: n }, () => new Array(n).fill(0)), acc: 0, start: Date.now(), hints: 0, done: false }); playSave(G_NS + 'nono', NN); nnRender(); }, 30);
}
const nnSol = () => NN.sol.split('/').map(r => Array.from(r).map(Number));
function nnRender() {
  const w = $('#nnWrap'); if (!w || !NN) return; const n = NN.size, sol = nnSol();
  const rowDone = r => nnClues(NN.grid[r].map(v => v === 1 ? 1 : 0)).join() === NN.rows[r].join();
  const colDone = c => nnClues(NN.grid.map(row => row[c] === 1 ? 1 : 0)).join() === NN.cols[c].join();
  const rk = Math.max(2.2, Math.max(...NN.rows.map(x => x.length)) * 0.72 + 0.5), ck = Math.max(2.2, Math.max(...NN.cols.map(x => x.length)) * 0.62 + 0.5);
  let g = '<div class="nn-grid" id="nnGrid" style="--n:' + n + ';--rk:' + rk.toFixed(2) + ';--ck:' + ck.toFixed(2) + '"><div class="nn-corner"></div>';
  for (let c = 0; c < n; c++) g += '<div class="nn-cc ' + (colDone(c) ? 'ok' : '') + (c % 5 === 4 && c < n - 1 ? ' b5' : '') + '">' + NN.cols[c].map(x => '<span>' + x + '</span>').join('') + '</div>';
  for (let r = 0; r < n; r++) {
    g += '<div class="nn-rc ' + (rowDone(r) ? 'ok' : '') + (r % 5 === 4 && r < n - 1 ? ' b5' : '') + '">' + NN.rows[r].map(x => '<span>' + x + '</span>').join('') + '</div>';
    for (let c = 0; c < n; c++) { const v = NN.grid[r][c]; g += '<div class="nn-c ' + (v === 1 ? 'f' : v === 2 ? 'x' : '') + (NN.done && sol[r][c] ? ' win' : '') + (c % 5 === 4 && c < n - 1 ? ' br' : '') + (r % 5 === 4 && r < n - 1 ? ' bb' : '') + '" data-r="' + r + '" data-c="' + c + '"></div>'; }
  }
  g += '</div>';
  const help = !(NN_LV[NN.lv] || {}).noHelp;
  w.innerHTML = gLvBar('nono', NN.lv, 'nn-lv') + '<div class="nn-top"><span class="muted sm">' + n + '×' + n + '</span><b id="nnTime" class="muted">' + fmtClock((NN.acc || 0) + (NN.done ? 0 : Date.now() - NN.start)) + '</b></div>' + g +
    (NN.done ? '<div class="card bk-res"><div class="bk-score">' + (NN.gave ? '—' : '✓') + '</div><p>' + (NN.gave ? tr('Çözüm gösterildi') : Lx('Çözdün! Süre: ', 'Solved! Time: ') + fmtClock(NN.acc) + (NN.hints ? Lx(' · ' + NN.hints + ' ipucu', ' · ' + NN.hints + ' hints') : '')) + '</p></div><div class="tool-actions"><button class="btn primary" data-act="nn-new">' + tr('Yeni bulmaca') + '</button></div>'
      : '<div class="seg nn-mode"><button class="' + (NN.mode === 'fill' ? 'on' : '') + '" data-act="nn-mode" data-k="fill">■ ' + tr('Boya') + '</button><button class="' + (NN.mode === 'cross' ? 'on' : '') + '" data-act="nn-mode" data-k="cross">✕ ' + tr('Çarpı') + '</button></div>' +
        '<div class="tool-actions">' + (help ? '<button class="btn" data-act="nn-hint">' + tr('İpucu') + '</button><button class="btn" data-act="nn-check">' + tr('Kontrol') + '</button>' : '') + '<button class="btn" data-act="nn-give">' + tr('Pes et') + '</button><button class="btn" data-act="nn-new">' + tr('Yeni') + '</button></div>') +
    gPanel('nono', NN.lv) +
    '<p class="muted sm">' + tr('Satır ve sütundaki sayılar, o hatta art arda kaç kare boyanacağını sırayla söyler. Parmağını ya da kalemi sürükleyerek birden fazla kare boyayabilirsin.') + '</p>';
  translateTree(w);
}
function nnCheckWin() {
  const sol = nnSol(); if (!NN.grid.every((row, r) => row.every((v, c) => (v === 1) === (sol[r][c] === 1)))) return;
  nnAcc(); NN.done = true; NN.grid = sol.map(row => row.map(v => v ? 1 : 2)); beep(2, 1200);
  gRec('nono', NN.lv, { won: true, v: Math.max(1, Math.round(NN.acc / 1000)), noBest: NN.hints > 0, x: { note: NN.hints ? Lx(NN.hints + ' ipucu', NN.hints + ' hints') : '' } });
  playSave(G_NS + 'nono', NN, true); nnRender();
}
/* boyama: dokun ya da sürükle (aynı satır/sütunda) */
let nnDrag = null;
document.addEventListener('pointerdown', e => {
  const cell = e.target.closest && e.target.closest('#nnGrid .nn-c'); if (!cell || !NN || NN.done) return;
  e.preventDefault(); const r = +cell.dataset.r, c = +cell.dataset.c, cur = NN.grid[r][c];
  const want = NN.mode === 'fill' ? (cur === 1 ? 0 : 1) : (cur === 2 ? 0 : 2);
  nnDrag = { r, c, want, orig: cur, axis: null, id: e.pointerId }; nnSet(r, c, want);
});
document.addEventListener('pointermove', e => {
  if (!nnDrag || e.pointerId !== nnDrag.id) return; const el = document.elementFromPoint(e.clientX, e.clientY); const cell = el && el.closest && el.closest('#nnGrid .nn-c'); if (!cell) return;
  let r = +cell.dataset.r, c = +cell.dataset.c; if (r === nnDrag.r && c === nnDrag.c) return;
  if (!nnDrag.axis) nnDrag.axis = r === nnDrag.r ? 'row' : c === nnDrag.c ? 'col' : null; if (!nnDrag.axis) return;
  if (nnDrag.axis === 'row') r = nnDrag.r; else c = nnDrag.c;
  const [a, b] = nnDrag.axis === 'row' ? [Math.min(c, nnDrag.c), Math.max(c, nnDrag.c)] : [Math.min(r, nnDrag.r), Math.max(r, nnDrag.r)];
  for (let i = a; i <= b; i++) { const rr = nnDrag.axis === 'row' ? r : i, cc = nnDrag.axis === 'row' ? i : c; const cur = NN.grid[rr][cc]; if (nnDrag.want ? cur === 0 : cur === nnDrag.orig) nnSet(rr, cc, nnDrag.want, true); }
});
document.addEventListener('pointerup', () => { if (!nnDrag) return; nnDrag = null; playSave(G_NS + 'nono', NN); nnRender(); nnCheckWin(); });
document.addEventListener('pointercancel', () => { if (nnDrag) { nnDrag = null; nnRender(); } });
function nnSet(r, c, v, quiet) { NN.grid[r][c] = v; NN._chg = true; const el = $('#nnGrid .nn-c[data-r="' + r + '"][data-c="' + c + '"]'); if (el) { el.classList.toggle('f', v === 1); el.classList.toggle('x', v === 2); } if (!quiet && navigator.vibrate) navigator.vibrate(8); }
Object.assign(ACTIONS, {
  'nn-mode': el => { NN.mode = el.dataset.k; nnRender(); },
  'nn-lv': el => { const lv = el.dataset.v; if (NN && NN.sol && !NN.done && NN.grid.some(r => r.some(v => v)) && !ask(tr('Yarım kalan bulmaca silinsin mi?'))) return; gLvSet('nono', lv); nnNew(lv); },
  'nn-new': () => { if (NN && NN.sol && !NN.done && NN.grid.some(r => r.some(v => v)) && !ask(tr('Yarım kalan bulmaca silinsin mi?'))) return; nnNew(NN.lv || gLv('nono')); },
  'nn-give': () => { if (!NN || NN.done || !ask(tr('Pes edip çözümü görmek istiyor musun? Kayıp sayılır.'))) return; nnAcc(); NN.done = true; NN.gave = true; NN.grid = nnSol().map(row => row.map(v => v ? 1 : 2)); gRec('nono', NN.lv, { won: false, x: { gave: 1 } }); playSave(G_NS + 'nono', NN, true); nnRender(); },
  'nn-hint': () => { const sol = nnSol(); const cells = []; NN.grid.forEach((row, r) => row.forEach((v, c) => { if ((v === 1) !== (sol[r][c] === 1) || (v === 0 && !sol[r][c])) cells.push([r, c]); })); const wrong = cells.filter(([r, c]) => NN.grid[r][c] === 1 && !sol[r][c]); const p = (wrong.length ? wrong : cells.filter(([r, c]) => sol[r][c]))[0] || cells[0]; if (!p) return; NN.grid[p[0]][p[1]] = sol[p[0]][p[1]] ? 1 : 2; NN.hints = (NN.hints || 0) + 1; playSave(G_NS + 'nono', NN); nnRender(); nnCheckWin(); },
  'nn-check': () => { const sol = nnSol(); let bad = 0; NN.grid.forEach((row, r) => row.forEach((v, c) => { if ((v === 1 && !sol[r][c]) || (v === 2 && sol[r][c])) { bad++; const el = $('#nnGrid .nn-c[data-r="' + r + '"][data-c="' + c + '"]'); if (el) el.classList.add('bad'); } })); toast(bad ? Lx(bad + ' hatalı kare (kırmızı)', bad + ' wrong cells (red)') : tr('Şimdiye kadar hata yok')); }
});

/* İngilizce */
(function () {
  const add = { 'Bir Kelime Bir İşlem': 'Word & Numbers', 'Harflerle en uzun kelime, sayılarla hedef': 'Longest word, reach the target', 'Nonogram': 'Nonogram', 'Sayılara göre boya, resmi bul': 'Paint by numbers, find the picture',
    'Kelime listesi yüklenemedi; bir kez internete bağlıyken aç.': 'Could not load the word list; open once while online.', 'Kelime: 8 harf ve bir joker ile en uzun kelimeyi kur. İşlem: 6 sayıyla hedefe ulaş. Her gün 4 tur yeni bulmaca gelir; telefonda ve tablette aynıdır.': 'Word: make the longest Turkish word from 8 letters and a joker. Numbers: reach the target with 6 numbers. 4 new rounds every day, the same on phone and tablet.',
    'Günün turları': 'Today’s rounds', 'Kelime': 'Word', 'İşlem': 'Numbers', 'Serbest kelime': 'Free word', 'Serbest işlem': 'Free numbers', 'Süre': 'Time', 'Süresiz': 'No limit', 'Oynanan gün': 'Days played', 'En iyi gün': 'Best day',
    'Puanlama: kelimede harf başına 1 puan, jokeri kullanmazsan +3. İşlemde tam isabet 10, 1–5 uzak 7, 6–10 uzak 5 puan.': 'Scoring: 1 point per letter, +3 without the joker. Numbers: exact 10, 1–5 off 7, 6–10 off 5.', 'Turlar': 'Rounds', 'Harflere dokun': 'Tap the letters', 'Temizle': 'Clear', 'Kontrol et': 'Check',
    'Bir sayı, bir işlem, bir sayı seç': 'Pick a number, an operation, a number', 'tam isabet': 'exact', 'Bitir': 'Finish', 'Bir çözüm:': 'One solution:', 'Yeni bulmaca': 'New puzzle', 'Sıradaki': 'Next', 'Süre doldu.': 'Time is up.', 'Kelime yazmadın.': 'You didn’t make a word.', 'Tam isabet!': 'Exact!',
    'Tam bölünmüyor': 'Not divisible', 'Sonuç pozitif tam sayı olmalı': 'Result must be a positive whole number', 'Önce bir sayı seç': 'Pick a number first', 'Bulmaca hazırlanıyor…': 'Preparing puzzle…', 'Bulmaca üretilemedi, tekrar dene': 'Could not create a puzzle, try again', 'Boya': 'Fill', 'Çarpı': 'Cross', 'İpucu': 'Hint', 'Kontrol': 'Check', 'Yeni': 'New',
    'Çözülen': 'Solved', 'En iyi süre': 'Best time', 'Satır ve sütundaki sayılar, o hatta art arda kaç kare boyanacağını sırayla söyler. Parmağını ya da kalemi sürükleyerek birden fazla kare boyayabilirsin.': 'The numbers tell how many squares in a row are filled on that line, in order. Drag your finger or pen to fill several squares.',
    'Yarım kalan bulmaca silinsin mi?': 'Discard the unfinished puzzle?', 'Şimdiye kadar hata yok': 'No mistakes so far' };
  for (const k in add) if (!(k in EN)) EN[k] = add[k];
})();
