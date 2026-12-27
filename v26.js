/* PUSULA 7.2 — beş ayrı sayfa yapısı, her sayfada ikonlu kısayollar ve sıralı hızlı alan (işler + sayfanın alanları), takvimde aralık doldurma, saatli hafta, bir kez sıfırlama */

Object.assign(ICONS, {
  fill26: '<rect x="4" y="5" width="16" height="15" rx="2.5"/><path d="M4 9.5h16M8.5 3v4M15.5 3v4"/><path d="M8 13h8v3.6H8z" fill="currentColor"/>',
  timer26: '<circle cx="12" cy="13.5" r="7"/><path d="M12 13.5V10M9.5 3.5h5M12 3.5v3"/>',
  sound26: '<path d="M5 10v4h3.5l4.5 4V6L8.5 10zM16 9.5a4 4 0 0 1 0 5M18.5 7.5a7.5 7.5 0 0 1 0 9"/>',
  print26: '<path d="M7 9V4h10v5M7 17H5a1.5 1.5 0 0 1-1.5-1.5v-5A1.5 1.5 0 0 1 5 9h14a1.5 1.5 0 0 1 1.5 1.5v5A1.5 1.5 0 0 1 19 17h-2M7 14h10v6H7z"/>',
  heart26: '<path d="M12 20s-7.5-4.6-7.5-10A4.3 4.3 0 0 1 12 7.3 4.3 4.3 0 0 1 19.5 10c0 5.4-7.5 10-7.5 10z"/>',
  face26: '<circle cx="12" cy="12" r="8.5"/><path d="M8.8 14.2a4 4 0 0 0 6.4 0M9.3 9.8h.01M14.7 9.8h.01"/>',
  box26: '<path d="M4 8l8-4 8 4v8l-8 4-8-4zM4 8l8 4 8-4M12 12v8"/>',
  warn26: '<path d="M12 4.5l8.5 15h-17zM12 10v4.5M12 17h.01"/>',
  eye26: '<path d="M2.5 12S6 5.8 12 5.8 21.5 12 21.5 12 18 18.2 12 18.2 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="2.6"/>',
  cup26: '<path d="M5 9h11v6a4 4 0 0 1-4 4H9a4 4 0 0 1-4-4zM16 10.5h1.5a2.5 2.5 0 0 1 0 5H16M8 3.5v2.5M12 3.5v2.5"/>',
  globe26: '<circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.5c5 5 5 12 0 17M12 3.5c-5 5-5 12 0 17"/>',
  user26: '<circle cx="12" cy="8" r="3.8"/><path d="M4.5 20a7.5 7.5 0 0 1 15 0"/>',
  bolt26: '<path d="M13 3L5 13.5h6L10 21l8-10.5h-6z"/>'
});

/* ===================== 1) Eski sürümlerde ölü kalan kısayollar ===================== */
const add26 = () => { if (!['today', 'agenda'].includes(S.tab)) navTo('today'); setTimeout(() => { cmd24(true); const i = $('#cmdIn'); if (i) i.focus(); }, 30); };
const q26Set = (p, id, fn) => { const x = (QA16[p] || []).find(y => y[0] === id); if (x) x[3] = fn; };
q26Set('today', 'write', add26); q26Set('agenda', 'write', add26);
const flow26 = v => { S.agSub = 'flow'; lsSet('pusula.agSub', 'flow'); S.agView = v; };
q26Set('agenda', 'search', () => { flow26('list'); S.agS26 = 1; open26('list'); render(); setTimeout(() => { const i = $('#g15AgQ'); if (i) i.focus(); }, 60); });
q26Set('agenda', 'today', () => { flow26('list'); open26('list'); ACTIONS['ag-today'](); toast(Lx('Bugündesin', 'Today')); });
[['list', 'Liste'], ['week', 'Hafta'], ['month', 'Ay']].forEach(v => q26Set('agenda', v[0], () => { flow26(v[0]); open26(v[0]); render(); }));
QA16.agenda.unshift(['fill', '▦', 'Aralık doldur', () => fill26Open()]);
(function () { const a = ACTIONS['ag-add']; ACTIONS['ag-add'] = function (el) { cmd24(true); return a.apply(this, arguments); }; })(); // yazma kutusu gizliyken odak alamıyordu
QA16.info.forEach(q => { if (q[0] === 'arch') q[3] = () => { S.noteArch = !S.noteArch; open26(S.noteArch ? 'arch' : 'all'); render(); }; });

(function () { // sessiz kalan iki kısayol artık ne olduğunu söylüyor
  const ov = ACTIONS['ov-all-today']; ACTIONS['ov-all-today'] = function () { return list('task').some(t => !t.done && t.due && t.due < today()) ? ov.apply(this, arguments) : toast(Lx('Gecikmiş iş yok', 'Nothing overdue')); };
  const sy = ACTIONS['sync-now']; ACTIONS['sync-now'] = function () { if (navigator.onLine && !Drive.on() && !Cal.on()) return toast(Lx('Google bağlı değil. Ayarlar, Google ve yedek altından bağla.', 'Google isn’t connected yet.'), { label: Lx('Aç', 'Open'), fn: () => { lsSet('pusula.setSub', 'data'); S.tab = 'settings'; open26('data'); render(); } }, 6000); if (navigator.onLine) toast(Lx('Eşitleniyor', 'Syncing')); return sy.apply(this, arguments); };
})();

QA16.info.forEach(q => { if (q[0] === 'view') { const f = q[3]; q[3] = () => { f(); toast(!list('note').length ? Lx('Görünüm değişti, ilk notunla göreceksin', 'View changed') : lsGet('pusula.nv23', '') === 'l' ? Lx('Satır satır görünüm', 'Row view') : Lx('Kart görünümü', 'Card view')); }; } });

/* ===================== 2) Kısayollar: simge + ad, sırası senin ===================== */
const KS26 = {
  today: [['write', 'plus', 'Ekle', 'Add'], ['fit', 'fit25', 'Yerleştir', 'Fit in'], ['focus', 'timer26', 'Odaklan', 'Focus'], ['goals', 'goal', 'Hedefler', 'Goals'], ['plan', 'agenda', 'Yarın', 'Tomorrow'], ['what', 'sparkle', 'Ne yapsam', 'Pick one'], ['weekly', 'chart25', 'Özet', 'Summary'], ['close', 'moon', 'Günü kapat', 'Close day'], ['one', 'check', 'Tek iş', 'One task'], ['time', 'clock', 'Vaktim var', 'Free time'], ['brk', 'cup26', 'Mola', 'Break'], ['top3', 'flag', 'Sadece 3', 'Just 3'], ['tmr', 'mail', 'Yarına not', 'Note'], ['share', 'share', 'Paylaş', 'Share'], ['speak', 'sound26', 'Dinle', 'Listen'], ['overdue', 'skip', 'Gecikenler', 'Overdue'], ['bed', 'moon', 'Yatma saati', 'Bedtime'], ['pack', 'box26', 'Paketler', 'Packs']],
  agenda: [['fill', 'fill26', 'Doldur', 'Fill'], ['write', 'plus', 'Ekle', 'Add'], ['free', 'gap25', 'Boş saat', 'Free time'], ['today', 'today', 'Bugün', 'Today'], ['cd', 'flag', 'Geri sayım', 'Countdown'], ['plan', 'tag', 'Tarih ver', 'Schedule'], ['search', 'search', 'Ara', 'Search'], ['map', 'grid', 'Yoğunluk', 'Load'], ['dnote', 'pin', 'Gün notu', 'Day note'], ['move', 'right', 'Günü taşı', 'Move day'], ['copy', 'copy', 'Kopyala', 'Copy'], ['clash', 'warn26', 'Çakışma', 'Clashes'], ['nfree', 'sparkle', 'Boş gün', 'Free day'], ['lastw', 'back', 'Geçen hafta', 'Last week'], ['print', 'print26', 'Yazdır', 'Print'], ['ics', 'upload', 'Aktar', 'Export'], ['clean', 'broom', 'Temizle', 'Clean'], ['cfg', 'settings', 'Ayar', 'Settings'], ['wcopy', 'copy', 'Haftayı al', 'Copy week'], ['dice', 'dice', 'Rastgele', 'Random']],
  pencere: [['line', 'line25', 'Satır yaz', 'Write'], ['flow', 'p_play', 'Sırayla gez', 'Browse'], ['wiki', 'idea', 'Merak', 'Curious'], ['later', 'p_mark', 'Okuma', 'Reading'], ['clock', 'globe26', 'Şehirler', 'Cities'], ['quote', 'share', 'Söz', 'Quote'], ['ypx', 'tk20', 'Yılım', 'My year'], ['edit', 'settings', 'Düzenle', 'Edit'], ['mine', 'undo', 'Geçmişim', 'My past'], ['words', 'text', 'Kelimeler', 'Words'], ['month', 'note', 'Ayı dök', 'Month'], ['ago', 'clock', 'Geriye bak', 'Look back']],
  info: [['note', 'note', 'Yazı', 'Text'], ['list', 'list', 'Liste', 'List'], ['ink', 'pen', 'Kalem', 'Pen'], ['voice', 'mic', 'Sesli', 'Voice'], ['tpl', 'template', 'Şablon', 'Template'], ['dnote', 'today', 'Günlük', 'Daily'], ['search', 'search', 'Ara', 'Search'], ['sort', 'sort', 'Sırala', 'Sort'], ['view', 'grid', 'Görünüm', 'View'], ['bulk', 'check', 'Toplu', 'Bulk'], ['rnote', 'dice', 'Rastgele', 'Random'], ['tags', 'tag', 'Etiket', 'Tags'], ['arch', 'archive', 'Arşiv', 'Archive'], ['trash', 'trash', 'Silinen', 'Deleted'], ['md', 'download', 'İndir', 'Export']],
  mail: [['refresh', 'fresh25', 'Yenile', 'Refresh'], ['unread', 'unread', 'Okunmamış', 'Unread'], ['search', 'search', 'Ara', 'Search'], ['allread', 'check', 'Hepsi okundu', 'All read'], ['codes', 'lock', 'Kodlar', 'Codes'], ['subs', 'bell', 'Abonelik', 'Subs'], ['clean', 'broom', 'Temizlik', 'Clean'], ['snz', 'later', 'Ertelenen', 'Snoozed'], ['vip', 'star', 'Önemliler', 'VIP'], ['top', 'chart25', 'Yazanlar', 'Senders'], ['print', 'print26', 'Yazdır', 'Print']],
  tools: [['t5', 'clock', '5 dk', '5 min'], ['t25', 'timer26', '25 dk', '25 min'], ['quick', 'bolt26', 'Hızlı hesap', 'Quick calc'], ['units', 'swap', 'Çevir', 'Convert'], ['age', 'today', 'Yaş', 'Age'], ['wake', 'idea', 'Ekran açık', 'Stay on'], ['usage', 'chart25', 'Kullanım', 'Usage'], ['ted', 'settings', 'Düzenle', 'Edit'], ['last', 'back', 'Son araç', 'Last'], ['calc', 'calc', 'Hesap', 'Calc'], ['timer', 'clock', 'Sayaç', 'Timer'], ['pomo', 'goal', 'Odak', 'Focus'], ['dates', 'agenda', 'Tarih', 'Dates'], ['loan', 'percent', 'Kredi', 'Loan'], ['decide', 'dice', 'Karar', 'Decide']],
  games: [['last', 'p_play', 'Son oyun', 'Last game'], ['rand', 'dice', 'Rastgele', 'Random'], ['word', 'text', 'Kelime', 'Word'], ['stats', 'chart25', 'İstatistik', 'Stats'], ['pts', 'star', 'Puanlar', 'Points'], ['chal', 'medal', 'Görev', 'Challenge'], ['ged', 'settings', 'Düzenle', 'Edit'], ['share', 'share', 'Paylaş', 'Share'], ['harf', 'text', 'Harfler', 'Letters'], ['lvup', 'up', 'Seviye', 'Level'], ['rec', 'medal', 'Rekor', 'Records'], ['mines', 'flag', 'Mayın', 'Mines'], ['sudoku', 'grid', 'Sudoku', 'Sudoku'], ['bkbi', 'calc', 'BKBİ', 'BKBİ']],
  menu: [['find', 'search', 'Ara', 'Find'], ['weekly', 'chart25', 'Özet', 'Summary'], ['badges', 'medal', 'Rozet', 'Badges'], ['undo', 'undo', 'Geri al', 'Undo'], ['year', 'agenda', 'Yıl', 'Year'], ['past', 'clock', 'Geçmiş', 'Past'], ['nav', 'menu', 'Alt menü', 'Bar'], ['settings', 'settings', 'Ayarlar', 'Settings'], ['names', 'tag', 'Adlar', 'Names'], ['blur', 'eye26', 'Gizle', 'Blur'], ['look', 'pal21', 'Arayüz', 'Look']],
  settings: [['look', 'pal21', 'Arayüz', 'Look'], ['sync', 'sync', 'Eşitle', 'Sync'], ['backup', 'download', 'Yedekle', 'Back up'], ['snaps', 'archive', 'Yedekler', 'Backups'], ['health', 'heart26', 'Sağlık', 'Health'], ['ntest', 'bell', 'Bildirim', 'Notify'], ['update', 'up', 'Güncelle', 'Update'], ['names', 'tag', 'Adlar', 'Names'], ['hist', 'paper', 'Sürümler', 'History']]
};
const ks26On = k => { const c = (settings().qs26 || {})[k], all = KS26[k] || []; return (Array.isArray(c) ? c.map(i => all.find(x => x[0] === i)).filter(Boolean) : all.slice(0, 11)).filter(x => q16All(k).some(q => q[0] === x[0])); };
const ks26Btns = k => (k === 'mail' && !Mail.on() ? [] : ks26On(k)).map(x => '<button class="ks-b" data-act="q16-run" data-k="' + k + '" data-id="' + x[0] + '"><i>' + icon(x[1]) + '</i><span>' + Lx(x[2], x[3]) + '</span></button>');
const ks26Edit = k => '<button class="ks-b ks-e" data-act="ks26-ed" data-k="' + k + '"><i>' + icon('settings') + '</i><span>' + Lx('Sırala', 'Arrange') + '</span></button>';
const ks26Html = k => { const b = ks26Btns(k); return b.length ? '<div class="ks26">' + b.join('') + ks26Edit(k) + '</div>' : ''; };
function ks26Sheet(k) {
  const on = ks26On(k), rest = KS26[k].filter(x => !on.includes(x) && q16All(k).some(q => q[0] === x[0])), row = (x, i, o) => '<div class="ks-r"><i>' + icon(x[1]) + '</i><b>' + Lx(x[2], x[3]) + '</b>' + (o ? '<button class="icon-btn" data-act="ks26-mv" data-k="' + k + '" data-id="' + x[0] + '" data-n="-1"' + (i ? '' : ' disabled') + ' aria-label="' + Lx('Yukarı', 'Up') + '">' + icon('up', 'sm') + '</button><button class="icon-btn" data-act="ks26-mv" data-k="' + k + '" data-id="' + x[0] + '" data-n="1"' + (i < on.length - 1 ? '' : ' disabled') + ' aria-label="' + Lx('Aşağı', 'Down') + '">' + icon('down', 'sm') + '</button>' : '') + '<button class="switch ' + (o ? 'on' : '') + '" data-act="ks26-tg" data-k="' + k + '" data-id="' + x[0] + '" aria-label="' + Lx('Göster', 'Show') + '"></button></div>';
  openSheet(sheetHead(Lx('Kısayolların sırası', 'Shortcut order')) + '<div class="sheet-body ks-s">' + on.map((x, i) => row(x, i, true)).join('') + (rest.length ? '<div class="set-sub">' + Lx('Eklenebilecekler', 'You can add') + '</div>' + rest.map(x => row(x, 0, false)).join('') : '') + '<button class="btn block" data-act="ks26-df" data-k="' + k + '">' + Lx('Baştaki sıraya dön', 'Reset order') + '</button></div>');
}
const ks26Put = async (k, ids) => { const st = settings(), q = Object.assign({}, st.qs26 || {}); if (ids) q[k] = ids; else delete q[k]; st.qs26 = q; await save(st, { silent: true }); render(); ks26Sheet(k); };
Object.assign(ACTIONS, {
  'ks26-ed': el => ks26Sheet(el.dataset.k), 'ks26-df': el => ks26Put(el.dataset.k, null),
  'ks26-mv': el => { const k = el.dataset.k, L = ks26On(k).map(x => x[0]), i = L.indexOf(el.dataset.id), j = i + +el.dataset.n; if (i < 0 || j < 0 || j >= L.length) return; [L[i], L[j]] = [L[j], L[i]]; return ks26Put(k, L); },
  'ks26-tg': el => { const k = el.dataset.k, L = ks26On(k).map(x => x[0]), i = L.indexOf(el.dataset.id); if (i >= 0) L.splice(i, 1); else L.push(el.dataset.id); return ks26Put(k, L); }
});

