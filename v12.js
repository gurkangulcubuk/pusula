/* PUSULA 5.3 — Pencere: günün sözü, günün fotoğrafı, tarihte bugün ve Aposto ayrı bir sayfada;
   5 yeni bölüm: günün aksiyonu, bir satır (günlük), gökyüzü (ay ve gün ışığı), zaman çizgisi, merak kutusu */

/* ===================== sekme ===================== */
Object.assign(TITLES, { pencere: { tr: ['Pencere', 'Dünyaya bakış'], en: ['Window', 'World view'] } });
TITLE_OPTS.pencere = { tr: [['Pencere', 'Gündem', 'Keşif'], ['Dünyaya bakış', 'Mahalle kahvesi', 'Günün gazetesi']], en: [['Window', 'Discover', 'Daily'], ['World view', 'Corner café', 'The daily paper']] };
TITLE_SUGGEST.pencere = { tr: TITLE_OPTS.pencere.tr[1], en: TITLE_OPTS.pencere.en[1] };
SEC_COL.pencere = ['#9BD36A', '#4D7C0F'];
ICONS.window = '<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M12 3v18M4 12h16"/>';
NAV_IC.pencere = 'window';
NAV5.splice(1, 0, 'pencere'); NAV5_DEF.splice(1, 0, 'pencere'); NAV_CAND.push('pencere'); NAME_KEYS.splice(1, 0, 'pencere');
Object.assign(NEW_FLAGS, { g53pen: 1 });
(function () { // bir kez: kendi alt menü düzeni olanlara Pencere'yi Bugün'ün yanına ekle
  const tick = async () => { if (!migReady()) return; clearInterval(tm); const st = settings(); if (st.g53pen) return; st.g53pen = 1; if (Array.isArray(st.nav5) && !st.nav5.includes('pencere')) { const i = st.nav5.indexOf('today'); st.nav5.splice(i < 0 ? 0 : i + 1, 0, 'pencere'); } await save(st, { silent: true }); render(); };
  const tm = setInterval(tick, 2500); setTimeout(tick, 2600);
})();
(function () {
  const vs = viewSettings;
  window.viewSettings = function () { return S.tab === 'pencere' ? viewPencere() : vs.apply(this, arguments); };
  const ey = v2Eye;
  window.v2Eye = function () { return S.tab === 'pencere' ? fmtLong(today()) : ey.apply(this, arguments); };
  const rn = render;
  window.render = function () {
    rn.apply(this, arguments);
    if (S.tab === 'pencere') { const t = T('pencere'); $('#pageTitle').textContent = t; $('#pageTitle').classList.toggle('long', t.length > 10); $('#fab').hidden = true; }
    const b = $('#tabbar .tab[data-k="pencere"]'); if (b && apoUnread() && !b.querySelector('.pen-dot')) b.insertAdjacentHTML('beforeend', '<i class="pen-dot"></i>');
  };
  const vm = viewMenu; // Pencere alt menüde değilse Menü'de "Altta olmayanlar"da görünsün
  window.viewMenu = function () {
    let h = vm.apply(this, arguments); if (navKeys().includes('pencere')) return h;
    const row = '<button class="m5-row" data-act="mn-go" data-k="pencere">' + icon('window', 'sm') + '<span class="m5-t u">' + esc(TL('pencere')) + '</span>' + icon('right', 'sm') + '</button>', hd = '<div class="m6-h">' + tr('Altta olmayanlar') + '</div>';
    return h.includes(hd) ? h.replace(hd, hd + row) : h.replace('<div class="m6">', '<div class="m6"><div class="m5-g">' + hd + row + '</div>');
  };
})();

/* ===================== Bugün'den taşınanlar ===================== */
(function () {
  const vt = viewToday;
  window.viewToday = function () {
    return vt.apply(this, arguments).replace(/<button class="vh-soz"[\s\S]*?<\/button>/, '').replace(/<section class="card otd">[\s\S]*?<\/section>/, '').replace(/<section class="card potd">[\s\S]*?<\/section>/, '');
  };
  const sheetOpen = () => $('#sheetRoot').classList.contains('open');
  const after = (f, k) => async function () { const b4 = lsGet(k, ''), r = await f.apply(this, arguments); if (S.tab === 'pencere' && !sheetOpen() && lsGet(k, '') !== b4) bgRender(); return r; }; // yalnız yeni veri gelince
  window.otdFetch = after(otdFetch, 'pusula.otd'); window.potdFetch = after(potdFetch, 'pusula.potd');
  ACTIONS['soz-next'] = () => { sozOff++; const s = soz(sozOff); $$('.vh-soz,.pen-soz').forEach(el => { el.querySelector('q').textContent = s[0]; el.querySelector('span').textContent = '— ' + s[1]; }); };
})();

