/* PUSULA 5.1 — günün sözü (atasözü yerine) ve tarihte bugün */

/* ===================== günün sözü: geçmişten bugüne gelen sözler ===================== */
const SOZ = [
  ['Yurtta sulh, cihanda sulh.', 'Mustafa Kemal Atatürk'],
  ['Hayatta en hakiki mürşit ilimdir.', 'Mustafa Kemal Atatürk'],
  ['Egemenlik kayıtsız şartsız milletindir.', 'Mustafa Kemal Atatürk'],
  ['Öğretmenler, yeni nesil sizin eseriniz olacaktır.', 'Mustafa Kemal Atatürk'],
  ['Muhtaç olduğun kudret, damarlarındaki asil kanda mevcuttur.', 'Mustafa Kemal Atatürk'],
  ['İlim ilim bilmektir, ilim kendin bilmektir. Sen kendini bilmezsen, ya nice okumaktır.', 'Yunus Emre'],
  ['Gelin tanış olalım, işi kolay kılalım; sevelim sevilelim, dünya kimseye kalmaz.', 'Yunus Emre'],
  ['Sen sana ne sanırsan, ayruğa da onu san.', 'Yunus Emre'],
  ['Bir kez gönül yıktın ise, bu kıldığın namaz değil.', 'Yunus Emre'],
  ['Dün dünde kaldı cancağızım; bugün yeni şeyler söylemek lazım.', 'Mevlânâ'],
  ['Hamdım, piştim, yandım.', 'Mevlânâ'],
  ['Eline, beline, diline sahip ol.', 'Hacı Bektaş-ı Veli'],
  ['Okunacak en büyük kitap insandır.', 'Hacı Bektaş-ı Veli'],
  ['Âyinesi iştir kişinin, lâfa bakılmaz.', 'Ziya Paşa'],
  ['Halk içinde muteber bir nesne yok devlet gibi; olmaya devlet cihanda bir nefes sıhhat gibi.', 'Kanuni Sultan Süleyman (Muhibbî)'],
  ['Âdemoğulları birbirinin azasıdır; zira yaratılışta bir özdendirler.', 'Sadi Şirazi'],
  ['Ye kürküm ye!', 'Nasreddin Hoca'],
  ['Sorgulanmamış bir hayat, yaşanmaya değmez.', 'Sokrates'],
  ['Bildiğim tek şey, hiçbir şey bilmediğimdir.', 'Sokrates'],
  ['Aynı nehirde iki kez yıkanılmaz.', 'Herakleitos'],
  ['Başlangıç, işin en önemli kısmıdır.', 'Platon'],
  ['Eğitimin kökleri acı, meyveleri tatlıdır.', 'Aristoteles'],
  ['Kendini bil.', 'Delfi Tapınağı yazıtı'],
  ['Gölge etme, başka ihsan istemem.', 'Diyojen'],
  ['Az ile yetinmeyene hiçbir şey yetmez.', 'Epikuros'],
  ['Bizi rahatsız eden olaylar değil, olaylar hakkındaki yargılarımızdır.', 'Epiktetos'],
  ['Hayatımız, düşüncelerimizin eseridir.', 'Marcus Aurelius'],
  ['Hayat kısa değil; biz onun çoğunu boşa harcıyoruz.', 'Seneca'],
  ['Önemli olan ne kadar uzun değil, ne kadar iyi yaşadığındır.', 'Seneca'],
  ['Bahçesi ve kütüphanesi olanın hiçbir eksiği yoktur.', 'Cicero'],
  ['Damlayan su taşı deler.', 'Ovidius'],
  ['Günü yakala.', 'Horatius'],
  ['Geldim, gördüm, yendim.', 'Jül Sezar'],
  ['Bana bir dayanak noktası verin, dünyayı yerinden oynatayım.', 'Arşimet'],
  ['Bildiğini bildiğini, bilmediğini bilmediğini bilmek; işte bilgi budur.', 'Konfüçyüs'],
  ['Bin millik yolculuk tek bir adımla başlar.', 'Lao Tzu'],
  ['Düşmanını ve kendini tanırsan, yüz savaşta tehlikeye düşmezsin.', 'Sun Tzu'],
  ['Olmak ya da olmamak, işte bütün mesele bu.', 'William Shakespeare'],
  ['Ne biliyorum ki?', 'Michel de Montaigne'],
  ['Düşünüyorum, öyleyse varım.', 'René Descartes'],
  ['Kalbin, aklın bilmediği nedenleri vardır.', 'Blaise Pascal'],
  ['Bilgi güçtür.', 'Francis Bacon'],
  ['Daha uzağı görebildiysem, devlerin omuzlarında durduğum içindir.', 'Isaac Newton'],
  ['Yine de dönüyor.', 'Galileo Galilei'],
  ['Mükemmel, iyinin düşmanıdır.', 'Voltaire'],
  ['Aklını kullanma cesaretini göster!', 'Immanuel Kant'],
  ['Bilmek yetmez, uygulamak gerekir; istemek yetmez, yapmak gerekir.', 'Johann Wolfgang von Goethe'],
  ['Hayat geriye bakılarak anlaşılır, ama ileriye doğru yaşanır.', 'Søren Kierkegaard'],
  ['Beni öldürmeyen şey, beni güçlendirir.', 'Friedrich Nietzsche'],
  ['Mutlu aileler birbirine benzer; her mutsuz aile kendince mutsuzdur.', 'Lev Tolstoy'],
  ['Güzellik dünyayı kurtaracak.', 'Fyodor Dostoyevski'],
  ['Zamanı gelmiş bir fikirden daha güçlü hiçbir şey yoktur.', 'Victor Hugo'],
  ['Dâhilik yüzde bir ilham, yüzde doksan dokuz terdir.', 'Thomas Edison'],
  ['Hayal gücü bilgiden daha önemlidir.', 'Albert Einstein'],
  ['Hayatta korkulacak hiçbir şey yoktur, yalnızca anlaşılacak şeyler vardır.', 'Marie Curie'],
  ['Yarın yapacak bir işin varsa, bugün yap.', 'Benjamin Franklin'],
  ['Kaybedilen zaman bir daha asla bulunmaz.', 'Benjamin Franklin'],
  ['Gerçek, suyun üstüne çıkan yağ gibi, yalanın üstüne çıkar.', 'Miguel de Cervantes'],
  ['İnsan, ne kadar düşünürse o kadar az konuşur.', 'Montesquieu'],
  ['Kendi bahçemizi işlemeliyiz.', 'Voltaire'],
  ['Nerede kitap yakılırsa, sonunda insanlar da yakılır.', 'Heinrich Heine'],
  ['Hiçbir şey yerinde durmaz; her şey akar.', 'Herakleitos'],
  ['Cesaret, korkuya direnmek ve onu yenmektir; korkunun yokluğu değil.', 'Mark Twain'],
  ['Öğreterek öğreniriz.', 'Seneca'],
  ['Talih cesurlardan yanadır.', 'Terentius'],
  ['İnsan doğası gereği bilmek ister.', 'Aristoteles'],
  ['Yarım bilgi, hiç bilgisizlikten daha tehlikelidir.', 'Alexander Pope'],
  ['Ya ben İstanbul’u alırım, ya İstanbul beni.', 'Fatih Sultan Mehmet'],
  ['Tecrübe, herkesin hatalarına verdiği addır.', 'Oscar Wilde'],
  ['Hepimiz çamurun içindeyiz, ama bazılarımız yıldızlara bakıyor.', 'Oscar Wilde'],
  ['Söz ola kese savaşı, söz ola kestire başı.', 'Yunus Emre'],
  ['Bilgi, ruhun gıdasıdır.', 'Platon'],
  ['Nereye gideceğini bilmeyene hiçbir rüzgâr yardım etmez.', 'Seneca'],
  ['En iyi intikam, ona benzememektir.', 'Marcus Aurelius'],
  ['Önce ne olmak istediğini kendine söyle; sonra yapman gerekeni yap.', 'Epiktetos'],
  ['Başkalarını bilen bilgedir; kendini bilen aydınlanmıştır.', 'Lao Tzu'],
  ['Dost, iki bedende yaşayan tek bir ruhtur.', 'Aristoteles'],
  ['Benim naçiz vücudum elbet bir gün toprak olacaktır, fakat Türkiye Cumhuriyeti ilelebet payidar kalacaktır.', 'Mustafa Kemal Atatürk'],
  ['Dünyanın en büyük şeyi, kendine ait olmayı bilmektir.', 'Michel de Montaigne'],
  ['İnsan düşünen bir kamıştır.', 'Blaise Pascal'],
  ['Her yüce şey, nadir olduğu kadar zordur.', 'Baruch Spinoza'],
  ['İnsan özgür doğar, oysa her yerde zincire vurulmuştur.', 'Jean-Jacques Rousseau'],
  ['Hayat kısa, sanat uzun.', 'Hipokrat'],
  ['Tarih, hayatın öğretmenidir.', 'Cicero'],
  ['Karakter, insanın kaderidir.', 'Herakleitos'],
  ['Ben gelmedim dava için, benim işim sevi için.', 'Yunus Emre']
];
/* not: güvenilir bir kaynağı olmayan "atfedilen" sözler bilerek alınmadı */
function soz(off) { const d = parseYmd(today()), n = Math.floor((d - new Date(d.getFullYear(), 0, 0)) / 86400000); return SOZ[(n * 7 + d.getFullYear() + (off || 0)) % SOZ.length]; }
let sozOff = 0;
ACTIONS['soz-next'] = () => { sozOff++; const s = soz(sozOff), el = $('.vh-soz'); if (el) { el.querySelector('q').textContent = s[0]; el.querySelector('span').textContent = '— ' + s[1]; } };

