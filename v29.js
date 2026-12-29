/* PUSULA 7.5 — 1 Ocak denetimi: gün dönünce kendiliğinden yenilenme, okunurluk, erişilebilir adlar, yıl özeti */

/* ===================== 1) Gün dönümü: uygulama açıkken gece yarısı geçince sayfa kendiliğinden yeni güne geçer ===================== */
const day29 = () => {
  const t = today(); if (S.lastDay === t || !S.loaded || document.hidden) return;
  const a = document.activeElement; if (S.ink || S.noteEd || $('#sheetRoot').classList.contains('open') || (a && /INPUT|TEXTAREA|SELECT/.test(a.tagName))) return; // yazarken ya da oyunda bekler, bitince yenilenir
  const old = S.lastDay; S.lastDay = t; if (S.calSel === old) S.calSel = t; S.calMonth = null; autoSnapshot(); applyTheme(); render();
};
setInterval(day29, 15000);

/* ===================== 2) Adı olmayan düğmeler: ekran okuyucu için ===================== */
const name29 = r => {
  r.querySelectorAll('button.switch:not([aria-label])').forEach(b => { const g = b.closest('.set-row,.field'), n = g && (g.querySelector('.grow>div') || g.querySelector('.grow') || g.querySelector('span')); if (n) b.setAttribute('aria-label', n.textContent.trim().slice(0, 60)); });
};
(function () {
  const rn = render; window.render = function () { const r = rn.apply(this, arguments); if (S.tab === 'settings') name29($('#view')); return r; };
  const cell = (id, sel, f) => { const w = $(id); if (w) w.querySelectorAll(sel).forEach(b => { const n = f(b, +b.dataset.i); if (b.getAttribute('aria-label') !== n) b.setAttribute('aria-label', n); }); };
  const sr = sudokuRender; window.sudokuRender = function () { const r = sr.apply(this, arguments), n = Math.round(Math.sqrt(document.querySelectorAll('#toolBody .sc').length)) || 9; cell('#toolBody', '.sc', (b, i) => Lx((Math.floor(i / n) + 1) + '. satır ' + (i % n + 1) + '. sütun', 'Row ' + (Math.floor(i / n) + 1) + ' column ' + (i % n + 1)) + (SD && SD.cur && SD.cur[i] ? ', ' + SD.cur[i] : '')); return r; };
  const mr = minesRender; window.minesRender = function () { const r = mr.apply(this, arguments); cell('#toolBody', '.mc', (b, i) => { const c = MS.cells[i] || {}; return Lx((Math.floor(i / MS.w) + 1) + '. satır ' + (i % MS.w + 1) + '. sütun, ', 'Row ' + (Math.floor(i / MS.w) + 1) + ' column ' + (i % MS.w + 1) + ', ') + (c.f ? Lx('bayraklı', 'flagged') : c.o ? Lx('açık', 'open') : Lx('kapalı', 'closed')); }); return r; };
})();

/* ===================== 3) Yıl özeti: ocakta geçen yıl da bir dokunuşta ===================== */
let YR29 = 0;
(function () {
  const yd = yearData; window.yearData = function (y) { return yd.call(this, YR29 || y); };
  const oy = openYear; window.openYear = function () {
    const r = oy.apply(this, arguments), Y = new Date().getFullYear(), y = YR29 || Y, h = $('#sheetRoot .yr13'); if (!h) return r;
    const t = $('#sheetRoot h2,#sheetRoot h3'); if (t && y !== Y) t.textContent = t.textContent.replace(String(Y), String(y));
    const p = h.querySelector('p.muted'); if (p && y !== Y) p.textContent = Lx('PUSULA’da ' + y + ' yılında neler yaptın:', 'Your ' + y + ' in PUSULA:');
    h.insertAdjacentHTML('afterbegin', '<div class="yr29">' + [Y - 1, Y].map(x => '<button class="' + (x === y ? 'on' : '') + '" data-act="yr29" data-y="' + x + '">' + x + '</button>').join('') + '</div>'); return r;
  };
  ACTIONS['yr13-open'] = () => { YR29 = 0; openYear(); };
  ACTIONS.yr29 = el => { const Y = new Date().getFullYear(); YR29 = +el.dataset.y === Y ? 0 : +el.dataset.y; openYear(); };
  ACTIONS['yr13-share'] = () => {
    const y = YR29 || new Date().getFullYear(), d = yearData(y), L = [[d.tasks, 'görev', 'tasks'], [d.hab, 'alışkanlık işareti', 'habit check-ins'], [d.rt, 'tekrarlı iş', 'chores'], [d.events, 'etkinlik', 'events'], [d.notes, 'yeni not', 'new notes'], [Math.round(d.focus / 60), 'saat odak', 'focus hours'], [d.games, 'oyun', 'games'], [d.lines, 'günlük satırı', 'journal lines']].filter(x => x[0] > 0);
    g13Share('PUSULA ' + y, 'PUSULA ' + y + Lx(' özetim', ' in review') + '\n' + L.map(x => fmtNum(x[0]) + ' ' + Lx(x[1], x[2])).join('\n'));
  };
})();

HIST.unshift(['7.5', 'Yılbaşı denetimi: gece yarısı açık kalan sayfa yeni güne kendiliğinden geçiyor, soluk yazılar okunur oldu, küçük düğmelerin dokunma alanı büyüdü, oyun istatistiği araçlara taşmıyor, yıl özetinde geçen yıla da bakılıyor.']);
