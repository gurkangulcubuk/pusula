/* PUSULA 4.4 — oyun ayarları, i/ı netliği, yarım kalan oyunlar (devam et ya da kayıt) */

/* ===================== oyun ayarları ===================== */
const G7_TRL = ['letters', 'seg', 'Harf görünümü', [['dot', 'BÜYÜK · İ’nin noktası belirgin'], ['lower', 'küçük · i ve ı']], 'dot'];
const G7_SND = ['sound', 'bool', 'Ses', true];
const G7DEF = {
  common: [['vib', 'bool', 'Titreşim', true], ['stats', 'bool', 'İstatistikleri oyunun altında göster', true]],
  mines: [['long', 'bool', 'Basılı tutunca bayrak koy', true, 'Kapalıyken bayrak için “Bayrak” düğmesini kullan'], ['chord', 'bool', 'Açık sayıya dokununca çevresini aç', true, 'Çevresindeki bayraklar tamsa kalan kareleri birden açar']],
  sudoku: [['hl', 'bool', 'Seçili satır, sütun ve kutuyu vurgula', true], ['same', 'bool', 'Aynı rakamları vurgula', true], ['autonote', 'bool', 'Rakam girince ilgili notları sil', true], ['hidedone', 'bool', 'Biten rakamı tuşlarda soluklaştır', true]],
  wordtr: [G7_TRL, ['cb', 'bool', 'Renk körü uyumlu renkler', false, 'Yeşil yerine turuncu, sarı yerine mavi']],
  worden: [['cb', 'bool', 'Renk körü uyumlu renkler', false, 'Yeşil yerine turuncu, sarı yerine mavi']],
  bkbi: [['timer', 'bool', 'Süre sınırı', true], G7_TRL, G7_SND],
  nono: [['fade', 'bool', 'Tamamlanan satır ve sütunları işaretle', true], ['autox', 'bool', 'Tamamlanan hatta kalan karelere çarpı koy', false], G7_SND],
  hunt: [['time', 'seg', 'Süre', [['lv', 'Seviyeye göre'], ['off', 'Süresiz']], 'lv', 'Süresiz oyunda puan kaydedilir ama rekor sayılmaz'], G7_TRL, G7_SND],
  code: [['nums', 'bool', 'Renklerin üstünde numara göster', false, 'Renkleri ayırt etmek zorsa'], G7_SND]
};
const G7_LVACT = { mines: 'ms-lv', sudoku: 'sd-lv', wordtr: 'wd-lv', worden: 'wd-lv', bkbi: 'bk-lv', nono: 'nn-lv', hunt: 'hu-lv', code: 'cd-lv' };
const g7Defs = g => (G7DEF[g] || []).concat(G7DEF.common);
function gSet(g) {
  const o = {}; g7Defs(g).forEach(d => { o[d[0]] = d[1] === 'seg' ? d[4] : d[3]; });
  Object.assign(o, tdGet(G_NS + 'set.' + g, {}) || {});
  if (g === 'bkbi') o.timer = bkCfg().timer;
  return o;
}
function gSetPut(g, k, v) {
  if (g === 'bkbi' && k === 'timer') return tdSet(G_NS + 'bkbi.cfg', Object.assign(bkCfg(), { timer: v }));
  const c = Object.assign({}, tdGet(G_NS + 'set.' + g, {}) || {}); c[k] = v; tdSet(G_NS + 'set.' + g, c);
}
function g7PanelHtml(g) {
  const v = gSet(g), L = GDEF[g].lv, cur = g7CurLv(g);
  let h = '<div class="g7-ph"><b>' + Lx('Oyun ayarları', 'Game settings') + '</b><button class="link" data-act="g7-gear">' + tr('Kapat') + '</button></div>';
  h += '<div class="g7-sub">' + tr('Seviye') + '</div><div class="g7-lvs">' + L.map(x => '<button class="g7-lv ' + (x[0] === cur ? 'on' : '') + '" data-act="g7-lv" data-v="' + x[0] + '"><b>' + tr(x[1]) + '</b><span>' + esc(tr(x[2])) + '</span></button>').join('') + '</div>';
  g7Defs(g).forEach(d => {
    const [k, type, label] = d, desc = type === 'seg' ? d[5] : d[4];
    if (type === 'bool') h += '<div class="set-row"><div class="grow"><div>' + tr(label) + '</div>' + (desc ? '<div class="sub">' + tr(desc) + '</div>' : '') + '</div><button class="switch ' + (v[k] ? 'on' : '') + '" data-act="g7-set" data-k="' + k + '" aria-label="' + esc(tr(label)) + '"></button></div>';
    else h += '<div class="g7-sub">' + tr(label) + '</div><div class="seg tool-seg">' + d[3].map(o => '<button class="' + (v[k] === o[0] ? 'on' : '') + '" data-act="g7-set" data-k="' + k + '" data-v="' + o[0] + '">' + tr(o[1]) + '</button>').join('') + '</div>' + (desc ? '<p class="muted sm" style="margin:4px 0 0">' + tr(desc) + '</p>' : '');
  });
  return h;
}
const g7CurLv = g => ({ mines: () => MS && MS.lv, sudoku: () => SD && SD.lv, wordtr: () => WG.s && WG.s.lv, worden: () => WG.s && WG.s.lv, bkbi: () => BK && BK.lv, nono: () => NN && NN.lv, hunt: () => HU && HU.lv, code: () => CD && CD.lv })[g]() || gLv(g);
function g7PanelRender() {
  const g = S.g7cur, p = $('#g7Panel'); if (!g || !p) return;
  if (!S.g7open) { p.hidden = true; p.innerHTML = ''; return; }
  p.hidden = false; p.innerHTML = g7PanelHtml(g); translateTree(p);
}
function g7Rerender(g) {
  try { ({ mines: minesRender, sudoku: sudokuRender, wordtr: wordRender, worden: wordRender, bkbi: bkRender, nono: () => NN && NN.sol && nnRender(), hunt: () => HU && huRender(), code: () => CD && codeRender() })[g](); } catch (e) { /* açık değil */ }
  g7PanelRender();
}
Object.assign(ACTIONS, {
  'g7-gear': () => { S.g7open = !S.g7open; g7PanelRender(); const p = $('#g7Panel'); if (S.g7open && p) p.scrollIntoView({ block: 'nearest' }); const b = $('#sheetRoot .g7-gear'); if (b) b.classList.toggle('on', !!S.g7open); },
  'g7-set': el => { const g = S.g7cur; if (!g) return; const k = el.dataset.k; gSetPut(g, k, el.dataset.v != null ? el.dataset.v : !gSet(g)[k]); g7Rerender(g); },
  'g7-lv': el => { const g = S.g7cur; if (!g) return; const fn = ACTIONS[G7_LVACT[g]]; if (fn) Promise.resolve(fn(el)).then(() => setTimeout(g7PanelRender, 60)); }
});