/* ===================== bölümler ve düzen ===================== */
const PEN_SEC = {
  apo: ['Aposto', 'Aposto'], act: ['Günün aksiyonu', 'Action of the day'], soz: ['Günün sözü', 'Quote of the day'], potd: ['Günün fotoğrafı', 'Picture of the day'],
  otd: ['Tarihte bugün', 'On this day'], line: ['Bir satır', 'One line a day'], sky: ['Gökyüzü', 'Sky'], time: ['Zaman çizgisi', 'Timeline'], wiki: ['Merak kutusu', 'Curiosity box']
};
const PEN_DEF = ['apo', 'act', 'soz', 'potd', 'otd', 'line', 'sky', 'time', 'wiki'];
const PEN_KEY = { soz: 'proverb', otd: 'otd', potd: 'potd' }; // bu üçü eski anahtarlarını kullanır
function penCfg() { const st = settings(); return Object.assign({ order: PEN_DEF.slice(), off: {}, apo: 'aposto.com', apoNotify: true }, st.pen || {}); }
function penOrder() { const o = penCfg().order.filter(k => PEN_SEC[k]); PEN_DEF.forEach(k => { if (!o.includes(k)) o.push(k); }); return o; }
function penOn(k) { const st = settings(); return PEN_KEY[k] ? st[PEN_KEY[k]] !== false : !penCfg().off[k]; }
async function penPut(fn) { const st = settings(), c = penCfg(); fn(c, st); st.pen = c; await saveSettings(); }
const penHead = (k, extra) => '<div class="otd-h"><b>' + Lx(PEN_SEC[k][0], PEN_SEC[k][1]) + '</b>' + (extra || '') + '</div>';

function viewPencere() {
  const parts = penOrder().filter(penOn).map(k => { try { return (PEN_VIEW[k] || (() => ''))(); } catch (e) { console.warn(k, e); return ''; } }).filter(Boolean);
  return '<div class="pen">' + (parts.length ? parts.join('') : '<div class="empty">' + Lx('Tüm bölümler kapalı', 'All sections are off') + '</div>') +
    '<button class="link pen-edit" data-act="pen-edit">' + icon('settings', 'sm') + ' ' + Lx('Bölümleri düzenle', 'Edit sections') + '</button></div>';
}
function penEdit() {
  const o = penOrder(), c = penCfg();
  const rows = o.map((k, i) => '<div class="set-row"><div class="grow">' + Lx(PEN_SEC[k][0], PEN_SEC[k][1]) + '</div><div class="order-btns"><button class="icon-btn" data-act="pen-mv" data-i="' + i + '" data-dir="-1"' + (i ? '' : ' disabled') + ' aria-label="Yukarı">' + icon('up', 'sm') + '</button><button class="icon-btn" data-act="pen-mv" data-i="' + i + '" data-dir="1"' + (i < o.length - 1 ? '' : ' disabled') + ' aria-label="Aşağı">' + icon('down', 'sm') + '</button></div><button class="switch ' + (penOn(k) ? 'on' : '') + '" data-act="pen-tg" data-k="' + k + '" aria-label="Aç/kapat"></button></div>').join('');
  openSheet(sheetHead(Lx('Ufuk bölümleri', 'Horizon sections')) + '<div class="sheet-body">' + rows +
    '<div class="set-sub">Aposto</div><div class="set-row"><div class="grow"><div>' + Lx('Gönderen', 'Sender') + '</div><div class="sub">' + Lx('Gmail’de bu adresten gelen bültenler gösterilir', 'Newsletters from this address in Gmail') + '</div></div><input class="input slim" id="penApo" style="max-width:150px" value="' + esc(c.apo) + '" autocomplete="off" autocapitalize="off" enterkeyhint="done"></div>' +
    '<div class="set-row"><div class="grow"><div>' + Lx('Yeni bülten bildirimi', 'New issue notification') + '</div><div class="sub">' + apoNotifyHow() + '</div></div><button class="switch ' + (c.apoNotify ? 'on' : '') + '" data-act="pen-apo-ntf" aria-label="Aç/kapat"></button></div>' +
    '</div>', { onClose: () => setTimeout(render, 0) });
}
Object.assign(ACTIONS, {
  'pen-edit': () => penEdit(),
  'pen-mv': async el => { const o = penOrder(), i = +el.dataset.i, j = i + +el.dataset.dir; if (j < 0 || j >= o.length) return; [o[i], o[j]] = [o[j], o[i]]; await penPut(c => { c.order = o; }); penEdit(); },
  'pen-tg': async el => { const k = el.dataset.k; if (PEN_KEY[k]) { const st = settings(); st[PEN_KEY[k]] = st[PEN_KEY[k]] === false; await saveSettings(); if (k === 'otd' && st.otd) otdFetch(); if (k === 'potd' && st.potd) potdFetch(); } else await penPut(c => { c.off = Object.assign({}, c.off); if (c.off[k]) delete c.off[k]; else c.off[k] = true; }); penEdit(); },
  'pen-apo-ntf': async () => { await penPut(c => { c.apoNotify = !c.apoNotify; }); if (typeof Bridge !== 'undefined') Bridge.syncState(); penEdit(); }
});
document.addEventListener('change', e => {
  if (e.target.id === 'penApo') { const v = e.target.value.trim().toLowerCase(); if (!/^[a-z0-9._@+-]{3,80}$/.test(v)) { toast(Lx('Geçerli bir adres ya da alan adı yaz (ör. aposto.com)', 'Enter an address or domain')); return; } penPut(c => { c.apo = v; }).then(() => { APO.reset(); if (typeof Bridge !== 'undefined') Bridge.syncState(); }); }
  if (e.target.id === 'penLine') lineSave(e.target.value);
});

