/* PUSULA 5.10 — seviye seçici açık kalır; güncellemeyle bir kez veri sıfırlama; Takuzu ve Hafıza; her sayfaya beş yenilik */

/* ===================== oyunlar: seviye seçici seçince kapanmasın ===================== */
/* kullanıcı isteği (20 Aralık 09:39): "birini seçince otomatik olarak seçim alanı küçülüyor".
   5.6'daki dinleyici seçimden sonra kapatıyordu; bu dinleyici ondan sonra çalışır ve açık tutar. Başlığa dokununca kapanır. */
document.addEventListener('click', e => { const b = e.target.closest && e.target.closest('.g15-lv .g8-lv button'); if (b) G15_LVO[b.closest('.g15-lv').dataset.g] = true; }, true);

/* ===================== güncellemeyle bir kez: verileri sıfırla ===================== */
/* kullanıcı isteği: "isimler, oyun verileri, beğeniler, uygulama içinde benim yaptığım şeyleri sıfırla", "güncellemeyle bir kez otomatik".
   Kalanlar: uygulama ve güncellemeler, Google bağlantıları, görünüm/bildirim ayarları, oyun ayarları, güncelleme notları.
   Önce bu cihaza tam yedek alınır (14 gün durur); Bugün'de ve Ayarlar › Veri'de tek dokunuşla geri yüklenir. */
NEW_FLAGS.g510reset = 1;
const R19_KEEP_TD = k => /^g2\.(set\.|bkbi\.cfg$|cfg$)/.test(k) || k === 'pomoCfg';
const R19_SET = ['titlesBak', 'gameFav', 'gameHide', 'toolHide', 'menuHide', 'gm17', 'noteTpl', 'qa16', 'tk19', 'gw19'];
const r19Info = () => { try { const r = JSON.parse(lsGet('pusula.r510', 'null')); return r && Date.now() < r.until ? r : null; } catch (e) { return null; } };
async function r19Reset() {
  const st = settings(); if (st.g510reset) return; if (!migReady()) return setTimeout(r19Reset, 3000);
  const gone = [...S.items.values()].filter(i => !i.deleted && i.type !== 'settings' && i.type !== 'devnote' && !(i.type === 'tooldata' && R19_KEEP_TD(String(i.key || ''))));
  if (gone.length) {
    const data = backupData(); data.label = Lx('5.10 sıfırlaması öncesi', 'Before the 5.10 reset');
    try { await DB.setMeta('snap:r510', data); lsSet('pusula.r510', JSON.stringify({ at: Date.now(), n: gone.length, until: Date.now() + 14 * 86400000 })); } catch (e) { console.warn('r510 yedek', e); return; } // yedek yoksa silme
  }
  const now = Date.now(), put = [];
  for (const it of gone) { const o = { id: it.id, type: it.type, deleted: true, created: it.created || now, updated: now, _dd: 1 }; if (it.type === 'tooldata') o.key = it.key; if (it.type === 'tag' && it.scope) o.scope = it.scope; if (it.gev) o.gev = it.gev; S.items.set(o.id, o); put.push(o); }
  if (put.length) { await DB.putMany(put); if (typeof thumbCache !== 'undefined') thumbCache.clear(); }
  st.titles = {}; st.ironicKeep = {}; st.titleStyle = 'classic'; R19_SET.forEach(k => { delete st[k]; });
  if (Array.isArray(st.custom) && st.custom.length) { st.custom = []; st.today = (st.today || []).filter(x => !String(x.k).startsWith('c:')); }
  st.gSalt = uid(); st.g510reset = 1; await save(st, { silent: true });
  S.noteColor = ''; S.noteArch = false;
  if (typeof Cal !== 'undefined' && Cal.ready()) Cal.flushRoutines().catch(() => {}); // PUSULA'nın Google Takvim'e yazdığı kopyalar; kendi etkinliklerine dokunulmaz
  Drive.schedule(300); setTimeout(() => Drive.flushNow(), 600);
  render();
  if (gone.length) toast(Lx('Veriler sıfırlandı · ' + gone.length + ' kayıt yedekte', 'Data reset · ' + gone.length + ' records backed up'), { label: Lx('Geri yükle', 'Restore'), fn: () => r19Restore() }, 9000);
}
document.addEventListener('DOMContentLoaded', () => setTimeout(r19Reset, 2700));
async function r19Restore() {
  const d = await DB.getMeta('snap:r510'); if (!d) return toast(Lx('Yedek bulunamadı', 'Backup not found'));
  await restoreSnapshot('r510');
  const st = settings(); if (!st.g510reset) { st.g510reset = 1; await save(st, { silent: true }); } // yedekteki ayarlar bayrağı taşımıyor: sıfırlama tekrar çalışmasın
  lsSet('pusula.r510dis', '1'); render();
}
document.addEventListener('DOMContentLoaded', () => setTimeout(async () => { // 14 günü dolan yedeği sil
  try { const r = JSON.parse(lsGet('pusula.r510', 'null')); if (r && Date.now() >= r.until) { await DB.delMeta('snap:r510'); lsSet('pusula.r510', 'null'); } } catch (e) { /* sonra */ }
}, 9000));
(function () {
  const vt = viewToday;
  window.viewToday = function () {
    const h = vt.apply(this, arguments), r = r19Info(); if (!r || lsGet('pusula.r510dis', '') || Date.now() - r.at > 7 * 86400000) return h;
    return '<section class="card fresh-back r19"><div class="fb-t">' + icon('undo', 'sm') + '<b>' + Lx('Veriler sıfırlandı', 'Your data was reset') + '</b></div><p>' + Lx('5.10 güncellemesiyle adlar, oyun verileri, beğeniler ve eklediğin kayıtlar silindi. Öncesinde alınan yedekte ' + r.n + ' kayıt var; geri yüklersen her şey o ana döner.', 'Names, game data, likes and your records were cleared with 5.10. The backup has ' + r.n + ' records.') + '</p>' +
      '<div class="fb-b"><button class="btn primary" data-act="r19-restore">' + Lx('Geri yükle', 'Restore') + '</button><button class="btn" data-act="r19-dis">' + Lx('Tamam', 'OK') + '</button></div></section>' + h;
  };
})();
Object.assign(ACTIONS, { 'r19-restore': () => r19Restore(), 'r19-dis': () => { lsSet('pusula.r510dis', '1'); render(); toast(Lx('Yedek 14 gün Ayarlar › Veri’de duruyor', 'The backup stays in Settings › Data for 14 days')); } });

/* ===================== yeni oyunlar: ortak ===================== */
const g19Shuf = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
function g19Build(g) { const D = G8[g]; GDEF[g].lv = []; GDEF[g].def = D.def; D.tip.forEach(t => D.zor.forEach(z => GDEF[g].lv.push([t[0] + '-' + z[0], t[1] + ' · ' + z[1], D.d(t[0], z[0])]))); }
function g19Tick(st, wrapId, out) { // yalnız görünürken ve oyun açıkken süre işler
  if (!st || st.done || !st.started || document.hidden || !$('#' + wrapId)) return; st.ms = (st.ms || 0) + 1000; const t = $(out); if (t) t.textContent = fmtClock(st.ms);
}
function g19Fit(wrapSel, boardSel) {
  const w = $(wrapSel), b = w && $(boardSel, w); if (!w || !b || !w.offsetParent) return;
  const r = b.getBoundingClientRect(); if (!r.height) return;
  let bottom = 0; w.querySelectorAll('button, .hu-acts').forEach(e => { if (e.closest('.g-stats') || e.closest('#g7Panel')) return; const q = e.getBoundingClientRect(); if (q.height && q.bottom > bottom) bottom = q.bottom; });
  const sc = g15Scroller(w), lim = sc === document.scrollingElement ? innerHeight : Math.min(innerHeight, sc.getBoundingClientRect().bottom), over = bottom + (sc.scrollTop || 0) - (lim - 8);
  if (over > 2) b.style.maxWidth = Math.max(Math.floor(r.width * 0.55), Math.floor(r.width * (r.height - over) / r.height)) + 'px';
  else if (over < -40 && b.style.maxWidth) b.style.maxWidth = Math.floor(r.width * (r.height - over - 16) / r.height) + 'px';
}
let g19T = 0; const g19Sched = () => { cancelAnimationFrame(g19T); g19T = requestAnimationFrame(() => setTimeout(() => { g19Fit('#tkWrap', '.tk-g'); g19Fit('#mmWrap', '.mm-g'); }, 30)); };
document.addEventListener('DOMContentLoaded', () => { const r = $('#sheetRoot'); if (r) new MutationObserver(g19Sched).observe(r, { childList: true, subtree: true }); });
window.addEventListener('resize', g19Sched);
G15_GAMEW.push('tkWrap', 'mmWrap');
const g19Mid = st => !!(st && st.started && !st.done);
function g19Quit(g, st) { if (g19Mid(st)) { gRec(g, st.lv, { won: false, x: { note: Lx('yarıda bırakıldı', 'abandoned') } }); st.done = true; } }

/* ===================== Takuzu ===================== */
/* Kurallar: her hücre iki renkten biri; yan yana ya da alt alta üç aynı renk olmaz; her satır ve sütunda iki renk eşit sayıda;
   iki satır (ya da iki sütun) birebir aynı olamaz. Bulmacalar tek çözümlü ve tahmin gerektirmeden, satır satır mantıkla çözülür. */
const TK_Z = { easy: { keep: 0.5, err: true, hint: true }, mid: { keep: 0.36, err: true, hint: true }, hard: { keep: 0, err: false, hint: false } };
const TKP = {};
function tkPats(n) { if (TKP[n]) return TKP[n]; const out = [], h = n / 2;
  for (let p = 0; p < (1 << n); p++) { let ones = 0, ok = true; for (let i = 0; i < n; i++) { const b = (p >> i) & 1; ones += b; if (i >= 2 && b === ((p >> (i - 1)) & 1) && b === ((p >> (i - 2)) & 1)) { ok = false; break; } } if (ok && ones === h) out.push(p); }
  return (TKP[n] = out); }
function tkLine(g, n, k, col) { let m = 0, v = 0; for (let i = 0; i < n; i++) { const x = col ? g[i * n + k] : g[k * n + i]; if (x >= 0) { m |= 1 << i; if (x) v |= 1 << i; } } return [m, v]; }
function tkSolve(n, g0) {
  const g = Int8Array.from(g0), P = tkPats(n), full = (1 << n) - 1, C = [[], []];
  for (let o = 0; o < 2; o++) for (let k = 0; k < n; k++) { const [m, v] = tkLine(g, n, k, o); C[o][k] = P.filter(p => (p & m) === v); if (!C[o][k].length) return { ok: false }; }
  let ch = true;
  while (ch) { ch = false;
    for (let o = 0; o < 2; o++) {
      const done = []; for (let k = 0; k < n; k++) { const [m, v] = tkLine(g, n, k, o); if (m === full) done.push(v); }
      for (let k = 0; k < n; k++) {
        const [m, v] = tkLine(g, n, k, o); if (m === full) continue;
        const L = C[o][k] = C[o][k].filter(p => (p & m) === v && !done.includes(p)); if (!L.length) return { ok: false };
        let a = full, b = 0; for (const p of L) { a &= p; b |= p; }
        for (let i = 0; i < n; i++) { if (m >> i & 1) continue; const idx = o ? i * n + k : k * n + i; if (a >> i & 1) { g[idx] = 1; ch = true; } else if (!(b >> i & 1)) { g[idx] = 0; ch = true; } }
      }
    }
  }
  return { ok: g.every(x => x >= 0), g };
}
function tkFull(n) {
  const P = tkPats(n), h = n / 2;
  for (let tries = 0; tries < 200; tries++) {
    const rows = [], ones = new Array(n).fill(0); let steps = 0;
    const fits = (p, r) => { for (let c = 0; c < n; c++) { const b = p >> c & 1; if (b ? ones[c] + 1 > h : (r - ones[c]) + 1 > h) return false; if (r >= 2 && b === (rows[r - 1] >> c & 1) && b === (rows[r - 2] >> c & 1)) return false; } return !rows.includes(p); };
    const rec = r => {
      if (r === n) { const cols = []; for (let c = 0; c < n; c++) { let v = 0; for (let i = 0; i < n; i++) v |= (rows[i] >> c & 1) << i; if (cols.includes(v)) return false; cols.push(v); } return true; }
      if (++steps > 4000) return false;
      for (const p of g19Shuf(P.slice())) { if (!fits(p, r)) continue; rows.push(p); for (let c = 0; c < n; c++) ones[c] += p >> c & 1; if (rec(r + 1)) return true; rows.pop(); for (let c = 0; c < n; c++) ones[c] -= p >> c & 1; }
      return false;
    };
    if (rec(0)) { const g = []; rows.forEach(p => { for (let c = 0; c < n; c++) g.push(p >> c & 1); }); return g; }
  }
  return null;
}
function tkMake(n, z) {
  const sol = tkFull(n), g = Int8Array.from(sol), target = Math.round(n * n * TK_Z[z].keep); let giv = n * n;
  for (const i of g19Shuf([...Array(n * n).keys()])) { if (giv <= target) break; const v = g[i]; g[i] = -1; if (tkSolve(n, g).ok) giv--; else g[i] = v; }
  return { sol, puz: Array.from(g) };
}
G8.takuzu = { tip: [['6', '6×6'], ['8', '8×8'], ['10', '10×10'], ['12', '12×12']], zor: Z3M, def: '8-easy',
  d: (t, z) => t + '×' + t + ' · ' + (z === 'easy' ? Lx('bol ipucu, hatalar kırmızı', 'many givens, mistakes in red') : z === 'mid' ? Lx('az ipucu, hatalar kırmızı', 'fewer givens, mistakes in red') : Lx('en az ipucu, hata gösterilmez', 'fewest givens, no error marks')) };
