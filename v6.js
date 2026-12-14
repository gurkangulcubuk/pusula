/* PUSULA 4.3 — oyunlar: seviye her an değişir, aylık rekorlar, yeni sezon sıfırlaması */

/* ===================== seviye seçici: hiçbir zaman kilitli değil ===================== */
window.gLvBar = (g, cur, act) => {
  const L = GDEF[g].lv, d = L.find(x => x[0] === cur) || L[0];
  return '<div class="seg tool-seg g-lv">' + L.map(x => '<button class="' + (x[0] === cur ? 'on' : '') + '" data-act="' + act + '" data-v="' + x[0] + '">' + tr(x[1]) + '</button>').join('') + '</div>' +
    '<p class="muted sm g-lv-d">' + esc(tr(d[2])) + ((g === 'wordtr' || g === 'worden') && WG.mode === 'daily' ? ' · ' + esc(Lx('her seviyenin kendi günlük kelimesi var', 'each level has its own daily word')) : '') + '</p>';
};
const G6_MID = () => Lx('Bu oyun yarıda kalacak. Seviye değişip yeni oyun başlasın mı?', 'This game will be abandoned. Switch level and start a new game?');

/* ===================== Kelime: günlük kelime seviye başına ===================== */
const W6_LVI = { normal: 0, easy: 1, hard: 2, expert: 3 };
window.wordFor = (lang, mode, lv) => {
  const ans = WD[lang].answers;
  if (mode === 'daily') { const x = ((dayIndex() + 7919 * (W6_LVI[lv] || 0)) * 2654435761) >>> 0; return ans[x % ans.length]; }
  return ans[rnd(ans.length)];
};
const w6Key = (lang, mode, lv) => G_NS + 'word.' + lang + '.' + mode + (mode === 'daily' ? '.' + lv : '');
window.wState = (lang, mode) => {
  const lv = gLv('word' + lang); let s = tdGet(w6Key(lang, mode, lv), null);
  if (mode === 'daily') { if (!s || s.day !== today()) s = { day: today(), target: wordFor(lang, 'daily', lv), guesses: [], cur: '', done: false, won: false, lv }; s.lv = lv; }
  else { if (!s) s = { target: wordFor(lang, 'free'), guesses: [], cur: '', done: false, won: false, lv }; if (!s.guesses.length && !s.done) s.lv = lv; if (!W_TRIES[s.lv]) s.lv = lv; }
  return s;
};
window.wSave = (lang, mode, s) => {
  const key = w6Key(lang, mode, s.lv), prev = tdGet(key, null);
  if (!prev || prev.day !== s.day || prev.target !== s.target || prev.guesses.length !== s.guesses.length || prev.done !== s.done || prev.lv !== s.lv) tdSet(key, Object.assign({}, s, { cur: '' }));
};
Object.assign(ACTIONS, {
  'wd-lv': el => {
    const v = el.dataset.v, s = WG.s; if (!s || s.lv === v) return;
    if (WG.mode === 'free') {
      if (s.guesses.length && !s.done && !ask(G6_MID())) return;
      gLvSet(wGame(), v); WG.s = { target: wordFor(WG.lang, 'free'), guesses: [], cur: '', done: false, won: false, lv: v }; wSave(WG.lang, 'free', WG.s);
    } else { gLvSet(wGame(), v); WG.s = wState(WG.lang, 'daily'); } // günlükte yarım oyun o seviyede kalır, dönünce devam
    wordRender();
  }
});

/* ===================== Kelime Avı / Şifre: oyun sırasında da seviye değişir ===================== */
(function () {
  const hu = ACTIONS['hu-lv'], cd = ACTIONS['cd-lv'];
  ACTIONS['hu-lv'] = el => {
    if (HU && HU.lv === el.dataset.v && !HU.done) return;
    if (HU && !HU.done && HU.found && HU.found.length) { if (!ask(Lx('Bu tur bitecek, bulduğun kelimelerin puanı kaydedilir. Seviye değişsin mi?', 'This round ends and your score is saved. Switch level?'))) return; huFinish(); }
    hu(el);
  };
  ACTIONS['cd-lv'] = el => {
    if (CD && CD.lv === el.dataset.v && !CD.done) return;
    if (CD && CD.rows.length && !CD.done && !ask(G6_MID())) return;
    cd(el);
  };
})();

