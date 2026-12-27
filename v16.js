/* PUSULA 5.7 — Cüzdan tamamen silindi; oyunlar düzeldi ve yenilendi; her sayfada hızlı alan; her sayfaya bir yenilik; ekranlar sıkılaştı */

/* ===================== Cüzdan: kalan izler ve veriler ===================== */
['money', 'mSummary', 'mMoves', 'mPay', 'mAccounts', 'mCats', 'mRegular', 'mCounters'].forEach(k => { delete TITLE_OPTS[k]; delete TITLE_SUGGEST[k]; });
delete ALERT_TYPES.money; delete CARD_LABELS.money; delete CARD_LABELS.counters; if (typeof AG_T !== 'undefined') delete AG_T.pay;
DEFAULT_SETTINGS.today = DEFAULT_SETTINGS.today.filter(x => x.k !== 'money' && x.k !== 'counters');
DEFAULT_SETTINGS.tabs = DEFAULT_SETTINGS.tabs.filter(x => x.k !== 'money');
NEW_FLAGS.g57money = 1; NEW_FLAGS.g57tip = 1;
const g16Strip = i => { if (i.money) { i = Object.assign({}, i); delete i.money; } if (i.type === 'routine' && i.cost != null) { i = Object.assign({}, i); i.cost = null; i.hist = (i.hist || []).map(h => ({ d: h.d })); } if (i.id === 'settings') { i = Object.assign({}, i); MONEY_KEYS.forEach(k => delete i[k]); } return i; };
async function g16MoneyWipe() { // kullanıcı isteği (19 Aralık 22:03): "cüzdana dair her şeyi sil"
  const st = settings(); if (st.g57money) return; if (!migReady()) return setTimeout(g16MoneyWipe, 3000);
  const all = [...S.items.values()].filter(i => !i.deleted), mItems = all.filter(i => MONEY_TYPES.includes(i.type));
  const linked = all.filter(i => (i.type === 'task' || i.type === 'routine') && (i.money || (i.type === 'routine' && i.cost != null)));
  let safe = null;
  if (mItems.length || linked.length || MONEY_KEYS.some(k => k in st)) {
    await autoSnapshot(true, Lx('Cüzdan silinmeden önce', 'Before wallet removal'));
    const snaps = (await DB.getMeta('snaps')) || []; safe = snaps.filter(x => String(x.id).startsWith('pre-')).sort((a, b) => b.at - a.at)[0];
    for (const x of snaps) { if (safe && x.id === safe.id) continue; const d = await DB.getMeta('snap:' + x.id); if (!d || !Array.isArray(d.items)) continue; const n0 = d.items.length; d.items = d.items.filter(i => !MONEY_TYPES.includes(i.type)).map(g16Strip); await DB.setMeta('snap:' + x.id, d); x.n = d.items.length; if (n0 !== x.n) { /* sayı güncellendi */ } }
    await DB.setMeta('snaps', snaps);
  }
  const now = Date.now();
  for (const it of mItems) { const o = { id: it.id, type: it.type, deleted: true, created: it.created || now }; if (it.gev) o.gev = it.gev; S.items.set(it.id, o); await save(o, { silent: true }); }
  for (const it of linked) { const o = g16Strip(it); Object.assign(it, o); delete it.money; await save(it, { silent: true }); }
  MONEY_KEYS.forEach(k => { delete st[k]; });
  st.today = (st.today || []).filter(x => x.k !== 'money' && x.k !== 'counters'); st.tabs = (st.tabs || []).filter(x => x.k !== 'money');
  if (Array.isArray(st.nav5)) st.nav5 = st.nav5.filter(k => k !== 'money'); if (Array.isArray(st.nav)) st.nav = st.nav.filter(k => k !== 'money');
  if (st.alerts) delete st.alerts.money;
  st.g57money = 1; await save(st, { silent: true });
  if (typeof Cal !== 'undefined' && Cal.ready()) Cal.flushRoutines().catch(() => {});
  if (mItems.length) render();
}
document.addEventListener('DOMContentLoaded', () => setTimeout(g16MoneyWipe, 2500));

/* ===================== Oyunlar: sıfırlamadan sonra eski oyunlar geri gelmesin ===================== */
/* Sorun: başka bir cihaz eşitlemeden önce eski günlük bulmacayı açıp kaydedince, silinen kayıt daha yeni tarihli olarak geri geliyordu.
   Çözüm: her oyun kaydı yazıldığı andaki oyun tuzunu taşır; tuzu eskiyse (ya da tuz yokken sıfırlamadan önce oluşturulmuşsa) yok sayılıp silinir. */
const g16GK = k => typeof k === 'string' && k.startsWith(G_NS) && !gKeep(k);
const g16Salt = () => (settings() || {}).gSalt || '';
const g16SaltAt = () => (((settings() || {})._ft) || {}).gSalt || 0;
const g16Stale = it => { const s = g16Salt(); if (!s) return false; if (it.salt !== undefined) return it.salt !== s; return (it.created || 0) < g16SaltAt(); };
(function () {
  const ts = tdSet;
  window.tdSet = function (key, v) {
    if (g16GK(key)) { const id = 'td:' + key; let it = S.items.get(id); if (!it || it.deleted || g16Stale(it)) { it = { id, type: 'tooldata', key }; S.items.set(id, it); } it.salt = g16Salt(); }
    return ts.apply(this, arguments);
  };
})();
let g16SweepT = 0;
async function g16Sweep() {
  if (!S.loaded || !g16Salt()) return 0; let n = 0;
  for (const it of [...S.items.values()]) if (it.type === 'tooldata' && !it.deleted && g16GK(String(it.key || '')) && g16Stale(it)) { const o = { id: it.id, type: 'tooldata', key: it.key, deleted: true, created: it.created || Date.now(), salt: g16Salt() }; S.items.set(it.id, o); await save(o, { silent: true }); n++; }
  return n;
}
function g16SaltWatch() {
  const s = g16Salt(), seen = lsGet('pusula.gSaltSeen', '');
  if (s === seen) return; lsSet('pusula.gSaltSeen', s);
  Object.keys(playPending).forEach(k => { if (g16GK(k)) { clearTimeout(playT[k]); delete playPending[k]; } });
  if (seen && $('#toolBody > [id$=Wrap]')) { closeSheet(); toast(Lx('Oyunlar başka bir cihazda sıfırlandı; günün bulmacaları yenilendi', 'Games were reset on another device')); }
}
(function () {
  const mg = Drive.merge;
  Drive.merge = async function () { const r = await mg.apply(this, arguments); clearTimeout(g16SweepT); g16SweepT = setTimeout(async () => { g16SaltWatch(); if (await g16Sweep()) bgRender(); }, 50); return r; };
})();
document.addEventListener('DOMContentLoaded', () => { const f = () => { if (!S.loaded) return setTimeout(f, 400); g16SaltWatch(); g16Sweep(); }; setTimeout(f, 600); });