/* ===================== 1) Aposto (Gmail'den) ===================== */
const APO = {
  busy: false, at: 0,
  data() { try { const c = JSON.parse(lsGet('pusula.apo', 'null')); if (c && c.q === apoQ()) return c; } catch (e) { /* yok */ } return null; },
  reset() { lsSet('pusula.apo', 'null'); lsSet('pusula.apoSeen', ''); this.at = 0; this.refresh(); }
};
const apoQ = () => 'from:(' + penCfg().apo + ')';
function apoUnread() { if (!penOn('apo')) return 0; const c = APO.data(); return c ? c.items.filter(x => x.unread).length : 0; }
function apoNotifyHow() {
  if (typeof Bridge !== 'undefined' && Bridge.pushOn()) return lsGet('pusula.bwatch', '') === '1' ? Lx('Uygulama kapalıyken de gelir (köprü)', 'Also when the app is closed (bridge)') : Lx('Köprü güncellenince uygulama kapalıyken de gelir; şimdilik uygulama açıkken', 'When the app is open; update the bridge for background');
  return Lx('Uygulama açıkken gelir; kapalıyken de gelmesi için Ayarlar › Google Drive › PUSULA köprüsü', 'While the app is open; link the bridge for background');
}
APO.refresh = async function (force) {
  if (typeof Mail === 'undefined' || !Mail.ready() || this.busy || !penOn('apo')) return;
  if (!force && Date.now() - this.at < 4 * 60000) return; this.busy = true; this.at = Date.now();
  try {
    const q = apoQ(), old = this.data(), have = new Map((old ? old.items : []).map(x => [x.id, x]));
    const r = await Mail.api('/messages?maxResults=8&q=' + encodeURIComponent(q + ' newer_than:60d')), ids = (r.messages || []).map(x => x.id);
    const ur = ids.length ? await Mail.api('/messages?maxResults=20&q=' + encodeURIComponent(q + ' newer_than:60d is:unread')) : {}, un = new Set((ur.messages || []).map(x => x.id));
    const items = [];
    for (const id of ids) {
      let x = have.get(id);
      if (!x) { const m = await Mail.meta(id); if (!m || !m.id) continue; x = { id: m.id, thread: m.thread, from: m.from.name || m.from.email, email: m.from.email, subject: m.subject, snippet: m.snippet, date: m.date }; }
      x.unread = un.has(id); items.push(x);
    }
    items.sort((a, b) => b.date - a.date);
    lsSet('pusula.apo', JSON.stringify({ q, at: Date.now(), items }));
    const seenRaw = lsGet('pusula.apoSeen', ''), seen = new Set(seenRaw ? seenRaw.split(',') : []);
    const fresh = seenRaw ? items.filter(x => !seen.has(x.id) && x.unread) : [];
    lsSet('pusula.apoSeen', items.map(x => x.id).concat([...seen]).filter((x, i, a) => x && a.indexOf(x) === i).slice(0, 40).join(','));
    if (fresh.length) apoNotify(fresh);
    if ((S.tab === 'pencere' || fresh.length) && !$('#sheetRoot').classList.contains('open')) bgRender();
  } catch (e) { console.warn('apo', e); }
  this.busy = false;
};
function apoNotify(fresh) {
  if (!penCfg().apoNotify) return; const m = fresh[0];
  if (typeof Bridge !== 'undefined' && Bridge.pushOn() && lsGet('pusula.bwatch', '') === '1') { if (!document.hidden) toast('📰 ' + m.from + ' · ' + (m.subject || ''), { label: tr('Aç'), fn: () => apoOpen(m.id) }, 8000); return; } // arka plan bildirimini köprü yolladı
  if (document.hidden && 'Notification' in window && Notification.permission === 'granted' && navigator.serviceWorker) {
    navigator.serviceWorker.getRegistration().then(reg => reg && reg.showNotification('📰 ' + m.from, { body: m.subject || '', tag: 'mail-' + m.id, icon: 'icons/icon-192.png', badge: 'icons/icon-192.png', data: { mail: m.id } })).catch(() => {});
  } else if (!document.hidden) toast('📰 ' + m.from + ' · ' + (m.subject || ''), { label: tr('Aç'), fn: () => apoOpen(m.id) }, 8000);
}
async function apoOpen(id) {
  if (typeof Mail === 'undefined') return;
  const c = APO.data(), x = c && c.items.find(i => i.id === id);
  let m = gmFind(id);
  if (!m && x) m = { id: x.id, thread: x.thread, from: { name: x.from, email: x.email }, subject: x.subject, snippet: x.snippet, date: x.date, labels: x.unread ? ['UNREAD'] : [] };
  if (!m) { try { m = await Mail.meta(id); } catch (e) { return toast(tr('Açılamadı')); } }
  if (S.tab !== 'pencere') { S.tab = 'pencere'; window.scrollTo(0, 0); render(); }
  Mail.cur = m; openMail(id);
  if (x && x.unread) { x.unread = false; lsSet('pusula.apo', JSON.stringify(c)); }
}
ACTIONS['apo-open'] = el => apoOpen(el.dataset.id);
ACTIONS['apo-refresh'] = () => { APO.refresh(true); toast(Lx('Bakılıyor…', 'Checking…')); };
ACTIONS['apo-gmail'] = () => navTo('mail');
/* bildirimden açılan mail Aposto'dansa Pencere'de açılsın */
(function () {
  const go = gmOpenFromNotice;
  window.gmOpenFromNotice = async function (id) {
    const c = APO.data(); if (id && c && c.items.some(x => x.id === id)) return apoOpen(id);
    if (id && typeof Mail !== 'undefined' && Mail.ready() && !gmFind(id)) { try { const m = await Mail.meta(id), a = penCfg().apo; if (m && m.from && m.from.email && (m.from.email === a || m.from.email.endsWith('@' + a) || m.from.email.endsWith('.' + a))) { Mail.top = [m].concat(Mail.top || []); return apoOpen(id); } } catch (e) { /* olağan yol */ } }
    return go.apply(this, arguments);
  };
})();
function apoView() {
  const head = (x) => penHead('apo', x);
  if (typeof Mail === 'undefined' || !Mail.on()) return '<section class="card pen-c apo">' + head() + '<p class="muted sm">' + Lx('Aposto bültenleri Gmail’ine geldikçe burada görünür ve bildirim gelir. Önce Posta’dan Gmail’i bağla.', 'Aposto issues from Gmail show up here. Connect Gmail in Mail first.') + '</p><button class="btn" data-act="apo-gmail">' + icon('mail', 'sm') + ' <span>' + Lx('Gmail’i bağla', 'Connect Gmail') + '</span></button></section>';
  const c = APO.data(); if (!c || Date.now() - c.at > 4 * 60000) setTimeout(() => APO.refresh(), 0);
  const items = c ? c.items : [], when = d => { const t = new Date(d), ds = t.getFullYear() + '-' + pad(t.getMonth() + 1) + '-' + pad(t.getDate()); return (ds === today() ? Lx('Bugün', 'Today') : ds === addDays(today(), -1) ? Lx('Dün', 'Yesterday') : fmtShort(ds)) + ' ' + pad(t.getHours()) + ':' + pad(t.getMinutes()); };
  const ref = '<button class="icon-btn" data-act="apo-refresh" aria-label="' + esc(Lx('Yenile', 'Refresh')) + '">' + icon('sync', 'sm') + '</button>';
  if (!c) return '<section class="card pen-c apo">' + head(ref) + '<p class="muted sm">' + (Mail.ready() ? Lx('Bakılıyor…', 'Checking…') : Lx('Gmail’e bağlanınca yüklenecek', 'Loads when Gmail is reachable')) + '</p></section>';
  if (!items.length) return '<section class="card pen-c apo">' + head(ref) + '<p class="muted sm">' + Lx('Son 60 günde “' + esc(penCfg().apo) + '” adresinden bülten yok. Abone olduğun adresten ilk bülten gelince burada görünür ve bildirim gelir.', 'No issues from this sender yet.') + '</p></section>';
  const [top, ...rest] = items;
  return '<section class="card pen-c apo">' + head(ref) +
    '<button class="apo-top' + (top.unread ? ' new' : '') + '" data-act="apo-open" data-id="' + esc(top.id) + '"><span class="apo-meta">' + (top.unread ? '<i></i>' : '') + esc(when(top.date)) + '</span><b class="u">' + esc(top.subject || tr('(konusuz)')) + '</b><span class="apo-sn">' + esc((top.snippet || '').slice(0, 180)) + '</span></button>' +
    rest.slice(0, 4).map(x => '<button class="apo-row' + (x.unread ? ' new' : '') + '" data-act="apo-open" data-id="' + esc(x.id) + '">' + (x.unread ? '<i></i>' : '') + '<span class="u">' + esc(x.subject || tr('(konusuz)')) + '</span><small>' + esc(when(x.date)) + '</small></button>').join('') + '</section>';
}
setInterval(() => { if (!document.hidden || ('Notification' in window && Notification.permission === 'granted')) APO.refresh(); }, 5 * 60000);
document.addEventListener('visibilitychange', () => { if (!document.hidden) setTimeout(() => APO.refresh(), 1500); });
window.addEventListener('load', () => setTimeout(() => APO.refresh(), 6000));

