'use strict';
/* PUSULA — Araçlar ve oyunlar (app.js'teki yardımcıları kullanır) */

/* ===================== İngilizce metinler ===================== */
(function () {
  const add = {"Araçlar": "Tools", "Kurlar güncelleniyor…": "Updating rates…", "Kurlar alınamadı. İnternetini kontrol edip tekrar dene.": "Could not get rates. Check your internet and try again.", "Tekrar dene": "Try again", "Kurlar alınamadı": "Could not get rates", "Bu para birimi için kur yok; Yenile’ye dokun.": "No rate for this currency; tap Refresh.", "açık kur verisi": "open rates data", "Avrupa Merkez Bankası": "European Central Bank", "Oyunlar": "Games", "Hesap makinesi": "Calculator", "Geçmişli hesaplama": "Calculations with history", "Zamanlayıcı ve kronometre": "Timer & stopwatch", "Geri sayım, tur": "Countdown, laps", "Odak sayacı": "Focus timer", "Pomodoro: çalış, mola ver": "Pomodoro: work, take breaks", "Kredi ve taksit": "Loan & installments", "Aylık taksit, toplam faiz": "Monthly payment, total interest", "Tarih hesabı": "Date calculator", "İki tarih arası, gün ekle": "Between dates, add days", "Birim çevirici": "Unit converter", "Uzunluk, ağırlık, döviz…": "Length, weight, currency…", "Karar verici": "Decision maker", "Zar, yazı-tura, rastgele seç": "Dice, coin flip, random pick", "Sayıları birleştir": "Merge the numbers", "Mayın tarlası": "Minesweeper", "Mayınlara basma": "Don’t step on a mine", "1’den 9’a, tekrar yok": "1 to 9, no repeats", "Kelime": "Kelime (Turkish)", "Türkçe 5 harfli kelime bul": "Guess the Turkish 5-letter word", "İngilizce 5 harfli kelime bul": "Guess the English 5-letter word", "Geçmiş": "History", "Temizle": "Clear", "Henüz hesap yok.": "No calculations yet.", "Sonuç kopyalandı": "Result copied", "Hesap geçmişi silinsin mi?": "Clear calculation history?", "Zamanlayıcı": "Timer", "Kronometre": "Stopwatch", "Ayarla": "Set", "Başlat": "Start", "Duraklat": "Pause", "Devam": "Resume", "Sıfırla": "Reset", "Durdur": "Stop", "Tur": "Lap", "Süre dolunca ses ve titreşim verir. Uygulama açık kalmalı; çalışırken ekran kapanmaz.": "Plays a sound and vibrates when time is up. Keep the app open; the screen stays on while it runs.", "Süre doldu": "Time’s up", "sa": "h", "dk": "min", "sn": "s", "Odak": "Focus", "Kısa mola": "Short break", "Uzun mola": "Long break", "odak": "focus sessions", "Atla": "Skip", "Neye odaklanıyorsun? (isteğe bağlı)": "What are you focusing on? (optional)", "Süreler (dakika)": "Durations (minutes)", "Uzun mola her": "Long break every", "Odak tamam, mola zamanı": "Focus done, time for a break", "Mola bitti, odaklanma zamanı": "Break over, time to focus", "Kredi tutarı (₺)": "Loan amount (₺)", "Faiz oranı (%)": "Interest rate (%)", "Vade (ay)": "Term (months)", "Faiz türü": "Interest type", "Aylık": "Monthly", "Yıllık": "Yearly", "Aylık taksit": "Monthly payment", "Toplam ödeme": "Total payment", "Toplam faiz": "Total interest", "Ödeme planı": "Payment schedule", "Ay": "Month", "Taksit": "Payment", "Anapara": "Principal", "Faiz": "Interest", "Kalan": "Remaining", "Vergi ve masraflar (BSMV, KKDF, dosya ücreti) dahil değildir; bankanın teklifiyle karşılaştırmak için yaklaşık hesaptır.": "Taxes and fees are not included; this is an estimate to compare with the bank’s offer.", "İki tarih arası": "Between two dates", "Başlangıç": "Start", "Bitiş": "End", "Tarihe gün ekle / çıkar": "Add / subtract days", "Tarih": "Date", "Gün (eksi de olur)": "Days (negative works too)", "gün": "days", "hafta": "weeks", "ay": "months", "iş günü (Pzt–Cum)": "working days (Mon–Fri)", "Uzunluk": "Length", "Ağırlık": "Weight", "Sıcaklık": "Temperature", "Hacim": "Volume", "Alan": "Area", "Hız": "Speed", "Veri": "Data", "Döviz": "Currency", "Değer": "Value", "Kurlar yükleniyor…": "Loading rates…", "Milimetre": "Millimetre", "Santimetre": "Centimetre", "Metre": "Metre", "Kilometre": "Kilometre", "İnç": "Inch", "Ayak (ft)": "Foot (ft)", "Yarda": "Yard", "Mil": "Mile", "Gram": "Gram", "Kilogram": "Kilogram", "Ton": "Tonne", "Ons (oz)": "Ounce (oz)", "Libre (lb)": "Pound (lb)", "Santigrat (°C)": "Celsius (°C)", "Fahrenhayt (°F)": "Fahrenheit (°F)", "Mililitre": "Millilitre", "Litre": "Litre", "Metreküp": "Cubic metre", "Su bardağı (200 ml)": "Cup (200 ml)", "Galon (ABD)": "Gallon (US)", "Sıvı ons (ABD)": "Fluid ounce (US)", "Metrekare": "Square metre", "Kilometrekare": "Square kilometre", "Dönüm": "Dönüm (1,000 m²)", "Hektar": "Hectare", "Ayakkare": "Square foot", "Akre": "Acre", "Bayt": "Byte", "Kilobayt": "Kilobyte", "Megabayt": "Megabyte", "Gigabayt": "Gigabyte", "Terabayt": "Terabyte", "Yer değiştir": "Swap", "Zar": "Dice", "Yazı-tura": "Coin flip", "Listeden seç": "Pick from list", "Sayı": "Number", "Zar sayısı": "Number of dice", "Seçenekler (her satıra bir tane)": "Options (one per line)", "En az": "Min", "En çok": "Max", "At": "Flip", "Seç": "Pick", "Zar at": "Roll", "Üret": "Generate", "Önce seçenek yaz": "Write some options first", "Geçmişi ve istatistikleri sil": "Delete history and stats", "Bu oyunun geçmişi ve istatistikleri silinsin mi?": "Delete this game’s history and stats?", "Geçmiş silindi": "History deleted", "Skor": "Score", "En iyi": "Best", "Yeni oyun": "New game", "Kaydırarak oyna. Aynı sayılar birleşir.": "Swipe to play. Equal numbers merge.", "Oyun": "Games", "En büyük": "Biggest tile", "2048’e ulaştın!": "You reached 2048!", "Oyun bitti": "Game over", "Yeni oyun başlasın mı? Bu oyun kaydedilmez.": "Start a new game? This one won’t be saved.", "Kolay": "Easy", "Orta": "Medium", "Zor": "Hard", "Mayın": "Mines", "Süre": "Time", "Bayrak": "Flag", "Yeni": "New", "Açmak için dokun. Bayrak koymak için basılı tut ya da “Bayrak” modunu aç.": "Tap to open. Long-press, or turn on “Flag” mode, to place a flag.", "Kazanılan": "Won", "En iyi süre": "Best time", "Mayına bastın": "You hit a mine", "Hata": "Mistakes", "Not": "Notes", "Sil": "Erase", "İpucu": "Hint", "Çözülen": "Solved", "hata": "mistakes", "Yeni bulmaca başlasın mı? Bu oyun kaydedilmez.": "Start a new puzzle? This one won’t be saved.", "Zorluk değişsin mi? Bu oyun kaydedilmez.": "Change difficulty? This game won’t be saved.", "Kelimeler yükleniyor…": "Loading words…", "Kelime listesi yüklenemedi.": "The word list could not be loaded.", "Gir": "Enter", "Günün kelimesi": "Word of the day", "Serbest": "Free play", "Bildin!": "You got it!", "Yeni kelime": "New word", "Yarın yeni kelime": "New word tomorrow", "Kazanma": "Win rate", "Seri": "Streak", "En uzun": "Longest", "5 harf gerekli": "5 letters needed", "Listede yok": "Not in the word list", "Araçlar ve oyunlar sekmesi": "Tools & games tab", "Hesap makinesi, zamanlayıcı, odak sayacı, oyunlar…": "Calculator, timer, focus timer, games…", "Ton yoğunluğu": "Tone intensity", "Zeminin ve alanların temanın rengine ne kadar boyanacağı.": "How strongly the background and areas take on the theme color.", "Net": "Clear", "Canlı": "Vivid", "Bekleyen": "Open", "Her tema hem koyu hem açık modda çalışır.": "Every theme works in both dark and light mode."};
  for (const k in add) if (!(k in EN)) EN[k] = add[k];
  EN_RX.push([/^(\d+) dk$/, '$1 min'], [/^Tur (\d+)$/, 'Lap $1'], [/^(\d+) sn$/, '$1 s']);
})();

/* ===================== Ortak ===================== */
/* Sayılar: Türkçe biçim (binlik nokta, ondalık virgül). numTR "1.250.000,5" → 1250000.5; numIn 1250000.5 → "1.250.000,5" */
function numTR(v) {
  let s = String(v == null ? '' : v).trim().replace(/\s|₺/g, '').replace('−', '-'); if (!s) return NaN;
  if (s.includes(',') && s.includes('.')) s = s.replace(/\./g, '').replace(',', '.');
  else if (s.includes(',')) s = s.replace(',', '.');
  else if (/^-?\d{1,3}(\.\d{3})+$/.test(s)) s = s.replace(/\./g, '');
  return parseFloat(s);
}
const numIn = n => (n === '' || n == null || isNaN(n)) ? '' : Number(n).toLocaleString('tr-TR', { maximumFractionDigits: 6 });
/* Yazarken binlik ayırıcı: tutar alanlarında her 3 basamakta nokta. Nokta tuşu ondalık virgül sayılır. */
const GRP_SEL = 'input[name=amt],input[name=mAmt],input[name=opening],.bal-in,[data-cat-limit],#lnA,#unVal';
document.addEventListener('input', e => {
  const el = e.target; if (!el.matches || !el.matches(GRP_SEL)) return;
  let v = el.value, pos = el.selectionStart == null ? v.length : el.selectionStart;
  if (e.data === '.' && e.inputType === 'insertText') { v = v.slice(0, pos - 1) + ',' + v.slice(pos); } // nokta tuşu → virgül
  const keep = v.slice(0, pos).replace(/[^\d,]/g, '').length;
  const neg = /^\s*[-−]/.test(v); let t = v.replace(/[^\d,]/g, ''); const i = t.indexOf(',');
  let int = i < 0 ? t : t.slice(0, i); const dec = i < 0 ? '' : ',' + t.slice(i + 1).replace(/,/g, '');
  int = int.replace(/^0+(?=\d)/, '');
  const out = (neg ? '-' : '') + int.replace(/\B(?=(\d{3})+(?!\d))/g, '.') + dec;
  if (out === el.value) return; el.value = out;
  let n = 0, q = out.length; if (keep === 0) q = neg ? 1 : 0; else for (let k = 0; k < out.length; k++) { if (/[\d,]/.test(out[k])) n++; if (n === keep) { q = k + 1; break; } }
  try { el.setSelectionRange(q, q); } catch (x) { /* yok */ }
}, true);
const lsj = (k, d) => { try { const v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } };
const lsjw = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* yok */ } };
/* Eşitlenen araç verisi: skorlar, geçmişler ve ayarlar 'td:<anahtar>' kaydı olarak saklanır (Drive'a gider).
   Yarım kalan oyun tahtaları ve döviz kuru önbelleği cihazda kalır. */
const TD_KEYS = ['calc', 'pomoCfg', 'pomoLog', 'loan', 'decideList'];
/* Toplanan günlükler (odak, pomodoro) cihaz başına ayrı kayıtta tutulur: iki cihaz aynı gün çalışınca biri diğerini ezmesin.
   Okurken eski tek kayıt + tüm cihaz kayıtları toplanır; yazarken yalnız bu cihazın payı (fark) saklanır. */