/* Mayın: tahminsiz tahta. İlk dokunuştan sonra her hamle mantıkla bulunabilir; şansa kalan 50/50 yok. */
G7DEF.mines.unshift(['noguess', 'bool', 'Şansa kalmasın', true, 'Her oyun mantıkla çözülebilir; şansa kalan 50/50 olmaz']);
function msSolvable(cells, W, H, safe, near) {
  const N = W * H, open = new Uint8Array(N), flag = new Uint8Array(N); let mines = 0; cells.forEach(c => { if (c.m) mines++; });
  const openAt = i => { const st = [i]; while (st.length) { const j = st.pop(); if (open[j]) continue; if (cells[j].m) return false; open[j] = 1; if (!cells[j].c) near(j).forEach(k => { if (!open[k] && !flag[k]) st.push(k); }); } return true; };
  openAt(safe);
  for (let guard = 0; guard < 500; guard++) {
    let prog = false; const front = [];
    for (let i = 0; i < N; i++) {
      if (!open[i] || !cells[i].c) continue;
      const nb = near(i); let f = 0; const u = []; nb.forEach(k => { if (flag[k]) f++; else if (!open[k]) u.push(k); });
      if (!u.length) continue; const rem = cells[i].c - f;
      if (rem === 0) { u.forEach(k => openAt(k)); prog = true; }
      else if (rem === u.length) { u.forEach(k => { flag[k] = 1; }); prog = true; }
      else front.push([u, rem]);
    }
    if (!prog) { // alt küme kuralı
      for (let a = 0; a < front.length && !prog; a++) for (let b = 0; b < front.length && !prog; b++) {
        if (a === b) continue; const [ua, ra] = front[a], [ub, rb] = front[b]; if (ua.length >= ub.length || !ua.every(x => ub.includes(x))) continue;
        const diff = ub.filter(x => !ua.includes(x)), d = rb - ra;
        if (d === 0) { diff.forEach(k => openAt(k)); prog = true; } else if (d === diff.length) { diff.forEach(k => { flag[k] = 1; }); prog = true; }
      }
    }
    if (!prog) { let f = 0, u = 0; for (let i = 0; i < N; i++) { if (flag[i]) f++; else if (!open[i]) u++; } if (u && f === mines) { for (let i = 0; i < N; i++) if (!open[i] && !flag[i]) openAt(i); prog = true; } else if (u && mines - f === u) { for (let i = 0; i < N; i++) if (!open[i]) flag[i] = 1; prog = true; } }
    if (!prog) break;
  }
  for (let i = 0; i < N; i++) if (!cells[i].m && !open[i]) return false;
  return true;
}
(function () {
  const mp = msPlace;
  window.msPlace = function (safe) {
    if (gSet('mines').noguess === false || MS.n / (MS.w * MS.h) > 0.205) return mp.apply(this, arguments); // Uzman yoğunluğunda tahminsiz tahta neredeyse yok
    const t0 = performance.now(); let ok = false, tries = 0;
    while (!ok && tries < 4000 && performance.now() - t0 < 700) { MS.cells.forEach(c => { c.m = 0; c.c = 0; }); mp.call(this, safe); tries++; ok = msSolvable(MS.cells, MS.w, MS.h, safe, MS.near); }
    MS.noguess = ok;
  };
})();