/* ===================== 2) Günün aksiyonu ===================== */
const AKSIYON = [
  ['Birine teşekkür mesajı at.', 'Send someone a thank-you message.'], ['10 dakika yürüyüşe çık.', 'Take a 10-minute walk.'], ['Şimdi bir bardak su iç.', 'Drink a glass of water, now.'],
  ['Telefonunu bir saat sessize al.', 'Silence your phone for an hour.'], ['Uzun zamandır aramadığın birini ara.', 'Call someone you haven’t called in a while.'], ['Masanı 5 dakikada topla.', 'Tidy your desk in 5 minutes.'],
  ['Ertelediğin küçük bir işi bitir.', 'Finish one small thing you’ve been putting off.'], ['Yeni bir kelime öğren, bir cümlede kullan.', 'Learn a new word and use it in a sentence.'], ['20 sayfa kitap oku.', 'Read 20 pages of a book.'],
  ['Gün batımını izle.', 'Watch the sunset.'], ['İki dakika yalnızca nefesine odaklan.', 'Focus only on your breath for two minutes.'], ['Bir arkadaşına içten bir iltifat et.', 'Give a friend a sincere compliment.'],
  ['İhtiyacın olmayan bir e-posta listesinden çık.', 'Unsubscribe from one list you don’t need.'], ['Bugün asansör yerine merdiveni kullan.', 'Take the stairs instead of the lift today.'], ['Kullanmadığın bir eşyayı bağışla.', 'Donate one thing you don’t use.'],
  ['Yarının en önemli üç işini yaz.', 'Write down tomorrow’s three most important tasks.'], ['Akşam yemeğini ekransız ye.', 'Eat dinner without a screen.'], ['Bir bitkiyi sula ya da yeni bir bitki edin.', 'Water a plant, or get a new one.'],
  ['Galerinden 20 gereksiz fotoğrafı sil.', 'Delete 20 unneeded photos.'], ['5 dakika esneme hareketi yap.', 'Stretch for 5 minutes.'], ['Ailenden birine sesli mesaj bırak.', 'Leave a voice message for a family member.'],
  ['Bugün öğrendiğin bir şeyi birine anlat.', 'Tell someone something you learned today.'], ['Yatmadan yarım saat önce ekranları kapat.', 'No screens half an hour before bed.'], ['Pencereyi aç, 5 dakika temiz hava al.', 'Open a window and get 5 minutes of fresh air.'],
  ['Gelen kutundan 10 maili temizle.', 'Clear 10 emails from your inbox.'], ['Hiç dinlemediğin türden bir şarkı dinle.', 'Listen to a song from a genre you never play.'], ['Bir çay ya da kahve demle, acele etmeden iç.', 'Brew a tea or coffee and drink it slowly.'],
  ['Bugün tanımadığın birine gülümse.', 'Smile at a stranger today.'], ['Bu haftanın güzel bir anını not al.', 'Write down a good moment from this week.'], ['Bir sorunu yaz, altına üç olası çözüm ekle.', 'Write down a problem and three possible solutions.'],
  ['Çantanı ya da cüzdanını düzenle.', 'Tidy your bag.'], ['10 şınav ya da 20 çömelme yap.', 'Do 10 push-ups or 20 squats.'], ['Eski bir fotoğrafını bul, hikâyesini birine anlat.', 'Find an old photo and tell someone its story.'],
  ['Merak ettiğin bir konuda 10 dakika oku.', 'Read for 10 minutes about something you’re curious about.'], ['Bugünü şikâyet etmeden geçir.', 'Go the whole day without complaining.'], ['Bu haftanın yemeklerini planla.', 'Plan this week’s meals.'],
  ['Normalde araçla gittiğin bir yere yürü.', 'Walk somewhere you’d normally drive.'], ['Birine el yazısıyla not bırak.', 'Leave someone a handwritten note.'], ['Bugün gereksiz bir harcamadan vazgeç.', 'Skip one unnecessary purchase today.'],
  ['Bugün bir şeyi ilk kez dene.', 'Try something for the first time today.']
];
const dayNo = d => { const p = parseYmd(d); return Math.round((p - new Date(p.getFullYear(), 0, 0)) / 86400000); };
function aksiyon() { const t0 = today(), off = +lsGet('pusula.aksOff.' + t0, '0') || 0; return AKSIYON[(dayNo(t0) * 11 + parseYmd(t0).getFullYear() + off) % AKSIYON.length]; }
function aksLog() { return tdGet('pen.act', null) || { d: {} }; }
function aksStreak(log) { let n = 0, d = today(); if (!log.d[d]) d = addDays(d, -1); while (log.d[d]) { n++; d = addDays(d, -1); } return n; }
function actView() {
  const a = aksiyon(), log = aksLog(), done = log.d[today()], n = aksStreak(log), txt = Lx(a[0], a[1]);
  return '<section class="card pen-c act' + (done ? ' done' : '') + '">' + penHead('act', n > 1 ? '<span class="muted sm">🔥 ' + Lx(n + ' gün', n + ' days') + '</span>' : '') +
    '<p class="act-t">' + esc(done && typeof done === 'string' ? done : txt) + '</p><div class="pen-b">' +
    '<button class="btn' + (done ? ' on' : ' primary') + '" data-act="act-done">' + icon('check', 'sm') + ' <span>' + (done ? Lx('Yapıldı', 'Done') : Lx('Yaptım', 'Did it')) + '</span></button>' +
    (done ? '' : '<button class="btn" data-act="act-next" aria-label="' + esc(Lx('Başka', 'Another')) + '">' + icon('repeat', 'sm') + '</button><button class="btn" data-act="act-task">' + icon('task', 'sm') + ' <span>' + Lx('Göreve ekle', 'Add as task') + '</span></button>') + '</div></section>';
}
Object.assign(ACTIONS, {
  'act-done': () => { const log = aksLog(), t0 = today(); log.d = Object.assign({}, log.d); if (log.d[t0]) delete log.d[t0]; else { const a = aksiyon(); log.d[t0] = Lx(a[0], a[1]); } const ks = Object.keys(log.d).sort(); if (ks.length > 400) ks.slice(0, ks.length - 400).forEach(k => delete log.d[k]); tdSet('pen.act', log); render(); if (log.d[t0]) { const n = aksStreak(log); toast(Lx('Aferin! ', 'Nice! ') + (n > 1 ? '🔥 ' + Lx(n + ' gündür her gün', n + ' days in a row') : '')); } },
  'act-next': () => { const k = 'pusula.aksOff.' + today(); lsSet(k, String((+lsGet(k, '0') || 0) + 1)); render(); },
  'act-task': async () => { const a = aksiyon(), it = { id: uid(), type: 'task', title: Lx(a[0], a[1]).replace(/\.$/, ''), notes: '', due: today(), time: null, priority: 0, repeat: 'none', rec: null, tags: [], done: false }; await save(it); if (typeof Cal !== 'undefined') Cal.upsertTask(it); toast(Lx('Bugünün görevlerine eklendi', 'Added to today’s tasks')); }
});

