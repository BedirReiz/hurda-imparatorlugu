# Test raporu — sürüm 2.0

## Sonuçlar
| Test | Sonuç |
|---|---|
| Mantık testleri (`test/logic.js`) | 1120 / 1120 |
| Tarayıcı testleri, dokunma olaylarıyla (`test/e2e.py`, Chromium) | 136 / 136 |
| 308 hurdanın (230 gerçek otomobil modeli dahil) söküm sahnesinde sonuna kadar sökülmesi (`test/sound.py`) | 308 / 308 |
| Ekonomi botu, elle başlangıç, 8 farklı başlangıç (`test/economy.js`) | 8 / 8 borcu kapattı |
| Sürüm 1.x kaydının 2.0'da açılması (tarayıcıda) | Para, araçlar, parçalar korundu; eski ekipman yeni aletlere çevrildi |

## 2.0'da denenenler
| Başlık | Nasıl denendi |
|---|---|
| Elle başlangıç | Yeni oyunda alet yok; silecek, kol, sinyal, teyp elle sökülüyor; cıvata alet olmadan sökülmüyor |
| Alet mağazası | Ucuz, orta ve profesyonel alet alındı; aşınma, kırılma, tamir ücreti, pas spreyi |
| Bağlantı türleri | Cıvata, paslı cıvata, klips, soket, yapıştırma, kaynak; yanlış aletin reddi; kırılan cıvata, çatlayan cam |
| Sıvılar | Yakıt, yağ, antifriz boşaltma; boşaltmadan sökünce dökülme, leke ve ceza |
| Parça testi | Multimetre ve arıza tespit cihazıyla sağlam/arızalı sonucu, fiyata etkisi |
| Motor revizyonu | Söküm, temizlik, tork aşamaları; revizyonun zarar ettirmediği ve aşırı kâr getirmediği |
| İlan sitesi | İlan verme ve kaldırma, mesaj, karşı teklif, dolandırıcı mesajı ve uyarı, şikâyet |
| Müşteri pazarlığı | Uygun parça, teklif, düşük teklif veren müşteri, vazgeçme |
| Hurdalık düzeni | Çöp, raf kapasitesi, düzen yüzdesi, belediye cezası, araç sürükleyerek yer değiştirme |
| Hava ve mevsim | Yağmurda pas artışı, karda bazı bölgelerin kapanması |
| Kayıt | Yenilemeden sonra devam, eski sürüm kaydının dönüşümü, yedekten açılma |

## Ekonomi ölçümü (bot, orta beceri, 12 saat)
- Restorasyon garajı: yaklaşık 5–12 dakika
- Miras borcunun kapanması: yaklaşık 2,4–3,5 saat (1.0'da 1,3–3 saatti; istenen ek zorluk)
- İlk fabrika: yaklaşık 8–9 saat
- 1 milyon TL servet: yaklaşık 10–12 saat

Bunlar tahmini sürelerle oynayan bir botun sonucudur, gerçek oyuncu farklı hızda ilerler.

## Test sırasında bulunup düzeltilenler
- Kayıtlı oyunla açılışta yeni ekran dosyası geç yüklendiği için oyun açılmıyordu; artık bütün dosyalar yüklendikten sonra başlıyor.
- Servet hesabı bozuk bir sayı üretirse sıralama 1. çıkıp büyük başarım ödülü veriyordu; artık bu durumda ödül verilmiyor.
- Motor revizyonu fazla kârlıydı; ücret ve fiyat etkisi dengelendi.

## Denenmeyenler ve sınırlar
- Gerçek iPhone, iPad veya Android telefonda denenmedi; testler masaüstü Chromium'un telefon taklidiyle ve Android 13 emülatöründe yapıldı. Safari ayrıca denenmedi.
- Gerçek marka ve model adları kullanılıyor (logo yok). Oyun mağazada satılacak veya yayımlanacaksa bu adlar marka hakkı sorunu doğurabilir; o durumda kurgusal adlara dönmek gerekir.
- Arabalar gerçek modellerin birebir çizimi değildir; gövde tipine göre (sedan, hatchback, kamyonet, spor vb.) ortak çizimler kullanılır.
- 60 FPS gerçek cihazda ölçülmedi. Sesler kulakla dinlenip ayarlanmadı. iPhone tarayıcıları titreşimi desteklemez.