/* ===================== Hızlı alan: üstte kısayol şeridi, “Tümü” ile panel ===================== */
const q16El = (act, ds) => { const b = document.createElement('button'); b.dataset.act = act; Object.assign(b.dataset, ds || {}); return b; };
const q16A = (act, ds) => () => { const f = ACTIONS[act]; if (f) return f(q16El(act, ds)); };
const q16Focus = (sel, val) => () => { const i = $(sel); if (!i) return; if (val != null) i.value = val; i.focus(); i.scrollIntoView({ block: 'center', behavior: 'smooth' }); };
const q16Go = (k, sub) => () => navTo(k, sub);
const q16Sec = sel => () => { const e = $(sel); if (e) e.scrollIntoView({ block: 'start', behavior: 'smooth' }); };
const QA16 = {
  today: [
    ['write', '✏️', 'Yaz', q16Focus('#cmdIn')],
    ['goals', '🎯', 'Haftanın hedefleri', () => wgEdit()],
    ['what', '✨', 'Ne yapsam?', q16A('t4-what')],
    ['focus', '⏱', 'Odaklan', q16A('tool-open', { k: 'pomo' })],
    ['close', '🌙', 'Günü kapat', q16A('day-close')],
    ['share', '📤', 'Günü paylaş', q16A('g15-day-share')],
    ['speak', '🔊', 'Günü dinle', q16A('day-speak'), () => !!window.speechSynthesis],
    ['overdue', '⏩', 'Gecikmişleri bugüne al', q16A('ov-all-today')],
    ['weekly', '📊', 'Haftalık özet', q16A('weekly')]
  ],
  agenda: [
    ['write', '✏️', 'Yaz', q16Focus('#cmdIn')],
    ['free', '🕳', 'Boş zaman bul', () => fz16Open()],
    ['today', '📍', 'Bugüne git', q16A('ag-today')],
    ['cd', '⏳', 'Geri sayım ekle', q16A('cd13-edit')],
    ['list', '☰', 'Liste', q16A('ag-view', { v: 'list' })],
    ['week', '🗓', 'Hafta', q16A('ag-view', { v: 'week' })],
    ['month', '📅', 'Ay', q16A('ag-view', { v: 'month' })],
    ['search', '🔎', 'Ajandada ara', q16Focus('#g15AgQ')],
    ['cfg', '⚙️', 'Ajanda ayarları', q16A('ag-settings')]
  ],
  pencere: [
    ['line', '✍️', 'Bir satır yaz', q16Focus('#penLine')],
    ['mine', '🕰', 'Senin geçmişin', q16Sec('.pen-c.mine')],
    ['later', '🔖', 'Sonra oku', q16Sec('.pen-c.later')],
    ['wiki', '🎲', 'Yeni merak', q16A('wiki-next')],
    ['quote', '💬', 'Sözü paylaş', q16A('sz15-share')],
    ['clock', '🌍', 'Şehirleri seç', q16A('ck15-edit')],
    ['edit', '⚙️', 'Bölümleri düzenle', q16A('pen-edit')]
  ],
  info: [
    ['note', '📝', 'Yeni not', q16A('new-note')],
    ['list', '☑️', 'Liste', q16A('new-list')],
    ['search', '🔎', 'Notlarda ara', q16Focus('#noteSearch')],
    ['arch', '🗄', 'Arşiv', () => { S.noteArch = !S.noteArch; render(); }],
    ['ink', '🖊', 'Kalem notu', q16A('new-ink')],
    ['voice', '🎙', 'Sesli not', q16A('new-voice'), () => !!(window.SpeechRecognition || window.webkitSpeechRecognition)],
    ['tpl', '📋', 'Şablondan', q16A('quick', { k: 'tpl' })],
    ['tags', '#', 'Etiketler', q16A('manage-tags', { scope: 'note' })]
  ],
  mail: [
    ['refresh', '🔄', 'Yenile', q16A('gm-refresh')],
    ['unread', '✉️', 'Okunmamışlar', () => { S.gm16f = S.gm16f === 'unread' ? '' : 'unread'; S.mailSub = 'inbox'; render(); }],
    ['search', '🔎', 'Postada ara', q16Focus('#gmSearch input')],
    ['allread', '✅', 'Hepsini okundu yap', q16A('g15-allread')],
    ['subs', '📰', 'Abonelikler', q16A('mail-sub', { k: 'subs' })],
    ['clean', '🧹', 'Otomatik temizlik', q16A('mail-sub', { k: 'clean' })]
  ],
  tools: [
    ['calc', '🧮', 'Hesap makinesi', q16A('tool-open', { k: 'calc' })],
    ['quick', '⚡', 'Hızlı hesap', q16Focus('#qc16In')],
    ['timer', '⏲', 'Zamanlayıcı', q16A('tool-open', { k: 'timer' })],
    ['pomo', '⏱', 'Odak sayacı', q16A('tool-open', { k: 'pomo' })],
    ['dates', '📅', 'Tarih hesabı', q16A('tool-open', { k: 'dates' })],
    ['units', '↔️', 'Birim çevirici', q16A('tool-open', { k: 'units' })],
    ['loan', '％', 'Kredi', q16A('tool-open', { k: 'loan' })],
    ['decide', '🎲', 'Karar verici', q16A('tool-open', { k: 'decide' })],
    ['games', '🎮', 'Oyunlar', q16Go('tools', 'games')]
  ],
  games: [
    ['rand', '🎲', 'Rastgele oyun', q16A('g14-rand')],
    ['last', '▶️', 'Son oyuna dön', () => { const k = lsGet('pusula.lastGame', ''); if (k) q16A('game-open', { k })(); else toast(Lx('Henüz oyun açmadın', 'No game yet')); }],
    ['word', '🔤', 'Günün kelimesi', q16A('game-open', { k: 'wordtr' })],
    ['stats', '📈', 'İstatistikler', q16A('g8-stats')],
    ['mines', '💣', 'Mayın', q16A('game-open', { k: 'mines' })],
    ['sudoku', '🔢', 'Sudoku', q16A('game-open', { k: 'sudoku' })],
    ['bkbi', '🔠', 'BKBİ', q16A('game-open', { k: 'bkbi' })],
    ['tools', '🧰', 'Araçlar', q16Go('tools', 'tools')]
  ],
  menu: [
    ['settings', '⚙️', 'Ayarlar', q16A('open-settings')],
    ['year', '📆', 'Yıl özeti', q16A('yr13-open')],
    ['badges', '🏅', 'Rozetler', q16A('badges')],
    ['undo', '↩️', 'Son işlemler', q16A('undo-open')],
    ['weekly', '📊', 'Haftalık özet', q16A('weekly')],
    ['names', '🏷', 'Bölüm adları', q16A('names')],
    ['nav', '🧭', 'Alt menüyü düzenle', q16A('nav-edit')]
  ],
  settings: [
    ['sync', '🔄', 'Şimdi eşitle', q16A('sync-now')],
    ['backup', '💾', 'Yedeği gönder', q16A('share-backup')],
    ['health', '🩺', 'Veri sağlığı', q16A('dh13-open')],
    ['update', '⬆️', 'Güncellemeleri denetle', q16A('check-update')],
    ['hist', '🗒', 'Sürüm geçmişi', q16A('st15-hist')],
    ['snaps', '🗂', 'Otomatik yedekler', q16A('snapshots')]
  ]
};
const Q16_NAME = { today: () => TL('today'), agenda: () => TL('agenda'), pencere: () => TL('pencere'), info: () => TL('info'), mail: () => TL('mail'), tools: () => tr('Araçlar'), games: () => tr('Oyunlar'), menu: () => Lx('Menü', 'Menu'), settings: () => TL('settings') };
const q16Key = () => S.tab === 'tools' ? (S.toolsSub === 'games' ? 'games' : 'tools') : S.tab;
const q16All = k => (QA16[k] || []).filter(x => !x[4] || x[4]());
function q16Strip(k) { const all = q16All(k), cfg = ((settings().qa16 || {})[k]); const ids = Array.isArray(cfg) ? cfg : all.slice(0, 4).map(x => x[0]); return ids.map(id => all.find(x => x[0] === id)).filter(Boolean); }
function q16Html() {
  const k = q16Key(); if (!QA16[k] || settings().qa16off) return '';
  return '<div class="qa16-in">' + q16Strip(k).map(x => '<button class="qa16-c" data-act="q16-run" data-k="' + k + '" data-id="' + x[0] + '"><i>' + x[1] + '</i><span>' + esc(tr(x[2])) + '</span></button>').join('') +
    '<button class="qa16-c more" data-act="q16-panel" aria-label="' + esc(Lx('Hızlı panel', 'Quick panel')) + '"><i>⋯</i><span>' + Lx('Tümü', 'All') + '</span></button></div>';
}
function q16Panel() {
  const k = q16Key(), all = q16All(k), on = q16Strip(k).map(x => x[0]);
  openSheet(sheetHead(esc(Lx('Hızlı · ', 'Quick · ') + Q16_NAME[k]())) + '<div class="sheet-body"><div class="qa16-grid">' + all.map(x => '<button class="qa16-g" data-act="q16-run" data-k="' + k + '" data-id="' + x[0] + '"><i>' + x[1] + '</i><span>' + esc(tr(x[2])) + '</span></button>').join('') + '</div>' +
    '<div class="set-sub">' + Lx('Şeritte görünenler (en çok 4)', 'Shown in the strip (up to 4)') + '</div><div class="chips" id="qa16Pick">' + all.map(x => '<button class="chip ' + (on.includes(x[0]) ? 'on' : '') + '" data-act="q16-pick" data-k="' + k + '" data-id="' + x[0] + '">' + x[1] + ' ' + esc(tr(x[2])) + '</button>').join('') + '</div>' +
    '<div class="qa16-foot"><button class="link sm" data-act="q16-reset" data-k="' + k + '">' + Lx('Varsayılana dön', 'Reset') + '</button><button class="link sm" data-act="q16-off">' + Lx('Şeridi her sayfada gizle', 'Hide the strip everywhere') + '</button></div></div>', { onClose: () => setTimeout(render, 0) });
}
Object.assign(ACTIONS, {
  'q16-run': el => { const x = (QA16[el.dataset.k] || []).find(y => y[0] === el.dataset.id); if (!x) return; const inPanel = !!el.closest('#sheetRoot'); if (inPanel) closeSheet(); setTimeout(() => x[3](), inPanel ? 60 : 0); },
  'q16-panel': () => q16Panel(),
  'q16-pick': async el => { const k = el.dataset.k, st = settings(); st.qa16 = Object.assign({}, st.qa16 || {}); let L = q16Strip(k).map(x => x[0]); const id = el.dataset.id; if (L.includes(id)) L = L.filter(x => x !== id); else { if (L.length >= 4) return toast(Lx('Şeritte en çok 4 kısayol olur', 'Up to 4 shortcuts')); L.push(id); } st.qa16[k] = L; await save(st, { silent: true }); el.classList.toggle('on', L.includes(id)); },
  'q16-reset': async el => { const st = settings(); st.qa16 = Object.assign({}, st.qa16 || {}); delete st.qa16[el.dataset.k]; await save(st, { silent: true }); q16Panel(); },
  'q16-off': async () => { const st = settings(); st.qa16off = true; await save(st, { silent: true }); closeSheet(); toast(Lx('Hızlı şerit gizlendi. Menü › Hızlı ayarlar’dan açabilirsin.', 'Quick strip hidden. Turn it on in Menu › Quick settings.')); }
});
document.addEventListener('DOMContentLoaded', () => { const v = $('#view'); if (v && !$('#qaBar')) v.insertAdjacentHTML('beforebegin', '<div id="qaBar" class="qa16"></div>'); });
(function () {
  const rn = render;
  window.render = function () {
    const r = rn.apply(this, arguments); const b = $('#qaBar'); if (b) { domSet(b, q16Html()); b.hidden = !b.innerHTML; translateTree(b); }
    if (S.tab && S.tab !== 'settings') lsSet('pusula.lastTab', S.tab);
    return r;
  };
  const go = ACTIONS['game-open']; ACTIONS['game-open'] = el => { if (el && el.dataset && el.dataset.k) lsSet('pusula.lastGame', el.dataset.k); return go(el); };
})();