/* ===================== günün sözü, fotoğraf, tarihte bugün (Bugün'den taşındı) ===================== */
function sozView() { const s = soz(sozOff); return '<section class="card pen-c">' + penHead('soz') + '<button class="pen-soz" data-act="soz-next" title="' + esc(Lx('Başka bir söz', 'Another quote')) + '"><q>' + esc(s[0]) + '</q><span>— ' + esc(s[1]) + '</span></button></section>'; }
function potdView() { const h = potdCard(); return h ? h.replace('<section class="card potd">', '<section class="card pen-c potd">') : ''; }
function otdView() { const h = otdCard(); return h ? h.replace('<section class="card otd">', '<section class="card pen-c otd">') : ''; }

/* ===================== 3) Bir satır: her güne bir cümle, geçen yıl bugün ===================== */
const lineKey = d => 'pen.line.' + d;
function lineGet(d) { const v = tdGet(lineKey(d), ''); return typeof v === 'string' ? v : ''; }
function lineAll() { return [...S.items.values()].filter(it => it.type === 'tooldata' && !it.deleted && String(it.key).startsWith('pen.line.') && typeof it.v === 'string' && it.v.trim()).map(it => [it.key.slice(9), it.v]).sort((a, b) => b[0] < a[0] ? -1 : 1); }
function lineSave(v) { v = String(v || '').trim().slice(0, 240); if (v === lineGet(today())) return; tdSet(lineKey(today()), v); toast(v ? Lx('Kaydedildi', 'Saved') : Lx('Silindi', 'Cleared')); bgRender(); }
function lineView() {
  const t0 = today(), py = (parseYmd(t0).getFullYear() - 1) + t0.slice(4), pm = (() => { const p = parseYmd(t0); const d = new Date(p.getFullYear(), p.getMonth() - 1, p.getDate()); return d.getMonth() === (p.getMonth() + 11) % 12 ? d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()) : ''; })();
  const back = lineGet(py) ? [Lx('Geçen yıl bugün', 'A year ago today'), lineGet(py)] : pm && lineGet(pm) ? [Lx('Geçen ay bugün', 'A month ago today'), lineGet(pm)] : lineGet(addDays(t0, -7)) ? [Lx('Geçen hafta bugün', 'A week ago today'), lineGet(addDays(t0, -7))] : null;
  const n = lineAll().length;
  return '<section class="card pen-c line">' + penHead('line', n ? '<button class="link sm" data-act="line-all">' + Lx('Tümü · ' + n, 'All · ' + n) + '</button>' : '') +
    '<input class="input" id="penLine" maxlength="240" value="' + esc(lineGet(t0)) + '" placeholder="' + esc(Lx('Bugünden aklında kalan tek cümle…', 'One sentence about today…')) + '" autocomplete="off" enterkeyhint="done">' +
    (back ? '<p class="line-back"><b>' + back[0] + '</b> ' + esc(back[1]) + '</p>' : '<p class="muted sm line-back">' + Lx('Her gün bir satır; bir yıl sonra bugün, bugünü hatırlatır.', 'One line a day; a year from now it will remind you of today.') + '</p>') + '</section>';
}
ACTIONS['line-all'] = () => {
  const all = lineAll(); let y = '';
  openSheet(sheetHead(Lx('Bir satır', 'One line a day') + ' · ' + all.length) + '<div class="sheet-body">' + all.map(([d, v]) => { const yy = d.slice(0, 4), h = yy !== y ? '<div class="set-sub">' + yy + '</div>' : ''; y = yy; return h + '<div class="otd-row"><b class="line-d">' + esc(fmtShort(d)) + '</b><span>' + esc(v) + '</span></div>'; }).join('') + '</div>');
};
document.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target && e.target.id === 'penLine') { e.preventDefault(); e.target.blur(); } });

