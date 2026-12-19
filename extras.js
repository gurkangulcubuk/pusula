'use strict';
/* PUSULA 1.18 — ana ekran kısayolları, haftalık özet, Bugün'den odak başlatma (Cüzdan bölümleri 5.7'de silindi). */
Object.assign(TITLES, { weekly: { tr: ['Haftalık özet', 'Karne günü'], en: ['Weekly review', 'Report card day'] } });
Object.assign(TITLE_OPTS, { weekly: { tr: [['Haftalık özet', 'Hafta değerlendirmesi'], ['Karne günü', 'Maç özeti', 'Pazar muhasebesi']], en: [['Weekly review', 'Week in review'], ['Report card day', 'Match highlights', 'Sunday ledger']] } });
TITLE_SUGGEST.weekly = { tr: TITLE_OPTS.weekly.tr[1], en: TITLE_OPTS.weekly.en[1] };

/* ===================== 3. Ana ekran kısayolları (?go=...) ===================== */
function handleLaunch() {
  let go = ''; try { go = new URLSearchParams(location.search).get('go') || ''; } catch (e) { /* yok */ }
  if (!go) return; try { history.replaceState(null, '', location.pathname); } catch (e) { /* yok */ }
  setTimeout(() => {
    if (go === 'task') { S.tab = 'today'; render(); editTask(); }
    else if (go === 'focus') { S.tab = 'tools'; render(); unlockAudio(); openPomo(); }
    else if (go === 'note') { S.tab = 'info'; render(); openNote(); }
  }, 300);
}

/* ===================== 4. Haftalık özet ===================== */
function weekData() {
  const t0 = today(), from = addDays(t0, -6), inR = d => d && d >= from && d <= t0, nx = addDays(t0, 7);
  const ms = ymd => parseYmd(ymd).getTime();
  const done = list('task').filter(t => t.done && t.doneAt && t.doneAt >= ms(from)).length;
  const late = list('task').filter(t => !t.done && t.due && t.due < t0).length;
  const rt = list('routine').reduce((a, r) => a + (r.hist || []).filter(h => inR(h.d)).length, 0);
  let hs = 0, hd = 0; list('habit').forEach(h => { for (let i = 0; i < 7; i++) { const d = addDays(from, i); if (habitScheduled(h, d)) { hs++; if ((h.log || {})[d]) hd++; } } });
  const L = typeof tdGet === 'function' ? tdGet('focusLog', {}) : {}; let fm = 0; const byT = {}; for (let i = 0; i < 7; i++) { const x = L[addDays(from, i)]; if (x) { fm += x.m || 0; Object.entries(x.t || {}).forEach(([k, v]) => { byT[k] = (byT[k] || 0) + v; }); } }
  const topT = Object.keys(byT).sort((a, b) => byT[b] - byT[a])[0];
  const nTasks = list('task').filter(t => !t.done && t.due && t.due > t0 && t.due <= nx);
  let nEv = 0; for (let i = 1; i <= 7; i++) nEv += eventsOn(addDays(t0, i)).length + (Cal.on() ? Cal.forDate(addDays(t0, i)).length : 0);
  return { from, t0, done, late, rt, hs, hd, fm, topT, nTasks, nEv };
}
function openWeekly() {
  const w = weekData(), st = settings();
  const tile = (lbl, v, cls) => '<div class="m-tile ' + (cls || '') + '"><span>' + lbl + '</span><b>' + v + '</b></div>';
  let h = '<p class="muted sm" style="margin-top:0">' + fmtShort(w.from) + ' – ' + fmtShort(w.t0) + '</p>';
  h += '<div class="section-title first"><span>' + tr('Geçen 7 gün') + '</span></div><div class="m-tiles">' + tile(tr('Biten görev'), w.done) + tile(tr('Tekrarlı iş'), w.rt) + tile(tr('Alışkanlık'), w.hs ? '%' + Math.round(w.hd / w.hs * 100) : '—') + '</div>';
  h += '<div class="m-tiles">' + tile(tr('Odak'), fmtMin(w.fm)) + tile(tr('Gecikmede'), w.late) + '</div>';
  const lines = [];
  if (w.topT && S.items.get(w.topT)) lines.push(Lx('En çok odaklandığın iş: ', 'Most focused task: ') + '<b class="u">' + esc(S.items.get(w.topT).title) + '</b>');
  if (w.late) lines.push('<span class="neg">' + Lx(w.late + ' görev gecikmede', w.late + ' tasks overdue') + '</span>');
  if (lines.length) h += '<div class="card wk-lines">' + lines.map(l => '<div>' + l + '</div>').join('') + '</div>';
  h += '<div class="section-title"><span>' + tr('Önümüzdeki 7 gün') + '</span></div><div class="m-tiles">' + tile(tr('Görev'), w.nTasks.length) + tile(tr('Etkinlik'), w.nEv) + '</div>';
  if (w.nTasks.length) h += '<div class="card">' + w.nTasks.sort(taskSort).slice(0, 8).map(taskRow).join('') + '</div>';
  openSheet(sheetHead(esc(T('weekly'))) + '<div class="sheet-body">' + h + '</div>');
}
const weeklyShow = () => { const d = new Date(); return (d.getDay() === 0 && d.getHours() >= 17) || d.getDay() === 1; };
TODAY_CARDS.weekly = function () {
  if (!weeklyShow()) return ''; const w = weekData();
  return card('goal', T('weekly'), '<p class="muted sm" style="margin:0 0 6px">' + tr('Geçen 7 gün') + '</p><div class="w-trio t-mini"><div><span>' + tr('Biten görev') + '</span><b>' + w.done + '</b></div><div><span>' + tr('Odak') + '</span><b>' + fmtMin(w.fm) + '</b></div><div><span>' + tr('Alışkanlık') + '</span><b>' + (w.hs ? '%' + Math.round(w.hd / w.hs * 100) : '—') + '</b></div></div><button class="btn block" data-act="weekly" style="margin-top:10px">' + tr('Özeti aç') + '</button>');
};
(function () {
  const orig = viewToday;
  window.viewToday = function () { const cardOn = weeklyShow() && (settings().today || []).some(c => c.k === 'weekly' && c.on); return orig() + (cardOn ? '' : '<button class="link week-link" data-act="weekly">' + icon('goal', 'sm') + ' <span class="u">' + esc(T('weekly')) + '</span></button>'); };
})();
// Bugün kartı listesi ve etiketi
CARD_LABELS.weekly = 'Haftalık özet (pazar akşamı ve pazartesi)';