/* ===================== Bugün: bu haftanın 3 hedefi ===================== */
const isoWeek = d => { const t = parseYmd(d); t.setDate(t.getDate() + 3 - (t.getDay() + 6) % 7); const w1 = new Date(t.getFullYear(), 0, 4); return t.getFullYear() + '-W' + pad(1 + Math.round(((t - w1) / 86400000 - 3 + (w1.getDay() + 6) % 7) / 7)); };
const wgGet = () => { const x = tdGet('weekGoals', null), w = isoWeek(today()); return x && x.w === w ? x : { w, items: [], prev: x && x.items && x.items.length ? [x.items.filter(i => i.done).length, x.items.length] : null }; };
const wgPut = x => tdSet('weekGoals', { w: x.w, items: x.items });
function wgHtml() {
  const g = wgGet(); if (!g.items.length) return '<button class="wg16-empty" data-act="wg16-edit">🎯 ' + Lx('Bu hafta için en çok 3 hedef koy', 'Set up to 3 goals for this week') + (g.prev ? ' <small>· ' + Lx('geçen hafta ' + g.prev[0] + '/' + g.prev[1], 'last week ' + g.prev[0] + '/' + g.prev[1]) + '</small>' : '') + '</button>';
  const d = g.items.filter(i => i.done).length, left = 7 - dow(today());
  return '<section class="wg16"><div class="wg16-h"><b>🎯 ' + Lx('Bu hafta', 'This week') + '</b><span>' + d + '/' + g.items.length + ' · ' + Lx(left === 1 ? 'son gün' : left + ' gün kaldı', left === 1 ? 'last day' : left + ' days left') + '</span><button class="icon-btn" data-act="wg16-edit" aria-label="' + esc(Lx('Düzenle', 'Edit')) + '">' + icon('pen', 'sm') + '</button></div>' +
    g.items.map(i => '<button class="wg16-i' + (i.done ? ' done' : '') + '" data-act="wg16-tg" data-id="' + i.id + '"><span class="check ' + (i.done ? 'on' : '') + '">' + icon('check') + '</span><span class="u">' + esc(i.t) + '</span></button>').join('') + '</section>';
}
function wgEdit() {
  const g = wgGet(), v = i => esc((g.items[i] || {}).t || '');
  openSheet(sheetHead(Lx('Bu haftanın hedefleri', 'This week’s goals')) + '<div class="sheet-body"><p class="muted sm" style="margin-top:0">' + Lx('Haftayı anlamlı kılacak en çok 3 şey. Pazartesi yeni hafta başlar; bitenler Bugün’de işaretlenir.', 'Up to 3 things that make the week count. A new week starts on Monday.') + '</p>' +
    [0, 1, 2].map(i => '<input class="input wg16-in" data-i="' + i + '" maxlength="80" placeholder="' + (i + 1) + '. ' + esc(Lx('hedef', 'goal')) + '" value="' + v(i) + '" autocomplete="off">').join('') +
    '</div><div class="sheet-foot"><button class="btn primary" data-act="wg16-save">' + tr('Kaydet') + '</button></div>');
  setTimeout(() => { const i = $('#sheetRoot .wg16-in'); if (i && !i.value) i.focus(); }, 80);
}
Object.assign(ACTIONS, {
  'wg16-edit': () => wgEdit(),
  'wg16-save': () => { const g = wgGet(); const old = g.items; g.items = $$('#sheetRoot .wg16-in').map(i => i.value.trim()).filter(Boolean).slice(0, 3).map(t => { const o = old.find(x => x.t === t); return o || { id: uid(), t, done: false }; }); wgPut(g); closeSheet(); render(); },
  'wg16-tg': el => { const g = wgGet(), i = g.items.find(x => x.id === el.dataset.id); if (!i) return; i.done = !i.done; wgPut(g); render(); if (i.done && g.items.every(x => x.done)) toast('🎉 ' + Lx('Haftanın bütün hedefleri tamam!', 'All goals of the week done!')); }
});
(function () {
  const vt = viewToday;
  window.viewToday = function () { const h = vt.apply(this, arguments), k = h.indexOf('<div class="t4-head"'); return k < 0 ? h : h.slice(0, k) + wgHtml() + h.slice(k); };
})();

