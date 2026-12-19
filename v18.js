/* PUSULA 5.9 — Bölüm adları baştan (kaymıyor, sıfırlandı, normal/ironik/esprili 7'şer seçenek, yeni düzen);
   benzer alanlar birleşti; her sayfaya üç yenilik */

/* ===================== Bölüm adları ===================== */
const NM18 = { // [normal], [ironik], [esprili]; ilk normal varsayılan
  today: [['Bugün', 'Gün özeti', 'Bugünün işleri', 'Günlük', 'Bugün ne var', 'Gündem', 'Günün planı'], ['Yine bir gün', 'Bitmeyen bugün', 'Bugün de geçer', 'Planlı kaos', 'Kahramanlık günü', 'Bugünlük bu kadar', 'Sabah sözleri'], ['Ne var ne yok', 'Günün kokpiti', 'Kahve ve plan', 'Şimdiki zaman', 'Günün manşeti', 'Bugünün menüsü', 'Gün ışığı']],
  pencere: [['Ufuk', 'Pencere', 'Keşif', 'Dünya', 'Günün seçkisi', 'İlham', 'Bakış'], ['Haber yok, iyi haber', 'Dünyadan kaçış', 'Ekran dışı hayat', 'Biraz da başka şeyler', 'Dalgın bakış', 'Uzaklara dalış', 'Pencereden ibaret'], ['Ufuk çizgisi', 'Dürbün', 'Seyir terası', 'Manzara odası', 'Cam kenarı', 'Pencere önü', 'Gözlem kulesi']],
  agenda: [['Ajanda', 'Program', 'Takvim', 'Plan', 'Akış', 'Randevular', 'Günler'], ['Zamanın efendisi', 'Hepsi bir güne sığar', 'Yarın hallederim', 'Programsız program', 'Söz verdiklerim', 'Kaçış yok', 'Bitmeyen takvim'], ['Takvim-i Vekayi', 'Zaman makinesi', 'Sıra sende', 'Gelecek zaman', 'Randevu-ı Hümayun', 'Takvim yaprağı', 'Saat kulesi']],
  info: [['Bilgi', 'Notlar', 'Arşiv', 'Defter', 'Kayıtlar', 'Bilgi bankası', 'Belgeler'], ['Unutmayayım diye', 'Bir yerde yazıyordu', 'Sonra okurum', 'Hafızam burada', 'Kayıp eşyalar', 'Hepsi aklımda', 'Bir ara bakarım'], ['Hafıza sarayı', 'Kara kutu', 'İkinci beyin', 'Not defter-i kebir', 'Hafıza kartı', 'Bilgi küpü', 'Kütüphane köşesi']],
  mail: [['Posta', 'E-posta', 'Gelen kutusu', 'Mesajlar', 'Yazışmalar', 'Mailler', 'Posta kutusu'], ['Okunmamış hayatım', 'Spam olmayanlar', 'Cevap bekleyenler', 'Yine mi mail', 'Sıfır gelen kutusu hayali', 'Bülten mezarlığı', 'Bir ara cevaplarım'], ['Postacı', 'Mektup var', 'Zarf açacağı', 'Güvercin', 'Posta güvercini', 'Kuşla gelen', 'Mektup kutusu']],
  tools: [['Araçlar', 'Araçlar ve oyunlar', 'Yardımcılar', 'Kutu', 'Uygulamalar', 'Gereçler', 'Atölye'], ['İşe yarayanlar', 'Bazen lazım olur', 'Hesap kitap işleri', 'Mola bahanesi', 'Ara sıra', 'Lazım olunca', 'Oyalanma köşesi'], ['Alet çantası', 'İsviçre çakısı', 'Mola köşesi', 'Takım çantası', 'Elinin altında', 'Çekmece', 'Tamir atölyesi']],
  menu: [['Menü', 'Tüm bölümler', 'Daha fazla', 'Diğer', 'Her şey', 'Bölümler', 'Liste'], ['Kayıp bölümler', 'Ne arıyordum', 'Aşağıda bir yerde', 'Gerisi burada', 'Unutulanlar rafı', 'Hepsi burada sanırım', 'Sonuncu ama değerli'], ['Her şey burada', 'Kumanda odası', 'Alet edevat', 'Ana kumanda', 'Her şey bir arada', 'Kırk ambar', 'Hazine sandığı']],
  settings: [['Ayarlar', 'Tercihler', 'Seçenekler', 'Düzen', 'Yapılandırma', 'Kişiselleştir', 'Ayar'], ['Bir kere ayarla, unut', 'Ayar çekme saati', 'Her şey yolunda mı', 'Bozmadan önce', 'Mükemmeliyetçi köşesi', 'Asla bitmeyen ayar', 'Sadece bir değişiklik'], ['Tornavida', 'Arka oda', 'İnce ayar', 'Makine dairesi', 'Ayar çekme', 'Kontrol paneli', 'Vida somun']],
  tasks: [['Görevler', 'Yapılacaklar', 'İşler', 'Liste', 'Yapılacak işler', 'Görev listesi', 'Sorumluluklar'], ['Kaçamayacakların', 'Yarın başlarım', 'Ertelenenler kulübü', 'Bir gün mutlaka', 'Bitmeyen liste', 'Sonra bakarım', 'Kendime sözlerim'], ['Sırada ne var', 'Bunu da hallet', 'Yapılacaklar destanı', 'İş başa düştü', 'Tik atma keyfi', 'Görev adamı', 'Bir çırpıda']],
  routines: [['Tekrarlı işler', 'Düzenli işler', 'Rutinler', 'Periyodik işler', 'Bakım', 'Tekrarlar', 'Rutin işler'], ['Yine mi sen', 'Dönüp dolaşıp', 'Sonsuz döngü', 'Hep aynı şarkı', 'Yine bakım zamanı', 'Unutulmayanlar', 'Takvim hatırlatır'], ['Vakti geldi', 'Çark dönüyor', 'Saat gibi', 'Mevsimlik işler', 'Döner kapı', 'Tekrar tekrar', 'Devr-i daim']],
  habits: [['Alışkanlıklar', 'Günlük rutin', 'Alışkanlık takibi', 'Hedefler ve alışkanlıklar', 'Rutin', 'Günlük işler', 'Disiplin'], ['Pazartesi başlarım', 'Yarından itibaren', 'Disiplin kulübü', 'Söz verdim', 'Bir gün de olsa', 'İrade sınavı', 'Bugün de mi'], ['Zinciri kırma', 'Mini zaferler', 'Her gün biraz', 'Damla damla', 'Adım adım', 'Tıkır tıkır', 'Küçük adımlar']],
  goals: [['Hedefler', 'Amaçlar', 'Hedef listesi', 'Planlar', 'Yıllık hedefler', 'Hedeflerim', 'Büyük işler'], ['Büyük laflar', 'Yılbaşı kararları', 'Bir gün olacak', 'Hayal listesi', 'Söz uçar', 'Şimdilik hedef', 'Yapacağım, göreceksin'], ['Zirve listesi', 'Hedef tahtası', 'Tam isabet', 'On ikiden', 'Yıldızlara merdiven', 'Hedef 12', 'Dağın tepesi']],
  notes: [['Notlar', 'Defter', 'Not defteri', 'Yazılar', 'Kayıtlar', 'Notlarım', 'Karalamalar'], ['Unutmadan yaz', 'Bir yere yazmıştım', 'Sonra düzenlerim', 'Kâğıt parçaları', 'Okunmayacak notlar', 'Karışık çekmece', 'Bunu not al'], ['Aklımda kalsın', 'Karalama defteri', 'Defter-i kebir', 'Kalem kâğıt', 'Post-it ormanı', 'Not kuşu', 'Satır arası']],
  pinned: [['Sabitlenen notlar', 'Önemli notlar', 'Sabitler', 'Öne çıkanlar', 'Hızlı notlar', 'Göz önündekiler', 'Seçili notlar'], ['Burada dursun', 'Unutma diye', 'Gözümün önünde', 'Asla kaldırılmayanlar', 'Her gün görüyorum', 'Kalıcı geçici notlar', 'Hatırlatma panosu'], ['Buzdolabı kapağı', 'Baş köşe', 'Mantar pano', 'Raptiye', 'Duvar kâğıdı', 'Vitrin', 'Mıknatıslar']]
};
const NM18_CAT = [['Normal', 'Normal'], ['İronik', 'Ironic'], ['Esprili', 'Witty']];
const NM18_STY = ['classic', 'ironic', 'witty'];
(function () {
  const t0 = T;
  window.T = function (key) {
    const st = settings(), c = (st.titles || {})[key]; if (c) return c;
    if (!isEn() && NM18[key]) { const i = NM18_STY.indexOf(st.titleStyle); return NM18[key][i < 0 ? 0 : i][0]; }
    if (st.titleStyle === 'witty' && TITLES[key]) return TITLES[key][isEn() ? 'en' : 'tr'][1];
    return t0.apply(this, arguments);
  };
})();
const nm18Cat = (k, v) => { if (!v) return -1; const L = NM18[k] || []; for (let i = 0; i < 3; i++) if ((L[i] || []).includes(v)) return i; return 3; };
/* kullanıcı isteği (20 Aralık 00:10): adlar sıfırlansın; eskileri geri alınabilsin diye saklanır */
NEW_FLAGS.g59names = 1;
async function nm18Reset() {
  const st = settings(); if (st.g59names) return; if (!migReady()) return setTimeout(nm18Reset, 3000);
  const had = Object.keys(st.titles || {}).length || Object.keys(st.ironicKeep || {}).length || (st.titleStyle && st.titleStyle !== 'classic');
  if (had) st.titlesBak = { titles: st.titles || {}, ironicKeep: st.ironicKeep || {}, titleStyle: st.titleStyle || 'classic', at: Date.now() };
  st.titles = {}; st.ironicKeep = {}; st.titleStyle = 'classic'; st.g59names = 1; await save(st, { silent: true }); render();
}
document.addEventListener('DOMContentLoaded', () => setTimeout(nm18Reset, 2600));
let NM18S = { top: 0 };
window.openNames = function () {
  const st = settings(), sty = Math.max(0, NM18_STY.indexOf(st.titleStyle));
  const rows = Object.keys(NM18).filter(k => TITLES[k]).map(k => { const cur = T(k), own = (st.titles || {})[k], c = own ? nm18Cat(k, own) : sty;
    return '<button class="nm18-r" data-act="nm18-open" data-k="' + k + '"><span class="nm18-n u">' + esc(cur) + '</span><small>' + esc(NM18[k][0][0]) + '</small><i class="nm18-c c' + c + '">' + (c === 3 ? Lx('Senin', 'Yours') : Lx(NM18_CAT[c][0], NM18_CAT[c][1])) + '</i>' + icon('right', 'sm') + '</button>'; }).join('');
  openSheet(sheetHead(tr('Bölüm adları')) + '<div class="sheet-body" id="nm18Body"><p class="muted sm" style="margin-top:0">' + Lx('Hepsini bir tarza çek ya da bölüme dokunup kendi adını seç: her biri için 7 normal, 7 ironik, 7 esprili seçenek var.', 'Pick a style for all, or tap a section to choose its name.') + '</p>' +
    '<div class="seg nm18-sty">' + NM18_CAT.map((c, i) => '<button class="' + (sty === i ? 'on' : '') + '" data-act="nm18-sty" data-i="' + i + '">' + Lx('Hepsi ' + c[0].toLocaleLowerCase('tr-TR'), 'All ' + c[1].toLowerCase()) + '</button>').join('') + '</div>' +
    '<div class="card nm18-l">' + rows + '</div>' +
    '<div class="nm18-foot"><button class="link sm" data-act="nm18-clear">' + Lx('Hepsini varsayılana döndür', 'Reset all') + '</button>' + (st.titlesBak ? '<button class="link sm" data-act="nm18-bak">' + Lx('Eski adlarımı geri getir', 'Restore my old names') + '</button>' : '') + '</div></div>', { onClose: () => setTimeout(render, 0) });
  const b = $('#sheetRoot .sheet-body'); if (b && NM18S.top) requestAnimationFrame(() => { b.scrollTop = NM18S.top; });
};
function nm18Open(k, tab) {
  const st = settings(), own = (st.titles || {})[k], cur = T(k), c0 = tab != null ? tab : Math.max(0, Math.min(2, own ? nm18Cat(k, own) : NM18_STY.indexOf(st.titleStyle)));
  const list18 = i => '<div class="nm18-opts" data-i="' + i + '"' + (i === c0 ? '' : ' hidden') + '>' + NM18[k][i].map(v => '<button class="nm18-o' + (v === cur ? ' on' : '') + '" data-act="nm18-pick" data-k="' + k + '" data-v="' + esc(v) + '"><span class="u">' + esc(v) + '</span><i>' + icon('check', 'sm') + '</i></button>').join('') + '</div>';
  openSheet('<div class="sheet-head"><button class="icon-btn" data-act="nm18-back" aria-label="' + esc(Lx('Geri', 'Back')) + '">' + icon('back') + '</button><h2 class="u" id="nm18Cur">' + esc(cur) + '</h2><button class="icon-btn" data-act="close-sheet" aria-label="Kapat">' + icon('x') + '</button></div>' +
    '<div class="sheet-body"><p class="muted sm" style="margin-top:0">' + esc(NM18[k][0][0]) + Lx(' bölümünün adı', ' section') + '</p><div class="seg nm18-tabs">' + NM18_CAT.map((c, i) => '<button class="' + (i === c0 ? 'on' : '') + '" data-act="nm18-tab" data-i="' + i + '">' + Lx(c[0], c[1]) + '</button>').join('') + '</div>' +
    [0, 1, 2].map(list18).join('') +
    '<div class="nm18-own"><input class="input" id="nm18In" data-k="' + k + '" maxlength="40" placeholder="' + esc(Lx('Kendin yaz…', 'Your own…')) + '" value="' + esc(own && nm18Cat(k, own) === 3 ? own : '') + '" autocomplete="off" enterkeyhint="done"></div>' +
    '<button class="link sm" data-act="nm18-pick" data-k="' + k + '" data-v="">' + Lx('Varsayılana döndür', 'Reset') + '</button></div>', { onClose: () => setTimeout(render, 0) });
}
async function nm18Set(k, v) { const st = settings(); st.titles = Object.assign({}, st.titles || {}); if (v) st.titles[k] = v; else delete st.titles[k]; if (st.ironicKeep) delete st.ironicKeep[k]; await save(st, { silent: true }); applyTheme(); }
Object.assign(ACTIONS, {
  'names': () => { NM18S.top = 0; openNames(); },
  'nm18-open': el => { const b = $('#sheetRoot .sheet-body'); NM18S.top = b ? b.scrollTop : 0; nm18Open(el.dataset.k); },
  'nm18-back': () => openNames(),
  'nm18-tab': el => { const i = +el.dataset.i; $$('#sheetRoot .nm18-tabs button').forEach(b => b.classList.toggle('on', b === el)); $$('#sheetRoot .nm18-opts').forEach(d => { d.hidden = +d.dataset.i !== i; }); },
  'nm18-pick': async el => { // yerinde güncellenir: sayfa yeniden çizilmez, kaymaz
    const k = el.dataset.k, v = el.dataset.v; await nm18Set(k, v); const cur = T(k);
    $$('#sheetRoot .nm18-o').forEach(b => b.classList.toggle('on', b.dataset.v === cur)); const h = $('#nm18Cur'); if (h) h.textContent = cur; const i = $('#nm18In'); if (i && v !== i.value) i.value = '';
  },
  'nm18-sty': async el => { const st = settings(), i = +el.dataset.i; st.titleStyle = NM18_STY[i]; st.titles = {}; st.ironicKeep = {}; await save(st, { silent: true }); applyTheme(); const b = $('#sheetRoot .sheet-body'); NM18S.top = b ? b.scrollTop : 0; openNames(); },
  'nm18-clear': async () => { const st = settings(); st.titles = {}; st.ironicKeep = {}; st.titleStyle = 'classic'; await save(st, { silent: true }); applyTheme(); openNames(); },
  'nm18-bak': async () => { const st = settings(), b = st.titlesBak; if (!b) return; st.titles = Object.assign({}, b.titles); st.ironicKeep = Object.assign({}, b.ironicKeep); st.titleStyle = b.titleStyle === 'ironic' ? 'ironic' : 'classic'; await save(st, { silent: true }); applyTheme(); openNames(); toast(Lx('Eski adların geri geldi', 'Old names restored')); }
});
document.addEventListener('change', async e => { if (e.target.id !== 'nm18In') return; const k = e.target.dataset.k, v = e.target.value.trim(); await nm18Set(k, v); const cur = T(k); $$('#sheetRoot .nm18-o').forEach(b => b.classList.toggle('on', b.dataset.v === cur)); const h = $('#nm18Cur'); if (h) h.textContent = cur; });

