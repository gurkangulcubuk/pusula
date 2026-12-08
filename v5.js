'use strict';
/* PUSULA 4.2 (8 Aralık 22:22: "menü modern ama sade, varsayılan Calibri %90, renk paletlerini güncelle ve şaşırt,
   alt panelde tıklayınca büyümesin, alt panele tüm bölümler gelsin, ayarlarda düzgün ve esprili ad seçenekleri sürsün, şaşırt")
   1 Yeni paletler + "Güne göre" (saate göre kendiliğinden değişen tema) · 2 Calibri %90 varsayılan, başlıklar da aynı yazı tipiyle
   3 Bölüm rengi: tema rengi (varsayılan) ya da renkli · 4 Alt menü: bütün bölümler, eşit boy, açık olan büyümez
   5 Bölüm adları sayfası (normal + esprili, yenileri de var) · 6 Günün atasözü · 7 sade Menü */

/* ===================== 1: paletler ===================== */
const PAL5 = {
  gece: { tr: 'Gece yarısı', en: 'Midnight', dark: [['#0D0E14', '#15171F', '#1D2030', '#ECEDF5', '#A0A3B8', '#6B6E85', '#272A3A'], ['#8C8CFF', '#0D0E14']], light: [['#F5F5FA', '#FFFFFF', '#ECECF4', '#15161F', '#575A70', '#8D8FA3', '#DEDFEA'], ['#4F46E5', '#FFFFFF']] },
  okyanus: { tr: 'Okyanus', en: 'Ocean', dark: [['#071416', '#0D1D20', '#13272B', '#E6F4F2', '#97B3B0', '#64807D', '#1C3337'], ['#3DDCC1', '#04201B']], light: [['#EEF6F5', '#FFFFFF', '#E2EFED', '#0F1F1E', '#4E6664', '#829896', '#D2E3E0'], ['#0E7C6E', '#FFFFFF']] },
  zeytin: { tr: 'Zeytin', en: 'Olive', dark: [['#10120D', '#171A13', '#1F231A', '#EEF0E6', '#A5AA97', '#727762', '#2A2F23'], ['#C6DA6B', '#141708']], light: [['#F4F3EC', '#FFFFFF', '#EBE9DE', '#191B14', '#5B5F4E', '#8E917F', '#DDDACB'], ['#5B6E1E', '#FFFFFF']] },
  mercan: { tr: 'Mercan', en: 'Coral', dark: [['#140F0E', '#1D1615', '#271E1C', '#F7EEEC', '#BCA8A4', '#877370', '#342825'], ['#FF7A59', '#1F0D07']], light: [['#FBF5F2', '#FFFFFF', '#F4EAE5', '#1E1513', '#6A5753', '#9B8885', '#EADBD5'], ['#D9482B', '#FFFFFF']] },
  gunbatimi: { tr: 'Gün batımı', en: 'Sunset', dark: [['#1A0F16', '#24151F', '#2E1B28', '#FBEFF3', '#C3A5B2', '#8E717E', '#3A2433'], ['#FF8A5B', '#250D05']], light: [['#FFF6F1', '#FFFFFF', '#FBEAE2', '#24141C', '#6E5560', '#A08893', '#F1DDD3'], ['#E0533D', '#FFFFFF']] },
  ametist: { tr: 'Ametist', en: 'Amethyst', dark: [['#121019', '#1A1724', '#221E2F', '#F0ECF8', '#ABA3C0', '#77708C', '#2D283C'], ['#C8A2FF', '#1A0F2E']], light: [['#F7F4FB', '#FFFFFF', '#EEE9F6', '#1B1724', '#5F5870', '#918AA3', '#E2DBEE'], ['#7C4DDB', '#FFFFFF']] },
  kagit: { tr: 'Kâğıt', en: 'Paper', dark: [['#161514', '#1E1D1B', '#272523', '#EDEBE6', '#A8A49D', '#75726C', '#302E2B'], ['#EDEBE6', '#161514']], light: [['#FAF8F3', '#FFFFFF', '#F1EEE6', '#1A1A1A', '#5E5B55', '#8F8B83', '#E5E1D7'], ['#1A1A1A', '#FFFFFF']] }
};
/* Güne göre: sabah okyanus, öğlen zeytin, akşamüstü gün batımı, gece gece yarısı */
const ZAMAN = h => h >= 6 && h < 11 ? 'okyanus' : h >= 11 && h < 17 ? 'zeytin' : h >= 17 && h < 21 ? 'gunbatimi' : 'gece';
Object.keys(PAL5).forEach(id => { THEMES[id] = { tr: PAL5[id].tr, en: PAL5[id].en, light: { a: PAL5[id].light[1] }, dark: { a: PAL5[id].dark[1] } }; });
THEMES.zaman = { tr: 'Güne göre', en: 'Time of day', light: { a: ['#0E7C6E', '#FFFFFF'] }, dark: { a: ['#3DDCC1', '#04201B'] } };
const PAL5_ORDER = ['zaman', 'gece', 'okyanus', 'zeytin', 'mercan', 'gunbatimi', 'ametist', 'kagit', 'pusula', 'notr'];
(function () {
  const orig = themePalette;
  window.themePalette = function (id, mode, tone) {
    if (id === 'zaman') id = ZAMAN(new Date().getHours());
    const p = PAL5[id]; if (p) return { c: p[mode][0].slice(), a: p[mode][1] };
    return orig(id, mode, tone);
  };
  let lastZ = ZAMAN(new Date().getHours());
  setInterval(() => { const z = ZAMAN(new Date().getHours()); if (z !== lastZ) { lastZ = z; if (settings().themeId === 'zaman') applyTheme(); } }, 300000);
})();