/* ===================== Ajanda: boş zaman bul ===================== */
function fz16Slots(dur, from, to) {
  const out = [], c = agCfg();
  for (let i = 0; i < 7 && out.length < 12; i++) {
    const d = addDays(today(), i); let start = fzM(from), end = fzM(to);
    if (i === 0) { const n = new Date(); start = Math.max(start, Math.ceil((n.getHours() * 60 + n.getMinutes() + 10) / 15) * 15); }
    const busy = agDay(d, c).filter(x => x.time && !x.done).map(x => { const s = fzM(x.time); return [s, x.end ? Math.max(s + 15, fzM(x.end)) : s + (x.t === 'task' ? 30 : 60)]; }).sort((a, b) => a[0] - b[0]);
    let t = start;
    for (const [s, e] of busy.concat([[end, end]])) { if (s - t >= dur && t < end) out.push({ d, s: t, e: Math.min(s, end) }); t = Math.max(t, e); if (t >= end) break; }
  }
  return out;
}
const fzM = s => { const p = String(s || '').split(':'); return (+p[0] || 0) * 60 + (+p[1] || 0); };
const fzT = m => pad(Math.floor(m / 60)) + ':' + pad(m % 60);
let FZ16 = { dur: 60 };
function fz16Open() {
  const st = settings(), from = st.fzFrom || '08:00', to = st.fzTo || '22:00', L = fz16Slots(FZ16.dur, from, to);
  openSheet(sheetHead(Lx('Boş zaman bul', 'Find free time')) + '<div class="sheet-body"><div class="seg">' + [30, 60, 90, 120].map(m => '<button class="' + (FZ16.dur === m ? 'on' : '') + '" data-act="fz16-dur" data-v="' + m + '">' + (m < 60 ? m + Lx(' dk', ' min') : (m / 60) + Lx(' saat', ' h')) + '</button>').join('') + '</div>' +
    '<p class="muted sm">' + Lx('Önümüzdeki 7 gün, ' + from + '–' + to + ' arası; saatli işler ve takvim etkinlikleri dolu sayılır. Birine dokun, o güne o saatle yaz.', 'Next 7 days, ' + from + '–' + to + '. Tap one to plan something there.') + '</p>' +
    (L.length ? '<div class="fz16-l">' + L.map(x => '<button class="fz16-s" data-act="fz16-pick" data-d="' + x.d + '" data-t="' + fzT(x.s) + '"><b>' + esc(relDay(x.d) === fmtShort(x.d) ? fmtLong(x.d) : relDay(x.d) + ' · ' + fmtShort(x.d)) + '</b><span>' + fzT(x.s) + '–' + fzT(x.e) + '</span><small>' + Math.round((x.e - x.s) / 6) / 10 + Lx(' sa boş', ' h free') + '</small></button>').join('') + '</div>' : '<div class="empty">' + Lx('Bu sürede boşluk yok. Daha kısa bir süre seç.', 'No free slot. Try a shorter one.') + '</div>') +
    '<div class="field-row" style="margin-top:12px"><label class="field"><span>' + Lx('Gün başı', 'Day starts') + '</span><input type="time" class="input" id="fzFrom" value="' + from + '"></label><label class="field"><span>' + Lx('Gün sonu', 'Day ends') + '</span><input type="time" class="input" id="fzTo" value="' + to + '"></label></div></div>');
}
Object.assign(ACTIONS, {
  'fz16-dur': el => { FZ16.dur = +el.dataset.v; fz16Open(); },
  'fz16-pick': el => { closeSheet(); if (S.tab !== 'agenda') navTo('agenda'); setTimeout(() => { ACTIONS['ag-add'](q16El('ag-add', { d: el.dataset.d })); setTimeout(() => { const i = $('#cmdIn'); if (i) { i.value = el.dataset.t + ' '; i.focus(); i.dispatchEvent(new Event('input', { bubbles: true })); } }, 120); }, 80); }
});
document.addEventListener('change', async e => { if (e.target.id !== 'fzFrom' && e.target.id !== 'fzTo') return; const st = settings(); st[e.target.id] = e.target.value || (e.target.id === 'fzFrom' ? '08:00' : '22:00'); await save(st, { silent: true }); fz16Open(); });