/* ===================== birleşen alanlar ===================== */
/* Bugün: günün önceliği haftanın hedefleriyle tek kartta; boş zaman zaman çizgisinde */
(function () {
  const vh = v2Hero;
  window.v2Hero = function () { let h = vh.apply(this, arguments); h = h.replace(/<div class="g13-free">[\s\S]*?<\/div>/, ''); return h; };
  const tl = tlHtml;
  window.tlHtml = function () {
    let h = tl.apply(this, arguments); const fs = typeof freeSlot === 'function' ? freeSlot() : null; if (!h || !fs) return h;
    const S0 = 7 * 60, S1 = 23 * 60, pc = m => Math.max(0, Math.min(100, (m - S0) / (S1 - S0) * 100));
    h = h.replace('<div class="tl17-bar">', '<div class="tl17-bar"><i class="tl18-free" style="left:' + pc(fs[0]) + '%;width:' + (pc(fs[1]) - pc(fs[0])) + '%"></i>');
    return h.replace(/<\/div>$/, '<div class="tl17-n tl18-fn">🕊️ ' + Lx(m2hm(fs[0]) + '–' + m2hm(fs[1]) + ' arası boşsun', 'Free ' + m2hm(fs[0]) + '–' + m2hm(fs[1])) + '</div></div>');
  };
  const vt = viewToday;
  window.viewToday = function () {
    let h = vt.apply(this, arguments); const m = /<div class="g15-top[\s\S]*?<\/button><\/div>/.exec(h); if (!m) return h;
    if (h.indexOf('<section class="wg16">') < 0) return h;
    h = h.replace(m[0], ''); return h.replace(/(<section class="wg16"><div class="wg16-h">[\s\S]*?<\/div>)/, '$1' + m[0].replace('g15-top', 'g15-top in18'));
  };
})();
/* Ufuk: Bir satır + günün sorusu + 3 güzel şey = Günlük; zaman + gökyüzü + dünya saatleri = Zaman */
const SORU = ['Bugün seni en çok ne güldürdü?', 'Bugün kime teşekkür etmek istersin?', 'Bugün öğrendiğin bir şey ne?', 'Yarın neyi farklı yapardın?', 'Bugün neye vakit ayırdın, neye ayıramadın?', 'Şu an seni en çok ne düşündürüyor?', 'Bugün kendinle gurur duyduğun bir an?',
  'Bu hafta neyi bıraksan rahatlarsın?', 'Bugün hangi küçük şey işini kolaylaştırdı?', 'Kimi aramayı ertliyorsun?', 'Bugünün en sakin anı hangisiydi?', 'Bir yıl sonra bugünü nasıl hatırlarsın?', 'Bugün neye “hayır” dedin, neye “evet”?', 'Bugün bedenin sana ne söyledi?',
  'Şu sıralar en çok neyi merak ediyorsun?', 'Bugün kime iyilik yaptın, kim sana?', 'Bu ay başlamak istediğin bir şey var mı?', 'Bugün zamanı nerede kaybettin?', 'Bugün seni ne şaşırttı?', 'Bugün hangi sözü tuttun?', 'Bugün neyi daha yavaş yapsan iyi olurdu?',
  'En son ne zaman gerçekten dinlendin?', 'Bugün aklında kalan bir cümle?', 'Bugün neyi bitirmek iyi gelirdi?', 'Haftanın en iyi anı hangisiydi?', 'Bugün hangi alışkanlık işine yaradı?', 'Bugün neyi ertelemek doğruydu?', 'Bu akşam kendine ne söylemek istersin?', 'Bugün seni ne yordu?', 'Bugün neye şükrediyorsun?', 'Yarın sabah ilk ne yapacaksın?'];