const TD_SPLIT = { focusLog: 1, pomoLog: 1 };
const DEVID = (() => { let d = ''; try { d = localStorage.getItem('pusula.dev') || ''; if (!d) { d = Math.random().toString(36).slice(2, 10); localStorage.setItem('pusula.dev', d); } } catch (e) { d = 'x'; } return d; })();
function tdAdd(a, b) { if (typeof a === 'number' || typeof b === 'number') return (+a || 0) + (+b || 0); if (Array.isArray(a) || Array.isArray(b)) { const o = (a || []).slice(), k = new Set(o.map(x => JSON.stringify(x))); (b || []).forEach(x => { if (!k.has(JSON.stringify(x))) o.push(x); }); return o; } const o = Object.assign({}, a || {}); Object.keys(b || {}).forEach(k => { o[k] = k in o ? tdAdd(o[k], b[k]) : JSON.parse(JSON.stringify(b[k])); }); return o; }
function tdSub(v, o) { if (typeof v === 'number') { const r = v - (+o || 0); return r > 0 ? r : undefined; } if (Array.isArray(v)) { const k = new Set((o || []).map(x => JSON.stringify(x))); const r = v.filter(x => !k.has(JSON.stringify(x))); return r.length ? r : undefined; } if (v && typeof v === 'object') { const r = {}; Object.keys(v).forEach(k => { const x = o && k in o ? tdSub(v[k], o[k]) : v[k]; if (x !== undefined) r[k] = x; }); return Object.keys(r).length ? r : undefined; } return v; }
function tdParts(key) { const own = 'td:' + key + '~' + DEVID; let others = {}, mine = {}; S.items.forEach(it => { if (it.type !== 'tooldata' || it.deleted) return; if (it.id === own) mine = it.v || {}; else if (it.id === 'td:' + key || it.id.startsWith('td:' + key + '~')) others = tdAdd(others, it.v || {}); }); return { others, mine }; }
const tdGet = (key, def) => { if (TD_SPLIT[key]) { const p = tdParts(key), o = tdAdd(p.others, p.mine); if (Object.keys(o).length) return o; } const it = S.items.get('td:' + key); if (it && !it.deleted) return JSON.parse(JSON.stringify(it.v)); const old = lsj('pusula.' + key, undefined); return old === undefined ? def : old; };
function tdSet(key, v) { if (TD_SPLIT[key]) { const p = tdParts(key), mine = {}; Object.keys(v || {}).forEach(d => { const x = tdSub(v[d], p.others[d]); if (x !== undefined) mine[d] = x; }); v = mine; key = key + '~' + DEVID; } const id = 'td:' + key; const it = S.items.get(id) || { id, type: 'tooldata', key }; it.v = v; it.deleted = false; save(it, { silent: true }); }
function tdDelPrefix(prefix) { S.items.forEach(it => { if (it.type === 'tooldata' && !it.deleted && (it.key === prefix || String(it.key).startsWith(prefix + '.'))) remove(it, { silent: true }); }); }
/* Yarım kalan oyunlar da eşitlenir: her hamlede kısa gecikmeyle, kapatınca hemen yazılır */
const playT = {}, playPending = {};
function playSave(key, obj, now) { playPending[key] = JSON.parse(JSON.stringify(obj)); clearTimeout(playT[key]); if (now) playFlush(key); else playT[key] = setTimeout(() => playFlush(key), 1500); }
function playFlush(key) { const keys = key ? [key] : Object.keys(playPending); keys.forEach(k => { if (playPending[k] === undefined) return; clearTimeout(playT[k]); tdSet(k, playPending[k]); delete playPending[k]; }); }
window.addEventListener('pagehide', () => playFlush());
document.addEventListener('visibilitychange', () => { if (document.hidden) playFlush(); });
let tdMigrated = false;
function tdMigrate() { // 1.7.0'da cihazda tutulan veriyi bir kez eşitlenen kayda taşır
  if (tdMigrated) return; tdMigrated = true;
  try {
    const keys = TD_KEYS.concat(Object.keys(localStorage).filter(k => k.startsWith('pusula.gs.')).map(k => k.slice(7)));
    keys.forEach(k => { const raw = localStorage.getItem('pusula.' + k); if (raw == null) return; if (!S.items.get('td:' + k)) { try { tdSet(k, JSON.parse(raw)); } catch (e) { /* bozuk */ } } localStorage.removeItem('pusula.' + k); });
  } catch (e) { /* depolama yok */ }
}
let AC = null;
function beep(times, freq) {
  try {
    AC = AC || new (window.AudioContext || window.webkitAudioContext)();
    if (AC.state === 'suspended') AC.resume();
    const n = times || 3, f = freq || 880;
    for (let i = 0; i < n; i++) {
      const o = AC.createOscillator(), g = AC.createGain(); const t = AC.currentTime + i * 0.45;
      o.type = 'sine'; o.frequency.value = f; o.connect(g); g.connect(AC.destination);
      g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.35, t + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.35);
      o.start(t); o.stop(t + 0.4);
    }
  } catch (e) { /* ses yok */ }
  if (navigator.vibrate) navigator.vibrate([300, 150, 300, 150, 300]);
}
function unlockAudio() { try { AC = AC || new (window.AudioContext || window.webkitAudioContext)(); if (AC.state === 'suspended') AC.resume(); } catch (e) { /* yok */ } }
let wakeLock = null;
async function keepAwake(on) {
  try {
    if (on && !wakeLock && navigator.wakeLock) { wakeLock = await navigator.wakeLock.request('screen'); wakeLock.addEventListener('release', () => { wakeLock = null; }); }
    if (!on && wakeLock) { await wakeLock.release(); wakeLock = null; }
  } catch (e) { /* desteklenmiyor */ }
}
const fmtClock = ms => { ms = Math.max(0, ms); const s = Math.floor(ms / 1000), h = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60), ss = s % 60; return (h ? h + ':' + pad(m) : pad(m)) + ':' + pad(ss); };
const fmtSw = ms => { const cs = Math.floor(ms / 10) % 100; return fmtClock(ms) + '<small>.' + pad(cs) + '</small>'; };
function toolSheet(title, body, onClose) {
  openSheet('<div class="ed-top"><button class="icon-btn" data-act="close-sheet" aria-label="Geri">' + icon('back') + '</button><div class="tool-title u">' + esc(title) + '</div></div><div class="tool-body" id="toolBody">' + body + '</div>', { full: true, onClose });
}
const toolBody = () => $('#toolBody');

/* ===================== Araçlar sekmesi ===================== */
const TOOLS = [
  ['calc', 'Hesap makinesi', 'Geçmişli hesaplama', 'calc'],
  ['timer', 'Zamanlayıcı ve kronometre', 'Geri sayım, tur', 'clock'],
  ['pomo', 'Odak sayacı', 'Pomodoro: çalış, mola ver', 'goal'],
  ['loan', 'Kredi ve taksit', 'Aylık taksit, toplam faiz', 'percent'],
  ['dates', 'Tarih hesabı', 'İki tarih arası, gün ekle', 'event'],
  ['units', 'Birim çevirici', 'Döviz, altın, kripto, uzunluk…', 'swap'],
  ['decide', 'Karar verici', 'Zar, yazı-tura, rastgele seç', 'dice']
];
const GAMES = [
  ['mines', 'Mayın tarlası', 'Mayınlara basma', 'flag'],
  ['sudoku', 'Sudoku', '1’den 9’a, tekrar yok', 'grid'],
  ['wordtr', 'Kelime', 'Türkçe 5 harfli kelime bul', 'text'],
  ['worden', 'Wordle', 'İngilizce 5 harfli kelime bul', 'text']
];
Object.assign(ICONS, {
  tools: '<rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/>',
  calc: '<rect x="5" y="3" width="14" height="18" rx="2.5"/><path d="M8 7h8M8.5 12h.01M12 12h.01M15.5 12h.01M8.5 16h.01M12 16h.01M15.5 16h.01"/>',
  percent: '<path d="M19 5L5 19"/><circle cx="7" cy="7" r="2.5"/><circle cx="17" cy="17" r="2.5"/>',
  swap: '<path d="M7 7h12l-3-3M17 17H5l3 3"/>',
  dice: '<rect x="4" y="4" width="16" height="16" rx="3.5"/><circle cx="9" cy="9" r="1" fill="currentColor"/><circle cx="15" cy="15" r="1" fill="currentColor"/><circle cx="15" cy="9" r="1" fill="currentColor"/><circle cx="9" cy="15" r="1" fill="currentColor"/>',
  grid: '<rect x="4" y="4" width="16" height="16" rx="2"/><path d="M4 9.3h16M4 14.6h16M9.3 4v16M14.6 4v16"/>',
  flag: '<path d="M6 21V4M6 4h11l-2 4 2 4H6"/>',
  text: '<path d="M5 6h14M12 6v13M9 19h6"/>'
});
function viewTools() {
  tdMigrate();
  S.toolsSub = S.toolsSub || lsGet('pusula.toolsSub', 'tools');
  const tile = (x, act) => '<button class="tool-tile" data-act="' + act + '" data-k="' + x[0] + '">' + icon(x[3]) + '<span class="tt-name">' + x[1] + '</span><span class="tt-desc">' + x[2] + '</span>' + (act === 'game-open' ? gTileInfo(x[0]) : '') + '</button>';
  return '<div class="seg plan-seg"><button class="' + (S.toolsSub === 'tools' ? 'on' : '') + '" data-act="tools-sub" data-k="tools">Araçlar</button><button class="' + (S.toolsSub === 'games' ? 'on' : '') + '" data-act="tools-sub" data-k="games">Oyunlar</button></div>' +
    (S.toolsSub === 'games' ? '<div class="tool-grid">' + GAMES.map(x => tile(x, 'game-open')).join('') + '</div>' : '<div class="tool-grid">' + TOOLS.map(x => tile(x, 'tool-open')).join('') + '</div>');
}
Object.assign(ACTIONS, {
  'tools-sub': el => { S.toolsSub = el.dataset.k; lsSet('pusula.toolsSub', S.toolsSub); render(); },
  'tool-open': el => { unlockAudio(); ({ calc: openCalc, timer: openTimer, pomo: openPomo, loan: openLoan, dates: openDates, units: openUnits, decide: openDecide })[el.dataset.k](); },
  'game-open': el => { unlockAudio(); ({ mines: openMines, sudoku: openSudoku, wordtr: () => openWord('tr'), worden: () => openWord('en') })[el.dataset.k](); }
});

/* ===================== Hesap makinesi ===================== */
const CALC = { expr: '', hist: [] };
function calcEval(expr) {
  const src = expr.replace(/×/g, '*').replace(/÷/g, '/').replace(/−/g, '-').replace(/,/g, '.');
  const toks = []; let i = 0;
  while (i < src.length) {
    const c = src[i];
    if (/[0-9.]/.test(c)) { let j = i; while (j < src.length && /[0-9.]/.test(src[j])) j++; toks.push(parseFloat(src.slice(i, j))); i = j; continue; }
    if ('+-*/%()'.includes(c)) { toks.push(c); i++; continue; }
    i++;
  }
  // unary eksi ve yüzde
  const out = [], ops = [], prec = { '+': 1, '-': 1, '*': 2, '/': 2, 'u': 3 };
  let prev = null;
  for (const t of toks) {
    if (typeof t === 'number') { out.push(t); prev = 'n'; continue; }
    if (t === '%') { if (out.length) out.push(out.pop() / 100); continue; }
    if (t === '(') { ops.push(t); prev = '('; continue; }
    if (t === ')') { while (ops.length && ops[ops.length - 1] !== '(') out.push(ops.pop()); ops.pop(); prev = 'n'; continue; }
    let op = t; if (op === '-' && (prev === null || prev === 'o' || prev === '(')) op = 'u';
    while (ops.length && ops[ops.length - 1] !== '(' && prec[ops[ops.length - 1]] >= prec[op] && op !== 'u') out.push(ops.pop());
    ops.push(op); prev = 'o';
  }
  while (ops.length) out.push(ops.pop());
  const st = [];
  for (const t of out) {
    if (typeof t === 'number') { st.push(t); continue; }
    if (t === 'u') { st.push(-(st.pop() || 0)); continue; }
    const b = st.pop(), a = st.pop();
    if (a === undefined || b === undefined) return NaN;
    st.push(t === '+' ? a + b : t === '-' ? a - b : t === '*' ? a * b : a / b);
  }
  return st.length === 1 ? st[0] : NaN;
}
const calcFmt = n => !isFinite(n) ? (isNaN(n) ? '' : '∞') : (Math.abs(n) >= 1e15 || (Math.abs(n) < 1e-9 && n !== 0) ? n.toExponential(6) : String(Math.round(n * 1e10) / 1e10)).replace('.', ',');
// ekranda gruplu göster, ifade ham kalır: 1234567,891 → 1.234.567,891
const calcGrp = s => /e/i.test(s || '') ? (s || '') : String(s || '').replace(/(\d+)(,\d*)?/g, (m, a, b) => a.replace(/\B(?=(\d{3})+(?!\d))/g, '.') + (b || ''));
function openCalc() {
  CALC.hist = tdGet('calc', []);
  const keys = [['C', 'k-fn'], ['⌫', 'k-fn'], ['%', 'k-fn'], ['÷', 'k-op'], ['7'], ['8'], ['9'], ['×', 'k-op'], ['4'], ['5'], ['6'], ['−', 'k-op'], ['1'], ['2'], ['3'], ['+', 'k-op'], ['±', 'k-fn'], ['0'], [','], ['=', 'k-eq']];
  toolSheet(T_('Hesap makinesi'), '<div class="calc"><div class="calc-disp"><div class="calc-expr" id="calcExpr"></div><div class="calc-res" id="calcRes">0</div></div>' +
    '<div class="calc-keys">' + keys.map(k => '<button class="ck ' + (k[1] || '') + '" data-act="calc-key" data-k="' + k[0] + '">' + k[0] + '</button>').join('') + '</div>' +
    '<div class="calc-hist-head"><span>Geçmiş</span><button class="link" data-act="calc-clear">Temizle</button></div><div class="calc-hist" id="calcHist"></div></div>');
  calcRender();
}
function T_(s) { return tr(s); }
function calcRender() {
  const e = $('#calcExpr'), r = $('#calcRes'), h = $('#calcHist'); if (!e) return;
  e.textContent = calcGrp(CALC.expr) || ' ';
  const v = calcEval(CALC.expr); r.textContent = CALC.expr ? (calcGrp(calcFmt(v)) || '…') : '0';
  h.innerHTML = CALC.hist.length ? CALC.hist.slice().reverse().map((x, i) => '<button class="ch-row" data-act="calc-use" data-i="' + (CALC.hist.length - 1 - i) + '"><span class="u">' + esc(calcGrp(x.e)) + '</span><b class="u">= ' + esc(calcGrp(x.r)) + '</b></button>').join('') : '<div class="empty">Henüz hesap yok.</div>';
}
Object.assign(ACTIONS, {
  'calc-key': el => {
    const k = el.dataset.k; let x = CALC.expr;
    if (k === 'C') x = '';
    else if (k === '⌫') x = x.slice(0, -1);
    else if (k === '=') { const v = calcEval(x); if (x && isFinite(v)) { const r = calcFmt(v); CALC.hist.push({ e: x, r, t: Date.now() }); CALC.hist = CALC.hist.slice(-30); tdSet('calc', CALC.hist); x = r.replace(/^-/, '−'); } }
    else if (k === '±') { const m = x.match(/(−?)([0-9,]+)$/); if (m) x = x.slice(0, x.length - m[0].length) + (m[1] ? '' : '−') + m[2]; else x += '−'; }
    else if ('+−×÷'.includes(k)) { if (!x && k !== '−') return; if (/[+−×÷]$/.test(x)) x = x.slice(0, -1); x += k; }
    else if (k === ',') { const last = x.split(/[+−×÷]/).pop(); if (!last.includes(',')) x += (last === '' ? '0,' : ','); }
    else x += k;
    CALC.expr = x; calcRender();
  },
  'calc-use': el => { const h = CALC.hist[+el.dataset.i]; if (!h) return; CALC.expr = String(h.r).replace(/^-/, '−'); calcRender(); try { navigator.clipboard.writeText(calcGrp(h.r)).then(() => toast(tr('Sonuç kopyalandı'))).catch(() => {}); } catch (e) { /* yok */ } },
  'calc-clear': () => { if (!CALC.hist.length || !ask('Hesap geçmişi silinsin mi?')) return; CALC.hist = []; tdSet('calc', []); calcRender(); }
});

