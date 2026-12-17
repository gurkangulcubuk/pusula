/* PUSULA 5.2 — akıcı pencereler, her açılışta yeni renk, Cüzdan ve yedekleri silme, oyun güncellemeleri,
   5 sürpriz: hava durumu, günün fotoğrafı, günü sesli oku, gecikmişleri bugüne al, tam gün kutlaması */

/* ===================== pencere içi geçişler: yeniden açılma animasyonu yok, kaydırma yeri korunur ===================== */
(function () {
  const os = openSheet;
  window.openSheet = function (html, opts) {
    const root = $('#sheetRoot'), was = root.classList.contains('open');
    const oldHead = was ? ($('#sheetRoot .sheet-head h2') || {}).textContent : null;
    const sc = was ? $('#sheetRoot .sheet-body') || $('#sheetRoot .sheet') : null, top = sc ? sc.scrollTop : 0;
    const r = os.apply(this, arguments);
    if (was) {
      $$('#sheetRoot .sheet,#sheetRoot .sheet-backdrop').forEach(x => x.classList.add('noanim'));
      const nh = ($('#sheetRoot .sheet-head h2') || {}).textContent;
      if (top && nh === oldHead) { const s2 = $('#sheetRoot .sheet-body') || $('#sheetRoot .sheet'); if (s2) s2.scrollTop = top; }
    }
    return r;
  };
})();
/* Tarihte bugün: sekmeler artık pencereyi yeniden kurmuyor */
window.otdSheet = function () {
  const d = otdLoad(); if (!d) return toast(navigator.onLine ? Lx('Yükleniyor, birazdan tekrar dene', 'Loading, try again shortly') : Lx('İnternet gerekli', 'Internet needed'));
  const tabs = [['ev', Lx('Olaylar', 'Events'), d.ev.length ? d.ev : d.sel], ['bi', Lx('Doğumlar', 'Births'), d.bi], ['de', Lx('Ölümler', 'Deaths'), d.de]].filter(x => x[2].length);
  if (!tabs.some(x => x[0] === otdTab)) otdTab = tabs[0][0];
  const rowH = x => (x.u ? '<a class="otd-row" href="' + esc(x.u) + '" target="_blank" rel="noopener">' : '<div class="otd-row">') + '<b>' + otdYear(x.y) + '</b><span>' + esc(x.t) + '</span>' + (x.u ? '</a>' : '</div>');
  openSheet(sheetHead(Lx('Tarihte bugün · ', 'On this day · ') + esc(fmtShort(today()))) + '<div class="sheet-body"><div class="seg tool-seg otd-tabs">' + tabs.map(t => '<button class="' + (t[0] === otdTab ? 'on' : '') + '" data-act="otd-tab" data-k="' + t[0] + '">' + t[1] + ' <small>' + t[2].length + '</small></button>').join('') + '</div>' +
    tabs.map(t => '<div class="otd-list" data-k="' + t[0] + '"' + (t[0] === otdTab ? '' : ' hidden') + '>' + t[2].map(rowH).join('') + '</div>').join('') +
    '<p class="muted sm">' + Lx('Kaynak: Vikipedi. Bir satıra dokununca maddesi açılır.', 'Source: Wikipedia. Tap a row to open the article.') + '</p></div>');
};
ACTIONS['otd-tab'] = el => { otdTab = el.dataset.k; $$('#sheetRoot .otd-tabs button').forEach(b => b.classList.toggle('on', b === el)); $$('#sheetRoot .otd-list').forEach(l => { l.hidden = l.dataset.k !== otdTab; }); const b = $('#sheetRoot .sheet-body'); if (b) b.scrollTop = 0; };