const soruToday = () => { const p = parseYmd(today()), n = Math.round((p - new Date(p.getFullYear(), 0, 0)) / 86400000); return SORU[(n * 7) % SORU.length]; };
const inner18 = h => String(h || '').replace(/^\s*<section[^>]*>/, '').replace(/<\/section>\s*$/, '').replace(/^<div class="otd-h">[\s\S]*?<\/div>/, '');
(function () {
  const lv = PEN_VIEW.line, gv = PEN_VIEW.good, tv = PEN_VIEW.time, sv = PEN_VIEW.sky, cv = PEN_VIEW.clock;
  PEN_SEC.line = ['Günlük', 'Journal']; PEN_SEC.time = ['Zaman ve gökyüzü', 'Time & sky'];
  PEN_VIEW.line = function () {
    const a = tdGet('pen.q.' + today(), '') || '';
    return '<section class="card pen-c line jr18">' + penHead('line') + '<div class="jr18-s"><small>' + Lx('Bir satır', 'One line') + '</small>' + inner18(lv()) + '</div>' +
      '<div class="jr18-s"><small>' + Lx('Günün sorusu', 'Question of the day') + '</small><p class="jr18-q">' + esc(soruToday()) + '</p><textarea class="input" id="jr18Q" rows="2" maxlength="400" placeholder="' + esc(Lx('Cevabın…', 'Your answer…')) + '">' + esc(a) + '</textarea></div>' +
      '<div class="jr18-s"><small>' + Lx('Günün 3 güzel şeyi', '3 good things') + '</small>' + inner18(gv()).replace(/^<p class="muted sm"[^>]*>[\s\S]*?<\/p>/, '') + '</div></section>';
  };
  PEN_VIEW.time = function () {
    const sub = (t, h) => h && inner18(h).trim() ? '<div class="jr18-s"><small>' + t + '</small>' + inner18(h) + '</div>' : '';
    return '<section class="card pen-c time tm18">' + penHead('time') + inner18(tv()) + sub(Lx('Gökyüzü', 'Sky'), sv()) + sub(Lx('Dünya saatleri', 'World clocks') + ' <button class="link sm" data-act="ck15-edit">' + Lx('düzenle', 'edit') + '</button>', cv().replace(/<button class="icon-btn" data-act="ck15-edit"[\s\S]*?<\/button>/, '')) + '</section>';
  };
  const MERGED = ['good', 'sky', 'clock'], po = penOrder;
  window.penOrder = function () { return po.apply(this, arguments).filter(k => !MERGED.includes(k)); };
})();
document.addEventListener('change', e => { if (e.target.id === 'jr18Q') tdSet('pen.q.' + today(), e.target.value.trim()); });
/* Oyun salonu: günün görevi ve bugünün oyunları tek kartta; Posta: süzgeç ve günün özeti tek şeritte; Menü: sık açtıkların ve son baktıkların tek kartta */
(function () {
  const vt = viewTools;
  window.viewTools = function () {
    let h = vt.apply(this, arguments); if (S.toolsSub !== 'games') return h;
    const m = /<div class="g11-day">[\s\S]*?<\/div><\/div>/.exec(h); if (m && h.indexOf('<div class="card g13-chal') >= 0) { h = h.replace(m[0], ''); h = h.replace(/(<div class="card g13-chal[\s\S]*?(?:<\/button>|<\/small>))(<\/div>)/, (x, a, b) => a + m[0].replace('g11-day', 'g11-day in18') + b); }
    return h;
  };
  if (typeof viewInbox === 'function') { const vi = viewInbox; window.viewInbox = function () { const h = vi.apply(this, arguments); return h.replace(/^(<div class="chips gm16f">[\s\S]*?<\/div>)(<div class="g13-mailday">[\s\S]*?<\/div>)/, '<div class="pm18">$1$2</div>'); }; }
  const vm = viewMenu;
  window.viewMenu = function () {
    let h = vm.apply(this, arguments); const f = /<div class="mn15-fav">[\s\S]*?<\/div><\/div>/.exec(h), r = /<div class="set-sub">(?:Son baktıkların|Recently viewed)<\/div><div class="card rc17">[\s\S]*?<\/div>(?=<div class="set-sub">|<div class="card mn15-tip")/.exec(h);
    if (f && r) { h = h.replace(r[0], ''); h = h.replace(f[0], '<div class="set-sub">' + Lx('Kısayollar', 'Shortcuts') + '</div><div class="card sc18">' + f[0].replace(/<span class="muted sm">[^<]*<\/span>/, '') + r[0].replace(/^<div class="set-sub">[^<]*<\/div>/, '').replace('class="card rc17"', 'class="rc17 in18"') + '</div>'); }
    return h;
  };
})();
/* Ayarlar › Kullanım: sabah özeti ve bildirim/ses tek grupta */
(function () {
  const vs = viewSettings;
  window.viewSettings = function () {
    let h = vs.apply(this, arguments); if (S.tab !== 'settings' || lsGet('pusula.setSub', 'look') !== 'use' || (S.setQ || '').trim().length >= 2) return h;
    const a = h.indexOf('<div class="set-sub">' + Lx('Bildirim ve ses', 'Notifications & sound') + '</div>'), m = h.indexOf('<div class="set-sub">' + Lx('Sabah özeti', 'Morning summary') + '</div>'); if (a < 0 || m < 0) return h;
    const endMark = 'data-act="st17-mute" aria-label="Aç/kapat"></button></div>', e = h.indexOf(endMark, a); if (e < 0) return h;
    const blk = h.slice(a, e + endMark.length).replace(/^<div class="set-sub">[^<]*<\/div>/, ''); h = h.slice(0, a) + h.slice(e + endMark.length);
    h = h.replace('<div class="set-sub">' + Lx('Sabah özeti', 'Morning summary') + '</div>', '<div class="set-sub">' + Lx('Bildirimler ve ses', 'Notifications & sound') + '</div>');
    const s2 = h.indexOf('<div class="set-sub">', h.indexOf(Lx('Bildirimler ve ses', 'Notifications & sound')) + 10); return s2 < 0 ? h.replace(/<\/div>$/, blk + '</div>') : h.slice(0, s2) + blk + h.slice(s2);
  };
})();

/* ===================== Bugün: ruh hâli, bitenleri gizle, sıradakine odaklan ===================== */
(function () {
  const vt = viewToday;
  window.viewToday = function () {
    let h = vt.apply(this, arguments); const t0 = today(), x = dayGet(t0) || {}, hide = !!settings().hideDone;
    const mood = '<div class="md18">' + (x.mood != null ? '<span>' + Lx('Bugün', 'Today') + ' ' + MOODS[x.mood] + '</span><button class="link sm" data-act="md18-clr">' + Lx('değiştir', 'change') + '</button>' : '<span>' + Lx('Nasılsın?', 'How are you?') + '</span>' + MOODS.map((m, i) => '<button data-act="md18" data-i="' + i + '" aria-label="' + m + '">' + m + '</button>').join('')) + '</div>';
    h = h.replace(/(<div class="t4-head"><b>[^<]*<\/b>)/, '$1<button class="icon-btn hd18' + (hide ? ' on' : '') + '" data-act="hd18" aria-label="' + esc(hide ? Lx('Bitenleri göster', 'Show done') : Lx('Bitenleri gizle', 'Hide done')) + '" title="' + esc(hide ? Lx('Bitenleri göster', 'Show done') : Lx('Bitenleri gizle', 'Hide done')) + '">' + (hide ? '🙈' : '👁') + '</button>');
    const k = h.indexOf('<div class="tl17"') >= 0 ? h.indexOf('<div class="tl17"') : h.indexOf('<div class="t4-head"'); h = k < 0 ? h : h.slice(0, k) + mood + h.slice(k);
    const nx = typeof v2Next === 'function' ? v2Next() : null, id = nx && /data-id="([^"]+)"/.exec(nx.x.attr || ''), isTask = nx && /data-t="task"|data-act="edit-task"/.test((nx.x.attr || '') + nx.x.act);
    if (id && isTask && nx.d === t0) h = h.replace(/(<button class="v2-next"[\s\S]*?<\/button>)/, '<div class="nx18">$1<button class="btn sm-btn nx18-f" data-act="fc-go" data-id="' + id[1] + '" aria-label="' + esc(Lx('Odaklan', 'Focus')) + '">⏱</button></div>');
    return h;
  };
  const at = applyTheme; window.applyTheme = function () { const r = at.apply(this, arguments); document.documentElement.toggleAttribute('data-hidedone', !!settings().hideDone); return r; };
})();
Object.assign(ACTIONS, {
  'md18': el => { const t0 = today(), x = Object.assign({}, dayGet(t0) || {}); x.mood = +el.dataset.i; tdSet('day.' + t0, x); render(); },
  'md18-clr': () => { const t0 = today(), x = Object.assign({}, dayGet(t0) || {}); x.mood = null; tdSet('day.' + t0, x); render(); },
  'hd18': async () => { const st = settings(); st.hideDone = !st.hideDone; await saveSettings(); }
});

/* ===================== Ajanda: tarihsizleri planla, haftayı takvime aktar, günün yükü ===================== */
function up18Open() {
  const L = list('task').filter(t => !t.done && !t.due).sort((a, b) => (b.priority || 0) - (a.priority || 0) || (a.created || 0) - (b.created || 0));
  const days = Array.from({ length: 7 }, (_, i) => addDays(today(), i)), lab = d => d === today() ? Lx('Bugün', 'Today') : d === addDays(today(), 1) ? Lx('Yarın', 'Tmrw') : DAYS[dow(d)];
  openSheet(sheetHead(Lx('Tarihsizleri planla', 'Plan undated tasks')) + '<div class="sheet-body">' + (L.length ? '<p class="muted sm" style="margin-top:0">' + Lx('Her işe bir gün seç; seçince listeden çıkar.', 'Pick a day for each.') + '</p>' + L.map(t => '<div class="up18" data-id="' + t.id + '"><span class="u">' + esc(t.title) + '</span><div class="chips">' + days.map(d => '<button class="chip sm" data-act="up18-set" data-id="' + t.id + '" data-d="' + d + '">' + esc(lab(d)) + '</button>').join('') + '</div></div>').join('') : '<div class="empty">' + Lx('Tarihsiz görev yok 🎉', 'No undated tasks 🎉') + '</div>') + '</div>', { onClose: () => setTimeout(render, 0) });
}
ACTIONS['up18-set'] = async el => { const t = S.items.get(el.dataset.id); if (!t) return; t.due = el.dataset.d; await save(t, { silent: true }); Cal.upsertTask(t); const r = el.closest('.up18'); if (r) r.remove(); toast(Lx('Planlandı · ', 'Planned · ') + relDay(t.due)); if (!$('#sheetRoot .up18')) up18Open(); };
function ics18() {
  const pad2 = n => String(n).padStart(2, '0'), dt = (d, hm) => d.replace(/-/g, '') + (hm ? 'T' + hm.replace(':', '') + '00' : ''), esc2 = s => String(s || '').replace(/[\\;,]/g, m => '\\' + m).replace(/\n/g, '\\n');
  const out = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//PUSULA//TR', 'CALSCALE:GREGORIAN']; let n = 0;
  for (let i = 0; i < 7; i++) { const d = addDays(today(), i); agDay(d, agCfg()).filter(x => !x.done).forEach(x => { n++; const s = x.time, e = x.end || (s ? m2hm(Math.min(23 * 60 + 59, fzM(s) + (x.t === 'task' ? 30 : 60))) : '');
    out.push('BEGIN:VEVENT', 'UID:' + (x.id || x.gid || uid()) + '-' + d + '@pusula', 'DTSTAMP:' + new Date().toISOString().replace(/[-:]/g, '').slice(0, 15) + 'Z', s ? 'DTSTART:' + dt(d, s) : 'DTSTART;VALUE=DATE:' + dt(d), s ? 'DTEND:' + dt(d, e) : 'DTEND;VALUE=DATE:' + dt(addDays(d, 1)), 'SUMMARY:' + esc2(x.title), 'END:VEVENT'); }); }
  out.push('END:VCALENDAR'); void pad2; return [out.join('\r\n'), n];
}
async function ics18Share() {
  const [txt, n] = ics18(); if (!n) return toast(Lx('Önümüzdeki 7 günde kayıt yok', 'Nothing in the next 7 days'));
  const name = 'pusula-hafta-' + today() + '.ics', file = new File([txt], name, { type: 'text/calendar' });
  try { if (navigator.canShare && navigator.canShare({ files: [file] })) { await navigator.share({ files: [file], title: name }); return; } } catch (e) { if (e.name === 'AbortError') return; }
  const a = document.createElement('a'); a.href = URL.createObjectURL(file); a.download = name; document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1000); toast(Lx(n + ' kayıt takvim dosyası olarak indirildi', n + ' items exported'));
}
(function () {
  const dh = agDayHead;
  window.agDayHead = function (d) {
    const h = dh.apply(this, arguments), its = agDay(d, agCfg()).filter(x => !x.done); if (!its.length) return h;
    const min = its.reduce((a, x) => a + (x.time ? (x.end ? Math.max(15, fzM(x.end) - fzM(x.time)) : x.t === 'task' ? 30 : 60) : x.t === 'task' ? 30 : 0), 0);
    return h.replace('</small></span>', ' · ' + its.length + Lx(' iş', ' items') + (min ? ' · ~' + (min < 60 ? min + Lx(' dk', ' min') : (Math.round(min / 30) / 2).toLocaleString(TR) + Lx(' sa', ' h')) : '') + '</small></span>');
  };
  const al = agList;
  window.agList = function () { const h = al.apply(this, arguments), n = list('task').filter(t => !t.done && !t.due).length; return n ? h.replace(/(<div class="ag-sec">[\s\S]*?<span>(?:Tarihsiz|No date)<\/span><b>\d+<\/b>)/, '$1<button class="link sm up18-l" data-act="up18-open">' + Lx('Planla', 'Plan') + '</button>') : h; };
})();
Object.assign(ACTIONS, { 'up18-open': () => up18Open(), 'ics18': () => ics18Share() });
QA16.agenda.splice(2, 0, ['plan', '🗂', 'Tarihsizleri planla', () => up18Open()], ['ics', '📤', 'Haftayı takvime aktar', () => ics18Share()]);

