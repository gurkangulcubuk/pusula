# PUSULA: Claude için çalışma kuralları

PUSULA tek kullanıcılı, Türkçe, telefonda çalışan bir planlama uygulaması (PWA). Çatı yok, paket yok: düz HTML, CSS, JavaScript. `main` dalına giden her şey GitHub Pages ile yayına çıkar: https://gurkangulcubuk.github.io/pusula/

## Bozulmaması gerekenler

- **Veri.** Kullanıcının kaydını silen, sıfırlayan, üstüne yazan kod kendiliğinden çalışmaz. Silme yalnız dokunuşla, onayla ve geri alma düğmesiyle olur. Alan adı ya da kayıt biçimi değişecekse eski kayıt da okunmalıdır. Bir kereye mahsus "sıfırlama" kodu yazma.
- **Sırlar.** Depo herkese açık. Anahtar, belirteç, kişisel kayıt, e-posta, telefon buraya girmez. Claude ve Google anahtarları yalnız Cloudflare köprüsünde durur (`bridge/worker.js`); uygulamaya anahtar isteyen alan koyma.
- **Sadelik.** Yönetim sayfanın üstündeki tek sıra düğmede (en çok 5), ekleme sağ alttaki tek artıda. Aynı şey ekranda iki yerde durmaz. Yeni özellik sayfaya kart olarak değil, Tümü'ne (`add27`) ya da artı penceresine (`T33`) girer.
- **Görünüm.** Nötr zemin, tek vurgu rengi; vurgu yalnız seçili yer ve ana düğmede, kırmızı yalnız gecikende. Dokunma alanı en az 44 px, yazı en az 14 px, yana taşma yok, düğme altında kalan içerik yok. Beş eski arayüz ve "Sade" seçilebilir kalır.
- **Dil.** Kısa, düz Türkçe. Hata iletisi ne olduğunu ve ne yapılacağını söyler. Metinler `Lx('Türkçe', 'English')` ile iki dilde yazılır.
- Nokta ya da rozet çıkıyorsa nedeni sayfada yazar, bakılınca söner.
- İstenmeyen oyun, araç, günlük harcama defteri, alarm ekleme. Şiir, şarkı sözü koyma; alıntının kaynağı doğrulanmış olmalı.

## Kod düzeni

- Dosyalar üst üste biner: `app.js` → … → `v36.js` → `bridge.js`. Sonraki dosya öncekinin fonksiyonunu sarar: `const o = render; window.render = function () { const r = o.apply(this, arguments); …; return r; }`. Yalnız `function` ile tanımlananlar böyle sarılır; `const` olanı yerinde düzelt.
- Bütün dosyalar aynı genel alanı paylaşır: yeni üst düzey adlara dosya numarası ekle (`plan37`), çakışma bütün dosyayı durdurur.
- Kayıtlar: `S.items`, `list('task')`, `save(it, { silent: true })`, `put30(it)`. Türler: task, event, routine, habit, goal, note, proj, wait, imp, wal (cüzdan), wo (antrenman), devnote (güncelleme isteği), tooldata (`tdGet/tdSet`), settings. Hepsi Drive ile kayıt kayıt birleşir.
- Ekran: `render()`; pencere `sheet27(başlık, gövde, alt)`; form `form30({...})`; bildirim ve geri al `say26(ileti, geriAlFonksiyonu)`; düğme `data-act="ad"` ve `ACTIONS['ad']`.
- Cüzdan (`v31.js`, `v34.js`): `wal` = { kind, amt, day, from, to, cnt, st: [{ m: 'YYYY-AA', a }], mo: { 'YYYY-AA': { p, a, n } } }.
- Maaş (`v35.js`): vergi sayıları yalnız `BR35` satırında. Resmî dilimler çıkınca `b` değerlerini ve `ok: 1` yaz, kaynağı yorumda belirt.
- Deneme alanı (`v35.js`): `window.DNM` açıkken `localStorage` oturum deposudur, veritabanı `pusula-deneme`dir, ağ kapalıdır. Gerçek veriye dokunan yeni bir yol eklersen burada da kapat.
- Claude (`v36.js`): sohbet `/claude`, istek `/gorev` üzerinden köprüye gider. Köprü değişirse `worker.js` ile `worker.txt` aynı kalmalı; kullanıcı kodu elle yapıştırır, bunu ona söyle.

## Sürüm çıkarma

1. Küçük işte ilgili dosyayı düzelt, büyük işte yeni `vNN.js` / `vNN.css` aç; `index.html`e (`bridge.js`ten önce) ve `sw.js` içindeki `ASSETS`e ekle.
2. `v36.js` sonundaki `HIST` ve gerekiyorsa `NEW54` metnine kullanıcının anlayacağı bir cümle yaz.
3. `for f in *.js; do node --check $f; done` ve `python3 test/duman.py`. İkisi de temiz olmalı. Değiştirdiğin ekranın görüntüsünü alıp gözle bak.
4. **Her dosya değişikliğinden sonra** `python3 build.py X.Y.Z`. Özetler tutmazsa telefon yeni sürümü kurmaz.
5. Commit ilk satırı `X.Y.Z: ne değişti`; istek uygulamadan geldiyse son satırlara `İstek: P…` kimliği. `main`e gönder, `gh run list -L 1` ya da Actions sayfasıyla yayının bittiğini doğrula.
6. Kullanıcıya kısa Türkçe özet: ne değişti, nerede.