/* ===================== her açılışta yeni renk ===================== */
Object.assign(PAL5, {
  zumrut: { tr: 'Zümrüt', en: 'Emerald', dark: [['#06130E', '#0C1D16', '#12271E', '#E7F5EE', '#96B4A6', '#628274', '#1B3328'], ['#34D399', '#03170F']], light: [['#F0F7F3', '#FFFFFF', '#E3F0E8', '#0E1C15', '#4C6458', '#809A8D', '#D0E4D8'], ['#047857', '#FFFFFF']] },
  lacivert: { tr: 'Lacivert', en: 'Navy', dark: [['#070C18', '#0E1525', '#151E33', '#E9EEFA', '#9CA8C4', '#68748F', '#1F2A44'], ['#60A5FA', '#06142A']], light: [['#F1F4FA', '#FFFFFF', '#E5EAF4', '#0F1626', '#506079', '#8593AB', '#D5DCEA'], ['#1D4ED8', '#FFFFFF']] },
  kehribar: { tr: 'Kehribar', en: 'Amber', dark: [['#140F06', '#1D160B', '#271E10', '#F8F0E1', '#BFAE8E', '#8A7A5D', '#342916'], ['#FBBF24', '#1C1300']], light: [['#FBF6EC', '#FFFFFF', '#F4ECDB', '#1F190D', '#6A5D43', '#9B8D70', '#E9DDC4'], ['#B45309', '#FFFFFF']] }
});
['zumrut', 'lacivert', 'kehribar'].forEach(id => { THEMES[id] = { tr: PAL5[id].tr, en: PAL5[id].en, light: { a: PAL5[id].light[1] }, dark: { a: PAL5[id].dark[1] } }; });
const ACILIS_POOL = ['gece', 'okyanus', 'zeytin', 'mercan', 'gunbatimi', 'ametist', 'zumrut', 'lacivert', 'kehribar', 'pusula'];
THEMES.acilis = { tr: 'Her açılışta yeni', en: 'New each launch', light: { a: ['#D9482B', '#FFFFFF'] }, dark: { a: ['#FF7A59', '#1F0D07'] } };
PAL5_ORDER.splice(0, 0, 'acilis'); PAL5_ORDER.splice(PAL5_ORDER.indexOf('kagit'), 0, 'zumrut', 'lacivert', 'kehribar');
let ACILIS = null;
function acilisPick() { const last = lsGet('pusula.lastPal', ''), pool = ACILIS_POOL.filter(x => x !== last); ACILIS = pool[Math.floor(Math.random() * pool.length)]; lsSet('pusula.lastPal', ACILIS); }
acilisPick();
(function () {
  const tp = themePalette;
  window.themePalette = (id, mode, tone) => tp(id === 'acilis' ? ACILIS : id, mode, tone);
  let hiddenAt = 0; // arka planda 20 dakikadan uzun kaldıysa açılış sayılır
  document.addEventListener('visibilitychange', () => { if (document.hidden) hiddenAt = Date.now(); else if (hiddenAt && Date.now() - hiddenAt > 20 * 60000 && settings().themeId === 'acilis') { acilisPick(); applyTheme(); } });
})();
Object.assign(LOOK_DEFAULTS, { themeId: 'acilis' }); Object.assign(DEFAULT_SETTINGS, { themeId: 'acilis' });
(function () {
  const tick = async () => { if (!migReady()) return; clearInterval(tm); const st = settings(); if (st.g52pal) return; st.themeId = 'acilis'; st.g52pal = 1; await save(st, { silent: true }); render(); };
  const tm = setInterval(tick, 2500); setTimeout(tick, 2300);
})();

