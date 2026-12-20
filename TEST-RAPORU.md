# Test raporu — sürüm 1.0

## Sonuçlar
| Test | Sonuç |
|---|---|
| Mantık testleri (`test/logic.js`) | 630 / 630 |
| Tarayıcı testleri, dokunma olaylarıyla (`test/e2e.py`, Chromium) | 124 / 124 |
| 124 hurdanın tamamının söküm sahnesinde sonuna kadar sökülmesi (`test/sound.py`) | 124 / 124 |
| Ekonomi botu, 8 farklı başlangıç (`test/economy.js`) | 8 / 8 borcu kapattı |

## İstenen başlıklar
| Başlık | Nasıl denendi |
|---|---|
| Dokunmatik söküm | Cıvataya basılı tutup çevirme, parçayı sürükleyip çıkarma, engelli parça |
| Hurda satın alma | Pazarlık sınırı, nakit, park yeri, iki kez alma |
| Parça hesabı | 124 hurdada parça ağırlıkları ve değerleri toplamı tutuyor |
| Restorasyon | Dokuz işlem aşaması ve satış/sergi adımı tarayıcıda baştan sona |
| Kapasite | Dolu depoya parça girmiyor, taşan malzeme kaybolmadan satılıyor |
| Satış, borç | Tekrar satış ve tekrar ödül yok, fazla ödeme kesiliyor, nakit eksiye düşmüyor |
| Fabrika | Hammadde veya enerji parası bitince üretim duruyor, çıktı girdiden ağır olamıyor |
| Çevrimdışı | İkisi kapalıyken borç dahil hiçbir şey ilerlemiyor; 12 saat sınırı; aynı süre iki kez sayılmıyor; saati geri almak kazandırmıyor |
| Kayıt | Yenilemeden sonra devam, bozuk kayıtta yedekten açılma, bozuk kodun reddi |
| İnternetsiz | Sunucu kapatılıp bağlantı kesilerek yeniden açıldı |
| Ekran boyları | 320×568'den 1180×820'ye yedi boy, dikey ve yatay |
| Uzun oyun | 400 oyun günü × 4, tutarsızlık yok |

## Ekonomi ölçümü (bot, orta beceri, 12 saat)
- Restorasyon garajı: yaklaşık 5–10 dakika
- Miras borcunun kapanması: yaklaşık 1,3–3 saat
- İlk fabrika: yaklaşık 6–8 saat
- 1 milyon TL servet: yaklaşık 8–10 saat

Bunlar tahmini sürelerle oynayan bir botun sonucudur, gerçek oyuncu farklı hızda ilerler. Dünya birinciliği denenen sürede görülmedi; çok uzun vadeli hedeftir.

## Denenmeyenler ve sınırlar
- Gerçek iPhone, iPad veya Android telefonda denenmedi; testler masaüstü Chromium'un telefon taklidiyle yapıldı. Safari ayrıca denenmedi.
- 60 FPS hedeflendi, gerçek cihazda ölçülmedi. Ölçülen yalnızca çizim komutlarının hazırlanma süresidir.
- Sesler hatasız çalışıyor, ama kulakla dinlenip ayarlanmadı.
- iPhone tarayıcıları titreşimi desteklemez.
- Görseller kodla çizilmiş 2D görsellerdir: pas, ışık ve metal detaylıdır, fotoğraf gerçekliğinde değildir. Bazı motosikletler, buzdolabı gibi ürünler ve benzer makineler ortak gövde çizimini paylaşır.
- Araçlar yandan çizildiği için tekerlekler ön ve arka çift olarak sökülür.
- Aksesuar ve özel tasarım modifiyesi yalnızca otomobil gövdeli araçlardadır.
- "Sınırsız şirket geliştirme": fabrika ve şube seviyelerinin sınırı yoktur; hurdalık binalarının bir üst seviyesi vardır.