/* ===================== Ufuk: günün sorusu (Günlük'te), yılın 3 hedefi, gelecekteki kendine mektup ===================== */
PEN_SEC.year = ['Bu yılın hedefleri', 'This year’s goals']; PEN_SEC.letter = ['Kendine mektup', 'Letter to yourself'];
PEN_DEF.splice(Math.max(0, PEN_DEF.indexOf('line') + 1), 0, 'year'); PEN_DEF.splice(Math.max(0, PEN_DEF.indexOf('mine') + 1), 0, 'letter');
(function () { const po = penOrder; window.penOrder = function () { let o = po.apply(this, arguments); const saved = penCfg().order || []; [['year', 'line'], ['letter', 'mine']].forEach(([k, after]) => { if (saved.includes(k) || !o.includes(after)) return; o = o.filter(x => x !== k); o.splice(o.indexOf(after) + 1, 0, k); }); return o; }; })();
const yg18 = () => { const x = tdGet('yearGoals', null), y = String(new Date().getFullYear()); return x && x.y === y ? x : { y, items: [] }; };
PEN_VIEW.year = function () {
  const g = yg18(), left = Math.round((new Date(+g.y + 1, 0, 1) - new Date()) / 86400000);
  return '<section class="card pen-c year">' + penHead('year', '<button class="icon-btn" data-act="yg18-edit" aria-label="' + esc(Lx('Düzenle', 'Edit')) + '">' + icon('pen', 'sm') + '</button>') +
    (g.items.length ? g.items.map((i, n) => '<div class="yg18"><button class="check ' + (i.done ? 'on' : '') + '" data-act="yg18-tg" data-i="' + n + '" aria-label="Tamam">' + icon('check') + '</button><span class="u' + (i.done ? ' done' : '') + '">' + esc(i.t) + '</span><div class="yg18-p" title="%' + (i.p || 0) + '"><i style="width:' + (i.done ? 100 : i.p || 0) + '%"></i></div><button class="link sm" data-act="yg18-p" data-i="' + n + '">+10%</button></div>').join('') + '<p class="muted sm" style="margin:6px 0 0">' + Lx('Yılın bitmesine ' + left + ' gün', left + ' days left this year') + '</p>'
      : '<button class="wg16-empty" data-act="yg18-edit">🎯 ' + Lx(g.y + ' için en çok 3 büyük hedef koy', 'Set up to 3 big goals for ' + g.y) + '</button>') + '</section>';
};
function yg18Edit() {
  const g = yg18();
  openSheet(sheetHead(Lx(g.y + ' hedefleri', g.y + ' goals')) + '<div class="sheet-body"><p class="muted sm" style="margin-top:0">' + Lx('Yıl boyu aklında tutmak istediğin en çok 3 şey. İlerlemeyi %10’luk adımlarla işaretlersin.', 'Up to 3 things for the year.') + '</p>' + [0, 1, 2].map(i => '<input class="input wg16-in yg18-in" data-i="' + i + '" maxlength="80" placeholder="' + (i + 1) + '." value="' + esc((g.items[i] || {}).t || '') + '" autocomplete="off">').join('') + '</div><div class="sheet-foot"><button class="btn primary" data-act="yg18-save">' + tr('Kaydet') + '</button></div>');
}
Object.assign(ACTIONS, {
  'yg18-edit': () => yg18Edit(),
  'yg18-save': () => { const g = yg18(), old = g.items; g.items = $$('#sheetRoot .yg18-in').map(i => i.value.trim()).filter(Boolean).slice(0, 3).map(t => old.find(x => x.t === t) || { t, p: 0, done: false }); tdSet('yearGoals', g); closeSheet(); render(); },
  'yg18-tg': el => { const g = yg18(), i = g.items[+el.dataset.i]; if (!i) return; i.done = !i.done; tdSet('yearGoals', g); render(); if (i.done) toast('🏆 ' + Lx('Yılın hedeflerinden biri tamam!', 'One of the year’s goals done!')); },
  'yg18-p': el => { const g = yg18(), i = g.items[+el.dataset.i]; if (!i) return; i.p = Math.min(100, (i.p || 0) + 10); if (i.p >= 100) i.done = true; tdSet('yearGoals', g); render(); }
});
const lt18 = () => (tdGet('letters', []) || []).filter(x => x && x.id);
PEN_VIEW.letter = function () {
  const L = lt18(), t0 = today(), due = L.filter(x => x.open <= t0 && !x.read), wait = L.filter(x => x.open > t0).sort((a, b) => a.open.localeCompare(b.open));
  return '<section class="card pen-c letter">' + penHead('letter') +
    due.map(x => '<button class="lt18-due" data-act="lt18-read" data-id="' + x.id + '">📬 ' + Lx(fmtShort(x.at) + ' tarihinde yazdığın mektup geldi', 'A letter from ' + fmtShort(x.at) + ' arrived') + '</button>').join('') +
    (wait.length ? '<p class="muted sm" style="margin:4px 0 8px">🔒 ' + Lx(wait.length + ' mektup bekliyor · ilki ' + fmtLong(wait[0].open), wait.length + ' sealed · first opens ' + fmtShort(wait[0].open)) + '</p>' : '') +
    '<button class="btn sm-btn" data-act="lt18-new">✉️ ' + Lx('Gelecekteki kendine yaz', 'Write to your future self') + '</button></section>';
};
Object.assign(ACTIONS, {
  'lt18-new': () => openSheet(sheetHead(Lx('Gelecekteki kendine', 'To your future self')) + '<div class="sheet-body"><textarea class="input" id="lt18T" rows="7" maxlength="3000" placeholder="' + esc(Lx('Sevgili gelecekteki ben…', 'Dear future me…')) + '"></textarea><div class="set-sub">' + Lx('Ne zaman açılsın?', 'Open in') + '</div><div class="seg" id="lt18M">' + [[1, '1 ay', '1 mo'], [3, '3 ay', '3 mo'], [6, '6 ay', '6 mo'], [12, '1 yıl', '1 yr']].map((x, i) => '<button class="' + (i === 2 ? 'on' : '') + '" data-act="seg-pick" data-v="' + x[0] + '">' + Lx(x[1], x[2]) + '</button>').join('') + '</div><p class="muted sm">' + Lx('O güne kadar mühürlü kalır; Ufuk’ta “mektubun geldi” diye çıkar.', 'Stays sealed until then.') + '</p></div><div class="sheet-foot"><button class="btn primary" data-act="lt18-save">' + Lx('Mühürle', 'Seal') + '</button></div>'),
  'lt18-save': () => { const t = (($('#lt18T') || {}).value || '').trim(); if (!t) return; const m = +(($('#lt18M .on') || { dataset: { v: 6 } }).dataset.v), d = parseYmd(today()); d.setMonth(d.getMonth() + m); const open = d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); tdSet('letters', lt18().concat({ id: uid(), at: today(), open, t, read: false })); closeSheet(); render(); toast('✉️ ' + Lx(fmtLong(open) + ' günü açılacak', 'Opens on ' + fmtShort(open))); },
  'lt18-read': el => { const L = lt18(), x = L.find(y => y.id === el.dataset.id); if (!x) return; x.read = true; tdSet('letters', L); openSheet(sheetHead('📬 ' + Lx(fmtShort(x.at) + ' tarihli mektup', 'Letter from ' + fmtShort(x.at))) + '<div class="sheet-body"><p class="lt18-body u">' + esc(x.t).replace(/\n/g, '<br>') + '</p></div>', { onClose: () => setTimeout(render, 0) }); }
});