/* ===================== Cüzdanı ve tüm yedekleri sil (yalnız kullanıcı dokununca, iki onayla) ===================== */
const MONEY_TYPES = ['tx', 'regpay', 'acct', 'counter'];
const MONEY_KEYS = ['moneyCats', 'moneyImport', 'moneyAdjMode', 'moneyDefAcct', 'moneyFlowAll', 'wBlocks', 'wQuick', 'wStart'];
async function wipeMoney() {
  const items = [...S.items.values()].filter(i => MONEY_TYPES.includes(i.type) && !i.deleted), snaps = (await DB.getMeta('snaps')) || [];
  const cnt = t => items.filter(i => i.type === t).length, linked = [...S.items.values()].filter(i => (i.type === 'task' || i.type === 'routine') && i.money && !i.deleted);
  const msg = Lx('Silinecekler:\n· ' + cnt('tx') + ' gelir/gider hareketi\n· ' + cnt('regpay') + ' düzenli/planlı ödeme\n· ' + cnt('acct') + ' hesap\n· ' + cnt('counter') + ' sayaç\n· ' + linked.length + ' görev/tekrarlı işteki para bilgisi\n· Cüzdan ayarları ve kategoriler\n· Bu cihazdaki ' + snaps.length + ' otomatik yedeğin TAMAMI (içlerinde diğer verilerin eski kopyaları da var)\n\nGörevlerin, notların ve diğer kayıtların silinmez. Bu işlem geri alınamaz. Devam edilsin mi?',
    'This deletes all wallet records and settings, money info on tasks, and ALL ' + snaps.length + ' automatic backups on this device. Other records stay. This cannot be undone. Continue?');
  if (!ask(msg)) return;
  if (!ask(Lx('Son kez soruyorum: Cüzdan ve tüm yedekler kalıcı olarak silinsin mi?', 'Last chance: permanently delete the wallet and all backups?'))) return;
  const now = Date.now();
  for (const it of items) { const o = { id: it.id, type: it.type, deleted: true, created: it.created || now }; if (it.gev) o.gev = it.gev; S.items.set(it.id, o); await save(o, { silent: true }); } // içeriği de silinir, yalnız silindi işareti eşitlenir
  for (const it of linked) { delete it.money; if (it.type === 'routine') it.cost = null; await save(it, { silent: true }); }
  const st = settings(); MONEY_KEYS.forEach(k => { delete st[k]; }); await save(st, { silent: true });
  for (const x of snaps) await DB.delMeta('snap:' + x.id); await DB.setMeta('snaps', []);
  lsSet('pusula.freshDis', '1');
  if (typeof Cal !== 'undefined' && Cal.ready()) Cal.flushRoutines().catch(() => {}); // Google Takvim'deki ödeme kopyaları da silinir
  Drive.schedule(500); render(); toast(Lx('Cüzdan ve ' + snaps.length + ' yedek silindi', 'Wallet and ' + snaps.length + ' backups deleted'), null, 5000);
}
ACTIONS['g11-wipe-money'] = () => wipeMoney();
(function () {
  const ob = g9OtherBody;
  window.g9OtherBody = function () {
    const has = [...S.items.values()].some(i => MONEY_TYPES.includes(i.type) && !i.deleted);
    return ob().replace('<div class="set-sub">' + tr('Diğer') + '</div>', '<div class="set-row click danger" data-act="g11-wipe-money">' + icon('trash') + '<div class="grow"><div>' + Lx('Cüzdanı ve tüm yedekleri sil', 'Delete wallet and all backups') + '</div><div class="sub">' + (has ? Lx('Tüm para kayıtları ve bu cihazdaki otomatik yedekler; iki kez sorar', 'All money records and this device’s backups') : Lx('Cüzdan boş; yalnız yedekleri silmek için de kullanılabilir', 'Wallet is empty; also clears backups')) + '</div></div></div><div class="set-sub">' + tr('Diğer') + '</div>');
  };
})();