/* ===================== Zamanlayıcı ve kronometre ===================== */
const TM = { mode: 'timer', t: { dur: 5 * 60000, end: 0, left: 5 * 60000, run: false }, sw: { start: 0, acc: 0, run: false, laps: [] }, iv: null };
function tmTick() {
  const now = Date.now();
  if (TM.t.run) { TM.t.left = TM.t.end - now; if (TM.t.left <= 0) { TM.t.left = 0; TM.t.run = false; beep(5); toast(tr('Süre doldu')); keepAwake(PM.run); } }
  const a = $('#tmTimer'); if (a) a.innerHTML = fmtClock(TM.t.left);
  const b = $('#tmSw'); if (b) b.innerHTML = fmtSw(TM.sw.acc + (TM.sw.run ? now - TM.sw.start : 0));
  const pr = $('#tmProg'); if (pr) pr.style.width = (TM.t.dur ? 100 - TM.t.left / TM.t.dur * 100 : 0) + '%';
  if (!TM.t.run && !TM.sw.run && !PM.run) { clearInterval(TM.iv); TM.iv = null; }
}
const tmStartLoop = () => { if (!TM.iv) TM.iv = setInterval(() => { tmTick(); pmTick(); }, 200); };
function openTimer() { toolSheet(T_('Zamanlayıcı ve kronometre'), '<div id="tmWrap"></div>'); timerRender(); }
function timerRender() {
  const w = $('#tmWrap'); if (!w) return;
  const seg2 = '<div class="seg tool-seg"><button class="' + (TM.mode === 'timer' ? 'on' : '') + '" data-act="tm-mode" data-v="timer">Zamanlayıcı</button><button class="' + (TM.mode === 'sw' ? 'on' : '') + '" data-act="tm-mode" data-v="sw">Kronometre</button></div>';
  if (TM.mode === 'timer') {
    const idle = !TM.t.run && TM.t.left === TM.t.dur;
    w.innerHTML = seg2 + '<div class="big-clock" id="tmTimer">' + fmtClock(TM.t.left) + '</div><div class="bar tm-bar"><i id="tmProg"></i></div>' +
      (idle ? '<div class="chips tm-presets">' + [1, 3, 5, 10, 15, 25, 30, 45, 60].map(m => '<button class="chip ' + (TM.t.dur === m * 60000 ? 'on' : '') + '" data-act="tm-preset" data-m="' + m + '">' + m + ' dk</button>').join('') + '</div>' +
        '<div class="tm-custom"><input class="input" type="number" min="0" inputmode="numeric" id="tmH" placeholder="sa"><input class="input" type="number" min="0" inputmode="numeric" id="tmM" placeholder="dk"><input class="input" type="number" min="0" inputmode="numeric" id="tmS" placeholder="sn"><button class="btn" data-act="tm-set">Ayarla</button></div>' : '') +
      '<div class="tool-actions"><button class="btn primary" data-act="tm-toggle">' + (TM.t.run ? 'Duraklat' : (idle ? 'Başlat' : 'Devam')) + '</button><button class="btn" data-act="tm-reset">Sıfırla</button></div>' +
      '<p class="muted sm center">Süre dolunca ses ve titreşim verir. Uygulama açık kalmalı; çalışırken ekran kapanmaz.</p>';
  } else {
    w.innerHTML = seg2 + '<div class="big-clock" id="tmSw">' + fmtSw(TM.sw.acc + (TM.sw.run ? Date.now() - TM.sw.start : 0)) + '</div>' +
      '<div class="tool-actions"><button class="btn primary" data-act="sw-toggle">' + (TM.sw.run ? 'Durdur' : (TM.sw.acc ? 'Devam' : 'Başlat')) + '</button><button class="btn" data-act="sw-lap" ' + (TM.sw.run ? '' : 'disabled') + '>Tur</button><button class="btn" data-act="sw-reset">Sıfırla</button></div>' +
      (TM.sw.laps.length ? '<div class="laps">' + TM.sw.laps.map((l, i) => '<div><span>Tur ' + (TM.sw.laps.length - i) + '</span><b>' + fmtSw(l.split) + '</b><span class="muted">' + fmtSw(l.total) + '</span></div>').join('') + '</div>' : '');
  }
  translateTree(w);
}
Object.assign(ACTIONS, {
  'tm-mode': el => { TM.mode = el.dataset.v; timerRender(); },
  'tm-preset': el => { if (TM.t.run) return; TM.t.dur = TM.t.left = +el.dataset.m * 60000; timerRender(); },
  'tm-set': () => { const ms = ((+$('#tmH').value || 0) * 3600 + (+$('#tmM').value || 0) * 60 + (+$('#tmS').value || 0)) * 1000; if (ms > 0) { TM.t.dur = TM.t.left = ms; timerRender(); } },
  'tm-toggle': () => { unlockAudio(); if (TM.t.run) { TM.t.run = false; TM.t.left = TM.t.end - Date.now(); keepAwake(PM.run); } else { if (TM.t.left <= 0) TM.t.left = TM.t.dur; TM.t.end = Date.now() + TM.t.left; TM.t.run = true; keepAwake(true); tmStartLoop(); } timerRender(); },
  'tm-reset': () => { TM.t.run = false; TM.t.left = TM.t.dur; keepAwake(PM.run); timerRender(); },
  'sw-toggle': () => { if (TM.sw.run) { TM.sw.acc += Date.now() - TM.sw.start; TM.sw.run = false; } else { TM.sw.start = Date.now(); TM.sw.run = true; tmStartLoop(); } timerRender(); },
  'sw-lap': () => { const total = TM.sw.acc + (Date.now() - TM.sw.start); const prevT = TM.sw.laps.length ? TM.sw.laps[0].total : 0; TM.sw.laps.unshift({ total, split: total - prevT }); timerRender(); },
  'sw-reset': () => { TM.sw = { start: 0, acc: 0, run: false, laps: [] }; timerRender(); }
});

/* ===================== Odak sayacı (Pomodoro) ===================== */
const PM = Object.assign({ phase: 'work', left: 0, end: 0, run: false, round: 0, task: '' }, { cfg: { work: 25, short: 5, long: 15, every: 4 } });
const pmDur = ph => (PM.cfg[ph] || 25) * 60000;
PM.left = pmDur('work');
function pmToday() { const d = tdGet('pomoLog', {}); return d[today()] || 0; }
function pmTick() {
  if (!PM.run) return;
  PM.left = PM.end - Date.now();
  if (PM.left <= 0) {
    beep(4, PM.phase === 'work' ? 660 : 990);
    if (PM.phase === 'work') {
      PM.round++; const log = tdGet('pomoLog', {}); log[today()] = (log[today()] || 0) + 1; Object.keys(log).sort().slice(0, -400).forEach(k => delete log[k]); tdSet('pomoLog', log);
      PM.phase = PM.round % (PM.cfg.every || 4) === 0 ? 'long' : 'short'; toast(tr('Odak tamam, mola zamanı'));
    } else { PM.phase = 'work'; toast(tr('Mola bitti, odaklanma zamanı')); }
    PM.left = pmDur(PM.phase); PM.end = Date.now() + PM.left;
  }
  const c = $('#pmClock'); if (c) c.innerHTML = fmtClock(PM.left);
  const p = $('#pmPhase'); if (p) p.textContent = tr(PM_LABEL[PM.phase]);
  const r = $('#pmRing'); if (r) r.style.setProperty('--p', (100 - PM.left / pmDur(PM.phase) * 100) + '%');
}
let pmCfgT = null;
const PM_LABEL = { work: 'Odak', short: 'Kısa mola', long: 'Uzun mola' };
function openPomo() { if (!PM.run) { PM.cfg = Object.assign({ work: 25, short: 5, long: 15, every: 4 }, tdGet('pomoCfg', {})); PM.left = pmDur(PM.phase); } toolSheet(T_('Odak sayacı'), '<div id="pmWrap"></div>'); pomoRender(); }
function pomoRender() {
  const w = $('#pmWrap'); if (!w) return;
  const tasks = list('task').filter(t => !t.done).sort(taskSort).slice(0, 30);
  w.innerHTML = '<div class="pm-ring ' + PM.phase + '" id="pmRing" style="--p:' + (100 - PM.left / pmDur(PM.phase) * 100) + '%"><div><div class="pm-phase" id="pmPhase">' + PM_LABEL[PM.phase] + '</div><div class="big-clock" id="pmClock">' + fmtClock(PM.left) + '</div><div class="muted sm"><span>Bugün</span> ' + pmToday() + ' <span>odak</span></div></div></div>' +
    '<div class="tool-actions"><button class="btn primary" data-act="pm-toggle">' + (PM.run ? 'Duraklat' : 'Başlat') + '</button><button class="btn" data-act="pm-skip">Atla</button><button class="btn" data-act="pm-reset">Sıfırla</button></div>' +
    (tasks.length ? '<label class="field"><span>Neye odaklanıyorsun? (isteğe bağlı)</span><select class="input" id="pmTask"><option value="">—</option>' + tasks.map(t => '<option value="' + t.id + '" ' + (PM.task === t.id ? 'selected' : '') + '>' + esc(t.title) + '</option>').join('') + '</select></label>' : '') +
    '<div class="field"><span>Süreler (dakika)</span><div class="pm-cfg"><label><input class="input" type="number" min="1" id="pmW" value="' + PM.cfg.work + '"><small>Odak</small></label><label><input class="input" type="number" min="1" id="pmS" value="' + PM.cfg.short + '"><small>Kısa mola</small></label><label><input class="input" type="number" min="1" id="pmL" value="' + PM.cfg.long + '"><small>Uzun mola</small></label><label><input class="input" type="number" min="1" id="pmE" value="' + PM.cfg.every + '"><small>Uzun mola her</small></label></div></div>';
  translateTree(w);
}
Object.assign(ACTIONS, {
  'pm-toggle': () => { unlockAudio(); if (PM.run) { PM.run = false; PM.left = PM.end - Date.now(); keepAwake(TM.t.run); } else { PM.end = Date.now() + PM.left; PM.run = true; keepAwake(true); tmStartLoop(); } pomoRender(); },
  'pm-skip': () => { if (PM.phase === 'work') { PM.phase = 'short'; } else PM.phase = 'work'; PM.left = pmDur(PM.phase); if (PM.run) PM.end = Date.now() + PM.left; pomoRender(); },
  'pm-reset': () => { PM.run = false; PM.phase = 'work'; PM.round = 0; PM.left = pmDur('work'); keepAwake(TM.t.run); pomoRender(); }
});

/* ===================== Kredi ve taksit ===================== */
function openLoan() {
  const c = tdGet('loan', { amount: 100000, rate: 3.5, months: 12, kind: 'monthly' });
  toolSheet(T_('Kredi ve taksit'), '<div class="loan"><label class="field"><span>Kredi tutarı (₺)</span><input class="input" type="text" inputmode="decimal" id="lnA" value="' + numIn(c.amount) + '" autocomplete="off"></label>' +
    '<div class="field-row"><label class="field"><span>Faiz oranı (%)</span><input class="input" type="text" inputmode="decimal" id="lnR" value="' + numIn(c.rate) + '" autocomplete="off"></label><label class="field"><span>Vade (ay)</span><input class="input" type="number" inputmode="numeric" id="lnM" value="' + c.months + '"></label></div>' +
    '<div class="field"><span>Faiz türü</span>' + seg('lnKind', [['monthly', 'Aylık'], ['yearly', 'Yıllık']], c.kind) + '</div>' +
    '<div id="lnOut"></div><p class="muted sm">Vergi ve masraflar (BSMV, KKDF, dosya ücreti) dahil değildir; bankanın teklifiyle karşılaştırmak için yaklaşık hesaptır.</p></div>');
  loanCalc();
}
let loanT = null;
function loanCalc() {
  const A = numTR($('#lnA') && $('#lnA').value) || 0, R = numTR($('#lnR').value) || 0, M = parseInt($('#lnM').value, 10) || 0;
  const kind = segVal('lnKind') || 'monthly'; clearTimeout(loanT); loanT = setTimeout(() => tdSet('loan', { amount: A, rate: R, months: M, kind }), 800);
  const out = $('#lnOut'); if (!out) return;
  if (!(A > 0 && M > 0)) { out.innerHTML = ''; return; }
  const r = kind === 'monthly' ? R / 100 : R / 100 / 12;
  const pmt = r ? A * r / (1 - Math.pow(1 + r, -M)) : A / M;
  const total = pmt * M; let bal = A; const rows = [];
  for (let i = 1; i <= M; i++) { const it = bal * r, pr = pmt - it; bal -= pr; rows.push([i, pmt, pr, it, Math.max(0, bal)]); }
  const tl = n => fmtNum(Math.round(n * 100) / 100) + ' ₺';
  out.innerHTML = '<div class="loan-sum"><div><span>Aylık taksit</span><b>' + tl(pmt) + '</b></div><div><span>Toplam ödeme</span><b>' + tl(total) + '</b></div><div><span>Toplam faiz</span><b>' + tl(total - A) + '</b></div></div>' +
    '<details class="loan-tbl"><summary>Ödeme planı</summary><table><thead><tr><th>Ay</th><th>Taksit</th><th>Anapara</th><th>Faiz</th><th>Kalan</th></tr></thead><tbody>' + rows.map(x => '<tr><td>' + x[0] + '</td><td>' + fmtNum(Math.round(x[1])) + '</td><td>' + fmtNum(Math.round(x[2])) + '</td><td>' + fmtNum(Math.round(x[3])) + '</td><td>' + fmtNum(Math.round(x[4])) + '</td></tr>').join('') + '</tbody></table></details>';
  translateTree(out);
}