/* ===================== tarihte bugün (Vikipedi) ===================== */
const OTD = { busy: false, data: null };
function otdKey() { const d = new Date(); return (isEn() ? 'en' : 'tr') + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }
function otdLoad() {
  if (OTD.data && OTD.data.key === otdKey()) return OTD.data;
  try { const c = JSON.parse(lsGet('pusula.otd', 'null')); if (c && c.key === otdKey()) { OTD.data = c; return c; } } catch (e) { /* yok */ }
  otdFetch(); return null;
}
async function otdFetch() {
  if (OTD.busy || !navigator.onLine || settings().otd === false) return; OTD.busy = true;
  const key = otdKey(), lang = key.slice(0, 2), mm = key.slice(3, 5), dd = key.slice(6, 8);
  const urls = ['https://' + lang + '.wikipedia.org/api/rest_v1/feed/onthisday/all/' + mm + '/' + dd, 'https://api.wikimedia.org/feed/v1/wikipedia/' + lang + '/onthisday/all/' + mm + '/' + dd];
  const slim = arr => (arr || []).filter(x => x && x.text).map(x => { const p = (x.pages || [])[0] || {}; return { y: x.year, t: x.text, u: ((p.content_urls || {}).mobile || {}).page || ((p.content_urls || {}).desktop || {}).page || '' }; });
  for (const u of urls) {
    try {
      const r = await fetch(u); if (!r.ok) continue; const j = await r.json();
      const data = { key, sel: slim(j.selected), ev: slim(j.events), bi: slim(j.births), de: slim(j.deaths), ho: slim(j.holidays) };
      if (!data.sel.length && !data.ev.length) continue;
      [data.sel, data.ev, data.bi, data.de].forEach(a => a.sort((a, b) => (b.y || 0) - (a.y || 0)));
      OTD.data = data; lsSet('pusula.otd', JSON.stringify(data)); OTD.busy = false;
      if (S.tab === 'today' && !$('#sheetRoot').classList.contains('open')) bgRender(); return;
    } catch (e) { /* sıradaki adres */ }
  }
  OTD.busy = false;
}
function otdPick(d) { // ana sayfada: seçilmişlerden 3 olay, yoksa olaylardan
  const src = d.sel.length >= 3 ? d.sel : d.sel.concat(d.ev), seen = new Set(), out = [];
  for (const x of src) { if (seen.has(x.t)) continue; seen.add(x.t); out.push(x); if (out.length === 3) break; }
  return out.sort((a, b) => (a.y || 0) - (b.y || 0));
}
const otdYear = y => y < 0 ? Lx('MÖ ' + (-y), (-y) + ' BC') : String(y);
function otdCard() {
  if (settings().otd === false) return ''; const d = otdLoad(); if (!d) return '';
  const it = otdPick(d); if (!it.length) return '';
  return '<section class="card otd"><div class="otd-h"><b>' + icon('clock', 'sm') + ' ' + Lx('Tarihte bugün', 'On this day') + '</b><span class="muted sm">' + esc(fmtLong(today()).split(' ').slice(0, 2).join(' ')) + '</span></div>' +
    it.map(x => '<div class="otd-row"><b>' + otdYear(x.y) + '</b><span>' + esc(x.t) + '</span></div>').join('') +
    '<button class="link otd-more" data-act="otd-open">' + Lx('Bugün tarihte başka neler oldu?', 'More from this day') + '</button></section>';
}
let otdTab = 'ev';
function otdSheet() {
  const d = otdLoad(); if (!d) return toast(navigator.onLine ? Lx('Yükleniyor, birazdan tekrar dene', 'Loading, try again shortly') : Lx('İnternet gerekli', 'Internet needed'));
  const tabs = [['ev', Lx('Olaylar', 'Events'), d.ev.length ? d.ev : d.sel], ['bi', Lx('Doğumlar', 'Births'), d.bi], ['de', Lx('Ölümler', 'Deaths'), d.de]].filter(x => x[2].length);
  if (!tabs.some(x => x[0] === otdTab)) otdTab = tabs[0][0]; const cur = tabs.find(x => x[0] === otdTab);
  openSheet(sheetHead(Lx('Tarihte bugün · ', 'On this day · ') + esc(fmtShort(today()))) + '<div class="sheet-body"><div class="seg tool-seg">' + tabs.map(t => '<button class="' + (t[0] === otdTab ? 'on' : '') + '" data-act="otd-tab" data-k="' + t[0] + '">' + t[1] + ' <small>' + t[2].length + '</small></button>').join('') + '</div>' +
    '<div class="otd-list">' + cur[2].map(x => (x.u ? '<a class="otd-row" href="' + esc(x.u) + '" target="_blank" rel="noopener">' : '<div class="otd-row">') + '<b>' + otdYear(x.y) + '</b><span>' + esc(x.t) + '</span>' + (x.u ? '</a>' : '</div>')).join('') + '</div>' +
    '<p class="muted sm">' + Lx('Kaynak: Vikipedi. Bir satıra dokununca maddesi açılır.', 'Source: Wikipedia. Tap a row to open the article.') + '</p></div>');
}
Object.assign(ACTIONS, { 'otd-open': () => otdSheet(), 'otd-tab': el => { otdTab = el.dataset.k; otdSheet(); } });