GAMES.push(['takuzu', 'Takuzu', 'İki renk, eşit sayı, yan yana üç aynı yok', 'grid']);
GDEF.takuzu = { name: 'Takuzu', unit: 'time', lv: [], def: '8-easy' }; g19Build('takuzu');
let TK = null, tkUndo = [];
const tkN = () => TK.n;
function tkNew(lv) {
  const [t, z] = g8Split('takuzu', lv), n = +t, w = $('#tkWrap'); if (w) w.innerHTML = '<div class="empty">' + Lx('Bulmaca hazırlanıyor…', 'Making a puzzle…') + '</div>';
  setTimeout(() => { const P = tkMake(n, z); TK = { lv: t + '-' + z, n, z, sol: P.sol, puz: P.puz, cur: P.puz.slice(), ms: 0, started: false, done: false, won: false, hints: 0 }; tkUndo = []; playSave(G_NS + 'takuzu', TK); tkRender(); }, 30);
}
function tkErr() { // kural bozulan hücreler ve satır/sütunlar
  const n = tkN(), c = TK.cur, bad = new Set(), lines = new Set(), at = (r, k) => c[r * n + k];
  for (let r = 0; r < n; r++) for (let k = 0; k < n; k++) {
    const v = at(r, k); if (v < 0) continue;
    if (k >= 2 && at(r, k - 1) === v && at(r, k - 2) === v) [k, k - 1, k - 2].forEach(x => bad.add(r * n + x));
    if (r >= 2 && at(r - 1, k) === v && at(r - 2, k) === v) [r, r - 1, r - 2].forEach(x => bad.add(x * n + k));
  }
  const L = (o, k) => Array.from({ length: n }, (_, i) => o ? at(i, k) : at(k, i));
  for (let o = 0; o < 2; o++) { const seen = {}; for (let k = 0; k < n; k++) { const l = L(o, k), a = l.filter(x => x === 0).length, b = l.filter(x => x === 1).length; if (a > n / 2 || b > n / 2) lines.add(o + ':' + k); if (a + b === n) { const s = l.join(''); if (seen[s] != null) { lines.add(o + ':' + k); lines.add(o + ':' + seen[s]); } else seen[s] = k; } } }
  return { bad, lines };
}
function tkRender() {
  const w = $('#tkWrap'); if (!w || !TK) return; const n = tkN(), Z = TK_Z[TK.z], E = Z.err ? tkErr() : { bad: new Set(), lines: new Set() };
  const empty = TK.cur.filter(x => x < 0).length;
  let h = gLvBar('takuzu', TK.lv, 'tk-lv') + '<div class="g-top"><span class="g-score">⏱ <b id="tkT">' + fmtClock(TK.ms) + '</b>' + (TK.done ? '' : ' · ' + Lx(empty + ' boş', empty + ' empty')) + '</span>' +
    (TK.done ? '<button class="btn primary sm-btn" data-act="tk-new">' + Lx('Yeni oyun', 'New game') + '</button>' : '<span class="tk-tb"><button class="btn sm-btn" data-act="tk-undo" ' + (tkUndo.length ? '' : 'disabled') + ' aria-label="' + esc(Lx('Geri al', 'Undo')) + '">' + icon('undo', 'sm') + '</button>' + (Z.hint ? '<button class="btn sm-btn" data-act="tk-hint">💡</button>' : '') + '</span>') + '</div>';
  h += '<div class="tk-g' + (TK.done ? ' fin' : '') + '" style="--n:' + n + '">';
  for (let r = 0; r < n; r++) for (let k = 0; k < n; k++) {
    const i = r * n + k, v = TK.cur[i], giv = TK.puz[i] >= 0, ln = E.lines.has('0:' + r) || E.lines.has('1:' + k);
    h += '<button class="tk-c' + (v === 0 ? ' a' : v === 1 ? ' b' : '') + (giv ? ' giv' : '') + (E.bad.has(i) ? ' err' : '') + (ln ? ' ln' : '') + (TK.hl === i ? ' hl' : '') + '" data-act="tk-c" data-i="' + i + '" ' + (giv || TK.done ? 'disabled' : '') + ' aria-label="' + (r + 1) + '.' + (k + 1) + '"></button>';
  }
  h += '</div>';
  if (TK.done) h += '<div class="w-end ok">' + Lx('Çözdün! ', 'Solved! ') + fmtClock(TK.ms) + (TK.hints ? Lx(' · ' + TK.hints + ' ipucu', ' · ' + TK.hints + ' hints') : '') + '</div>';
  else h += '<p class="muted sm tk-help">' + Lx('Dokun: ● → ■ → boş. Yan yana/alt alta üç aynı yok; her satır ve sütunda eşit sayıda; iki satır aynı olamaz.', 'Tap: ● → ■ → empty. No three in a row; equal counts per line; no two identical lines.') + '</p>';
  h += gPanel('takuzu', TK.lv);
  w.innerHTML = h; translateTree(w);
}
function tkCheck() {
  if (TK.cur.some(x => x < 0)) return;
  if (TK.cur.every((v, i) => v === TK.sol[i])) { TK.done = true; TK.won = true; gRec('takuzu', TK.lv, { won: true, v: Math.max(1, Math.round(TK.ms / 1000)), noBest: TK.hints > 0, x: { note: TK.hints ? TK.hints + Lx(' ipucu', ' hints') : '' } }); beep(2, 880); if (typeof g8Confetti === 'function') g8Confetti(); }
  else if (!TK_Z[TK.z].err) toast(Lx('Tahta doldu ama bir yerde kural bozuk', 'Board is full but a rule is broken somewhere'));
}
function openTakuzu() {
  const t = tdGet(G_NS + 'takuzu', null); TK = t && t.cur && !t.done && GDEF.takuzu.lv.some(x => x[0] === t.lv) ? t : null; tkUndo = [];
  toolSheet('Takuzu', '<div id="tkWrap"></div>', () => { if (TK) playSave(G_NS + 'takuzu', TK, true); });
  if (!TK) tkNew(gLv('takuzu')); else { tkRender(); toast(Lx('Kaldığın yerden devam ediyorsun', 'Picking up where you left off')); }
}
setInterval(() => g19Tick(TK, 'tkWrap', '#tkT'), 1000);
Object.assign(ACTIONS, {
  'tk-c': el => { if (!TK || TK.done) return; const i = +el.dataset.i; if (TK.puz[i] >= 0) return; tkUndo.push([i, TK.cur[i]]); TK.cur[i] = TK.cur[i] < 0 ? 0 : TK.cur[i] === 0 ? 1 : -1; TK.started = true; TK.hl = null; playSave(G_NS + 'takuzu', TK); tkCheck(); tkRender(); },
  'tk-undo': () => { const u = tkUndo.pop(); if (!u || !TK) return; TK.cur[u[0]] = u[1]; playSave(G_NS + 'takuzu', TK); tkRender(); },
  'tk-hint': () => { if (!TK || TK.done) return; const n = tkN(); let i = TK.cur.findIndex((v, j) => v >= 0 && v !== TK.sol[j]);
    if (i < 0) { const s = tkSolve(n, Int8Array.from(TK.cur.map((v, j) => TK.puz[j] >= 0 || v >= 0 ? v : -1))); const free = TK.cur.map((v, j) => v < 0 ? j : -1).filter(j => j >= 0); i = free.find(j => s.g && s.g[j] >= 0); if (i == null) i = free[Math.floor(Math.random() * free.length)]; }
    if (i == null || i < 0) return; tkUndo.push([i, TK.cur[i]]); TK.cur[i] = TK.sol[i]; TK.hints++; TK.started = true; TK.hl = i; playSave(G_NS + 'takuzu', TK); tkCheck(); tkRender(); },
  'tk-new': () => { if (g19Mid(TK) && !ask(Lx('Bu oyun kayıp sayılacak. Yeni oyun başlasın mı?', 'This game counts as a loss. Start a new one?'))) return; g19Quit('takuzu', TK); tkNew(gLv('takuzu')); },
  'tk-lv': el => { const v = el.dataset.v; if (TK && TK.lv === v && !TK.done) return; if (g19Mid(TK) && !ask(Lx('Bu oyun kayıp sayılacak. Seviye değişsin mi?', 'This game counts as a loss. Change level?'))) return; g19Quit('takuzu', TK); gLvSet('takuzu', v); tkNew(v); }
});

/* ===================== Hafıza ===================== */
const MM_SYM = ['🍎', '🍋', '🍇', '🐶', '🐱', '🦊', '⚽', '🎸', '🚗', '✈️', '🌙', '⭐', '🌵', '🍄', '🎈', '🔑', '📚', '🧩', '🐢', '🦋', '🍉', '🐝', '🎲', '🌻', '🐙', '🚲', '⏰', '🎁', '🦉', '🐧'];
const MM_SIM = [['🍎', '🍏', '🍐', '🍊', '🍋', '🍌', '🍉', '🍇', '🍓', '🍒', '🍑', '🥭', '🍍', '🥝', '🍅'], ['😀', '😃', '😄', '😁', '😆', '😅', '😂', '🙂', '😉', '😊', '😇', '😋', '😛', '😜', '😝']];
const MM_COLS = { 16: 4, 20: 4, 24: 4, 30: 5 };
const mmLim = n => Math.ceil(n / 2 * 2.5);
G8.memory = { tip: [['16', '4×4'], ['20', '4×5'], ['24', '4×6'], ['30', '5×6']], zor: Z3N, def: '16-normal',
  d: (t, z) => (t / 2) + Lx(' çift · ', ' pairs · ') + (z === 'easy' ? Lx('başta 3 saniye hepsi açık', 'all shown for 3 seconds') : z === 'normal' ? Lx('önizleme yok', 'no preview') : Lx('birbirine benzeyen kartlar, en çok ' + mmLim(+t) + ' hamle', 'look-alike cards, at most ' + mmLim(+t) + ' moves')) };
GAMES.push(['memory', 'Hafıza', 'Kartları çevir, eşlerini bul', 'grid']);
GDEF.memory = { name: 'Hafıza', unit: 'time', lv: [], def: '16-normal' }; g19Build('memory');
let MM = null, mmTo = 0;
function mmNew(lv) {
  const [t, z] = g8Split('memory', lv), n = +t, pool = z === 'hard' ? MM_SIM[Math.floor(Math.random() * MM_SIM.length)] : MM_SYM, sy = g19Shuf(pool.slice()).slice(0, n / 2);
  MM = { lv: t + '-' + z, n, z, cards: g19Shuf(sy.concat(sy)), found: [], open: [], moves: 0, ms: 0, started: false, done: false, won: false, peek: z === 'easy' };
  clearTimeout(mmTo); playSave(G_NS + 'memory', MM); mmRender();
  if (MM.peek) { const me = MM; mmTo = setTimeout(() => { if (MM !== me) return; MM.peek = false; mmRender(); }, 3000); }
}
function mmRender() {
  const w = $('#mmWrap'); if (!w || !MM) return; const cols = MM_COLS[MM.n] || 4, lim = MM.z === 'hard' ? mmLim(MM.n) : 0, pairs = MM.found.length / 2;
  let h = gLvBar('memory', MM.lv, 'mm-lv') + '<div class="g-top"><span class="g-score">⏱ <b id="mmT">' + fmtClock(MM.ms) + '</b> · ' + MM.moves + (lim ? '/' + lim : '') + Lx(' hamle', ' moves') + ' · ' + pairs + '/' + MM.n / 2 + '</span>' +
    (MM.done ? '<button class="btn primary sm-btn" data-act="mm-new">' + Lx('Yeni oyun', 'New game') + '</button>' : '') + '</div>';
  h += '<div class="mm-g" style="--c:' + cols + '">' + MM.cards.map((s, i) => { const up = MM.peek || MM.done || MM.found.includes(i) || MM.open.includes(i);
    return '<button class="mm-k' + (up ? ' up' : '') + (MM.found.includes(i) ? ' ok' : '') + '" data-act="mm-k" data-i="' + i + '" aria-label="' + (up ? esc(s) : Lx('Kapalı kart', 'Face-down card')) + '"><span>' + (up ? s : '') + '</span></button>'; }).join('') + '</div>';
  if (MM.done) h += '<div class="w-end ' + (MM.won ? 'ok' : '') + '">' + (MM.won ? Lx(MM.moves + ' hamlede bitirdin · ', 'Done in ' + MM.moves + ' moves · ') + fmtClock(MM.ms) : Lx('Hamlen bitti. Bir dahakine!', 'Out of moves. Next time!')) + '</div>';
  else h += '<p class="muted sm tk-help">' + (MM.peek ? Lx('Kartları aklında tut…', 'Memorise the cards…') : Lx('İki kart çevir; aynıysa açık kalır.', 'Flip two cards; matching pairs stay open.')) + '</p>';
  h += gPanel('memory', MM.lv);
  w.innerHTML = h; translateTree(w);
}
function openMemory() {
  const t = tdGet(G_NS + 'memory', null); MM = t && t.cards && !t.done && GDEF.memory.lv.some(x => x[0] === t.lv) ? Object.assign(t, { open: [], peek: false, busy: false }) : null;
  toolSheet(Lx('Hafıza', 'Memory'), '<div id="mmWrap"></div>', () => { clearTimeout(mmTo); if (MM) playSave(G_NS + 'memory', MM, true); });
  if (!MM) mmNew(gLv('memory')); else { mmRender(); toast(Lx('Kaldığın yerden devam ediyorsun', 'Picking up where you left off')); }
}
setInterval(() => g19Tick(MM, 'mmWrap', '#mmT'), 1000);
Object.assign(ACTIONS, {
  'mm-k': el => {
    if (!MM || MM.done || MM.peek || MM.busy) return; const i = +el.dataset.i; if (MM.found.includes(i) || MM.open.includes(i)) return;
    MM.started = true; MM.open.push(i); if (MM.open.length < 2) { mmRender(); return; }
    MM.moves++; const [a, b] = MM.open;
    if (MM.cards[a] === MM.cards[b]) { MM.found.push(a, b); MM.open = []; beep(1, 660);
      if (MM.found.length === MM.n) { MM.done = true; MM.won = true; gRec('memory', MM.lv, { won: true, v: Math.max(1, Math.round(MM.ms / 1000)), x: { note: MM.moves + Lx(' hamle', ' moves') } }); beep(2, 880); if (typeof g8Confetti === 'function') g8Confetti(); }
      else if (MM.z === 'hard' && MM.moves >= mmLim(MM.n)) { MM.done = true; gRec('memory', MM.lv, { won: false }); }
      playSave(G_NS + 'memory', MM); mmRender(); return; }
    MM.busy = true; mmRender(); const me = MM;
    mmTo = setTimeout(() => { if (MM !== me) return; MM.open = []; MM.busy = false;
      if (MM.z === 'hard' && MM.moves >= mmLim(MM.n)) { MM.done = true; gRec('memory', MM.lv, { won: false }); }
      playSave(G_NS + 'memory', MM); mmRender(); }, 750);
  },
  'mm-new': () => { if (g19Mid(MM) && !ask(Lx('Bu oyun kayıp sayılacak. Yeni oyun başlasın mı?', 'This game counts as a loss. Start a new one?'))) return; g19Quit('memory', MM); mmNew(gLv('memory')); },
  'mm-lv': el => { const v = el.dataset.v; if (MM && MM.lv === v && !MM.done) return; if (g19Mid(MM) && !ask(Lx('Bu oyun kayıp sayılacak. Seviye değişsin mi?', 'This game counts as a loss. Change level?'))) return; g19Quit('memory', MM); gLvSet('memory', v); mmNew(v); }
});