/* ===================== Tarih hesabı ===================== */
function openDates() {
  const t0 = today();
  toolSheet(T_('Tarih hesabı'), '<div class="dates"><div class="section-title first"><span>İki tarih arası</span></div>' +
    '<div class="field-row"><label class="field"><span>Başlangıç</span><input type="date" class="input" id="dtA" value="' + t0 + '"></label><label class="field"><span>Bitiş</span><input type="date" class="input" id="dtB" value="' + addDays(t0, 30) + '"></label></div><div class="calc-out" id="dtOut1"></div>' +
    '<div class="section-title"><span>Tarihe gün ekle / çıkar</span></div>' +
    '<div class="field-row"><label class="field"><span>Tarih</span><input type="date" class="input" id="dtC" value="' + t0 + '"></label><label class="field"><span>Gün (eksi de olur)</span><input type="number" class="input" inputmode="numeric" id="dtN" value="90"></label></div><div class="calc-out" id="dtOut2"></div></div>');
  datesCalc();
}
function datesCalc() {
  const a = $('#dtA') && $('#dtA').value, b = $('#dtB').value, c = $('#dtC').value, n = parseInt($('#dtN').value, 10) || 0;
  const o1 = $('#dtOut1'), o2 = $('#dtOut2');
  if (a && b) {
    const d = daysBetween(a, b); let work = 0; const s = d >= 0 ? a : b, e = d >= 0 ? b : a;
    for (let x = s; x < e; x = addDays(x, 1)) if (dow(x) < 5) work++;
    const A = parseYmd(s), B = parseYmd(e); let months = (B.getFullYear() - A.getFullYear()) * 12 + B.getMonth() - A.getMonth(); if (B.getDate() < A.getDate()) months--;
    const rest = daysBetween(ymd(new Date(A.getFullYear(), A.getMonth() + months, A.getDate())), e);
    o1.innerHTML = '<b>' + Math.abs(d) + '</b> <span>gün</span> · ' + Math.floor(Math.abs(d) / 7) + ' <span>hafta</span> ' + (Math.abs(d) % 7) + ' <span>gün</span><br><span class="muted">' + months + ' <span>ay</span> ' + rest + ' <span>gün</span> · ' + work + ' <span>iş günü (Pzt–Cum)</span></span>';
  }
  if (c) { const r = addDays(c, n); o2.innerHTML = '<b>' + fmtLong(r) + ' ' + parseYmd(r).getFullYear() + '</b>'; }
  translateTree(o1); translateTree(o2);
}

/* ===================== Birim çevirici ===================== */
const UNITS = {
  length: { name: 'Uzunluk', u: { mm: ['Milimetre', 0.001], cm: ['Santimetre', 0.01], m: ['Metre', 1], km: ['Kilometre', 1000], in: ['İnç', 0.0254], ft: ['Ayak (ft)', 0.3048], yd: ['Yarda', 0.9144], mi: ['Mil', 1609.344] } },
  weight: { name: 'Ağırlık', u: { g: ['Gram', 0.001], kg: ['Kilogram', 1], t: ['Ton', 1000], oz: ['Ons (oz)', 0.0283495], lb: ['Libre (lb)', 0.453592] } },
  temp: { name: 'Sıcaklık', u: { c: ['Santigrat (°C)'], f: ['Fahrenhayt (°F)'], k: ['Kelvin (K)'] } },
  volume: { name: 'Hacim', u: { ml: ['Mililitre', 0.001], l: ['Litre', 1], m3: ['Metreküp', 1000], cup: ['Su bardağı (200 ml)', 0.2], gal: ['Galon (ABD)', 3.78541], floz: ['Sıvı ons (ABD)', 0.0295735] } },
  area: { name: 'Alan', u: { m2: ['Metrekare', 1], km2: ['Kilometrekare', 1e6], donum: ['Dönüm', 1000], ha: ['Hektar', 10000], ft2: ['Ayakkare', 0.092903], acre: ['Akre', 4046.86] } },
  speed: { name: 'Hız', u: { kmh: ['km/sa', 1 / 3.6], ms: ['m/sn', 1], mph: ['mil/sa', 0.44704], kn: ['Knot', 0.514444] } },
  data: { name: 'Veri', u: { b: ['Bayt', 1], kb: ['Kilobayt', 1024], mb: ['Megabayt', 1048576], gb: ['Gigabayt', 1073741824], tb: ['Terabayt', 1099511627776] } },
  fx: { name: 'Döviz', u: {} },
  metal: { name: 'Değerli maden', u: {} },
  crypto: { name: 'Kripto', u: {} }
};
const FX_LIST = ['TRY', 'USD', 'EUR', 'GBP', 'CHF', 'JPY', 'SAR', 'AED', 'RUB', 'CNY'];
/* Değerli maden: kaynak ons fiyatı (XAU/XAG/XPT/XPD). Türk altınları has gram üzerinden hesaplanır (22 ayar = 0,9166);
   kuyumcu satış fiyatı işçilik ve makas nedeniyle biraz farklı olur. */
const OZ = 31.1034768;
const METALS = {
  GA: ['Gram altın (24 ayar)', 'XAU', OZ], A22: ['Gram altın (22 ayar)', 'XAU', OZ / 0.9166], CEYREK: ['Çeyrek altın', 'XAU', OZ / 1.6077], YARIM: ['Yarım altın', 'XAU', OZ / 3.2154],
  TAM: ['Tam altın', 'XAU', OZ / 6.4309], ATA: ['Cumhuriyet altını', 'XAU', OZ / 6.6142], XAU: ['Ons altın', 'XAU', 1],
  GG: ['Gram gümüş', 'XAG', OZ], XAG: ['Ons gümüş', 'XAG', 1], XPT: ['Ons platin', 'XPT', 1], XPD: ['Ons paladyum', 'XPD', 1]
};
const CRYPTO = { BTC: ['Bitcoin (BTC)', 'bitcoin'], ETH: ['Ethereum (ETH)', 'ethereum'], USDT: ['Tether (USDT)', 'tether'], BNB: ['BNB', 'binancecoin'], SOL: ['Solana (SOL)', 'solana'], XRP: ['XRP', 'ripple'], USDC: ['USD Coin (USDC)', 'usd-coin'], ADA: ['Cardano (ADA)', 'cardano'], DOGE: ['Dogecoin (DOGE)', 'dogecoin'], TRX: ['Tron (TRX)', 'tron'], AVAX: ['Avalanche (AVAX)', 'avalanche-2'], DOT: ['Polkadot (DOT)', 'polkadot'], LTC: ['Litecoin (LTC)', 'litecoin'], LINK: ['Chainlink (LINK)', 'chainlink'], TON: ['Toncoin (TON)', 'the-open-network'], SHIB: ['Shiba Inu (SHIB)', 'shiba-inu'] };
const RATE_CATS = { fx: 1, metal: 1, crypto: 1 };
const MONEY_BASE = ['TRY', 'USD', 'EUR'];
function fxRate(c) { // 1 EUR = ? birim
  const fx = lsj('pusula.fx', null); if (!fx) return 0; const R = fx.rates || {};
  if (c === 'EUR') return 1;
  if (METALS[c]) { const b = R[METALS[c][1]]; return b ? b * METALS[c][2] : 0; }
  return R[c] || 0;
}
const UV = { cat: 'length', from: 'm', to: 'km', val: '1' };
function openUnits() { toolSheet(T_('Birim çevirici'), '<div id="unWrap"></div>'); unitsRender(); if (RATE_CATS[UV.cat]) fxLoad(); }
function unitDefs(cat) {
  if (!RATE_CATS[cat]) return UNITS[cat].u; const o = {};
  if (cat === 'fx') FX_LIST.forEach(c => { o[c] = [c]; });
  if (cat === 'metal') { Object.keys(METALS).forEach(k => { o[k] = [METALS[k][0]]; }); MONEY_BASE.forEach(c => { o[c] = [c]; }); }
  if (cat === 'crypto') { Object.keys(CRYPTO).forEach(k => { o[k] = [CRYPTO[k][0]]; }); MONEY_BASE.forEach(c => { o[c] = [c]; }); }
  return o;
}
function unitsRender() {
  const w = $('#unWrap'); if (!w) return; const defs = unitDefs(UV.cat);
  if (!defs[UV.from]) UV.from = Object.keys(defs)[0]; if (!defs[UV.to]) UV.to = Object.keys(defs)[1];
  const sel = (id, cur) => '<select class="input" id="' + id + '">' + Object.keys(defs).map(k => '<option value="' + k + '" ' + (k === cur ? 'selected' : '') + '>' + esc(defs[k][0]) + '</option>').join('') + '</select>';
  w.innerHTML = '<div class="chips un-cats">' + Object.keys(UNITS).map(k => '<button class="chip ' + (UV.cat === k ? 'on' : '') + '" data-act="un-cat" data-k="' + k + '">' + UNITS[k].name + '</button>').join('') + '</div>' +
    '<label class="field"><span>Değer</span><input class="input big-num" type="text" inputmode="decimal" id="unVal" value="' + esc(UV.val) + '" autocomplete="off"></label>' +
    '<div class="un-pair">' + sel('unFrom', UV.from) + '<button class="icon-btn" data-act="un-swap" aria-label="Yer değiştir">' + icon('swap') + '</button>' + sel('unTo', UV.to) + '</div>' +
    '<div class="un-res" id="unRes"></div>' + (RATE_CATS[UV.cat] ? '<p class="muted sm" id="fxInfo"></p>' : '');
  translateTree(w); unitsCalc(); if (RATE_CATS[UV.cat]) fxInfo();
}
function unitsCalc() {
  const r = $('#unRes'); if (!r) return; const v = numTR(UV.val);
  if (isNaN(v)) { r.textContent = ''; return; }
  let out;
  if (UV.cat === 'temp') { const c = UV.from === 'c' ? v : UV.from === 'f' ? (v - 32) * 5 / 9 : v - 273.15; out = UV.to === 'c' ? c : UV.to === 'f' ? c * 9 / 5 + 32 : c + 273.15; }
  else if (RATE_CATS[UV.cat]) { const fx = lsj('pusula.fx', null); if (!fx) { r.textContent = fxErr ? tr('Kurlar alınamadı') : tr('Kurlar yükleniyor…'); return; } const toEur = fxRate; if (!toEur(UV.from) || !toEur(UV.to)) { r.textContent = fxBusy ? tr('Kurlar yükleniyor…') : tr('Bu para birimi için kur yok; Yenile’ye dokun.'); return; } out = v / toEur(UV.from) * toEur(UV.to); }
  else { const d = UNITS[UV.cat].u; out = v * d[UV.from][1] / d[UV.to][1]; }
  const ax = Math.abs(out); r.innerHTML = '<b>' + Number(out).toLocaleString(TR, { maximumFractionDigits: ax < 1 ? 6 : ax < 100 ? 4 : 2 }) + '</b> <span>' + esc(unitDefs(UV.cat)[UV.to][0]) + '</span>';
}
/* Kurlar: Avrupa Merkez Bankası (frankfurter, ~30 para birimi) + eksikler için açık kaynak günlük kur listesi (SAR, AED, RUB vb.).
   1.18'e kadar tek istekte ECB'nin yayınlamadığı birimler (SAR, AED, RUB) istendiği için servis hata dönüyor, kur hiç gelmiyordu. */
let fxBusy = false, fxErr = false;
async function fxGet(url) { const r = await fetch(url, { cache: 'no-store' }); if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); }
function fxInfo() { const fx = lsj('pusula.fx', null); const el = $('#fxInfo'); if (!el) return;
    const note = !fx ? '' : UV.cat === 'metal' ? Lx('Ons fiyatından has değer; kuyumcu fiyatı işçilik ve makas nedeniyle biraz farklı olur. Gün sonu fiyatı · ' + fx.date + '.', 'Pure-gold value from the ounce price; jewellers differ slightly. Daily close · ' + fx.date + '.')
      : UV.cat === 'crypto' ? Lx('Kripto fiyatı: ' + (fx.cAt ? new Date(fx.cAt).toLocaleTimeString(TR, { hour: '2-digit', minute: '2-digit' }) + ' · CoinGecko' : 'gün sonu · ' + fx.date) + '.', 'Crypto price: ' + (fx.cAt ? new Date(fx.cAt).toLocaleTimeString(TR, { hour: '2-digit', minute: '2-digit' }) + ' · CoinGecko' : 'daily close · ' + fx.date) + '.')
      : Lx('Kur tarihi: ' + fx.date + ' · ' + (fx.src || 'Avrupa Merkez Bankası') + '. İnternetsizken son kurlar kullanılır.', 'Rates from ' + fx.date + ' · ' + (fx.src || 'European Central Bank') + '. Last rates are used offline.');
    el.innerHTML = fxBusy ? esc(tr('Kurlar güncelleniyor…')) : fx ? esc(note) + ' <button class="link" data-act="fx-refresh">' + esc(tr('Yenile')) + '</button>'
      : esc(fxErr ? tr('Kurlar alınamadı. İnternetini kontrol edip tekrar dene.') : tr('Kurlar için internet gerekli.')) + ' <button class="link" data-act="fx-refresh">' + esc(tr('Tekrar dene')) + '</button>'; }