/* ===================== Bugün ekranına yerleştir ===================== */
(function () {
  const vt = viewToday;
  window.viewToday = function () {
    let h = vt().replace(/<div class="vh-prov">[\s\S]*?<\/div>/, ''); // eski atasözü
    if (settings().proverb !== false) { const s = soz(sozOff), q = '<button class="vh-soz" data-act="soz-next" title="' + esc(Lx('Başka bir söz', 'Another quote')) + '"><q>' + esc(s[0]) + '</q><span>— ' + esc(s[1]) + '</span></button>'; h = h.includes('<div class="vh-line">') ? h.replace('<div class="vh-line">', q + '<div class="vh-line">') : q + h; }
    return h + otdCard();
  };
})();
/* ayarlar: "Günün atasözü" yerine "Günün sözü" + "Tarihte bugün" */
(function () {
  const vs = viewSettings;
  window.viewSettings = function () {
    let h = vs(); if (S.tab !== 'settings' || !h.includes('data-k="proverb"')) return h;
    h = h.replace(tr('Günün atasözü'), Lx('Günün sözü', 'Quote of the day')).replace(tr('Bugün ekranında selamın altında'), Lx('Geçmişten bugüne gelen bir söz; dokununca başkası', 'A quote from history; tap for another'));
    const st = settings(), row = '<div class="set-row"><div class="grow"><div>' + Lx('Tarihte bugün', 'On this day') + '</div><div class="sub">' + Lx('Bugün ekranının altında; Vikipedi’den, internet gerekir', 'At the bottom of Today; from Wikipedia') + '</div></div><button class="switch ' + (st.otd !== false ? 'on' : '') + '" data-act="v10-otd" aria-label="Aç/kapat"></button></div>';
    const i = h.indexOf('data-k="proverb"'), j = h.indexOf('</div>', h.indexOf('</button>', i)); // anahtarın satır sonu
    return j > 0 ? h.slice(0, j + 6) + row + h.slice(j + 6) : h;
  };
})();
ACTIONS['v10-otd'] = async () => { const st = settings(); st.otd = st.otd === false; await saveSettings(); if (st.otd) otdFetch(); };
window.addEventListener('online', () => { if (settings().otd !== false && !otdLoad()) otdFetch(); });

/* 5.1.1: İ için çizilen yapay nokta garip duruyordu (kullanıcı, 17 Aralık). Yazı tipinin kendi İ'si yeterince net:
   yapay nokta kaldırıldı, harfler biraz büyük ve kalın kalıyor. */
window.g7Dots = function () {};
G7_TRL[3][0][1] = 'BÜYÜK (İ ve I)';
EN['BÜYÜK (İ ve I)'] = 'UPPERCASE (İ and I)';