/* oyunları uygulamaya bağla: açma, renk, yarım oyun, istatistik sıfırlama */
(function () {
  const go = ACTIONS['game-open'];
  ACTIONS['game-open'] = el => { const k = el && el.dataset && el.dataset.k; if (k === 'takuzu') { lsSet('pusula.lastGame', k); unlockAudio(); return openTakuzu(); } if (k === 'memory') { lsSet('pusula.lastGame', k); unlockAudio(); return openMemory(); } return go(el); };
  const gc = ACTIONS['g-clear'];
  ACTIONS['g-clear'] = el => { const g = el.dataset.g; if (g !== 'takuzu' && g !== 'memory') return gc(el); const lv = el.dataset.lv; if (!ask(Lx(GDEF[g].name + ' · ' + gLvName(g, lv) + ' istatistikleri sıfırlansın mı?', 'Reset stats?'))) return; tdDelPrefix(G_NS + 'st.' + g + '.' + lv); toast(tr('İstatistikler sıfırlandı')); g === 'takuzu' ? tkRender() : mmRender(); };
  const un = g7Unfinished;
  window.g7Unfinished = g => { if (g === 'takuzu' || g === 'memory') { const x = tdGet(G_NS + g, null); return !!(x && x.started && !x.done); } return un(g); };
})();
Object.assign(G14_COL, { takuzu: '#38BDF8', memory: '#A3E635' });