/* ===================== 2-3: yazı tipi, başlık, bölüm rengi ===================== */
Object.assign(LOOK_DEFAULTS, { font: 'carlito', fs: 0.9, themeId: 'zaman' });
Object.assign(DEFAULT_SETTINGS, { font: 'carlito', fs: 0.9, themeId: 'zaman' });
(function () {
  const orig = v2Sec;
  window.v2Sec = function () {
    const st = settings(), r = document.documentElement;
    r.dataset.head = st.headFont === 'serif' ? 'serif' : 'same';
    if (st.secMode === 'color') { delete r.dataset.sec; return orig(); }
    const a = currentAccent(), dark = currentTheme() === 'dark';
    r.style.setProperty('--sec', a[0]); r.style.setProperty('--sec-ink', a[1]); r.style.setProperty('--sec-soft', hexA(a[0], dark ? 0.16 : 0.11));
    r.dataset.sec = 'theme';
  };
})();
function s5LookRows(st, sg) {
  return '<div class="set-sub">' + tr('Yazı tipi') + '</div>' + sg('font', [['carlito', 'Calibri'], ['plex', 'Plex'], ['source', 'Source']], st.font || 'carlito') +
    '<div class="set-sub">' + tr('Başlıklar') + '</div>' + sg('headFont', [['same', 'Yazı tipiyle aynı'], ['serif', 'Serif']], st.headFont === 'serif' ? 'serif' : 'same') +
    '<div class="set-sub">' + tr('Bölüm renkleri') + '</div>' + sg('secMode', [['theme', 'Tema rengi'], ['color', 'Her bölüm ayrı renk']], st.secMode === 'color' ? 'color' : 'theme');
}