/* ===================== 3) Sıralı hızlı alan: İşler ve Alanlar ===================== */
const Z26 = { m: {}, i: {} };
const sc26 = () => { const x = tdGet('scratch', null); return x && x.d === today() ? x.t || '' : ''; };
const newTask26 = async (title, due) => { const t = { id: uid(), type: 'task', title, notes: '', due: due || null, time: null, priority: 0, repeat: 'none', rec: null, tags: [], remind: [], done: false }; await save(t, { silent: true }); Cal.upsertTask(t); return t; };
const newNote26 = async (o) => { const n = Object.assign({ id: uid(), type: 'note', kind: 'text', title: '', body: '', tags: [], pinned: false }, o); await save(n, { silent: true }); return n; };
const say26 = (m, undo) => toast(m, undo ? { label: tr('Geri al'), fn: async () => { await undo(); render(); } } : null);
const gone26 = it => async () => { it.deleted = true; await save(it, { silent: true }); if (it.type === 'task') Cal.upsertTask(it); };
async function cmd26(v) { const r = cmdParse(v); if (!r) return; const ev = !!r.time || r.kind === 'event'; if (!ev) { const t = await newTask26(r.title || r.raw, r.due || today()); if (r.rec) { t.rec = r.rec; await save(t, { silent: true }); } return say26(Lx('Görev eklendi: ', 'Task added: ') + relDay(t.due), gone26(t)); }
  const h = r.time ? +r.time.slice(0, 2) : 0, e = { id: uid(), type: 'event', title: r.title || r.raw, date: r.due || today(), allDay: !r.time, start: r.time || '', end: r.time ? pad(Math.min(23, h + 1)) + ':' + (h === 23 ? '59' : r.time.slice(3)) : '', notes: '', color: '', rec: r.rec || null, remind: [] }; await save(e, { silent: true }); say26(Lx('Takvime eklendi: ', 'Added: ') + relDay(e.date) + (e.start ? ' ' + e.start : ''), gone26(e)); }