async function fxLoad(force) {
  const info = fxInfo;
  const fx = lsj('pusula.fx', null);
  const cryptoOld = UV.cat === 'crypto' && (!fx || !fx.cAt || Date.now() - fx.cAt > 10 * 60000); // kripto anlık değişir: 10 dk
  if (!force && !cryptoOld && fx && fx.at && Date.now() - fx.at < 6 * 3600000 && FX_LIST.concat(['XAU', 'BTC']).every(c => c === 'EUR' || (fx.rates || {})[c])) { info(); return; }
  if (!navigator.onLine || fxBusy) { info(); return; }
  fxBusy = true; fxErr = false; info(); unitsCalc();
  const [ecb, alt, cgk] = await Promise.allSettled([
    fxGet('https://api.frankfurter.dev/v1/latest?base=EUR').catch(() => fxGet('https://api.frankfurter.app/latest?from=EUR')),
    fxGet('https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/eur.json').catch(() => fxGet('https://latest.currency-api.pages.dev/v1/currencies/eur.json')),
    fxGet('https://api.coingecko.com/api/v3/simple/price?vs_currencies=eur&ids=' + Object.values(CRYPTO).map(x => x[1]).join(','))
  ]);
  const rates = {}; let date = '', src = [];
  if (alt.status === 'fulfilled' && alt.value && alt.value.eur) { Object.entries(alt.value.eur).forEach(([k, v]) => { if (typeof v === 'number' && v > 0) rates[k.toUpperCase()] = v; }); date = alt.value.date || date; src.push(tr('açık kur verisi')); }
  if (ecb.status === 'fulfilled' && ecb.value && ecb.value.rates) { Object.assign(rates, ecb.value.rates); date = ecb.value.date || date; src.unshift(tr('Avrupa Merkez Bankası')); }
  let cAt = 0; // kripto: CoinGecko anlık fiyat (yoksa günlük liste)
  if (cgk.status === 'fulfilled' && cgk.value) Object.keys(CRYPTO).forEach(k => { const p = (cgk.value[CRYPTO[k][1]] || {}).eur; if (p > 0) { rates[k] = 1 / p; cAt = Date.now(); } });
  fxBusy = false;
  if (Object.keys(rates).length) lsjw('pusula.fx', { date, rates, at: Date.now(), cAt, src: src.join(' + ') }); else fxErr = true;
  info(); unitsCalc();
}
Object.assign(ACTIONS, {
  'un-cat': el => { UV.cat = el.dataset.k; UV.from = ''; UV.to = ''; const d0 = { fx: 'USD', metal: 'GA', crypto: 'BTC' }[UV.cat]; if (d0) { UV.from = d0; UV.to = 'TRY'; } unitsRender(); if (RATE_CATS[UV.cat]) fxLoad(); },
  'un-swap': () => { const a = UV.from; UV.from = UV.to; UV.to = a; unitsRender(); },
  'fx-refresh': () => fxLoad(true)
});

/* ===================== Karar verici ===================== */
const DC = { mode: 'dice', dice: 1, last: '', list: null, min: 1, max: 100 };
function openDecide() { if (DC.list == null) DC.list = tdGet('decideList', ''); toolSheet(T_('Karar verici'), '<div id="dcWrap"></div>'); decideRender(); }
function decideRender() {
  const w = $('#dcWrap'); if (!w) return;
  const modes = [['dice', 'Zar'], ['coin', 'Yazı-tura'], ['list', 'Listeden seç'], ['num', 'Sayı']];
  let body = '';
  if (DC.mode === 'dice') body = '<div class="field"><span>Zar sayısı</span>' + seg('dcN', [[1, '1'], [2, '2'], [3, '3']], DC.dice) + '</div>';
  if (DC.mode === 'list') body = '<label class="field"><span>Seçenekler (her satıra bir tane)</span><textarea class="input" rows="5" id="dcList" placeholder="Pizza&#10;Döner&#10;Salata">' + esc(DC.list) + '</textarea></label>';
  if (DC.mode === 'num') body = '<div class="field-row"><label class="field"><span>En az</span><input class="input" type="number" id="dcMin" value="' + DC.min + '"></label><label class="field"><span>En çok</span><input class="input" type="number" id="dcMax" value="' + DC.max + '"></label></div>';
  w.innerHTML = '<div class="seg tool-seg">' + modes.map(m => '<button class="' + (DC.mode === m[0] ? 'on' : '') + '" data-act="dc-mode" data-v="' + m[0] + '">' + m[1] + '</button>').join('') + '</div>' + body +
    '<div class="dc-result u" id="dcRes">' + (DC.last || '?') + '</div><div class="tool-actions"><button class="btn primary" data-act="dc-go">' + (DC.mode === 'coin' ? 'At' : DC.mode === 'list' ? 'Seç' : DC.mode === 'dice' ? 'Zar at' : 'Üret') + '</button></div>';
  translateTree(w);
}
const rnd = n => { const a = new Uint32Array(1); crypto.getRandomValues(a); return a[0] % n; };
Object.assign(ACTIONS, {
  'dc-mode': el => { DC.mode = el.dataset.v; DC.last = ''; decideRender(); },
  'dc-go': () => {
    const res = $('#dcRes'); let v = '';
    if (DC.mode === 'dice') { DC.dice = +(segVal('dcN') || 1); const faces = ['⚀', '⚁', '⚂', '⚃', '⚄', '⚅']; const rolls = Array.from({ length: DC.dice }, () => rnd(6)); v = rolls.map(r => faces[r]).join(' ') + '<small>' + rolls.reduce((a, r) => a + r + 1, 0) + '</small>'; }
    if (DC.mode === 'coin') v = rnd(2) ? Lx('Yazı', 'Tails') : Lx('Tura', 'Heads');
    if (DC.mode === 'list') { DC.list = $('#dcList').value; if (DC.list !== tdGet('decideList', '')) tdSet('decideList', DC.list); const opts = DC.list.split('\n').map(x => x.trim()).filter(Boolean); if (!opts.length) return toast(tr('Önce seçenek yaz')); v = esc(opts[rnd(opts.length)]); }
    if (DC.mode === 'num') { DC.min = parseInt($('#dcMin').value, 10) || 0; DC.max = parseInt($('#dcMax').value, 10) || 0; const lo = Math.min(DC.min, DC.max), hi = Math.max(DC.min, DC.max); v = String(lo + rnd(hi - lo + 1)); }
    DC.last = v; res.classList.remove('pop'); void res.offsetWidth; res.innerHTML = v; res.classList.add('pop');
    if (navigator.vibrate) navigator.vibrate(30);
  }
});

/* araç girdileri */
document.addEventListener('input', e => {
  const id = e.target.id || '';
  if (/^ln[ARM]$/.test(id)) loanCalc();
  else if (/^dt[ABCN]$/.test(id)) datesCalc();
  else if (id === 'unVal') { UV.val = e.target.value; unitsCalc(); }
  else if (/^pm[WSLE]$/.test(id)) { const v = Math.max(1, parseInt(e.target.value, 10) || 1); PM.cfg[{ pmW: 'work', pmS: 'short', pmL: 'long', pmE: 'every' }[id]] = v; clearTimeout(pmCfgT); pmCfgT = setTimeout(() => tdSet('pomoCfg', PM.cfg), 600); if (!PM.run) { PM.left = pmDur(PM.phase); const c = $('#pmClock'); if (c) c.innerHTML = fmtClock(PM.left); } }
});
document.addEventListener('change', e => {
  const id = e.target.id || '';
  if (id === 'unFrom' || id === 'unTo') { UV[id === 'unFrom' ? 'from' : 'to'] = e.target.value; unitsCalc(); }
  else if (id === 'pmTask') PM.task = e.target.value;
});
document.addEventListener('click', e => { const b = e.target.closest('.seg[data-name=lnKind] button'); if (b) setTimeout(loanCalc, 0); });

/* ===================== Oyun istatistikleri (ortak) =====================
   1.25: oyunlar sıfırlandı; yeni kayıtlar 'g2.' ön ekiyle tutulur (eski 'gs.*', 'mines', 'sudoku', 'word.*', 'bkbi.*', 'nono', 'g2048' ilk eşitlemeden sonra silinir).
   Her oyunun zorluk seviyeleri var; istatistik seviye başına tutulur. */