/* ===================== 4: alt menü ===================== */
const NAV5 = ['today', 'agenda', 'money', 'plan', 'info', 'mail', 'tools', 'menu'];
const NAV5_DEF = ['today', 'agenda', 'money', 'plan', 'info', 'mail', 'tools', 'menu'];
function navAvail(k) { return NAV5.includes(k) && (k !== 'mail' || typeof Mail !== 'undefined') && (k !== 'plan' || planSubs().length) && (k !== 'info' || infoSubs().length); }
window.navKeys = function () {
  const n = settings().nav5; const v = (Array.isArray(n) ? n : NAV5_DEF).filter(navAvail);
  return v.length ? v : ['today'];
};
(function () {
  const orig = render;
  window.render = function () {
    orig.apply(this, arguments);
    const nav = navKeys(), cur = nav.includes(S.tab) ? S.tab : '';
    const tb = $('#tabbar'); tb.classList.toggle('many', nav.length > 6);
    domSet(tb, nav.map(k => '<button class="tab ' + (cur === k ? 'on' : '') + '" data-act="tab" data-k="' + k + '">' + icon(NAV_IC[k]) + '<span class="u">' + esc(TL(k)) + '</span></button>').join(''));
  };
})();
window.navEdit = function () {
  const nav = navKeys(), rest = NAV5.filter(k => !nav.includes(k) && navAvail(k));
  const r = (k, i, on) => '<div class="set-row">' + icon(NAV_IC[k], 'sm') + '<div class="grow u">' + esc(TL(k)) + '</div>' + (on ? '<div class="order-btns"><button class="icon-btn" data-act="nav5-mv" data-i="' + i + '" data-dir="-1" ' + (i === 0 ? 'disabled' : '') + ' aria-label="Yukarı">' + icon('up') + '</button><button class="icon-btn" data-act="nav5-mv" data-i="' + i + '" data-dir="1" ' + (i === nav.length - 1 ? 'disabled' : '') + ' aria-label="Aşağı">' + icon('down') + '</button></div>' : '') +
    '<button class="switch ' + (on ? 'on' : '') + '" data-act="nav5-tg" data-k="' + k + '" aria-label="Aç/kapat"></button></div>';
  openSheet(sheetHead(tr('Alt menü')) + '<div class="sheet-body"><p class="muted sm" style="margin-top:0">' + tr('Bütün bölümler altta. İstemediğini kapat, sırasını oklarla değiştir.') + '</p>' +
    nav.map((k, i) => r(k, i, true)).join('') + (rest.length ? '<div class="set-sub">' + tr('Kapalı') + '</div>' + rest.map(k => r(k, 0, false)).join('') : '') +
    '<button class="link" data-act="nav5-reset" style="margin-top:12px">' + tr('Varsayılana döndür') + '</button></div>', { onClose: () => setTimeout(render, 0) });
};
Object.assign(ACTIONS, {
  'nav-edit': () => navEdit(),
  'nav5-tg': async el => { const st = settings(), nav = navKeys(), k = el.dataset.k; if (nav.includes(k)) { if (nav.length === 1) return toast(tr('En az bir bölüm kalmalı')); st.nav5 = nav.filter(x => x !== k); } else st.nav5 = nav.concat(k); await save(st, { silent: true }); navEdit(); },
  'nav5-mv': async el => { const st = settings(), nav = navKeys().slice(), i = +el.dataset.i, j = i + +el.dataset.dir; if (j < 0 || j >= nav.length) return; [nav[i], nav[j]] = [nav[j], nav[i]]; st.nav5 = nav; await save(st, { silent: true }); navEdit(); },
  'nav5-reset': async () => { const st = settings(); delete st.nav5; await save(st, { silent: true }); navEdit(); }
});