/* ===================== oyunlar: Sudoku'da geri al, Kelime'de çevirme ve paylaş, bugünün oyunları ===================== */
(function () {
  const push = () => { if (!SD || SD.done || sdSel < 0) return; SD.undo = (SD.undo || []).slice(-60); SD.undo.push([sdSel, SD.cur[sdSel], SD.notes[sdSel]]); };
  ['sd-num', 'sd-erase', 'sd-hint'].forEach(a => { const f = ACTIONS[a]; ACTIONS[a] = el => { push(); return f(el); }; });
  ACTIONS['sd-undo'] = () => { const u = SD && SD.undo && SD.undo.pop(); if (!u || SD.done) return; SD.cur[u[0]] = u[1]; SD.notes[u[0]] = u[2]; sdSel = u[0]; playSave(G_NS + 'sudoku', sdSnap()); sudokuRender(); };
  const sr = sudokuRender;
  window.sudokuRender = function () { sr(); const a = $('#sdWrap .tool-actions'); if (a && SD && !SD.done) a.insertAdjacentHTML('afterbegin', '<button class="btn g11-undo" data-act="sd-undo" aria-label="' + esc(tr('Geri al')) + '"' + (SD.undo && SD.undo.length ? '' : ' disabled') + '>' + icon('undo', 'sm') + '</button>'); };
  const wk = wordKey;
  window.wordKey = function (k) { const n = WG.s ? WG.s.guesses.length : 0; wk(k); if (WG.s && WG.s.guesses.length > n) { const row = $$('#wGrid .wr')[WG.s.guesses.length - 1]; if (row && !settings().calm) row.classList.add('flip'); } };
  const wr = wordRender;
  window.wordRender = function () {
    wr(); const s = WG.s, e = $('#wdWrap .w-end'); if (!s || !s.done || !e) return;
    e.insertAdjacentHTML('beforeend', ' <button class="btn" data-act="wd-share">' + icon('share', 'sm') + ' <span>' + tr('Paylaş') + '</span></button>');
  };
  ACTIONS['wd-share'] = async () => {
    const s = WG.s; if (!s) return; const [t, z] = g8Split(wGame(), s.lv), zn = (G8[wGame()].zor.find(x => x[0] === z) || [, ''])[1];
    const grid = s.guesses.map(g => wScore(g, s.target).map(r => r === 'g' ? '🟩' : r === 'y' ? '🟨' : '⬛').join('')).join('\n');
    const txt = 'PUSULA ' + WCFG[WG.lang].title + ' · ' + fmtShort(today()) + ' · ' + t + Lx(' harf · ', ' letters · ') + tr(zn) + '\n' + (s.won ? s.guesses.length : 'X') + '/' + wTries(s.lv) + '\n\n' + grid;
    try { if (navigator.share) { await navigator.share({ text: txt }); return; } } catch (e) { if (e && e.name === 'AbortError') return; }
    try { await navigator.clipboard.writeText(txt); toast(Lx('Sonuç kopyalandı', 'Result copied')); } catch (e) { toast(txt); }
  };
})();
function g11TodayGames() {
  const st = lang => { const lv = gLv('word' + lang), s = tdGet(G_NS + 'word.' + lang + '.daily.' + lv, null); return !s || s.day !== today() || (!s.guesses.length && !s.done) ? '' : s.done ? (s.won ? '✓ ' + s.guesses.length + '/' + wTries(lv) : '✗') : '…'; };
  const bk = (() => { const d = tdGet(G_NS + 'bkbi.day.' + gLv('bkbi'), null); if (!d || d.date !== today()) return ''; const n = d.rounds.reduce((a, r) => a + (r.k ? 1 : 0) + (r.i ? 1 : 0), 0); return n ? n + '/8' : ''; })();
  const it = [['wordtr', Lx('Günün kelimesi', 'Word of the day'), st('tr')], ['worden', 'Wordle', st('en')], ['bkbi', Lx('BKBİ turları', 'Daily rounds'), bk]];
  return '<div class="g11-day"><b>' + Lx('Bugünün oyunları', 'Today’s games') + '</b><div>' + it.map(x => '<button class="g11-dg ' + (x[2].startsWith('✓') ? 'ok' : x[2] ? 'on' : '') + '" data-act="game-open" data-k="' + x[0] + '"><span>' + esc(x[1]) + '</span><small>' + (x[2] || Lx('oynanmadı', 'not played')) + '</small></button>').join('') + '</div></div>';
}
(function () { const vt = viewTools; window.viewTools = () => { const h = vt(); if (S.toolsSub !== 'games') return h; const i = h.indexOf('<button class="btn block g8-statbtn"'); return i < 0 ? h : h.slice(0, i) + g11TodayGames() + h.slice(i); }; })();