/* ===================== Ufuk: senin geçmişin ===================== */
PEN_SEC.mine = ['Senin geçmişin', 'Your past']; PEN_DEF.splice(Math.max(0, PEN_DEF.indexOf('line') + 1), 0, 'mine');
(function () { const po = penOrder; window.penOrder = function () { const o = po.apply(this, arguments), saved = penCfg().order || []; if (saved.includes('mine') || !o.includes('line')) return o; const r = o.filter(k => k !== 'mine'); r.splice(r.indexOf('line') + 1, 0, 'mine'); return r; }; })();
function mineDay(d) {
  const t0 = parseYmd(d).getTime(), t1 = t0 + 86400000, inD = ms => ms >= t0 && ms < t1;
  const done = list('task').filter(t => t.doneAt && inD(t.doneAt)).map(t => t.title);
  list('routine').forEach(r => (r.hist || []).forEach(h => { if (h.d === d) done.push(r.title); }));
  const notes = list('note').filter(n => n.created && inD(n.created)).map(n => noteTitle(n));
  const line = tdGet('pen.line.' + d, ''), day = typeof dayGet === 'function' ? dayGet(d) : null;
  return { done, notes, line: typeof line === 'string' ? line : (line && line.t) || '', mood: day && day.mood != null && typeof MOODS !== 'undefined' ? MOODS[day.mood] : '', note: day && day.note };
}
PEN_VIEW.mine = function () {
  const back = [[7, Lx('Geçen hafta bugün', 'A week ago')], [30, Lx('Bir ay önce', 'A month ago')], [91, Lx('Üç ay önce', 'Three months ago')], [365, Lx('Bir yıl önce', 'A year ago')]];
  const rows = back.map(([n, lab]) => { const d = addDays(today(), -n), x = mineDay(d); const bits = [];
    if (x.mood) bits.push('<span class="mn16-mood">' + x.mood + '</span>');
    if (x.line) bits.push('<q>' + esc(x.line) + '</q>'); if (x.note) bits.push('<q>' + esc(x.note) + '</q>');
    if (x.done.length) bits.push('<span>✓ ' + esc(x.done.slice(0, 3).join(' · ')) + (x.done.length > 3 ? ' +' + (x.done.length - 3) : '') + '</span>');
    if (x.notes.length) bits.push('<span>📝 ' + esc(x.notes.slice(0, 2).join(' · ')) + '</span>');
    return bits.length ? '<div class="mn16-r"><small>' + lab + ' · ' + esc(fmtShort(d)) + '</small>' + bits.join('') + '</div>' : ''; }).join('');
  return '<section class="card pen-c mine">' + penHead('mine') + (rows || '<p class="muted sm" style="margin:4px 0">' + Lx('Kullandıkça burada bir hafta, bir ay, üç ay ve bir yıl önce bugün ne yaptığın görünür: bitirdiğin işler, yazdığın notlar, günün bir satırı.', 'As you use the app, what you did a week, a month and a year ago appears here.') + '</p>') + '</section>';
};

/* ===================== Bilgi: not arşivi ===================== */
const noteArchived = n => !!n.archived;
(function () {
  const nl = notesList;
  window.notesList = function () { // arşivdekiler normal listede görünmez; Arşiv açıkken yalnız onlar
    const hid = []; S.items.forEach(it => { if (it.type === 'note' && !it.deleted && (noteArchived(it) !== !!S.noteArch)) { it.deleted = true; hid.push(it); } });
    try { return nl.apply(this, arguments); } finally { hid.forEach(it => { it.deleted = false; }); }
  };
  const vn = viewNotes;
  window.viewNotes = function () {
    const h = vn.apply(this, arguments), n = list('note').filter(noteArchived).length; if (!n && !S.noteArch) return h;
    const bar = '<div class="na16"><button class="chip sm ' + (S.noteArch ? 'on' : '') + '" data-act="na16-tg">🗄 ' + Lx('Arşiv', 'Archive') + ' · ' + n + '</button>' + (S.noteArch ? '<span class="muted sm">' + Lx('Arşivdeki notlar listede ve aramada görünmez.', 'Archived notes are hidden from the list.') + '</span>' : '') + '</div>';
    const k = h.indexOf('<div id="notesList">'); return k < 0 ? h : h.slice(0, k) + bar + h.slice(k);
  };
  const on = openNote;
  window.openNote = function (n) {
    const r = on.apply(this, arguments), m = $('#noteMore'), E = S.noteEd;
    if (m && E && !m.querySelector('[data-act="na16-arch"]')) m.insertAdjacentHTML('beforeend', '<button class="btn sm-btn" data-act="na16-arch">🗄 <span>' + (E.d.archived ? Lx('Arşivden çıkar', 'Unarchive') : Lx('Arşivle', 'Archive')) + '</span></button>');
    return r;
  };
})();
Object.assign(ACTIONS, {
  'na16-tg': () => { S.noteArch = !S.noteArch; render(); },
  'na16-arch': async () => {
    const E = S.noteEd; if (!E) return; const d = E.d, was = !!d.archived; if (!d.title && !d.body && !(d.items || []).length) return toast(Lx('Boş not arşivlenmez', 'Empty note'));
    d.archived = !was; if (d.archived) d.pinned = false; E.saved = true; await save(d, { silent: true }); closeSheet();
    toast(d.archived ? Lx('Not arşivlendi', 'Note archived') : Lx('Not arşivden çıktı', 'Note unarchived'), { label: tr('Geri al'), fn: async () => { d.archived = was; await save(d); } });
  }
});