const G_NS = 'g2.';
const GDEF = {
  mines: { name: 'Mayın tarlası', unit: 'time', lv: [['easy', 'Kolay', '9×9 · 10 mayın'], ['mid', 'Orta', '12×12 · 24 mayın'], ['hard', 'Zor', '16×16 · 40 mayın'], ['expert', 'Uzman', '16×16 · 56 mayın']], def: 'easy' },
  sudoku: { name: 'Sudoku', unit: 'time', lv: [['easy', 'Kolay', 'Bol ipucu, hatalar kırmızı'], ['mid', 'Orta', 'Hatalar kırmızı'], ['hard', 'Zor', 'Hatalar gösterilmez'], ['expert', 'Uzman', 'En az ipucu, yardım yok']], def: 'easy' },
  wordtr: { name: 'Kelime', unit: 'tries', lv: [['easy', 'Kolay', '7 hak'], ['normal', 'Normal', '6 hak'], ['hard', 'Zor', '6 hak · bulunan harfleri kullanmak zorunlu'], ['expert', 'Uzman', '5 hak · bulunan harfleri kullanmak zorunlu']], def: 'normal' },
  worden: { name: 'Wordle', unit: 'tries', lv: [['easy', 'Kolay', '7 hak'], ['normal', 'Normal', '6 hak'], ['hard', 'Zor', '6 hak · bulunan harfleri kullanmak zorunlu'], ['expert', 'Uzman', '5 hak · bulunan harfleri kullanmak zorunlu']], def: 'normal' },
  bkbi: { name: 'Bir Kelime Bir İşlem', unit: 'score', lv: [['easy', 'Kolay', '9 harf + joker · 90 sn · küçük hedef'], ['normal', 'Normal', '8 harf + joker · 60 sn'], ['hard', 'Zor', '8 harf, jokersiz · 45 sn · büyük hedef']], def: 'normal' },
  nono: { name: 'Nonogram', unit: 'time', lv: [['easy', 'Kolay', '5×5'], ['mid', 'Orta', '10×10'], ['hard', 'Zor', '15×15'], ['expert', 'Uzman', '20×20 · ipucu ve kontrol yok']], def: 'mid' }
};
const gCfg = () => tdGet(G_NS + 'cfg', {});
const gLv = g => { const v = gCfg()[g]; return GDEF[g].lv.some(x => x[0] === v) ? v : GDEF[g].def; };
const gLvSet = (g, lv) => { const c = gCfg(); if (c[g] === lv) return; c[g] = lv; tdSet(G_NS + 'cfg', c); };
const gLvName = (g, lv) => tr((GDEF[g].lv.find(x => x[0] === lv) || [0, lv])[1]);
const gBlank = () => ({ played: 0, won: 0, best: null, sum: 0, n: 0, streak: 0, maxStreak: 0, dist: {}, hist: [] });
const gS = (g, lv) => Object.assign(gBlank(), tdGet(G_NS + 'st.' + g + '.' + lv, null) || {});
/* sonuç kaydet: r = { won, v (süre sn / deneme / puan), noBest, x: ek bilgi } → { s, rec: yeni rekor mu } */
function gRec(g, lv, r) {
  const s = gS(g, lv), lowBetter = GDEF[g].unit !== 'score'; let rec = false;
  s.played++;
  if (r.won) {
    s.won++; s.streak++; s.maxStreak = Math.max(s.maxStreak, s.streak);
    if (r.v != null) {
      s.sum += r.v; s.n++; if (GDEF[g].unit === 'tries') s.dist[r.v] = (s.dist[r.v] || 0) + 1;
      const prev = s.best; if (!r.noBest && (prev == null || (lowBetter ? r.v < prev : r.v > prev))) { s.best = r.v; rec = prev != null; }
    }
  } else s.streak = 0;
  s.hist.push(Object.assign({ t: Date.now(), won: !!r.won, v: r.v == null ? null : r.v }, r.x || {})); s.hist = s.hist.slice(-60);
  tdSet(G_NS + 'st.' + g + '.' + lv, s);
  if (rec) setTimeout(() => toast('🏆 ' + Lx('Yeni rekor: ', 'New record: ') + gFmt(g, s.best) + ' · ' + gLvName(g, lv)), 600);
  return { s, rec };
}
function gFmt(g, v) {
  if (v == null) return '—'; const u = GDEF[g].unit;
  return u === 'time' ? fmtClock(v * 1000) : u === 'tries' ? Lx(v + '. denemede', 'in ' + v) : Lx(v + ' puan', v + ' pts');
}
/* seviye seçici: her seviye adı + kısa açıklama */
function gLvBar(g, cur, act, locked) {
  const L = GDEF[g].lv, d = L.find(x => x[0] === cur) || L[0];
  return '<div class="seg tool-seg g-lv">' + L.map(x => '<button class="' + (x[0] === cur ? 'on' : '') + '" data-act="' + act + '" data-v="' + x[0] + '"' + (locked && x[0] !== cur ? ' disabled' : '') + '>' + tr(x[1]) + '</button>').join('') + '</div>' +
    '<p class="muted sm g-lv-d">' + esc(tr(d[2])) + (locked ? ' · ' + esc(tr('oyun bitince değiştirebilirsin')) : '') + '</p>';
}
/* ayrıntılı istatistik paneli */
function gPanel(g, lv) {
  const s = gS(g, lv), D = GDEF[g], u = D.unit, pct = s.played ? Math.round(s.won / s.played * 100) : 0;
  const avg = s.n ? (u === 'tries' ? Math.round(s.sum / s.n * 10) / 10 : Math.round(s.sum / s.n)) : null;
  const tiles = u === 'score'
    ? [[tr('Oynanan gün'), s.played], [tr('En iyi'), s.best == null ? '—' : s.best], [tr('Ortalama'), avg == null ? '—' : avg], [tr('Son'), s.hist.length ? s.hist[s.hist.length - 1].v : '—']]
    : [[tr('Oyun'), s.played], [tr('Kazanma'), '%' + pct], [tr('En iyi'), u === 'time' ? (s.best == null ? '—' : fmtClock(s.best * 1000)) : (s.best == null ? '—' : s.best + '/' + wTries(lv))], [tr('Ortalama'), avg == null ? '—' : u === 'time' ? fmtClock(avg * 1000) : avg], [tr('Seri'), s.streak], [tr('En uzun seri'), s.maxStreak]];
  let h = '<div class="g-stats g2"><div class="g-sh"><b>' + tr('İstatistikler') + '</b><span class="muted sm">' + gLvName(g, lv) + '</span></div><div class="g-tiles' + (tiles.length === 4 ? ' n4' : '') + '">' + tiles.map(t => '<div><b>' + t[1] + '</b><span>' + t[0] + '</span></div>').join('') + '</div>';
  const last = s.hist.slice(-20);
  if (last.length >= 2) { // son oyunlar grafiği: süre/deneme için kısa çubuk daha iyi, puanda uzun
    const vals = last.filter(x => x.won && x.v != null).map(x => x.v), mx = Math.max(1, ...vals);
    h += '<div class="g-chart" aria-label="' + esc(tr('Son oyunlar')) + '">' + last.map(x => { const ok = x.won && x.v != null; const ht = ok ? Math.max(8, Math.round(x.v / mx * 100)) : 100; return '<i class="' + (ok ? (s.best != null && x.v === s.best ? 'best' : '') : 'lost') + '" style="height:' + ht + '%" title="' + esc(shortDate(x.t) + ' · ' + (ok ? gFmt(g, x.v) : tr('kaybedildi'))) + '"></i>'; }).join('') + '</div><div class="g-chart-l muted sm"><span>' + Lx('Son ' + last.length + ' oyun', 'Last ' + last.length + ' games') + '</span><span>' + (u === 'score' ? tr('uzun = iyi') : tr('kısa = iyi')) + ' · <span class="lost-k">■</span> ' + tr('kayıp') + '</span></div>';
  }
  if (u === 'tries' && s.won) { const T = wTries(lv), mx = Math.max(1, ...Object.values(s.dist)); h += '<div class="w-dist">' + Array.from({ length: T }, (_, i) => { const n = s.dist[i + 1] || 0; return '<div><span>' + (i + 1) + '</span><i style="width:' + Math.max(6, n / mx * 100) + '%">' + n + '</i></div>'; }).join('') + '</div>'; }
  // tüm seviyeler
  const rows = D.lv.map(x => { const t = gS(g, x[0]); return t.played ? '<div class="g-lvrow ' + (x[0] === lv ? 'on' : '') + '"><span>' + tr(x[1]) + '</span><span>' + t.played + '</span><span>' + (u === 'score' ? (t.n ? Math.round(t.sum / t.n) : '—') : '%' + Math.round(t.won / t.played * 100)) + '</span><b>' + (u === 'tries' ? (t.best == null ? '—' : t.best + '/' + wTries(x[0])) : u === 'time' ? (t.best == null ? '—' : fmtClock(t.best * 1000)) : (t.best == null ? '—' : t.best)) + '</b></div>' : ''; }).join('');
  if (rows) h += '<div class="g-lvtab"><div class="g-lvrow head"><span>' + tr('Seviye') + '</span><span>' + tr(u === 'score' ? 'Gün' : 'Oyun') + '</span><span>' + tr(u === 'score' ? 'Ort.' : 'Kazanma') + '</span><span>' + tr('Rekor') + '</span></div>' + rows + '</div>';
  if (s.hist.length) h += '<details class="g-hist"><summary>' + tr('Son oyunlar') + '</summary><div>' + s.hist.slice().reverse().slice(0, 20).map(x => '<div class="gh-row"><span>' + shortDate(x.t) + '</span><b>' + (x.won ? (x.v != null ? gFmt(g, x.v) : '✓') : (x.gave ? tr('pes edildi') : '✗')) + '</b><span class="muted">' + esc(x.note || '') + '</span></div>').join('') + '</div></details>';
  return h + '<button class="link danger" data-act="g-clear" data-g="' + g + '" data-lv="' + lv + '">' + tr('Bu seviyenin istatistiklerini sıfırla') + '</button></div>';
}
/* Oyunlar sekmesindeki kutucuk için kısa özet */
function gTileInfo(g) {
  if (!GDEF[g]) return ''; let pl = 0, bestTxt = '';
  GDEF[g].lv.slice().reverse().forEach(x => { const s = gS(g, x[0]); pl += s.played; if (!bestTxt && s.best != null) bestTxt = (GDEF[g].unit === 'time' ? fmtClock(s.best * 1000) : GDEF[g].unit === 'tries' ? s.best + '/' + wTries(x[0]) : s.best) + ' · ' + tr(x[1]); });
  return pl ? '<span class="tt-rec">' + (bestTxt ? '🏆 ' + esc(bestTxt) + ' · ' : '') + Lx(pl + ' oyun', pl + ' played') + '</span>' : '';
}
const shortDate = t => new Date(t).toLocaleDateString(TR, { day: 'numeric', month: 'short' });
const gRerender = g => ({ mines: minesRender, sudoku: sudokuRender, wordtr: wordRender, worden: wordRender, bkbi: () => typeof bkRender === 'function' && bkRender(), nono: () => typeof nnRender === 'function' && nnRender() })[g]();
Object.assign(ACTIONS, {
  'g-clear': el => {
    const g = el.dataset.g, lv = el.dataset.lv; if (!ask(Lx(GDEF[g].name + ' · ' + gLvName(g, lv) + ' istatistikleri sıfırlansın mı?', 'Reset ' + GDEF[g].name + ' · ' + gLvName(g, lv) + ' stats?'))) return;
    tdDelPrefix(G_NS + 'st.' + g + '.' + lv); toast(tr('İstatistikler sıfırlandı')); gRerender(g);
  }
});
/* 1.25 sıfırlama: eski oyun kayıtlarını bir kez sil (ilk Drive eşitlemesinden sonra, cihaz başına) */
function gResetOld() {
  try { if (localStorage.getItem('pusula.gReset125')) return; } catch (e) { return; }
  if (!dataReady()) return;
  const old = k => k === 'g2048' || k === 'mines' || k === 'sudoku' || k === 'nono' || /^(gs|word|bkbi)\./.test(k);
  S.items.forEach(it => { if (it.type === 'tooldata' && !it.deleted && old(String(it.key))) remove(it, { silent: true }); });
  try { Object.keys(localStorage).filter(k => /^pusula\.gs\./.test(k)).forEach(k => localStorage.removeItem(k)); localStorage.setItem('pusula.gReset125', '1'); } catch (e) { /* yok */ }
}
setInterval(gResetOld, 20000); setTimeout(gResetOld, 4000);

/* ===================== Mayın tarlası ===================== */
const MS_LV = { easy: [9, 9, 10, 'Kolay'], mid: [12, 12, 24, 'Orta'], hard: [16, 16, 40, 'Zor'], expert: [16, 16, 56, 'Uzman'] };
let MS = null;
function msNew(lv) { const L = MS_LV[lv]; MS = { lv, w: L[0], h: L[1], n: L[2], cells: Array(L[0] * L[1]).fill(0).map(() => ({ m: 0, o: 0, f: 0, c: 0 })), started: 0, ended: 0, dead: false, won: false, flagMode: false, first: true }; }
function msNearF(i) { const W = MS.w, H = MS.h, out = []; const x = i % W, y = Math.floor(i / W); for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) { if (!dx && !dy) continue; const nx = x + dx, ny = y + dy; if (nx >= 0 && ny >= 0 && nx < W && ny < H) out.push(ny * W + nx); } return out; }
function msSave(now) { const snap = Object.assign({}, MS, { near: null, el: MS.started && !MS.ended ? Date.now() - MS.started : 0 }); playSave(G_NS + 'mines', snap, now); }
function msPlace(safe) {
  const W = MS.w, H = MS.h, near = msNearF;
  MS.near = near; const ban = new Set([safe].concat(near(safe))); let k = 0;
  while (k < MS.n) { const i = rnd(W * H); if (ban.has(i) || MS.cells[i].m) continue; MS.cells[i].m = 1; k++; }
  MS.cells.forEach((c, i) => { c.c = near(i).filter(j => MS.cells[j].m).length; });
}
function msOpen(i) {
  const c = MS.cells[i]; if (c.o || c.f || MS.ended) return;
  if (MS.first) { msPlace(i); MS.first = false; MS.started = Date.now(); msTimer(); }
  if (c.m) { c.o = 1; MS.dead = true; MS.ended = Date.now(); MS.cells.forEach(x => { if (x.m) x.o = 1; }); msEnd(false); return; }
  const st = [i]; while (st.length) { const j = st.pop(); const x = MS.cells[j]; if (x.o || x.f) continue; x.o = 1; if (!x.c) MS.near(j).forEach(k => { if (!MS.cells[k].o) st.push(k); }); }
  if (MS.cells.every(x => x.m || x.o)) { MS.won = true; MS.ended = Date.now(); MS.cells.forEach(x => { if (x.m) x.f = 1; }); msEnd(true); }
}
function msEnd(won) {
  const secs = Math.max(1, Math.round((MS.ended - MS.started) / 1000));
  gRec('mines', MS.lv, { won, v: won ? secs : null });
  toast(won ? Lx('Kazandın! ' + fmtClock(secs * 1000), 'You won! ' + fmtClock(secs * 1000)) : tr('Mayına bastın'));
  if (navigator.vibrate) navigator.vibrate(won ? [60, 60, 60] : 300);
}
let msIv = null;
function msTimer() { clearInterval(msIv); msIv = setInterval(() => { const t = $('#msTime'); if (!t || MS.ended) { clearInterval(msIv); return; } t.textContent = Math.floor((Date.now() - MS.started) / 1000); }, 500); }
function openMines() {
  const t = tdGet(G_NS + 'mines', null);
  if (t && t.cells && MS_LV[t.lv]) { MS = t; MS.near = msNearF; if (MS.started && !MS.ended) { MS.started = Date.now() - (t.el || 0); msTimer(); } }
  if (!MS) msNew(gLv('mines'));
  toolSheet(T_('Mayın tarlası'), '<div id="msWrap"></div>', () => msSave(true)); minesRender();
}
function minesRender() {
  const w = $('#msWrap'); if (!w) return; msSave();
  const flags = MS.cells.filter(c => c.f).length;
  w.innerHTML = gLvBar('mines', MS.lv, 'ms-lv') +
    '<div class="g-top"><div class="g-score"><span>Mayın</span><b>' + (MS.n - flags) + '</b></div><div class="g-score"><span>Süre</span><b id="msTime">' + (MS.started ? Math.floor(((MS.ended || Date.now()) - MS.started) / 1000) : 0) + '</b></div>' +
    '<button class="btn ' + (MS.flagMode ? 'primary' : '') + '" data-act="ms-flag">' + icon('flag', 'sm') + ' <span>Bayrak</span></button><button class="btn" data-act="ms-new">Yeni</button></div>' +
    '<div class="ms ' + (MS.w > 12 ? 'wide' : '') + '" id="msBoard" style="grid-template-columns:repeat(' + MS.w + ',1fr)">' + MS.cells.map((c, i) => '<button class="mc ' + (c.o ? 'o ' : '') + (c.o && c.m ? 'boom ' : '') + (c.f ? 'fl ' : '') + (c.o && c.c ? 'n' + c.c : '') + '" data-act="ms-cell" data-i="' + i + '">' + (c.f && !c.o ? '⚑' : c.o ? (c.m ? '✹' : (c.c || '')) : '') + '</button>').join('') + '</div>' +
    '<p class="muted sm center">Açmak için dokun. Bayrak koymak için basılı tut ya da “Bayrak” modunu aç.</p>' +
    gPanel('mines', MS.lv);
  translateTree(w); msBindLong();
}
let msLongAt = 0, msTmr = null;
function msBindLong() { /* belge düzeyinde bağlı (aşağıda) */ }
document.addEventListener('pointerdown', e => { const c = e.target.closest && e.target.closest('.ms .mc'); if (!c) return; clearTimeout(msTmr); msTmr = setTimeout(() => { msLongAt = Date.now(); msFlag(+c.dataset.i); if (navigator.vibrate) navigator.vibrate(25); }, 420); });
['pointerup', 'pointercancel', 'pointerleave'].forEach(ev => document.addEventListener(ev, () => clearTimeout(msTmr), true));
document.addEventListener('contextmenu', e => { if (e.target.closest && e.target.closest('.ms')) e.preventDefault(); });
function msFlag(i) { const c = MS.cells[i]; if (c.o || MS.ended) return; c.f = c.f ? 0 : 1; minesRender(); }
Object.assign(ACTIONS, {
  'ms-cell': el => { if (Date.now() - msLongAt < 700) return; const i = +el.dataset.i; if (MS.flagMode) msFlag(i); else { msOpen(i); minesRender(); } },
  'ms-flag': () => { MS.flagMode = !MS.flagMode; minesRender(); },
  'ms-new': () => { msNew(MS.lv); minesRender(); },
  'ms-lv': el => { if (MS.started && !MS.ended && !ask(tr('Zorluk değişsin mi? Bu oyun kaydedilmez.'))) return; gLvSet('mines', el.dataset.v); msNew(el.dataset.v); minesRender(); }
});