/* ===================== sürpriz 1: hava durumu (Open-Meteo, anahtarsız) ===================== */
const WX_CODE = { 0: ['☀️', 'Açık'], 1: ['🌤️', 'Az bulutlu'], 2: ['⛅', 'Parçalı bulutlu'], 3: ['☁️', 'Kapalı'], 45: ['🌫️', 'Sisli'], 48: ['🌫️', 'Kırağılı sis'], 51: ['🌦️', 'Çisenti'], 53: ['🌦️', 'Çisenti'], 55: ['🌧️', 'Yoğun çisenti'], 56: ['🌧️', 'Donan çisenti'], 57: ['🌧️', 'Donan çisenti'], 61: ['🌦️', 'Hafif yağmur'], 63: ['🌧️', 'Yağmurlu'], 65: ['🌧️', 'Sağanak'], 66: ['🌧️', 'Donan yağmur'], 67: ['🌧️', 'Donan yağmur'], 71: ['🌨️', 'Hafif kar'], 73: ['🌨️', 'Karlı'], 75: ['❄️', 'Yoğun kar'], 77: ['🌨️', 'Kar taneleri'], 80: ['🌦️', 'Sağanak'], 81: ['🌧️', 'Sağanak'], 82: ['⛈️', 'Şiddetli sağanak'], 85: ['🌨️', 'Kar sağanağı'], 86: ['❄️', 'Kar sağanağı'], 95: ['⛈️', 'Gök gürültülü'], 96: ['⛈️', 'Dolu'], 99: ['⛈️', 'Dolu'] };
const WX = { busy: false };
function wxData() { try { const c = JSON.parse(lsGet('pusula.wx', 'null')); const L = settings().wxLoc; if (c && L && c.key === L.lat + ',' + L.lon && Date.now() - c.at < 30 * 60000) return c; if (c && L && c.key === L.lat + ',' + L.lon) { wxFetch(); return c; } } catch (e) { /* yok */ } wxFetch(); return null; }
async function wxFetch() {
  const L = settings().wxLoc; if (!L || WX.busy || !navigator.onLine) return; WX.busy = true;
  try {
    const r = await fetch('https://api.open-meteo.com/v1/forecast?latitude=' + L.lat + '&longitude=' + L.lon + '&current=temperature_2m,weather_code&daily=temperature_2m_max,temperature_2m_min,sunrise,sunset,precipitation_probability_max&timezone=auto&forecast_days=1');
    if (r.ok) { const j = await r.json(); const c = { key: L.lat + ',' + L.lon, at: Date.now(), t: Math.round(j.current.temperature_2m), code: j.current.weather_code, max: Math.round(j.daily.temperature_2m_max[0]), min: Math.round(j.daily.temperature_2m_min[0]), rise: String(j.daily.sunrise[0]).slice(11, 16), set: String(j.daily.sunset[0]).slice(11, 16), rain: j.daily.precipitation_probability_max ? j.daily.precipitation_probability_max[0] : null }; lsSet('pusula.wx', JSON.stringify(c)); if (S.tab === 'today' && !$('#sheetRoot').classList.contains('open')) bgRender(); }
  } catch (e) { /* sonra */ }
  WX.busy = false;
}
function wxLine() {
  const st = settings(); if (st.wx === false) return '';
  if (!st.wxLoc) return '<button class="vh-wx ask" data-act="wx-loc">🌤️ ' + Lx('Hava durumunu göster', 'Show weather') + '</button>';
  const c = wxData(); if (!c) return '';
  const w = WX_CODE[c.code] || ['🌡️', ''];
  return '<button class="vh-wx" data-act="wx-loc" title="' + esc(st.wxLoc.name || '') + '">' + w[0] + ' <b>' + c.t + '°</b> ' + esc(tr(w[1])) + ' <span>↑' + c.max + '° ↓' + c.min + '°' + (c.rain != null && c.rain >= 30 ? ' · ☔ %' + c.rain : '') + ' · 🌅 ' + c.rise + ' · 🌇 ' + c.set + '</span></button>';
}
ACTIONS['wx-loc'] = () => {
  const st = settings();
  if (st.wxLoc && !ask(Lx('Konum yeniden alınsın mı? (' + (st.wxLoc.name || 'kayıtlı konum') + ')', 'Update location?'))) return;
  if (!navigator.geolocation) return toast(Lx('Bu cihaz konum vermiyor; Ayarlar › Kullanım’dan şehir yaz', 'No location; set a city in Settings'));
  toast(Lx('Konum alınıyor…', 'Getting location…'));
  navigator.geolocation.getCurrentPosition(async p => { const s = settings(); s.wxLoc = { lat: +p.coords.latitude.toFixed(2), lon: +p.coords.longitude.toFixed(2), name: Lx('Bulunduğun yer', 'Your location') }; await saveSettings(); lsSet('pusula.wx', 'null'); wxFetch(); },
    () => toast(Lx('Konum izni verilmedi; Ayarlar › Kullanım’dan şehir yazabilirsin', 'No permission; set a city in Settings › Usage'), null, 6000), { timeout: 12000, maximumAge: 3600000 });
};
async function wxCity(name) {
  if (!name) return; try {
    const r = await fetch('https://geocoding-api.open-meteo.com/v1/search?count=1&language=tr&name=' + encodeURIComponent(name)); const j = await r.json(); const g = (j.results || [])[0];
    if (!g) return toast(Lx('Şehir bulunamadı', 'City not found'));
    const st = settings(); st.wxLoc = { lat: +g.latitude.toFixed(2), lon: +g.longitude.toFixed(2), name: g.name + (g.admin1 && g.admin1 !== g.name ? ', ' + g.admin1 : '') }; await saveSettings(); lsSet('pusula.wx', 'null'); wxFetch(); toast(st.wxLoc.name);
  } catch (e) { toast(Lx('Şu an bulunamadı, internete bak', 'Could not look up now')); }
}

