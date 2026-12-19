'use strict';
/* PUSULA 4.0 — Sadeleşme (8 Aralık 2026 akşamı: "dediğin şekilde güncelle, 2 oyun, sürpriz özellikler, Menü").
   1 Tek kutu: altta hep duran yazma kutusu; görev, etkinlik, harcama, gelir, not, düzenli ödeme ne olduğunu kendisi anlar
   2 Üç sekme: Bugün · Ajanda · Cüzdan + Menü
   3 Bugün tek liste: Sıradaki, bugünün her şeyi tek listede, ayın parası, gün sonu
   4 Sade formlar: ayrıntılar "Daha fazla seçenek" içinde
   5 Ayarlar tek sayfa: temel ayarlar üstte, gerisi "Tüm ayarlar" içinde
   6 Yeni Menü · 7 oyunlar: Kelime Avı, Şifre · 8 sürprizler: Günü kapat, Rozetler, Ne yapsam? */

Object.assign(ICONS, {
  send: '<path d="M4 12l16-8-6 16-3-7z"/><path d="M11 13l9-9"/>',
  hunt: '<rect x="3.5" y="3.5" width="7" height="7" rx="1.5"/><rect x="13.5" y="3.5" width="7" height="7" rx="1.5"/><rect x="3.5" y="13.5" width="7" height="7" rx="1.5"/><path d="M14 17h6M17 14v6"/>',
  lock: '<rect x="4.5" y="10.5" width="15" height="10" rx="2.5"/><path d="M8 10.5V7.5a4 4 0 0 1 8 0v3"/><circle cx="12" cy="15.5" r="1.4"/>',
  medal: '<circle cx="12" cy="14.5" r="5.5"/><path d="M8.5 9.5L6 3h4l2 4 2-4h4l-2.5 6.5"/><path d="M12 12.2l.9 1.8 2 .3-1.4 1.4.3 2-1.8-.9-1.8.9.3-2-1.4-1.4 2-.3z"/>',
  moon: '<path d="M19.5 14.5A8 8 0 1 1 9.5 4.5a6.5 6.5 0 0 0 10 10z"/>',
  sparkle: '<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/><path d="M19 16l.7 2 2 .7-2 .7-.7 2-.7-2-2-.7 2-.7z"/>'
});

/* ===================== 2: üç sekme ===================== */
(function () {
  const orig = navKeys;
  window.navKeys = function () { const n = settings().nav; if (!Array.isArray(n)) settings().nav = ['today', 'agenda', 'money']; return orig(); };
})();