/* ===================== 4) Gökyüzü: ay evresi ve gün ışığı ===================== */
const SYN = 29.530588853, NEW0 = Date.UTC(2000, 0, 6, 18, 14);
function moonInfo(ms) {
  const age = (((ms - NEW0) / 86400000) % SYN + SYN) % SYN, ill = Math.round((1 - Math.cos(2 * Math.PI * age / SYN)) / 2 * 100);
  const P = [[1.85, '🌑', 'Yeni ay', 'New moon'], [5.54, '🌒', 'Hilal', 'Waxing crescent'], [9.23, '🌓', 'İlk dördün', 'First quarter'], [12.92, '🌔', 'Büyüyen ay', 'Waxing gibbous'], [16.61, '🌕', 'Dolunay', 'Full moon'], [20.3, '🌖', 'Küçülen ay', 'Waning gibbous'], [23.99, '🌗', 'Son dördün', 'Last quarter'], [27.68, '🌘', 'Hilal (küçülen)', 'Waning crescent'], [99, '🌑', 'Yeni ay', 'New moon']];
  const p = P.find(x => age < x[0]);
  const nextAt = target => { let d = target - age; if (d < 0.5) d += SYN; return new Date(ms + d * 86400000); };
  return { age, ill, em: p[1], name: Lx(p[2], p[3]), full: nextAt(SYN / 2), nw: nextAt(SYN) };
}
function sunTimes(ymd, lat, lon) { // NOAA/Almanac yaklaşık formülü, ±2 dk
  const p = parseYmd(ymd), N = dayNo(ymd), rad = Math.PI / 180, lngH = lon / 15, out = {};
  for (const [k, base] of [['rise', 6], ['set', 18]]) {
    const t = N + (base - lngH) / 24, M = 0.9856 * t - 3.289;
    let L = (M + 1.916 * Math.sin(M * rad) + 0.020 * Math.sin(2 * M * rad) + 282.634 + 720) % 360;
    let RA = (Math.atan(0.91764 * Math.tan(L * rad)) / rad + 720) % 360; RA = (RA + Math.floor(L / 90) * 90 - Math.floor(RA / 90) * 90) / 15;
    const sinD = 0.39782 * Math.sin(L * rad), cosD = Math.cos(Math.asin(sinD)), cosH = (Math.cos(90.833 * rad) - sinD * Math.sin(lat * rad)) / (cosD * Math.cos(lat * rad));
    if (cosH > 1 || cosH < -1) return null;
    const H = (k === 'rise' ? 360 - Math.acos(cosH) / rad : Math.acos(cosH) / rad) / 15, T = H + RA - 0.06571 * t - 6.622, UT = ((T - lngH) % 24 + 24) % 24;
    out[k] = new Date(Date.UTC(p.getFullYear(), p.getMonth(), p.getDate()) + UT * 3600000);
  }
  if (out.set < out.rise) out.set = new Date(+out.set + 86400000);
  return out;
}
const hm = d => pad(d.getHours()) + ':' + pad(d.getMinutes());
const dur = m => Math.floor(m / 60) + Lx(' sa ', ' h ') + (m % 60) + Lx(' dk', ' min');
function skyView() {
  const mo = moonInfo(Date.now()), L = settings().wxLoc, ds = d => d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
  const nextFull = mo.age > 14.2 && mo.age < 16.0 ? Lx('Bu gece dolunay', 'Full moon tonight') : Lx('Dolunay ≈ ', 'Full moon ≈ ') + fmtShort(ds(mo.full));
  let sun = '';
  if (L) {
    const t0 = today(), a = sunTimes(t0, L.lat, L.lon), b = sunTimes(addDays(t0, -1), L.lat, L.lon);
    if (a && b) {
      const len = Math.round((a.set - a.rise) / 60000), diff = len - Math.round((b.set - b.rise) / 60000), now = new Date();
      const left = now < a.rise ? Lx('Güneş ' + hm(a.rise) + '’de doğacak', 'Sunrise at ' + hm(a.rise)) : now < a.set ? Lx('Gün batımına ' + dur(Math.round((a.set - now) / 60000)), dur(Math.round((a.set - now) / 60000)) + ' to sunset') : Lx('Güneş battı', 'The sun has set');
      sun = '<div class="sky-r"><span class="sky-e">☀️</span><div><b>' + dur(len) + Lx(' gün ışığı', ' of daylight') + '</b><small>🌅 ' + hm(a.rise) + ' · 🌇 ' + hm(a.set) + ' · ' + (diff > 0 ? Lx('dünden ' + diff + ' dk uzun', diff + ' min longer than yesterday') : diff < 0 ? Lx('dünden ' + (-diff) + ' dk kısa', (-diff) + ' min shorter than yesterday') : Lx('dünle aynı', 'same as yesterday')) + '</small><small>' + left + '</small></div></div>';
    }
  } else sun = '<button class="link sm" data-act="wx-loc">' + Lx('Gün ışığı için konum ver', 'Add a location for daylight') + '</button>';
  return '<section class="card pen-c sky">' + penHead('sky') + '<div class="sky-r"><span class="sky-e">' + mo.em + '</span><div><b>' + mo.name + ' · %' + mo.ill + '</b><small>' + nextFull + ' · ' + Lx('Yeni ay ≈ ', 'New moon ≈ ') + fmtShort(ds(mo.nw)) + '</small></div></div>' + sun + '</section>';
}