/* ===================== sürpriz 2: günün fotoğrafı (Vikipedi / Commons) ===================== */
const POTD = { busy: false };
function potdData() { try { const c = JSON.parse(lsGet('pusula.potd', 'null')); if (c && c.d === today()) return c; } catch (e) { /* yok */ } potdFetch(); return null; }
async function potdFetch() {
  if (POTD.busy || !navigator.onLine || settings().potd === false) return; POTD.busy = true;
  const d = today().replace(/-/g, '/'), L = isEn() ? 'en' : 'tr';
  for (const u of ['https://' + L + '.wikipedia.org/api/rest_v1/feed/featured/' + d, 'https://api.wikimedia.org/feed/v1/wikipedia/' + L + '/featured/' + d]) {
    try {
      const r = await fetch(u); if (!r.ok) continue; const j = await r.json(), im = j.image; if (!im || !im.thumbnail) continue;
      const desc = String((im.description && im.description.text) || '').replace(/<[^>]+>/g, '').trim();
      const c = { d: today(), src: im.thumbnail.source, w: im.thumbnail.width, h: im.thumbnail.height, desc, url: im.file_page || '', by: ((im.artist && im.artist.text) || '').replace(/<[^>]+>/g, '').trim().slice(0, 60) };
      lsSet('pusula.potd', JSON.stringify(c)); POTD.busy = false; if (S.tab === 'today' && !$('#sheetRoot').classList.contains('open')) bgRender(); return;
    } catch (e) { /* sıradaki */ }
  }
  POTD.busy = false;
}
function potdCard() {
  if (settings().potd === false) return ''; const c = potdData(); if (!c) return '';
  return '<section class="card potd"><div class="otd-h"><b>' + icon('image', 'sm') + ' ' + Lx('Günün fotoğrafı', 'Picture of the day') + '</b>' + (c.by ? '<span class="muted sm">' + esc(c.by) + '</span>' : '') + '</div>' +
    '<a href="' + esc(c.url) + '" target="_blank" rel="noopener" class="potd-img" style="aspect-ratio:' + (c.w || 4) + '/' + (c.h || 3) + '"><img src="' + esc(c.src) + '" alt="" loading="lazy"></a>' + (c.desc ? '<p class="potd-d">' + esc(c.desc.length > 220 ? c.desc.slice(0, 217) + '…' : c.desc) + '</p>' : '') + '</section>';
}
ICONS.image = ICONS.image || '<rect x="3" y="4" width="18" height="16" rx="3"/><circle cx="9" cy="10" r="2"/><path d="M21 16l-5-5-9 9"/>';