// alan: [kimlik, simge, ad, tür, ayrıntı]; tür txt (yaz, kaydet) · pick (seç) · go (aç)
const go26 = (p, id) => () => { const x = (QA16[p] || []).find(y => y[0] === id); if (x) x[3](); };
const AL26 = {
  today: () => { const t0 = today(), dy = dayGet(t0) || {}, g = wgGet(), tn = tnGet(), hr = new Date().getHours(); return [
    { id: 'add', ic: 'plus', k: Lx('Yeni iş', 'New task'), ph: Lx('Ne yapacaksın? Ör. yarın 10 diş', 'e.g. tomorrow 10 dentist'), txt: cmd26, keep: 1 },
    { id: 'mood', ic: 'face26', k: Lx('Bugün nasılsın?', 'How are you?'), done: dy.mood != null, pick: MOODS.map((m, i) => [i, m]), set: v => { const x = Object.assign({}, dayGet(t0) || {}), o = x.mood; x.mood = +v; tdSet('day.' + t0, x); say26(Lx('Ruh hâlin işaretlendi', 'Mood saved'), async () => { tdSet('day.' + t0, Object.assign({}, x, { mood: o == null ? null : o })); }); } },
    { id: 'goal', ic: 'goal', k: Lx('Haftanın hedefi ' + (g.items.length + 1) + '/3', 'Weekly goal ' + (g.items.length + 1) + '/3'), done: g.items.length >= 3, ph: Lx('Bu hafta bitince iyi hissedeceğin şey', 'What would make this week good?'), txt: v => { const x = wgGet(); x.items = x.items.concat({ id: uid(), t: v.slice(0, 80), done: false }).slice(0, 3); wgPut(x); say26(Lx('Hedef eklendi', 'Goal added')); } },
    { id: 'scr', ic: 'pen', k: Lx('Karalama', 'Scratchpad'), ph: Lx('Aklındakini bırak', 'Jot it down'), txt: v => { const o = sc26(); tdSet('scratch', { d: t0, t: (o ? o + '\n' : '') + v }); say26(Lx('Karalamaya eklendi', 'Added'), async () => tdSet('scratch', { d: t0, t: o })); }, keep: 1 },
    { id: 'tmr', ic: 'mail', k: Lx('Yarınki kendine not', 'Note to tomorrow'), done: !!(tn && tn.d === addDays(t0, 1)), ph: Lx('Yarın sabah karşına çıkar', 'Shows up tomorrow'), txt: v => { tdSet('tmrNote', { d: addDays(t0, 1), t: v, from: t0 }); say26(Lx('Yarın sabah görürsün', 'You’ll see it tomorrow')); } },
    hr >= 17 ? { id: 'plan', ic: 'agenda', k: Lx('Yarını planla', 'Plan tomorrow'), go: go26('today', 'plan'), b: Lx('Planla', 'Plan') } : null,
    { id: 'close', ic: 'moon', k: Lx('Günü kapat', 'Close the day'), done: !!dy.closed || hr < 17, go: go26('today', 'close'), b: Lx('Kapat', 'Close') }]; },
  agenda: () => { const d = S.calSel || today(); return [
    { id: 'ev', ic: 'agenda', k: Lx('Takvime ekle', 'Add to calendar'), ph: Lx('Ör. cuma 15:00 toplantı', 'e.g. friday 15:00 meeting'), txt: cmd26, keep: 1 },
    { id: 'fill', ic: 'fill26', k: Lx('Takvimi aralıkla doldur', 'Fill a time range'), go: () => fill26Open(), b: Lx('Doldur', 'Fill') },
    { id: 'dn', ic: 'pin', k: Lx('Gün notu, ', 'Day note, ') + relDay(d).toLocaleLowerCase(TR), done: !!dn20(d), ph: Lx('Bu günün başına yazılır', 'Shown above the day'), txt: v => { tdSet('dn20.' + d, v); say26(Lx('Gün notu kaydedildi', 'Saved'), async () => tdDelPrefix('dn20.' + d)); } },
    { id: 'un', ic: 'tag', k: Lx('Tarihsiz işlere gün ver', 'Schedule undated tasks'), done: !list('task').some(t => !t.done && !t.due), go: go26('agenda', 'plan'), b: Lx('Ver', 'Go') },
    { id: 'free', ic: 'gap25', k: Lx('Boş saat bul', 'Find free time'), go: go26('agenda', 'free'), b: Lx('Bul', 'Find') }]; },
  info: () => [
    { id: 'n', ic: 'note', k: Lx('Hızlı not', 'Quick note'), ph: Lx('Yaz, kaydet', 'Type and save'), txt: async v => { const n = await newNote26({ body: v }); say26(Lx('Not kaydedildi', 'Note saved'), gone26(n)); }, keep: 1 },
    { id: 'l', ic: 'list', k: Lx('Hızlı liste', 'Quick list'), ph: Lx('Süt, ekmek, yumurta', 'Milk, bread, eggs'), txt: async v => { const n = await newNote26({ kind: 'list', title: Lx('Liste, ', 'List, ') + fmtShort(today()), items: v.split(/[,;\n]+/).map(x => x.trim()).filter(Boolean).map(t => ({ id: uid(), t, done: false })) }); say26(Lx(n.items.length + ' maddelik liste oldu', n.items.length + ' items'), gone26(n)); }, keep: 1 },
    { id: 'd', ic: 'today', k: Lx('Bugünün notu', 'Daily note'), go: go26('info', 'dnote'), b: Lx('Aç', 'Open') }],
  pencere: () => { const t0 = today(), aks = (() => { try { return aksiyon(); } catch (e) { return null; } })(), yg = yg18(); return [
    { id: 'ln', ic: 'line25', k: Lx('Bugünden bir satır', 'One line about today'), done: !!String(tdGet(lineKey(t0), '') || '').trim(), ph: Lx('Aklında kalan tek cümle', 'One sentence'), txt: v => { tdSet(lineKey(t0), v.slice(0, 280)); say26(Lx('Günlüğe yazıldı', 'Saved'), async () => tdDelPrefix(lineKey(t0))); } },
    { id: 'q', ic: 'idea', k: soruToday(), done: !!String(tdGet('pen.q.' + t0, '') || '').trim(), ph: Lx('Cevabın', 'Your answer'), txt: v => { tdSet('pen.q.' + t0, v.slice(0, 400)); say26(Lx('Cevabın kaydedildi', 'Saved'), async () => tdDelPrefix('pen.q.' + t0)); } },
    aks ? { id: 'act', ic: 'goal', k: Lx(aks[0], aks[1]), done: !!(aksLog().d || {})[t0], go: () => { ACTIONS['act-done'](); }, b: Lx('Yaptım', 'Done') } : null,
    { id: 'yg', ic: 'flag', k: Lx('Yılın hedefi ' + (yg.items.length + 1) + '/3', 'Goal of the year'), done: yg.items.length >= 3, ph: Lx(yg.y + ' bitmeden ne olsun?', 'Before ' + yg.y + ' ends'), txt: v => { const x = yg18(); x.items = x.items.concat({ t: v.slice(0, 80), p: 0, done: false }).slice(0, 3); tdSet('yearGoals', x); say26(Lx('Hedef eklendi', 'Goal added')); } },
    { id: 'wk', ic: 'sparkle', k: Lx('Bilmediğin bir şey öğren', 'Learn something new'), go: go26('pencere', 'wiki'), b: Lx('Aç', 'Open') }]; },
  mail: () => !Mail.on() ? [] : [
    { id: 'rf', ic: 'fresh25', k: Lx('Postayı yenile', 'Refresh mail'), go: go26('mail', 'refresh'), b: Lx('Yenile', 'Refresh') },
    { id: 'cd', ic: 'lock', k: Lx('Doğrulama kodları', 'Verification codes'), go: go26('mail', 'codes'), b: Lx('Göster', 'Show') },
    { id: 'sb', ic: 'bell', k: Lx('Abonelikleri temizle', 'Clean subscriptions'), go: go26('mail', 'subs'), b: Lx('Aç', 'Open') }],
  tools: () => [
    { id: 'qc', ic: 'bolt26', k: Lx('Hızlı hesap', 'Quick calc'), ph: Lx('100 usd, 12*8, 45 gün sonra', '100 usd, 12*8'), live: v => { try { const r = qc16Calc(v); return r ? (Array.isArray(r) ? r[0] : String(r)) : ''; } catch (e) { return ''; } }, txt: v => { const i = $('#qc16In'); if (i) { i.value = v; i.dispatchEvent(new Event('input', { bubbles: true })); } let r = null; try { r = qc16Calc(v); } catch (e) { /* */ } toast(r ? (Array.isArray(r) ? r.filter(x => typeof x === 'string').slice(0, 2).join(', ') : String(r)) : Lx('Bunu hesaplayamadım', 'Can’t compute that'), null, 6000); }, keep: 1 },
    { id: 'tm', ic: 'timer26', k: Lx('Kaç dakika sayayım?', 'Start a timer'), pick: [5, 10, 25, 45].map(m => [m, String(m)]), set: v => { ACTIONS['qt23']({ dataset: { m: v } }); }, keep: 1 },
    { id: 'dc', ic: 'dice', k: Lx('Karar ver', 'Decide'), pick: [['yt', Lx('Yazı tura', 'Coin')], ['z', Lx('Zar', 'Dice')], ['eh', Lx('Evet, hayır', 'Yes, no')]], set: v => { const n = m => Math.floor(Math.random() * m); toast(v === 'yt' ? (n(2) ? Lx('Yazı', 'Tails') : Lx('Tura', 'Heads')) : v === 'z' ? '🎲 ' + (n(6) + 1) : (n(2) ? Lx('Evet', 'Yes') : Lx('Hayır', 'No')), null, 4000); }, keep: 1 },
    { id: 'un', ic: 'swap', k: Lx('Birim ya da döviz çevir', 'Convert units'), go: () => ACTIONS['tool-open']({ dataset: { k: 'units' } }), b: Lx('Çevir', 'Convert') }],
  games: () => [
    { id: 'lv', ic: 'chart25', k: Lx('İstatistiklerine bak', 'See your stats'), go: () => openGStats(), b: Lx('Aç', 'Open') },
    { id: 'ch', ic: 'medal', k: (c => Lx(c[1], c[2]))(chalToday()), go: () => ACTIONS['game-open']({ dataset: { k: chalToday()[0] } }), b: Lx('Oyna', 'Play') },
    { id: 'rd', ic: 'dice', k: Lx('Rastgele bir oyun', 'Random game'), go: () => ACTIONS['g14-rand'](), b: Lx('Seç', 'Pick') }],
  menu: () => [
    { id: 'n', ic: 'note', k: Lx('Hızlı not', 'Quick note'), ph: Lx('Yaz, Notlar’a gitsin', 'Goes to Notes'), txt: async v => { const n = await newNote26({ body: v }); say26(Lx('Not kaydedildi', 'Note saved'), gone26(n)); }, keep: 1 },
    { id: 't', ic: 'task', k: Lx('Hızlı görev', 'Quick task'), ph: Lx('Bugüne eklenir', 'Added to today'), txt: cmd26, keep: 1 },
    { id: 'w', ic: 'chart25', k: Lx('Haftan nasıl geçti?', 'How was your week?'), go: () => ACTIONS['weekly'](), b: Lx('Bak', 'See') }],
  settings: () => { const st = settings(); return [
    { id: 'th', ic: 'moon', k: Lx('Açık mı, koyu mu?', 'Light or dark?'), pick: [['light', Lx('Açık', 'Light')], ['dark', Lx('Koyu', 'Dark')], ['auto', Lx('Telefon', 'Auto')]], cur: st.theme, set: v => ACTIONS['look']({ dataset: { k: 'theme', v } }), keep: 1 },
    { id: 'fs', ic: 'text', k: Lx('Yazı boyu', 'Text size'), pick: [['0.8', '%80'], ['0.9', '%90'], ['1.0', '%100']], cur: (Number(st.fs) || 1).toFixed(1), set: v => ACTIONS['look']({ dataset: { k: 'fs', v } }), keep: 1 },
    { id: 'nm', ic: 'user26', k: Lx('Sana ne diyeyim?', 'Your name'), done: !!st.name, ph: Lx('Adın', 'Name'), txt: async v => { const s = settings(); s.name = v.slice(0, 30); await save(s, { silent: true }); toast(Lx('Merhaba ', 'Hi ') + s.name); } },
    { id: 'bk', ic: 'download', k: Lx('Yedeğini al', 'Back up'), go: go26('settings', 'backup'), b: Lx('Yedekle', 'Back up') }]; }
};
const al26 = k => { try { return (AL26[k] ? AL26[k]() : []).filter(a => a && !a.done); } catch (e) { console.warn('al26', e); return []; } };
/* işler: tek tek hallet kartlarının aynısı, sayfada tek satır; oyun ve araçta sıradakini aç */
const gc26 = (g, un) => { const c = game25(g, un); return { id: c.id, k: c.k + ', ' + ab25(gt25(g[0], gLv(g[0]))), t: c.t, main: ['p_play', Lx('Oyna', 'Play'), async () => { c.open(); }], open: c.open, go: 1 }; };
const IS26 = {
  tools: () => TOOLS.filter(t => !(settings().toolHide || []).includes(t[0])).map(t => ({ id: t[0], k: Lx('Araç', 'Tool'), t: tr(t[1]), main: ['p_play', Lx('Aç', 'Open'), async () => { ACTIONS['tool-open']({ dataset: { k: t[0] } }); }], go: 1, open: () => ACTIONS['tool-open']({ dataset: { k: t[0] } }) })),
  games: () => { const un = GAMES.filter(g => GDEF[g[0]] && g7Unfinished(g[0])), P = g22Plan(), hide = settings().gameHide || []; return un.map(g => gc26(g, true)).concat(P.L.filter((k, i) => !P.done[i] && !un.some(g => g[0] === k)).map(k => gc26(GAMES.find(g => g[0] === k), false))).filter(c => !hide.includes(c.id.slice(1))); },
  pencere: () => laterList().map(later25).concat(penOrder().filter(penOn).filter(x => x !== 'soz').map(k => ({ id: 'p' + k, k: Lx('Ufuk kutusu', 'Tile'), t: Lx(PEN_SEC[k][0], PEN_SEC[k][1]), main: ['p_play', Lx('Aç', 'Open'), async () => { pnOpen23(k); }], go: 1, open: () => pnOpen23(k) }))),
  settings: () => Q25.settings().map(c => ({ id: c.id, k: Lx('Ayar', 'Setting'), t: c.t, main: ['settings', Lx('Ayarla', 'Set'), async () => { dk25Open('settings'); if (DK25) { DK25.i = Math.max(0, DK25.L.findIndex(x => x.id === c.id)); dk25Draw(); } }], go: 1, open: () => {} }))
};
const is26 = k => { try { return (IS26[k] || Q25[k] || (() => []))(); } catch (e) { console.warn('is26', e); return []; } };
const IT26 = { tools: ['Araçlar', 'Tools'], games: ['Oyunlar', 'Games'], pencere: ['Kutular', 'Tiles'], settings: ['Ayarlar', 'Settings'], info: ['Notlar', 'Notes'], mail: ['Postalar', 'Mail'] };
function kz26(k) {
  if (k === 'mail' && !Mail.on()) return ''; const I = is26(k), A = al26(k); if (!I.length && !A.length) return '';
  let m = Z26.m[k] || (I.length && (!IS26[k] || k === 'games') ? 'i' : A.length ? 'a' : 'i'); if (m === 'i' && !I.length && !Z26.m[k]) m = 'a';
  const L = m === 'i' ? I : A, n = L.length, ky = k + m; let ix = Z26.i[ky] || 0; if (ix >= n) ix = Z26.i[ky] = 0; const c = L[ix], seg = (id, t, q) => '<button class="' + (m === id ? 'on' : '') + '" data-act="kz26-m" data-k="' + k + '" data-m="' + id + '">' + t + '<b>' + q + '</b></button>', it = IT26[k] || ['İşler', 'Tasks'];
  let b;
  if (!c) b = '<div class="kz-g"><span>' + (m === 'i' ? (k === 'info' ? Lx('Sırada not yok', 'No notes waiting') : Lx('Bekleyen iş yok', 'Nothing waiting')) : Lx('Bu sayfanın alanları tamam', 'All areas done')) + '</span>' + (m === 'i' && A.length ? '<button class="kz-x" data-act="kz26-m" data-k="' + k + '" data-m="a">' + Lx('Alanlara geç', 'Go to areas') + '</button>' : '') + '</div>';
  else if (m === 'i') { const lt = (c.acts || []).find(a => ['later', 'archive', 'skip'].includes(a[0]) && a[0] !== c.main[0]) || (c.acts || []).find(a => a[0] === 'task') || null, li = lt ? c.acts.indexOf(lt) : -1; b = '<div class="kz-g"><button class="kz-t" data-act="kz26-o" data-k="' + k + '"><b class="u">' + esc(c.t) + '</b><small' + (c.late ? ' class="late"' : '') + '>' + esc(c.k) + (c.dur ? ', ' + ab25(est25(c.dur)) : '') + '</small></button>' + (lt ? '<button class="kz-x" data-act="kz26-d" data-k="' + k + '" data-i="' + li + '">' + icon(lt[0], 'sm') + '<span>' + lt[1] + '</span></button>' : '') + '<button class="kz-x p" data-act="kz26-d" data-k="' + k + '" data-i="-1">' + icon(c.main[0], 'sm') + '<span>' + c.main[1] + '</span></button></div>'; }
  else if (c.txt) b = '<label class="kz-l" for="kzI_' + k + c.id + '">' + icon(c.ic, 'sm') + '<span>' + esc(c.k) + '</span><em id="kzR"></em></label><div class="kz-w"><input class="kz-in" id="kzI_' + k + c.id + '" data-k="' + k + '" data-id="' + c.id + '" placeholder="' + esc(c.ph || '') + '" maxlength="400" autocomplete="off" enterkeyhint="done"><button class="kz-x p" data-act="kz26-s" data-k="' + k + '" data-id="' + c.id + '" aria-label="' + Lx('Kaydet', 'Save') + '">' + icon('check', 'sm') + '</button></div>';
  else if (c.pick) b = '<div class="kz-l">' + icon(c.ic, 'sm') + '<span>' + esc(c.k) + '</span></div><div class="kz-p' + (c.id === 'mood' ? ' em' : '') + '">' + c.pick.map(o => '<button class="' + (String(c.cur) === String(o[0]) ? 'on' : '') + '" data-act="kz26-p" data-k="' + k + '" data-id="' + c.id + '" data-v="' + o[0] + '">' + esc(o[1]) + '</button>').join('') + '</div>';
  else b = '<div class="kz-g"><div class="kz-t">' + icon(c.ic, 'sm') + '<b>' + esc(c.k) + '</b></div><button class="kz-x p w" data-act="kz26-g" data-k="' + k + '" data-id="' + c.id + '">' + c.b + '</button></div>';
  return '<section class="kz26"><div class="kz-h">' + (I.length || !IS26[k] ? seg('i', Lx(it[0], it[1]), I.length) : '') + seg('a', Lx('Alanlar', 'Areas'), A.length) + (n > 1 ? '<span class="kz-c"><button data-act="kz26-n" data-k="' + k + '" data-n="-1" aria-label="' + Lx('Önceki', 'Previous') + '">' + icon('left', 'sm') + '</button><i>' + (ix + 1) + '/' + n + '</i><button data-act="kz26-n" data-k="' + k + '" data-n="1" aria-label="' + Lx('Sonraki', 'Next') + '">' + icon('right', 'sm') + '</button></span>' : '') + '</div><div class="kz-b">' + b + '</div></section>';
}
const kzMode = k => Z26.m[k] || (is26(k).length && (!IS26[k] || k === 'games') ? 'i' : 'a');
const kzCur = k => { const L = is26(k); return L[(Z26.i[k + 'i'] || 0) % (L.length || 1)]; };
const kzNext = (k, m, d) => { const n = (m === 'i' ? is26(k) : al26(k)).length; Z26.i[k + m] = n ? (((Z26.i[k + m] || 0) + d) % n + n) % n : 0; };
let kzBusy = 0;
async function kzSave(k, id) { const c = al26(k).find(a => a.id === id), i = $('#kzI_' + k + id), v = ((i || {}).value || '').trim(); if (!c || !i) return; if (!v) { i.focus(); return; } if (kzBusy) return; kzBusy = 1; try { i.value = ''; i.blur(); await c.txt(v); Z26.m[k] = 'a'; } catch (e) { i.value = v; toast(e.message); } finally { kzBusy = 0; } render(); }
Object.assign(ACTIONS, {
  'kz26-m': el => { Z26.m[el.dataset.k] = el.dataset.m; render(); },
  'kz26-n': el => { const k = el.dataset.k, m = kzMode(k); Z26.m[k] = m; kzNext(k, m, +el.dataset.n); render(); },
  'kz26-o': el => { const k = el.dataset.k, c = kzCur(k); if (c && c.open) c.open(); },
  'kz26-d': async el => { const k = el.dataset.k, c = kzCur(k), a = c && (+el.dataset.i < 0 ? c.main : c.acts[+el.dataset.i]); if (!a || kzBusy) return; kzBusy = 1; try { const u = await a[2](); if (!c.go) { if (typeof u === 'function') { if (a[1] === Lx('Kalsın', 'Keep')) kzNext(k, 'i', 1); else say26(a[1] + ': ' + c.t.slice(0, 40), u); } } else kzNext(k, 'i', 1); } catch (e) { toast(e.message || Lx('Olmadı, bir daha dene', 'Try again')); } finally { kzBusy = 0; } render(); },
  'kz26-s': el => kzSave(el.dataset.k, el.dataset.id),
  'kz26-p': async el => { const k = el.dataset.k, c = al26(k).find(a => a.id === el.dataset.id); if (!c) return; Z26.m[k] = 'a'; await c.set(el.dataset.v); render(); },
  'kz26-g': async el => { const k = el.dataset.k, c = al26(k).find(a => a.id === el.dataset.id); if (!c) return; Z26.m[k] = 'a'; const n = al26(k).length; await c.go(); if (al26(k).length === n) kzNext(k, 'a', 1); render(); }
});
document.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.classList && e.target.classList.contains('kz-in')) { e.preventDefault(); kzSave(e.target.dataset.k, e.target.dataset.id); } });
document.addEventListener('input', e => { if (!e.target.classList || !e.target.classList.contains('kz-in')) return; const c = al26(e.target.dataset.k).find(a => a.id === e.target.dataset.id), r = $('#kzR'); if (c && c.live && r) r.textContent = e.target.value.trim() ? c.live(e.target.value.trim()) : ''; });