/* ===================== Posta: hızlı süzgeç ===================== */
const GM16F = [['', 'Hepsi', 'All'], ['unread', 'Okunmamış', 'Unread'], ['star', 'Yıldızlı', 'Starred'], ['today', 'Bugün', 'Today']];
(function () {
  if (typeof viewInbox !== 'function') return;
  const vi = viewInbox;
  window.viewInbox = function () {
    const f = S.gm16f || '', all = Mail.msgs || [];
    if (!Mail.on() || !all.length) return vi.apply(this, arguments);
    const t0 = parseYmd(today()).getTime(), ok = m => f === 'unread' ? (m.labels || []).includes('UNREAD') : f === 'star' ? (m.labels || []).includes('STARRED') : f === 'today' ? (m.date || 0) >= t0 : true;
    const n = k => all.filter(m => k === 'unread' ? (m.labels || []).includes('UNREAD') : k === 'star' ? (m.labels || []).includes('STARRED') : k === 'today' ? (m.date || 0) >= t0 : true).length;
    let h; if (f) { Mail.msgs = all.filter(ok); try { h = vi.apply(this, arguments); } finally { Mail.msgs = all; } } else h = vi.apply(this, arguments);
    const chips = '<div class="chips gm16f">' + GM16F.map(x => '<button class="chip sm ' + (f === x[0] ? 'on' : '') + '" data-act="gm16-f" data-k="' + x[0] + '">' + Lx(x[1], x[2]) + (x[0] ? ' · ' + n(x[0]) : '') + '</button>').join('') + '</div>';
    return chips + h;
  };
})();
ACTIONS['gm16-f'] = el => { S.gm16f = el.dataset.k; render(); };

/* ===================== Araçlar: hızlı hesap satırı ===================== */
function qc16Calc(q) {
  q = String(q || '').trim(); if (!q) return null;
  const u = typeof unitConv === 'function' ? unitConv(q) : null; if (u) return u[1];
  const d = typeof dateCalc === 'function' ? dateCalc(q) : null; if (d) return d[1];
  const v = calcEvalQ(q); if (v != null) return (Math.round(v * 1e6) / 1e6).toLocaleString(TR, { maximumFractionDigits: 6 });
  return '';
}
(function () {
  const vt = viewTools;
  window.viewTools = function () {
    const h = vt.apply(this, arguments); if (S.toolsSub === 'games') return h;
    const box = '<div class="qc16"><div class="search">' + icon('calc') + '<input id="qc16In" placeholder="' + esc(Lx('Hızlı hesap: 1250*12 · 5 km mil · 45 gün sonra', 'Quick: 1250*12 · 5 km mi · 45 days later')) + '" autocomplete="off" enterkeyhint="done" inputmode="text"></div><div id="qc16Out" class="qc16-o" hidden></div></div>';
    const k = h.indexOf('<div class="tool-grid'); return k < 0 ? box + h : h.slice(0, k) + box + h.slice(k);
  };
})();
document.addEventListener('input', e => { if (e.target.id !== 'qc16In') return; const o = $('#qc16Out'), r = qc16Calc(e.target.value); if (!o) return; o.hidden = r === null; o.innerHTML = r ? '<span>=</span><b>' + esc(r) + '</b><button class="link sm" data-act="g13-copy" data-v="' + esc(r) + '">' + Lx('Kopyala', 'Copy') + '</button>' : '<span class="muted sm">' + Lx('İşlem, birim (5 km mil) ya da tarih (45 gün sonra) yaz', 'Type math, units or a date') + '</span>'; });
document.addEventListener('keydown', e => { if (e.target.id !== 'qc16In' || e.key !== 'Enter') return; e.preventDefault(); const r = qc16Calc(e.target.value); if (r) { try { navigator.clipboard.writeText(r); toast(Lx('Sonuç kopyalandı: ', 'Copied: ') + r); } catch (x) { toast(r); } } });

/* ===================== Menü: hızlı ayarlar ===================== */
(function () {
  const vm = viewMenu;
  window.viewMenu = function () {
    const h = vm.apply(this, arguments), st = settings(), fs = Number(st.fs) || 1, dark = currentTheme() === 'dark';
    const qs = '<div class="qs16"><button class="qs16-b" data-act="qs16-theme"><i>' + (dark ? '☀️' : '🌙') + '</i><span>' + (dark ? Lx('Açık', 'Light') : Lx('Koyu', 'Dark')) + '</span></button>' +
      '<div class="qs16-b fs"><button data-act="qs16-fs" data-d="-1" aria-label="' + esc(Lx('Yazıyı küçült', 'Smaller')) + '" ' + (fs <= 0.8 ? 'disabled' : '') + '>A−</button><span>%' + Math.round(fs * 100) + '</span><button data-act="qs16-fs" data-d="1" aria-label="' + esc(Lx('Yazıyı büyüt', 'Larger')) + '" ' + (fs >= 1 ? 'disabled' : '') + '>A+</button></div>' +
      '<button class="qs16-b' + (st.calm ? ' on' : '') + '" data-act="qs16-calm"><i>🍃</i><span>' + Lx('Sade hareket', 'Calm motion') + '</span></button>' +
      '<button class="qs16-b' + (st.qa16off ? '' : ' on') + '" data-act="qs16-qa"><i>⚡</i><span>' + Lx('Hızlı şerit', 'Quick strip') + '</span></button></div>';
    return h.replace('<div class="m6">', '<div class="m6"><div class="set-sub qs16-t">' + Lx('Hızlı ayarlar', 'Quick settings') + '</div>' + qs);
  };
})();
Object.assign(ACTIONS, {
  'qs16-theme': async () => { const st = settings(); st.theme = currentTheme() === 'dark' ? 'light' : 'dark'; await saveSettings(); },
  'qs16-fs': async el => { const st = settings(), L = [0.8, 0.9, 1], i = Math.max(0, L.indexOf(Number(st.fs) || 1)); st.fs = L[Math.min(2, Math.max(0, i + +el.dataset.d))]; await saveSettings(); },
  'qs16-calm': async () => { const st = settings(); st.calm = !st.calm; await saveSettings(); },
  'qs16-qa': async () => { const st = settings(); st.qa16off = !st.qa16off; await saveSettings(); }
});