/* ===================== 5. Bugün'den odak başlatma ===================== */
(function () {
  const orig = taskRow;
  window.taskRow = function (t) {
    const h = orig(t); if (S.tab !== 'today' || t.done || typeof openPomo !== 'function') return h;
    const i = h.lastIndexOf('</div>');
    return h.slice(0, i) + '<button class="icon-btn fc-go" data-act="fc-go" data-id="' + t.id + '" aria-label="' + esc(tr('Odak başlat')) + '">' + icon('clock', 'sm') + '</button>' + h.slice(i);
  };
})();

Object.assign(ACTIONS, {
  'weekly': () => openWeekly(),
  'fc-go': el => { const id = el.dataset.id; unlockAudio(); FC.task = id; if (!FC.run) { FC.phase = 'work'; FC.workMs = 0; FC.loggedMs = 0; FC.left = fcDur('work'); fcStart(); } fcSave(); openPomo(); toast(Lx('Odak başladı: ', 'Focus started: ') + ((S.items.get(id) || {}).title || '')); }
});

(function () {
  const add = { 'Gecikmede': 'Overdue', 'Bütçeler': 'Budgets', 'Aylık limit': 'Monthly limit', '₺ · isteğe bağlı': '₺ · optional', 'Excel dosyası için internet gerekli; CSV’yi seçebilirsin.': 'Excel needs internet; you can pick CSV.', 'Düzenle': 'Edit', 'Aylık limit (₺, isteğe bağlı)': 'Monthly limit (₺, optional)', 'Cüzdan hareketleri': 'Wallet entries', 'Düzenli, planlı ve sayaçlar': 'Regular, planned & counters',
    'Geçen 7 gün': 'Last 7 days', 'Biten görev': 'Tasks done', 'Tekrarlı iş': 'Recurring', 'Alışkanlık': 'Habits', 'Odak': 'Focus', 'Önümüzdeki 7 gün': 'Next 7 days', 'Görev': 'Tasks', 'Etkinlik': 'Events', 'Ödeme': 'Payments', 'Özeti aç': 'Open review',
    'Haftalık özet (pazar akşamı ve pazartesi)': 'Weekly review (Sunday evening and Monday)', 'Odak başlat': 'Start focus', 'Dışa aktar': 'Export', 'Hareketleri Excel’de açılabilen bir dosya olarak indir ya da paylaş.': 'Download or share your entries as a file that opens in Excel.',
    'Hangi kayıtlar': 'Which entries', 'Son 3 ay': 'Last 3 months', 'Tümü': 'All', 'Biçim': 'Format', 'CSV (Excel uyumlu)': 'CSV (Excel friendly)', 'Excel (.xlsx)': 'Excel (.xlsx)', 'Excel biçimi için internet gerekir; CSV her zaman çalışır.': 'Excel format needs internet; CSV always works.',
    'İndir / paylaş': 'Download / share', 'Tür': 'Type', 'Tutar': 'Amount', 'Hedef hesap': 'To account', 'Bağlı iş': 'Linked task', 'Bu aralıkta kayıt yok': 'No entries in this range', 'Hareketler': 'Transactions' };
  for (const k in add) if (!(k in EN)) EN[k] = add[k];
})();