/* ===================== Bugün: boşluklara yerleştir, sadece 3, kalan süre, karalama, yatma saati ===================== */
const bed19 = () => settings().bed19 || '';
const du19 = t => +(t && t.dur) || 30;
function sch19Plan() { // bugünün saatsiz işlerini boş aralıklara yerleştirir (öncelik sırasıyla)
  const t0 = today(), now = new Date(), from = Math.max(8 * 60, Math.ceil((now.getHours() * 60 + now.getMinutes() + 5) / 15) * 15), to = bed19() ? Math.max(from, fzM(bed19()) - 30) : 22 * 60;
  const busy = agDay(t0, agCfg()).filter(x => x.time && !x.done).map(x => [fzM(x.time), x.end ? fzM(x.end) : fzM(x.time) + (x.t === 'task' ? du19(S.items.get(x.id)) : 60)]).sort((a, b) => a[0] - b[0]);
  const todo = list('task').filter(t => !t.done && !t.time && t.due && t.due <= t0).sort((a, b) => (b.priority || 0) - (a.priority || 0) || (a.due || '').localeCompare(b.due || ''));
  const out = []; let cur = from;
  for (const t of todo) {
    const d = du19(t); let placed = false;
    while (cur + d <= to) { const hit = busy.find(b => cur < b[1] && cur + d > b[0]); if (!hit) { out.push([t, cur]); busy.push([cur, cur + d]); busy.sort((a, b) => a[0] - b[0]); cur += d + 5; placed = true; break; } cur = Math.ceil(hit[1] / 5) * 5; }
    if (!placed) break;
  }
  return [out, todo.length];
}
function sch19Open() {
  const [P, n] = sch19Plan();
  if (!n) return toast(Lx('Bugün saatsiz iş yok', 'No untimed tasks today'));
  openSheet(sheetHead(Lx('Boşluklara yerleştir', 'Fit into free time')) + '<div class="sheet-body"><p class="muted sm" style="margin-top:0">' + Lx('Saatsiz işler öncelik sırasıyla takvimindeki boşluklara konur (süresi yoksa 30 dk sayılır' + (bed19() ? ', yatma saatinden yarım saat öncesine kadar' : ', 22:00’ye kadar') + ').', 'Untimed tasks go into your free gaps, by priority.') + '</p>' +
    (P.length ? '<div class="card sch19">' + P.map(([t, m]) => '<div class="sch19-r"><b>' + m2hm(m) + '</b><span class="u">' + esc(t.title) + '</span><small>' + du19(t) + Lx(' dk', ' min') + '</small></div>').join('') + '</div>' + (P.length < n ? '<p class="muted sm">' + Lx((n - P.length) + ' iş bugüne sığmadı.', (n - P.length) + ' did not fit.') + '</p>' : '') +
      '<div class="tool-actions"><button class="btn" data-act="close-sheet">' + Lx('Vazgeç', 'Cancel') + '</button><button class="btn primary" data-act="sch19-go">' + Lx('Yerleştir', 'Apply') + '</button></div>' : '<div class="empty">' + Lx('Bugün kalan boş zaman yok', 'No free time left today') + '</div>') + '</div>');
}
ACTIONS['sch19-go'] = async () => { const [P] = sch19Plan(), t0 = today(); for (const [t, m] of P) { t.time = m2hm(m); if (t.due < t0) t.due = t0; await save(t, { silent: true }); if (typeof Cal !== 'undefined') Cal.upsertTask(t); } closeSheet(); render(); toast(Lx(P.length + ' iş saatlere yerleşti', P.length + ' tasks scheduled')); };
function bed19Open() {
  openSheet(sheetHead(Lx('Yatma saati', 'Bedtime')) + '<div class="sheet-body"><p class="muted sm" style="margin-top:0">' + Lx('Bugün’de güne kalan süreyi gösterir; “Boşluklara yerleştir” de bu saate göre çalışır.', 'Shows time left in your day.') + '</p><input type="time" class="input" id="bed19In" value="' + (bed19() || '23:00') + '"><div class="tool-actions">' + (bed19() ? '<button class="btn" data-act="bed19-x">' + Lx('Kapat', 'Off') + '</button>' : '') + '<button class="btn primary" data-act="bed19-ok">' + Lx('Kaydet', 'Save') + '</button></div></div>');
}
Object.assign(ACTIONS, {
  'sch19': () => sch19Open(), 'bed19': () => bed19Open(),
  'bed19-ok': async () => { const v = ($('#bed19In') || {}).value; if (!v) return; const st = settings(); st.bed19 = v; await save(st, { silent: true }); closeSheet(); render(); },
  'bed19-x': async () => { const st = settings(); delete st.bed19; await save(st, { silent: true }); closeSheet(); render(); },
  't319': async () => { const st = settings(); st.top319 = !st.top319; await save(st, { silent: true }); render(); toast(st.top319 ? Lx('Sadece 3: en önemli üç iş görünüyor', 'Just 3: top three tasks') : Lx('Bütün işler görünüyor', 'All tasks shown')); },
  't319-all': async () => { const st = settings(); st.top319 = false; await save(st, { silent: true }); render(); },
  'sc19-note': async () => { const x = tdGet('scratch', null); if (!x || !x.t) return; const n = { id: uid(), type: 'note', kind: 'text', title: Lx('Karalama · ', 'Scratch · ') + fmtShort(x.d), body: x.t, tags: [], pinned: false }; await save(n, { silent: true }); tdSet('scratch', { d: today(), t: '' }); render(); toast('📝 ' + Lx('Nota çevrildi', 'Saved as note')); },
  'sc19-x': () => { tdSet('scratch', { d: today(), t: '' }); render(); }
});
document.addEventListener('change', e => { if (e.target.id === 'sc19In') tdSet('scratch', { d: today(), t: e.target.value.slice(0, 4000) }); });
(function () {
  const vt = viewToday;
  window.viewToday = function () {
    let h = vt.apply(this, arguments); const st = settings(), t0 = today();
    // kalan süre: özet cümlesine
    const left = agDay(t0, agCfg()).filter(x => x.t === 'task' && !x.done), mins = left.reduce((a, x) => a + du19(S.items.get(x.id)), 0);
    if (mins) h = h.replace(/(\d+ (?:iş kaldı|left to do))/, '$1 (~' + fmtM(mins).trim() + ')');
    // yatma saati + yerleştir: zaman çizgisinin altına
    const nowM = new Date().getHours() * 60 + new Date().getMinutes(), bm = bed19() ? fzM(bed19()) : 0, rest = bm ? (bm - nowM + 1440) % 1440 : 0;
    const untimed = list('task').filter(t => !t.done && !t.time && t.due && t.due <= t0).length;
    const extra = (bm && rest < 18 * 60 ? '<button class="tl19" data-act="bed19">🌙 ' + Lx('Yatma saatine ' + fmtM(rest), fmtM(rest) + ' until bedtime') + '</button>' : '') + (untimed ? '<button class="tl19" data-act="sch19">🧩 ' + Lx(untimed + ' saatsiz işi boşluklara yerleştir', 'Fit ' + untimed + ' untimed into free time') + '</button>' : '');
    if (extra) { const k = h.indexOf('<div class="t4-head"'); if (k >= 0) h = h.slice(0, k) + '<div class="tl19-w">' + extra + '</div>' + h.slice(k); }
    // sadece 3
    if (st.top319) { const a = h.indexOf('<div class="card ag-card t4-list">'); if (a >= 0) { let b = h.indexOf('<section', a); if (b < 0) b = h.length; let i = 0; const seg = h.slice(a, b).replace(/<div class="ag-row /g, m => (++i > 3 ? '<div class="x19 ag-row ' : m)); h = h.slice(0, a) + seg + h.slice(b);
      h = h.replace(/(<div class="t4-head"><b>[^<]*<\/b>)/, '$1<button class="chip sm t319-on" data-act="t319-all">' + Lx('Sadece 3', 'Just 3') + (i > 3 ? ' · +' + (i - 3) : '') + ' · ' + Lx('hepsi', 'all') + '</button>'); } }
    // karalama
    const sc = tdGet('scratch', null), old = sc && sc.d !== t0 && sc.t;
    const scH = '<details class="sc19"' + (old || (sc && sc.d === t0 && sc.t) ? ' open' : '') + '><summary>✎ ' + Lx('Karalama', 'Scratchpad') + '</summary>' + (old ? '<p class="muted sm">' + Lx(fmtShort(sc.d) + ' karalaması duruyor:', 'From ' + fmtShort(sc.d) + ':') + '</p><p class="sc19-old u">' + esc(sc.t).replace(/\n/g, '<br>') + '</p><div class="fb-b"><button class="btn sm-btn primary" data-act="sc19-note">' + Lx('Nota çevir', 'Save as note') + '</button><button class="btn sm-btn" data-act="sc19-x">' + Lx('Sil', 'Clear') + '</button></div>' :
      '<textarea class="input" id="sc19In" rows="3" maxlength="4000" placeholder="' + esc(Lx('Telefon numarası, aklına gelen bir şey… Yarın sana nota çevirmeyi sorar.', 'Jot anything; tomorrow you can save it as a note.')) + '">' + esc(sc && sc.d === t0 ? sc.t : '') + '</textarea>') + '</details>';
    h += scH;
    return h;
  };
})();
QA16.today.splice(2, 0, ['fit', '🧩', 'Boşluklara yerleştir', () => sch19Open()], ['top3', '3️⃣', 'Sadece 3', q16A('t319')]);
QA16.today.push(['bed', '🌙', 'Yatma saati', () => bed19Open()]);

/* ===================== Ajanda: görev süresi, haftayı yazdır, günü kopyala, hafta no, bitenleri temizle ===================== */
const DU19 = [15, 30, 45, 60, 90, 120];
(function () {
  const eT = editTask;
  window.editTask = function (t) {
    const r = eT.apply(this, arguments), q = $('#sheetRoot .quick-dates'), d = S.draft; if (!q || !d || $('#du19')) return r;
    q.insertAdjacentHTML('afterend', '<div class="field" id="du19"><span>' + Lx('Süre', 'Duration') + '</span><div class="chips">' + DU19.map(m => '<button type="button" class="chip sm' + (+d.dur === m ? ' on' : '') + '" data-act="du19" data-m="' + m + '">' + (m < 60 ? m + Lx(' dk', 'm') : (m / 60).toLocaleString(TR) + Lx(' sa', 'h')) + '</button>').join('') + '</div></div>');
    return r;
  };
  const sv = saveTask;
  window.saveTask = function () { const d = S.draft; if (d) { const it = S.items.get(d.id); if (it && it !== d) { if (d.dur) it.dur = d.dur; else delete it.dur; } } return sv.apply(this, arguments); };
})();
ACTIONS['du19'] = el => { const d = S.draft; if (!d) return; const m = +el.dataset.m; d.dur = d.dur === m ? 0 : m; if (!d.dur) delete d.dur; $$('#du19 .chip').forEach(c => c.classList.toggle('on', +c.dataset.m === d.dur)); };
function du19Rows(h) { // satırlarda süre
  list('task').forEach(t => { if (!t.dur || t.done || h.indexOf('data-id="' + t.id + '"') < 0) return; h = h.replace(new RegExp('(data-id="' + t.id + '"(?:(?!class="ag-row)[\\s\\S])*?<span class="ag-meta">)', 'g'), '$1⏱ ' + (t.dur < 60 ? t.dur + Lx(' dk', 'm') : (t.dur / 60).toLocaleString(TR) + Lx(' sa', 'h')) + ' · '); });
  return h;
}
(function () { const vt = viewToday; window.viewToday = function () { return du19Rows(vt.apply(this, arguments)); }; const va = viewAgenda; window.viewAgenda = function () { return du19Rows(va.apply(this, arguments)); }; })();
const wk19 = d => +String(isoWeek(d)).split("-W")[1];
(function () { const dh = agDayHead; window.agDayHead = function (d) { const h = dh.apply(this, arguments); return dow(d) === 0 ? h.replace('</small></span>', ' · ' + Lx(wk19(d) + '. hafta', 'week ' + wk19(d)) + '</small></span>') : h; }; })();
function pr19(title, html) { // yazdır / PDF olarak kaydet: gizli çerçevede
  const f = document.createElement('iframe'); f.style.cssText = 'position:fixed;width:0;height:0;border:0;right:0;bottom:0'; document.body.appendChild(f);
  const doc = f.contentWindow.document; doc.open(); doc.write('<!doctype html><html lang="tr"><head><meta charset="utf-8"><title>' + esc(title) + '</title><style>body{font:14px/1.5 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;color:#111;margin:24px}h1{font-size:20px;margin:0 0 4px}h2{font-size:15px;margin:18px 0 6px;border-bottom:1px solid #ccc;padding-bottom:3px}.r{display:flex;gap:10px;padding:3px 0}.r b{min-width:86px;font-variant-numeric:tabular-nums}.m{color:#666;font-size:12px}ul{padding-left:20px;margin:4px 0}li.d{text-decoration:line-through;color:#888}pre{white-space:pre-wrap;font:inherit}</style></head><body>' + html + '</body></html>'); doc.close();
  setTimeout(() => { try { f.contentWindow.focus(); f.contentWindow.print(); } catch (e) { toast(Lx('Yazdırılamadı', 'Could not print')); } setTimeout(() => f.remove(), 60000); }, 300);
}
function wk19Print() {
  let h = '<h1>' + Lx('Haftalık plan', 'Weekly plan') + '</h1><div class="m">' + fmtLong(today()) + ' – ' + fmtLong(addDays(today(), 6)) + ' · PUSULA</div>';
  for (let i = 0; i < 7; i++) { const d = addDays(today(), i), its = agDay(d, agCfg()); h += '<h2>' + DAYS[dow(d)] + ' · ' + fmtShort(d) + '</h2>' + (its.length ? its.map(x => '<div class="r"><b>' + (x.time ? x.time + (x.end ? '–' + x.end : '') : '—') + '</b><span>' + (x.done ? '✓ ' : '☐ ') + esc(x.title) + '</span></div>').join('') : '<div class="m">' + Lx('Boş', 'Free') + '</div>'); }
  pr19(Lx('Haftalık plan', 'Weekly plan'), h);
}
function cp19Open() {
  const src = S.calSel || today(), its = agDay(src, agCfg()).filter(x => (x.t === 'task' || x.t === 'event') && x.id && !x.done);
  if (!its.length) return toast(Lx(fmtShort(src) + ' gününde kopyalanacak görev ya da etkinlik yok', 'Nothing to copy on ' + fmtShort(src)));
  const days = Array.from({ length: 7 }, (_, i) => addDays(src, i + 1));
  openSheet(sheetHead(Lx('Günü kopyala', 'Copy day')) + '<div class="sheet-body"><p class="muted sm" style="margin-top:0">' + Lx(relDay(src) + ' · ' + its.length + ' kayıt (görev ve etkinlik) seçtiğin güne kopyalanır.', its.length + ' items will be copied.') + '</p><div class="card sch19">' + its.map(x => '<div class="sch19-r"><b>' + (x.time || '—') + '</b><span class="u">' + esc(x.title) + '</span></div>').join('') + '</div><div class="chips">' + days.map(d => '<button class="chip" data-act="cp19-go" data-s="' + src + '" data-d="' + d + '">' + relDay(d) + '</button>').join('') + '</div></div>');
}
ACTIONS['cp19-go'] = async el => {
  const src = el.dataset.s, dst = el.dataset.d; let n = 0;
  for (const x of agDay(src, agCfg()).filter(y => (y.t === 'task' || y.t === 'event') && y.id && !y.done)) { const o = S.items.get(x.id); if (!o) continue; const c = clone(o); c.id = uid(); delete c.gev; delete c.created; delete c.updated; delete c._calPending; if (c.type === 'task') { c.due = dst; c.done = false; c.repeat = 'none'; c.rec = null; delete c.doneAt; } else { c.date = dst; delete c.rec; } await save(c, { silent: true }); n++; }
  closeSheet(); render(); toast(Lx(n + ' kayıt ' + relDay(dst).toLocaleLowerCase(TR) + ' gününe kopyalandı', n + ' copied'));
};
function cl19() {
  const lim = Date.now() - 30 * 86400000, L = list('task').filter(t => t.done && (!t.repeat || t.repeat === 'none') && !t.rec && (t.doneAt || t.updated || 0) < lim);
  if (!L.length) return toast(Lx('30 günden eski biten görev yok', 'No finished tasks older than 30 days'));
  if (!ask(Lx(L.length + ' görev 30 günden önce bitmiş. Listeden kaldırılsın mı? (Tekrarlı işler kalır.)', 'Remove ' + L.length + ' tasks finished over 30 days ago?'))) return;
  L.forEach(t => remove(t, { silent: true })); render(); toast(Lx(L.length + ' eski görev kaldırıldı', L.length + ' removed'));
}
Object.assign(ACTIONS, { 'wk19-print': () => wk19Print(), 'cp19': () => cp19Open(), 'cl19': () => cl19() });
QA16.agenda.push(['print', '🖨', 'Haftayı yazdır', () => wk19Print()], ['copy', '📑', 'Günü kopyala', () => cp19Open()], ['clean', '🧹', 'Eski bitenleri temizle', () => cl19()]);

/* ===================== Ufuk: ruh hâli takvimi, yılın ısı haritası, Günlük'te ara, dışa aktar, yazma serisi ===================== */
PEN_SEC.mood19 = ['Ruh hâli takvimi', 'Mood calendar']; PEN_SEC.heat19 = ['Yılın ısı haritası', 'Year heatmap'];
PEN_DEF.splice(Math.max(0, PEN_DEF.indexOf('line') + 1), 0, 'mood19'); PEN_DEF.splice(Math.max(0, PEN_DEF.indexOf('year') + 1), 0, 'heat19');
(function () { const po = penOrder; window.penOrder = function () { let o = po.apply(this, arguments); const saved = penCfg().order || []; [['mood19', 'line'], ['heat19', 'year']].forEach(([k, after]) => { if (saved.includes(k) || !o.includes(after)) return; o = o.filter(x => x !== k); o.splice(o.indexOf(after) + 1, 0, k); }); return o; }; })();
function done19(d) { const a = parseYmd(d).getTime(), b = a + 86400000; let n = 0; list('task').forEach(t => { const x = t.doneAt || 0; if (t.done && x >= a && x < b) n++; }); list('habit').forEach(x => { if ((x.log || {})[d]) n++; }); return n; }
PEN_VIEW.mood19 = function () {
  const t0 = today(), days = Array.from({ length: 35 }, (_, i) => addDays(t0, i - 34)), M = days.map(d => { const x = dayGet(d); return x && x.mood != null ? +x.mood : null; });
  const by = {}; days.forEach((d, i) => { if (M[i] == null) return; const k = M[i] >= 3 ? 'g' : M[i] <= 1 ? 'b' : 'm'; (by[k] = by[k] || []).push(done19(d)); });
  const avg = k => by[k] && by[k].length ? Math.round(by[k].reduce((a, b) => a + b, 0) / by[k].length * 10) / 10 : null, g = avg('g'), b = avg('b'), n = M.filter(x => x != null).length;
  const ins = g != null && b != null ? Lx('İyi günlerinde ortalama ' + g.toLocaleString(TR) + ', zor günlerinde ' + b.toLocaleString(TR) + ' iş ve alışkanlık bitirmişsin.', 'Good days: ' + g + ' done on average; hard days: ' + b + '.') : n ? Lx(n + ' gün işaretli. Birkaç zor ve iyi gün olunca neyin iyi geldiğini gösterir.', n + ' days marked so far.') : Lx('Bugün’deki “Nasılsın?” ile işaretledikçe burası dolar.', 'Fills in as you mark “How are you?” on Today.');
  return '<section class="card pen-c mood19">' + penHead('mood19') + '<div class="md19">' + days.map((d, i) => '<i class="' + (M[i] == null ? 'e' : 'm' + M[i]) + (d === t0 ? ' t' : '') + '" title="' + esc(fmtShort(d)) + '">' + (M[i] == null ? '' : MOODS[M[i]]) + '</i>').join('') + '</div><p class="muted sm" style="margin:8px 0 0">' + ins + '</p></section>';
};
PEN_VIEW.heat19 = function () {
  const t0 = today(), start = addDays(t0, -(dow(t0) + 7 * 25)), cells = []; let tot = 0, act = 0;
  for (let d = start; d <= t0; d = addDays(d, 1)) { const n = done19(d) + (lineGet(d) ? 1 : 0); tot += n; if (n) act++; cells.push([d, n]); }
  const mx = Math.max(1, ...cells.map(c => c[1]));
  return '<section class="card pen-c heat19">' + penHead('heat19', '<span class="muted sm">' + Lx(act + ' aktif gün', act + ' active days') + '</span>') + '<div class="ht19">' + cells.map(([d, n]) => '<i class="l' + (n ? Math.min(4, Math.ceil(n / mx * 4)) : 0) + (d === t0 ? ' t' : '') + '" data-act="ht19" data-d="' + d + '" data-n="' + n + '"></i>').join('') + '</div><p class="muted sm" style="margin:8px 0 0">' + Lx('Son 26 hafta: biten işler, alışkanlıklar ve yazdığın satırlar. Bir kareye dokun.', 'Last 26 weeks of done tasks, habits and lines. Tap a square.') + '</p></section>';
};
ACTIONS['ht19'] = el => { const d = el.dataset.d; toast(fmtLong(d) + ' · ' + Lx(el.dataset.n + ' kayıt', el.dataset.n + ' items') + (lineGet(d) ? ' · “' + lineGet(d).slice(0, 60) + '”' : '')); };
function ln19Streak() { let n = 0, d = today(); if (!lineGet(d)) d = addDays(d, -1); while (lineGet(d)) { n++; d = addDays(d, -1); } return n; }
(function () {
  const lv = PEN_VIEW.line; PEN_VIEW.line = function () { const h = lv.apply(this, arguments), s = ln19Streak(); return s >= 2 ? h.replace('</b>', '</b><span class="ln19">🔥 ' + Lx(s + ' gün', s + ' days') + '</span>') : h; };
  const la = ACTIONS['line-all'];
  ACTIONS['line-all'] = el => { la(el); const b = $('#sheetRoot .sheet-body'); if (!b) return; b.insertAdjacentHTML('afterbegin', '<div class="ln19-b"><div class="search">' + icon('search') + '<input id="ln19Q" placeholder="' + esc(Lx('Günlükte ara', 'Search the journal')) + '" autocomplete="off"></div><button class="btn sm-btn" data-act="ln19-exp">' + icon('download', 'sm') + ' <span>' + Lx('Dışa aktar', 'Export') + '</span></button></div>'); };
})();
document.addEventListener('input', e => { if (e.target.id !== 'ln19Q') return; const q = lower(e.target.value.trim()); $$('#sheetRoot .otd-row').forEach(r => { r.hidden = q.length > 1 && !lower(r.textContent).includes(q); }); });
ACTIONS['ln19-exp'] = () => {
  const keys = new Set(); S.items.forEach(it => { if (it.type === 'tooldata' && !it.deleted && /^pen\.(line|q|good)\./.test(String(it.key))) keys.add(String(it.key).replace(/^pen\.(line|q|good)\./, '')); });
  const days = [...keys].filter(d => /^\d{4}-\d\d-\d\d$/.test(d)).sort(); if (!days.length) return toast(Lx('Günlükte henüz bir şey yok', 'Nothing in the journal yet'));
  const txt = (v) => typeof v === 'string' ? v : v && typeof v === 'object' ? (v.t || v.a || (Array.isArray(v.items) ? v.items.join(' · ') : Array.isArray(v) ? v.join(' · ') : '')) : '';
  const out = days.map(d => { const L = [fmtLong(d) + ' ' + d.slice(0, 4)], a = txt(tdGet('pen.line.' + d, '')), q = txt(tdGet('pen.q.' + d, null)), g = txt(tdGet('pen.good.' + d, null)); if (a) L.push(a); if (q) L.push(Lx('Soru: ', 'Question: ') + q); if (g) L.push(Lx('Güzel şeyler: ', 'Good things: ') + g); return L.join('\n'); }).join('\n\n');
  const f = new File([out], 'pusula-gunluk-' + today() + '.txt', { type: 'text/plain' }), a = document.createElement('a'); a.href = URL.createObjectURL(f); a.download = f.name; document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1000); toast(Lx(days.length + ' gün dışa aktarıldı', days.length + ' days exported'));
};