/* ===================== aylık kayıtlar ===================== */
const g6Ym = (t = Date.now()) => { const d = new Date(t); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0'); };
const g6Prev = ym => { const [y, m] = ym.split('-').map(Number); return m === 1 ? (y - 1) + '-12' : y + '-' + String(m - 1).padStart(2, '0'); };
const g6MoK = (g, lv) => G_NS + 'mo.' + g + '.' + lv;
const g6Mo = (g, lv) => tdGet(g6MoK(g, lv), null) || {};
const g6Blank = () => ({ p: 0, w: 0, best: null, sum: 0, n: 0 });
const g6Better = (g, a, b) => b == null || (GDEF[g].unit === 'score' ? a > b : a < b); // a, b'den iyi mi
const g6MonName = (ym, long) => { const [y, m] = ym.split('-').map(Number); const d = new Date(y, m - 1, 1); return d.toLocaleDateString(TR, { month: long ? 'long' : 'short' }) + (y !== new Date().getFullYear() ? ' ' + String(y).slice(2) : ''); };
function g6BestTxt(g, lv, v) {
  if (v == null) return '—'; const u = GDEF[g].unit;
  if (u === 'tries') { G4CTX = g; try { return v + '/' + wTries(lv); } finally { G4CTX = null; } }
  return u === 'time' ? fmtClock(v * 1000) : String(v);
}
(function () {
  const rec = gRec;
  window.gRec = (g, lv, r) => {
    const out = rec(g, lv, r), m = g6Mo(g, lv), k = g6Ym(), c = Object.assign(g6Blank(), m[k]), lm = m[g6Prev(k)];
    const before = c.best; let mrec = false, beatLm = false;
    c.p++;
    if (r.won) {
      c.w++;
      if (r.v != null) {
        c.sum += r.v; c.n++;
        if (!r.noBest && g6Better(g, r.v, c.best)) {
          c.best = r.v; mrec = before != null;
          beatLm = !!(lm && lm.best != null && g6Better(g, r.v, lm.best) && (before == null || !g6Better(g, before, lm.best)));
        }
      }
    }
    m[k] = c; Object.keys(m).sort().slice(0, -13).forEach(x => delete m[x]); tdSet(g6MoK(g, lv), m);
    if (!out.rec && (beatLm || mrec)) setTimeout(() => toast((beatLm ? '📈 ' + Lx('Geçen ayın rekorunu geçtin: ', 'You beat last month: ') : '🗓️ ' + Lx('Ayın rekoru: ', 'Best this month: ')) + gFmt(g, c.best) + ' · ' + gLvName(g, lv)), 650);
    out.mrec = mrec; out.beatLm = beatLm; return out;
  };

  const panel = gPanel;
  window.gPanel = (g, lv) => {
    const h = panel(g, lv), m = g6Mo(g, lv), k = g6Ym(), u = GDEF[g].unit;
    const months = [k]; for (let i = 0; i < 5; i++) months.push(g6Prev(months[months.length - 1]));
    const c = Object.assign(g6Blank(), m[k]), lm = Object.assign(g6Blank(), m[months[1]]);
    const shown = months.filter((x, i) => i === 0 || (m[x] && m[x].p));
    // bu ay vs geçen ay
    const arrow = (a, b, better) => a == null || b == null || a === b ? '' : (better ? ' <span class="g6-up">▲</span>' : ' <span class="g6-dn">▼</span>');
    const rate = x => x.p ? Math.round(x.w / x.p * 100) : null;
    const tiles = [
      [Lx('Bu ay', 'This month'), c.p + (u === 'score' ? Lx(' gün', ' days') : Lx(' oyun', ' games')) + arrow(c.p, lm.p, c.p > lm.p)],
      u === 'score' ? [Lx('Ortalama', 'Average'), c.n ? Math.round(c.sum / c.n) : '—'] : [Lx('Kazanma', 'Win rate'), rate(c) == null ? '—' : '%' + rate(c) + arrow(rate(c), rate(lm), rate(c) > rate(lm))],
      [Lx('Ayın rekoru', 'Month best'), g6BestTxt(g, lv, c.best) + (c.best != null && lm.best != null ? arrow(c.best, lm.best, g6Better(g, c.best, lm.best)) : '')]
    ];
    let x = '<div class="g6-mo"><div class="g-sh"><b>' + Lx('Aylık', 'Monthly') + '</b><span class="muted sm">' + (lm.p ? Lx('geçen aya göre', 'vs last month') : g6MonName(k, true)) + '</span></div>' +
      '<div class="g-tiles n3">' + tiles.map(t => '<div><b>' + t[1] + '</b><span>' + t[0] + '</span></div>').join('') + '</div>';
    if (shown.length > 1) {
      const bestOf = shown.map(y => m[y] && m[y].best).filter(v => v != null).reduce((a, v) => a == null || g6Better(g, v, a) ? v : a, null);
      x += '<div class="g-lvtab"><div class="g-lvrow head"><span>' + Lx('Ay', 'Month') + '</span><span>' + (u === 'score' ? Lx('Gün', 'Days') : Lx('Oyun', 'Games')) + '</span><span>' + (u === 'score' ? Lx('Ort.', 'Avg') : Lx('Kazanma', 'Won')) + '</span><span>' + Lx('Rekor', 'Best') + '</span></div>' +
        shown.map(y => { const t = Object.assign(g6Blank(), m[y]); return '<div class="g-lvrow' + (y === k ? ' on' : '') + '"><span>' + esc(g6MonName(y)) + '</span><span>' + t.p + '</span><span>' + (u === 'score' ? (t.n ? Math.round(t.sum / t.n) : '—') : (t.p ? '%' + Math.round(t.w / t.p * 100) : '—')) + '</span><b>' + (t.best != null && t.best === bestOf ? '👑 ' : '') + g6BestTxt(g, lv, t.best) + '</b></div>'; }).join('') + '</div>';
    }
    x += '</div>';
    const cut = h.lastIndexOf('<button class="link danger" data-act="g-clear"');
    return cut < 0 ? h + x : h.slice(0, cut) + x + h.slice(cut);
  };

  const clr = ACTIONS['g-clear'];
  ACTIONS['g-clear'] = el => { clr(el); if (!tdGet(G_NS + 'st.' + el.dataset.g + '.' + el.dataset.lv, null)) { tdDelPrefix(g6MoK(el.dataset.g, el.dataset.lv)); gRerender6(el.dataset.g); } };
})();
const gRerender6 = g => { try { if (g === 'hunt') { if (HU) huRender(); } else if (g === 'code') { if (CD) codeRender(); } else gRerender(g); } catch (e) { /* açık değil */ } };

/* ===================== Oyunlar sekmesi: bu ayın özeti ===================== */
function g6MonthSum() {
  const k = g6Ym(), pk = g6Prev(k); let p = 0, w = 0, lp = 0, top = null, topN = 0;
  GAMES.forEach(gm => {
    const g = gm[0]; if (!GDEF[g]) return; let n = 0;
    GDEF[g].lv.forEach(l => { const m = g6Mo(g, l[0]); if (m[k]) { n += m[k].p; w += m[k].w; } if (m[pk]) lp += m[pk].p; });
    p += n; if (n > topN) { topN = n; top = gm[1]; }
  });
  return { k, p, w, lp, top };
}
(function () {
  const vt = viewTools;
  window.viewTools = () => {
    const h = vt(); if (S.toolsSub !== 'games') return h;
    const s = g6MonthSum(), mon = g6MonName(s.k, true);
    const line = s.p
      ? Lx(s.p + ' oyun · ' + s.w + ' galibiyet', s.p + ' games · ' + s.w + ' wins') + (s.top ? ' · ' + Lx('en çok ', 'most: ') + esc(tr(s.top)) : '') + (s.lp ? ' · ' + Lx('geçen ay ' + s.lp, 'last month ' + s.lp) : '')
      : Lx('Henüz oyun yok. Her ay rekorlar sıfırdan başlar, tüm zamanların rekoru ayrıca saklanır.', 'No games yet. Monthly records start fresh each month; all-time records are kept separately.');
    const card = '<div class="card g6-sum"><div class="g6-sum-h">' + icon('medal', 'sm') + '<b>' + esc(mon.charAt(0).toLocaleUpperCase(TR) + mon.slice(1)) + '</b></div><div class="muted sm">' + line + '</div></div>';
    const i = h.indexOf('<div class="tool-grid">'); return i < 0 ? h : h.slice(0, i) + card + h.slice(i);
  };
})();

/* ===================== bir kez: oyun verilerini sıfırla (yeni sezon) ===================== */
(function () {
  const tick = () => {
    if (!migReady()) return;
    clearInterval(tm); const st = settings(); if (st.g43reset) return;
    Object.keys(playPending).forEach(k => { if (k.startsWith(G_NS)) { clearTimeout(playT[k]); delete playPending[k]; } });
    tdDelPrefix('g2');
    try { Object.keys(localStorage).filter(k => /^pusula\.(gs|g2|word|mines|sudoku|nono|bkbi|hunt|code)\./.test(k)).forEach(k => localStorage.removeItem(k)); } catch (e) { /* yok */ }
    try { MS = null; SD = null; NN = null; CD = null; } catch (e) { /* yok */ }
    st.g43reset = 1;
    save(st, { silent: true }).then(() => { render(); setTimeout(() => toast(Lx('🎮 Oyun verileri sıfırlandı — yeni sezon. Artık aylık rekorlar da var.', '🎮 Game data reset — new season. Monthly records are here too.'), null, 7000), 700); });
  };
  const tm = setInterval(tick, 2500); setTimeout(tick, 1800);
})();

/* ===================== 4.3.1: yalnız ayarları yedekten geri al ===================== */
const g6ThemeName = id => ((typeof PAL5 !== 'undefined' && PAL5[id]) || THEMES[id] || {})[isEn() ? 'en' : 'tr'] || id || '—';
const g6SetSum = s => [s.name || Lx('ad yok', 'no name'), g6ThemeName(s.themeId), Lx((s.custom || []).length + ' kendi bölüm', (s.custom || []).length + ' own sections'), Lx(Object.keys(s.titles || {}).length + ' özel başlık', Object.keys(s.titles || {}).length + ' custom titles')].join(' · ');
const g6SnapSet = async id => { const d = await DB.getMeta('snap:' + id); return d && (d.items || []).find(i => i.id === 'settings'); };
async function restoreSettingsSnap(id) {
  const s = await g6SnapSet(id); if (!s) return toast(Lx('Bu yedekte ayar yok', 'No settings in this backup'));
  if (!ask(Lx('Yalnız ayarlar bu yedekteki hâline dönecek: ' + g6SetSum(s) + '. Görev, not, harcama gibi kayıtların değişmez. Devam edilsin mi?', 'Only settings return to this backup: ' + g6SetSum(s) + '. Your records are not touched. Continue?'))) return false;
  await autoSnapshot(true, Lx('Ayarları geri almadan önce', 'Before restoring settings'));
  const now = Date.now(), o = Object.assign({}, settings(), clone(s));
  ['_ft', '_dd', '_dirty', 'deleted'].forEach(k => delete o[k]);
  Object.assign(o, { id: 'settings', type: 'settings', updated: now, _dd: 1, _ft: {} }); Object.keys(setFlat(o)).forEach(k => { o._ft[k] = now; });
  S.items.set('settings', o); S.setSnap = setFlat(o); S.setSnapFor = o;
  await DB.put(o); Drive.schedule(500); closeSheet(); render(); toast(Lx('Ayarlar geri geldi', 'Settings restored'));
  return true;
}
window.openSnapshots = async function () {
  const list = (await DB.getMeta('snaps')) || [], sums = {};
  for (const x of list) { const s = await g6SnapSet(x.id); if (s) sums[x.id] = g6SetSum(s); }
  openSheet(sheetHead(tr('Otomatik yedekler')) + '<div class="sheet-body"><p class="muted sm" style="margin-top:0">' + tr('PUSULA her gün açıldığında verilerinin bir kopyasını bu cihazda saklar. Yanlışlıkla bir şey silersen buradan geri dönebilirsin. Telefon kaybolursa diye ayrıca “Yedeği gönder” ile Drive’a da kaydet.') + '</p>' +
    '<p class="muted sm">' + Lx('<b>Ayarlar</b>: yalnız ayarları (tema, ad, kendi bölümlerin, başlıklar, alt menü) geri alır, kayıtlara dokunmaz. <b>Hepsi</b>: her şeyi o ana döndürür.', '<b>Settings</b> restores only settings; <b>All</b> returns everything to that moment.') + '</p>' +
    (list.length ? '<div class="set-group">' + list.map(x => '<div class="set-row snap-row"><div class="grow"><div>' + esc(x.label || new Date(x.at).toLocaleDateString(TR, { weekday: 'short', day: 'numeric', month: 'long' })) + '</div><div class="sub">' + new Date(x.at).toLocaleTimeString(TR, { hour: '2-digit', minute: '2-digit' }) + ' · ' + Lx(x.n + ' kayıt', x.n + ' records') + (sums[x.id] ? '<br>' + esc(sums[x.id]) : '') + '</div></div>' +
      (sums[x.id] ? '<button class="btn sm-btn" data-act="snap-settings" data-id="' + x.id + '">' + Lx('Ayarlar', 'Settings') + '</button>' : '') + '<button class="btn sm-btn" data-act="snap-restore" data-id="' + x.id + '">' + Lx('Hepsi', 'All') + '</button></div>').join('') + '</div>'
      : '<div class="empty">' + tr('Henüz otomatik yedek yok. Uygulamayı kullandıkça günlük alınır.') + '</div>') + '</div>', { onClose: () => setTimeout(render, 0) });
};
/* sıfırlanmış görünen ayarlar için Bugün'de tek seferlik kart (kendiliğinden hiçbir şey geri yüklenmez) */
let g6Lost = null;
async function g6LostCheck() {
  if (!S.loaded) return setTimeout(g6LostCheck, 1500);
  try {
    const cur = settings(), l = (await DB.getMeta('snaps')) || [], dis = +lsGet('pusula.setDis', '0') || 0;
    const score = s => (s.name ? 1 : 0) + (s.custom || []).length + Object.keys(s.titles || {}).length;
    for (const x of l) { // en yeni yedekten geriye: şimdikinden belirgin şekilde dolu olan ilk ayarlar
      if (x.at <= dis || Date.now() - x.at > 15 * 86400000) continue;
      const s = await g6SnapSet(x.id); if (!s) continue;
      if ((s.name && !cur.name) || (s.custom || []).length > (cur.custom || []).length || score(s) >= score(cur) + 2) { g6Lost = { id: x.id, at: x.at, sum: g6SetSum(s) }; break; }
    }
    if (g6Lost && S.tab === 'today' && !$('#sheetRoot').classList.contains('open')) bgRender();
  } catch (e) { /* yok */ }
}
setTimeout(g6LostCheck, 2500);
(function () {
  const vt = viewToday;
  window.viewToday = function () {
    const h = vt(); if (!g6Lost) return h;
    const at = new Date(g6Lost.at), when = relDay(ymd(at)) + ' ' + pad(at.getHours()) + ':' + pad(at.getMinutes());
    return '<section class="card fresh-back"><div class="fb-t">' + icon('undo', 'sm') + '<b>' + Lx('Ayarların sıfırlanmış görünüyor', 'Your settings look reset') + '</b></div><p>' +
      Lx(when + ' yedeğinde: ' + esc(g6Lost.sum) + '. Bir hata yüzünden ayarlar kendiliğinden varsayılana dönüyordu, düzeltildi. Yalnız ayarları geri alabilirsin; kayıtların değişmez.', 'Backup from ' + when + ': ' + esc(g6Lost.sum) + '. A bug reset settings on its own; it is fixed. You can restore settings only; records are untouched.') +
      '</p><div class="fb-b"><button class="btn primary" data-act="snap-settings" data-id="' + g6Lost.id + '">' + Lx('Geri al', 'Restore') + '</button><button class="btn" data-act="g6-lost-dis">' + tr('Gerek yok') + '</button><button class="link" data-act="snapshots">' + Lx('Diğer yedekler', 'Other backups') + '</button></div></section>' + h;
  };
})();
Object.assign(ACTIONS, {
  'snap-settings': async el => { const id = el.dataset.id; if (await restoreSettingsSnap(id)) { lsSet('pusula.setDis', String(Date.now())); g6Lost = null; render(); } },
  'g6-lost-dis': () => { if (!g6Lost) return; lsSet('pusula.setDis', String(g6Lost.at)); g6Lost = null; render(); }
});