/* ===================== 5) Zaman çizgisi ===================== */
const TATIL = [['01-01', 'Yılbaşı', 'New Year’s Day'], ['04-23', 'Ulusal Egemenlik ve Çocuk Bayramı', 'National Sovereignty and Children’s Day'], ['05-01', 'Emek ve Dayanışma Günü', 'Labour Day'], ['05-19', 'Atatürk’ü Anma, Gençlik ve Spor Bayramı', 'Youth and Sports Day'], ['07-15', 'Demokrasi ve Millî Birlik Günü', 'Democracy and National Unity Day'], ['08-30', 'Zafer Bayramı', 'Victory Day'], ['10-29', 'Cumhuriyet Bayramı', 'Republic Day']];
function timeView() {
  const now = new Date(), t0 = today(), p = parseYmd(t0), Y = p.getFullYear(), mins = now.getHours() * 60 + now.getMinutes();
  const wd = (p.getDay() + 6) % 7, mdays = new Date(Y, p.getMonth() + 1, 0).getDate(), ydays = new Date(Y, 1, 29).getMonth() === 1 ? 366 : 365, dn = dayNo(t0);
  const bars = [[Lx('Gün', 'Day'), mins / 1440], [Lx('Hafta', 'Week'), (wd * 1440 + mins) / 10080], [Lx('Ay', 'Month'), ((p.getDate() - 1) * 1440 + mins) / (mdays * 1440)], [String(Y), ((dn - 1) * 1440 + mins) / (ydays * 1440)]];
  let hol = null; for (let y = Y; y <= Y + 1 && !hol; y++) for (const h of TATIL) { const d = y + '-' + h[0]; if (d > t0) { hol = [d, h]; break; } }
  const hd = hol ? Math.round((parseYmd(hol[0]) - p) / 86400000) : 0;
  return '<section class="card pen-c time">' + penHead('time', '<span class="muted sm">' + Lx('Yılın ' + dn + '. günü', 'Day ' + dn + ' of the year') + '</span>') +
    bars.map(b => '<div class="tl-r"><span>' + b[0] + '</span><div class="tl-b"><i style="width:' + (b[1] * 100).toFixed(1) + '%"></i></div><b>%' + Math.floor(b[1] * 100) + '</b></div>').join('') +
    '<p class="muted sm tl-n">' + Lx('Yıl bitimine ' + (ydays - dn) + ' gün', (ydays - dn) + ' days left this year') + (hol ? ' · ' + Lx('Sonraki resmî tatil: ', 'Next public holiday: ') + esc(Lx(hol[1][1], hol[1][2])) + ' (' + fmtShort(hol[0]) + ', ' + Lx(hd + ' gün', hd + ' days') + ')' : '') + '</p></section>';
}