/* ===================== 5: bölüm adları ===================== */
const MORE_TITLES = { // yeni esprili seçenekler (kelime oyunu; "fakirlik" esprisi yok)
  today: ['Şimdiki zaman', 'Günün manşeti'], agenda: ['Gelecek zaman', 'Randevu-ı Hümayun'], money: ['Bütçe komisyonu', 'Kasa raporu'], plan: ['Beş yıllık plan', 'Strateji masası'],
  info: ['Hafıza kartı', 'Not defter-i kebir'], mail: ['Güvercin', 'Posta güvercini'], tools: ['Takım çantası', 'Elinin altında'], settings: ['İnce ayar', 'Makine dairesi'], menu: ['Ana kumanda', 'Her şey bir arada'],
  tasks: ['Yapılacaklar destanı'], calendar: ['Takvim yaprağı'], habits: ['Damla damla'], notes: ['Karalama defteri']
};
Object.keys(MORE_TITLES).forEach(k => { const o = TITLE_OPTS[k]; if (!o) return; MORE_TITLES[k].forEach(v => { if (!o.tr[1].includes(v)) o.tr[1].push(v); }); });
const NAME_KEYS = ['today', 'agenda', 'money', 'plan', 'info', 'mail', 'tools', 'menu', 'settings', 'tasks', 'calendar', 'routines', 'habits', 'goals', 'notes', 'pinned', 'flow', 'mSummary', 'mMoves', 'mPay', 'mAccounts', 'mCats'];
function openNames(focus) {
  const st = settings(), L = isEn() ? 'en' : 'tr';
  const rows = NAME_KEYS.filter(k => TITLES[k] && TITLE_OPTS[k]).map(k => {
    const cur = (st.titles || {})[k] || '', [nor, iro] = TITLE_OPTS[k][L], shown = T(k);
    const chip = v => '<button class="chip sm u ' + (shown === v ? 'on' : '') + '" data-act="nm-pick" data-k="' + k + '" data-v="' + esc(v) + '">' + esc(v) + '</button>';
    return '<div class="nm-row" data-k="' + k + '"><div class="nm-h"><b class="u">' + esc(shown) + '</b><span class="muted sm">' + esc(TITLES[k][L][0]) + '</span>' + (cur ? '<button class="icon-btn" data-act="nm-pick" data-k="' + k + '" data-v="" aria-label="Varsayılan">' + icon('undo', 'sm') + '</button>' : '') + '</div>' +
      '<div class="nm-g"><span>' + tr('Düzgün') + '</span><div class="chips">' + nor.map(chip).join('') + '</div></div><div class="nm-g"><span>' + tr('Esprili') + '</span><div class="chips">' + iro.map(chip).join('') + '</div></div>' +
      '<input class="input slim nm-in" data-nm="' + k + '" placeholder="' + esc(tr('Kendin yaz…')) + '" value="' + esc(cur && !nor.includes(cur) && !iro.includes(cur) ? cur : '') + '" autocomplete="off"></div>';
  }).join('');
  openSheet(sheetHead(tr('Bölüm adları')) + '<div class="sheet-body"><p class="muted sm" style="margin-top:0">' + tr('Her bölüm için düzgün ve esprili adlar. Dokun, hemen değişsin; istersen kendin yaz.') + '</p>' +
    '<div class="seg nm-style"><button class="' + (st.titleStyle !== 'ironic' ? 'on' : '') + '" data-act="nm-style" data-v="classic">' + tr('Hepsi düzgün') + '</button><button class="' + (st.titleStyle === 'ironic' ? 'on' : '') + '" data-act="nm-style" data-v="ironic">' + tr('Hepsi esprili') + '</button></div>' +
    rows + '<button class="link" data-act="titles-reset" style="margin-top:12px">' + tr('Tüm başlıkları varsayılana döndür') + '</button></div>', { onClose: () => setTimeout(render, 0) });
  if (focus) setTimeout(() => { const el = $('#sheetRoot .nm-row[data-k="' + focus + '"]'); if (el) el.scrollIntoView({ block: 'center' }); }, 60);
}
Object.assign(ACTIONS, {
  'names': () => openNames(),
  'nm-pick': async el => { const st = settings(), k = el.dataset.k; st.titles = st.titles || {}; if (el.dataset.v) st.titles[k] = el.dataset.v; else { delete st.titles[k]; if (st.ironicKeep) delete st.ironicKeep[k]; } await save(st, { silent: true }); applyTheme(); openNames(k); },
  'nm-style': async el => { const st = settings(); st.titleStyle = el.dataset.v; await save(st, { silent: true }); openNames(); }
});
document.addEventListener('change', async e => { const k = e.target.dataset && e.target.dataset.nm; if (!k) return; const st = settings(), v = e.target.value.trim(); st.titles = st.titles || {}; if (v) st.titles[k] = v; else delete st.titles[k]; await save(st, { silent: true }); openNames(k); });
function s5OtherRows(row) {
  const got = typeof badgesGot === 'function' ? badgesGot() : {};
  return row('names', 'tag', 'Bölüm adları', tr('Düzgün ve esprili seçenekler')) + row('badges', 'medal', 'Rozetler', Object.keys(got).length + '/' + BADGES.length) +
    (typeof openWeekly === 'function' ? row('weekly', 'today', 'Haftalık özet', '') : '') + row('undo-open', 'undo', 'Son işlemler', '') + (typeof dnOpen === 'function' ? row('devnotes', 'idea', 'Güncelleme notları', '') : '') +
    '<div class="set-row"><div class="grow"><div>' + tr('Günün atasözü') + '</div><div class="sub">' + tr('Bugün ekranında selamın altında') + '</div></div><button class="switch ' + (settings().proverb !== false ? 'on' : '') + '" data-act="look" data-k="proverb" data-v="' + (settings().proverb !== false ? 'false' : 'true') + '" aria-label="Aç/kapat"></button></div>';
}

