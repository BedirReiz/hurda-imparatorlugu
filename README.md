# Hurda İmparatorluğu — Hurdadan Servete

HTML5, CSS, JavaScript ve Canvas 2D ile yazılmış, Türkçe, internetsiz çalışan hurdacılık ve restorasyon simülasyonu. Oyun motoru, sunucu, üyelik ve ücretli API yoktur. Bütün görseller ve sesler kodla üretilir. Sürüm 2.0'dan itibaren otomobiller gerçek marka ve model adlarıyla geçer; logo, amblem ve marka yazısı yoktur.

## Çalıştırma
Klasörü herhangi bir web sunucusundan aç: `python3 -m http.server` ve `http://localhost:8000`. `index.html` dosyasına çift tıklamak da oyunu açar, fakat internetsiz kurulum (PWA) için https adresi gerekir.

## Telefona kurma
- **iPhone / iPad:** Siteyi Safari'de aç → Paylaş → Ana Ekrana Ekle.
- **Android:** Siteyi Chrome'da aç → menü (⋮) → Uygulamayı yükle.
- İlk açılıştan sonra internetsiz çalışır. Kayıt o cihazdaki tarayıcıda durur; Şirket → Ayarlar → Yedek kodu al.

## Dosyalar
| Dosya | İçerik |
|---|---|
| `js/data.js` | Hurdalar, parçalar, malzemeler, bölgeler, ekipman, başarımlar |
| `js/slots.js` | Her hurdanın sökülebilir parça yerleşimi |
| `js/core.js`, `js/core2.js` | Ekonomi, borç, çalışan, fabrika, olay, kayıt, çevrimdışı hesap |
| `js/art.js`, `js/scene.js` | Araç, parça, doku ve sahne çizimleri |
| `js/stage.js` | Dokunmatik söküm ve restorasyon mini oyunları |
| `js/ui.js`, `js/main.js`, `js/audio.js` | Ekranlar, buton eylemleri, sesler |
| `js/ui2.js` | 2.0 ekranları: alet mağazası, parça testi, motor revizyonu, ilan sitesi, müşteri pazarlığı, hurdalık düzeni |
| `sw.js`, `manifest.webmanifest`, `icons/` | PWA |
| `test/` | Testler: `node test/logic.js`, `node test/economy.js`, `python3 test/e2e.py` |

Dosya değiştirince `sw.js` içindeki `hurda-v5` sürümünü artır; yoksa telefonlar eski sürümü gösterir.

Yazı tipi: Barlow Condensed (SIL Open Font License, `fonts/OFL.txt`).