/* ===================== Bilgi: kelime sayısı, renge göre süz, bağlantılar ===================== */
(function () {
  const on = openNote;
  window.openNote = function (n) {
    const r = on.apply(this, arguments), b = $('#noteBody');
    if (b && !$('#wc18')) { b.insertAdjacentHTML('afterend', '<div id="wc18" class="wc18"></div>'); wc18(); }
    return r;
  };
  const nl = notesList;
  window.notesList = function () {
    const c = S.noteColor; if (!c) return nl.apply(this, arguments);
    const hid = []; S.items.forEach(it => { if (it.type === 'note' && !it.deleted && (it.color || '') !== c) { it.deleted = true; hid.push(it); } });
    try { return nl.apply(this, arguments); } finally { hid.forEach(it => { it.deleted = false; }); }
  };
  const vn = viewNotes;
  window.viewNotes = function () {
    const h = vn.apply(this, arguments), cols = [...new Set(list('note').map(n => n.color).filter(Boolean))], links = lk18().length;
    if (!cols.length && !links) return h;
    const bar = '<div class="nf18">' + (cols.length ? '<button class="nf18-c ' + (!S.noteColor ? 'on' : '') + '" data-act="nf18-c" data-c="" aria-label="' + esc(Lx('Tüm renkler', 'All colors')) + '">○</button>' + cols.map(c => '<button class="nf18-c ' + (S.noteColor === c ? 'on' : '') + '" data-act="nf18-c" data-c="' + esc(c) + '" style="--nc:' + esc(c) + '" aria-label="' + esc(Lx('Bu renktekiler', 'This color')) + '"></button>').join('') : '') + (links ? '<button class="chip sm" data-act="lk18-open">🔗 ' + Lx('Bağlantılar', 'Links') + ' · ' + links + '</button>' : '') + '</div>';
    const k = h.indexOf('<div id="notesList">'); return k < 0 ? h : h.slice(0, k) + bar + h.slice(k);
  };
})();
function wc18() { const b = $('#noteBody'), o = $('#wc18'); if (!b || !o) return; const t = b.value || '', w = (t.match(/\S+/g) || []).length; o.textContent = w ? Lx(w + ' kelime · ' + t.length + ' karakter' + (w > 150 ? ' · ≈ ' + Math.max(1, Math.round(w / 200)) + ' dk okuma' : ''), w + ' words · ' + t.length + ' chars') : ''; }
document.addEventListener('input', e => { if (e.target.id === 'noteBody') wc18(); });
function lk18() { const out = [], seen = new Set(); list('note').forEach(n => { const txt = (n.title || '') + '\n' + (n.body || '') + '\n' + (n.items || []).map(i => i.t).join('\n'); (txt.match(/https?:\/\/[^\s<>"')]+/g) || []).forEach(u => { u = u.replace(/[.,;:!?]+$/, ''); if (!seen.has(u)) { seen.add(u); out.push({ u, n }); } }); }); return out; }
Object.assign(ACTIONS, {
  'nf18-c': el => { S.noteColor = el.dataset.c || ''; render(); },
  'lk18-open': () => { const L = lk18(); openSheet(sheetHead(Lx('Notlardaki bağlantılar', 'Links in notes')) + '<div class="sheet-body">' + L.map(x => { let host = x.u; try { host = new URL(x.u).hostname.replace(/^www\./, ''); } catch (e) { /* yok */ } return '<div class="lk18"><a href="' + esc(x.u) + '" target="_blank" rel="noopener"><b>' + esc(host) + '</b><small class="u">' + esc(x.u.length > 70 ? x.u.slice(0, 70) + '…' : x.u) + '</small></a><button class="link sm" data-act="open-note" data-id="' + x.n.id + '">📝 <span class="u">' + esc(noteTitle(x.n)) + '</span></button></div>'; }).join('') + '</div>'); }
});

/* ===================== Posta: gönderenin hepsini arşivle, nota kaydet, unutulanlar ===================== */
(function () {
  if (typeof openMail !== 'function') return;
  const om = openMail;
  window.openMail = async function (id) {
    const r = om.apply(this, arguments), box = $('#sheetRoot .mail-acts'), m = gmFind(id);
    if (box && m && !box.querySelector('[data-act="pm18-note"]')) { const n = (Mail.msgs || []).filter(x => gm17Addr(x) === gm17Addr(m)).length; box.insertAdjacentHTML('beforeend', '<button class="mact" data-act="pm18-note" data-id="' + esc(id) + '">📝<span>' + Lx('Nota kaydet', 'Save as note') + '</span></button>' + (n > 1 ? '<button class="mact" data-act="pm18-arch" data-id="' + esc(id) + '">🗃<span>' + Lx('Hepsini arşivle (' + n + ')', 'Archive all (' + n + ')') + '</span></button>' : '')); }
    return r;
  };
  const vi = viewInbox;
  window.viewInbox = function () {
    const all = Mail.msgs || []; if (!Mail.on() || !all.length) return vi.apply(this, arguments);
    const old = m => (m.labels || []).includes('UNREAD') && (m.date || 0) < Date.now() - 7 * 86400000, n = all.filter(old).length, f = S.gm16f === 'old';
    let h; if (f) { const f0 = S.gm16f; S.gm16f = ''; Mail.msgs = all.filter(old); try { h = vi.apply(this, arguments); } finally { Mail.msgs = all; S.gm16f = f0; } h = h.replace(/class="chip sm on" data-act="gm16-f" data-k=""/, 'class="chip sm" data-act="gm16-f" data-k=""'); } else h = vi.apply(this, arguments);
    return n ? h.replace(/(<div class="chips gm16f">)/, '$1<button class="chip sm ' + (f ? 'on' : '') + '" data-act="gm16-f" data-k="old">🕸 ' + Lx('Unutulanlar', 'Forgotten') + ' · ' + n + '</button>') : h;
  };
})();
Object.assign(ACTIONS, {
  'pm18-note': async el => { const m = gmFind(el.dataset.id); if (!m) return; const txt = m.text || String(m.html || '').replace(/<style[\s\S]*?<\/style>|<[^>]+>/g, ' ').replace(/\s+\n/g, '\n').replace(/[ \t]+/g, ' ').trim() || m.snippet || '';
    const n = { id: uid(), type: 'note', kind: 'text', title: '✉ ' + (m.subject || tr('(konusuz)')), body: (m.from.name ? m.from.name + ' <' + m.from.email + '>' : m.from.email) + ' · ' + new Date(m.date || Date.now()).toLocaleString(TR, { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }) + '\n' + gmLink(m) + '\n\n' + txt.slice(0, 4000), tags: [], pinned: false };
    await save(n, { silent: true }); toast('📝 ' + Lx('Not olarak kaydedildi', 'Saved as note'), { label: Lx('Aç', 'Open'), fn: () => { closeSheet(); setTimeout(() => openNote(S.items.get(n.id)), 100); } }); },
  'pm18-arch': async el => { const m = gmFind(el.dataset.id); if (!m) return; const a = gm17Addr(m), L = (Mail.msgs || []).filter(x => gm17Addr(x) === a); if (!ask(Lx(a + ' adresinden gelen ' + L.length + ' mail arşivlensin mi? (Silinmez, Gmail’de Tüm postalar’da durur.)', 'Archive ' + L.length + ' emails from ' + a + '?'))) return;
    let n = 0; for (const x of L) { try { await Mail.modify(x.id, [], ['INBOX']); gmDropLocal(x.id); n++; } catch (e) { /* sonraki */ } } closeSheet(); render(); toast(Lx(n + ' mail arşivlendi', n + ' archived')); }
});

/* ===================== Araçlar: saat dilimi, “kaç gün kaldı”, araçları gizle ===================== */
const TZ18 = { 'istanbul': 'Europe/Istanbul', 'londra': 'Europe/London', 'london': 'Europe/London', 'berlin': 'Europe/Berlin', 'paris': 'Europe/Paris', 'amsterdam': 'Europe/Amsterdam', 'moskova': 'Europe/Moscow', 'moscow': 'Europe/Moscow', 'dubai': 'Asia/Dubai', 'bakü': 'Asia/Baku', 'baku': 'Asia/Baku', 'tahran': 'Asia/Tehran', 'delhi': 'Asia/Kolkata', 'pekin': 'Asia/Shanghai', 'beijing': 'Asia/Shanghai', 'tokyo': 'Asia/Tokyo', 'sidney': 'Australia/Sydney', 'sydney': 'Australia/Sydney', 'new york': 'America/New_York', 'chicago': 'America/Chicago', 'los angeles': 'America/Los_Angeles', 'toronto': 'America/Toronto', 'são paulo': 'America/Sao_Paulo', 'sao paulo': 'America/Sao_Paulo', 'roma': 'Europe/Rome', 'madrid': 'Europe/Madrid', 'atina': 'Europe/Athens', 'singapur': 'Asia/Singapore', 'seul': 'Asia/Seoul', 'kahire': 'Africa/Cairo', 'riyad': 'Asia/Riyadh' };
const tzOff = (tz, d) => { const a = new Date(d.toLocaleString('en-US', { timeZone: tz })), b = new Date(d.toLocaleString('en-US', { timeZone: 'UTC' })); return Math.round((a - b) / 60000); };
const AY18 = ['ocak', 'şubat', 'mart', 'nisan', 'mayıs', 'haziran', 'temmuz', 'ağustos', 'eylül', 'ekim', 'kasım', 'aralık'];
function tz18(q) {
  const m = /^(?:(\d{1,2})(?:[:.](\d{2}))?\s+)?([a-zçğıöşüã ]+?)(?:\s*(?:saat(?:i)?|ta|te|da|de|'?(?:da|de|ta|te)))?\??$/i.exec(lower(q).trim()); if (!m) return null;
  const tz = TZ18[m[3].trim()]; if (!tz) return null; const here = Intl.DateTimeFormat().resolvedOptions().timeZone || 'Europe/Istanbul', now = new Date(), name = m[3].trim().replace(/^./, c => c.toLocaleUpperCase('tr-TR'));
  if (m[1] == null) return [q, name + ' ' + now.toLocaleTimeString(TR, { timeZone: tz, hour: '2-digit', minute: '2-digit' })];
  const mins = +m[1] * 60 + +(m[2] || 0), diff = tzOff(here, now) - tzOff(tz, now), loc = ((mins + diff) % 1440 + 1440) % 1440;
  return [q, name + ' ' + pad(+m[1]) + ':' + pad(+(m[2] || 0)) + ' = ' + Lx('burada ', 'here ') + m2hm(loc) + (mins + diff >= 1440 ? Lx(' (ertesi gün)', ' (+1 day)') : mins + diff < 0 ? Lx(' (önceki gün)', ' (−1 day)') : '')];
}
function until18(q) {
  const s = lower(q).trim().replace(/['’]?(?:[ae]|y[ae]|n[ae])?\s*(?:kaç gün|kaç gün var|kaç gün kaldı|ne kadar)\??$/, '').trim(); let d = null;
  if (/^yılbaşı/.test(s)) d = new Date(new Date().getFullYear() + 1, 0, 1);
  else { let m = /^(\d{1,2})\s+([a-zçğıöşü]+)(?:\s+(\d{4}))?$/.exec(s), mo; if (m && (mo = AY18.findIndex(a => m[2].startsWith(a.slice(0, 3)))) >= 0) d = new Date(m[3] ? +m[3] : new Date().getFullYear(), mo, +m[1]);
    else if ((m = /^(\d{1,2})[./](\d{1,2})(?:[./](\d{2,4}))?$/.exec(s))) d = new Date(m[3] ? (+m[3] < 100 ? 2000 + +m[3] : +m[3]) : new Date().getFullYear(), +m[2] - 1, +m[1]); }
  if (!d || isNaN(d) || !/kaç gün|ne kadar|yılbaşı/.test(lower(q))) return null;
  const t = parseYmd(today()); if (d < t && !/\d{4}/.test(s)) d.setFullYear(d.getFullYear() + 1);
  const n = Math.round((d - t) / 86400000), ds = d.toLocaleDateString(TR, { day: 'numeric', month: 'long', year: 'numeric', weekday: 'long' });
  return [q, n === 0 ? Lx('Bugün! ', 'Today! ') + ds : n > 0 ? Lx(n + ' gün kaldı · ', n + ' days to go · ') + ds : Lx(-n + ' gün geçti · ', -n + ' days ago · ') + ds];
}
(function () { const qc = qc16Calc; window.qc16Calc = function (q) { const t = tz18(q) || until18(q); if (t) return t[1]; return qc.apply(this, arguments); }; })();
(function () {
  const vt = viewTools;
  window.viewTools = function () {
    let h = vt.apply(this, arguments); const st = settings(), games = S.toolsSub === 'games', key = games ? 'gameHide' : 'toolHide', act = games ? 'game-open' : 'tool-open', hide = st[key] || [], fav = games ? (st.gameFav || []) : [];
    if (S.ed18 === key) { h = h.replace(new RegExp('<button class="tool-tile" data-act="' + act + '" data-k="(\\w+)"', 'g'), (m, k) => '<button class="tool-tile ed18' + (hide.includes(k) ? ' off' : '') + (fav.includes(k) ? ' fav' : '') + '" data-act="ed18-tg" data-key="' + key + '" data-k="' + k + '"'); }
    else {
      hide.forEach(k => { h = h.replace(new RegExp('<button class="tool-tile"[^>]*data-act="' + act + '" data-k="' + k + '"[^>]*>[\\s\\S]*?</button>'), ''); });
      if (fav.length) { const tiles = []; fav.forEach(k => { const re = new RegExp('<button class="tool-tile"[^>]*data-act="game-open" data-k="' + k + '"[^>]*>[\\s\\S]*?</button>'), m = re.exec(h); if (m) { tiles.push(m[0].replace('class="tool-tile"', 'class="tool-tile fav"')); h = h.replace(m[0], ''); } }); h = h.replace(/(<div class="tool-grid">)(?![\s\S]*<div class="tool-grid">)/, '$1' + tiles.join('')); }
    }
    const lbl = S.ed18 === key ? Lx('Bitti', 'Done') : Lx(games ? 'Oyunları düzenle' : 'Araçları düzenle', 'Edit');
    const tip = S.ed18 === key ? '<p class="muted sm ed18-tip">' + Lx(games ? 'Dokun: gizle / göster. Basılı tut: öne al (⭐).' : 'Dokun: gizle / göster.', 'Tap to hide/show.') + '</p>' : '';
    return h.replace(/(<div class="tool-grid">)(?![\s\S]*<div class="tool-grid">)/, '<div class="ed18-h"><button class="link sm" data-act="ed18" data-key="' + key + '">' + lbl + (hide.length && S.ed18 !== key ? ' · ' + Lx(hide.length + ' gizli', hide.length + ' hidden') : '') + '</button></div>' + tip + '$1');
  };
})();
Object.assign(ACTIONS, {
  'ed18': el => { S.ed18 = S.ed18 === el.dataset.key ? '' : el.dataset.key; render(); },
  'ed18-tg': async el => { const st = settings(), key = el.dataset.key, k = el.dataset.k, L = st[key] || []; st[key] = L.includes(k) ? L.filter(x => x !== k) : L.concat(k); await save(st, { silent: true }); el.classList.toggle('off', st[key].includes(k)); }
});
let ed18Lp = null;
document.addEventListener('pointerdown', e => { const t = e.target.closest && e.target.closest('.tool-tile.ed18[data-key="gameHide"]'); if (!t) return; ed18Lp = setTimeout(async () => { ed18Lp = 'done'; const st = settings(), k = t.dataset.k, L = st.gameFav || []; st.gameFav = L.includes(k) ? L.filter(x => x !== k) : [k].concat(L); await save(st, { silent: true }); t.classList.toggle('fav', st.gameFav.includes(k)); if (navigator.vibrate) navigator.vibrate(15); }, 500); });
['pointerup', 'pointercancel', 'pointermove'].forEach(ev => document.addEventListener(ev, e => { if (ed18Lp && ed18Lp !== 'done' && (ev !== 'pointermove' || Math.abs(e.movementX) + Math.abs(e.movementY) > 6)) { clearTimeout(ed18Lp); ed18Lp = null; } }));
document.addEventListener('click', e => { if (ed18Lp === 'done' && e.target.closest && e.target.closest('.tool-tile.ed18')) { e.preventDefault(); e.stopPropagation(); ed18Lp = null; } }, true);

/* ===================== Oyunlar: düzenle (gizle, öne al), günlük süre sınırı, bugünün sonuçları ===================== */
(function () {
  const gr = gRec;
  window.gRec = function (g, lv, r) { const out = gr.apply(this, arguments); try { const t0 = today(), x = tdGet(G_NS + 'today', null), L = x && x.d === t0 ? x.L.slice() : []; L.unshift({ g, won: !!(r && r.won), v: r && r.v != null ? r.v : null, at: Date.now() }); tdSet(G_NS + 'today', { d: t0, L: L.slice(0, 30) }); } catch (e) { /* yok */ } return out; };
  const vt = viewTools;
  window.viewTools = function () {
    let h = vt.apply(this, arguments); if (S.toolsSub !== 'games') return h;
    const x = tdGet(G_NS + 'today', null), L = x && x.d === today() ? x.L : [], lim = +settings().gLimit || 0, [td] = g17Time(), name = g => tr((GAMES.find(y => y[0] === g) || [g, g])[1]);
    const res = L.length ? '<div class="gt18"><b>' + Lx('Bugünün sonuçları', 'Today’s results') + '</b>' + L.slice(0, 6).map(r => '<span class="' + (r.won ? 'w' : 'l') + '">' + (r.won ? '✓' : '✗') + ' ' + esc(name(r.g)) + (r.v != null && r.won ? ' · ' + esc(String(r.v)) : '') + '</span>').join('') + (L.length > 6 ? '<span>+' + (L.length - 6) + '</span>' : '') + '</div>' : '';
    const limH = '<div class="gl18"><span>⏳ ' + Lx('Günlük sınır', 'Daily limit') + '</span>' + [0, 15, 30, 45, 60].map(m => '<button class="chip sm ' + (lim === m ? 'on' : '') + '" data-act="gl18" data-m="' + m + '">' + (m ? m + Lx(' dk', 'm') : Lx('Yok', 'Off')) + '</button>').join('') + '</div>' + (lim && td >= lim ? '<div class="gl18-over">' + Lx('Bugünkü ' + lim + ' dakikanı doldurdun. Mola zamanı 🌿', 'You reached today’s ' + lim + ' minutes 🌿') + '</div>' : '');
    return h.replace('<div class="g17-time">', res + limH + '<div class="g17-time">');
  };
})();
ACTIONS['gl18'] = async el => { const st = settings(); st.gLimit = +el.dataset.m; await save(st, { silent: true }); render(); };
setInterval(() => { const lim = +settings().gLimit || 0; if (!lim || lsGet('pusula.gLimDay', '') === today()) return; if (g17Time()[0] >= lim && $('#toolBody > [id$=Wrap]')) { lsSet('pusula.gLimDay', today()); toast('⏳ ' + Lx('Bugünkü oyun süren ' + lim + ' dakikayı geçti', 'Today’s ' + lim + ' minutes are up'), null, 8000); } }, 60000);

/* ===================== Menü: hızlı not, bugünün özeti, satırları gizle ===================== */
(function () {
  const vm = viewMenu;
  window.viewMenu = function () {
    let h = vm.apply(this, arguments); const st = settings(), hide = st.menuHide || [], t0 = today(), ms = parseYmd(t0).getTime();
    const done = list('task').filter(t => t.done && t.doneAt >= ms).length + list('task').filter(t => t.lastDone >= ms).length, hb = list('habit').filter(x => habitScheduled(x, t0)), hd = hb.filter(x => (x.log || {})[t0]).length;
    const fl = (tdGet('focusLog', {}) || {})[t0], fm = fl ? fl.m || 0 : 0, gm = typeof g17Time === 'function' ? g17Time()[0] : 0;
    const sum = '<div class="ds18">' + ['✓ ' + Lx(done + ' iş', done + ' done'), hb.length ? '🔥 ' + hd + '/' + hb.length : '', fm ? '⏱ ' + fmtM(fm) : '', gm ? '🎮 ' + fmtM(gm) : ''].filter(Boolean).map(x => '<span>' + x + '</span>').join('') + '</div>';
    const qn = '<form class="qn18" data-form="qn18"><input id="qn18In" class="input" placeholder="' + esc(Lx('Hızlı not: aklına geleni yaz, Enter', 'Quick note, Enter')) + '" autocomplete="off" enterkeyhint="done"></form>';
    if (S.ed18 === 'menu') h = h.replace(/<button class="m5-row" data-act="([\w-]+)"/g, (m, a) => '<button class="m5-row ed18m' + (hide.includes(a) ? ' off' : '') + '" data-act="ed18-m" data-a="' + a + '"');
    else hide.forEach(a => { h = h.replace(new RegExp('<button class="m5-row" data-act="' + a + '"[^>]*>[\\s\\S]*?</button>'), ''); });
    h = h.replace('<div class="m6">', '<div class="m6">' + sum + qn);
    return h + '<div class="ed18-h c"><button class="link sm" data-act="ed18" data-key="menu">' + (S.ed18 === 'menu' ? Lx('Bitti', 'Done') : Lx('Menüyü düzenle', 'Edit menu') + (hide.length ? ' · ' + Lx(hide.length + ' gizli', hide.length + ' hidden') : '')) + '</button></div>';
  };
})();
ACTIONS['ed18-m'] = async el => { const st = settings(), a = el.dataset.a, L = st.menuHide || []; st.menuHide = L.includes(a) ? L.filter(x => x !== a) : L.concat(a); await save(st, { silent: true }); el.classList.toggle('off', st.menuHide.includes(a)); };
document.addEventListener('submit', async e => {
  if (!e.target.dataset || e.target.dataset.form !== 'qn18') return; e.preventDefault(); e.stopImmediatePropagation();
  const i = $('#qn18In'), v = (i && i.value || '').trim(); if (!v) return;
  const title = Lx('Hızlı notlar', 'Quick notes'); let n = list('note').find(x => x.kind !== 'ink' && x.kind !== 'list' && x.title === title); const line = '• ' + v + '  (' + fmtShort(today()) + ' ' + m2hm(new Date().getHours() * 60 + new Date().getMinutes()) + ')';
  if (n) { n.body = line + (n.body ? '\n' + n.body : ''); await save(n, { silent: true }); } else { n = { id: uid(), type: 'note', kind: 'text', title, body: line, tags: [], pinned: false }; await save(n, { silent: true }); }
  i.value = ''; toast('📝 ' + Lx('“' + title + '” notuna eklendi', 'Added to “' + title + '”'), { label: Lx('Aç', 'Open'), fn: () => openNote(S.items.get(n.id)) });
}, true);

/* ===================== Ayarlar: otomatik koyu saatleri, kendi vurgu rengin, köşeler ===================== */
const ad18 = () => Object.assign({ on: false, from: '20:00', to: '07:00' }, settings().autoDark || {});
(function () {
  const ct = currentTheme;
  window.currentTheme = function () { const a = ad18(); if (!a.on) return ct.apply(this, arguments); const n = new Date(), m = n.getHours() * 60 + n.getMinutes(), f = fzM(a.from), t = fzM(a.to); return (f > t ? (m >= f || m < t) : (m >= f && m < t)) ? 'dark' : 'light'; };
  const at = applyTheme;
  window.applyTheme = function () {
    const r = at.apply(this, arguments), st = settings(), R = document.documentElement, c = st.accentCustom;
    if (c && /^#[0-9a-f]{6}$/i.test(c)) { const n = parseInt(c.slice(1), 16), lum = (0.299 * (n >> 16 & 255) + 0.587 * (n >> 8 & 255) + 0.114 * (n & 255)) / 255, ink = lum > 0.6 ? '#10131C' : '#FFFFFF', dark = currentTheme() === 'dark';
      ['--accent', '--sec'].forEach(k => R.style.setProperty(k, c)); ['--accent-ink', '--sec-ink'].forEach(k => R.style.setProperty(k, ink)); ['--accent-soft', '--sec-soft'].forEach(k => R.style.setProperty(k, hexA(c, dark ? 0.16 : 0.12))); }
    R.dataset.rad = st.radius || 'normal';
    return r;
  };
  const vs = viewSettings;
  window.viewSettings = function () {
    const h = vs.apply(this, arguments); if (S.tab !== 'settings' || (S.setQ || '').trim().length >= 2 || lsGet('pusula.setSub', 'look') !== 'look') return h;
    const st = settings(), a = ad18(), rad = st.radius || 'normal';
    const rows = '<div class="set-sub">' + Lx('Kendi rengin', 'Your color') + '</div><div class="set-row"><div class="grow"><div>' + Lx('Vurgu rengi', 'Accent color') + '</div><div class="sub">' + Lx('Düğmeler, seçili sekme ve çizgiler bu renkte olur; temanın rengini ezer', 'Overrides the theme accent') + '</div></div><input type="color" id="ac18" value="' + esc(st.accentCustom || '#5B9BFF') + '">' + (st.accentCustom ? '<button class="link sm" data-act="ac18-x">' + Lx('Kaldır', 'Remove') + '</button>' : '') + '</div>' +
      '<div class="set-sub">' + Lx('Köşeler', 'Corners') + '</div><div class="seg">' + [['sharp', 'Keskin', 'Sharp'], ['normal', 'Normal', 'Normal'], ['round', 'Yuvarlak', 'Round']].map(x => '<button class="' + (rad === x[0] ? 'on' : '') + '" data-act="rd18" data-v="' + x[0] + '">' + Lx(x[1], x[2]) + '</button>').join('') + '</div>' +
      '<div class="set-sub">' + Lx('Otomatik koyu mod', 'Automatic dark mode') + '</div><div class="set-row"><div class="grow"><div>' + Lx('Belli saatlerde koyu', 'Dark at set hours') + '</div><div class="sub">' + Lx('Açıkken Mod seçimini ezer', 'Overrides the mode setting') + '</div></div><button class="switch ' + (a.on ? 'on' : '') + '" data-act="ad18" aria-label="Aç/kapat"></button></div>' +
      (a.on ? '<div class="set-row"><div class="grow">' + Lx('Koyu başlasın', 'Dark from') + '</div><input type="time" class="input slim" id="ad18F" style="max-width:110px" value="' + a.from + '"></div><div class="set-row"><div class="grow">' + Lx('Açık başlasın', 'Light from') + '</div><input type="time" class="input slim" id="ad18T" style="max-width:110px" value="' + a.to + '"></div>' : '');
    const k = h.lastIndexOf('</div>'); return h.slice(0, k) + rows + h.slice(k);
  };
})();
Object.assign(ACTIONS, {
  'ad18': async () => { const st = settings(); st.autoDark = Object.assign(ad18(), { on: !ad18().on }); await saveSettings(); },
  'ac18-x': async () => { const st = settings(); delete st.accentCustom; await saveSettings(); },
  'rd18': async el => { const st = settings(); st.radius = el.dataset.v; await saveSettings(); }
});
document.addEventListener('change', async e => {
  const id = e.target.id; if (id === 'ac18') { const st = settings(); st.accentCustom = e.target.value; await saveSettings(); }
  else if (id === 'ad18F' || id === 'ad18T') { const st = settings(); st.autoDark = Object.assign(ad18(), { [id === 'ad18F' ? 'from' : 'to']: e.target.value || (id === 'ad18F' ? '20:00' : '07:00') }); await saveSettings(); }
});
setInterval(() => { if (ad18().on) { const m = currentTheme(); if (document.documentElement.dataset.theme !== m) applyTheme(); } }, 60000);

/* ===================== Bu sürümde yeni ===================== */
HIST.unshift(['5.9', 'Bölüm adları baştan (sıfırlandı, normal/ironik/esprili 7’şer seçenek, kaymıyor); birleşenler: Günlük, Zaman ve gökyüzü, Odak kartı, oyun salonunda Bugün, Posta şeridi, Menü kısayolları, Bildirimler ve ses; her sayfaya üç yenilik.']);
NEW54.splice(0, NEW54.length,
  ['🏷', 'Bölüm adları', 'Adlar sıfırlandı. Her bölüm için 7 normal, 7 ironik, 7 esprili ad; bölüme dokun, sekmeden seç. Seçince sayfa artık kaymıyor. Eskileri “Eski adlarımı geri getir” ile dönebilir.'],
  ['🧩', 'Birleşenler', 'Ufuk’ta Bir satır + Günün sorusu + 3 güzel şey = Günlük; Zaman + Gökyüzü + Dünya saatleri tek kart. Bugün’de günün önceliği haftanın hedefleriyle, boş zaman zaman çizgisinde. Oyun salonunda görev ve bugünün oyunları, Posta’da süzgeç ve günün özeti, Menü’de sık açtıkların ve son baktıkların, Ayarlar’da bildirimler ve ses birlikte.'],
  ['🌅', 'Bugün', 'Tek dokunuşla ruh hâli; bitenleri gizle (👁); sıradaki görevin yanında ⏱ odaklan.'],
  ['📅', 'Ajanda', 'Tarihsizleri planla; önümüzdeki haftayı takvim dosyası (.ics) olarak paylaş; gün başlığında iş sayısı ve tahmini süre.'],
  ['🔭', 'Ufuk', 'Günün sorusu; bu yılın 3 hedefi (%10’luk ilerleme); gelecekteki kendine mektup (1, 3, 6 ay ya da 1 yıl sonra açılır).'],
  ['📝', 'Bilgi', 'Not yazarken kelime sayısı; renge göre süz; notlardaki bütün bağlantılar tek listede.'],
  ['✉️', 'Posta', 'Maili nota kaydet; aynı gönderenin hepsini arşivle; “Unutulanlar”: 7 günden eski okunmamışlar.'],
  ['🧮', 'Araçlar', 'Hızlı hesapta “15:00 londra” ve “25 aralık kaç gün”; araçları gizleme.'],
  ['🎮', 'Oyunlar', 'Oyunları düzenle (gizle, basılı tutup öne al); günlük süre sınırı; bugünün sonuçları.'],
  ['☰', 'Menü', 'Hızlı not; bugünün özeti; menü satırlarını gizleme.'],
  ['⚙️', 'Ayarlar', 'Görünüm: kendi vurgu rengin, köşeler (keskin/normal/yuvarlak), belli saatlerde otomatik koyu mod.']);