/* ===================== 6: günün atasözü ===================== */
const ATA = ['Damlaya damlaya göl olur.', 'Sabreden derviş muradına ermiş.', 'Bugünün işini yarına bırakma.', 'Ak akçe kara gün içindir.', 'Ayağını yorganına göre uzat.', 'Bin bilsen de bir bilene danış.', 'Az olsun, öz olsun.', 'Acele işe şeytan karışır.', 'Ağaç yaşken eğilir.', 'İşleyen demir ışıldar.',
  'Bir elin nesi var, iki elin sesi var.', 'Dost kara günde belli olur.', 'Gülme komşuna, gelir başına.', 'Her işte bir hayır vardır.', 'Sakla samanı, gelir zamanı.', 'Söz gümüşse sükût altındır.', 'Tatlı dil yılanı deliğinden çıkarır.', 'Üzüm üzüme baka baka kararır.', 'Yavaş yavaş, yürü yürü… varılır.', 'Zaman her şeyin ilacıdır.',
  'Komşu komşunun külüne muhtaçtır.', 'Ne ekersen onu biçersin.', 'Hayırlı işe geç kalınmaz.', 'Dağ dağa kavuşmaz, insan insana kavuşur.', 'Görünen köy kılavuz istemez.', 'İyi dost kara günde belli olur.', 'Emek olmadan yemek olmaz.', 'Bir musibet bin nasihatten iyidir.', 'Rüzgâr eken fırtına biçer.', 'Su akarken testiyi doldur.',
  'Aş taşınca kepçeye paha olmaz.', 'Aceleyle giden yolda kalır.', 'Taşıma suyla değirmen dönmez.', 'Kervan yolda düzülür.', 'Mum dibine ışık vermez.', 'Ateş düştüğü yeri yakar.', 'Sona kalan dona kalır.', 'Nerede birlik, orada dirlik.', 'Can boğazdan gelir.', 'Gönül ne kahve ister ne kahvehane, gönül sohbet ister.'];
function proverb() { const d = parseYmd(today()); const n = Math.floor((d - new Date(d.getFullYear(), 0, 0)) / 86400000); return ATA[(n + d.getFullYear()) % ATA.length]; }
(function () {
  const orig = viewToday;
  window.viewToday = function () {
    const h = orig(); if (settings().proverb === false || isEn() || !todayList()) return h;
    return h.replace('<div class="vh-line">', '<div class="vh-prov">“' + esc(proverb()) + '”</div><div class="vh-line">');
  };
})();

/* ===================== 7: Menü (4.2.2: alt menüde varsayılan açık; altta olmayan bölümler + ekstralar burada) ===================== */
window.viewMenu = function () {
  const nav = navKeys(), got = typeof badgesGot === 'function' ? badgesGot() : {};
  const row = (act, k, ic, title, meta) => '<button class="m5-row" data-act="' + act + '" data-k="' + k + '">' + icon(ic, 'sm') + '<span class="m5-t u">' + esc(title) + '</span>' + (meta ? '<span class="m5-m">' + meta + '</span>' : '') + icon('right', 'sm') + '</button>';
  const grp = (t, rows) => { rows = rows.filter(Boolean); return rows.length ? '<div class="m5-g">' + (t ? '<div class="m6-h">' + tr(t) + '</div>' : '') + rows.join('') + '</div>' : ''; };
  const off = ['today', 'agenda', 'money', 'plan', 'info', 'mail', 'tools'].filter(k => k !== 'menu' && navAvail(k) && !nav.includes(k)).map(k => row('mn-go', k, NAV_IC[k], TL(k), ''));
  return '<div class="m6">' + grp('Altta olmayanlar', off) +
    grp('', [row('mn-go', 'tools:games', 'dice', tr('Oyunlar'), GAMES.length + ''), row('badges', '', 'medal', tr('Rozetler'), Object.keys(got).length + '/' + BADGES.length),
      typeof openWeekly === 'function' ? row('weekly', '', 'today', tr('Haftalık özet'), '') : '', row('undo-open', '', 'undo', tr('Son işlemler'), ''),
      typeof dnOpen === 'function' ? row('devnotes', '', 'idea', tr('Güncelleme notları'), dnOpen().length ? String(dnOpen().length) : '') : '']) +
    grp('', [row('names', '', 'tag', tr('Bölüm adları'), ''), row('nav-edit', '', 'menu', tr('Alt menüyü düzenle'), ''), row('open-settings', '', 'settings', tr('Ayarlar'), '')]) + '</div>';
};
(function () { // bir kez: özel alt menü düzeni olanlara Menü'yü ekle
  const tick = () => { if (Drive.on() && !Drive.sessOk) return; clearInterval(tm); const st = settings(); if (st.v422init) return; st.v422init = 1; if (Array.isArray(st.nav5) && !st.nav5.includes('menu')) st.nav5.push('menu'); save(st, { silent: true }).then(() => render()); };
  const tm = setInterval(tick, 2500); setTimeout(tick, 1600);
})();