/* ===================== 6) Merak kutusu: rastgele Vikipedi maddesi ===================== */
const WIKI = { busy: false };
function wikiData() { try { return JSON.parse(lsGet('pusula.wiki', 'null')); } catch (e) { return null; } }
async function wikiFetch() {
  if (WIKI.busy) return; if (!navigator.onLine) return toast(Lx('İnternet gerekli', 'Internet needed'));
  WIKI.busy = true; render(); const L = isEn() ? 'en' : 'tr';
  for (let i = 0; i < 4; i++) {
    try {
      const r = await fetch('https://' + L + '.wikipedia.org/api/rest_v1/page/random/summary'); if (!r.ok) continue; const j = await r.json();
      if (j.type !== 'standard' || !j.extract || j.extract.length < 80) continue;
      lsSet('pusula.wiki', JSON.stringify({ t: j.title, x: j.extract, img: j.thumbnail ? j.thumbnail.source : '', u: ((j.content_urls || {}).mobile || {}).page || ((j.content_urls || {}).desktop || {}).page || '' }));
      break;
    } catch (e) { /* tekrar dene */ }
  }
  WIKI.busy = false; if (!wikiData()) toast(Lx('Şu an getirilemedi', 'Could not fetch now')); render();
}
function wikiView() {
  const d = wikiData(), btn = '<button class="btn" data-act="wiki-next"' + (WIKI.busy ? ' disabled' : '') + '>' + icon('dice', 'sm') + ' <span>' + (WIKI.busy ? Lx('Getiriliyor…', 'Fetching…') : d ? Lx('Başka', 'Another') : Lx('Rastgele bir madde getir', 'Fetch a random article')) + '</span></button>';
  if (!d) return '<section class="card pen-c wiki">' + penHead('wiki') + '<p class="muted sm">' + Lx('Vikipedi’den rastgele bir konu: hiç bilmediğin bir şey öğren.', 'A random topic from Wikipedia.') + '</p>' + btn + '</section>';
  return '<section class="card pen-c wiki">' + penHead('wiki') + '<div class="wk">' + (d.img ? '<img src="' + esc(d.img) + '" alt="" loading="lazy">' : '') + '<div><b>' + esc(d.t) + '</b><p>' + esc(d.x.length > 320 ? d.x.slice(0, 317) + '…' : d.x) + '</p></div></div><div class="pen-b">' + btn + (d.u ? '<a class="btn" href="' + esc(d.u) + '" target="_blank" rel="noopener">' + icon('open', 'sm') + ' <span>' + Lx('Devamı', 'Read more') + '</span></a>' : '') + '</div></section>';
}
ACTIONS['wiki-next'] = () => wikiFetch();

const PEN_VIEW = { apo: apoView, act: actView, soz: sozView, potd: potdView, otd: otdView, line: lineView, sky: skyView, time: timeView, wiki: wikiView };

/* ===================== ayarlar: tekrar eden anahtarlar Pencere'ye taşındı ===================== */
(function () {
  const vs = viewSettings;
  window.viewSettings = function () {
    let h = vs.apply(this, arguments); if (S.tab !== 'settings') return h;
    const drop = mark => { const i = h.indexOf(mark); if (i < 0) return; const s = h.lastIndexOf('<div class="set-row', i), e = h.indexOf('</button></div>', i); if (s >= 0 && e > i) h = h.slice(0, s) + h.slice(e + 15); };
    const had = h.includes('data-k="proverb"');
    drop('data-k="proverb"'); drop('data-act="v10-otd"'); drop('data-act="g11-sw" data-k="potd"');
    if (had) { const i = h.indexOf('<div class="set-sub">' + Lx('Bugün ekranında', 'On Today') + '</div>'); const row = '<div class="set-row click" data-act="pen-edit">' + icon('window') + '<div class="grow"><div>' + Lx('Ufuk bölümleri', 'Horizon sections') + '</div><div class="sub">' + Lx('Aposto, günün sözü, fotoğraf, tarihte bugün ve diğerleri', 'Aposto, quote, photo, on this day and more') + '</div></div></div>'; h = i >= 0 ? h.slice(0, i) + row + h.slice(i) : h.slice(0, -6) + row + '</div>'; }
    return h;
  };
})();

/* ===================== köprü: Aposto bildirimi uygulama kapalıyken de ===================== */
document.addEventListener('DOMContentLoaded', () => { // 5.4: setTimeout(0) bridge.js'ten önce çalışabiliyordu
  if (typeof Bridge === 'undefined') return;
  const pf = Bridge.prefs.bind(Bridge);
  Bridge.prefs = function () { const p = pf(), c = penCfg(); p.watch = c.apoNotify && penOn('apo') && typeof Mail !== 'undefined' && Mail.on() ? [c.apo] : []; return p; };
  const po = Bridge.post.bind(Bridge);
  Bridge.post = async function (path, body) { const j = await po(path, body); if (path === '/state') lsSet('pusula.bwatch', j && j.ver >= 2 ? '1' : ''); return j; };
});