/* ===================== sürpriz 3: günü sesli oku ===================== */
function dayText() {
  const st = settings(), t0 = today(), cfg = agCfg(), its = agDay(t0, cfg).filter(x => !x.done), ov = agOverdue(cfg).filter(x => !x.done), h = new Date().getHours();
  const greet = h < 6 ? 'İyi geceler' : h < 12 ? 'Günaydın' : h < 18 ? 'İyi günler' : 'İyi akşamlar';
  let s = greet + (st.name ? ' ' + st.name : '') + '. Bugün ' + fmtLong(t0) + '. ';
  const c = st.wx !== false && st.wxLoc ? wxData() : null; if (c) s += 'Hava ' + c.t + ' derece, ' + lower((WX_CODE[c.code] || ['', ''])[1]) + '. En yüksek ' + c.max + ', en düşük ' + c.min + ' derece. ';
  if (!its.length) s += 'Bugün için planlı bir şey yok. ';
  else { s += 'Bugün ' + its.length + ' kaydın var. '; its.slice(0, 5).forEach(x => { s += (x.time ? 'Saat ' + x.time + ', ' : '') + x.title + '. '; }); if (its.length > 5) s += 've ' + (its.length - 5) + ' tane daha. '; }
  if (ov.length) s += ov.length + ' gecikmiş işin var. ';
  if (st.proverb !== false && typeof soz === 'function') { const q = soz(sozOff); s += 'Günün sözü, ' + q[1] + ': ' + q[0]; }
  return s;
}
ACTIONS['day-speak'] = el => {
  const sy = window.speechSynthesis; if (!sy) return toast(Lx('Bu cihaz sesli okumayı desteklemiyor', 'Speech not supported'));
  if (sy.speaking) { sy.cancel(); if (el) el.classList.remove('on'); return; }
  const u = new SpeechSynthesisUtterance(isEn() ? dayText() : dayText()); u.lang = 'tr-TR'; u.rate = 1;
  const v = sy.getVoices().find(x => /^tr/i.test(x.lang)); if (v) u.voice = v;
  u.onend = u.onerror = () => { const b = $('[data-act="day-speak"]'); if (b) b.classList.remove('on'); };
  if (el) el.classList.add('on'); sy.speak(u);
};

/* ===================== sürpriz 4: gecikmişleri tek dokunuşla bugüne al ===================== */
ACTIONS['ov-all-today'] = async () => {
  const t0 = today(), ts = list('task').filter(t => !t.done && t.due && t.due < t0); if (!ts.length) return;
  const before = ts.map(t => [t, t.due]);
  for (const t of ts) { t.due = t0; await save(t, { silent: true }); if (typeof Cal !== 'undefined') Cal.upsertTask(t); }
  render(); toast(Lx(ts.length + ' görev bugüne alındı', ts.length + ' tasks moved to today'), { label: tr('Geri al'), fn: async () => { for (const [t, d] of before) { t.due = d; await save(t, { silent: true }); if (typeof Cal !== 'undefined') Cal.upsertTask(t); } render(); } });
};

/* ===================== sürpriz 5: günü tamamlayınca kutlama ve tam gün serisi ===================== */
function fullDayCheck() {
  if (settings().cheer === false) return; const t0 = today(); if (lsGet('pusula.fullDay', '') === t0) return;
  const cfg = Object.assign(agCfg(), { done: true }), day = agDay(t0, cfg), ov = agOverdue(agCfg()).filter(x => !x.done);
  const hb = planOn('habits') ? list('habit').filter(x => habitScheduled(x, t0)) : [];
  const total = day.length + hb.length; if (total < 2 || ov.length || day.some(x => !x.done) || hb.some(x => !(x.log || {})[t0])) return;
  lsSet('pusula.fullDay', t0);
  const f = tdGet('fullDays', null) || { last: '', streak: 0, best: 0 }; if (f.last !== t0) { f.streak = f.last === addDays(t0, -1) ? f.streak + 1 : 1; f.best = Math.max(f.best, f.streak); f.last = t0; tdSet('fullDays', f); }
  setTimeout(() => { if (typeof g8Confetti === 'function') g8Confetti(); toast('🎉 ' + Lx('Günü tamamladın!' + (f.streak > 1 ? ' ' + f.streak + ' gündür hepsi tamam.' : ''), 'Day complete!' + (f.streak > 1 ? ' ' + f.streak + ' days in a row.' : '')), null, 5000); }, 350);
}

/* ===================== Bugün ekranına yerleştir ===================== */
(function () {
  const vt = viewToday;
  window.viewToday = function () {
    let h = vt();
    const wx = wxLine(); if (wx) h = h.includes('<div class="vh-line">') ? h.replace('<div class="vh-line">', wx + '<div class="vh-line">') : wx + h;
    if (window.speechSynthesis) h = h.replace(/(<div class="t4-head"><b>[^<]*<\/b>)/, '$1<button class="link g11-speak" data-act="day-speak" aria-label="' + esc(Lx('Günü sesli oku', 'Read my day')) + '">' + icon('sound', 'sm') + ' ' + Lx('Dinle', 'Listen') + '</button>');
    const ovn = list('task').filter(t => !t.done && t.due && t.due < today()).length;
    if (ovn > 1) h = h.replace('<div class="card ag-card t4-list">', '<div class="g11-ov"><span>' + Lx(ovn + ' gecikmiş görev', ovn + ' overdue tasks') + '</span><button class="link" data-act="ov-all-today">' + Lx('Hepsini bugüne al', 'Move all to today') + '</button></div><div class="card ag-card t4-list">');
    setTimeout(fullDayCheck, 0);
    const p = potdCard(); if (p) { const i = h.lastIndexOf('<section class="card otd">'); h = i >= 0 ? h.slice(0, i) + p + h.slice(i) : h + p; }
    return h;
  };
})();
ICONS.sound = ICONS.sound || '<path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12"/>';