/* ===================== tek seferlik geçiş ===================== */
(function () {
  const tick = () => {
    if (Drive.on() && !Drive.sessOk) return;
    clearInterval(tm); const st = settings(); if (st.v42init) return;
    Object.assign(st, { v42init: 1, font: 'carlito', fs: 0.9, themeId: 'zaman', secMode: 'theme', headFont: 'same' });
    save(st, { silent: true }).then(() => { render(); setTimeout(() => toast(tr('4.2: Calibri %90 ve “Güne göre” renkler. Ayarlar’dan değiştirebilirsin.'), null, 7000), 600); });
  };
  const tm = setInterval(tick, 2500); setTimeout(tick, 1400);
})();

/* ----- EN ----- */
(function () {
  const add = { 'Gece yarısı': 'Midnight', 'Okyanus': 'Ocean', 'Zeytin': 'Olive', 'Mercan': 'Coral', 'Gün batımı': 'Sunset', 'Ametist': 'Amethyst', 'Kâğıt': 'Paper', 'Güne göre': 'Time of day',
    'Yazı tipi': 'Font', 'Başlıklar': 'Headings', 'Yazı tipiyle aynı': 'Same as text', 'Serif': 'Serif', 'Bölüm renkleri': 'Section colors', 'Tema rengi': 'Theme color', 'Her bölüm ayrı renk': 'A color per section',
    'Bütün bölümler altta. İstemediğini kapat, sırasını oklarla değiştir.': 'All sections sit in the bar. Switch off what you don’t need, reorder with the arrows.', 'Kapalı': 'Off', 'Varsayılana döndür': 'Reset to default',
    'Bölüm adları': 'Section names', 'Düzgün': 'Plain', 'Esprili': 'Witty', 'Kendin yaz…': 'Write your own…', 'Her bölüm için düzgün ve esprili adlar. Dokun, hemen değişsin; istersen kendin yaz.': 'Plain and witty names for every section. Tap to switch instantly, or write your own.',
    'Hepsi düzgün': 'All plain', 'Hepsi esprili': 'All witty', 'Düzgün ve esprili seçenekler': 'Plain and witty options', 'Günün atasözü': 'Proverb of the day', 'Bugün ekranında selamın altında': 'Under the greeting on Today',
    'Altta olmayanlar': 'Not in the bar', 'Renkler': 'Colors', 'Kullanım': 'Use', 'Google ve yedek': 'Google & backup', 'Gelişmiş': 'Advanced', 'Menüler ve adlar': 'Menus & names', 'Hangi bölümler altta dursun, Menü dahil': 'Which sections sit in the bar, Menu included', 'Bölümler, uyarılar, Gmail, etiketler, kendi bölümlerin ve ayrıntılı görünüm ayarları.': 'Sections, alerts, Gmail, tags, your own sections and detailed appearance settings.', 'Alt menüde yazılar': 'Labels in bottom bar', '4.2: Calibri %90 ve “Güne göre” renkler. Ayarlar’dan değiştirebilirsin.': '4.2: Calibri at 90% and “Time of day” colors. Change them in Settings.' };
  for (const k in add) if (!(k in EN)) EN[k] = add[k];
})();