/* ===================== Ayarlar: açılış sayfası ===================== */
(function () {
  const vs = viewSettings;
  window.viewSettings = function () {
    const h = vs.apply(this, arguments); if (S.tab !== 'settings' || (S.setQ || '').trim().length >= 2 || lsGet('pusula.setSub', 'look') !== 'use') return h;
    const cur = settings().startTab || 'today', opts = [['today', TL('today')], ['agenda', TL('agenda')], ['pencere', TL('pencere')], ['info', TL('info')], ['mail', TL('mail')], ['last', Lx('Kaldığım yer', 'Where I left off')]].filter(x => x[0] === 'last' || x[0] === 'today' || navAvail(x[0]));
    const row = '<div class="set-sub">' + Lx('Açılış sayfası', 'Start page') + '</div><p class="muted sm" style="margin:0 0 6px">' + Lx('Uygulama açılınca hangi sayfa gelsin?', 'Which page opens first?') + '</p><div class="chips">' + opts.map(x => '<button class="chip ' + (cur === x[0] ? 'on' : '') + '" data-act="st16-start" data-k="' + x[0] + '"><span class="u">' + esc(x[1]) + '</span></button>').join('') + '</div>';
    const k = h.lastIndexOf('</div>'); return h.slice(0, k) + row + h.slice(k);
  };
})();
ACTIONS['st16-start'] = async el => { const st = settings(); st.startTab = el.dataset.k; await save(st, { silent: true }); $$('[data-act="st16-start"]').forEach(b => b.classList.toggle('on', b === el)); toast(Lx('Açılış sayfası kaydedildi', 'Start page saved')); };
document.addEventListener('DOMContentLoaded', () => {
  if (typeof W27 !== 'undefined') return; const t0 = Date.now(), f = () => { if (!S.loaded) return Date.now() - t0 < 8000 && setTimeout(f, 150);
    if (new URLSearchParams(location.search).get('go')) return; const st = settings(); let k = st.startTab || 'today'; if (k === 'last') k = lsGet('pusula.lastTab', 'today');
    if (k && k !== 'today' && k !== 'settings' && S.tab === 'today' && (k === 'pencere' || k === 'menu' || navAvail(k) || NAV5.includes(k))) try { navTo(k); } catch (e) { /* yok */ } };
  setTimeout(f, 200);
});

/* ===================== ekranlar bir tık daha sıkı ===================== */
(function () {
  const at = applyTheme;
  window.applyTheme = function () { const r = at.apply(this, arguments); const R = document.documentElement, v = parseFloat(R.style.getPropertyValue('--fs')) || 1; R.style.setProperty('--fs', (v * 0.94).toFixed(3)); return r; };
})();

/* ===================== Bu sürümde yeni, sürüm geçmişi ===================== */
HIST.unshift(['5.7', 'Cüzdan kod ve veriyle tamamen silindi; oyunlar sıfırlamadan sonra eski bulmacaya dönmüyor, yeni görünüm ve tahminsiz Mayın; her sayfada hızlı şerit ve panel; haftanın hedefleri, boş zaman bul, senin geçmişin, not arşivi, posta süzgeci, hızlı hesap, hızlı ayarlar, açılış sayfası; ekranlar sıkılaştı.']);
NEW54.splice(0, NEW54.length,
  ['⚡', 'Her sayfada hızlı alan', 'Başlığın altında o sayfanın 4 kısayolu; “Tümü” bütün işleri açar. Şeritte ne olacağını oradan seçersin.'],
  ['🎮', 'Oyunlar', 'Sıfırlamadan sonra eski bulmacalar başka cihazdan geri gelmiyor. Oyun ekranları yenilendi; Mayın tahtaları artık tahmin gerektirmiyor.'],
  ['🗑', 'Cüzdan silindi', 'Kodu ve kayıtlarıyla. Silmeden önce bir yedek alındı.'],
  ['🎯', 'Bugün', 'Bu haftanın 3 hedefi; pazartesi yenilenir.'],
  ['🕳', 'Ajanda', 'Boş zaman bul: 30 dk – 2 saatlik boşlukları gösterir, dokununca oraya yazarsın.'],
  ['🕰', 'Ufuk', 'Senin geçmişin: bir hafta, bir ay, üç ay ve bir yıl önce bugün ne yaptığın.'],
  ['🗄', 'Bilgi', 'Not arşivi: notu silmeden listeden kaldır.'],
  ['✉️', 'Posta', 'Okunmamış, Yıldızlı, Bugün süzgeçleri.'],
  ['🧮', 'Araçlar', 'Hızlı hesap satırı: işlem, birim ve tarih aynı kutuda.'],
  ['☰', 'Menü', 'Hızlı ayarlar: koyu/açık, yazı boyutu, sade hareket.'],
  ['⚙️', 'Ayarlar', 'Kullanım › Açılış sayfası.']);