/* ===================== 4) Sayfanın bölümleri ===================== */
const O26 = {}; let IN26 = false;
const open26 = id => { O26[q16Key()] = id; if (typeof S.tab === 'string') O26[S.tab] = id; if (ui21Cur() === 'ekran') in26(true); };
const SI26 = { list: 'list', week: 'agenda', month: 'grid', tasks: 'task', routines: 'repeat', habits: 'habit', inbox: 'mail', subs: 'bell', clean: 'broom', tools: 'tools', games: 'dice', look: 'pal21', use: 'settings', data: 'cloud', adv: 'more24' };
const el26 = h => { const t = document.createElement('template'); t.innerHTML = h; return t.content; };
function seg26(c) { // sayfadaki sekme satırı bölümlere dönüşür
  const g = [...c.children].find(e => e.matches('.seg.plan-seg')); if (!g) return null; const L = [...g.querySelectorAll('button')].map(b => ({ id: b.dataset.v || b.dataset.k || b.textContent.trim(), name: b.textContent.trim().replace(/\s*\d+$/, ''), on: b.classList.contains('on'), act: b.dataset.act, ds: Object.assign({}, b.dataset) })); g.remove(); L.forEach(s => { s.ic = SI26[s.id] || 'note'; }); return L.length > 1 ? L : null;
}
const SEC26 = {
  today(c) {
    const kid = q => [...c.children].find(e => e.matches(q)), li = kid('.t4-list,.t4-empty'), D = day25(), rest = c.querySelector('.m24-b'), pick = s => { const a = []; if (rest) [...rest.children].forEach(e => { if (e.matches(s)) a.push(e); }); return a; };
    const work = [li, kid('.t4-tom'), kid('.t4-close')].filter(Boolean), plan = pick('.wg16,.wg16-empty,.tl17,.tl19-w'), done = pick('.bd21'), day = rest ? [...rest.children].filter(e => !plan.includes(e) && !done.includes(e)) : [];
    if (li && li.matches('.t4-empty')) li.textContent = Lx('Bugün boş. Yukarıdan bir iş yaz ya da takvimini doldur.', 'Nothing today. Add something above.');
    return [{ id: 'isler', name: Lx('İşler', 'Tasks'), ic: 'check', n: D.left, els: work }, { id: 'plan', name: Lx('Planım', 'Plan'), ic: 'goal', els: plan }, { id: 'gun', name: Lx('Günlük', 'Journal'), ic: 'face26', els: day }, { id: 'biten', name: Lx('Bitenler', 'Done'), ic: 'medal', n: D.done, els: done }];
  },
  info(c) {
    const s = seg26(c); if (s) return s; [...c.children].filter(e => e.matches('.note-bar,.na16')).forEach(e => e.remove()); const L = list('note'), A = L.filter(n => n.archived).length, K = k => L.filter(n => !n.archived && (k === 'all' || (n.kind || 'text') === k)).length, cur = S.noteArch ? 'arch' : S.noteKind;
    return [['all', Lx('Tümü', 'All'), 'note', K('all')], ['text', Lx('Yazı', 'Text'), 'text', K('text')], ['list', Lx('Liste', 'List'), 'list', K('list')], ['ink', Lx('Kalem', 'Pen'), 'pen', K('ink')], ['arch', Lx('Arşiv', 'Archive'), 'archive', A]].map(x => ({ id: x[0], name: x[1], ic: x[2], n: x[3], on: cur === x[0], act: 'nk26', ds: { v: x[0] } }));
  },
  pencere(c) { const out = [], I = { 0: 'today', 1: 'globe26', 2: 'user26' }; let cur = null; [...c.children].forEach(e => { if (e.matches('.c21s')) { cur = { id: 'p' + out.length, name: e.textContent.trim(), ic: I[out.length] || 'note', els: [] }; out.push(cur); e.remove(); } else if (cur) { cur.els.push(e); if (e.matches('.pn23')) cur.n = e.children.length; } }); return out; }
};
ACTIONS['nk26'] = el => { const v = el.dataset.v; S.noteArch = v === 'arch'; S.noteKind = v === 'arch' ? 'all' : v; lsSet('pusula.noteKind', S.noteKind); render(); };
const in26 = on => { if (on && !IN26) { IN26 = true; try { history.pushState({ tab: 1, s26: 1 }, ''); } catch (e) { /* */ } } else if (!on) IN26 = false; };
window.addEventListener('popstate', () => { if (S.ignorePop || !IN26 || $('#sheetRoot').classList.contains('open')) return; IN26 = false; setTimeout(render, 0); }, true);
Object.assign(ACTIONS, {
  's26': el => { const p = q16Key(), id = el.dataset.i, s = (S.s26 || []).find(x => x.id === id), sk = ui21Cur(); if (!s) return;
    if (sk === 'cekmece' && el.getAttribute('aria-expanded') === 'true') { O26[p] = '-'; return render(); }
    O26[p] = id; if (sk === 'ekran') in26(true); const y = window.scrollY; if (s.act && !s.on) ACTIONS[s.act](q16El(s.act, s.ds)); O26[q16Key()] = q16Key() === p ? id : undefined; render(); if (sk === 'ekran') window.scrollTo(0, 0); else if (sk === 'cekmece') { const h = $('#view .dr-h.on'), t = h ? h.getBoundingClientRect().top : 0; if (h && (t < 60 || t > innerHeight * 0.45)) window.scrollTo(0, Math.max(0, window.scrollY + t - 66)); } else window.scrollTo(0, Math.min(y, window.scrollY)); },
  's26-b': () => { if (history.state && history.state.s26) history.back(); else { IN26 = false; render(); } },
  'kp26': () => { lsSet('pusula.kp26', lsGet('pusula.kp26', '') === '1' ? '' : '1'); render(); }
});