/* oyun ekranı: başlıkta ayar düğmesi, hangi oyunun açık olduğunu bil */
const G7_WRAP = { msWrap: 'mines', sdWrap: 'sudoku', wdWrap: 'word', bkWrap: 'bkbi', nnWrap: 'nono', huWrap: 'hunt', cdWrap: 'code' };
(function () {
  const ts = toolSheet;
  window.toolSheet = function (title, body, onClose) {
    const m = /id="(\w+Wrap)"/.exec(body || ''), g0 = m && G7_WRAP[m[1]];
    if (!g0) return ts(title, body, onClose);
    const g = g0 === 'word' ? 'word' + WG.lang : g0; S.g7cur = g; S.g7open = false;
    ts(title, '<div id="g7Panel" class="card g7-panel" hidden></div>' + body, () => { try { g7OnClose(g); } catch (e) { console.warn(e); } S.g7cur = null; S.g7open = false; if (onClose) onClose(); });
    const top = $('#sheetRoot .ed-top'); if (top) top.insertAdjacentHTML('beforeend', '<button class="icon-btn g7-gear" data-act="g7-gear" aria-label="' + esc(Lx('Oyun ayarları', 'Game settings')) + '">' + icon('settings') + '</button>');
    setTimeout(() => { if (S.g7cur === g && g7Mid(g)) toast(Lx('Kaldığın yerden devam ediyorsun', 'Picking up where you left off')); }, 400);
  };
})();
/* ses ve titreşim: açık oyunun ayarına göre */
(function () {
  const b = beep; window.beep = (t, f) => { if (S.g7cur && gSet(S.g7cur).sound === false) return; return b(t, f); };
  try { if (navigator.vibrate) { const nv = navigator.vibrate.bind(navigator); navigator.vibrate = p => (S.g7cur && gSet(S.g7cur).vib === false) ? false : nv(p); } } catch (e) { /* yok */ }
})();

