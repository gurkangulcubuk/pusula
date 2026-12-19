/* PUSULA 5.5 — Cüzdan uygulamadan kalktı (yeniden kurulana kadar); Cüzdan ve oyun verilerini sıfırlama düğmesi;
   oyun salonu yenilendi, sıfırlamadan sonra günün bulmacaları da değişir */

/* ===================== Cüzdan hiçbir yerde görünmesin ===================== */
window.MONEY_OFF = true;
const MONEY_NAMES = ['money', 'mSummary', 'mMoves', 'mPay', 'mAccounts', 'mCats', 'mRegular', 'mCounters'];
[NAV5, NAV5_DEF, NAV_CAND, NAME_KEYS].forEach(a => { for (let i = a.length - 1; i >= 0; i--) if (MONEY_NAMES.includes(a[i])) a.splice(i, 1); });
(function () {
  const HIDE = { today: ['money', 'counters'], tabs: ['money'] };
  const orr = orderRows;
  window.orderRows = function (listKey, arr, labels) { // satırlar sıra numarasıyla çalışıyor; Cüzdan satırlarını yalnız gizle
    const h = orr.apply(this, arguments), hide = HIDE[listKey]; if (!hide || !Array.isArray(arr)) return h;
    const parts = h.split('<div class="set-row">').slice(1);
    return parts.length === arr.length ? parts.map((p, i) => hide.includes(arr[i].k) ? '' : '<div class="set-row">' + p).join('') : h;
  };
  const ob = g9OtherBody;
  window.g9OtherBody = function () {
    let h = ob.apply(this, arguments);
    h = h.replace(/<div class="set-sub">[^<]*<\/div><div class="set-row"><div class="grow">(?:(?!<div class="set-row)[\s\S])*?data-act="g9-money"[^>]*><\/button><\/div>/, '');
    h = h.replace(/<div class="set-row click danger" data-act="g11-wipe-money">[\s\S]*?(?=<div class="set-sub">)/, '');
    const row = '<div class="set-sub">' + Lx('Sıfırlama', 'Reset') + '</div><div class="set-row click danger" data-act="g14-reset">' + icon('trash') + '<div class="grow"><div>' + Lx('Cüzdan ve oyun verilerini sıfırla', 'Reset wallet and game data') + '</div><div class="sub">' + Lx('Görev, not, takvim, ayarlar ve uygulamanın yenilikleri kalır. Önce 7 gün saklanan bir yedek alınır.', 'Tasks, notes, calendar and settings stay. A 7-day backup is taken first.') + '</div></div></div>';
    const k = h.lastIndexOf('<div class="set-sub">'); return k < 0 ? h + row : h.slice(0, k) + row + h.slice(k);
  };
})();
ACTIONS['g9-money'] = () => {}; ACTIONS['g11-wipe-money'] = () => ACTIONS['g14-reset']();

/* ===================== sıfırlama: Cüzdan + oyunlar ===================== */
const gKeep = k => /^g2\.(set\.|bkbi\.cfg$|cfg$)/.test(k); // oyun ayarları ve seçili seviyeler kalır
const isGameData = i => i.type === 'tooldata' && String(i.key || '').startsWith(G_NS) && !gKeep(String(i.key));
async function g14Reset() {
  const all = [...S.items.values()].filter(i => !i.deleted), mItems = all.filter(i => MONEY_TYPES.includes(i.type)), gItems = all.filter(isGameData);
  const linked = all.filter(i => (i.type === 'task' || i.type === 'routine') && i.money);
  const cnt = t => mItems.filter(i => i.type === t).length;
  if (!ask(Lx('Silinecekler:\n· Cüzdan: ' + cnt('tx') + ' hareket, ' + cnt('regpay') + ' ödeme, ' + cnt('acct') + ' hesap, ' + cnt('counter') + ' sayaç, Cüzdan ayarları' + (linked.length ? ', ' + linked.length + ' görevdeki para bilgisi' : '') + '\n· Oyunlar: ' + gItems.length + ' kayıt (istatistikler, rekorlar, yarım oyunlar, günün görevi ve seri)\n\nGörevler, notlar, takvim, alışkanlıklar, ayarlar ve oyun ayarların kalır. Sıfırlamadan önce bir yedek alınır, 7 gün sonra kendiliğinden silinir. Devam edilsin mi?',
    'This deletes all wallet records and settings and ' + gItems.length + ' game records (stats, records, unfinished games). Tasks, notes, calendar and settings stay. A backup is kept for 7 days. Continue?'))) return;
  if (!ask(Lx('Son kez soruyorum: Cüzdan ve oyun verileri silinsin mi? Bütün cihazlarında silinir.', 'Last chance: delete wallet and game data on all your devices?'))) return;
  toast(Lx('Sıfırlanıyor…', 'Resetting…'));
  await autoSnapshot(true, Lx('Sıfırlama öncesi', 'Before reset'));
  const snaps = (await DB.getMeta('snaps')) || [], safe = snaps.filter(x => String(x.id).startsWith('pre-')).sort((a, b) => b.at - a.at)[0];
  if (safe) lsSet('pusula.resetSnap', JSON.stringify({ id: safe.id, until: Date.now() + 7 * 86400000 }));
  for (const x of snaps) { // eski yedeklerde de Cüzdan ve oyun verisi kalmasın (görev, not vb. durur)
    if (safe && x.id === safe.id) continue;
    const d = await DB.getMeta('snap:' + x.id); if (!d || !Array.isArray(d.items)) continue;
    const n0 = d.items.length; d.items = d.items.filter(i => !MONEY_TYPES.includes(i.type) && !isGameData(i)).map(i => { if (i.money) { i = Object.assign({}, i); delete i.money; } if (i.id === 'settings') { i = Object.assign({}, i); MONEY_KEYS.forEach(k => delete i[k]); } return i; });
    if (d.items.length !== n0) { await DB.setMeta('snap:' + x.id, d); x.n = d.items.length; }
  }
  await DB.setMeta('snaps', snaps);
  const now = Date.now();
  for (const it of mItems) { const o = { id: it.id, type: it.type, deleted: true, created: it.created || now }; if (it.gev) o.gev = it.gev; S.items.set(it.id, o); await save(o, { silent: true }); }
  for (const it of gItems) { const o = { id: it.id, type: 'tooldata', key: it.key, deleted: true, created: it.created || now }; S.items.set(it.id, o); await save(o, { silent: true }); }
  for (const it of linked) { delete it.money; if (it.type === 'routine') it.cost = null; await save(it, { silent: true }); }
  const st = settings(); MONEY_KEYS.forEach(k => { delete st[k]; });
  st.tabs = (st.tabs || []).map(x => x.k === 'money' ? Object.assign({}, x, { on: false }) : x);
  if (Array.isArray(st.nav5)) st.nav5 = st.nav5.filter(k => k !== 'money');
  st.gSalt = uid(); // günün kelimesi ve BKBİ turları da yenilensin
  await save(st, { silent: true });
  if (typeof Cal !== 'undefined' && Cal.ready()) Cal.flushRoutines().catch(() => {}); // Google Takvim'deki ödeme kopyaları
  Drive.schedule(300);
  toast(Lx('Cüzdan ve oyunlar sıfırlandı. Uygulama yenileniyor…', 'Wallet and games reset. Reloading…'), null, 4000);
  setTimeout(() => { Drive.flushNow(); }, 500);
  setTimeout(() => location.reload(), 3500); // bellekteki yarım oyunlar da gitsin
}
ACTIONS['g14-reset'] = () => g14Reset();
document.addEventListener('DOMContentLoaded', () => setTimeout(async () => { // 7 günü dolan sıfırlama yedeğini sil
  try { const r = JSON.parse(lsGet('pusula.resetSnap', 'null')); if (!r || Date.now() < r.until) return; await DB.delMeta('snap:' + r.id); const L = ((await DB.getMeta('snaps')) || []).filter(x => x.id !== r.id); await DB.setMeta('snaps', L); lsSet('pusula.resetSnap', 'null'); } catch (e) { /* sonra */ }
}, 8000));

/* sıfırlamadan sonra günlük bulmacalar değişsin: tohum, eşitlenen tuzla karışır (her cihazda aynı) */
(function () { const so = seedOf; window.seedOf = s => { const t = (settings() || {}).gSalt; return so(t ? s + '|' + t : s); }; })();

/* ===================== oyun salonu ===================== */
const G14_COL = { mines: '#F87171', sudoku: '#60A5FA', wordtr: '#34D399', worden: '#2DD4BF', bkbi: '#FBBF24', nono: '#A78BFA', hunt: '#FB923C', code: '#F472B6' };
(function () {
  const vt = viewTools;
  window.viewTools = function () {
    const h = vt.apply(this, arguments); if (S.toolsSub !== 'games') return h;
    const cut = (a, b) => { const i = h.indexOf(a); if (i < 0) return ''; const j = b ? h.indexOf(b, i + a.length) : h.length; return h.slice(i, j < 0 ? h.length : j); };
    const seg = cut('<div class="seg plan-seg">', '<div class="card g6-sum'), day = cut('<div class="g11-day">', '<div class="card g13-chal'), chal = cut('<div class="card g13-chal', '<button class="btn block g8-statbtn"'), grid = cut('<div class="tool-grid">');
    if (!seg || !grid) return h;
    let ms = { p: 0, w: 0 }; try { ms = g6MonthSum(); } catch (e) { /* yok */ }
    const mon = parseYmd(today()).toLocaleDateString(TR, { month: 'long' }), st = typeof gStreak === 'function' ? gStreak() : 0;
    const hero = '<div class="gh14"><div class="gh14-top"><div><b class="gh14-t">' + Lx('Oyun salonu', 'Game room') + '</b><span class="gh14-s">' + esc(mon.charAt(0).toLocaleUpperCase(TR) + mon.slice(1)) + ' · ' + (ms.p ? Lx(ms.p + ' oyun · ' + ms.w + ' galibiyet', ms.p + ' played · ' + ms.w + ' won') : Lx('henüz oyun yok', 'no games yet')) + '</span></div>' + (st ? '<span class="gh14-fire">🔥 ' + st + '</span>' : '') + '</div>' +
      '<div class="gh14-b"><button class="btn" data-act="g14-rand">🎲 <span>' + Lx('Rastgele oyun', 'Random game') + '</span></button><button class="btn" data-act="g8-stats">' + icon('chart', 'sm') + ' <span>' + Lx('İstatistikler', 'Stats') + '</span></button></div></div>';
    return seg + hero + chal.replace(/<span>🔥[^<]*<\/span>/, '') + day + '<div class="gh14-h">' + Lx('Oyunlar', 'Games') + '</div>' + grid.replace(/data-act="game-open" data-k="(\w+)"/g, (m, k) => m + (G14_COL[k] ? ' style="--tc:' + G14_COL[k] + '"' : ''));
  };
})();
ACTIONS['g14-rand'] = () => { const g = GAMES[Math.floor(Math.random() * GAMES.length)]; toast('🎲 ' + tr(g[1])); setTimeout(() => ACTIONS['game-open']({ dataset: { k: g[0] } }), 350); };
NEW54.unshift(['🧹', 'Sıfırlama', 'Ayarlar › Diğer › “Cüzdan ve oyun verilerini sıfırla”: Cüzdan ve oyun verileri silinir, günün bulmacaları da yenilenir; görev, not, takvim ve ayarlar kalır. Cüzdan uygulamadan kaldırıldı.'], ['🎮', 'Oyun salonu', 'Oyunlar sekmesi baştan: her oyunun kendi rengi (oyun ekranında da), rastgele oyun düğmesi, toplu üst kart.']);