/* ===================== Sudoku ===================== */
const SD_LV = { easy: [40, 'Kolay'], mid: [32, 'Orta'], hard: [27, 'Zor'], expert: [23, 'Uzman'] };
const sdShowErr = () => SD.lv === 'easy' || SD.lv === 'mid'; // zor ve uzmanda hatalar gösterilmez
const sdHelp = () => SD.lv !== 'expert'; // uzmanda ipucu yok
let SD = null;
const sdSnap = () => Object.assign({}, SD, { acc: SD.done ? SD.acc : SD.acc + Date.now() - SD.start });
let sdSel = -1, sdNotes = false;
function sdSolve(g, count) { // geri izleme ile çözüm sayısı (count'a ulaşınca durur)
  const rows = Array(9).fill(0), cols = Array(9).fill(0), box = Array(9).fill(0); const empty = [];
  for (let i = 0; i < 81; i++) { const v = g[i]; if (v) { const b = 1 << v, r = (i / 9) | 0, c = i % 9, x = ((r / 3) | 0) * 3 + ((c / 3) | 0); rows[r] |= b; cols[c] |= b; box[x] |= b; } else empty.push(i); }
  let n = 0;
  const rec = k => {
    if (k === empty.length) { n++; return n >= count; }
    let best = -1, bm = 0, bc = 10;
    for (let t = k; t < empty.length; t++) { const i = empty[t], r = (i / 9) | 0, c = i % 9, x = ((r / 3) | 0) * 3 + ((c / 3) | 0); const m = ~(rows[r] | cols[c] | box[x]) & 0x3FE; let cnt = 0; for (let v = 1; v <= 9; v++) if (m & (1 << v)) cnt++; if (cnt < bc) { bc = cnt; best = t; bm = m; if (cnt <= 1) break; } }
    if (bc === 0) return false;
    [empty[k], empty[best]] = [empty[best], empty[k]];
    const i = empty[k], r = (i / 9) | 0, c = i % 9, x = ((r / 3) | 0) * 3 + ((c / 3) | 0);
    const vals = []; for (let v = 1; v <= 9; v++) if (bm & (1 << v)) vals.push(v);
    if (count === 1) vals.sort(() => rnd(3) - 1);
    for (const v of vals) { const b = 1 << v; g[i] = v; rows[r] |= b; cols[c] |= b; box[x] |= b; if (rec(k + 1)) return true; rows[r] &= ~b; cols[c] &= ~b; box[x] &= ~b; g[i] = 0; }
    [empty[k], empty[best]] = [empty[best], empty[k]];
    return false;
  };
  rec(0); return n;
}
function sdNew(lv) {
  const sol = Array(81).fill(0); sdSolve(sol, 1);
  const puz = sol.slice(); const order = Array.from({ length: 81 }, (_, i) => i).sort(() => rnd(3) - 1); let givens = 81;
  for (const i of order) { if (givens <= SD_LV[lv][0]) break; const keep = puz[i]; puz[i] = 0; if (sdSolve(puz.slice(), 2) !== 1) puz[i] = keep; else givens--; }
  SD = { lv, sol, puz, cur: puz.slice(), notes: Array(81).fill(0), mist: 0, hints: 0, start: Date.now(), acc: 0, done: false };
  sdSel = -1; SD.start = Date.now(); playSave(G_NS + 'sudoku', sdSnap());
}
let sdIv = null;
function openSudoku() { const t = tdGet(G_NS + 'sudoku', null); if (t && t.sol && SD_LV[t.lv]) SD = t; if (!SD) sdNew(gLv('sudoku')); SD.start = Date.now(); toolSheet(T_('Sudoku'), '<div id="sdWrap"></div>', () => { if (SD) playSave(G_NS + 'sudoku', sdSnap(), true); clearInterval(sdIv); }); sudokuRender(); clearInterval(sdIv); sdIv = setInterval(() => { const t = $('#sdTime'); if (!t) { clearInterval(sdIv); return; } if (!SD.done) t.textContent = fmtClock(SD.acc + Date.now() - SD.start); }, 1000); }
function sudokuRender() {
  const w = $('#sdWrap'); if (!w) return; const showErr = sdShowErr();
  const selV = sdSel >= 0 ? SD.cur[sdSel] : 0;
  const cell = i => {
    const v = SD.cur[i], given = SD.puz[i], r = (i / 9) | 0, c = i % 9;
    const same = sdSel >= 0 && (((sdSel / 9) | 0) === r || sdSel % 9 === c || (((sdSel / 27) | 0) === ((i / 27) | 0) && (((sdSel % 9) / 3) | 0) === ((c / 3) | 0)));
    const wrong = v && !given && v !== SD.sol[i] && (showErr || SD.done);
    let inner = v ? v : (SD.notes[i] ? '<span class="nt">' + [1, 2, 3, 4, 5, 6, 7, 8, 9].map(n => '<i>' + (SD.notes[i] & (1 << n) ? n : '') + '</i>').join('') + '</span>' : '');
    return '<button class="sc ' + (given ? 'g ' : '') + (i === sdSel ? 'sel ' : same ? 'hl ' : '') + (selV && v === selV ? 'same ' : '') + (wrong ? 'bad ' : '') + 'r' + r + ' c' + c + '" data-act="sd-cell" data-i="' + i + '">' + inner + '</button>';
  };
  const empty = SD.cur.filter(v => !v).length;
  w.innerHTML = gLvBar('sudoku', SD.lv, 'sd-lv') +
    '<div class="g-top"><div class="g-score"><span>Süre</span><b id="sdTime">' + fmtClock(SD.done ? SD.acc : SD.acc + Date.now() - SD.start) + '</b></div>' + (showErr || SD.done ? '<div class="g-score"><span>Hata</span><b>' + SD.mist + '</b></div>' : '<div class="g-score"><span>Boş</span><b>' + empty + '</b></div>') + '<button class="btn" data-act="sd-new">Yeni</button></div>' +
    (SD.done && SD.gave ? '<div class="w-end">' + tr('Çözüm gösterildi') + '</div>' : '') +
    '<div class="sd">' + Array.from({ length: 81 }, (_, i) => cell(i)).join('') + '</div>' +
    '<div class="sd-pad">' + [1, 2, 3, 4, 5, 6, 7, 8, 9].map(n => '<button class="sp" data-act="sd-num" data-n="' + n + '">' + n + '<small>' + (9 - SD.cur.filter(v => v === n).length || '') + '</small></button>').join('') + '</div>' +
    '<div class="tool-actions"><button class="btn ' + (sdNotes ? 'primary' : '') + '" data-act="sd-notes">' + icon('pen', 'sm') + ' <span>Not</span></button><button class="btn" data-act="sd-erase">Sil</button>' + (sdHelp() ? '<button class="btn" data-act="sd-hint">İpucu</button>' : '') + (SD.done ? '' : '<button class="btn" data-act="sd-give">' + tr('Pes et') + '</button>') + '</div>' +
    gPanel('sudoku', SD.lv);
  translateTree(w);
}
function sdCheckDone() {
  if (SD.cur.every((v, i) => v === SD.sol[i])) {
    SD.done = true; SD.acc += Date.now() - SD.start; const secs = Math.round(SD.acc / 1000);
    gRec('sudoku', SD.lv, { won: true, v: secs, noBest: SD.hints > 0, x: { note: (SD.mist ? Lx(SD.mist + ' hata', SD.mist + ' mistakes') : '') + (SD.hints ? Lx(' · ' + SD.hints + ' ipucu', ' · ' + SD.hints + ' hints') : '') } });
    toast(Lx('Tebrikler! ' + fmtClock(SD.acc), 'Well done! ' + fmtClock(SD.acc)));
  } else if (SD.cur.every(v => v) && !sdShowErr()) toast(tr('Bütün kareler dolu ama bir yerde hata var'));
}
Object.assign(ACTIONS, {
  'sd-cell': el => { sdSel = +el.dataset.i; sudokuRender(); },
  'sd-num': el => {
    if (sdSel < 0 || SD.done || SD.puz[sdSel]) return; const n = +el.dataset.n;
    if (sdNotes) { SD.notes[sdSel] ^= (1 << n); }
    else { SD.cur[sdSel] = n; SD.notes[sdSel] = 0; if (n !== SD.sol[sdSel]) { SD.mist++; if (sdShowErr() && navigator.vibrate) navigator.vibrate(80); } sdCheckDone(); }
    playSave(G_NS + 'sudoku', sdSnap()); sudokuRender();
  },
  'sd-erase': () => { if (sdSel < 0 || SD.puz[sdSel] || SD.done) return; SD.cur[sdSel] = 0; SD.notes[sdSel] = 0; playSave(G_NS + 'sudoku', sdSnap()); sudokuRender(); },
  'sd-give': () => { if (SD.done || !ask(tr('Pes edip çözümü görmek istiyor musun? Kayıp sayılır.'))) return; SD.acc += Date.now() - SD.start; SD.done = true; SD.gave = true; SD.cur = SD.sol.slice(); gRec('sudoku', SD.lv, { won: false, x: { gave: 1 } }); playSave(G_NS + 'sudoku', sdSnap(), true); sudokuRender(); },
  'sd-notes': () => { sdNotes = !sdNotes; sudokuRender(); },
  'sd-hint': () => { if (SD.done || !sdHelp()) return; let i = sdSel >= 0 && SD.cur[sdSel] !== SD.sol[sdSel] ? sdSel : SD.cur.findIndex((v, k) => v !== SD.sol[k]); if (i < 0) return; SD.cur[i] = SD.sol[i]; SD.notes[i] = 0; sdSel = i; SD.hints = (SD.hints || 0) + 1; sdCheckDone(); playSave(G_NS + 'sudoku', sdSnap()); sudokuRender(); },
  'sd-new': () => { if (!SD.done && SD.cur.some((v, i) => v && !SD.puz[i]) && !ask('Yeni bulmaca başlasın mı? Bu oyun kaydedilmez.')) return; sdNew(SD.lv); sudokuRender(); },
  'sd-lv': el => { if (!SD.done && SD.cur.some((v, i) => v && !SD.puz[i]) && !ask('Zorluk değişsin mi? Bu oyun kaydedilmez.')) return; gLvSet('sudoku', el.dataset.v); sdNew(el.dataset.v); sudokuRender(); }
});

/* ===================== Kelime oyunu (Türkçe) ve Wordle (İngilizce) =====================
   1.25: zorluk seviyeleri (hak sayısı, zor kural) ve "Pes et". Günün kelimesi her seviyede aynı; seviye ilk tahminden sonra kilitlenir. */