/* ===================== Bilgi: sürüm geçmişi, silinenler, liste ilerlemesi, yazdır, zaman damgası ===================== */
let NV19 = null;
const nv19Txt = n => JSON.stringify([n.title || '', n.body || '', (n.items || []).map(i => (i.d ? '1' : '0') + i.t)]);
(function () {
  const on = openNote;
  window.openNote = function (n) {
    const r = on.apply(this, arguments), E = S.noteEd, d = E && E.d;
    if (d && d.kind !== 'ink') NV19 = { id: d.id, base: { title: d.title || '', body: d.body || '', items: clone(d.items || []) }, key: nv19Txt(d), pushed: false };
    const m = $('#noteMore'); if (m && d && !m.querySelector('[data-act="nv19"]')) m.insertAdjacentHTML('beforeend', (d.kind !== 'ink' ? '<button class="btn sm-btn" data-act="nv19">🕘 <span>' + Lx('Önceki sürümler', 'Versions') + ((d.hist || []).length ? ' · ' + d.hist.length : '') + '</span></button><button class="btn sm-btn" data-act="pr19-note">🖨 <span>' + Lx('Yazdır / PDF', 'Print / PDF') + '</span></button>' : '') + (d.kind !== 'list' && d.kind !== 'ink' ? '<button class="btn sm-btn" data-act="ts19">🕒 <span>' + Lx('Tarih-saat ekle', 'Insert time') + '</span></button>' : ''));
    return r;
  };
  const sv = save;
  window.save = function (item) {
    try { if (item && item.type === 'note' && !item.deleted && NV19 && item.id === NV19.id && !NV19.pushed && nv19Txt(item) !== NV19.key && (NV19.base.title || NV19.base.body || NV19.base.items.length)) { item.hist = [Object.assign({ at: Date.now() }, NV19.base)].concat(item.hist || []).slice(0, 5).filter(x => JSON.stringify(x).length < 40000); NV19.pushed = true; } } catch (e) { /* geçmiş tutulamadı */ }
    return sv.apply(this, arguments);
  };
})();
function nv19Open() {
  const E = S.noteEd, it = E && S.items.get(E.d.id), H = (it && it.hist) || [];
  openSheet(sheetHead(Lx('Önceki sürümler', 'Previous versions')) + '<div class="sheet-body"><p class="muted sm" style="margin-top:0">' + Lx('Her düzenlemeden önceki hâl saklanır (son 5). Geri dönersen şu anki hâli de geçmişe eklenir.', 'The last 5 versions are kept.') + '</p>' +
    (H.length ? H.map((x, i) => '<div class="card nv19"><div class="nv19-h"><b>' + new Date(x.at).toLocaleString(TR, { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }) + '</b><button class="btn sm-btn" data-act="nv19-go" data-i="' + i + '">' + Lx('Bu sürüme dön', 'Restore') + '</button></div>' + (x.title ? '<div class="u"><b>' + esc(x.title) + '</b></div>' : '') + '<div class="nv19-b u">' + esc((x.body || (x.items || []).map(y => (y.d ? '☑ ' : '☐ ') + y.t).join('\n')).slice(0, 600)).replace(/\n/g, '<br>') + '</div></div>').join('') : '<div class="empty">' + Lx('Bu notun henüz önceki sürümü yok. Notu değiştirdikçe burada birikir.', 'No versions yet.') + '</div>') + '</div>');
}
ACTIONS['nv19-go'] = async el => {
  const E = S.noteEd, id = E ? E.d.id : null, it = id && S.items.get(id); if (!it) return closeSheet(); const x = (it.hist || [])[+el.dataset.i]; if (!x) return;
  const cur = { at: Date.now(), title: it.title || '', body: it.body || '', items: clone(it.items || []) };
  it.title = x.title; it.body = x.body; it.items = clone(x.items || []); it.hist = [cur].concat(it.hist.filter((_, j) => j !== +el.dataset.i)).slice(0, 5);
  NV19 = null; await save(it, { silent: true }); closeSheet(); setTimeout(() => openNote(S.items.get(id)), 80); toast(Lx('Sürüme dönüldü', 'Version restored'));
};
ACTIONS['nv19'] = () => { if (typeof noteSave === 'function' && S.noteEd) { try { noteSave(); } catch (e) { /* yok */ } } setTimeout(nv19Open, 60); };
ACTIONS['pr19-note'] = () => { const E = S.noteEd; if (!E) return; const d = E.d; pr19(d.title || Lx('Not', 'Note'), '<h1>' + esc(d.title || '') + '</h1>' + (d.kind === 'list' ? '<ul>' + (d.items || []).map(i => '<li class="' + (i.d ? 'd' : '') + '">' + esc(i.t) + '</li>').join('') + '</ul>' : '<pre>' + esc(d.body || '') + '</pre>') + '<p class="m">PUSULA · ' + new Date().toLocaleDateString(TR) + '</p>'); };
ACTIONS['ts19'] = () => { const b = $('#noteBody'); if (!b) return; const s = new Date().toLocaleString(TR, { day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit' }), p = b.selectionStart != null ? b.selectionStart : b.value.length, pre = b.value.slice(0, p), ins = (pre && !pre.endsWith('\n') ? '\n' : '') + '— ' + s + '\n'; b.value = pre + ins + b.value.slice(p); b.selectionStart = b.selectionEnd = p + ins.length; b.dispatchEvent(new Event('input', { bubbles: true })); b.focus(); };
const tr19 = () => [...S.items.values()].filter(i => i.type === 'note' && i.deleted && (i.title || i.body || (i.items || []).length || i.kind === 'ink') && (i.updated || 0) > Date.now() - 30 * 86400000).sort((a, b) => (b.updated || 0) - (a.updated || 0));
function tr19Open() {
  const L = tr19();
  openSheet(sheetHead(Lx('Silinen notlar', 'Deleted notes')) + '<div class="sheet-body"><p class="muted sm" style="margin-top:0">' + Lx('Son 30 günde sildiğin notlar. Geri getirebilir ya da kalıcı silebilirsin.', 'Notes deleted in the last 30 days.') + '</p>' +
    (L.length ? '<div class="card">' + L.map(n => '<div class="tr19"><div class="grow"><b class="u">' + esc(n.title || (n.body || '').split('\n')[0].slice(0, 40) || (n.kind === 'ink' ? Lx('Kalem notu', 'Ink note') : Lx('Başlıksız', 'Untitled'))) + '</b><small>' + relDay(ymd(new Date(n.updated))) + '</small></div><button class="btn sm-btn" data-act="tr19-back" data-id="' + n.id + '">' + Lx('Geri getir', 'Restore') + '</button><button class="icon-btn" data-act="tr19-x" data-id="' + n.id + '" aria-label="' + esc(Lx('Kalıcı sil', 'Delete forever')) + '">' + icon('trash', 'sm') + '</button></div>').join('') + '</div>' : '<div class="empty">' + Lx('Silinen not yok', 'No deleted notes') + '</div>') + '</div>');
}
Object.assign(ACTIONS, {
  'tr19': () => tr19Open(),
  'tr19-back': async el => { const n = S.items.get(el.dataset.id); if (!n) return; n.deleted = false; await save(n, { silent: true }); tr19Open(); render(); toast(Lx('Not geri geldi', 'Note restored')); },
  'tr19-x': async el => { const n = S.items.get(el.dataset.id); if (!n || !ask(Lx('Bu not kalıcı olarak silinsin mi? Geri alınamaz.', 'Delete forever? This cannot be undone.'))) return; const o = { id: n.id, type: 'note', deleted: true, created: n.created || Date.now() }; S.items.set(o.id, o); await save(o, { silent: true }); tr19Open(); }
});
(function () {
  const vn = viewNotes;
  window.viewNotes = function () {
    let h = vn.apply(this, arguments);
    list('note').forEach(n => { if (n.kind !== 'list' || !(n.items || []).length) return; const d = n.items.filter(i => i.d).length, t = n.items.length; const re = new RegExp('(<[^>]+data-id="' + n.id + '"[^>]*>)'); if (re.test(h)) h = h.replace(re, '$1<span class="lp19" style="--p:' + Math.round(d / t * 100) + '%" title="' + d + '/' + t + '"><i></i><b>' + d + '/' + t + '</b></span>'); });
    const n = tr19().length; if (n) h += '<div class="ed18-h c"><button class="link sm" data-act="tr19">🗑 ' + Lx('Silinen notlar · ' + n, 'Deleted notes · ' + n) + '</button></div>';
    return h;
  };
})();
QA16.info.push(['trash', '🗑', 'Silinen notlar', () => tr19Open()]);

/* ===================== Posta: ertele, hazır yanıtlar, rozet, en çok yazanlar, ekli mailler ===================== */
const sn19 = () => (tdGet('mailSnooze', []) || []).filter(x => x && x.id);
const SN19 = [['ev', 'Bu akşam', 'This evening'], ['tm', 'Yarın sabah', 'Tomorrow morning'], ['we', 'Hafta sonu', 'Weekend'], ['nw', 'Haftaya', 'Next week']];
function sn19At(k) { const d = new Date(), at = (dd, h) => { const x = new Date(dd); x.setHours(h, 0, 0, 0); return x.getTime(); };
  if (k === 'ev') return d.getHours() < 18 ? at(d, 19) : at(new Date(d.getTime() + 86400000), 19);
  if (k === 'tm') return at(new Date(d.getTime() + 86400000), 9);
  if (k === 'we') { const x = new Date(d); x.setDate(x.getDate() + ((6 - x.getDay() + 7) % 7 || 7)); return at(x, 10); }
  const x = new Date(d); let s = (8 - x.getDay()) % 7 || 7; if (s < 2) s += 7; x.setDate(x.getDate() + s); return at(x, 9); }
ACTIONS['sn19'] = el => { const id = el.dataset.id; openSheet(sheetHead(Lx('Maili ertele', 'Snooze email')) + '<div class="sheet-body"><p class="muted sm" style="margin-top:0">' + Lx('Mail gelen kutusundan çekilir, seçtiğin zaman okunmamış olarak geri gelir.', 'It leaves the inbox and comes back unread.') + '</p>' + SN19.map(x => '<button class="set-row click" data-act="sn19-go" data-id="' + esc(id) + '" data-k="' + x[0] + '"><div class="grow"><div>' + Lx(x[1], x[2]) + '</div><div class="sub">' + new Date(sn19At(x[0])).toLocaleString(TR, { weekday: 'long', hour: '2-digit', minute: '2-digit' }) + '</div></div></button>').join('') + '</div>'); };
ACTIONS['sn19-go'] = el => { const m = gmFind(el.dataset.id), at = sn19At(el.dataset.k); if (!m) return;
  gmNeedTok([GM_MODIFY], async () => { try { await Mail.modify(m.id, [], ['INBOX']); gmDropLocal(m.id); tdSet('mailSnooze', sn19().filter(x => x.id !== m.id).concat({ id: m.id, at, s: (m.subject || '').slice(0, 80), f: m.from.name || m.from.email })); closeSheet(); setTimeout(closeSheet, 50); render(); toast('⏰ ' + Lx('Ertelendi · ' + new Date(at).toLocaleString(TR, { weekday: 'short', hour: '2-digit', minute: '2-digit' }), 'Snoozed')); } catch (e) { toast(e.message); } }); };
async function sn19Wake() {
  if (typeof Mail === 'undefined' || !Mail.ready()) return; const L = sn19(), due = L.filter(x => x.at <= Date.now()); if (!due.length) return;
  let back = 0; for (const x of due) { try { await Mail.modify(x.id, ['INBOX', 'UNREAD'], []); back++; } catch (e) { if (e.status !== 404) continue; } }
  tdSet('mailSnooze', sn19().filter(x => !due.some(y => y.id === x.id))); Mail.fetchedAt = 0; if (back) { toast('⏰ ' + Lx(back + ' ertelenen mail geri geldi', back + ' snoozed emails are back') + (due[0].s ? ': ' + due[0].s : '')); if (S.tab === 'mail') { Mail.msgs = []; render(); } }
}
setInterval(sn19Wake, 60000); document.addEventListener('DOMContentLoaded', () => setTimeout(sn19Wake, 12000));
const cr19Html = () => '<div class="chips cr19" id="cr19">' + CR19().map((s, i) => '<button type="button" class="chip sm" data-act="cr19" data-i="' + i + '">' + esc(s.length > 28 ? s.slice(0, 27) + '…' : s) + '</button>').join('') + '<button type="button" class="chip sm" data-act="cr19-save">＋ ' + Lx('Bunu kaydet', 'Save this') + '</button>' + (CR19().length ? '<button type="button" class="chip sm" data-act="cr19-ed" aria-label="' + esc(Lx('Düzenle', 'Edit')) + '">✎</button>' : '') + '</div>';
const CR19 = () => { const x = tdGet('mailTpl', null); return Array.isArray(x) ? x : [Lx('Teşekkürler, aldım.', 'Thanks, got it.'), Lx('Bakıp size döneceğim.', 'I’ll look and get back to you.'), Lx('Uygun, görüşmek üzere.', 'Works for me, see you then.'), Lx('Şu an müsait değilim, en kısa sürede döneceğim.', 'I’m busy right now, will reply soon.')]; };
(function () {
  if (typeof replyBox !== 'function') return;
  const rb = replyBox;
  window.replyBox = function () { const r = rb.apply(this, arguments), t = $('#gmText'); if (t && !$('#cr19')) t.insertAdjacentHTML('beforebegin', cr19Html()); return r; };
  const om = openMail;
  window.openMail = async function (id) { const r = await om.apply(this, arguments), box = $('#sheetRoot .mail-acts'); if (box && !box.querySelector('[data-act="sn19"]')) box.insertAdjacentHTML('beforeend', '<button class="mact" data-act="sn19" data-id="' + esc(id) + '">⏰<span>' + Lx('Ertele', 'Snooze') + '</span></button>'); return r; };
})();
Object.assign(ACTIONS, {
  'cr19': el => { const t = $('#gmText'), s = CR19()[+el.dataset.i]; if (!t || !s) return; const p = t.selectionStart != null ? t.selectionStart : t.value.length; t.value = t.value.slice(0, p) + s + t.value.slice(p); t.focus(); t.selectionStart = t.selectionEnd = p + s.length; },
  'cr19-save': () => { const t = $('#gmText'), v = (t && t.value || '').trim(); if (!v) return toast(Lx('Önce kutuya kaydetmek istediğin metni yaz', 'Type the text first')); if (CR19().includes(v)) return; tdSet('mailTpl', CR19().concat(v.slice(0, 500)).slice(-12)); toast(Lx('Hazır yanıt kaydedildi', 'Saved')); const c = $('#cr19'); if (c) c.outerHTML = cr19Html(); },
  'cr19-ed': () => openSheet(sheetHead(Lx('Hazır yanıtlar', 'Canned replies')) + '<div class="sheet-body">' + CR19().map((s, i) => '<div class="tr19"><div class="grow u">' + esc(s) + '</div><button class="icon-btn" data-act="cr19-x" data-i="' + i + '" aria-label="Sil">' + icon('trash', 'sm') + '</button></div>').join('') + '<p class="muted sm">' + Lx('Yenisini eklemek için cevap kutusuna yaz ve “＋ Bunu kaydet”e dokun.', 'Type in the reply box and tap “＋ Save this”.') + '</p></div>'),
  'cr19-x': el => { const L = CR19().slice(); L.splice(+el.dataset.i, 1); tdSet('mailTpl', L); const c = $('#cr19'); if (c) c.outerHTML = cr19Html(); ACTIONS['cr19-ed'](); }
});
function ts19Open() {
  const C = {}; (Mail.msgs || []).forEach(m => { const a = gm17Addr(m); if (!a) return; const c = C[a] = C[a] || { a, name: m.from.name || a, n: 0, un: 0 }; c.n++; if ((m.labels || []).includes('UNREAD')) c.un++; });
  const L = Object.values(C).sort((a, b) => b.n - a.n).slice(0, 10);
  openSheet(sheetHead(Lx('En çok yazanlar', 'Top senders')) + '<div class="sheet-body"><p class="muted sm" style="margin-top:0">' + Lx('Yüklenen ' + (Mail.msgs || []).length + ' mail içinden. Birine dokun: yalnız onun mailleri.', 'From the loaded emails. Tap to filter.') + '</p>' + (L.length ? '<div class="card">' + L.map(c => '<button class="tr19 ts19" data-act="ts19-go" data-a="' + esc(c.a) + '"><div class="grow"><b class="u">' + esc(c.name) + '</b><small>' + esc(c.a) + '</small></div><span class="badge soft">' + c.n + (c.un ? ' · ' + c.un + Lx(' yeni', ' new') : '') + '</span></button>').join('') + '</div>' : '<div class="empty">' + Lx('Önce Posta’yı aç, mailler yüklensin', 'Open Mail first') + '</div>') + '</div>');
}
const gq19 = q => { Mail.q = q; Mail.msgs = []; Mail.next = null; Mail.err = ''; S.mailSub = 'inbox'; render(); };
Object.assign(ACTIONS, { 'ts19-go': el => { closeSheet(); gq19('from:' + el.dataset.a); }, 'at19': () => gq19(Mail.q === 'has:attachment' ? '' : 'has:attachment') });
(function () {
  if (typeof viewInbox !== 'function') return;
  const vi = viewInbox;
  window.viewInbox = function () { const h = vi.apply(this, arguments); return h.replace(/(<div class="chips gm16f">)/, '$1<button class="chip sm ' + (Mail.q === 'has:attachment' ? 'on' : '') + '" data-act="at19">📎 ' + Lx('Ekli', 'Attachments') + '</button>'); };
})();
QA16.mail.push(['top', '👥', 'En çok yazanlar', () => ts19Open()], ['snz', '⏰', 'Ertelenenler', () => { const L = sn19(); if (!L.length) return toast(Lx('Ertelenen mail yok', 'No snoozed emails')); openSheet(sheetHead(Lx('Ertelenenler', 'Snoozed')) + '<div class="sheet-body"><div class="card">' + L.sort((a, b) => a.at - b.at).map(x => '<div class="tr19"><div class="grow"><b class="u">' + esc(x.s || tr('(konusuz)')) + '</b><small>' + esc(x.f || '') + ' · ' + new Date(x.at).toLocaleString(TR, { weekday: 'short', day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }) + '</small></div></div>').join('') + '</div></div>'); }]);
setInterval(() => { try { if (!('setAppBadge' in navigator) || typeof Mail === 'undefined' || !Mail.on()) return; const n = +Mail.unread || 0; if (n) navigator.setAppBadge(n).catch(() => {}); else navigator.clearAppBadge().catch(() => {}); } catch (e) { /* desteklenmiyor */ } }, 30000);

/* ===================== Araçlar (hızlı hesap): döviz ve altın, iş günü, süre, yazıyla; adlı zamanlayıcılar ===================== */
const FX19 = { tl: 'TRY', try: 'TRY', lira: 'TRY', usd: 'USD', dolar: 'USD', '$': 'USD', eur: 'EUR', euro: 'EUR', avro: 'EUR', '€': 'EUR', gbp: 'GBP', sterlin: 'GBP', '£': 'GBP', chf: 'CHF', frank: 'CHF', jpy: 'JPY', yen: 'JPY', rub: 'RUB', ruble: 'RUB', cny: 'CNY', yuan: 'CNY', aed: 'AED', sar: 'SAR', riyal: 'SAR', 'gram altın': 'GA', 'gr altın': 'GA', altın: 'GA', 'çeyrek': 'CEYREK', 'çeyrek altın': 'CEYREK', 'yarım altın': 'YARIM', 'tam altın': 'TAM', 'ata': 'ATA', 'cumhuriyet': 'ATA', 'ons': 'XAU', 'gümüş': 'GG', 'gram gümüş': 'GG', btc: 'BTC', bitcoin: 'BTC', eth: 'ETH' };
function fx19(q) {
  const m = /^([\d.,]+)\s*([a-zçğıöşü$€£ ]+?)(?:\s*(?:to|->|→|=|kaç|ise)?\s+(tl|try|lira|usd|dolar|eur|euro|avro|gbp|sterlin|chf|jpy|rub|cny|aed|sar))?\s*(?:eder|yapar|ediyor)?\??$/i.exec(lower(String(q).trim())); if (!m) return null;
  const a = FX19[m[2].trim()]; if (!a) return null; let b = m[3] ? FX19[m[3]] : (a === 'TRY' ? 'USD' : 'TRY'); if (a === b) b = a === 'TRY' ? 'USD' : 'TRY';
  const v = parseFloat(m[1].replace(/\.(?=\d{3}(\D|$))/g, '').replace(',', '.')); if (isNaN(v)) return null;
  const fx = lsj('pusula.fx', null); if (!fx) { if (typeof fxLoad === 'function' && navigator.onLine) fxLoad().catch(() => {}); return Lx('Kurlar yükleniyor… bir saniye sonra tekrar dene', 'Loading rates…'); }
  const ra = fxRate(a), rb = fxRate(b); if (!ra || !rb) { if (typeof fxLoad === 'function') fxLoad(true).catch(() => {}); return Lx('Bu kur henüz yok, yükleniyor', 'Rate not loaded yet'); }
  const r = v / ra * rb, sym = { TRY: '₺', USD: '$', EUR: '€', GBP: '£' }[b] || ' ' + b;
  return (b === 'TRY' ? r.toLocaleString(TR, { maximumFractionDigits: 2 }) + ' ₺' : sym.trim().length === 1 ? sym + r.toLocaleString(TR, { maximumFractionDigits: r < 1 ? 6 : 2 }) : r.toLocaleString(TR, { maximumFractionDigits: 4 }) + sym) + Lx(' · kur ' + (fx.date || ''), ' · rate ' + (fx.date || ''));
}
const HOL19 = ['01-01', '04-23', '05-01', '05-19', '07-15', '08-30', '10-29'];
const work19 = d => dow(d) < 5 && !HOL19.includes(d.slice(5));
function wd19(q) {
  q = lower(String(q).trim());
  let m = /^(\d{1,3})\s*iş\s*günü\s*(sonra|önce)$/.exec(q);
  if (m) { let n = +m[1], d = today(); const s = m[2] === 'önce' ? -1 : 1; while (n > 0) { d = addDays(d, s); if (work19(d)) n--; } return fmtLong(d) + ' ' + d.slice(0, 4); }
  m = /^(.+?)['’]?(?:[ae]|y[ae])?\s*(?:kaç)\s*iş\s*günü(?:\s*(?:var|kaldı))?\??$/.exec(q); if (!m) return null;
  const s = m[1].trim(); let t = null, x;
  if ((x = /^(\d{1,2})\s+([a-zçğıöşü]+)(?:\s+(\d{4}))?$/.exec(s))) { const mo = AY18.findIndex(a => x[2].startsWith(a.slice(0, 3))); if (mo >= 0) t = new Date(x[3] ? +x[3] : new Date().getFullYear(), mo, +x[1]); }
  else if ((x = /^(\d{1,2})[./](\d{1,2})(?:[./](\d{2,4}))?$/.exec(s))) t = new Date(x[3] ? (+x[3] < 100 ? 2000 + +x[3] : +x[3]) : new Date().getFullYear(), +x[2] - 1, +x[1]);
  else if (/^yılbaşı/.test(s)) t = new Date(new Date().getFullYear() + 1, 0, 1);
  if (!t || isNaN(t)) return null; let e = ymd(t); if (e < today() && !/\d{4}/.test(s)) e = ymd(new Date(t.getFullYear() + 1, t.getMonth(), t.getDate()));
  let n = 0; for (let d = addDays(today(), 1); d <= e; d = addDays(d, 1)) if (work19(d)) n++;
  return Lx(n + ' iş günü (hafta sonu ve sabit resmî tatiller hariç)', n + ' working days');
}
function dur19(q) {
  q = String(q).trim(); let m = /^(\d{1,2})[:.](\d{2})\s*[-–]\s*(\d{1,2})[:.](\d{2})$/.exec(q);
  if (m) { let a = +m[1] * 60 + +m[2], b = +m[3] * 60 + +m[4]; if (b < a) b += 1440; return fmtM(b - a) + (b >= 1440 ? Lx(' (gece yarısını geçiyor)', ' (past midnight)') : ''); }
  if (!/^\d{1,3}[:.]\d{2}(\s*[+-]\s*\d{1,3}[:.]\d{2})+$/.test(q)) return null;
  let tot = 0; q.replace(/([+-]?)\s*(\d{1,3})[:.](\d{2})/g, (_, s, h, mm) => { tot += (s === '-' ? -1 : 1) * (+h * 60 + +mm); }); return (tot < 0 ? '−' : '') + fmtM(Math.abs(tot)) + ' · ' + (tot < 0 ? '-' : '') + Math.floor(Math.abs(tot) / 60) + ':' + pad(Math.abs(tot) % 60);
}
function num19(n) { // Türkçe yazıyla (0 – 999 milyar)
  const B = ['', 'bir', 'iki', 'üç', 'dört', 'beş', 'altı', 'yedi', 'sekiz', 'dokuz'], O = ['', 'on', 'yirmi', 'otuz', 'kırk', 'elli', 'altmış', 'yetmiş', 'seksen', 'doksan'], G = ['', 'bin', 'milyon', 'milyar'];
  if (n === 0) return 'sıfır'; const three = x => { const y = Math.floor(x / 100), o = Math.floor(x % 100 / 10), b = x % 10; return (y ? (y > 1 ? B[y] + ' ' : '') + 'yüz ' : '') + (o ? O[o] + ' ' : '') + (b ? B[b] + ' ' : ''); };
  let out = '', g = 0; while (n > 0 && g < 4) { const p = n % 1000; if (p) out = (g === 1 && p === 1 ? '' : three(p)) + (G[g] ? G[g] + ' ' : '') + out; n = Math.floor(n / 1000); g++; } return out.trim().replace(/\s+/g, ' ');
}
function word19(q) {
  const m = /^([\d.,]+)\s*(tl|lira|₺)?\s*(yazıyla|yazı ile|okunuşu)$/i.exec(lower(String(q).trim())); if (!m) return null;
  const raw = m[1].replace(/\.(?=\d{3}(\D|$))/g, '').replace(',', '.'), v = parseFloat(raw); if (isNaN(v) || v >= 1e12) return null;
  const i = Math.floor(v), f = Math.round((v - i) * 100), cur = !!m[2];
  return cur ? num19(i) + ' lira' + (f ? ' ' + num19(f) + ' kuruş' : '') : num19(i) + (raw.includes('.') && f ? ' virgül ' + num19(+raw.split('.')[1]) : '');
}
const qc19 = q => fx19(q) || wd19(q) || dur19(q) || word19(q);
(function () {
  const qc = qc16Calc; window.qc16Calc = function (q) { const r = qc19(q); return r ? r : qc.apply(this, arguments); };
  const gs = gsearchResults; window.gsearchResults = function (q) { const r = qc19(q); if (!r) return gs.apply(this, arguments); return '<div class="card g13-calc"><span class="muted sm">' + esc(q) + ' =</span><b>' + esc(r) + '</b><button class="btn" data-act="g13-copy" data-v="' + esc(r) + '">' + Lx('Kopyala', 'Copy') + '</button></div>'; };
  const vt = viewTools;
  window.viewTools = function () { const h = vt.apply(this, arguments); return S.toolsSub === 'games' ? h : h.replace(/placeholder="Hızlı hesap: [^"]*"/, 'placeholder="' + esc(Lx('Hızlı hesap: 100 usd · 10 iş günü sonra · 09:30-17:45', 'Quick: 100 usd · 09:30-17:45')) + '"'); };
})();
const tn19 = () => (tdGet('tmNamed', []) || []).filter(x => x && x.m);
(function () {
  const tr0 = timerRender;
  window.timerRender = function () {
    const r = tr0.apply(this, arguments), p = $('#tmWrap .tm-presets'); if (!p || $('#tn19')) return r;
    const L = tn19();
    p.insertAdjacentHTML('beforebegin', '<div class="chips tn19" id="tn19">' + L.map((x, i) => '<button class="chip' + (TM.t.dur === x.m * 60000 && TM.t.name === x.n ? ' on' : '') + '" data-act="tn19" data-i="' + i + '">' + esc(x.n) + ' · ' + x.m + Lx(' dk', 'm') + '</button>').join('') + '<button class="chip" data-act="tn19-add">＋ ' + Lx('Adlı ekle', 'Named') + '</button>' + (L.length ? '<button class="chip" data-act="tn19-ed" aria-label="' + esc(Lx('Düzenle', 'Edit')) + '">✎</button>' : '') + '</div>');
    return r;
  };
})();
Object.assign(ACTIONS, {
  'tn19': el => { const x = tn19()[+el.dataset.i]; if (!x || TM.t.run) return; TM.t.dur = TM.t.left = x.m * 60000; TM.t.name = x.n; timerRender(); },
  'tn19-add': () => openSheet(sheetHead(Lx('Adlı zamanlayıcı', 'Named timer')) + '<div class="sheet-body"><input class="input" id="tn19N" maxlength="24" placeholder="' + esc(Lx('Ad: çay, yumurta, maske…', 'Name: tea, eggs…')) + '"><div class="field-row"><label class="field"><span>' + Lx('Dakika', 'Minutes') + '</span><input class="input" type="number" min="1" max="600" inputmode="numeric" id="tn19M" value="' + Math.max(1, Math.round((TM.t.dur || 300000) / 60000)) + '"></label></div><div class="tool-actions"><button class="btn primary" data-act="tn19-ok">' + Lx('Kaydet', 'Save') + '</button></div></div>'),
  'tn19-ok': () => { const n = (($('#tn19N') || {}).value || '').trim(), m = Math.round(+(($('#tn19M') || {}).value || 0)); if (!n || !m) return toast(Lx('Ad ve dakika gerekli', 'Name and minutes needed')); tdSet('tmNamed', tn19().filter(x => x.n !== n).concat({ n, m }).slice(-10)); closeSheet(); setTimeout(() => ACTIONS['tool-open']({ dataset: { k: 'timer' } }), 80); },
  'tn19-ed': () => openSheet(sheetHead(Lx('Adlı zamanlayıcılar', 'Named timers')) + '<div class="sheet-body">' + tn19().map((x, i) => '<div class="tr19"><div class="grow"><b class="u">' + esc(x.n) + '</b><small>' + x.m + Lx(' dk', ' min') + '</small></div><button class="icon-btn" data-act="tn19-x" data-i="' + i + '" aria-label="Sil">' + icon('trash', 'sm') + '</button></div>').join('') + '</div>'),
  'tn19-x': el => { const L = tn19().slice(); L.splice(+el.dataset.i, 1); tdSet('tmNamed', L); ACTIONS['tn19-ed'](); }
});
(function () { const p = ACTIONS['tm-preset']; ACTIONS['tm-preset'] = el => { if (TM.t && !TM.t.run) TM.t.name = ''; return p(el); }; const s = ACTIONS['tm-set']; ACTIONS['tm-set'] = el => { if (TM.t && !TM.t.run) TM.t.name = ''; return s(el); }; })();

/* ===================== Oyunlar: rekorlar, haftalık hedef, bunu dene, sonuçları paylaş, bu hafta/geçen hafta ===================== */
function gw19Stats() {
  const t0 = today(), ws = addDays(t0, -dow(t0)), a = parseYmd(ws).getTime(), b = parseYmd(addDays(ws, -7)).getTime(); let won = 0, pl = 0, plPrev = 0; const last = {};
  g8AllStats().forEach(x => x.s.hist.forEach(h => { if (h.t >= a) { pl++; if (h.won) won++; } else if (h.t >= b) plPrev++; last[x.g] = Math.max(last[x.g] || 0, h.t); }));
  return { won, pl, plPrev, last };
}
(function () {
  const vt = viewTools;
  window.viewTools = function () {
    const h = vt.apply(this, arguments); if (S.toolsSub !== 'games' || h.indexOf('<div class="gh14-h">') < 0) return h;
    const st = settings(), goal = +st.gw19 || 5, G = gw19Stats(), hide = st.gameHide || [], pool = GAMES.filter(g => !hide.includes(g[0]) && GDEF[g[0]]), sug = pool.slice().sort((x, y) => (G.last[x[0]] || 0) - (G.last[y[0]] || 0))[0];
    const diff = G.pl - G.plPrev, pct = Math.min(100, Math.round(G.won / goal * 100));
    const card = '<div class="gw19"><div class="gw19-t"><b>' + Lx('Haftalık hedef', 'Weekly goal') + '</b><span>' + Lx(G.won + '/' + goal + ' galibiyet', G.won + '/' + goal + ' wins') + '</span><button class="link sm" data-act="gw19-set">' + Lx('değiştir', 'change') + '</button></div><div class="gw19-bar"><i style="width:' + pct + '%"></i></div>' +
      '<div class="gw19-m"><span>' + Lx('Bu hafta ' + G.pl + ' oyun', G.pl + ' games this week') + (G.plPrev || G.pl ? ' · ' + (diff > 0 ? '↑' : diff < 0 ? '↓' : '=') + ' ' + Lx('geçen hafta ' + G.plPrev, 'last week ' + G.plPrev) : '') + '</span></div>' +
      '<div class="gw19-b">' + (sug ? '<button class="chip sm" data-act="game-open" data-k="' + sug[0] + '">🧭 ' + Lx('Bunu dene: ', 'Try: ') + esc(tr(sug[1])) + '</button>' : '') + '<button class="chip sm" data-act="rk19">🏆 ' + Lx('Rekorlar', 'Records') + '</button><button class="chip sm" data-act="gs19">📤 ' + Lx('Bugünü paylaş', 'Share today') + '</button></div></div>';
    return h.replace('<div class="gh14-h">', card + '<div class="gh14-h">');
  };
})();
function rk19Open() {
  const per = {}; g8AllStats().forEach(a => { if (a.s.best == null) return; (per[a.g] = per[a.g] || { name: a.name, L: [] }).L.push([a.lvName, g8BestTxt(a.g, a.lv, a.s.best), a.s.played]); });
  const keys = GAMES.map(g => g[0]).filter(g => per[g]);
  openSheet(sheetHead(Lx('Rekorlar', 'Records')) + '<div class="sheet-body">' + (keys.length ? keys.map(g => '<div class="set-sub" style="--tc:' + (G14_COL[g] || 'var(--accent)') + '">' + esc(tr(per[g].name)) + '</div><div class="card rk19">' + per[g].L.map(x => '<div class="rk19-r"><span>' + esc(tr(x[0])) + '</span><b>' + esc(x[1]) + '</b><small>' + Lx(x[2] + ' oyun', x[2] + ' games') + '</small></div>').join('') + '</div>').join('') : '<div class="empty">' + Lx('Henüz rekor yok. Bir oyun kazandığında burada görünür.', 'No records yet.') + '</div>') + '</div>');
}
async function gs19Share() {
  const x = tdGet(G_NS + 'today', null), L = x && x.d === today() ? x.L : []; if (!L.length) return toast(Lx('Bugün henüz oyun oynamadın', 'No games today yet'));
  const name = g => tr((GAMES.find(y => y[0] === g) || [g, g])[1]), txt = 'PUSULA · ' + fmtLong(today()) + '\n' + L.slice().reverse().map(r => (r.won ? '✅ ' : '❌ ') + name(r.g) + (r.won && r.v != null ? ' · ' + gFmt(r.g, r.v) : '')).join('\n');
  try { if (navigator.share) { await navigator.share({ text: txt }); return; } } catch (e) { if (e.name === 'AbortError') return; }
  try { await navigator.clipboard.writeText(txt); toast(Lx('Panoya kopyalandı', 'Copied')); } catch (e) { toast(txt); }
}
Object.assign(ACTIONS, {
  'rk19': () => rk19Open(), 'gs19': () => gs19Share(),
  'gw19-set': () => openSheet(sheetHead(Lx('Haftalık hedef', 'Weekly goal')) + '<div class="sheet-body"><p class="muted sm" style="margin-top:0">' + Lx('Pazartesiden pazara kaç oyun kazanmak istersin?', 'How many wins per week?') + '</p><div class="chips">' + [3, 5, 7, 10, 15, 20].map(n => '<button class="chip' + ((+settings().gw19 || 5) === n ? ' on' : '') + '" data-act="gw19-n" data-n="' + n + '">' + n + '</button>').join('') + '</div></div>'),
  'gw19-n': async el => { const st = settings(); st.gw19 = +el.dataset.n; await save(st, { silent: true }); closeSheet(); render(); }
});
(function () { const gr = gRec; window.gRec = function (g, lv, r) { const before = gw19Stats().won, out = gr.apply(this, arguments); try { const goal = +settings().gw19 || 5; if (r && r.won && before < goal && before + 1 >= goal) setTimeout(() => toast('🎯 ' + Lx('Haftalık hedef tamam: ' + goal + ' galibiyet!', 'Weekly goal reached!')), 1600); } catch (e) { /* yok */ } return out; }; })();
QA16.games.push(['rec', '🏆', 'Rekorlar', () => rk19Open()], ['share', '📤', 'Bugünü paylaş', () => gs19Share()]);

/* ===================== Menü: panodan ekle, bugünün kaydı, yılın günü, bir not hatırla, menüde ara ===================== */
async function cb19() {
  let t = ''; try { t = (await navigator.clipboard.readText() || '').trim(); } catch (e) { return toast(Lx('Panoya erişilemedi; izin vermen gerekebilir', 'Could not read the clipboard')); }
  if (!t) return toast(Lx('Panoda metin yok', 'Clipboard is empty'));
  S.cb19 = t.slice(0, 5000);
  openSheet(sheetHead(Lx('Panodan ekle', 'Add from clipboard')) + '<div class="sheet-body"><div class="card cb19 u">' + esc(S.cb19.slice(0, 400)).replace(/\n/g, '<br>') + (S.cb19.length > 400 ? '…' : '') + '</div><div class="tool-actions"><button class="btn" data-act="cb19-go" data-k="task">✓ ' + Lx('Görev', 'Task') + '</button><button class="btn" data-act="cb19-go" data-k="note">📝 ' + Lx('Not', 'Note') + '</button>' + (/^https?:\/\//.test(S.cb19) && typeof laterAdd === 'function' ? '<button class="btn" data-act="cb19-go" data-k="later">🔖 ' + Lx('Sonra oku', 'Read later') + '</button>' : '') + '</div></div>');
}
ACTIONS['cb19-go'] = async el => {
  const t = S.cb19 || '', k = el.dataset.k, first = t.split('\n')[0].slice(0, 120); closeSheet();
  if (k === 'later') { laterAdd(first, first, ''); return; }
  if (k === 'task') { const o = { id: uid(), type: 'task', title: first, notes: t.length > first.length ? t.slice(0, 2000) : '', due: today(), time: null, priority: 0, repeat: 'none', tags: [], done: false }; await save(o, { silent: true }); render(); toast(Lx('Bugüne görev eklendi', 'Task added for today')); return; }
  const n = { id: uid(), type: 'note', kind: 'text', title: t.includes('\n') ? first.slice(0, 60) : '', body: t.includes('\n') ? t.slice(first.length + 1) : t, tags: [], pinned: false }; await save(n, { silent: true }); render(); toast('📝 ' + Lx('Not eklendi', 'Note added'), { label: Lx('Aç', 'Open'), fn: () => openNote(S.items.get(n.id)) });
};
function lg19Open() {
  const a = parseYmd(today()).getTime(), cr = [], dn = [], ed = [];
  S.items.forEach(it => { if (it.deleted || it.type === 'settings' || it.type === 'tooldata' || it.type === 'tag') return; const name = it.title || (it.body || '').split('\n')[0].slice(0, 50) || ''; if (!name) return;
    if ((it.created || 0) >= a) cr.push(it); else if (it.type === 'task' && it.done && (it.doneAt || 0) >= a) dn.push(it); else if ((it.updated || 0) >= a && it.type === 'note') ed.push(it); });
  list('task').forEach(t => { if (t.done && (t.doneAt || 0) >= a && (t.created || 0) >= a) dn.push(t); });
  const TY = { task: '✓', event: '📅', note: '📝', habit: '🔥', goal: '🎯', routine: '↻', citem: '•' }, row = it => '<div class="lg19"><i>' + (TY[it.type] || '•') + '</i><span class="u">' + esc(it.title || (it.body || '').split('\n')[0].slice(0, 50)) + '</span></div>';
  const sec = (t, L) => L.length ? '<div class="set-sub">' + t + ' · ' + L.length + '</div><div class="card">' + L.slice(0, 30).map(row).join('') + '</div>' : '';
  const body = sec(Lx('Bitirdiklerin', 'Done'), dn) + sec(Lx('Eklediklerin', 'Added'), cr) + sec(Lx('Düzenlediğin notlar', 'Edited notes'), ed);
  openSheet(sheetHead(Lx('Bugünün kaydı', 'Today’s log')) + '<div class="sheet-body">' + (body || '<div class="empty">' + Lx('Bugün henüz bir şey eklemedin ya da bitirmedin', 'Nothing yet today') + '</div>') + '</div>');
}
function rn19() { const lim = Date.now() - 14 * 86400000, L = list('note').filter(n => !n.archived && (n.updated || n.created || 0) < lim && (n.title || n.body || (n.items || []).length)); if (!L.length) return toast(Lx('Henüz unutulmuş bir not yok (14 günden eski)', 'No old notes yet')); openNote(L[Math.floor(Math.random() * L.length)]); }
(function () {
  const vm = viewMenu;
  window.viewMenu = function () {
    let h = vm.apply(this, arguments); const t0 = today(), d = parseYmd(t0), doy = Math.round((d - new Date(d.getFullYear(), 0, 1)) / 86400000) + 1, ylen = (new Date(d.getFullYear() + 1, 0, 1) - new Date(d.getFullYear(), 0, 1)) / 86400000;
    h = h.replace('<div class="ds18">', '<div class="ds18"><span>📆 ' + Lx(doy + '. gün · ' + wk19(t0) + '. hafta · yılın %' + Math.round(doy / ylen * 100) + '’i', 'day ' + doy + ' · week ' + wk19(t0)) + '</span>');
    const bar = '<div class="mn19"><div class="search">' + icon('search') + '<input id="mn19Q" placeholder="' + esc(Lx('Menüde ara', 'Search menu')) + '" autocomplete="off"></div><div class="chips"><button class="chip sm" data-act="cb19">📋 ' + Lx('Panodan ekle', 'From clipboard') + '</button><button class="chip sm" data-act="lg19">🧾 ' + Lx('Bugünün kaydı', 'Today’s log') + '</button><button class="chip sm" data-act="rn19">💡 ' + Lx('Bir not hatırla', 'Resurface a note') + '</button></div></div>';
    return h.replace(/(<form class="qn18")/, bar + '$1');
  };
})();
document.addEventListener('input', e => { if (e.target.id !== 'mn19Q') return; const q = lower(e.target.value.trim()); $$('.m5-row').forEach(r => { r.hidden = q.length > 1 && !lower(r.textContent).includes(q); }); });
Object.assign(ACTIONS, { 'cb19': () => cb19(), 'lg19': () => lg19Open(), 'rn19': () => rn19() });

/* ===================== Ayarlar: sıfırlama yedeği, sessiz saatler, yüksek kontrast, büyük dokunma, onar ===================== */
const qh19 = () => Object.assign({ on: false, from: '23:00', to: '08:00' }, settings().qh19 || {});
const qh19Now = () => { const q = qh19(); if (!q.on) return false; const n = new Date(), m = n.getHours() * 60 + n.getMinutes(), f = fzM(q.from), t = fzM(q.to); return f > t ? (m >= f || m < t) : (m >= f && m < t); };
(function () {
  const b = beep; window.beep = function () { if (qh19Now()) return; return b.apply(this, arguments); };
  try { if (navigator.vibrate) { const v = navigator.vibrate.bind(navigator); navigator.vibrate = p => qh19Now() ? false : v(p); } } catch (e) { /* salt okunur */ }
  const at = applyTheme; window.applyTheme = function () { const r = at.apply(this, arguments), st = settings(), R = document.documentElement; R.toggleAttribute('data-hc', !!st.hc19); R.toggleAttribute('data-big', !!st.big19); return r; };
  const vs = viewSettings;
  window.viewSettings = function () {
    const h = vs.apply(this, arguments); if (S.tab !== 'settings' || (S.setQ || '').trim().length >= 2) return h;
    const sub = lsGet('pusula.setSub', 'look'), k = h.lastIndexOf('</div>'), st = settings(), sw = (act, on) => '<button class="switch ' + (on ? 'on' : '') + '" data-act="' + act + '" role="switch" aria-checked="' + !!on + '"><i></i></button>';
    if (sub === 'look') return h.slice(0, k) + '<div class="set-sub">' + Lx('Okunurluk', 'Readability') + '</div><div class="set-row"><div class="grow"><div>' + Lx('Yüksek kontrast', 'High contrast') + '</div><div class="sub">' + Lx('Soluk yazılar koyulaşır, çizgiler belirginleşir', 'Dim text and lines get stronger') + '</div></div>' + sw('hc19', st.hc19) + '</div><div class="set-row"><div class="grow"><div>' + Lx('Büyük dokunma alanları', 'Bigger touch targets') + '</div><div class="sub">' + Lx('Düğmeler ve satırlar parmakla daha kolay seçilir', 'Buttons and rows are easier to hit') + '</div></div>' + sw('big19', st.big19) + '</div>' + h.slice(k);
    if (sub === 'use') { const q = qh19(); return h.slice(0, k) + '<div class="set-sub">' + Lx('Sessiz saatler', 'Quiet hours') + '</div><div class="set-row"><div class="grow"><div>' + Lx('Belli saatlerde sessiz', 'Quiet at set hours') + '</div><div class="sub">' + Lx('Bu saatlerde oyun ve sayaç sesleri ile titreşim kendiliğinden kapanır', 'Sounds and vibration off during these hours') + '</div></div>' + sw('qh19', q.on) + '</div>' + (q.on ? '<div class="set-row"><div class="grow">' + Lx('Başlangıç', 'From') + '</div><input type="time" class="input slim" id="qh19F" style="max-width:110px" value="' + q.from + '"></div><div class="set-row"><div class="grow">' + Lx('Bitiş', 'To') + '</div><input type="time" class="input slim" id="qh19T" style="max-width:110px" value="' + q.to + '"></div>' : '') + h.slice(k); }
    if (sub === 'data') { const r = r19Info(); return r ? h.slice(0, k) + '<div class="set-row click" data-act="r19-restore">' + icon('undo') + '<div class="grow"><div>' + Lx('Sıfırlamadan önceki verileri geri yükle', 'Restore data from before the reset') + '</div><div class="sub">' + Lx(r.n + ' kayıt · ' + Math.max(1, Math.ceil((r.until - Date.now()) / 86400000)) + ' gün daha saklanır', r.n + ' records · kept ' + Math.ceil((r.until - Date.now()) / 86400000) + ' more days') + '</div></div>' + icon('right', 'sm') + '</div>' + h.slice(k) : h; }
    if (sub === 'adv') return h.slice(0, k) + '<div class="set-row click" data-act="fx19-fix">' + icon('sync') + '<div class="grow"><div>' + Lx('Uygulamayı onar', 'Repair the app') + '</div><div class="sub">' + Lx('Güncelleme takılırsa ya da ekran tuhaflaşırsa: önbelleği temizler ve yeniden yükler. Verilerine dokunmaz.', 'Clears the cache and reloads. Your data stays.') + '</div></div>' + icon('right', 'sm') + '</div>' + h.slice(k);
    return h;
  };
})();
Object.assign(ACTIONS, {
  'hc19': async () => { const st = settings(); st.hc19 = !st.hc19; await saveSettings(); },
  'big19': async () => { const st = settings(); st.big19 = !st.big19; await saveSettings(); },
  'qh19': async () => { const st = settings(); st.qh19 = Object.assign(qh19(), { on: !qh19().on }); await save(st, { silent: true }); render(); },
  'fx19-fix': async () => {
    if (!ask(Lx('Önbellek temizlenip uygulama yeniden yüklenecek. Verilerin cihazda ve Drive’da kalır. Devam edilsin mi?', 'Clear the cache and reload? Your data stays.'))) return;
    toast(Lx('Onarılıyor…', 'Repairing…')); try { await Drive.flushNow(); } catch (e) { /* çevrimdışı */ }
    try { if (window.caches) { const K = await caches.keys(); await Promise.all(K.map(x => caches.delete(x))); } } catch (e) { /* yok */ }
    try { if (navigator.serviceWorker) { const R = await navigator.serviceWorker.getRegistrations(); await Promise.all(R.map(r => r.unregister())); } } catch (e) { /* yok */ }
    setTimeout(() => location.reload(), 400);
  }
});
document.addEventListener('change', async e => { const id = e.target.id; if (id !== 'qh19F' && id !== 'qh19T') return; const st = settings(); st.qh19 = Object.assign(qh19(), { [id === 'qh19F' ? 'from' : 'to']: e.target.value || (id === 'qh19F' ? '23:00' : '08:00') }); await save(st, { silent: true }); });

/* ===================== Bu sürümde yeni ===================== */
HIST.unshift(['5.10', 'Oyunlarda seviye seçici seçince kapanmıyor; güncellemeyle bir kez veri sıfırlama (14 gün geri yüklenebilir); yeni oyunlar Takuzu ve Hafıza (toplam 10); her sayfaya beş yenilik.']);
NEW54.splice(0, NEW54.length,
  ['🧹', 'Veriler sıfırlandı', 'Adlar, oyun verileri, beğeniler ve eklediğin kayıtlar silindi; uygulama, güncellemeler ve Google bağlantıları duruyor. Öncesinin yedeği 14 gün Bugün’de ve Ayarlar › Veri’de tek dokunuşla geri yüklenebilir.'],
  ['🎮', 'Oyunlar', 'Tip ve zorluk seçerken alan artık kapanmıyor. Yeni: Takuzu (iki renk, eşit sayı, tahminsiz mantık) ve Hafıza (eşini bul). Haftalık hedef, bunu dene, rekorlar, bugünü paylaş, geçen haftayla karşılaştırma.'],
  ['🌅', 'Bugün', '★ Saatsiz işleri boşluklara yerleştir; ★ Sadece 3 (en önemli üç iş); kalan iş süresi; karalama defteri; yatma saatine kalan süre.'],
  ['📅', 'Ajanda', '★ Görevlere süre (15 dk – 2 sa); ★ haftayı yazdır / PDF; günü kopyala; pazartesileri hafta numarası; 30 günden eski bitenleri temizle.'],
  ['🔭', 'Ufuk', '★ Ruh hâli takvimi (iyi ve zor günlerin karşılaştırması); ★ yılın ısı haritası; Günlük’te ara, dışa aktar; yazma serisi.'],
  ['📝', 'Bilgi', '★ Notun önceki sürümleri (son 5, geri dön); ★ silinen notlar (30 gün); liste ilerlemesi; yazdır / PDF; tarih-saat ekle.'],
  ['✉️', 'Posta', '★ Maili ertele (akşam, sabah, hafta sonu, haftaya); ★ hazır yanıtlar; uygulama simgesinde okunmamış sayısı; en çok yazanlar; ekli mailler.'],
  ['🧮', 'Araçlar', '★ Hızlı hesapta döviz ve altın (100 usd, 5 gram altın); ★ iş günü (10 iş günü sonra, 25 aralık kaç iş günü); süre (09:30-17:45); yazıyla (1250 tl yazıyla); adlı zamanlayıcılar.'],
  ['☰', 'Menü', '★ Panodan ekle (görev, not, sonra oku); ★ bugünün kaydı; yılın günü ve hafta; bir not hatırla; menüde ara.'],
  ['⚙️', 'Ayarlar', '★ Sıfırlama öncesine dön; ★ sessiz saatler; yüksek kontrast; büyük dokunma alanları; uygulamayı onar.']);