/* ===================== 5) Beş yapı ===================== */
Object.keys(UI21).forEach(k => delete UI21[k]);
Object.assign(UI21, {
  klasor: { n: ['Klasör', 'Folders'], d: ['Bölümler dosya sekmesi gibi üstte, bir tanesi açık', 'Sections as folder tabs, one open at a time'], r: [10, 12],
    L: ['#E6EAEF', '#FFFFFF', '#EEF1F5', '#141A22', '#515C6B', '#8993A1', '#D8DEE6', '#1F5FBF', '#FFFFFF'], D: ['#0F1319', '#1A2029', '#252D38', '#EDF1F6', '#A3AEBC', '#6C7887', '#2D3642', '#78AEFF', '#061630'] },
  cekmece: { n: ['Çekmece', 'Drawers'], d: ['Bölümler üst üste çekmece, dokununca açılır, kapanır', 'Sections stacked as drawers you open and close'], r: [12, 14],
    L: ['#FFFFFF', '#FFFFFF', '#F0F2F3', '#12181A', '#525E62', '#88959A', '#E0E5E7', '#0B7268', '#FFFFFF'], D: ['#0D1112', '#0D1112', '#1B2224', '#ECF1F2', '#A0ACB0', '#69767A', '#273033', '#43CDBB', '#03201C'] },
  kumanda: { n: ['Kumanda', 'Remote'], d: ['Bütün düğmeler altta, başparmağının altında; üstte yalnız içerik', 'All controls sit under your thumb, content on top'], r: [12, 16],
    L: ['#F5F6F8', '#FFFFFF', '#E9ECF0', '#13171D', '#545C68', '#8A93A0', '#DFE3E8', '#C2410C', '#FFFFFF'], D: ['#0C0E11', '#181C21', '#23282F', '#EFF1F4', '#A4ABB5', '#6D7580', '#2A3038', '#FF8A4C', '#2B0F00'] },
  ekran: { n: ['Ekran', 'Home'], d: ['Telefonun ana ekranı gibi: üstte özet, altında renkli simgeler', 'Like your phone’s home screen, colored icons'], r: [16, 20],
    L: ['#FFFFFF', '#F3F4F6', '#E8EAEE', '#14161B', '#565C68', '#8C93A0', '#E4E7EC', '#4338CA', '#FFFFFF'], D: ['#0A0B0F', '#191B22', '#252832', '#F1F2F6', '#A7ACBA', '#6F7585', '#2A2E39', '#A5A0FF', '#120C40'] },
  kenar: { n: ['Kenar', 'Sidebar'], d: ['Bölümler solda dikey simge şeridinde, içerik yanında', 'Sections in a vertical icon rail, content beside it'], r: [10, 12],
    L: ['#F6F5F8', '#FFFFFF', '#ECEAF0', '#18151E', '#5B5665', '#928C9D', '#E3E0E9', '#7A1FA2', '#FFFFFF'], D: ['#100E14', '#1C1922', '#28242F', '#F1EFF5', '#ABA5B7', '#746E80', '#302B38', '#D58BFF', '#21002F'] }
});
UI21_K.splice(0, UI21_K.length, ...Object.keys(UI21));
window.ui21Auto = d => { d = d || today(); return d < Y24 ? UI21_K[Math.max(0, Math.min(4, daysBetween('2026-12-28', d)))] : 'klasor'; };
const C26 = ['#2563EB', '#0E8A5F', '#C2410C', '#9333EA', '#BE123C', '#0E7490', '#A16207', '#4F46E5', '#15803D', '#BE185D', '#475569', '#B45309'];
const ch26 = s => C26[[...String(s)].reduce((a, x) => (a * 31 + x.codePointAt(0)) >>> 0, 7) % C26.length];
window.ui21Mini = function (k) {
  if (!UI21[k]) return ''; const dk = currentTheme() === 'dark', p = dk ? UI21[k].D : UI21[k].L, a = p[7], r = (x, y, w, h, f, q) => '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (q == null ? 1.5 : q) + '" fill="' + f + '"/>', row = (x, y, w) => r(x, y, 4, 4, p[5], 2) + r(x + 8, y + .8, w, 2.4, p[4]), dots = (y, f) => [10, 25, 40, 55, 70].map((x, i) => r(x, y, 10, 10, i ? f || p[2] : a, 3)).join('');
  const B = {
    klasor: r(8, 8, 32, 5, p[3]) + dots(19) + r(8, 34, 22, 14, a, 3) + r(32, 37, 20, 11, p[2], 3) + r(54, 37, 20, 11, p[2], 3) + r(8, 44, 74, 48, p[1], 2) + [51, 61, 71, 81].map((y, i) => row(13, y, [40, 30, 46, 34][i])).join(''),
    cekmece: r(8, 8, 32, 5, p[3]) + dots(19) + r(8, 34, 74, 11, a, 3) + [49, 57, 65].map((y, i) => row(13, y, [40, 30, 46][i])).join('') + r(8, 73, 74, 9, p[2], 3) + r(8, 84.5, 74, 9, p[2], 3),
    kumanda: r(8, 8, 32, 5, p[3]) + [20, 30, 40, 50].map((y, i) => row(10, y, [40, 30, 46, 34][i])).join('') + r(0, 60, 90, 36, '#1B222B', 5) + r(6, 65, 50, 9, '#33404D', 2.5) + r(60, 65, 24, 9, a, 2.5) + [7, 23, 39, 55, 71].map(x => r(x, 79, 12, 12, '#33404D', 3)).join(''),
    ekran: r(8, 8, 74, 24, p[1], 5) + r(13, 13, 28, 4, p[3]) + r(13, 21, 44, 2.6, p[4]) + [38, 56, 74].map((y, j) => [9, 28, 47, 66].map((x, i) => r(x, y, 14, 14, C26[j * 4 + i], 4)).join('')).join(''),
    kenar: r(8, 8, 32, 5, p[3]) + dots(18) + r(5, 33, 15, 60, p[1], 4) + [37, 49, 61, 73].map((y, i) => r(8, y, 9, 9, i ? p[2] : a, 3)).join('') + [37, 48, 59, 70, 81].map((y, i) => row(27, y, [38, 28, 42, 32, 36][i])).join('')
  };
  return '<svg class="mini24" viewBox="0 0 90 110" aria-hidden="true"><clipPath id="m26' + k + '"><rect width="90" height="110" rx="9"/></clipPath><g clip-path="url(#m26' + k + ')"><rect width="90" height="110" fill="' + p[0] + '"/>' + B[k] + r(0, 96, 90, 14, p[1], 0) + [13, 29, 45, 61, 77].map((x, i) => r(x - 2.5, 100.5, 5, 5, i ? p[5] : a)).join('') + '</g><rect x=".5" y=".5" width="89" height="109" rx="8.5" fill="none" stroke="' + p[6] + '"/></svg>';
};
/* Bugün'ün üst satırı: tarih, durum, sıradaki saatli iş */
window.hero24 = function (H) {
  const q = s => H.querySelector(s), al = q('.v2-alert'), wx = q('.vh-wx:not(.ask)'), nx = v2Next(), D = day25(), nd = nx && nx.d === today();
  return '<section class="h26"><p><b>' + esc(parseYmd(today()).toLocaleDateString(TR, { day: 'numeric', month: 'long', weekday: 'long' })) + '</b> ' + (D.left ? Lx(D.left + ' iş kaldı', D.left + ' left') + (D.min ? ', ' + ab25(D.min) + (D.end ? Lx(', ' + D.end + ' gibi biter', ', done by ' + D.end) : '') : '') : Lx('Bekleyen iş yok', 'Nothing waiting')) + '</p>' + (wx ? wx.outerHTML : '') + (al && r21Gone().length > 4 ? al.outerHTML : '') + (nx ? '<button class="n26" data-act="' + nx.x.act + '" ' + nx.x.attr + '>' + icon('clock', 'sm') + '<b>' + (nd ? '' : tr('Yarın') + ' ') + nx.x.time + '</b><span class="u">' + esc(nx.x.title) + '</span><small>' + (nd ? v2Until(nx.d, nx.x.time) : '') + '</small></button>' : '') + '</section>';
};
const secBtn = (s, cls, on) => '<button class="' + cls + (on ? ' on' : '') + '" data-act="s26" data-i="' + esc(s.id) + '"' + (cls === 'dr-h' ? ' aria-expanded="' + !!on + '"' : ' aria-pressed="' + !!on + '"') + ' style="--sc:' + ch26(s.ic) + '"><i>' + icon(s.ic) + '</i><span>' + esc(s.name) + '</span>' + (s.n ? '<em>' + s.n + '</em>' : '') + (cls === 'dr-h' ? icon('down', 'sm') : '') + '</button>';
const app26 = (ic, name, at, n) => '<button class="ap26" ' + at + ' style="--sc:' + ch26(ic + name) + '"><i>' + ic + (n ? '<em>' + n + '</em>' : '') + '</i><span>' + esc(name) + '</span></button>';
function wd26(k, c) { // ekran arayüzünde sayfanın özeti
  if (k === 'today') { const L = c.querySelector('.t4-list'); if (!L) return ''; const R = [...L.querySelectorAll('.ag-row')]; return '<div class="wd26">' + R.slice(0, 4).map(r => r.outerHTML).join('') + (R.length > 4 ? '<button class="wd-m" data-act="s26" data-i="isler">' + Lx('Hepsi (' + R.length + ')', 'All (' + R.length + ')') + '</button>' : '') + '</div>'; }
  if (k === 'agenda') { const d = S.calSel || today(), R = agDay(d, agCfg()); return agStrip(d, agCfg()) + '<div class="wd26">' + (R.length ? R.slice(0, 4).map(agRow).join('') : '<p class="wd-e">' + relDay(d) + Lx(' boş', ' is free') + '</p>') + '</div>'; }
  if (k === 'info') { const R = list('note').filter(n => !n.archived).sort((a, b) => (b.pinned ? 1 : 0) - (a.pinned ? 1 : 0) || (b.updated || 0) - (a.updated || 0)).slice(0, 3); return R.length ? '<div class="wd26">' + R.map(n => '<button class="wd-n" data-act="open-note" data-id="' + n.id + '"><b class="u">' + esc(n.title || (n.body || '').split('\n')[0] || Lx('Adsız not', 'Untitled')) + '</b><small>' + relDay(ymd(new Date(n.updated || Date.now()))) + '</small></button>').join('') + '</div>' : ''; }
  return '';
}
function build26(k, c) {
  const sk = ui21Cur(), kids = () => [...c.children], top = [], take = s => kids().filter(e => e.matches(s)).forEach(e => { top.push(e); e.remove(); });
  take('.r19,.r21,.fresh-back,.set-lost,.r26,.y26,[class*="tn17"]'); take('.h26'); const search = kids().find(e => e.matches('.search,.set13-q')); if (search) search.remove();
  kids().filter(e => e.matches('.t4-head')).forEach(e => e.remove());
  let secs = (SEC26[k] || (x => seg26(x)))(c) || []; const used = new Set(); secs.forEach(s => (s.els || []).forEach(e => used.add(e))); secs = secs.filter(s => !s.els || s.els.length);
  const rest = kids().filter(e => !used.has(e) && !e.matches('details.m24')); S.s26 = secs; const st = secs.some(s => s.act), cur = secs.length ? (O26[k] === '-' && sk === 'cekmece' ? null : secs.find(s => s.on) || secs.find(s => s.id === O26[k]) || secs[0]) : null;
  const body = document.createElement('div'); body.className = 'pb26'; if (!st && secs.length) rest.forEach(e => top.push(e)); (st || !secs.length ? rest : cur ? cur.els : []).forEach(e => body.append(e)); const box = document.createElement('div'); box.className = 'p26 p-' + k; const add = h => box.append(el26(h)); top.forEach(e => box.append(e)); if (search) box.append(search);
  const kz = kz26(k), ks = ks26Html(k), many = secs.length > 1;
  if (sk === 'cekmece') { add(ks + kz); if (many) { secs.forEach(s => { const w = document.createElement('section'); w.className = 'dr26' + (s === cur ? ' on' : ''); w.innerHTML = secBtn(s, 'dr-h', s === cur); if (s === cur) w.append(body); box.append(w); }); } else box.append(body); }
  else if (sk === 'kumanda') { box.append(body); const cl = lsGet('pusula.kp26', '') === '1'; if (many || kz || ks) add('<div class="kp26' + (cl ? ' cl' : '') + '"><button class="kp-h" data-act="kp26" aria-label="' + (cl ? Lx('Paneli aç', 'Open panel') : Lx('Paneli kapat', 'Close panel')) + '"></button>' + (many ? '<div class="kp-t">' + secs.map(s => secBtn(s, 'kt-b', s === cur)).join('') + '</div>' : '') + (cl ? '' : kz + ks) + '</div>'); }
  else if (sk === 'kenar') { add(ks + kz); if (many) { const w = document.createElement('div'); w.className = 'kn26'; w.innerHTML = '<nav class="kn-r">' + secs.map(s => secBtn(s, 'kn-b', s === cur)).join('') + '</nav>'; w.append(body); box.append(w); } else box.append(body); }
  else if (sk === 'ekran') {
    const qn = k === 'info' && (S.noteQuery || '').trim(), qs = k === 'settings' && (S.setQ || '').trim().length >= 2;
    if (['menu', 'tools', 'games', 'pencere'].includes(k)) {
      if (secs.length && st) add('<div class="kp-t">' + secs.map(s => secBtn(s, 'kt-b', s === cur)).join('') + '</div>'); add(kz); const all = st || !secs.length ? body : (() => { const d = document.createElement('div'); secs.forEach(s => s.els.forEach(e => d.append(e))); return d; })();
      const apps = [...all.querySelectorAll('.r24,.tool-tile,.gg24>button,.pt23')], g = document.createElement('div'); let h = '';
      apps.forEach(b => { const nm = (b.querySelector('.tt-name') || b.querySelector('b') || b.querySelector('span') || b).textContent.trim(), ic = b.querySelector('svg.i') ? b.querySelector('svg.i').outerHTML : '<b class="ap-e">' + ((b.querySelector('i') || {}).textContent || '•') + '</b>', at = [...b.attributes].filter(a => /^data-/.test(a.name)).map(a => a.name + '="' + esc(a.value) + '"').join(' '); h += app26(ic, nm, at, b.matches('.gg24>button') && g7Unfinished(b.dataset.k) ? '…' : ''); });
      all.querySelectorAll('.r24,.tool-tile,.gg24,.pt23,.pn23,.card.g24,.tool-grid,.h3-24:last-of-type,.f24').forEach(e => e.remove()); if (all.textContent.trim() || all.querySelector('input')) box.append(all); g.className = 'gi26'; g.innerHTML = h; box.append(g); const b = ks26Btns(k); if (b.length) add('<div class="gi-h">' + Lx('Kısayollar', 'Shortcuts') + '</div>' + ks);
    } else if (many && !IN26 && !qn && !qs) { add(wd26(k, body) + kz + '<div class="gi26">' + secs.filter(s => !(k === 'today' && s.id === 'isler')).map(s => app26(icon(s.ic), s.name, 'data-act="s26" data-i="' + esc(s.id) + '"', s.n)).join('') + '</div>'); if (ks) add('<div class="gi-h">' + Lx('Kısayollar', 'Shortcuts') + '</div>' + ks); }
    else { if (many && IN26) add('<button class="bk26" data-act="s26-b">' + icon('left', 'sm') + '<span>' + esc((cur || {}).name || '') + '</span></button>'); else add(kz + ks); box.append(body); }
  }
  else { add(ks + kz); if (many) add('<div class="kl-t">' + secs.map(s => secBtn(s, 'kl-b', s === cur)).join('') + '</div>'); body.className += many ? ' kl-p' : ''; if (many && cur) body.style.setProperty('--sc', ch26(cur.ic)); box.append(body); }
  if (!body.children.length && body.parentNode) body.innerHTML = '<p class="em26">' + Lx('Burada henüz bir şey yok', 'Nothing here yet') + '</p>';
  clean24(box); c.replaceChildren(box);
}
window.c21Skip = () => true; // katlanan başlıkların yerini yapının kendi bölümleri aldı
['today', 'agenda', 'info', 'pencere', 'mail', 'tools', 'games', 'menu', 'settings'].forEach(k => { const f = PAGE24[k]; PAGE24[k] = function (c) { let keep = null; if (k === 'agenda' && S.agS26) keep = c.querySelector('.g15-agq'); if (keep) keep.remove(); if (f) f(c); if (keep) c.prepend(keep); if (k === 'agenda') c.querySelectorAll('.c21t').forEach(e => e.remove()); build26(k, c); }; });
(function () { // ekle düğmesi kısayollarda durduğu için yüzen artı içeriğin üstüne binmesin
  const af = add24; window.add24 = function () { af.apply(this, arguments); const b = $('#add24'), k = q16Key(); if (b && !b.hidden && ks26On(k).some(x => x[0] === (k === 'info' ? 'note' : 'write'))) b.hidden = true; };
})();
(function () {
  let last = ''; const rn = render; window.render = function () { const k = q16Key(); if (k !== last) { if (IN26 && last) IN26 = false; if (last === 'agenda') S.agS26 = 0; last = k; } const r = rn.apply(this, arguments); $$('#view>.tip').forEach(e => e.remove()); /* ipucu kutusu sayfayı kaydırıp yazılan alanın odağını düşürüyordu */ const o = $('#view .kl-t .on, #view .kp-t .on'); if (o && o.parentElement.scrollWidth > o.parentElement.clientWidth) { const p = o.parentElement, x = o.offsetLeft - p.offsetLeft; if (x < p.scrollLeft || x + o.offsetWidth > p.scrollLeft + p.clientWidth) p.scrollLeft = Math.max(0, x - 40); } return r; };
  const tb = ACTIONS.tab; ACTIONS.tab = function (el) { if (el && el.dataset && el.dataset.k === S.tab && IN26) { ACTIONS['s26-b'](); return; } return tb.apply(this, arguments); };
})();
setInterval(() => { if (S.tab !== 'today' || document.hidden || kzBusy || $('#sheetRoot').classList.contains('open')) return; const a = document.activeElement; if (a && /INPUT|TEXTAREA/.test(a.tagName)) return; render(); }, 60000);