/* ===================== ayarlar: yeni anahtarlar ===================== */
(function () {
  const vs = viewSettings;
  window.viewSettings = function () {
    let h = vs(); if (S.tab !== 'settings' || lsGet('pusula.setSub', 'look') !== 'use') return h;
    const st = settings(), sw = (k, t, d, on) => '<div class="set-row"><div class="grow"><div>' + t + '</div>' + (d ? '<div class="sub">' + d + '</div>' : '') + '</div><button class="switch ' + (on ? 'on' : '') + '" data-act="g11-sw" data-k="' + k + '" aria-label="Aç/kapat"></button></div>';
    const add = '<div class="set-sub">' + Lx('Bugün ekranında', 'On Today') + '</div>' +
      sw('wx', Lx('Hava durumu', 'Weather'), st.wxLoc ? esc(st.wxLoc.name || '') + ' · Open-Meteo' : Lx('Bugün’de “Hava durumunu göster”e dokun ya da şehir yaz', 'Tap “Show weather” on Today or type a city'), st.wx !== false) +
      (st.wx !== false ? '<div class="set-row"><div class="grow">' + Lx('Şehir', 'City') + '</div><input class="input slim" id="g11City" style="max-width:170px" placeholder="' + esc(Lx('ör. İstanbul', 'e.g. London')) + '" value="' + esc(st.wxLoc && st.wxLoc.name !== Lx('Bulunduğun yer', 'Your location') ? st.wxLoc.name.split(',')[0] : '') + '" autocomplete="off" enterkeyhint="done"></div>' : '') +
      sw('potd', Lx('Günün fotoğrafı', 'Picture of the day'), Lx('Vikipedi’nin seçtiği fotoğraf', 'Chosen by Wikipedia'), st.potd !== false) +
      sw('cheer', Lx('Günü tamamlayınca kutlama', 'Celebrate a completed day'), Lx('Bugünün hepsi bitince konfeti ve tam gün serisi', 'Confetti and a streak when everything is done'), st.cheer !== false);
    return h.slice(0, -6) + add + '</div>';
  };
})();
ACTIONS['g11-sw'] = async el => { const st = settings(), k = el.dataset.k; st[k] = st[k] === false; await saveSettings(); if (k === 'potd' && st.potd) potdFetch(); };
document.addEventListener('change', e => { if (e.target.id === 'g11City') wxCity(e.target.value.trim()); });

(function () {
  const add = { 'Paylaş': 'Share', 'Geri al': 'Undo', 'Açık': 'Clear', 'Az bulutlu': 'Mostly clear', 'Parçalı bulutlu': 'Partly cloudy', 'Kapalı': 'Overcast', 'Sisli': 'Fog', 'Çisenti': 'Drizzle', 'Hafif yağmur': 'Light rain', 'Yağmurlu': 'Rain', 'Sağanak': 'Showers', 'Hafif kar': 'Light snow', 'Karlı': 'Snow', 'Yoğun kar': 'Heavy snow', 'Gök gürültülü': 'Thunderstorm' };
  for (const k in add) if (!(k in EN)) EN[k] = add[k];
})();
/* oyun kutucuklarının açıklamaları yeni tiplere göre */
GAMES.forEach(g => { const d = { mines: '8×8’den 16×16’ya, 4 zorluk', sudoku: '6×6 Mini ya da 9×9 Klasik', wordtr: 'Türkçe 4, 5 ya da 6 harfli kelime bul', worden: 'İngilizce 4, 5 ya da 6 harfli kelime bul', hunt: '4×4’ten 6×6’ya, süre bitmeden kelime topla', code: '4, 5 ya da 6 yerli gizli renk dizisi' }[g[0]]; if (d) g[2] = d; });