const WD = { tr: null, en: null };
const WCFG = {
  tr: { file: 'words-tr.txt', title: 'Kelime', rows: [['e', 'r', 't', 'y', 'u', 'ı', 'o', 'p', 'ğ', 'ü'], ['a', 's', 'd', 'f', 'g', 'h', 'j', 'k', 'l', 'ş', 'i'], ['ENTER', 'z', 'c', 'v', 'b', 'n', 'm', 'ö', 'ç', 'DEL']], up: s => s.toLocaleUpperCase('tr-TR'), alpha: /^[abcçdefgğhıijklmnoöprsştuüvyz]$/ },
  en: { file: 'words-en.txt', title: 'Wordle', rows: [['q', 'w', 'e', 'r', 't', 'y', 'u', 'i', 'o', 'p'], ['a', 's', 'd', 'f', 'g', 'h', 'j', 'k', 'l'], ['ENTER', 'z', 'x', 'c', 'v', 'b', 'n', 'm', 'DEL']], up: s => s.toUpperCase(), alpha: /^[a-z]$/ }
};
const W_TRIES = { easy: 7, normal: 6, hard: 6, expert: 5 };
function wTries(lv) { return W_TRIES[lv] || 6; }
const wHardRule = lv => lv === 'hard' || lv === 'expert';
let WG = { lang: 'tr', mode: 'daily' };
async function wordsLoad(lang) {
  if (WD[lang]) return WD[lang];
  const txt = await (await fetch(WCFG[lang].file)).text();
  const [a, v] = txt.split('\n'); const split = s => { const out = []; const arr = Array.from(s || ''); for (let i = 0; i + 5 <= arr.length; i += 5) out.push(arr.slice(i, i + 5).join('')); return out; };
  const answers = split(a); WD[lang] = { answers, valid: new Set(split(v).concat(answers)) }; return WD[lang];
}
const dayIndex = () => daysBetween('2026-01-01', today());
function wordFor(lang, mode) {
  const ans = WD[lang].answers; if (mode === 'daily') { let x = (dayIndex() * 2654435761) >>> 0; return ans[x % ans.length]; }
  return ans[rnd(ans.length)];
}
const wGame = () => 'word' + WG.lang;
function wState(lang, mode) {
  let s = tdGet(G_NS + 'word.' + lang + '.' + mode, null); const lv = gLv('word' + lang);
  if (mode === 'daily' && (!s || s.day !== today())) s = { day: today(), target: wordFor(lang, 'daily'), guesses: [], cur: '', done: false, won: false, lv };
  if (mode === 'free' && !s) s = { target: wordFor(lang, 'free'), guesses: [], cur: '', done: false, won: false, lv };
  if (!s.guesses.length && !s.done) s.lv = lv; // başlamamış oyunda seçili seviye geçerli
  if (!W_TRIES[s.lv]) s.lv = lv;
  return s;
}
function wSave(lang, mode, s) {
  const key = G_NS + 'word.' + lang + '.' + mode; const prev = tdGet(key, null); // cihazlar arası eşitlenir, sadece tahmin girilince yazılır
  if (!prev || prev.day !== s.day || prev.target !== s.target || prev.guesses.length !== s.guesses.length || prev.done !== s.done || prev.lv !== s.lv) tdSet(key, Object.assign({}, s, { cur: '' }));
}
function wScore(guess, target) {
  const g = Array.from(guess), t = Array.from(target), res = Array(5).fill('b'), left = {};
  for (let i = 0; i < 5; i++) { if (g[i] === t[i]) res[i] = 'g'; else left[t[i]] = (left[t[i]] || 0) + 1; }
  for (let i = 0; i < 5; i++) { if (res[i] !== 'g' && left[g[i]]) { res[i] = 'y'; left[g[i]]--; } }
  return res;
}
/* zor kural: yeşiller yerinde kalmalı, sarılar tahminde geçmeli */
function wHardCheck(s, guess) {
  const C = WCFG[WG.lang], g = Array.from(guess);
  for (const prev of s.guesses) {
    const sc = wScore(prev, s.target), p = Array.from(prev), need = {};
    for (let i = 0; i < 5; i++) if (sc[i] === 'g' && g[i] !== p[i]) return Lx((i + 1) + '. harf ' + C.up(p[i]) + ' olmalı', 'Letter ' + (i + 1) + ' must be ' + C.up(p[i]));
    for (let i = 0; i < 5; i++) if (sc[i] !== 'b') need[p[i]] = (need[p[i]] || 0) + 1;
    for (const L in need) if (g.filter(x => x === L).length < need[L]) return Lx('Tahminde ' + C.up(L) + ' olmalı', 'Guess must contain ' + C.up(L));
  }
  return '';
}
async function openWord(lang) {
  WG.lang = lang; WG.s = null; toolSheet(WCFG[lang].title, '<div id="wdWrap"><div class="empty">' + tr('Kelimeler yükleniyor…') + '</div></div>');
  try { await wordsLoad(lang); } catch (e) { const w = $('#wdWrap'); if (w) w.innerHTML = '<div class="empty">' + tr('Kelime listesi yüklenemedi.') + '</div>'; return; }
  WG.s = wState(lang, WG.mode); wordRender();
}
function wDailyStreak() { return Object.assign({ streak: 0, max: 0, last: '' }, tdGet(G_NS + 'wday.' + WG.lang, {})); }
function wordRender() {
  const w = $('#wdWrap'); if (!w || !WD[WG.lang]) return; const C = WCFG[WG.lang]; const s = WG.s = WG.s || wState(WG.lang, WG.mode);
  const T = wTries(s.lv), started = s.guesses.length > 0 && !s.done;
  const letterState = {}; s.guesses.forEach(g => wScore(g, s.target).forEach((r, i) => { const L = Array.from(g)[i]; const p = letterState[L]; if (r === 'g' || (r === 'y' && p !== 'g') || (!p)) letterState[L] = r === 'b' && p ? p : r; }));
  let rows = '';
  for (let r = 0; r < T; r++) {
    const g = s.guesses[r]; const sc = g ? wScore(g, s.target) : null; const letters = g ? Array.from(g) : (r === s.guesses.length && !s.done ? Array.from(s.cur) : []);
    rows += '<div class="wr ' + (r === s.guesses.length && !s.done ? 'cur' : '') + '">' + [0, 1, 2, 3, 4].map(i => '<div class="wt ' + (sc ? sc[i] : letters[i] ? 'f' : '') + '">' + (letters[i] ? C.up(letters[i]) : '') + '</div>').join('') + '</div>';
  }
  const kb = C.rows.map(row => '<div class="kr">' + row.map(k => '<button class="kk ' + (k.length > 1 ? 'wide ' : '') + (letterState[k] || '') + '" data-act="wd-key" data-k="' + k + '">' + (k === 'ENTER' ? tr('Gir') : k === 'DEL' ? '⌫' : C.up(k)) + '</button>').join('') + '</div>').join('');
  const ds = wDailyStreak();
  w.innerHTML = '<div class="seg tool-seg"><button class="' + (WG.mode === 'daily' ? 'on' : '') + '" data-act="wd-mode" data-v="daily">Günün kelimesi</button><button class="' + (WG.mode === 'free' ? 'on' : '') + '" data-act="wd-mode" data-v="free">Serbest</button></div>' +
    gLvBar(wGame(), s.lv, 'wd-lv', started) +
    '<div class="wgrid ' + (T > 6 ? 't7' : '') + '" id="wGrid">' + rows + '</div>' +
    (s.done ? '<div class="w-end">' + (s.won ? tr('Bildin!') : s.gave ? Lx('Pes ettin. Kelime: ', 'You gave up. Word: ') : Lx('Kelime: ', 'Word: ')) + ' <b>' + C.up(s.target) + '</b>' + (WG.mode === 'free' ? ' <button class="btn" data-act="wd-next">' + tr('Yeni kelime') + '</button>' : '<span class="muted sm"> · ' + tr('Yarın yeni kelime') + '</span>') + '</div>'
      : '<div class="w-acts"><span class="muted sm">' + Lx((T - s.guesses.length) + ' hakkın kaldı', (T - s.guesses.length) + ' tries left') + (WG.mode === 'daily' && ds.streak ? ' · ' + Lx('günlük seri ' + ds.streak, 'daily streak ' + ds.streak) : '') + '</span><button class="link" data-act="wd-give">' + tr('Pes et, kelimeyi göster') + '</button></div>') +
    '<div class="wkb">' + kb + '</div>' +
    (WG.mode === 'daily' && (ds.max || ds.streak) ? '<p class="muted sm">' + Lx('Günün kelimesi serisi: ' + ds.streak + ' · en uzun ' + ds.max, 'Daily streak: ' + ds.streak + ' · longest ' + ds.max) + '</p>' : '') +
    gPanel(wGame(), s.lv);
  translateTree(w);
}
function wFinish(s, won, gave) {
  s.done = true; s.won = won; if (gave) s.gave = true;
  gRec(wGame(), s.lv, { won, v: won ? s.guesses.length : null, x: { note: C_up(s.target) + (WG.mode === 'daily' ? ' · ' + tr('günün') : ''), gave: gave ? 1 : 0 } });
  if (WG.mode === 'daily') { const d = wDailyStreak(), yest = addDays(today(), -1); if (d.last !== today()) { d.streak = won ? (d.last === yest ? d.streak + 1 : 1) : 0; d.max = Math.max(d.max, d.streak); d.last = won ? today() : d.last; tdSet(G_NS + 'wday.' + WG.lang, d); } }
  if (navigator.vibrate) navigator.vibrate(won ? [50, 50, 50] : 200);
}
const C_up = w => WCFG[WG.lang].up(w);
function wordKey(k) {
  const s = WG.s; if (!s || s.done) return; const C = WCFG[WG.lang]; const cur = Array.from(s.cur);
  if (k === 'DEL') { cur.pop(); s.cur = cur.join(''); }
  else if (k === 'ENTER') {
    if (cur.length < 5) { wShake(); return toast(tr('5 harf gerekli')); }
    if (!WD[WG.lang].valid.has(s.cur)) { wShake(); return toast(tr('Listede yok')); }
    if (wHardRule(s.lv)) { const m = wHardCheck(s, s.cur); if (m) { wShake(); return toast(m); } }
    s.guesses.push(s.cur); s.cur = '';
    const won = s.guesses[s.guesses.length - 1] === s.target;
    if (won || s.guesses.length >= wTries(s.lv)) wFinish(s, won, false);
  } else if (C.alpha.test(k) && cur.length < 5) { cur.push(k); s.cur = cur.join(''); }
  wSave(WG.lang, WG.mode, s); wordRender();
}
function wShake() { const r = $('#wGrid .wr.cur'); if (r) { r.classList.remove('shake'); void r.offsetWidth; r.classList.add('shake'); } if (navigator.vibrate) navigator.vibrate(60); }
Object.assign(ACTIONS, {
  'wd-key': el => wordKey(el.dataset.k),
  'wd-mode': el => { WG.mode = el.dataset.v; WG.s = wState(WG.lang, WG.mode); wordRender(); },
  'wd-lv': el => { const s = WG.s; if (s && s.guesses.length && !s.done) return; gLvSet(wGame(), el.dataset.v); if (s && s.done && WG.mode === 'free') WG.s = { target: wordFor(WG.lang, 'free'), guesses: [], cur: '', done: false, won: false, lv: el.dataset.v }; else if (s && !s.done) s.lv = el.dataset.v; wordRender(); },
  'wd-give': () => { const s = WG.s; if (!s || s.done || !ask(tr('Pes edip kelimeyi görmek istiyor musun? Kayıp sayılır.'))) return; s.cur = ''; wFinish(s, false, true); wSave(WG.lang, WG.mode, s); wordRender(); },
  'wd-next': () => { WG.s = { target: wordFor(WG.lang, 'free'), guesses: [], cur: '', done: false, won: false, lv: gLv(wGame()) }; wSave(WG.lang, 'free', WG.s); wordRender(); }
});
document.addEventListener('keydown', e => {
  if (!$('#wdWrap') || !WG.s || e.ctrlKey || e.metaKey || e.altKey) return; if (e.target && /input|textarea/i.test(e.target.tagName)) return;
  if (e.key === 'Enter') { e.preventDefault(); wordKey('ENTER'); } else if (e.key === 'Backspace') { e.preventDefault(); wordKey('DEL'); }
  else { const k = WG.lang === 'tr' ? e.key.toLocaleLowerCase('tr-TR') : e.key.toLowerCase(); if (k.length === 1 && WCFG[WG.lang].alpha.test(k)) wordKey(k); }
});

/* 1.23: değerli maden ve kripto çevirici için İngilizce karşılıklar */
(function () {
  const add = { 'Değerli maden': 'Precious metals', 'Kripto': 'Crypto', 'Gram altın (24 ayar)': 'Gold, gram (24k)', 'Gram altın (22 ayar)': 'Gold, gram (22k)', 'Çeyrek altın': 'Quarter gold coin', 'Yarım altın': 'Half gold coin', 'Tam altın': 'Full gold coin', 'Cumhuriyet altını': 'Republic gold coin', 'Ons altın': 'Gold, ounce', 'Gram gümüş': 'Silver, gram', 'Ons gümüş': 'Silver, ounce', 'Ons platin': 'Platinum, ounce', 'Ons paladyum': 'Palladium, ounce',
    'Tarihi belli değil': 'No date yet', 'Tarih (boş bırakılabilir)': 'Date (optional)', 'borç · tarihsiz': 'owe · no date', 'alacak · tarihsiz': 'owed · no date', 'Tarihsiz kaydedilecek; Planlı’da ayrı durur': 'Saved without a date; listed separately in Planned', 'Döviz, altın, kripto, uzunluk…': 'Currency, gold, crypto, length…' };
  for (const k in add) if (!(k in EN)) EN[k] = add[k];
})();

/* 1.25: oyun seviyeleri ve istatistik için İngilizce karşılıklar */
(function () {
  const add = { 'Kolay': 'Easy', 'Orta': 'Medium', 'Zor': 'Hard', 'Uzman': 'Expert', 'Normal': 'Normal', '9×9 · 10 mayın': '9×9 · 10 mines', '12×12 · 24 mayın': '12×12 · 24 mines', '16×16 · 40 mayın': '16×16 · 40 mines', '16×16 · 56 mayın': '16×16 · 56 mines',
    'Bol ipucu, hatalar kırmızı': 'Many givens, mistakes in red', 'Hatalar kırmızı': 'Mistakes in red', 'Hatalar gösterilmez': 'Mistakes are not shown', 'En az ipucu, yardım yok': 'Fewest givens, no help', '7 hak': '7 tries', '6 hak': '6 tries',
    '6 hak · bulunan harfleri kullanmak zorunlu': '6 tries · revealed letters must be used', '5 hak · bulunan harfleri kullanmak zorunlu': '5 tries · revealed letters must be used', '9 harf + joker · 90 sn · küçük hedef': '9 letters + joker · 90 s · small target',
    '8 harf + joker · 60 sn': '8 letters + joker · 60 s', '8 harf, jokersiz · 45 sn · büyük hedef': '8 letters, no joker · 45 s · big target', '20×20 · ipucu ve kontrol yok': '20×20 · no hints or checks', 'oyun bitince değiştirebilirsin': 'change it after this game',
    'İstatistikler': 'Statistics', 'Oyun': 'Games', 'Kazanma': 'Win rate', 'En iyi': 'Best', 'Ortalama': 'Average', 'Seri': 'Streak', 'En uzun seri': 'Longest streak', 'Son': 'Last', 'Son oyunlar': 'Recent games', 'kaybedildi': 'lost', 'uzun = iyi': 'taller = better', 'kısa = iyi': 'shorter = better', 'kayıp': 'loss',
    'Seviye': 'Level', 'Gün': 'Days', 'Ort.': 'Avg.', 'Rekor': 'Record', 'pes edildi': 'gave up', 'Bu seviyenin istatistiklerini sıfırla': 'Reset stats for this level', 'İstatistikler sıfırlandı': 'Stats reset', 'Pes et': 'Give up', 'Çözüm gösterildi': 'Solution shown',
    'Pes edip çözümü görmek istiyor musun? Kayıp sayılır.': 'Give up and see the solution? It counts as a loss.', 'Bütün kareler dolu ama bir yerde hata var': 'The board is full but something is wrong', 'Boş': 'Empty', 'Pes et, kelimeyi göster': 'Give up, show the word',
    'Pes edip kelimeyi görmek istiyor musun? Kayıp sayılır.': 'Give up and see the word? It counts as a loss.', 'günün': 'daily', 'Süre sınırı': 'Time limit', 'Zorluk değişsin mi? Bu oyun kaydedilmez.': 'Change difficulty? This game will not be saved.',
    'Kelime: harflerle en uzun kelimeyi kur. İşlem: 6 sayıyla hedefe ulaş. Her gün her seviyede 4 tur yeni bulmaca gelir; telefonda ve tablette aynıdır.': 'Word: make the longest Turkish word. Numbers: reach the target with 6 numbers. 4 new rounds every day on every level, the same on phone and tablet.' };
  for (const k in add) if (!(k in EN)) EN[k] = add[k];
})();