/* ===================== her çizimden sonra: ayarları uygula ===================== */
const G7_WRAPID = { mines: 'msWrap', sudoku: 'sdWrap', wordtr: 'wdWrap', worden: 'wdWrap', bkbi: 'bkWrap', nono: 'nnWrap', hunt: 'huWrap', code: 'cdWrap' };
const G7_LETTERS = '.wt,.kk,.w-end b,.bk-tile,.bk-word,.bk-key,.bk-res b,.hu-c,.hu-word,.hu-found span,.hu-miss span';
/* Türkçe büyük İ ile I küçük ekranda karışıyordu: İ'nin noktası büyük ve belirgin çizilir */
function g7Dots(root) {
  const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, { acceptNode: n => n.nodeValue.indexOf('İ') >= 0 && n.parentElement && n.parentElement.closest(G7_LETTERS) && !n.parentElement.closest('.g7i') ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT });
  const nodes = []; while (w.nextNode()) nodes.push(w.currentNode);
  nodes.forEach(n => { const f = document.createDocumentFragment(); n.nodeValue.split('İ').forEach((part, i) => { if (i) { const s = document.createElement('span'); s.className = 'g7i'; s.textContent = 'I'; f.appendChild(s); } if (part) f.appendChild(document.createTextNode(part)); }); n.parentNode.replaceChild(f, n); });
}
function g7Post(g) {
  const w = $('#' + G7_WRAPID[g]); if (!w || S.g7cur !== g) return; const v = gSet(g);
  w.classList.toggle('g7-nostats', !v.stats); w.classList.toggle('g7-cb', !!v.cb); w.classList.toggle('g7-nums', !!v.nums);
  if (v.letters) { const low = v.letters === 'lower'; w.classList.toggle('g7-lower', low); w.setAttribute('lang', 'tr'); if (!low) g7Dots(w); }
  if (g === 'sudoku') {
    if (!v.hl) $$('.sc.hl', w).forEach(x => x.classList.remove('hl'));
    if (!v.same) $$('.sc.same', w).forEach(x => x.classList.remove('same'));
    if (v.hidedone) $$('.sp', w).forEach(x => { const s = x.querySelector('small'); x.classList.toggle('g7-gone', !!s && !s.textContent); });
  }
  if (g === 'nono' && !v.fade) $$('.nn-cc.ok,.nn-rc.ok', w).forEach(x => x.classList.remove('ok'));
  if (g === 'code' && v.nums) {
    $$('.cd-pc', w).forEach(x => { x.textContent = (+x.dataset.c + 1); });
    $$('.cd-peg', w).forEach(x => { const m = /--c:\s*([^;"]+)/.exec(x.getAttribute('style') || ''); const i = m ? CD_COL.indexOf(m[1].trim()) : -1; if (i >= 0) x.textContent = i + 1; });
  }
  if (g === 'hunt' && HU && HU.untimed) { const t = $('#huTime'); if (t) t.textContent = '∞'; }
}
(function () {
  const wrap = (name, g) => { const f = window[name]; window[name] = function () { const r = f.apply(this, arguments); g7Post(typeof g === 'function' ? g() : g); return r; }; };
  wrap('minesRender', 'mines'); wrap('sudokuRender', 'sudoku'); wrap('wordRender', () => 'word' + WG.lang); wrap('bkRender', 'bkbi'); wrap('nnRender', 'nono'); wrap('huRender', 'hunt'); wrap('codeRender', 'code');
})();

/* ===================== ayarların davranışları ===================== */
// Mayın: basılı tutma kapalıysa bayrak zamanlayıcısını iptal et; açık sayıya dokununca çevresini aç
document.addEventListener('pointerdown', e => { if (e.target.closest && e.target.closest('.ms .mc') && !gSet('mines').long) clearTimeout(msTmr); });
(function () {
  const mc = ACTIONS['ms-cell'];
  ACTIONS['ms-cell'] = el => {
    const i = +el.dataset.i, c = MS && MS.cells[i];
    if (c && c.o && c.c && !MS.ended && !MS.flagMode && Date.now() - msLongAt >= 700) {
      if (!gSet('mines').chord) return; const nb = msNearF(i); MS.near = msNearF;
      if (nb.filter(j => MS.cells[j].f).length === c.c) { nb.forEach(j => { const x = MS.cells[j]; if (!x.o && !x.f && !MS.ended) msOpen(j); }); minesRender(); }
      return;
    }
    return mc(el);
  };
})();
// Sudoku: rakam girince aynı satır, sütun ve kutudaki o rakamın notlarını sil
(function () {
  const sn = ACTIONS['sd-num'];
  ACTIONS['sd-num'] = el => {
    const i = sdSel, n = +el.dataset.n, place = SD && i >= 0 && !SD.done && !SD.puz[i] && !sdNotes; sn(el);
    if (!place || !gSet('sudoku').autonote || SD.cur[i] !== n) return;
    const r = (i / 9) | 0, c = i % 9; let ch = false;
    for (let k = 0; k < 81; k++) { const rr = (k / 9) | 0, cc = k % 9; if ((rr === r || cc === c || (((rr / 3) | 0) === ((r / 3) | 0) && ((cc / 3) | 0) === ((c / 3) | 0))) && SD.notes[k] & (1 << n)) { SD.notes[k] &= ~(1 << n); ch = true; } }
    if (ch) { playSave(G_NS + 'sudoku', sdSnap()); sudokuRender(); }
  };
})();
// Nonogram: tamamlanan hatta kalan boş karelere çarpı
let g7nnDrag = false;
document.addEventListener('pointerup', () => { if (nnDrag) g7nnDrag = true; }, true);
document.addEventListener('pointerup', () => {
  if (!g7nnDrag) return; g7nnDrag = false; if (!NN || NN.done || !gSet('nono').autox) return;
  const n = NN.size, row = r => NN.grid[r].map(v => v === 1 ? 1 : 0), col = c => NN.grid.map(x => x[c] === 1 ? 1 : 0); let ch = false;
  for (let r = 0; r < n; r++) if (nnClues(row(r)).join() === NN.rows[r].join()) NN.grid[r].forEach((v, c) => { if (!v) { NN.grid[r][c] = 2; ch = true; } });
  for (let c = 0; c < n; c++) if (nnClues(col(c)).join() === NN.cols[c].join()) for (let r = 0; r < n; r++) if (!NN.grid[r][c]) { NN.grid[r][c] = 2; ch = true; }
  if (ch) { NN._chg = true; playSave(G_NS + 'nono', NN); nnRender(); }
});

/* ===================== yarım kalan oyunlar =====================
   Kapatınca ya da uygulamadan çıkınca oyun kaldığı yerde durur (süreli oyunlarda süre de durur). Devam etmeyip yeni oyun
   başlatırsan ya da seviye değiştirirsen: kazan/kaybet oyunlarında kayıp, puanlı oyunlarda o anki puan kaydedilir. */
const G7_QL = () => Lx('Yarım kalan oyun kayıp sayılacak. Yeni oyun başlasın mı?', 'The unfinished game will count as a loss. Start a new one?');
function g7Quit(g, lv, note) { gRec(g, lv, { won: false, x: { note: note || Lx('yarıda bırakıldı', 'abandoned'), quit: 1 } }); }
const msMid = () => !!(MS && MS.started && !MS.ended);
const sdMid = () => !!(SD && !SD.done && SD.cur.some((v, i) => v && !SD.puz[i]));
const nnMid = () => !!(NN && NN.sol && !NN.done && NN.grid && NN.grid.some(r => r.some(v => v)));
const cdMid = () => !!(CD && CD.rows && CD.rows.length && !CD.done);
const wdMid = () => !!(WG.s && WG.s.guesses.length && !WG.s.done);
const g7Mid = g => ({ mines: msMid, sudoku: sdMid, nono: nnMid, code: cdMid, wordtr: wdMid, worden: wdMid, hunt: () => false, bkbi: () => false })[g]();
Object.assign(ACTIONS, {
  'ms-new': () => { if (msMid()) { if (!ask(G7_QL())) return; g7Quit('mines', MS.lv); } clearInterval(msIv); msNew(MS.lv); minesRender(); },
  'ms-lv': el => { const v = el.dataset.v; if (MS && MS.lv === v && !MS.ended) return; if (msMid()) { if (!ask(G7_QL())) return; g7Quit('mines', MS.lv); } clearInterval(msIv); gLvSet('mines', v); msNew(v); minesRender(); },
  'sd-new': () => { if (sdMid()) { if (!ask(G7_QL())) return; g7Quit('sudoku', SD.lv); } sdNew(SD.lv); sudokuRender(); },
  'sd-lv': el => { const v = el.dataset.v; if (SD && SD.lv === v && !SD.done) return; if (sdMid()) { if (!ask(G7_QL())) return; g7Quit('sudoku', SD.lv); } gLvSet('sudoku', v); sdNew(v); sudokuRender(); },
  'nn-new': () => { if (nnMid()) { if (!ask(G7_QL())) return; g7Quit('nono', NN.lv); NN.done = true; } nnNew((NN && NN.lv) || gLv('nono')); },
  'nn-lv': el => { const v = el.dataset.v; if (NN && NN.lv === v && NN.sol && !NN.done) return; if (nnMid()) { if (!ask(G7_QL())) return; g7Quit('nono', NN.lv); NN.done = true; } gLvSet('nono', v); nnNew(v); },
  'cd-new': () => { if (cdMid()) { if (!ask(G7_QL())) return; g7Quit('code', CD.lv); } cdNew(gLv('code')); },
  'cd-lv': el => { const v = el.dataset.v; if (CD && CD.lv === v && !CD.done) return; if (cdMid()) { if (!ask(G7_QL())) return; g7Quit('code', CD.lv); } gLvSet('code', v); cdNew(v); },
  'wd-lv': el => {
    const v = el.dataset.v, s = WG.s; if (!s || s.lv === v) return;
    if (WG.mode === 'free') {
      if (wdMid()) { if (!ask(G7_QL())) return; s.done = true; g7Quit(wGame(), s.lv, C_up(s.target) + ' · ' + Lx('yarıda bırakıldı', 'abandoned')); }
      gLvSet(wGame(), v); WG.s = { target: wordFor(WG.lang, 'free'), guesses: [], cur: '', done: false, won: false, lv: v }; wSave(WG.lang, 'free', WG.s);
    } else { gLvSet(wGame(), v); WG.s = wState(WG.lang, 'daily'); } // günlükte her seviyenin kelimesi ayrı; yarım olan o seviyede bekler
    wordRender();
  }
});
// Kelime/Wordle: günü geçmiş, yarım kalmış günlük kelime kayıp sayılır
function g7WordPast(lang) {
  Object.keys(W_TRIES).forEach(lv => {
    const k = G_NS + 'word.' + lang + '.daily.' + lv, s = tdGet(k, null);
    if (!s || s.day === today() || !s.guesses || !s.guesses.length || s.done) return;
    tdSet(k, Object.assign({}, s, { cur: '', done: true, quit: 1 }));
    gRec('word' + lang, lv, { won: false, x: { note: WCFG[lang].up(s.target) + ' · ' + fmtShort(s.day) + ' · ' + Lx('yarım kaldı', 'unfinished'), quit: 1 } });
  });
}
(function () { const ws = wState; window.wState = (lang, mode) => { if (mode === 'daily') g7WordPast(lang); return ws(lang, mode); }; })();

/* ----- Kelime Avı: yarım tur saklanır, süre durur; devam etmezsen o anki puan kaydedilir ----- */
const HU_KEY = G_NS + 'hunt';
const HU_FAR = 3e10;
function g7HuSave(now) {
  if (!HU) return; const left = HU.untimed ? null : (HU.paused ? HU.left : Math.max(0, HU.end - Date.now()));
  playSave(HU_KEY, { lv: HU.lv, n: HU.n, min: HU.min, grid: HU.grid, sol: HU.sol, found: HU.found, score: HU.score, done: HU.done, untimed: !!HU.untimed, left }, now);
}
window.huFinish = function () {
  if (!HU || HU.done) return; HU.done = true; clearInterval(huIv); HU.path = [];
  gRec('hunt', HU.lv, { won: true, v: HU.score, noBest: !!HU.untimed, x: { note: HU.found.length + '/' + HU.sol.length + ' ' + tr('kelime') + (HU.untimed ? ' · ' + Lx('süresiz', 'untimed') : '') } });
  beep(1, 660); g7HuSave(true); huRender();
};
(function () {
  const hn = huNew, ht = huTick, htry = huTry;
  window.huNew = async function (lv) { await hn(lv); if (HU && !HU.done) { if (gSet('hunt').time === 'off') { HU.untimed = true; HU.end = Date.now() + HU_FAR; } g7HuSave(true); huRender(); } };
  window.huTick = function () { if (HU && (HU.untimed || HU.paused)) { const el = $('#huTime'); if (el && HU.untimed) el.textContent = '∞'; return; } return ht(); };
  window.huTry = function () { const r = htry(); if (HU && !HU.done) g7HuSave(); return r; };
})();
window.openHunt = function () {
  toolSheet(tr('Kelime Avı'), '<div id="huWrap"></div>', () => { clearInterval(huIv); if (HU && !HU.done) { g7HuSave(true); } HU = null; });
  const t = tdGet(HU_KEY, null);
  if (t && t.grid && !t.done && (t.untimed || t.left > 1500)) {
    HU = Object.assign({}, t, { path: [], msg: Lx('Kaldığın yerden devam', 'Resumed'), msgCls: 'ok', resumed: 1, end: t.untimed ? Date.now() + HU_FAR : Date.now() + t.left });
    huRender(); clearInterval(huIv); huIv = setInterval(huTick, 250); return;
  }
  if (t && t.grid && !t.done && t.found && t.found.length) { tdSet(HU_KEY, Object.assign({}, t, { done: true })); gRec('hunt', t.lv, { won: true, v: t.score, noBest: !!t.untimed, x: { note: t.found.length + '/' + t.sol.length + ' ' + tr('kelime') } }); }
  huNew(gLv('hunt'));
};
function g7HuQuit() {
  if (!HU || HU.done || !HU.found.length) return true;
  if (!ask(Lx('Bu tur ' + HU.score + ' puanla kaydedilip yeni oyun başlasın mı?', 'Save this round with ' + HU.score + ' points and start a new one?'))) return false;
  huFinish(); return true;
}
Object.assign(ACTIONS, {
  'hu-new': () => { if (g7HuQuit()) huNew(gLv('hunt')); },
  'hu-lv': el => { const v = el.dataset.v; if (HU && HU.lv === v && !HU.done) return; if (!g7HuQuit()) return; gLvSet('hunt', v); huNew(v); }
});

/* ----- Bir Kelime Bir İşlem: yarım tur saklanır, süre durur; başka tura geçersen o anki hâliyle puanlanır ----- */
const BKP_KEY = G_NS + 'bkbi.play';
let G7BK = null; // yarım kalan tur
function g7BkSnap() {
  if (!BK || BK.view !== 'play' || BK.res || !BK.R) return null;
  return { lv: BK.lv, date: today(), mode: BK.mode, idx: BK.idx, part: BK.part, R: BK.R, J: BK.J, word: BK.word, joker: BK.joker, tiles: BK.tiles, steps: BK.steps, left: BK.end ? Math.max(0, (BK.paused ? BK.left : BK.end - Date.now())) : 0 };
}
function g7BkSave(now) { const s = g7BkSnap(); if (s) { G7BK = s; playSave(BKP_KEY, s, now); } }
function g7BkClear() { G7BK = null; playSave(BKP_KEY, null, true); }
function g7BkResume(p) {
  clearInterval(bkIv);
  if (BK.lv !== p.lv) { BK.lv = p.lv; BK.day = bkDay(); }
  Object.assign(BK, { mode: p.mode, idx: p.idx, part: p.part, R: p.R, J: p.J, word: p.word || [], joker: p.joker || '', tiles: p.tiles, steps: p.steps || [], sel: null, op: null, res: null, pickJ: false, view: 'play', paused: 0, end: p.left ? Date.now() + p.left : 0 });
  if (BK.end) bkIv = setInterval(() => { const el = $('#bkTime'); if (!el || BK.view !== 'play' || BK.res || BK.paused) return; const s = Math.ceil((BK.end - Date.now()) / 1000); el.textContent = Math.max(0, s); el.classList.toggle('warn', s <= 10); if (s <= 0) { clearInterval(bkIv); beep(2, 440); bkSubmit(true); } }, 250);
  bkRender();
}
function g7BkScore(p) {
  if (p.part === 'k') { const L = p.R.k.letters, w = (p.word || []).map(x => x.i === p.J ? p.joker : L[x.i]).join(''), ok = Array.from(w).length >= 3 && BKW && BKW.all.has(w), jk = (p.word || []).some(x => x.i === p.J); return ok ? Array.from(w).length + (jk ? 0 : 3) : 0; }
  const t = p.R.i.target; let d = 999; (p.tiles || []).forEach(x => { d = Math.min(d, Math.abs(x.v - t)); }); return d === 0 ? 10 : d <= 5 ? 7 : d <= 10 ? 5 : 0;
}
/* yarım turu kaydet: bugünün günlük turuysa bkSubmit ile, eski günse o günün kaydına; serbestte yalnız temizle */
function g7BkSettle(silent) {
  const p = G7BK; if (!p) return;
  if (p.mode === 'day' && p.date === today()) {
    const view = BK.view; g7BkResume(p); bkSubmit(false); const sc = BK.res ? BK.res.score : 0;
    if (!silent) toast(Lx('Yarım kalan ' + (p.idx + 1) + '. tur ' + sc + ' puanla kaydedildi', 'Unfinished round ' + (p.idx + 1) + ' saved with ' + sc + ' points'));
    BK.view = view === 'play' ? 'home' : view;
  } else if (p.mode === 'day') {
    const k = G_NS + 'bkbi.day.' + p.lv, d = tdGet(k, null);
    if (d && d.date === p.date && d.rounds[p.idx] && !d.rounds[p.idx][p.part]) { d.rounds[p.idx][p.part] = { score: g7BkScore(p) }; tdSet(k, d); }
  }
  g7BkClear();
}
/* günü geçmiş, yarım kalmış gün: o ana kadarki puanla istatistiğe yazılır */
function g7BkPastDays() {
  GDEF.bkbi.lv.forEach(l => {
    const k = G_NS + 'bkbi.day.' + l[0], s = tdGet(k, null);
    if (!s || s.date === today() || s.rec || !s.rounds.some(r => r.k || r.i)) return;
    const tot = s.rounds.reduce((a, r) => a + (r.k ? r.k.score : 0) + (r.i ? r.i.score : 0), 0);
    s.rec = 1; tdSet(k, s); gRec('bkbi', l[0], { won: true, v: tot, x: { note: fmtShort(s.date) + ' · ' + Lx('yarım gün', 'partial day') } });
  });
}
(function () {
  const ob = openBkbi, sub = bkSubmit, home = bkHomeHtml, start = bkStart;
  window.openBkbi = async function () {
    await ob(); if (!BK) return;
    G7BK = tdGet(BKP_KEY, null);
    if (G7BK && G7BK.mode === 'day' && G7BK.date !== today()) g7BkSettle(true);
    g7BkPastDays();
    if (G7BK) { g7BkResume(G7BK); toast(Lx('Kaldığın yerden devam ediyorsun', 'Picking up where you left off')); }
  };
  window.bkSubmit = function (timeout) { const r = sub(timeout); if (BK && BK.res) g7BkClear(); return r; };
  window.bkStart = function (mode, idx, part) { const r = start(mode, idx, part); g7BkSave(); return r; };
  window.bkHomeHtml = function () {
    const p = G7BK, h = home();
    if (!p) return h;
    const nm = (p.mode === 'day' ? Lx((p.idx + 1) + '. tur · ', 'Round ' + (p.idx + 1) + ' · ') : Lx('Serbest · ', 'Free · ')) + (p.part === 'k' ? tr('Kelime') : tr('İşlem'));
    return '<div class="card g7-resume"><div><b>' + Lx('Yarım kalan tur', 'Unfinished round') + '</b><span class="muted sm">' + esc(nm) + (p.left ? ' · ' + Lx(Math.ceil(p.left / 1000) + ' sn kaldı', Math.ceil(p.left / 1000) + ' s left') : '') + '</span></div><button class="btn primary" data-act="g7-bk-resume">' + Lx('Devam et', 'Resume') + '</button></div>' + h;
  };
  const play = ACTIONS['bk-play'], free = ACTIONS['bk-free'], lv = ACTIONS['bk-lv'], hm = ACTIONS['bk-home'];
  ACTIONS['bk-play'] = el => { const p = G7BK; if (p && p.mode === 'day' && p.idx === +el.dataset.i && p.part === el.dataset.p && p.lv === BK.lv) return g7BkResume(p); if (p) g7BkSettle(); return play(el); };
  ACTIONS['bk-free'] = el => { if (G7BK) g7BkSettle(); return free(el); };
  ACTIONS['bk-lv'] = el => { if (G7BK && G7BK.lv !== el.dataset.v) g7BkSettle(); return lv(el); };
  ACTIONS['bk-home'] = () => { if (BK && BK.view === 'play' && !BK.res) g7BkSave(true); return hm(); };
  ACTIONS['g7-bk-resume'] = () => { if (G7BK) g7BkResume(G7BK); };
  ['bk-letter', 'bk-jset', 'bk-back', 'bk-clear', 'bk-num', 'bk-undo'].forEach(a => { const f = ACTIONS[a]; ACTIONS[a] = el => { const r = f(el); g7BkSave(); return r; }; });
})();
function g7OnClose(g) { if (g === 'bkbi') { if (BK && BK.view === 'play' && !BK.res) g7BkSave(true); clearInterval(bkIv); } }
/* uygulamadan çıkınca süreli turlar durur, dönünce kaldığı yerden sürer */
document.addEventListener('visibilitychange', () => {
  const now = Date.now();
  if (document.hidden) {
    if (HU && !HU.done && !HU.untimed && !HU.paused) { HU.left = Math.max(0, HU.end - now); HU.paused = 1; HU.end = now + HU_FAR; g7HuSave(true); }
    if (BK && BK.view === 'play' && !BK.res && BK.end && !BK.paused) { BK.left = Math.max(0, BK.end - now); BK.paused = 1; BK.end = now + HU_FAR; g7BkSave(true); }
  } else {
    if (HU && HU.paused) { HU.end = now + HU.left; HU.paused = 0; }
    if (BK && BK.paused) { BK.end = now + BK.left; BK.paused = 0; }
  }
});

/* Oyunlar listesinde: yarım kalan oyun işareti */
function g7Unfinished(g) {
  const t = k => tdGet(G_NS + k, null);
  if (g === 'mines') { const x = t('mines'); return !!(x && x.started && !x.ended); }
  if (g === 'sudoku') { const x = t('sudoku'); return !!(x && !x.done && x.cur && x.cur.some((v, i) => v && !x.puz[i])); }
  if (g === 'nono') { const x = t('nono'); return !!(x && x.sol && !x.done && x.grid && x.grid.some(r => r.some(v => v))); }
  if (g === 'code') { const x = t('code'); return !!(x && x.rows && x.rows.length && !x.done); }
  if (g === 'hunt') { const x = t('hunt'); return !!(x && x.grid && !x.done && x.found && x.found.length); }
  if (g === 'bkbi') return !!t('bkbi.play');
  if (g === 'wordtr' || g === 'worden') { const L = g.slice(4), live = (x, d) => x && x.guesses && x.guesses.length && !x.done && (!d || x.day === today()); return !!(live(t('word.' + L + '.free')) || Object.keys(W_TRIES).some(lv => live(t('word.' + L + '.daily.' + lv), 1))); }
  return false;
}
(function () { const ti = gTileInfo; window.gTileInfo = g => { const h = ti(g); return g7Unfinished(g) ? h + '<span class="tt-rec g7-paused">⏸ ' + Lx('Yarım kaldı · devam et', 'Unfinished · resume') + '</span>' : h; }; })();

(function () {
  const add = { 'Oyun ayarları': 'Game settings', 'Titreşim': 'Vibration', 'İstatistikleri oyunun altında göster': 'Show stats below the game', 'Basılı tutunca bayrak koy': 'Long press to flag', 'Kapalıyken bayrak için “Bayrak” düğmesini kullan': 'When off, use the “Flag” button',
    'Açık sayıya dokununca çevresini aç': 'Tap a number to open around it', 'Çevresindeki bayraklar tamsa kalan kareleri birden açar': 'Opens the rest when its flags are complete', 'Seçili satır, sütun ve kutuyu vurgula': 'Highlight row, column and box', 'Aynı rakamları vurgula': 'Highlight same numbers',
    'Rakam girince ilgili notları sil': 'Clear related notes on entry', 'Biten rakamı tuşlarda soluklaştır': 'Dim finished numbers', 'Harf görünümü': 'Letter style', 'BÜYÜK · İ’nin noktası belirgin': 'UPPERCASE · clear dot on İ', 'küçük · i ve ı': 'lowercase · i and ı',
    'Renk körü uyumlu renkler': 'Colour-blind friendly colours', 'Yeşil yerine turuncu, sarı yerine mavi': 'Orange instead of green, blue instead of yellow', 'Ses': 'Sound', 'Tamamlanan satır ve sütunları işaretle': 'Mark finished rows and columns',
    'Tamamlanan hatta kalan karelere çarpı koy': 'Cross out the rest of finished lines', 'Seviyeye göre': 'By level', 'Süresiz': 'Untimed', 'Süresiz oyunda puan kaydedilir ama rekor sayılmaz': 'Untimed games are saved but don’t count as records',
    'Renklerin üstünde numara göster': 'Show numbers on colours', 'Renkleri ayırt etmek zorsa': 'If colours are hard to tell apart' };
  for (const k in add) if (!(k in EN)) EN[k] = add[k];
})();