/* ===================== 1: Tek kutu ===================== */
const EV_WORDS = /\b(toplantı|toplanti|randevu|doğum\s*günü|düğün|nişan|maç|konser|sinema|tiyatro|akşam\s*yemeği|öğle\s*yemeği|kahvaltı|buluşma|görüşme|sınav|uçuş|tatil|parti|hekim|doktor|diş|kuaför|berber|meeting|appointment|birthday|dinner|lunch|flight|exam|concert)/iu;
const CMD_T = { task: ['Görev', 'task'], event: ['Etkinlik', 'event'], out: ['Gider', 'expense'], in: ['Gelir', 'income'], reg: ['Düzenli ödeme', 'repeat'], plan: ['Planlı ödeme', 'wallet'], note: ['Not', 'note'] };
let CMD = { force: null, last: null };
function cmdParse(raw) {
  let txt = String(raw || '').trim(); if (!txt) return null;
  const r = { raw: txt };
  const nm = /^(not|note)\s*[:：-]?\s+/iu.exec(txt);
  if (nm) { r.kind = 'note'; r.body = txt.slice(nm[0].length).trim(); r.title = r.body; return r; }
  let mday = null;
  txt = txt.replace(/(?:ayın\s+)?\b(\d{1,2})['’](?:s?[iıuü]n?[dt][ea]|[iıuü])(?=\s|$)/iu, (m, d) => { if (+d >= 1 && +d <= 31 && /her\s+ay|aylık|ayda|every\s+month|monthly/iu.test(raw)) { mday = +d; return ' '; } return m; });
  txt = txt.replace(/\baylık\b/iu, 'her ay');
  txt = txt.replace(/(^|\s)(bugün|yarın|öbür\s*gün|haftaya|pazartesi|salı|çarşamba|perşembe|cuma|cumartesi|pazar|today|tomorrow)\s+(\d{1,2})(?=\s|$)(?!\s*(?:₺|tl|lira))/iu, (m, a, d, h) => +h <= 23 ? a + d + ' saat ' + h : m);
  let back = 0; txt = txt.replace(/(^|\s)(dün|yesterday|evvelsi\s*gün|önceki\s*gün)(?=\s|$)/iu, (m, a, w) => { back = /^(dün|yesterday)$/i.test(w) ? 1 : 2; return a; });
  const p = parseQuick(txt); if (back && !p.due) p.due = addDays(today(), -back);
  let rest = ' ' + p.title + ' ', amount = NaN, sign = '', cur = false;
  const nums = [...rest.matchAll(/(?<=\s)([+\-−]?)\s?(\d{1,3}(?:[.\s]\d{3})+(?:,\d{1,2})?|\d+(?:,\d{1,2})?)\s*(₺|tl|lira|try)?(?=[\s.,!]|$)/giu)];
  if (nums.length) { const m = nums[nums.length - 1]; amount = parseTL(m[2].replace(/\s/g, '')); sign = m[1]; cur = !!m[3]; rest = rest.slice(0, m.index) + ' ' + rest.slice(m.index + m[0].length); }
  rest = rest.replace(/\s+/g, ' ').trim().replace(/^[,.\-–]+|[,.\-–]+$/g, '').trim();
  const title = rest ? rest.charAt(0).toLocaleUpperCase('tr-TR') + rest.slice(1) : '';
  const moneyLike = amount > 0 && title && (cur || sign || amount >= 10) && (cur || sign || (typeof guessCat === 'function' && (guessCat(title, 'out') || guessCat(title, 'in'))) || (!p.time && amount >= 20 && !/\b(adet|kez|kere|tane|sayfa|km|kg|dk|dakika|saat|gün|kitap|bardak)\b/iu.test(title)));
  Object.assign(r, { due: p.due, time: p.time, rec: p.rec, title: moneyLike ? title : p.title });
  if (moneyLike && typeof moneyOn === 'function') {
    r.amount = amount;
    r.dir = sign === '+' ? 'in' : (sign ? 'out' : (guessCat(title, 'in') && !guessCat(title, 'out') ? 'in' : 'out'));
    if (r.rec) { r.kind = 'reg'; if (mday && r.rec.unit === 'month') { r.rec.mday = mday; const t0 = today(); let d = t0.slice(0, 8) + pad(Math.min(mday, 28)); const last = new Date(+t0.slice(0, 4), +t0.slice(5, 7), 0).getDate(); d = t0.slice(0, 8) + pad(Math.min(mday, last)); if (d < t0) d = nextOcc(d, { mode: 'cal', every: 1, unit: 'month', mday }); r.due = d; } }
    else if (r.due && r.due > today()) r.kind = 'plan';
    else r.kind = r.dir === 'in' ? 'in' : 'out';
    return r;
  }
  r.kind = (EV_WORDS.test(raw) && (p.due || p.time)) ? 'event' : 'task';
  if (!p.due && !p.time && !p.rec && txt.length > 90) r.kind = 'note';
  return r;
}
function cmdKinds(r) { return r.amount > 0 ? ['out', 'in', r.rec ? 'reg' : 'plan', 'task', 'note'] : ['task', 'event', 'note']; }
function cmdPreview(r) {
  const k = CMD.force || r.kind, parts = [];
  if (r.title && k !== 'note') parts.push('<b class="u">' + esc(r.title) + '</b>');
  if (k === 'note') parts.push('<span class="u">' + esc((r.body || r.raw).slice(0, 60)) + '</span>');
  if (r.amount > 0 && /out|in|reg|plan/.test(k)) { const c = typeof guessCat === 'function' ? guessCat(r.title, k === 'in' ? 'in' : 'out') : null; parts.push('<span class="' + (k === 'in' ? 'pos' : 'neg') + '">' + fmtTL(k === 'in' ? r.amount : -r.amount, true) + '</span>'); if (c) parts.push('<span>' + esc(c.name) + '</span>'); }
  const d = k === 'reg' || k === 'plan' || k === 'task' || k === 'event' ? r.due : (/out|in/.test(k) ? r.due || today() : null);
  if (d) parts.push(icon('event', 'xs') + esc(relDay(d)));
  if (r.time && /task|event/.test(k)) parts.push(icon('clock', 'xs') + r.time);
  if (r.rec && /task|event|reg/.test(k)) parts.push(icon('repeat', 'xs') + esc(recText(r.rec)));
  return '<div class="cmd-kinds">' + cmdKinds(r).map(x => '<button type="button" class="cmd-k ' + (x === k ? 'on' : '') + '" data-act="cmd-kind" data-k="' + x + '">' + icon(CMD_T[x][1], 'xs') + tr(CMD_T[x][0]) + '</button>').join('') + '</div><div class="cmd-info">' + parts.join('<i>·</i>') + '</div>';
}
function cmdBarHtml() {
  return '<form id="cmdBar" class="cmd-bar" autocomplete="off"><div id="cmdPrev" class="cmd-prev"></div><div class="cmd-row"><input id="cmdIn" name="q" enterkeyhint="send" placeholder="' + esc(tr('Yaz: yarın 10 diş hekimi · market 250 · not: …')) + '">' +
    (typeof SR !== 'undefined' && SR ? '<button type="button" class="icon-btn cmd-mic" data-act="cmd-mic" aria-label="' + esc(tr('Sesle yaz')) + '">' + icon('mic', 'sm') + '</button>' : '') +
    '<button type="submit" class="cmd-send" aria-label="' + esc(tr('Ekle')) + '">' + icon('send', 'sm') + '</button></div></form>';
}
function cmdShowOn() { return ['today', 'agenda', 'money'].includes(S.tab) && settings().cmdBar !== false; }
function cmdMount() {
  let b = $('#cmdBar');
  if (!b) { document.body.insertAdjacentHTML('beforeend', cmdBarHtml()); b = $('#cmdBar'); translateTree(b); }
  const on = cmdShowOn(); b.hidden = !on; document.documentElement.classList.toggle('has-cmd', on);
}
function cmdUpdate() {
  const i = $('#cmdIn'), pv = $('#cmdPrev'); if (!i || !pv) return;
  const r = cmdParse(i.value); CMD.last = r;
  if (!r) { pv.innerHTML = ''; pv.classList.remove('on'); CMD.force = null; return; }
  if (CMD.force && !cmdKinds(r).includes(CMD.force)) CMD.force = null;
  pv.innerHTML = cmdPreview(r); pv.classList.add('on'); translateTree(pv);
}
async function cmdSave() {
  const i = $('#cmdIn'); const r = cmdParse(i && i.value); if (!r) return;
  const k = CMD.force || r.kind; let it = null, msg = '', after = null;
  const title = r.title || r.raw;
  if (k === 'task') { it = { id: uid(), type: 'task', title, notes: '', due: r.due || (S.tab === 'agenda' && S.calSel && S.calSel !== today() ? S.calSel : null), time: r.time || null, priority: 0, repeat: 'none', rec: r.rec || null, tags: [], done: false }; if (it.rec && !it.due) it.due = today(); msg = Lx('Görev eklendi', 'Task added'); after = () => Cal.upsertTask(it); }
  else if (k === 'event') {
    const ev = { title, date: r.due || today(), allDay: !r.time, start: r.time || '', end: '', notes: '', rec: r.rec || null, remind: [] };
    if (Cal.ready() && Cal.cfg && Cal.cfg.def) { try { await Cal.insert(Cal.cfg.def, ev); await Cal.fetchMonth(ev.date.slice(0, 7)); cmdClear(); render(); return toast(tr('Google Takvim’e eklendi') + ' · ' + relDay(ev.date)); } catch (e) { console.warn(e); } }
    it = Object.assign({ id: uid(), type: 'event', color: '' }, ev); msg = Lx('Etkinlik eklendi', 'Event added');
  }
  else if (k === 'out' || k === 'in') { const dir = k; it = { id: uid(), type: 'tx', dir, amount: r.amount, note: title, date: r.due && r.due <= today() ? r.due : today(), acct: defAcct(), toAcct: '', cat: (guessCat(title, dir) || {}).id || defCat(dir), src: 'manual' }; msg = (dir === 'in' ? tr('Gelir') : tr('Gider')) + ' · ' + fmtTL(r.amount) + ' · ' + mcat(it.cat).name; }
  else if (k === 'reg' || k === 'plan') { const rec = k === 'reg' ? (r.rec || { mode: 'cal', every: 1, unit: 'month', wdays: [], mday: null, until: '' }) : null; const next = r.due || today(); if (rec && (rec.unit === 'month' || rec.unit === 'year')) rec.anchorDay = +next.slice(8, 10);
    it = { id: uid(), type: 'regpay', title, dir: r.dir || 'out', amount: r.amount, cat: (guessCat(title, r.dir || 'out') || {}).id || defCat(r.dir || 'out'), acct: defAcct(), rec, next, mode: 'ask', remind: [], time: '', toCal: false }; msg = (rec ? tr('Düzenli ödeme') : tr('Planlı ödeme')) + ' · ' + relDay(next); after = () => regMirror(it); }
  else if (k === 'note') { it = { id: uid(), type: 'note', kind: 'text', title: '', body: r.body || r.raw, tags: [], pinned: false }; msg = Lx('Not kaydedildi', 'Note saved'); }
  if (!it) return;
  await save(it); if (after) after(); cmdClear();
  if (k === 'out' || k === 'in') S.mMonth = monthOf(it.date);
  toast(msg, { label: tr('Geri al'), fn: async () => { await remove(it); if (it.type === 'task') Cal.upsertTask(it); if (it.type === 'regpay') regMirror(it); } });
}
function cmdClear() { const i = $('#cmdIn'); if (i) i.value = ''; CMD.force = null; cmdUpdate(); }
document.addEventListener('input', e => { if (e.target.id === 'cmdIn') cmdUpdate(); });
document.addEventListener('submit', e => { if (e.target.id === 'cmdBar') { e.preventDefault(); e.stopImmediatePropagation(); cmdSave(); } }, true);
document.addEventListener('focusin', e => { if (e.target.id === 'cmdIn') document.documentElement.classList.add('cmd-focus'); });
document.addEventListener('focusout', e => { if (e.target.id === 'cmdIn') setTimeout(() => { if (document.activeElement && document.activeElement.id === 'cmdIn') return; document.documentElement.classList.remove('cmd-focus'); }, 150); });
Object.assign(ACTIONS, {
  'cmd-kind': el => { CMD.force = el.dataset.k; cmdUpdate(); const i = $('#cmdIn'); if (i) i.focus(); },
  'cmd-mic': el => dictate(el, $('#cmdIn'))
});
setInterval(() => { const i = $('#cmdIn'); if (i && i.value && !$('#cmdPrev').classList.contains('on')) cmdUpdate(); }, 800); // dikte bitince önizleme güncellensin

/* ===================== 3: Bugün tek liste ===================== */
const todayList = () => settings().todayMode !== 'cards';
function v4Today() {
  const t0 = today(), cfg = Object.assign(agCfg(), { done: true }), h = new Date().getHours();
  let html = v2Hero().replace(/<div class="v2-tiles[\s\S]*?<\/button><\/div>(?=<\/div>$)/, '');
  const ov = agOverdue(cfg), day = agDay(t0, cfg);
  const hb = planOn('habits') ? list('habit').filter(x => habitScheduled(x, t0)).sort((a, b) => (a.created || 0) - (b.created || 0)) : [];
  const rows = ov.map(agRow).join('') + day.map(agRow).join('') + hb.map(x => { const on = !!(x.log || {})[t0]; return '<div class="ag-row t-habit' + (on ? ' done' : '') + '" data-act="edit-habit" data-id="' + x.id + '"><button class="check ' + (on ? 'on' : '') + '" data-act="habit-toggle" data-id="' + x.id + '" data-d="' + t0 + '" aria-label="Tamamla">' + icon('check') + '</button><span class="ag-time"></span><span class="ag-bar"></span><span class="ag-main"><span class="ag-title u">' + esc(x.title) + '</span><span class="ag-meta">' + tr('Alışkanlık') + ' · ' + icon('flame', 'xs') + streak(x) + '</span></span></div>'; }).join('');
  const openTasks = list('task').filter(t => !t.done).length;
  html += '<div class="t4-head"><b>' + tr('Bugün') + '</b>' + (openTasks ? '<button class="link" data-act="t4-what">' + icon('sparkle', 'sm') + ' ' + tr('Ne yapsam?') + '</button>' : '') + '</div>';
  html += rows ? '<div class="card ag-card t4-list">' + rows + '</div>' : '<div class="t4-empty">' + icon('check', 'sm') + '<span>' + tr('Bugün için bir şey yok. Aşağıdaki kutuya yazarak ekleyebilirsin.') + '</span></div>';
  const tm = agDay(addDays(t0, 1), agCfg());
  if (tm.length) html += '<details class="t4-tom"><summary><span>' + tr('Yarın') + '</span><span class="muted sm">' + tm.length + ' ' + tr('kayıt') + '</span></summary><div class="card ag-card">' + tm.map(agRow).join('') + '</div></details>';
  if (typeof moneyOn === 'function' && moneyOn() && typeof txIn === 'function') {
    const arr = txIn(t0.slice(0, 7)), inc = sumDir(arr, 'in'), exp = sumDir(arr, 'out');
    html += '<button class="t4-money" data-act="go" data-k="money"><span class="t4m-l">' + icon('wallet', 'sm') + '<b>' + esc(parseYmd(t0).toLocaleDateString(TR, { month: 'long' })) + '</b></span><span><small>' + tr('Gelir') + '</small><b class="pos">' + fmtTL(Math.round(inc)) + '</b></span><span><small>' + tr('Gider') + '</small><b class="neg">' + fmtTL(Math.round(exp)) + '</b></span><span><small>' + tr('Kalan') + '</small><b class="' + (inc - exp >= 0 ? 'pos' : 'neg') + '">' + fmtTL(Math.round(inc - exp), true) + '</b></span></button>';
    if (typeof ctrs === 'function' && ctrs().length) html += ctrSection(true);
  }
  const pins = list('note').filter(n => n.pinned).sort((a, b) => b.updated - a.updated).slice(0, 6);
  if (pins.length) html += '<div class="t4-pins">' + pins.map(n => '<button class="t4-pin" data-act="open-note" data-id="' + n.id + '">' + icon('pin', 'xs') + '<span class="u">' + esc(noteTitle(n)) + '</span></button>').join('') + '</div>';
  if (h >= 19 && !dayDone(t0)) html += '<button class="t4-close" data-act="day-close">' + icon('moon', 'sm') + '<span><b>' + tr('Günü kapat') + '</b><small>' + tr('Yapılmayanları taşı, günü bir cümleyle yaz') + '</small></span>' + icon('right', 'sm') + '</button>';
  return html;
}
(function () {
  const orig = viewToday;
  window.viewToday = function () {
    if (!todayList()) return orig();
    const keep = orig(); const m = /^<section class="card fresh-back">[\s\S]*?<\/section>/.exec(keep); // 3.0.1 geri yükleme kartı korunur
    return (m ? m[0] : '') + v4Today();
  };
})();

/* ===================== 4: sade formlar ===================== */
function simplify(keepSel, open) {
  const b = $('#sheetRoot .sheet-body'); if (!b || b.querySelector('.f4-more')) return;
  const kids = Array.from(b.children); const adv = kids.filter((c, i) => i > 0 && !keepSel.some(s => c.matches(s) || c.querySelector(s)));
  if (!adv.length) return;
  const d = document.createElement('details'); d.className = 'f4-more'; if (open) d.open = true;
  d.innerHTML = '<summary>' + icon('settings', 'sm') + '<span>' + tr('Daha fazla seçenek') + '</span><small>' + tr('tekrar, hatırlatma, not, etiket…') + '</small></summary><div class="f4-in"></div>';
  b.appendChild(d); const inner = d.querySelector('.f4-in'); adv.forEach(c => inner.appendChild(c)); translateTree(d);
}
(function () {
  const eT = editTask; window.editTask = function (t) { eT(t); if (settings().simpleForms === false) return; simplify(['[name=due]', '.quick-dates'], !!(t && (t.notes || t.rec || (t.remind || []).length || t.money || (t.tags || []).length || t.priority))); };
  const eE = editEvent; window.editEvent = function (e, d, g) { eE(e, d, g); if (settings().simpleForms === false) return; const x = e || g; simplify(['[name=date]', '.times', '[name=target]'], !!(x && (x.rec || (x.remind || []).length || x.notes || x.color))); };
  const eR = editRoutine; window.editRoutine = function (r) { eR(r); if (settings().simpleForms === false) return; simplify(['.rec-ed', '[name=next]'], !!(r && ((r.remind || []).length || r.until || r.last || r.money || r.cost || r.notes))); };
})();

/* ===================== 5: Ayarlar tek sayfa ===================== */
(function () {
  const orig = viewSettings;
  window.viewSettings = function () {
    const full = orig(); if (S.tab !== 'settings') return full;
    const st = settings(), sg = (k, opts, cur) => '<div class="seg">' + opts.map(o => '<button class="' + (String(cur) === String(o[0]) ? 'on' : '') + '" data-act="look" data-k="' + k + '" data-v="' + o[0] + '">' + tr(o[1]) + '</button>').join('') + '</div>';
    const row = (act, ic, t, sub, id) => '<div class="set-row click" data-act="' + act + '">' + icon(ic) + '<div class="grow"><div>' + tr(t) + '</div>' + (sub ? '<div class="sub"' + (id ? ' id="' + id + '"' : '') + '>' + sub + '</div>' : '') + '</div>' + icon('right') + '</div>';
    const themes = (typeof PAL5_ORDER !== 'undefined' ? PAL5_ORDER : ['pusula', 'notr', 'gokyuzu', 'nane', 'lavanta', 'seftali', 'gul', 'orman']).filter(id => THEMES[id]).map(id => { const p = themePalette(id, currentTheme(), st.tone); return '<button class="s4-th ' + (st.themeId === id ? 'on' : '') + '" data-act="look" data-k="themeId" data-v="' + id + '" style="--b:' + p.c[0] + ';--s:' + p.c[1] + ';--a:' + p.a[0] + '"><i></i><span class="u">' + esc(isEn() ? THEMES[id].en : THEMES[id].tr) + '</span></button>'; }).join('');
    /* 4.2.2: Ayarlar alt başlıklara bölündü (kalabalık olmasın); seçili alt başlık hatırlanır */
    const subs = [['look', 'Görünüm'], ['use', 'Kullanım'], ['data', 'Google ve yedek'], ['adv', 'Gelişmiş']];
    const cur = subs.some(x => x[0] === S.setSub) ? S.setSub : (lsGet('pusula.setSub', 'look'));
    const sub = subs.some(x => x[0] === cur) ? cur : 'look';
    const tabs = '<div class="seg plan-seg">' + subs.map(x => '<button class="' + (x[0] === sub ? 'on' : '') + '" data-act="set-sub" data-k="' + x[0] + '">' + tr(x[1]) + '</button>').join('') + '</div>';
    const sw = (k, t, d, on) => '<div class="set-row"><div class="grow"><div>' + tr(t) + '</div>' + (d ? '<div class="sub">' + tr(d) + '</div>' : '') + '</div><button class="switch ' + (on ? 'on' : '') + '" data-act="look" data-k="' + k + '" data-v="' + (on ? 'false' : 'true') + '" aria-label="Aç/kapat"></button></div>';
    let body = '';
    if (sub === 'look') body =
      '<div class="set-sub">' + tr('Mod') + '</div>' + sg('theme', [['dark', 'Koyu'], ['light', 'Açık'], ['system', 'Sistem']], st.theme) +
      '<div class="set-sub">' + tr('Renkler') + '</div><div class="s4-themes">' + themes + '</div>' +
      '<div class="set-sub">' + tr('Yazı boyutu') + '</div>' + sg('fs', [['0.8', '%80'], ['0.9', '%90'], ['1', '%100']], String(Number(st.fs) || 1)) +
      (typeof s5LookRows === 'function' ? s5LookRows(st, sg) : '') +
      sw('tabLabels', 'Alt menüde yazılar', '', st.tabLabels !== false);
    else if (sub === 'use') body =
      '<div class="set-row"><div class="grow"><div>' + tr('Adın') + '</div></div><input class="input slim" id="setName4" style="max-width:170px" placeholder="' + esc(tr('Adın')) + '" value="' + esc(st.name || '') + '" autocomplete="off"></div>' +
      '<div class="set-sub">' + tr('Bugün ekranı') + '</div>' + sg('todayMode', [['list', 'Tek liste'], ['cards', 'Kartlar']], st.todayMode || 'list') +
      sw('cmdBar', 'Alttaki yazma kutusu', 'Bugün, Ajanda ve Cüzdan’da', st.cmdBar !== false) +
      sw('simpleForms', 'Sade formlar', 'Ayrıntılar “Daha fazla seçenek”te', st.simpleForms !== false) +
      sw('proverb', 'Günün atasözü', 'Bugün ekranında selamın altında', st.proverb !== false) +
      '<div class="set-sub">' + tr('Menüler ve adlar') + '</div>' + row('nav-edit', 'menu', 'Alt menüyü düzenle', tr('Hangi bölümler altta dursun, Menü dahil')) + row('names', 'tag', 'Bölüm adları', tr('Düzgün ve esprili seçenekler')) +
      '<div class="set-sub">' + tr('Dil / Language') + '</div>' + sg('lang', [['tr', 'Türkçe'], ['en', 'English']], st.lang || 'tr');
    else if (sub === 'data') body =
      '<div class="set-sub">Google</div>' + row('drive-open', 'cloud', 'Google Drive', driveStatusHtml()) + row('cal-open', 'event', 'Google Takvim', calStatusHtml()) +
      '<div class="set-sub">' + tr('Yedek') + '</div>' + row('share-backup', 'upload', 'Yedeği gönder / kaydet', esc(lastBackupText())) + row('snapshots', 'clock', 'Otomatik yedekler', tr('Her gün kendiliğinden alınır, son 14 gün saklanır')) +
      '<div class="set-sub">' + tr('Uygulama') + '</div>' + row('check-update', 'sync', S.waitingSW ? 'Yeni sürüm hazır — yüklemek için dokun' : 'Güncellemeleri denetle', 'PUSULA ' + VERSION, 'updStatus');
    else body = '<p class="muted sm" style="margin:0 0 6px">' + tr('Bölümler, uyarılar, Gmail, etiketler, kendi bölümlerin ve ayrıntılı görünüm ayarları.') + '</p>' + full.replace(/id="updStatus"/, '') +
      '<div class="set-sub">' + tr('Diğer') + '</div>' + row('tour-open', 'today', 'Tanıtım', '') + row('fresh-open', 'broom', 'Temiz sayfa', tr('Google bağlantıları dışında her şeyi sıfırla'));
    return tabs + '<div class="s4">' + body + '</div>';
  };
})();
ACTIONS['set-sub'] = el => { S.setSub = el.dataset.k; lsSet('pusula.setSub', S.setSub); window.scrollTo(0, 0); render(); };
document.addEventListener('change', e => { if (e.target.id === 'setName4') { settings().name = e.target.value.trim(); saveSettings(); } });

/* ===================== render: yazma kutusu ve FAB ===================== */
(function () {
  const orig = render;
  window.render = function () {
    orig.apply(this, arguments);
    cmdMount();
    if (cmdShowOn()) $('#fab').hidden = true;
  };
})();

/* ===================== 8a: Günü kapat ===================== */
const dayGet = d => tdGet('day.' + d, null);
const dayDone = d => { const x = dayGet(d); return !!(x && x.closed); };
const MOODS = ['😣', '🙁', '😐', '🙂', '😄'];
function openDayClose() {
  const t0 = today(), x = dayGet(t0) || {};
  const done = list('task').filter(t => t.done && t.doneAt && ymd(new Date(t.doneAt)) === t0 && !t.cancelled).length;
  const open = list('task').filter(t => !t.done && t.due && t.due <= t0).sort(taskSort);
  const hb = list('habit').filter(h => habitScheduled(h, t0)), hbd = hb.filter(h => (h.log || {})[t0]).length;
  const spent = typeof txIn === 'function' ? sumDir(txIn(t0.slice(0, 7)).filter(t => t.date === t0), 'out') : 0;
  const week = Array.from({ length: 7 }, (_, i) => addDays(t0, i - 6)).map(d => { const y = dayGet(d); return '<span title="' + esc(fmtShort(d)) + '"><i>' + (y && y.mood != null ? MOODS[y.mood] : '·') + '</i><small>' + DAYS[dow(d)] + '</small></span>'; }).join('');
  openSheet(sheetHead(tr('Günü kapat')) + '<div class="sheet-body dc">' +
    '<div class="dc-sum"><div><b>' + done + '</b><span>' + tr('görev bitti') + '</span></div>' + (hb.length ? '<div><b>' + hbd + '/' + hb.length + '</b><span>' + tr('alışkanlık') + '</span></div>' : '') + (typeof moneyOn === 'function' && moneyOn() ? '<div><b>' + fmtTL(spent) + '</b><span>' + tr('bugün harcandı') + '</span></div>' : '') + '</div>' +
    (open.length ? '<div class="set-sub">' + tr('Yapılmayanlar') + ' (' + open.length + ')</div><div class="card dc-open">' + open.slice(0, 8).map(t => '<div class="dc-t"><span class="u">' + esc(t.title) + '</span><button class="chip sm" data-act="dc-move" data-id="' + t.id + '">' + tr('Yarına') + '</button></div>').join('') + '</div><button class="btn block" data-act="dc-move-all">' + icon('later', 'sm') + ' <span>' + tr('Hepsini yarına taşı') + '</span></button>' : '<p class="dc-ok">' + icon('check', 'sm') + ' ' + tr('Bugünden kalan iş yok.') + '</p>') +
    '<div class="set-sub">' + tr('Bugün nasıldı?') + '</div><div class="dc-moods">' + MOODS.map((m, i) => '<button class="' + (x.mood === i ? 'on' : '') + '" data-act="dc-mood" data-i="' + i + '">' + m + '</button>').join('') + '</div>' +
    '<textarea class="input" id="dcNote" rows="2" placeholder="' + esc(tr('Bugünü bir cümleyle yaz (isteğe bağlı)')) + '">' + esc(x.note || '') + '</textarea>' +
    '<div class="set-sub">' + tr('Son 7 gün') + '</div><div class="dc-week">' + week + '</div>' +
    '</div><div class="sheet-foot"><button class="btn primary" data-act="dc-save">' + icon('moon', 'sm') + ' <span>' + tr('Günü kapat') + '</span></button></div>');
}
Object.assign(ACTIONS, {
  'day-close': () => openDayClose(),
  'dc-mood': el => { $$('#sheetRoot .dc-moods button').forEach(b => b.classList.toggle('on', b === el)); },
  'dc-move': async el => { const t = S.items.get(el.dataset.id); if (!t) return; t.due = addDays(today(), 1); await save(t, { silent: true }); Cal.upsertTask(t); el.closest('.dc-t').remove(); toast(tr('Yarına taşındı')); },
  'dc-move-all': async () => { const t0 = today(), arr = list('task').filter(t => !t.done && t.due && t.due <= t0); for (const t of arr) { t.due = addDays(t0, 1); await save(t, { silent: true }); Cal.upsertTask(t); } toast(Lx(arr.length + ' görev yarına taşındı', arr.length + ' tasks moved to tomorrow')); openDayClose(); },
  'dc-save': () => { const t0 = today(), b = $('#sheetRoot .dc-moods button.on'), n = ($('#dcNote') || {}).value || ''; tdSet('day.' + t0, { closed: Date.now(), mood: b ? +b.dataset.i : null, note: n.trim() }); closeSheet(); render(); toast(tr('İyi geceler 🌙 Gün kapandı')); badgeCheck(); }
});

/* ===================== 8b: Ne yapsam? ===================== */
function openWhat(skip) {
  const t0 = today(); let pool = list('task').filter(t => !t.done && (!t.due || t.due <= t0) && t.id !== skip);
  if (!pool.length) pool = list('task').filter(t => !t.done && t.id !== skip);
  if (!pool.length) return toast(tr('Bekleyen görev yok. Keyfine bak!'));
  const w = pool.map(t => 1 + (t.priority || 0) * 2 + (t.due && t.due < t0 ? 3 : t.due === t0 ? 2 : 0)); let r = Math.random() * w.reduce((a, b) => a + b, 0), pick = pool[0];
  for (let i = 0; i < pool.length; i++) { r -= w[i]; if (r <= 0) { pick = pool[i]; break; } }
  const why = pick.due && pick.due < t0 ? tr('Gecikmiş, bitir de kurtul.') : pick.priority >= 2 ? tr('Önemli diye işaretlemişsin.') : pick.due === t0 ? tr('Bugünlük zaten.') : tr('Şansına bu çıktı.');
  openSheet('<div class="what"><button class="icon-btn tour-x" data-act="close-sheet" aria-label="Kapat">' + icon('x') + '</button><div class="what-dice">🎲</div><p class="muted">' + tr('Şunu yap:') + '</p><h2 class="u">' + esc(pick.title) + '</h2><p class="muted sm">' + why + '</p>' +
    '<div class="what-b"><button class="btn primary" data-act="what-done" data-id="' + pick.id + '">' + icon('check', 'sm') + ' <span>' + tr('Yaptım') + '</span></button>' + (typeof openPomo === 'function' ? '<button class="btn" data-act="fc-go" data-id="' + pick.id + '">' + icon('clock', 'sm') + ' <span>' + tr('25 dk odaklan') + '</span></button>' : '') + '</div>' +
    '<button class="link" data-act="t4-what" data-skip="' + pick.id + '">' + tr('Başka öner') + '</button></div>');
}
Object.assign(ACTIONS, {
  't4-what': el => openWhat(el.dataset.skip),
  'what-done': async el => { closeSheet(); await toggleTask(el.dataset.id); badgeCheck(); }
});

/* ===================== 8c: Rozetler ===================== */
const BADGES = [
  ['first', '🌱', 'İlk adım', 'İlk görevini tamamla', () => list('task').some(t => t.done && !t.cancelled)],
  ['ten', '✅', 'On numara', '10 görev tamamla', () => list('task').filter(t => t.done && !t.cancelled).length >= 10],
  ['fifty', '🏅', 'Elli', '50 görev tamamla', () => list('task').filter(t => t.done && !t.cancelled).length >= 50],
  ['early', '🐦', 'Erkenci kuş', 'Bir görevi saat 9’dan önce bitir', () => list('task').some(t => t.done && t.doneAt && new Date(t.doneAt).getHours() < 9)],
  ['chain7', '🔗', 'Zincir', 'Bir alışkanlıkta 7 günlük seri', () => list('habit').some(h => streak(h) >= 7)],
  ['chain30', '⛓️', 'Kırılmaz zincir', 'Bir alışkanlıkta 30 günlük seri', () => list('habit').some(h => streak(h) >= 30)],
  ['clean', '🧹', 'Temiz masa', 'Gecikmiş görev bırakma (en az 5 görev bitmişken)', () => list('task').filter(t => t.done).length >= 5 && !list('task').some(t => !t.done && t.due && t.due < today())],
  ['nospend', '🐷', 'Kumbara', 'Harcamasız bir gün geçir', () => { if (typeof txIn !== 'function') return false; const y = addDays(today(), -1), arr = list('tx'); return arr.some(t => t.date >= addDays(y, -7)) && !arr.some(t => t.date === y && t.dir === 'out'); }],
  ['plus', '📈', 'Artıda kapat', 'Bir ayı geliri giderden fazla kapat', () => { if (typeof txIn !== 'function') return false; const m = monthOf(addDays(today().slice(0, 8) + '01', -1)), a = txIn(m); return a.length > 0 && sumDir(a, 'in') > sumDir(a, 'out'); }],
  ['night', '🌙', 'Gece bekçisi', 'Günü 3 kez kapat', () => Array.from({ length: 60 }, (_, i) => addDays(today(), -i)).filter(dayDone).length >= 3],
  ['player', '🎮', 'Oyuncu', '5 farklı oyun oyna', () => Object.keys(GDEF).filter(g => GDEF[g].lv.some(x => gS(g, x[0]).played)).length >= 5],
  ['record', '🏆', 'Rekortmen', 'Bir oyunda kendi rekorunu kır', () => Object.keys(GDEF).some(g => GDEF[g].lv.some(x => { const s = gS(g, x[0]); return s.played >= 2 && s.best != null; }))],
  ['notes', '📓', 'Defterci', '10 not yaz', () => list('note').length >= 10],
  ['planner', '🗓️', 'Planlı', 'Önümüzdeki 7 güne 5 şey planla', () => { const t0 = today(), e = addDays(t0, 7); return list('task').filter(t => !t.done && t.due > t0 && t.due <= e).length + list('event').filter(x => x.date > t0 && x.date <= e).length >= 5; }]
];
function badgesGot() { return tdGet('badges', {}) || {}; }
let bcT = 0;
function badgeCheck() {
  if (!dataReady()) return; const got = badgesGot(); let nw = null;
  BADGES.forEach(b => { if (got[b[0]]) return; let ok = false; try { ok = b[4](); } catch (e) { ok = false; } if (ok) { got[b[0]] = Date.now(); nw = b; } });
  if (nw) { tdSet('badges', got); setTimeout(() => toast(nw[1] + ' ' + Lx('Yeni rozet: ', 'New badge: ') + tr(nw[2]), { label: tr('Rozetler'), fn: () => openBadges() }, 6000), 700); }
}
function openBadges() {
  const got = badgesGot(), n = BADGES.filter(b => got[b[0]]).length;
  openSheet(sheetHead(tr('Rozetler')) + '<div class="sheet-body"><p class="muted sm" style="margin-top:0">' + Lx(BADGES.length + ' rozetten ' + n + ' tanesi senin. Kendiliğinden gelirler; peşine düşmen gerekmez.', n + ' of ' + BADGES.length + ' earned. They come on their own.') + '</p><div class="bdg-grid">' +
    BADGES.map(b => '<div class="bdg ' + (got[b[0]] ? 'on' : '') + '"><i>' + b[1] + '</i><b>' + tr(b[2]) + '</b><span>' + tr(b[3]) + '</span>' + (got[b[0]] ? '<small>' + esc(shortDate(got[b[0]])) + '</small>' : '') + '</div>').join('') + '</div></div>');
}
ACTIONS['badges'] = () => openBadges();
(function () { const orig = save; window.save = async function (it, o) { const r = await orig(it, o); if (it && /^(task|habit|note|event)$/.test(it.type)) { clearTimeout(bcT); bcT = setTimeout(badgeCheck, 1500); } return r; }; })();
setTimeout(badgeCheck, 6000);

/* ===================== 7: oyunlar ===================== */
GAMES.push(['hunt', 'Kelime Avı', 'Harf ızgarasında süre bitmeden kelime topla', 'hunt'], ['code', 'Şifre', 'Gizli renk dizisini ipuçlarıyla çöz', 'lock']);
Object.assign(GDEF, {
  hunt: { name: 'Kelime Avı', unit: 'score', lv: [['easy', 'Kolay', '5×5 harf · 3 dakika'], ['normal', 'Normal', '4×4 harf · 2 dakika'], ['hard', 'Zor', '4×4 harf · 90 saniye · en az 4 harfli']], def: 'normal' },
  code: { name: 'Şifre', unit: 'tries', lv: [['easy', 'Kolay', '4 renk yeri · 6 renk · tekrar yok · 10 hak'], ['normal', 'Normal', '4 yer · 6 renk · renk tekrar edebilir · 10 hak'], ['hard', 'Zor', '5 yer · 7 renk · 10 hak'], ['expert', 'Uzman', '5 yer · 8 renk · 8 hak']], def: 'normal' }
});
let G4CTX = null;
(function () { // Şifre'nin hak sayısı Kelime'den farklı: istatistik panelinde doğru gösterilsin
  const w = wTries; window.wTries = lv => G4CTX === 'code' ? (CD_LV[lv] || CD_LV.normal).tries : w(lv);
  const gp = gPanel; window.gPanel = (g, lv) => { G4CTX = g; try { return gp(g, lv); } finally { G4CTX = null; } };
  const ti = gTileInfo; window.gTileInfo = g => { G4CTX = g; try { return ti(g); } finally { G4CTX = null; } };
  const go = ACTIONS['game-open'];
  ACTIONS['game-open'] = el => { const k = el.dataset.k; if (k === 'hunt') { unlockAudio(); return openHunt(); } if (k === 'code') { unlockAudio(); return openCode(); } return go(el); };
  const gc = ACTIONS['g-clear'];
  ACTIONS['g-clear'] = el => { const g = el.dataset.g; if (g !== 'hunt' && g !== 'code') return gc(el); const lv = el.dataset.lv; if (!ask(Lx(GDEF[g].name + ' · ' + gLvName(g, lv) + ' istatistikleri sıfırlansın mı?', 'Reset stats?'))) return; tdDelPrefix(G_NS + 'st.' + g + '.' + lv); toast(tr('İstatistikler sıfırlandı')); g === 'hunt' ? huntRender() : codeRender(); };
})();

/* ----- Kelime Avı ----- */
const HU_LV = { easy: { n: 5, time: 180, min: 3 }, normal: { n: 4, time: 120, min: 3 }, hard: { n: 4, time: 90, min: 4 } };
const HU_FREQ = 'aaaaaaaaaaaeeeeeeeeiiiiiiinnnnnnnrrrrrrllllllıııııkkkkkdddddmmmmmyyyyyuuuuusssstttttooooboüüüşşşzzççggğğvvcchhppfj';
let HU = null, huIv = null, HUP = null;
async function huPrefixes() { if (HUP) return HUP; const W = await bkWords(); const p = new Set(); W.list.forEach(w => { const a = Array.from(w); for (let i = 1; i < a.length; i++) p.add(a.slice(0, i).join('')); }); HUP = p; return p; }
function huNbr(n, i) { const r = Math.floor(i / n), c = i % n, out = []; for (let dr = -1; dr <= 1; dr++) for (let dc = -1; dc <= 1; dc++) { if (!dr && !dc) continue; const rr = r + dr, cc = c + dc; if (rr >= 0 && rr < n && cc >= 0 && cc < n) out.push(rr * n + cc); } return out; }
function huSolve(grid, n, min, W, P) {
  const found = new Set();
  const dfs = (i, s, used) => { s += grid[i]; if (Array.from(s).length >= min && W.all.has(s)) found.add(s); if (!P.has(s) || Array.from(s).length >= 9) return; used[i] = 1; huNbr(n, i).forEach(j => { if (!used[j]) dfs(j, s, used); }); used[i] = 0; };
  for (let i = 0; i < n * n; i++) dfs(i, '', new Array(n * n).fill(0));
  return Array.from(found).sort((a, b) => Array.from(b).length - Array.from(a).length || a.localeCompare(b, 'tr'));
}
const huPts = w => ({ 3: 1, 4: 2, 5: 4, 6: 6, 7: 9 })[Array.from(w).length] || 12;
async function huNew(lv) {
  const L = HU_LV[lv] || HU_LV.normal, w = $('#huWrap'); if (w) w.innerHTML = '<div class="empty">' + tr('Harfler karıştırılıyor…') + '</div>';
  let W, P; try { W = await bkWords(); P = await huPrefixes(); } catch (e) { if (w) w.innerHTML = '<div class="empty">' + tr('Sözlük yüklenemedi; internete bağlanıp tekrar dene.') + '</div>'; return; }
  /* 5.4: tek atış, gerçek oyundaki gibi: en çok kelimeli tahta seçilmiyor. Yalnız sesli harfi çok az çıkan tahta yeniden atılır (zarlardaki gibi) */
  const VW = 'aeıioöuü'; let g;
  for (let k = 0; k < 30; k++) { g = Array.from({ length: L.n * L.n }, () => HU_FREQ[Math.floor(Math.random() * HU_FREQ.length)]); const v = g.filter(c => VW.includes(c)).length / g.length; if (v >= 0.3 && v <= 0.55) break; }
  const best = { g, sol: huSolve(g, L.n, L.min, W, P) };
  HU = { lv, n: L.n, min: L.min, grid: best.g, sol: best.sol, found: [], score: 0, end: Date.now() + L.time * 1000, path: [], done: false, msg: '' };
  huRender(); clearInterval(huIv); huIv = setInterval(huTick, 250);
}
function huTick() { const el = $('#huTime'); if (!el || !HU) return clearInterval(huIv); if (HU.done) return; const left = Math.max(0, HU.end - Date.now()); el.textContent = fmtClock(left); el.classList.toggle('low', left < 15000); if (!left) huFinish(); }
function huFinish() {
  if (!HU || HU.done) return; HU.done = true; clearInterval(huIv); HU.path = [];
  gRec('hunt', HU.lv, { won: true, v: HU.score, x: { note: HU.found.length + '/' + HU.sol.length + ' ' + tr('kelime') } }); beep(1, 660); huRender();
}
function huRender() {
  const w = $('#huWrap'); if (!w) return;
  if (!HU) { w.innerHTML = ''; return; }
  const cur = HU.path.map(i => HU.grid[i]).join('');
  let h = gLvBar('hunt', HU.lv, 'hu-lv', !HU.done) + '<div class="g-top"><span class="g-score">' + icon('clock', 'sm') + '<b id="huTime">' + fmtClock(Math.max(0, HU.end - Date.now())) + '</b></span><span class="g-score"><b>' + HU.score + '</b> ' + tr('puan') + '</span><span class="g-score"><b>' + HU.found.length + '</b>/' + HU.sol.length + '</span>' + (HU.done ? '<button class="btn primary sm-btn" data-act="hu-new">' + tr('Yeni oyun') + '</button>' : '<button class="btn sm-btn" data-act="hu-end">' + tr('Bitir') + '</button>') + '</div>';
  h += '<div class="hu-word ' + (HU.msgCls || '') + (!cur && !HU.msg ? ' hint' : '') + '">' + (cur ? esc(UP(cur)) : esc(HU.msg || tr('Harfleri sürükle ya da sırayla dokun'))) + '</div>';
  h += '<div class="hu-grid n' + HU.n + (HU.done ? ' over' : '') + '" id="huGrid">' + HU.grid.map((c, i) => '<button class="hu-c' + (HU.path.includes(i) ? ' on' : '') + (HU.path[HU.path.length - 1] === i ? ' last' : '') + '" data-i="' + i + '">' + esc(UP(c)) + '</button>').join('') + '</div>';
  if (!HU.done) h += '<div class="hu-acts"><button class="btn" data-act="hu-clear" ' + (HU.path.length ? '' : 'disabled') + '>' + icon('x', 'sm') + ' <span>' + tr('Sil') + '</span></button><button class="btn primary" data-act="hu-send" ' + (HU.path.length >= HU.min ? '' : 'disabled') + '>' + icon('check', 'sm') + ' <span>' + tr('Gönder') + '</span></button></div>';
  h += '<div class="hu-found">' + HU.found.slice().reverse().map(x => '<span>' + esc(UP(x)) + '<small>+' + huPts(x) + '</small></span>').join('') + '</div>';
  if (HU.done) { const miss = HU.sol.filter(x => !HU.found.includes(x)); h += '<div class="hu-miss"><b>' + tr('Bulamadıkların') + '</b> <span class="muted sm">(' + miss.length + ')</span><div>' + miss.slice(0, 30).map(x => '<span>' + esc(UP(x)) + '</span>').join('') + (miss.length > 30 ? '<span class="muted">+' + (miss.length - 30) + '</span>' : '') + '</div></div>'; }
  h += gPanel('hunt', HU.lv);
  w.innerHTML = h; translateTree(w);
}
function huTry() {
  if (!HU || HU.done) return; const word = HU.path.map(i => HU.grid[i]).join(''); HU.path = [];
  if (Array.from(word).length < HU.min) { HU.msg = Lx('En az ' + HU.min + ' harf', 'At least ' + HU.min + ' letters'); HU.msgCls = 'bad'; }
  else if (HU.found.includes(word)) { HU.msg = UP(word) + ' · ' + tr('zaten var'); HU.msgCls = 'bad'; }
  else if (HU.sol.includes(word)) { HU.found.push(word); HU.score += huPts(word); HU.msg = UP(word) + ' +' + huPts(word); HU.msgCls = 'ok'; if (navigator.vibrate && !settings().calm) navigator.vibrate(25); if (HU.found.length === HU.sol.length) return huFinish(); }
  else { HU.msg = UP(word) + ' · ' + tr('sözlükte yok'); HU.msgCls = 'bad'; }
  huRender();
}
let huDrag = null;
document.addEventListener('pointerdown', e => {
  const c = e.target.closest && e.target.closest('#huGrid .hu-c'); if (!c || !HU || HU.done) return; e.preventDefault();
  const i = +c.dataset.i, last = HU.path[HU.path.length - 1];
  if (HU.path.includes(i)) { if (i === last) { HU.path.pop(); } else HU.path = HU.path.slice(0, HU.path.indexOf(i) + 1); }
  else if (!HU.path.length || huNbr(HU.n, last).includes(i)) HU.path.push(i); else HU.path = [i];
  HU.msg = ''; HU.msgCls = ''; huDrag = { moved: false }; huRender();
});
document.addEventListener('pointermove', e => {
  if (!huDrag || !HU || HU.done) return; const el = document.elementFromPoint(e.clientX, e.clientY), c = el && el.closest && el.closest('#huGrid .hu-c'); if (!c) return;
  const r = c.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2; if (Math.hypot(e.clientX - cx, e.clientY - cy) > r.width * 0.42) return; // köşelerden geçerken yanlış harf seçilmesin
  const i = +c.dataset.i, last = HU.path[HU.path.length - 1]; if (i === last) return;
  if (HU.path[HU.path.length - 2] === i) { HU.path.pop(); huDrag.moved = true; return huRender(); }
  if (!HU.path.includes(i) && huNbr(HU.n, last).includes(i)) { HU.path.push(i); huDrag.moved = true; huRender(); }
});
document.addEventListener('pointerup', () => { if (!huDrag) return; const m = huDrag.moved; huDrag = null; if (m && HU && HU.path.length >= 2) huTry(); });
function openHunt() {
  toolSheet(tr('Kelime Avı'), '<div id="huWrap"></div>', () => { clearInterval(huIv); if (HU && !HU.done && HU.found.length) { HU.done = true; gRec('hunt', HU.lv, { won: true, v: HU.score, x: { note: HU.found.length + '/' + HU.sol.length + ' ' + tr('kelime') } }); } HU = null; });
  huNew(gLv('hunt'));
}
Object.assign(ACTIONS, {
  'hu-lv': el => { gLvSet('hunt', el.dataset.v); huNew(el.dataset.v); },
  'hu-new': () => huNew(gLv('hunt')),
  'hu-end': () => { if (ask(tr('Oyun bitsin mi? Puanın kaydedilir.'))) huFinish(); },
  'hu-clear': () => { if (HU) { HU.path = []; huRender(); } },
  'hu-send': () => huTry()
});

/* ----- Şifre (Mastermind) ----- */
const CD_COL = ['#EF4444', '#F59E0B', '#FACC15', '#22C55E', '#3B82F6', '#A855F7', '#F1F5F9', '#92400E'];
const CD_LV = { easy: { len: 4, cols: 6, rep: false, tries: 10 }, normal: { len: 4, cols: 6, rep: true, tries: 10 }, hard: { len: 5, cols: 7, rep: true, tries: 10 }, expert: { len: 5, cols: 8, rep: true, tries: 8 } };
let CD = null;
function cdNew(lv) {
  const L = CD_LV[lv] || CD_LV.normal, pool = Array.from({ length: L.cols }, (_, i) => i), code = [];
  while (code.length < L.len) { const c = pool[Math.floor(Math.random() * pool.length)]; if (!L.rep && code.includes(c)) continue; code.push(c); }
  CD = { lv, code, rows: [], cur: [], done: false, won: false, start: Date.now() }; playSave(G_NS + 'code', CD); codeRender();
}
function cdScore(g, code) { let b = 0, w = 0; const a = code.slice(), x = g.slice(); x.forEach((c, i) => { if (c === a[i]) { b++; a[i] = -1; x[i] = -2; } }); x.forEach(c => { const j = a.indexOf(c); if (c >= 0 && j >= 0) { w++; a[j] = -1; } }); return [b, w]; }
const cdPeg = (c, cls) => '<i class="cd-peg ' + (cls || '') + '"' + (c != null && c >= 0 ? ' style="--c:' + CD_COL[c] + '"' : '') + '></i>';
function codeRender() {
  const w = $('#cdWrap'); if (!w || !CD) return; const L = CD_LV[CD.lv] || CD_LV.normal;
  let h = gLvBar('code', CD.lv, 'cd-lv', CD.rows.length > 0 && !CD.done) + '<div class="g-top"><span class="g-score"><b>' + CD.rows.length + '</b>/' + L.tries + ' ' + tr('deneme') + '</span>' + (CD.done ? '<button class="btn primary sm-btn" data-act="cd-new">' + tr('Yeni oyun') + '</button>' : '<button class="btn sm-btn" data-act="cd-give">' + tr('Pes et') + '</button>') + '</div>';
  h += '<div class="cd-secret">' + CD.code.map(c => CD.done ? cdPeg(c) : '<i class="cd-peg q">?</i>').join('') + '</div>';
  h += '<div class="cd-board" style="--n:' + L.len + '">';
  for (let r = 0; r < L.tries; r++) {
    const row = CD.rows[r], isCur = !CD.done && r === CD.rows.length;
    const pegs = row ? row.g.map(c => cdPeg(c)).join('') : isCur ? Array.from({ length: L.len }, (_, i) => '<button class="cd-slot" data-act="cd-unset" data-i="' + i + '">' + cdPeg(CD.cur[i] != null ? CD.cur[i] : -1, CD.cur[i] != null ? '' : 'e') + '</button>').join('') : Array.from({ length: L.len }, () => cdPeg(-1, 'e')).join('');
    const pins = row ? Array.from({ length: L.len }, (_, i) => '<b class="' + (i < row.b ? 'bk' : i < row.b + row.w ? 'wt' : '') + '"></b>').join('') : '';
    if (!row && !isCur && CD.done) break;
    h += '<div class="cd-row' + (isCur ? ' cur' : '') + '"><span class="cd-n">' + (r + 1) + '</span><span class="cd-pegs">' + pegs + '</span><span class="cd-pins">' + pins + '</span></div>';
  }
  h += '</div>';
  if (CD.done) h += '<div class="w-end ' + (CD.won ? 'ok' : '') + '">' + (CD.won ? Lx(CD.rows.length + '. denemede çözdün! ', 'Solved in ' + CD.rows.length + '! ') + fmtClock((CD.end || Date.now()) - CD.start) : tr('Şifre yukarıda. Bir dahakine!')) + '</div>';
  else h += '<div class="cd-pal">' + Array.from({ length: L.cols }, (_, i) => '<button class="cd-pc" data-act="cd-pick" data-c="' + i + '" style="--c:' + CD_COL[i] + '" ' + (!L.rep && CD.cur.includes(i) ? 'disabled' : '') + ' aria-label="' + (i + 1) + '"></button>').join('') + '</div>' +
    '<div class="hu-acts"><button class="btn" data-act="cd-back" ' + (CD.cur.length ? '' : 'disabled') + '>' + icon('undo', 'sm') + ' <span>' + tr('Geri') + '</span></button><button class="btn primary" data-act="cd-try" ' + (CD.cur.filter(x => x != null).length === L.len ? '' : 'disabled') + '>' + icon('check', 'sm') + ' <span>' + tr('Dene') + '</span></button></div>' +
    '<p class="muted sm cd-help">' + tr('● dolu: renk de yeri de doğru · ○ boş: renk var ama yeri yanlış') + '</p>';
  h += gPanel('code', CD.lv);
  w.innerHTML = h; translateTree(w);
}
function openCode() {
  const t = tdGet(G_NS + 'code', null); CD = t && t.code && !t.done && CD_LV[t.lv] ? t : null;
  toolSheet(tr('Şifre'), '<div id="cdWrap"></div>', () => { if (CD) playSave(G_NS + 'code', CD, true); });
  if (!CD) cdNew(gLv('code')); else codeRender();
}
Object.assign(ACTIONS, {
  'cd-lv': el => { gLvSet('code', el.dataset.v); cdNew(el.dataset.v); },
  'cd-new': () => cdNew(gLv('code')),
  'cd-pick': el => { const L = CD_LV[CD.lv]; const i = Array.from({ length: L.len }, (_, k) => k).find(k => CD.cur[k] == null); if (i == null) return; CD.cur[i] = +el.dataset.c; codeRender(); },
  'cd-unset': el => { const i = +el.dataset.i; if (CD.cur[i] == null) return; CD.cur[i] = null; codeRender(); },
  'cd-back': () => { for (let i = CD.cur.length - 1; i >= 0; i--) if (CD.cur[i] != null) { CD.cur[i] = null; break; } codeRender(); },
  'cd-try': () => {
    const L = CD_LV[CD.lv], g = CD.cur.slice(0, L.len); if (g.some(x => x == null) || g.length < L.len) return;
    const [b, w] = cdScore(g, CD.code); CD.rows.push({ g, b, w }); CD.cur = [];
    if (b === L.len) { CD.done = true; CD.won = true; CD.end = Date.now(); gRec('code', CD.lv, { won: true, v: CD.rows.length, x: { note: fmtClock(CD.end - CD.start) } }); beep(2, 880); }
    else if (CD.rows.length >= L.tries) { CD.done = true; CD.end = Date.now(); gRec('code', CD.lv, { won: false }); }
    playSave(G_NS + 'code', CD); codeRender();
  },
  'cd-give': () => { if (!ask(tr('Pes edip şifreyi görmek istiyor musun? Kayıp sayılır.'))) return; CD.done = true; CD.end = Date.now(); gRec('code', CD.lv, { won: false, x: { gave: true } }); playSave(G_NS + 'code', CD); codeRender(); }
});

/* ===================== 6: yeni Menü ===================== */
(function () {
  window.viewMenu = function () {
    const st = settings(), t0 = today(), h = new Date().getHours(), got = badgesGot(), nb = BADGES.filter(b => got[b[0]]).length;
    const greet = h < 6 ? 'İyi geceler' : h < 12 ? 'Günaydın' : h < 18 ? 'İyi günler' : 'İyi akşamlar';
    const ic = (act, k, icn, label, cls) => '<button class="m4-ic ' + (cls || '') + '" data-act="' + act + '" data-k="' + k + '">' + icon(icn) + '<span class="u">' + esc(label) + '</span></button>';
    const sec = (t, inner) => '<div class="m4-sec"><div class="m4-st">' + tr(t) + '</div><div class="m4-grid">' + inner + '</div></div>';
    let h1 = '<div class="m4-hero"><div><div class="m4-hi">' + tr(greet) + (st.name ? ', <span class="u">' + esc(st.name) + '</span>' : '') + '</div><div class="m4-sub">' + (Drive.on() ? (Drive.status === 'ok' || Drive.status === 'idle' ? '☁️ ' + tr('Drive ile eşit') : '☁️ ' + tr('Eşitleme bekliyor')) : tr('Veriler bu cihazda')) + ' · PUSULA ' + VERSION + '</div></div><button class="m4-bdg" data-act="badges">' + icon('medal', 'sm') + '<b>' + nb + '</b>/' + BADGES.length + '</button></div>';
    h1 += '<button class="mn-search" data-act="gsearch">' + icon('find', 'sm') + '<span>' + tr('Her yerde ara: görev, not, harcama…') + '</span></button>';
    let plan = '';
    if (planOn('tasks')) plan += ic('mn-go', 'plan:tasks', 'task', T('tasks'));
    if (planOn('calendar')) plan += ic('mn-go', 'plan:calendar', 'event', T('calendar'));
    if (planOn('routines')) plan += ic('mn-go', 'plan:routines', 'repeat', T('routines'));
    if (planOn('habits')) plan += ic('mn-go', 'plan:habits', 'habit', T('habits'));
    let rec = (st.notes ? ic('mn-go', 'info:notes', 'note', T('notes')) : '') + customMods().map(m => ic('mn-go', (m.home === 'info' ? 'info:' : 'plan:') + 'c:' + m.id, CTYPES[m.type][2], m.name)).join('') + (typeof Mail !== 'undefined' ? ic('mn-go', 'mail', 'mail', T('mail')) : '');
    const mon = ['summary', 'moves', 'pay', 'accounts'].map((k, i) => ic('m4-money', k, ['today', 'lines', 'wallet', 'bank'][i], T(['mSummary', 'mMoves', 'mPay', 'mAccounts'][i]))).join('');
    const games = '<div class="m4-games">' + GAMES.map(g => '<button class="m4-game" data-act="game-open" data-k="' + g[0] + '">' + icon(g[3]) + '<b>' + tr(g[1]) + '</b>' + (GDEF[g[0]] ? gTileInfo(g[0]) : '') + '</button>').join('') + '</div>';
    const tools = TOOLS.map(x => ic('tool-open', x[0], x[3], tr(x[1]).split(' ')[0])).join('');
    const fun = ic('t4-what', '', 'sparkle', tr('Ne yapsam?')) + ic('day-close', '', 'moon', tr('Günü kapat')) + ic('badges', '', 'medal', tr('Rozetler')) + (typeof openWeekly === 'function' ? ic('weekly', '', 'today', tr('Haftalık özet')) : '');
    const app = '<div class="card mn-list">' + [['open-settings', 'settings', 'Ayarlar'], ['undo-open', 'undo', 'Son işlemler'], typeof dnOpen === 'function' ? ['devnotes', 'idea', 'Güncelleme notları'] : null, ['nav-edit', 'menu', 'Alt menüyü düzenle'], ['tour-open', 'today', 'Tanıtım']].filter(Boolean).map(r => '<button class="row mn-row" data-act="' + r[0] + '">' + icon(r[1], 'sm') + '<div class="row-main"><div class="row-title">' + tr(r[2]) + '</div></div>' + icon('right', 'sm') + '</button>').join('') + '</div>' +
      '<button class="link m4-fresh" data-act="fresh-open">' + icon('broom', 'sm') + ' ' + tr('Temiz sayfa') + '</button>';
    return h1 + (plan ? sec('Planla', plan) : '') + (rec ? sec('Kayıtlar', rec) : '') + (typeof moneyOn === 'function' ? sec('Cüzdan', mon) : '') +
      '<div class="m4-sec"><div class="m4-st">' + tr('Oyunlar') + '</div>' + games + '</div>' + sec('Araçlar', tools) + sec('Sürprizler', fun) + '<div class="m4-sec"><div class="m4-st">' + tr('Uygulama') + '</div>' + app + '</div>';
  };
  ACTIONS['m4-money'] = el => { const k = el.dataset.k; navTo('money'); S.moneySub = k; render(); };
})();

/* ===================== tek seferlik geçiş ===================== */
(function () {
  const tick = () => {
    if (!migReady()) return;
    clearInterval(tm); const st = settings(); if (st.v4init) return;
    st.v4init = 1; const n = st.nav; if (!Array.isArray(n) || n.join() === 'today,agenda,money,info') st.nav = ['today', 'agenda', 'money'];
    st.v3seen = 1; save(st, { silent: true }).then(() => render());
    if (!lsGet('pusula.v4tour', '')) setTimeout(() => { if (!$('#sheetRoot').classList.contains('open') && !S.ink && !S.noteEd) openTour4(); }, 800);
  };
  const tm = setInterval(tick, 2500); setTimeout(tick, 1300);
})();
function openTour4() {
  lsSet('pusula.v4tour', '1');
  openSheet('<div class="tour t4"><button class="icon-btn tour-x" data-act="close-sheet" aria-label="Kapat">' + icon('x') + '</button><div class="w3-badge">4.0</div><h2>' + tr('Daha az, daha kolay') + '</h2>' +
    '<div class="t4-pts">' + [['send', 'Tek kutu', 'Alttaki kutuya ne yazarsan yaz: “yarın 10 diş hekimi”, “market 250”, “her ay 5’inde kira 18000”, “not: …”. Ne olduğunu kendisi anlar; yanlışsa üstteki çipten değiştir.'],
      ['today', 'Üç sekme', 'Bugün · Ajanda · Cüzdan. Gerisi Menü’de, yeni hâliyle.'], ['task', 'Bugün tek liste', 'Bugünün her şeyi tek listede. Akşam 7’den sonra “Günü kapat”.'],
      ['sparkle', 'Sürprizler', 'İki yeni oyun (Kelime Avı, Şifre), Rozetler ve “Ne yapsam?”.']].map(x => '<div>' + icon(x[0], 'sm') + '<span><b>' + tr(x[1]) + '</b>' + tr(x[2]) + '</span></div>').join('') + '</div>' +
    '<p class="muted sm">' + tr('Hiçbir veri silinmedi. Eski Bugün kartları ve formların tamamı Ayarlar’dan geri açılabilir.') + '</p><div class="tour-foot"><button class="btn primary" data-act="close-sheet">' + tr('Başlayalım') + '</button></div></div>');
}
ACTIONS['tour-open'] = () => openTour4();

/* ----- EN ----- */
(function () {
  const add = {
    'Görev': 'Task', 'Etkinlik': 'Event', 'Gider': 'Expense', 'Gelir': 'Income', 'Düzenli ödeme': 'Regular payment', 'Planlı ödeme': 'Planned payment', 'Not': 'Note', 'Yaz: yarın 10 diş hekimi · market 250 · not: …': 'Type: tomorrow 10 dentist · groceries 25 · note: …',
    'Ne yapsam?': 'What should I do?', 'Bugün için bir şey yok. Aşağıdaki kutuya yazarak ekleyebilirsin.': 'Nothing for today. Type in the box below to add.', 'Yarın': 'Tomorrow', 'kayıt': 'items', 'Kalan': 'Left', 'Alışkanlık': 'Habit',
    'Günü kapat': 'Close the day', 'Yapılmayanları taşı, günü bir cümleyle yaz': 'Move what’s left, sum up the day', 'Daha fazla seçenek': 'More options', 'tekrar, hatırlatma, not, etiket…': 'repeat, reminders, notes, tags…',
    'Adın': 'Your name', 'Görünüm': 'Appearance', 'Yazı boyutu': 'Text size', 'Bugün ekranı': 'Today screen', 'Tek liste': 'Single list', 'Kartlar': 'Cards', 'Alttaki yazma kutusu': 'Bottom input box', 'Bugün, Ajanda ve Cüzdan’da': 'On Today, Agenda and Wallet', 'Sade formlar': 'Simple forms', 'Ayrıntılar “Daha fazla seçenek”te': 'Details under “More options”',
    'Yedek': 'Backup', 'Uygulama': 'App', 'Tüm ayarlar': 'All settings', 'başlıklar, uyarılar, Gmail, modüller, yedek ayrıntıları…': 'titles, alerts, Gmail, modules, backup details…',
    'görev bitti': 'tasks done', 'alışkanlık': 'habits', 'bugün harcandı': 'spent today', 'Yapılmayanlar': 'Not done', 'Yarına': 'Tomorrow', 'Hepsini yarına taşı': 'Move all to tomorrow', 'Bugünden kalan iş yok.': 'Nothing left over today.', 'Bugün nasıldı?': 'How was today?', 'Bugünü bir cümleyle yaz (isteğe bağlı)': 'Sum up today in a sentence (optional)', 'Son 7 gün': 'Last 7 days', 'Yarına taşındı': 'Moved to tomorrow', 'İyi geceler 🌙 Gün kapandı': 'Good night 🌙 Day closed',
    'Bekleyen görev yok. Keyfine bak!': 'No open tasks. Enjoy!', 'Gecikmiş, bitir de kurtul.': 'It’s overdue — get it off your plate.', 'Önemli diye işaretlemişsin.': 'You marked it important.', 'Bugünlük zaten.': 'It’s due today anyway.', 'Şansına bu çıktı.': 'Luck of the draw.', 'Şunu yap:': 'Do this:', 'Yaptım': 'Done', '25 dk odaklan': 'Focus 25 min', 'Başka öner': 'Suggest another',
    'Rozetler': 'Badges', 'İlk adım': 'First step', 'İlk görevini tamamla': 'Complete your first task', 'On numara': 'Perfect ten', '10 görev tamamla': 'Complete 10 tasks', 'Elli': 'Fifty', '50 görev tamamla': 'Complete 50 tasks', 'Erkenci kuş': 'Early bird', 'Bir görevi saat 9’dan önce bitir': 'Finish a task before 9 am', 'Zincir': 'Chain', 'Bir alışkanlıkta 7 günlük seri': 'A 7-day habit streak', 'Kırılmaz zincir': 'Unbreakable', 'Bir alışkanlıkta 30 günlük seri': 'A 30-day habit streak',
    'Temiz masa': 'Clean desk', 'Gecikmiş görev bırakma (en az 5 görev bitmişken)': 'No overdue tasks (with 5+ done)', 'Kumbara': 'Piggy bank', 'Harcamasız bir gün geçir': 'Have a no-spend day', 'Artıda kapat': 'In the green', 'Bir ayı geliri giderden fazla kapat': 'End a month with income above spending', 'Gece bekçisi': 'Night watch', 'Günü 3 kez kapat': 'Close the day 3 times', 'Oyuncu': 'Gamer', '5 farklı oyun oyna': 'Play 5 different games', 'Rekortmen': 'Record breaker', 'Bir oyunda kendi rekorunu kır': 'Beat your own record', 'Defterci': 'Note taker', '10 not yaz': 'Write 10 notes', 'Planlı': 'Planner', 'Önümüzdeki 7 güne 5 şey planla': 'Plan 5 things for the next 7 days',
    'Kelime Avı': 'Word Hunt', 'Harf ızgarasında süre bitmeden kelime topla': 'Collect words from the letter grid before time runs out', 'Şifre': 'Code', 'Gizli renk dizisini ipuçlarıyla çöz': 'Crack the hidden color code with clues', '5×5 harf · 3 dakika': '5×5 letters · 3 minutes', '4×4 harf · 2 dakika': '4×4 letters · 2 minutes', '4×4 harf · 90 saniye · en az 4 harfli': '4×4 letters · 90 seconds · 4+ letters',
    '4 renk yeri · 6 renk · tekrar yok · 10 hak': '4 slots · 6 colors · no repeats · 10 tries', '4 yer · 6 renk · renk tekrar edebilir · 10 hak': '4 slots · 6 colors · repeats allowed · 10 tries', '5 yer · 7 renk · 10 hak': '5 slots · 7 colors · 10 tries', '5 yer · 8 renk · 8 hak': '5 slots · 8 colors · 8 tries',
    'Harfler karıştırılıyor…': 'Shuffling letters…', 'Sözlük yüklenemedi; internete bağlanıp tekrar dene.': 'Couldn’t load the dictionary; connect and try again.', 'puan': 'pts', 'Yeni oyun': 'New game', 'Bitir': 'Finish', 'Harfleri sürükle ya da sırayla dokun': 'Drag across letters or tap them in order', 'Gönder': 'Submit', 'Bulamadıkların': 'Words you missed', 'zaten var': 'already found', 'sözlükte yok': 'not in dictionary', 'kelime': 'words', 'Oyun bitsin mi? Puanın kaydedilir.': 'End the game? Your score is saved.',
    'deneme': 'tries', 'Pes et': 'Give up', 'Dene': 'Try', 'Şifre yukarıda. Bir dahakine!': 'The code is above. Next time!', '● dolu: renk de yeri de doğru · ○ boş: renk var ama yeri yanlış': '● filled: right color, right place · ○ hollow: right color, wrong place', 'Pes edip şifreyi görmek istiyor musun? Kayıp sayılır.': 'Give up and reveal the code? Counts as a loss.',
    'Drive ile eşit': 'Synced with Drive', 'Eşitleme bekliyor': 'Sync pending', 'Veriler bu cihazda': 'Data on this device', 'Planla': 'Plan', 'Kayıtlar': 'Records', 'Cüzdan': 'Wallet', 'Araçlar': 'Tools', 'Sürprizler': 'Extras', 'Haftalık özet': 'Weekly summary', 'Alt menüyü düzenle': 'Edit bottom bar', 'Tanıtım': 'Tour',
    'Daha az, daha kolay': 'Less, but easier', 'Tek kutu': 'One box', 'Alttaki kutuya ne yazarsan yaz: “yarın 10 diş hekimi”, “market 250”, “her ay 5’inde kira 18000”, “not: …”. Ne olduğunu kendisi anlar; yanlışsa üstteki çipten değiştir.': 'Type anything in the box at the bottom: “tomorrow 10 dentist”, “groceries 25”, “every month on the 5th rent 900”, “note: …”. It figures out what it is; if it’s wrong, tap a chip above to change it.',
    'Üç sekme': 'Three tabs', 'Bugün · Ajanda · Cüzdan. Gerisi Menü’de, yeni hâliyle.': 'Today · Agenda · Wallet. Everything else lives in the new Menu.', 'Bugün tek liste': 'Today is one list', 'Bugünün her şeyi tek listede. Akşam 7’den sonra “Günü kapat”.': 'Everything for today in one list. After 7 pm, “Close the day”.',
    'İki yeni oyun (Kelime Avı, Şifre), Rozetler ve “Ne yapsam?”.': 'Two new games (Word Hunt, Code), Badges and “What should I do?”.', 'Hiçbir veri silinmedi. Eski Bugün kartları ve formların tamamı Ayarlar’dan geri açılabilir.': 'No data was removed. The old Today cards and full forms can be turned back on in Settings.', 'Başlayalım': 'Let’s go'
  };
  for (const k in add) if (!(k in EN)) EN[k] = add[k];
})();

/* ===================== 4.1: sade Menü (8 Aralık 22:13: "kompakt, sade bir menü; sayfaya girince alt başlıklar gelsin, onlar da sade") ===================== */
window.viewMenu = function () {
  const t0 = today(), got = badgesGot();
  const row = (act, k, ic, title, meta) => '<button class="m5-row" data-act="' + act + '" data-k="' + k + '">' + icon(ic, 'sm') + '<span class="m5-t u">' + esc(title) + '</span>' + (meta ? '<span class="m5-m">' + meta + '</span>' : '') + icon('right', 'sm') + '</button>';
  const grp = rows => '<div class="m5-g">' + rows.filter(Boolean).join('') + '</div>';
  const open = list('task').filter(t => !t.done).length;
  const g1 = [
    planSubs().length ? row('mn-go', 'plan', 'goal', TL('plan'), open ? open + ' ' + tr('bekleyen') : '') : '',
    infoSubs().length ? row('mn-go', 'info', 'note', TL('info'), list('note').length ? list('note').length + ' ' + tr('not') : '') : '',
    typeof Mail !== 'undefined' ? row('mn-go', 'mail', 'mail', TL('mail'), Mail.on() && Mail.important ? Mail.important + ' ' + tr('yeni') : '') : '',
    row('mn-go', 'tools:tools', 'tools', tr('Araçlar'), ''),
    row('mn-go', 'tools:games', 'dice', tr('Oyunlar'), GAMES.length + '')
  ];
  const g2 = [
    row('badges', '', 'medal', tr('Rozetler'), BADGES.filter(b => got[b[0]]).length + '/' + BADGES.length),
    typeof openWeekly === 'function' ? row('weekly', '', 'today', tr('Haftalık özet'), '') : '',
    row('undo-open', '', 'undo', tr('Son işlemler'), ''),
    typeof dnOpen === 'function' ? row('devnotes', '', 'idea', tr('Güncelleme notları'), dnOpen().length ? String(dnOpen().length) : '') : ''
  ];
  return grp(g1) + grp(g2) + grp([row('open-settings', '', 'settings', tr('Ayarlar'), '')]);
};
(function () { const add = { 'Diğer': 'Other', 'yeni': 'new', 'Google bağlantıları dışında her şeyi sıfırla': 'Reset everything except Google connections', 'Temiz sayfa': 'Clean slate' }; for (const k in add) if (!(k in EN)) EN[k] = add[k]; })();