/* ===================== 6) Takvim: saatli hafta ===================== */
const mm26 = s => { const p = String(s || '0:0').split(':'); return (+p[0] || 0) * 60 + (+p[1] || 0); };
const lum26 = h => { const n = parseInt(String(h).slice(1), 16); return ((n >> 16) * 299 + ((n >> 8) & 255) * 587 + (n & 255) * 114) / 1000; };
function wg26(ws, o) { // o: { h: saat yüksekliği, from, to, rows (boyanan aralıklar), color }
  const H = o.h, a = o.from, z = o.to, t0 = today(), now = new Date().getHours() * 60 + new Date().getMinutes(), px = m => ((m - a * 60) / 60 * H).toFixed(1); let hs = '', cols = '';
  for (let i = a; i < z; i++) hs += '<span style="top:' + px(i * 60) + 'px">' + (o.paint && i % 3 ? '' : pad(i)) + '</span>';
  for (let i = 0; i < 7; i++) {
    const d = addDays(ws, i), its = dayItems(d).filter(x => x.time).map(x => { const id = attrOf(x.attr, 'id'), s = mm26(x.time), e = x.end ? mm26(x.end) : s + (x.k === 'task' ? est25(S.items.get(id)) : 30); return { x, id, f: !!(S.items.get(id) || {}).grp, s: Math.max(s, a * 60), e: Math.min(Math.max(e, s + (o.paint ? 20 : 34)), z * 60) }; }).filter(x => x.e > x.s).sort((p, q) => p.s - q.s || q.e - p.e);
    let grp = [], end = -1; const flush = () => { const L = []; grp.forEach(g => { let l = L.findIndex(v => v <= g.s); if (l < 0) { l = L.length; L.push(0); } L[l] = g.e; g.l = l; }); grp.forEach(g => { g.w = L.length; }); grp = []; }; its.filter(g => g.f).forEach(g => { g.l = 0; g.w = 1; }); its.filter(g => !g.f).forEach(g => { if (g.s >= end) flush(); grp.push(g); end = Math.max(end, g.e); }); flush();
    cols += '<div class="wg-d' + (d === t0 ? ' t' : '') + '" data-i="' + i + '" data-d="' + d + '">' + its.map(g => { const c = g.x.color || '', tk = g.x.k === 'task' || g.x.k === 'rt', gid = attrOf(g.x.attr, 'gid'); return '<button class="wg-b' + (tk ? ' tk' : '') + (g.x.done ? ' dn' : '') + (g.f ? ' fl' : '') + '"' + (o.paint ? ' disabled' : ' data-act="ag-open" data-t="' + (g.x.k === 'gev' ? 'gev' : g.x.k === 'task' ? 'task' : g.x.k === 'rt' ? 'routine' : 'event') + '" data-id="' + esc(g.id || '') + '" data-gid="' + esc(gid || '') + '" data-d="' + d + '"') + ' style="top:' + px(g.s) + 'px;height:' + ((g.e - g.s) / 60 * H - 1).toFixed(1) + 'px;left:' + (g.l / g.w * 100).toFixed(1) + '%;width:' + (100 / g.w).toFixed(1) + '%' + (c && !tk ? ';background:' + esc(c) + ';color:' + (lum26(c) > 150 ? '#111' : '#fff') : '') + '"><span class="u">' + esc(g.x.title) + '</span></button>'; }).join('') +
      (o.rows || []).filter(r => r.d.includes(i)).map(r => { const s = mm26(r.s), e = mm26(r.e); return e > s ? [[s, e]] : [[s, 1440]]; }).flat().concat((o.rows || []).filter(r => mm26(r.e) <= mm26(r.s) && mm26(r.e) > 0 && r.d.includes((i + 6) % 7)).map(r => [0, mm26(r.e)])).map(q => '<b class="wg-f" style="top:' + px(q[0]) + 'px;height:' + ((q[1] - q[0]) / 60 * H).toFixed(1) + 'px;background:' + (o.color || 'var(--accent)') + '"></b>').join('') + (d === t0 && now >= a * 60 && now < z * 60 ? '<u style="top:' + px(now) + 'px"></u>' : '') + '</div>';
  }
  return '<div class="wg26' + (o.paint ? ' pt' : '') + '" style="--h:' + H + 'px;height:' + (z - a) * H + 'px" data-a="' + a + '"><div class="wg-h">' + hs + '</div>' + cols + '</div>';
}
/* doldurulan aralık arka plan sayılır: içindeki işler "çakışıyor" diye uyarılmaz, satırda kendi rengi durur */
(function () {
  const ov = ov17Day; let cc = {}; window.ov17Day = function (d) { const L = fills26(); if (!L.length) return ov.apply(this, arguments); const ck = S.items.size + '|' + Math.floor(Date.now() / 2000); if (cc.k !== ck) cc = { k: ck }; if (cc[d]) return cc[d]; const own = new Set(L.flat().map(e => e.id)), its = agDay(d, agCfg()).filter(x => x.time && !x.done && !own.has(x.id)).map(x => { const s = mm26(x.time); return [x.id || x.gid, s, x.end ? mm26(x.end) : s + (x.t === 'task' ? est25(S.items.get(x.id)) : 30)]; }), o = {}; its.forEach((a, i) => its.forEach((b, j) => { if (i !== j && a[1] < b[2] && b[1] < a[2]) o[a[0]] = 1; })); return (cc[d] = o); };
  const ar = agRow; window.agRow = function (x) { const h = ar.apply(this, arguments); return x && x.t === 'event' && /^#[0-9a-f]{6}$/i.test(x.color || '') ? h.replace('<div class="ag-row', '<div style="--ec:' + x.color + '" class="ag-row') : h; };
})();
window.viewCalWeek = function () {
  const ws = weekStart(S.calSel || today()), t0 = today(); calEnsure(ws); const we = addDays(ws, 6), f = d => parseYmd(d).toLocaleDateString(TR, { day: 'numeric', month: 'short' }); let a = 24, z = 0, all = '';
  for (let i = 0; i < 7; i++) { const L = dayItems(addDays(ws, i)); L.filter(x => x.time).forEach(x => { a = Math.min(a, +x.time.slice(0, 2)); z = Math.max(z, Math.ceil(mm26(x.end || x.time) / 60) + (x.end ? 0 : 1)); }); all += '<div>' + L.filter(x => !x.time).slice(0, 3).map(x => '<i class="' + (x.done ? 'dn' : '') + '" title="' + esc(x.title) + '">' + esc(x.title) + '</i>').join('') + (L.filter(x => !x.time).length > 3 ? '<i>+' + (L.filter(x => !x.time).length - 3) + '</i>' : '') + '</div>'; }
  a = Math.min(8, a); z = Math.min(24, Math.max(20, z));
  return '<div class="wk26"><div class="cal-head"><button class="icon-btn" data-act="cal-step" data-n="-7" aria-label="' + Lx('Önceki hafta', 'Previous week') + '">' + icon('left') + '</button><div class="cal-month">' + f(ws) + ' – ' + f(we) + '</div><button class="icon-btn" data-act="cal-step" data-n="7" aria-label="' + Lx('Sonraki hafta', 'Next week') + '">' + icon('right') + '</button></div><div class="wg-t"><span></span>' + Array.from({ length: 7 }, (_, i) => { const d = addDays(ws, i); return '<button class="' + (d === t0 ? 't' : '') + '" data-act="cal-open-day" data-d="' + d + '"><small>' + DAYS[i] + '</small><b>' + +d.slice(8) + '</b></button>'; }).join('') + '</div><div class="wg-a"><span></span>' + all + '</div>' + wg26(ws, { h: 30, from: a, to: z }) + '<button class="btn block wk-f" data-act="fill26">' + icon('fill26', 'sm') + ' ' + Lx('Aralık doldur', 'Fill a range') + '</button></div>';
};
document.addEventListener('click', e => { // boş saate dokun: o saate etkinlik
  const c = e.target.closest && e.target.closest('.wk26 .wg-d'); if (!c || e.target.closest('.wg-b')) return; const r = c.getBoundingClientRect(), g = c.parentElement, h = +g.dataset.a + Math.floor((e.clientY - r.top) / parseFloat(getComputedStyle(g).getPropertyValue('--h'))); ACTIONS['cal-add-at']({ dataset: { d: c.dataset.d, t: pad(Math.max(0, Math.min(23, h))) + ':00' } });
});

/* ===================== 7) Aralık doldur ===================== */
let F26 = null; const FC26 = ['#2563EB', '#0E8A5F', '#C2410C', '#9333EA', '#BE123C', '#475569'];
const FP26 = [['is', 'İş', 'Work', [[[0, 1, 2, 3, 4], '09:00', '18:00']]], ['okul', 'Okul', 'School', [[[0, 1, 2, 3, 4], '08:30', '15:30']]], ['spor', 'Spor', 'Gym', [[[0, 2, 4], '19:00', '20:00']]], ['uyku', 'Uyku', 'Sleep', [[[0, 1, 2, 3, 4, 5, 6], '23:00', '07:00']]], ['tatil', 'Tatil', 'Holiday', null]];
const FT26 = [['1', '1 hafta', '1 week'], ['4', '4 hafta', '4 weeks'], ['12', '3 ay', '3 months'], ['26', '6 ay', '6 months'], ['x', 'Tarih seç', 'Pick a date']];
const fills26 = () => { const m = {}; list('event').forEach(e => { if (e.grp) (m[e.grp] = m[e.grp] || []).push(e); }); return Object.values(m).sort((a, b) => (a[0].date || '').localeCompare(b[0].date || '')); };
const fEnd26 = f => f.pk === 'x' ? f.to : addDays(f.from, +f.pk * 7 - 1);
function fPlan26(f) { // her satır için günler, atlananlar ve toplamlar
  const to = fEnd26(f), rows = f.allDay ? [{ d: f.days, s: '', e: '' }] : f.rows, own = new Set(f.id ? list('event').filter(e => e.grp === f.id).map(e => e.id) : []), out = []; let mins = 0, hit = 0; const days = new Set(), hol = new Set(TATIL.map(t => t[0]));
  if (!f.from || !to || to < f.from || daysBetween(f.from, to) > 800) return { out: [], days: 0, mins: 0, hit: 0, bad: 1 }; const cache = {}, busy = d => cache[d] || (cache[d] = eventsOn(d).filter(e => !own.has(e.id) && !e.allDay && e.start).map(e => [mm26(e.start), e.end ? mm26(e.end) : mm26(e.start) + 60]).concat(Cal.on() ? Cal.forDate(d).filter(e => !e.allDay && e.start).map(e => [mm26(e.start), e.end ? mm26(e.end) : mm26(e.start) + 60]) : [], list('task').filter(t => t.due === d && t.time && !t.done).map(t => [mm26(t.time), mm26(t.time) + est25(t)])));
  rows.forEach(r => {
    if (!r.d.length) return; const night = !f.allDay && mm26(r.e) <= mm26(r.s), parts = f.allDay ? [[r.d, '', '']] : night ? [[r.d, r.s, '23:59']].concat(mm26(r.e) ? [[r.d.map(x => (x + 1) % 7), '00:00', r.e, 1]] : []) : [[r.d, r.s, r.e]];
    parts.forEach(p => { const D = [], ex = []; let first = null; for (let d = p[3] ? addDays(f.from, 1) : f.from; d <= (p[3] ? addDays(to, 1) : to); d = addDays(d, 1)) { if (!p[0].includes(dow(d))) continue; if (!first) first = d; if (f.every > 1 && Math.round(daysBetween(addDays(first, -dow(first)), addDays(d, -dow(d))) / 7) % f.every) continue; const clash = !f.allDay && busy(d).some(b => b[0] < mm26(p[2]) && b[1] > mm26(p[1])); if (clash) hit++; if ((f.hol && hol.has(d.slice(5))) || (f.free && clash)) { ex.push(d); continue; } D.push(d); days.add(d); if (!f.allDay) mins += mm26(p[2]) + (p[2] === '23:59' ? 1 : 0) - mm26(p[1]); }
      if (D.length) out.push({ wd: p[0].slice().sort(), s: p[1], e: p[2], D, ex: ex.filter(x => x > D[0] && x < D[D.length - 1]) }); });
  });
  return { out, days: days.size, mins, hit };
}
function fill26Open(id) {
  const G = fills26(); if (!id && G.length) return fill26List(); fill26New(id);
}
function fill26New(id) {
  const g = id ? list('event').filter(e => e.grp === id) : []; F26 = { id: null, title: '', color: FC26[fills26().length % FC26.length], allDay: false, rows: [{ d: [0, 1, 2, 3, 4], s: '09:00', e: '18:00' }], days: [0, 1, 2, 3, 4, 5, 6], from: S.calSel && S.calSel > today() ? S.calSel : today(), to: addDays(today(), 27), pk: '4', every: 1, hol: false, free: false };
  if (g.length && g[0].fsrc) F26 = Object.assign(F26, clone(g[0].fsrc), { id }); fill26Draw();
}
function fill26List() {
  const N = ['Pzt', 'Sal', 'Çar', 'Per', 'Cum', 'Cmt', 'Paz'];
  openSheet(sheetHead(Lx('Doldurduğun aralıklar', 'Filled ranges')) + '<div class="sheet-body f26">' + fills26().map(g => { const f = g[0].fsrc || {}, to = f.from ? fEnd26(f) : ''; return '<div class="f-g"><i style="background:' + esc(g[0].color || 'var(--accent)') + '"></i><div><b class="u">' + esc(g[0].title) + '</b><small>' + (f.allDay ? Lx('Tüm gün', 'All day') : (f.rows || []).map(r => (r.d.length === 7 ? Lx('Her gün', 'Every day') : r.d.map(x => N[x]).join(', ')) + ' ' + r.s + '–' + r.e).join('; ')) + '</small><small>' + (f.from ? fmtShort(f.from) + ' – ' + fmtShort(to) : '') + '</small></div><button class="icon-btn" data-act="f26-ed" data-id="' + g[0].grp + '" aria-label="' + Lx('Düzenle', 'Edit') + '">' + icon('pen', 'sm') + '</button><button class="icon-btn" data-act="f26-ext" data-id="' + g[0].grp + '" aria-label="' + Lx('4 hafta uzat', 'Extend 4 weeks') + '" title="+4">' + icon('plus', 'sm') + '</button><button class="icon-btn" data-act="f26-rm" data-id="' + g[0].grp + '" aria-label="' + tr('Sil') + '">' + icon('trash', 'sm') + '</button></div>'; }).join('') + '<p class="muted sm">' + Lx('Artı düğmesi aralığı 4 hafta uzatır.', 'Plus extends the range by 4 weeks.') + '</p></div><div class="sheet-foot"><button class="btn primary" data-act="f26-new">' + icon('fill26', 'sm') + ' ' + Lx('Yeni aralık', 'New range') + '</button></div>');
}
function fill26Draw(keep) {
  const f = F26, P = fPlan26(f), N = ['Pt', 'Sa', 'Ça', 'Pe', 'Cu', 'Ct', 'Pz'], b0 = $('#sheetRoot .f26'), y = keep && b0 ? b0.closest('.sheet').scrollTop + '|' + b0.scrollTop : '', days = (D, i) => '<div class="f-d">' + N.map((n, j) => '<button class="' + (D.includes(j) ? 'on' : '') + '" data-act="f26-d" data-r="' + i + '" data-j="' + j + '">' + n + '</button>').join('') + '</div>';
  const h = '<div class="chips f-p">' + FP26.map(p => '<button class="chip" data-act="f26-p" data-v="' + p[0] + '">' + Lx(p[1], p[2]) + '</button>').join('') + '</div><input class="input big" id="f26T" maxlength="80" placeholder="' + esc(Lx('Ne ile doldurayım? Ör. İş', 'Fill with what? e.g. Work')) + '" value="' + esc(f.title) + '" autocomplete="off">' +
    '<div class="f-o"><button class="' + (f.allDay ? '' : 'on') + '" data-act="f26-ad" data-v="">' + Lx('Saat aralığı', 'Time range') + '</button><button class="' + (f.allDay ? 'on' : '') + '" data-act="f26-ad" data-v="1">' + Lx('Tüm gün', 'All day') + '</button></div>' +
    (f.allDay ? days(f.days, -1) : '<p class="f-hint">' + Lx('Parmağını tabloda sürükle ya da saatleri aşağıdan yaz.', 'Drag on the grid or type the times below.') + '</p><div class="wg-t s"><span></span>' + N.map(n => '<b>' + n + '</b>').join('') + '</div>' + wg26(weekStart(f.from), { h: 12, from: 0, to: 24, rows: f.rows, color: f.color, paint: 1 }) + f.rows.map((r, i) => '<div class="f-r">' + days(r.d, i) + '<div class="f-t"><input type="time" class="input" data-r="' + i + '" data-f="s" value="' + r.s + '" aria-label="' + Lx('Başlangıç', 'Start') + '"><span>–</span><input type="time" class="input" data-r="' + i + '" data-f="e" value="' + r.e + '" aria-label="' + Lx('Bitiş', 'End') + '">' + (mm26(r.e) <= mm26(r.s) ? '<small>' + Lx('ertesi gün', 'next day') + '</small>' : '') + (f.rows.length > 1 ? '<button class="icon-btn" data-act="f26-rd" data-r="' + i + '" aria-label="' + tr('Sil') + '">' + icon('trash', 'sm') + '</button>' : '') + '</div></div>').join('') + '<button class="link" data-act="f26-ra">+ ' + Lx('Bir aralık daha', 'Another range') + '</button>') +
    '<div class="set-sub">' + Lx('Ne kadar sürsün?', 'For how long?') + '</div><div class="chips">' + FT26.map(t => '<button class="chip ' + (f.pk === t[0] ? 'on' : '') + '" data-act="f26-pk" data-v="' + t[0] + '">' + Lx(t[1], t[2]) + '</button>').join('') + '</div><div class="f-t dt"><input type="date" class="input" data-f="from" value="' + f.from + '" aria-label="' + Lx('Başlangıç günü', 'From') + '"><span>–</span><input type="date" class="input" data-f="to" value="' + fEnd26(f) + '" aria-label="' + Lx('Bitiş günü', 'To') + '"></div>' +
    '<div class="f-x">' + [['every', Lx('İki haftada bir', 'Every other week'), f.every === 2], ['hol', Lx('Resmî tatilleri boş bırak', 'Skip public holidays'), f.hol], ['free', Lx('Dolu saatlerin üstüne yazma', 'Skip busy times'), f.free]].filter(x => !(f.allDay && x[0] === 'free')).map(x => '<div><span>' + x[1] + '</span><button class="switch ' + (x[2] ? 'on' : '') + '" data-act="f26-x" data-v="' + x[0] + '" aria-label="' + x[1] + '"></button></div>').join('') + '</div><div class="f-c">' + FC26.map(c => '<button class="' + (c === f.color ? 'on' : '') + '" data-act="f26-c" data-v="' + c + '" style="background:' + c + '" aria-label="' + Lx('Renk', 'Color') + '"></button>').join('') + '</div>' +
    '<p class="f-s">' + (P.bad ? Lx('Bitiş günü başlangıçtan sonra olmalı', 'End must be after start') : !P.days ? Lx('Seçtiğin günlerde doldurulacak yer yok', 'Nothing to fill') : '<b>' + Lx(P.days + ' gün' + (P.mins ? ', ' + Math.round(P.mins / 6) / 10 + ' saat' : '') + ' dolacak', P.days + ' days' + (P.mins ? ', ' + Math.round(P.mins / 6) / 10 + ' h' : '')).replace('.', isEn() ? '.' : ',') + '</b>' + (P.hit ? ' ' + (f.free ? Lx(P.hit + ' dolu gün atlandı.', P.hit + ' busy days skipped.') : Lx(P.hit + ' günde başka bir şeyle çakışıyor.', P.hit + ' overlaps.')) : '')) + '</p>';
  const foot = '<div class="sheet-foot"><button class="btn primary" data-act="f26-go"' + (P.days ? '' : ' disabled') + '>' + (f.id ? Lx('Değişikliği kaydet', 'Save changes') : Lx('Takvimi doldur', 'Fill calendar')) + '</button></div>';
  openSheet(sheetHead(f.id ? Lx('Aralığı düzenle', 'Edit range') : Lx('Aralık doldur', 'Fill a range')) + '<div class="sheet-body f26">' + h + '</div>' + foot); if (y) { const b = $('#sheetRoot .f26'), q = y.split('|'); if (b) { b.closest('.sheet').scrollTop = +q[0]; b.scrollTop = +q[1]; } }
}
async function fill26Go() {
  const f = F26; if (!f) return; f.title = (($('#f26T') || {}).value || '').trim(); if (!f.title) { const i = $('#f26T'); if (i) { i.classList.add('err'); i.focus(); i.scrollIntoView({ block: 'center' }); } return toast(Lx('Bir ad yaz, ör. İş', 'Give it a name')); }
  const P = fPlan26(f); if (!P.days) return; const old = f.id ? list('event').filter(e => e.grp === f.id) : [], grp = f.id || uid(), src = clone(f); delete src.id; const neu = P.out.map(o => ({ id: uid(), type: 'event', title: f.title, date: o.D[0], allDay: f.allDay, start: o.s, end: o.e, notes: '', color: f.color, remind: [], grp, fsrc: src, rec: o.D.length > 1 ? { mode: 'cal', every: f.every, unit: 'week', wdays: o.wd, mday: null, until: o.D[o.D.length - 1] } : null, exdates: o.ex }));
  for (const e of neu) await save(e, { silent: true }); for (const e of old) { e.deleted = true; await save(e, { silent: true }); }
  F26 = null; S.calSel = neu.map(e => e.date).sort()[0]; S.calMonth = S.calSel.slice(0, 7); closeSheet(); if (S.tab !== 'agenda') navTo('agenda'); flow26('week'); open26('week'); render();
  toast(Lx(f.title + ': ' + P.days + ' gün doldu', f.title + ': ' + P.days + ' days filled'), { label: tr('Geri al'), fn: async () => { for (const e of neu) { e.deleted = true; await save(e, { silent: true }); } for (const e of old) { e.deleted = false; await save(e, { silent: true }); } render(); } });
}
const f26Sync = () => { const i = $('#f26T'); if (F26 && i) F26.title = i.value; };
const f26Do = fn => el => { f26Sync(); fn(el); fill26Draw(true); };
Object.assign(ACTIONS, {
  'fill26': () => fill26Open(), 'f26-new': () => fill26New(), 'f26-ed': el => fill26New(el.dataset.id), 'f26-go': () => fill26Go(),
  'f26-p': f26Do(el => { const p = FP26.find(x => x[0] === el.dataset.v); F26.title = Lx(p[1], p[2]); if (p[3]) { F26.allDay = false; F26.rows = p[3].map(r => ({ d: r[0].slice(), s: r[1], e: r[2] })); } else { F26.allDay = true; F26.days = [0, 1, 2, 3, 4, 5, 6]; F26.pk = '1'; } }),
  'f26-ad': f26Do(el => { F26.allDay = !!el.dataset.v; }), 'f26-pk': f26Do(el => { if (el.dataset.v === 'x') F26.to = fEnd26(F26); F26.pk = el.dataset.v; }), 'f26-c': f26Do(el => { F26.color = el.dataset.v; }),
  'f26-d': f26Do(el => { const D = +el.dataset.r < 0 ? F26.days : F26.rows[+el.dataset.r].d, j = +el.dataset.j, i = D.indexOf(j); if (i >= 0) D.splice(i, 1); else D.push(j); D.sort(); }),
  'f26-rd': f26Do(el => { F26.rows.splice(+el.dataset.r, 1); }), 'f26-ra': f26Do(() => { F26.rows.push({ d: [5], s: '10:00', e: '14:00' }); }),
  'f26-x': f26Do(el => { const v = el.dataset.v; if (v === 'every') F26.every = F26.every === 2 ? 1 : 2; else F26[v] = !F26[v]; }),
  'f26-rm': async el => { const g = list('event').filter(e => e.grp === el.dataset.id); for (const e of g) { e.deleted = true; await save(e, { silent: true }); } closeSheet(); render(); toast(Lx(g[0].title + ' takvimden kalktı', g[0].title + ' removed'), { label: tr('Geri al'), fn: async () => { for (const e of g) { e.deleted = false; await save(e, { silent: true }); } render(); } }); },
  'f26-ext': async el => { fill26New(el.dataset.id); const f = F26; f.to = addDays(fEnd26(f), 28); f.pk = 'x'; fill26Draw(); return fill26Go(); }
});
document.addEventListener('change', e => { const t = e.target; if (!F26 || !t.dataset || !t.dataset.f || !t.closest('.f26')) return; f26Sync(); const f = t.dataset.f; if (f === 's' || f === 'e') { if (t.value) F26.rows[+t.dataset.r][f] = t.value; } else if (f === 'from') { if (t.value) F26.from = t.value; } else if (t.value) { F26.to = t.value; F26.pk = 'x'; } fill26Draw(true); });
(function () { // tabloda sürükleyerek boya
  let p = null; const at = e => { const g = $('.wg26.pt'); if (!g) return null; const c = [...g.querySelectorAll('.wg-d')], y = Math.max(0, Math.min(23, Math.floor((e.clientY - g.getBoundingClientRect().top) / 12))); let i = c.findIndex(x => { const r = x.getBoundingClientRect(); return e.clientX >= r.left && e.clientX < r.right; }); if (i < 0) i = e.clientX < c[0].getBoundingClientRect().left ? 0 : 6; return [i, y]; };
  const box = () => { const g = $('.wg26.pt'); if (!g || !p) return; g.querySelectorAll('.wg-s').forEach(x => x.remove()); const [a, b] = [Math.min(p.a[0], p.b[0]), Math.max(p.a[0], p.b[0])], [s, e] = [Math.min(p.a[1], p.b[1]), Math.max(p.a[1], p.b[1]) + 1]; g.querySelectorAll('.wg-d').forEach((c, i) => { if (i >= a && i <= b) c.insertAdjacentHTML('beforeend', '<b class="wg-s" style="top:' + s * 12 + 'px;height:' + (e - s) * 12 + 'px"></b>'); }); };
  document.addEventListener('pointerdown', e => { if (!F26 || !e.target.closest || !e.target.closest('.wg26.pt')) return; const a = at(e); if (!a) return; e.preventDefault(); p = { a, b: a }; box(); });
  document.addEventListener('pointermove', e => { if (!p) return; const b = at(e); if (b && (b[0] !== p.b[0] || b[1] !== p.b[1])) { p.b = b; box(); } });
  document.addEventListener('pointercancel', () => { p = null; const g = $('.wg26.pt'); if (g) g.querySelectorAll('.wg-s').forEach(x => x.remove()); });
  document.addEventListener('pointerup', () => { if (!p || !F26) { p = null; return; } const q = p; p = null; const a = Math.min(q.a[0], q.b[0]), b = Math.max(q.a[0], q.b[0]), s = Math.min(q.a[1], q.b[1]), e = Math.max(q.a[1], q.b[1]) + 1; f26Sync(); const r = { d: Array.from({ length: b - a + 1 }, (_, i) => a + i), s: pad(s) + ':00', e: e >= 24 ? '23:59' : pad(e) + ':00' }; if (!F26.pt) { F26.rows = [r]; F26.pt = 1; } else F26.rows.push(r); fill26Draw(true); });
})();

/* ===================== 8) Güncellemeyle bir kez sıfırlama (Gürkan istedi: "güncelleme sonrası da veri olmasın içinde") =====================
   Önce tam yedek; yedek alınamazsa hiçbir şey silinmez. 14 gün boyunca Bugün'deki karttan ya da Ayarlar'dan geri alınır. */
NEW_FLAGS.g72 = 1; NEW_FLAGS.g72reset = 1;
const r26Info = () => { try { const r = JSON.parse(lsGet('pusula.r720', 'null')); return r && Date.now() < r.until ? r : null; } catch (e) { return null; } };
let r26Busy = 0;
async function r26Reset() {
  const st = settings(); if (st.g72reset || r26Busy) return true; if (!migReady() || !st.g71) return false; r26Busy = 1;
  try {
    const gone = r21Gone();
    if (gone.length) { const data = backupData(); data.label = Lx('7.2 güncellemesi öncesi', 'Before 7.2'); try { await DB.setMeta('snap:r720', data); const chk = await DB.getMeta('snap:r720'); if (!chk) throw new Error('yedek okunamadı'); lsSet('pusula.r720', JSON.stringify({ at: Date.now(), n: gone.length, until: Date.now() + 14 * 86400000 })); lsSet('pusula.r720dis', ''); } catch (e) { console.warn('r720 yedek', e); return true; } }
    const now = Date.now(), put = [];
    for (const it of gone) { const o = { id: it.id, type: it.type, deleted: true, created: it.created || now, updated: now, _dd: 1 }; if (it.type === 'tooldata') o.key = it.key; if (it.type === 'tag' && it.scope) o.scope = it.scope; if (it.gev) o.gev = it.gev; S.items.set(o.id, o); put.push(o); }
    if (put.length) { await DB.putMany(put); if (typeof thumbCache !== 'undefined') thumbCache.clear(); }
    st.titles = {}; st.ironicKeep = {}; st.titleStyle = 'classic'; R19_SET.forEach(k => { delete st[k]; }); if (Array.isArray(st.custom) && st.custom.length) { st.custom = []; st.today = (st.today || []).filter(x => !String(x.k).startsWith('c:')); }
    st.gSalt = uid(); st.g72reset = 1; st.y24 = 1; await save(st, { silent: true }); S.noteColor = ''; S.noteArch = false; S.noteQuery = '';
    if (typeof Cal !== 'undefined' && Cal.ready()) Cal.flushRoutines().catch(() => {});
    Drive.schedule(300); setTimeout(() => Drive.flushNow(), 600); render();
  } finally { r26Busy = 0; }
  return true;
}
async function r26Restore() {
  const d = await DB.getMeta('snap:r720'); if (!d) return toast(Lx('Yedek bulunamadı', 'Backup not found')); await restoreSnapshot('r720');
  const st = settings(); ['g510reset', 'g70', 'g71', 'g72', 'g72reset', 'y24'].forEach(k => { st[k] = 1; }); st.nav5 = NAV24.slice(); if (!UI21[st.ui21]) st.ui21 = 'auto'; await save(st, { silent: true }); lsSet('pusula.r720dis', '1'); applyTheme(); render(); toast(Lx('Her şey güncelleme öncesine döndü', 'Everything is back'));
}
(function () {
  const go = async () => { if (!migReady()) return; const st = settings(); if (!st.g71) return; if (!st.g72) { st.g72 = 1; st.ui21 = 'auto'; await save(st, { silent: true }); applyTheme(); render(); } if (await r26Reset()) clearInterval(tm); };
  const tm = setInterval(go, 1300); setTimeout(go, 1500);
  setTimeout(async () => { try { const r = JSON.parse(lsGet('pusula.r720', 'null')); if (r && Date.now() >= r.until) { await DB.delMeta('snap:r720'); lsSet('pusula.r720', 'null'); } } catch (e) { /* sonra */ } }, 9500);
  const vt = viewToday; window.viewToday = function () {
    let h = vt.apply(this, arguments); const r = r26Info(), st = settings();
    if (!st.u26 && !UI21[st.ui21] && st.ui21 !== 'hafta' && today() < Y24) h = '<section class="card r21 y26"><b>' + Lx('Yeni arayüzünü seç', 'Pick your new look') + '</b><p>' + Lx('Dokun, hemen dene. Seçtiğin kalır; seçmezsen 1 Ocak’a kadar her gün biri gelir.', 'Tap to try. The one you pick stays.') + '</p>' + ui24Grid() + '</section>' + h;
    if (r && !lsGet('pusula.r720dis', '')) h = '<section class="card r21 r26"><b>' + Lx('Uygulama boş açıldı', 'A fresh start') + '</b><p>' + Lx('Eski ' + r.n + ' kaydın yedekte. 14 gün içinde geri alabilirsin.', r.n + ' records are backed up for 14 days.') + '</p><div><button class="btn" data-act="r26-back">' + Lx('Geri yükle', 'Restore') + '</button><button class="btn primary" data-act="r26-ok">' + Lx('Böyle kalsın', 'Keep it empty') + '</button></div></section>' + h;
    return h;
  };
  const vs = viewSettings; window.viewSettings = function () { const h = vs.apply(this, arguments), r = r26Info(); if (!r || lsGet('pusula.setSub', 'look') !== 'data' || (S.setQ || '').trim().length >= 2) return h; const t = document.createElement('template'); t.innerHTML = h; const s = t.content.querySelector('.s4'); if (!s) return h; s.insertAdjacentHTML('afterbegin', '<div class="set-row click" role="button" tabindex="0" data-act="r26-back"><div class="grow"><div>' + Lx('Güncelleme öncesine dön', 'Go back to before the update') + '</div><div class="sub">' + Lx(r.n + ' kayıt, ' + Math.max(1, Math.ceil((r.until - Date.now()) / 86400000)) + ' gün daha duracak', r.n + ' records') + '</div></div>' + icon('undo', 'sm') + '</div>'); return t.innerHTML; };
  Object.assign(ACTIONS, { 'r26-ok': () => { lsSet('pusula.r720dis', '1'); render(); toast(Lx('Yedek 14 gün Ayarlar, Google ve yedek altında', 'Backup stays in Settings for 14 days')); }, 'r26-back': () => { if (ask(Lx('Güncelleme öncesindeki kayıtların geri gelsin mi? Şimdi eklediklerin silinir.', 'Restore the backup? What you added since is replaced.'))) return r26Restore(); } });
})();
HIST.unshift(['7.2', 'Yapısı farklı beş arayüz (Klasör, Çekmece, Kumanda, Ekran, Kenar). Her sayfada sıralanabilir ikonlu kısayollar ve hızlı alan (işler, sayfanın alanları). Takvimde aralık doldurma ve saatli hafta. Uygulama bir kez boş açıldı, yedeği 14 gün duruyor.']);
NEW54.splice(0, NEW54.length,
  ['🎨', 'Arayüz', 'Beş ayrı yapı: Klasör, Çekmece, Kumanda, Ekran, Kenar. Dokunduğun kalır.'],
  ['⚡', 'Hızlı alan', 'İşler’de bekleyenleri sırayla bitir ya da ertele. Alanlar’da sayfanın bölümlerini oracıkta doldur.'],
  ['🔘', 'Kısayollar', 'Her sayfada simgeli kısayollar. Sırala düğmesiyle yerlerini değiştir, ekle, çıkar.'],
  ['📅', 'Aralık doldur', 'Ajanda’da saat, gün ve süre seç; takvim bir kerede dolsun. Düzenle, uzat ya da kaldır.'],
  ['🗓', 'Saatli hafta', 'Hafta görünümü artık saat tablosu. Boş saate dokununca etkinlik eklenir.']);
