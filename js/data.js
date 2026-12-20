/* Hurda İmparatorluğu — oyun verileri. Bütün marka, kişi, şirket ve ülkeler kurgusaldır. */
const D = {};

/* ---------- Malzemeler: ad, kg fiyatı, renk ---------- */
D.mats = {
  demir:{n:'Demir',p:0.9,c:'#7d7f84'}, celik:{n:'Çelik',p:1.3,c:'#a9b3bd'}, bakir:{n:'Bakır',p:19,c:'#c9743a'},
  alu:{n:'Alüminyum',p:6.5,c:'#cfd6dc'}, pirinc:{n:'Pirinç',p:12,c:'#c9a94a'}, plastik:{n:'Plastik',p:0.7,c:'#4f7fa8'},
  cam:{n:'Cam',p:0.35,c:'#9fd0cf'}, lastik:{n:'Lastik',p:0.55,c:'#3b3b3e'}, elek:{n:'Elektronik bileşen',p:15,c:'#3f9a5b'},
  gumus:{n:'Gümüş',p:1900,c:'#e6ebf0'}, altin:{n:'Altın',p:92000,c:'#f0c244'}, titan:{n:'Titanyum',p:48,c:'#8f98a8'},
  alasim:{n:'Nadir alaşım',p:110,c:'#9a7fd0'}
};

/* ---------- Aletler (söküm sırasında seçilen) ---------- */
D.tools = {
  anahtar:{n:'Anahtar'}, tornavida:{n:'Tornavida'}, levye:{n:'Levye'}, kesici:{n:'Kesici'}
};

/* ---------- Parça türleri ----------
   n ad, t doğru alet, b bağlantı sayısı, s değer payı, w ağırlık payı, m malzeme oranları, h ağır (kaldırıcı ister), k güvenli hazırlık ister */
D.parts = {
  tekerlek:{n:'Tekerlek',t:'anahtar',b:4,s:6,w:2,m:{lastik:.5,alu:.3,celik:.2}},
  kapi:{n:'Kapı',t:'anahtar',b:3,s:7,w:3,m:{celik:.72,cam:.13,plastik:.12,bakir:.03}},
  kaput:{n:'Kaput',t:'anahtar',b:2,s:6,w:2,m:{celik:.9,alu:.1}},
  far:{n:'Far',t:'tornavida',b:2,s:4,w:.4,m:{plastik:.55,cam:.3,bakir:.05,elek:.1}},
  stop:{n:'Stop lambası',t:'tornavida',b:2,s:2,w:.3,m:{plastik:.8,bakir:.05,elek:.15}},
  tampon:{n:'Tampon',t:'tornavida',b:3,s:4,w:1,m:{plastik:.6,celik:.4}},
  aku:{n:'Akü',t:'anahtar',b:2,s:4,w:1.4,k:1,m:{plastik:.3,bakir:.1,alasim:.02,demir:.58}},
  motor:{n:'Motor',t:'anahtar',b:5,s:24,w:13,h:1,m:{demir:.4,celik:.27,alu:.28,bakir:.03,plastik:.02}},
  radyator:{n:'Radyatör',t:'anahtar',b:3,s:5,w:.8,m:{alu:.6,bakir:.25,plastik:.15}},
  koltuk:{n:'Koltuk',t:'anahtar',b:3,s:5,w:1.6,m:{celik:.5,plastik:.5}},
  sanziman:{n:'Şanzıman',t:'anahtar',b:4,s:15,w:6,h:1,m:{alu:.45,celik:.5,pirinc:.05}},
  egzoz:{n:'Egzoz',t:'kesici',b:3,s:4,w:1.6,m:{celik:.94,alasim:.004,demir:.056}},
  ecu:{n:'Kontrol ünitesi',t:'tornavida',b:2,s:7,w:.2,m:{plastik:.4,alu:.2,elek:.38,altin:.0004,gumus:.004}},
  cam:{n:'Cam',t:'levye',b:3,s:4,w:1.4,m:{cam:.95,plastik:.05}},
  direksiyon:{n:'Direksiyon',t:'anahtar',b:1,s:3,w:.3,m:{plastik:.6,celik:.4}},
  depo:{n:'Yakıt deposu',t:'anahtar',b:3,s:5,w:1.4,k:1,m:{celik:.9,plastik:.1}},
  gidon:{n:'Gidon',t:'anahtar',b:2,s:6,w:1,m:{celik:.6,alu:.3,plastik:.1}},
  sele:{n:'Sele',t:'anahtar',b:2,s:6,w:1,m:{plastik:.7,celik:.3}},
  zincir:{n:'Zincir seti',t:'kesici',b:2,s:3,w:.8,m:{celik:1}},
  panel:{n:'Dış panel',t:'tornavida',b:4,s:5,w:3,m:{celik:.75,plastik:.25}},
  emotor:{n:'Elektrik motoru',t:'anahtar',b:4,s:16,w:5,m:{bakir:.24,celik:.46,demir:.25,alu:.05}},
  disli:{n:'Dişli takımı',t:'anahtar',b:3,s:11,w:4,m:{celik:.9,pirinc:.1}},
  kart:{n:'Devre kartı',t:'tornavida',b:4,s:18,w:.5,m:{plastik:.38,bakir:.2,elek:.415,gumus:.0045,altin:.0005}},
  ekran:{n:'Ekran',t:'levye',b:4,s:18,w:3,m:{cam:.6,plastik:.25,elek:.15}},
  boru:{n:'Boru hattı',t:'kesici',b:2,s:5,w:2,m:{bakir:.55,pirinc:.15,celik:.3}},
  kablo:{n:'Kablo demeti',t:'kesici',b:2,s:4,w:.8,m:{bakir:.62,plastik:.38}},
  fan:{n:'Fan',t:'tornavida',b:3,s:6,w:.8,m:{plastik:.4,alu:.35,bakir:.15,celik:.1}},
  tank:{n:'Tank',t:'anahtar',b:4,s:9,w:5,k:1,m:{celik:.85,alu:.1,pirinc:.05}},
  gosterge:{n:'Gösterge paneli',t:'tornavida',b:3,s:9,w:.6,m:{plastik:.35,cam:.15,elek:.3,bakir:.1,pirinc:.1}},
  kompresor:{n:'Kompresör',t:'anahtar',b:4,s:16,w:5,k:1,m:{demir:.5,bakir:.15,alu:.2,celik:.15}},
  kazan:{n:'Tambur',t:'anahtar',b:3,s:9,w:4,m:{celik:1}},
  pil:{n:'Batarya',t:'levye',b:2,s:9,w:1,k:1,m:{plastik:.2,alasim:.08,bakir:.15,alu:.57}},
  cip:{n:'İşlemci',t:'levye',b:1,s:15,w:.05,m:{elek:.9,altin:.004,gumus:.02,plastik:.076}},
  disk:{n:'Sürücü',t:'tornavida',b:4,s:10,w:1,m:{alu:.55,celik:.2,elek:.24,gumus:.003,alasim:.007}},
  pervane:{n:'Pervane',t:'anahtar',b:5,s:22,w:12,h:1,m:{pirinc:.85,celik:.15}},
  turbin:{n:'Türbin modülü',t:'anahtar',b:6,s:30,w:10,h:1,m:{titan:.5,alasim:.18,celik:.32}},
  aks:{n:'Aks',t:'anahtar',b:4,s:13,w:10,h:1,m:{celik:1}},
  piston:{n:'Hidrolik piston',t:'anahtar',b:3,s:13,w:4,m:{celik:.85,pirinc:.1,lastik:.05}},
  palet:{n:'Palet',t:'kesici',b:4,s:12,w:10,h:1,m:{celik:.8,lastik:.2}},
  kova:{n:'Kepçe',t:'anahtar',b:4,s:12,w:9,h:1,m:{celik:1}},
  kabincam:{n:'Kabin camı',t:'levye',b:3,s:5,w:1.5,m:{cam:.95,lastik:.05}},
  hoparlor:{n:'Hoparlör',t:'tornavida',b:3,s:8,w:1.5,m:{demir:.5,bakir:.15,plastik:.35}},
  vana:{n:'Vana grubu',t:'anahtar',b:3,s:9,w:2,m:{pirinc:.75,celik:.25}},
  kanatcik:{n:'Kanat kapağı',t:'tornavida',b:4,s:12,w:4,m:{alu:.85,titan:.12,alasim:.03}},
  anten:{n:'Anten',t:'tornavida',b:2,s:10,w:1,m:{alu:.6,bakir:.25,elek:.15}}
};

/* ---------- Hurda kataloğu ----------
   id, ad, aile, stil, kategori, parça değeri, restore değeri (0=restore edilmez), kg, nadirlik 0-4, yıl, yıl, renk, bölgeler, koleksiyon */
D.cats = {arac:'Otomobil',moto:'Motosiklet',ticari:'Ticari araç',klasik:'Klasik',spor:'Spor',elek:'Elektronik',beyaz:'Beyaz eşya',endustri:'Endüstriyel',tarim:'Tarım',ismak:'İş makinesi',tren:'Demiryolu',gemi:'Denizcilik',ucak:'Havacılık'};
const R_ = `
anvera_kent|Anvera Kent 1.3|car|sedan|arac|3900|13500|980|0|1984|1996|#8d3b2f|14
anvera_kentsw|Anvera Kent Vagon|car|wagon|arac|4300|14800|1060|0|1985|1997|#39566e|14
borak_mini|Borak Mini|car|hatch|arac|3300|11800|820|0|1982|1994|#c9a13c|01
borak_mini2|Borak Mini S|car|hatch|arac|3700|13200|850|0|1988|1999|#2f6d5c|01
veltor_200|Veltor 200|car|sedan|arac|5200|17500|1180|0|1990|2003|#6f7a83|146
veltor_200w|Veltor 200 Tur|car|wagon|arac|5600|18800|1240|0|1991|2004|#7a2c35|146
korvan_lir|Korvan Lir|car|hatch|arac|5000|16800|1020|0|1997|2008|#3b69a5|014
korvan_lirx|Korvan Lir X|car|hatch|arac|6100|21000|1100|1|2000|2010|#b5482a|46
demra_vista|Demra Vista|car|sedan|arac|7800|26500|1390|1|1996|2009|#23303d|146
demra_prestij|Demra Prestij|car|limo|arac|13500|46000|1750|1|1994|2008|#1b1d22|6
arden_yol|Arden Yol Cip|car|suv|arac|11000|38000|1820|1|1992|2006|#4c5a3a|236
arden_sahra|Arden Sahra 4x4|car|suv|arac|14500|49000|1960|1|1998|2011|#b9a27a|26
borak_dolmus|Borak Yolcu|car|van|ticari|8200|27000|1500|0|1986|2001|#c9c4b6|146
yelkan_kargo|Yelkan Kargo|car|van|ticari|8900|29500|1620|0|1993|2007|#dfe3e4|457
yelkan_pikap|Yelkan Pikap|car|pickup|ticari|7600|25500|1380|0|1985|2002|#587a8a|234
korvan_yuk|Korvan Yük 4x4|car|pickup|ticari|11800|39500|1780|1|1994|2009|#7b2420|236
haznedar_k9|Haznedar K9 Kamyon|truck|flat|ticari|26000|88000|5200|1|1982|1999|#2b5b8f|567
haznedar_damper|Haznedar Damperli|truck|dump|ticari|33000|108000|6900|1|1986|2004|#c77a1e|567
haznedar_tanker|Haznedar Tanker|truck|tank|ticari|36000|118000|7200|1|1988|2006|#b9bec2|578
orsa_sehir|Orsa Şehir Otobüsü|bus|city|ticari|42000|138000|9100|1|1987|2005|#c4462c|67
orsa_tur|Orsa Tur Otobüsü|bus|tour|ticari|56000|185000|10800|2|1991|2009|#e3dfd2|67
orsa_minibus|Orsa Minibüs|car|van|ticari|12500|41000|2100|0|1995|2010|#e8e4d8|457
tarlan_35|Tarlan 35 Traktör|tractor|old|tarim|12000|41000|1900|0|1968|1988|#b8352a|23
tarlan_60|Tarlan 60 Traktör|tractor|cab|tarim|19500|64000|2700|1|1984|2002|#2f7a3d|23
bereket_80|Bereket 80 Traktör|tractor|cab|tarim|27000|89000|3500|1|1995|2010|#d08a1c|3
pusula_50|Pusula 50 Scooter|moto|scooter|moto|1500|5200|92|0|1988|2004|#4fa39a|01
pusula_125|Pusula 125|moto|std|moto|2300|7900|124|0|1985|2003|#a03228|012
arden_gezgin|Arden Gezgin 400|moto|chopper|moto|5600|19500|205|1|1990|2007|#23262c|146
veltor_r6|Veltor Rüzgâr 600|moto|sport|moto|8800|30000|190|1|1998|2011|#1f5fb0|46
yelkan_enduro|Yelkan Enduro 250|moto|std|moto|3900|13600|138|0|1992|2008|#e0a91f|23
mahmuz_48|Mahmuz 1948|moto|antique|moto|26000|125000|168|3|1948|1948|#2d3a2b|126|antika
kirlangic_52|Kırlangıç 52|moto|antique|moto|22000|104000|150|3|1952|1952|#7b1f22|16|antika
demirat_39|Demirat 39 Sepetli|moto|antique|moto|34000|168000|240|3|1939|1939|#3b4650|23|antika
anvera_61|Anvera Salon '61|car|classic|klasik|19000|92000|1240|2|1961|1961|#9fc2b7|126|klasik
demra_imparator|Demra İmparator '58|car|finclassic|klasik|34000|172000|1680|3|1958|1958|#8c2431|126|klasik
borak_yuvarlak|Borak Böcüş '65|car|beetle|klasik|15500|74000|830|2|1965|1965|#d8c27a|012|klasik
veltor_gt67|Veltor GT '67|car|muscle|klasik|41000|210000|1480|3|1967|1967|#23486f|46|klasik
arden_roadster55|Arden Roadster '55|car|roadster|klasik|47000|245000|960|3|1955|1955|#b22a24|26|klasik
korvan_posta|Korvan Posta '53|car|oldpickup|klasik|17500|83000|1350|2|1953|1953|#4d7a78|23|klasik
haznedar_38|Haznedar Saray '38|car|prewar|klasik|72000|390000|1900|4|1938|1938|#1c2a24|16|klasik
korvan_yildirim|Korvan Yıldırım|car|coupe|spor|28000|98000|1240|2|1989|1999|#c32b22|46|spor
veltor_akrep|Veltor Akrep|car|coupe|spor|36000|124000|1310|2|1994|2005|#e0b21e|46|spor
demra_sahin|Demra Atmaca V8|car|muscle|spor|44000|152000|1620|2|1971|1978|#d9681d|6|spor
arden_pars|Arden Pars Turbo|car|super|spor|98000|345000|1380|3|1990|1996|#b5141c|6|spor
orsa_kuzgun|Orsa Kuzgun|car|super|spor|145000|520000|1420|3|1999|2006|#15171b|67|spor
borak_ralli|Borak Ralli 1600|car|hatch|spor|24000|110000|890|2|1981|1984|#e8e6dc|26|yaris
veltor_gp72|Veltor GP '72|car|race|spor|120000|560000|620|3|1972|1972|#1f7a4c|67|yaris
anvera_dayanikli|Anvera Le Dağ 24|car|proto|spor|190000|860000|910|4|1988|1988|#2b4da0|67|yaris
yelkan_dakar|Yelkan Çöl Rallisi|car|suv|spor|82000|330000|1890|3|1986|1986|#e5e1d0|27|yaris
orsa_proto_x1|Orsa X-1 Prototipi|car|proto|spor|260000|1350000|1050|4|1969|1969|#b9c0c6|67|prototip
demra_elektra|Demra Elektra '79|car|wedge|spor|210000|1080000|1120|4|1979|1979|#d8d3c4|57|prototip
veltor_jetmobil|Veltor Jet-Mobil|car|wedge|spor|310000|1680000|1260|4|1963|1963|#8a1f2d|79|prototip
arden_amfibi|Arden Amfibi|car|roadster|spor|175000|920000|1180|4|1964|1964|#3f7f8f|8|prototip
baris_vosvos|Gökkuşağı Karavanı|car|van|klasik|52000|270000|1450|3|1968|1968|#d46a3a|236|benzersiz
altin_taksi|Altın Taksi|car|finclassic|klasik|88000|470000|1700|4|1959|1959|#d9a520|06|benzersiz
ayna_araba|Ayna Kaplı Coupe|car|coupe|klasik|76000|410000|1290|4|1983|1983|#c6d0d8|46|benzersiz
bakir_chopper|Bakır Ejder Chopper|moto|chopper|moto|58000|320000|260|4|1977|1977|#b5652f|46|benzersiz
masa_pc|Ofis Bilgisayarı|pc|tower|elek|520|0|11|0|1996|2012|#c9c5b8|057
oyun_pc|Oyuncu Bilgisayarı|pc|gamer|elek|1650|0|14|1|2008|2016|#1d2026|0
sunucu|Sunucu Kabini|server|rack|elek|9800|0|210|1|2003|2015|#22262b|57
eski_pc|İlk Nesil Ev Bilgisayarı|retro|home|elek|3900|16500|7|3|1981|1986|#cfc3a6|01|makine
laptop|Dizüstü Bilgisayar|laptop|std|elek|680|0|2.4|0|2004|2015|#3a3e44|0
telefon|Akıllı Telefon Kolisi|phone|box|elek|900|0|3|0|2010|2018|#1b1e23|0
telefon_eski|Tuşlu Telefon Kolisi|phone|old|elek|540|0|5|0|1998|2008|#5c6b7c|01
ankesor|Ankesörlü Telefon|retro|payphone|elek|2400|9800|19|2|1979|1993|#c65a1d|05|makine
tv_tup|Tüplü Televizyon|tv|crt|elek|420|0|28|0|1982|2001|#3a2f27|01
tv_lcd|Düz Ekran Televizyon|tv|flat|elek|760|0|17|0|2006|2016|#17191d|0
tv_ahsap|Ahşap Kasalı Televizyon|tv|wood|elek|2600|11500|39|2|1962|1974|#6f4526|012|makine
konsol|Oyun Konsolu|console|std|elek|620|0|3.5|0|1998|2013|#2b2e35|0
konsol_nadir|Altınay Oyun Konsolu|console|rare|elek|5200|22000|2.5|3|1987|1987|#d8d4c8|01|makine
atari|Jetonlu Oyun Makinesi|arcade|std|elek|6400|27000|120|2|1983|1994|#243a7a|05|makine
muzik_kutusu|Işıklı Müzik Kutusu|arcade|juke|elek|12500|58000|150|3|1956|1964|#8c2f3b|015|makine
radyo|Lambalı Radyo|retro|radio|elek|1500|6800|9|1|1946|1962|#7a4b25|012
yazici|Ofis Yazıcısı|printer|std|elek|690|0|32|0|2001|2014|#b9bdc0|057
fotokopi|Fotokopi Makinesi|printer|big|elek|2400|0|110|0|1998|2012|#c4c7c8|57
devre_koli|Devre Kartı Kolisi|pcb|box|elek|1900|0|12|1|1995|2012|#2f7a45|057
telsiz_santral|Telefon Santrali|server|switch|elek|14500|0|340|1|1985|2000|#8b9296|57
tibbi_monitor|Laboratuvar Analizörü|retro|lab|elek|8800|0|46|2|1996|2009|#dfe5e6|57
camasir|Çamaşır Makinesi|washer|front|beyaz|980|0|66|0|1994|2012|#e6e9ea|01
bulasik|Bulaşık Makinesi|washer|dish|beyaz|860|0|48|0|1997|2013|#d5dadd|0
buzdolabi|Buzdolabı|fridge|std|beyaz|1150|0|71|0|1990|2011|#e9ebea|01
buzdolabi_retro|Retro Buzdolabı|fridge|retro|beyaz|3200|14200|92|2|1954|1966|#8fc1b5|12|makine
firin|Ocaklı Fırın|fridge|oven|beyaz|880|0|54|0|1988|2010|#d9dbd9|01
klima|Klima Dış Ünitesi|compressor|ac|beyaz|1350|0|42|0|1999|2014|#d8dcd9|05
dikis|Dökme Dikiş Makinesi|retro|sewing|beyaz|2100|9400|24|1|1912|1948|#1c1d1f|012|makine
motor_4sil|Dört Silindirli Motor|engine|i4|endustri|4600|0|145|0|1988|2008|#6f7479|45
motor_v8|V8 Motor Bloğu|engine|v8|endustri|13500|46000|310|1|1966|1992|#8a2f25|46
motor_dizel|Ağır Dizel Motor|engine|diesel|endustri|19500|0|890|1|1984|2004|#c99a24|57
jenerator|Dizel Jeneratör|generator|std|endustri|17500|52000|1150|1|1989|2009|#d0a01f|57
jenerator_buyuk|Santral Jeneratörü|generator|big|endustri|46000|0|4200|2|1982|2004|#3e7a4b|78
torna|Universal Torna|machine|lathe|endustri|21000|72000|1650|1|1962|1994|#4f7a63|57
freze|Freze Tezgâhı|machine|mill|endustri|24500|82000|1900|1|1965|1997|#5a6f7d|57
pres|Eksantrik Pres|machine|press|endustri|29000|0|4600|1|1960|1992|#35618c|57
dokuma|Dokuma Tezgâhı|machine|loom|endustri|18500|0|2100|1|1958|1988|#7c8a74|5
buhar|Buhar Makinesi 1894|machine|steam|endustri|86000|420000|3900|4|1894|1894|#2f4a3a|57|makine
matbaa|Pedallı Matbaa 1907|machine|printpress|endustri|39000|176000|980|3|1907|1907|#26282b|5|makine
kompresor|Vidalı Kompresör|compressor|ind|endustri|14500|0|820|0|1992|2010|#2d66a8|57
trafo|Güç Trafosu|compressor|trafo|endustri|38000|0|3800|2|1975|1999|#6c7a70|57
robot_kol|Robot Kaynak Kolu|robot|arm|endustri|52000|0|1250|2|1996|2012|#e0701d|57
konveyor|Konveyör Hattı|machine|conveyor|endustri|12500|0|1400|0|1986|2008|#8a8f93|57
pompa|Sanayi Pompası|compressor|pump|endustri|9800|0|430|0|1980|2006|#3a6fa0|578
pulluk|Pulluk|farm|plow|tarim|3600|0|520|0|1975|2004|#b53a24|23
mibzer|Ekim Mibzeri|farm|seeder|tarim|6800|0|780|0|1982|2006|#2f7a3d|23
balya|Balya Makinesi|farm|baler|tarim|13500|0|1750|1|1984|2005|#c9a01f|3
bicer|Biçerdöver|farm|harvester|tarim|64000|205000|8600|2|1986|2007|#c8371f|3
kepce|Paletli Ekskavatör|excav|track|ismak|78000|255000|14500|2|1990|2009|#e0a11b|57
bekoloder|Bekoloder|excav|backhoe|ismak|61000|198000|7800|2|1992|2010|#e6b020|457
dozer|Dozer|excav|dozer|ismak|84000|0|16800|2|1981|2004|#d99a15|57
forklift|Forklift|forklift|std|ismak|17500|56000|3100|0|1990|2011|#d9641c|57
silindir|Yol Silindiri|excav|roller|ismak|49000|162000|9800|2|1978|2001|#d5a51e|7
boji|Vagon Bojisi|train|bogie|tren|44000|0|6200|2|1968|1998|#4a4f55|57
lokomotif_motor|Lokomotif Dizeli|engine|loco|tren|118000|0|12500|3|1964|1989|#7a3430|57
lokomotif_kabin|Lokomotif Kabini|train|cab|tren|92000|410000|9400|3|1958|1976|#245a44|57|makine
ray_drezin|Ray Drezini|train|drezin|tren|39000|158000|1500|2|1948|1970|#c7a325|57
gemi_pervane|Gemi Pervanesi|ship|prop|gemi|96000|0|8200|2|1972|2002|#c09a45|8
gemi_dizel|Gemi Dizeli|engine|ship|gemi|165000|0|21000|3|1974|2001|#54706a|8
irgat|Demir Irgatı|ship|winch|gemi|42000|0|3900|1|1968|1999|#3f5a6c|8
kopru_konsol|Köprüüstü Konsolu|ship|console|gemi|58000|0|640|2|1982|2004|#5f6f68|8
motoryat|Batık Motoryat|ship|boat|gemi|135000|620000|3600|3|1962|1978|#7a4523|8
jet_motor|Turbofan Motor|plane|jet|ucak|420000|0|2900|3|1984|2005|#b9c1c9|9
inis_takimi|İniş Takımı|plane|gear|ucak|185000|0|1400|2|1980|2004|#9aa3ab|9
kokpit|Kokpit Bölümü|plane|cockpit|ucak|260000|1150000|2300|3|1971|1996|#d9dee2|9
pervaneli_ucak|Pervaneli Posta Uçağı|plane|prop|ucak|340000|1900000|1700|4|1946|1946|#c23a2a|9|makine
helikopter|Helikopter Gövdesi|plane|heli|ucak|390000|1750000|2100|3|1974|1994|#2f6d8c|9`;
D.items = {};
R_.trim().split('\n').forEach(l=>{const a=l.split('|');
  D.items[a[0]]={id:a[0],n:a[1],f:a[2],v:a[3],cat:a[4],V:+a[5],R:+a[6],kg:+a[7],rar:+a[8],y0:+a[9],y1:+a[10],col:a[11],rg:a[12].split('').map(Number),set:a[13]||null};});
D.itemList = Object.values(D.items);
D.rarN = ['Sıradan','Az bulunur','Nadir','Çok nadir','Efsanevi'];
D.rarC = ['#9aa2a9','#63b37a','#4f9be0','#b07ae6','#f0a63a'];

/* ---------- Nadir araçların hikâyeleri ---------- */
D.story = {
mahmuz_48:'Savaş sonrası artan çelikle üretilen ilk seri. Bu motosiklet, dağ köylerine ilaç taşıyan bir postacının otuz yıllık yoldaşıydı.',
kirlangic_52:'Üretim bandından yalnızca 212 adet indi. Tankındaki kırlangıcı fabrikanın çırağı elle çizmiş.',
demirat_39:'Sepetinde hâlâ bir düğün fotoğrafı duruyor: gelin sepette, damat gidonda.',
anvera_61:'Bir diş hekiminin pazar arabası. Defterinde her yolculuk, her yakıt alımı kayıtlı.',
demra_imparator:'Kuyruk kanatlarıyla döneminin gövde gösterisi. Açılış törenine katılmış, sonra bir samanlıkta unutulmuş.',
borak_yuvarlak:'Üç kuşak bu arabada araba kullanmayı öğrendi. Debriyajı bunu hâlâ hatırlıyor.',
veltor_gt67:'Sahibi kaputu yalnızca bir kez açtırmış: motora adını kazımak için.',
arden_roadster55:'Bir film setinde iki sahne için kullanıldı, film hiç gösterime girmedi.',
korvan_posta:'Kasasından 1953 damgalı, teslim edilmemiş bir mektup çıktı. Adres hâlâ duruyor.',
haznedar_38:'Kaçak bir garaj duvarının arkasında, gazete kâğıtlarına sarılı bulundu. Savaştan saklanmış.',
korvan_yildirim:'Bir dergi kapağına çıkan test aracı. Torpidoda o sayının kopyası var.',
veltor_akrep:'Üretici iflas etmeden önce çıkan son parti. Şasi numarası yok denecek kadar düşük.',
demra_sahin:'Tozlu kasaba yarışlarının efsanesi. Arka koltukta on bir kupa bulundu.',
arden_pars:'Turbo basıncı fabrikada gizlice yükseltilmiş. Belgelerde bundan söz edilmiyor.',
orsa_kuzgun:'Yalnızca siyah üretildi. Renk kataloğunun diğer sayfaları boş basılmıştı.',
borak_ralli:'Buz rallisinde şehir arabalarının favorileri geçtiği o gün, direksiyonda bir öğretmen vardı.',
veltor_gp72:'Son turda yakıtı bitti, pilotu aracı itip üçüncü oldu. Alkış birinciden uzun sürdü.',
anvera_dayanikli:'Yirmi dört saatlik yarışın yirmi üç saatini önde götürdü. Son saat hâlâ tartışılır.',
yelkan_dakar:'Çölde kaybolup on iki gün sonra kendi imkânıyla dönen ekip aracı.',
orsa_proto_x1:'Tek örnek. Tasarımcısı çizimleri yaktı, aracı ise yakmaya kıyamadı.',
demra_elektra:'Zamanından otuz yıl önce elektrikliydi. Yönetim kurulu "kimse istemez" diye rafa kaldırdı.',
veltor_jetmobil:'Havacılık bölümünün şakası olarak başladı, test pistinin asfaltını erittiği için bitti.',
arden_amfibi:'Göle girdi, gölden çıktı, sonra bir daha çalışmadı. Mühendisler buna "kısmi başarı" dedi.',
baris_vosvos:'Yedi ülke, dört bin konser afişi, tek motor. Boyasının altında on bir kat daha boya var.',
altin_taksi:'Şehrin en çok yolcu taşıyan taksicisine belediyenin armağanı. Taksimetresi dönmeye devam ediyor.',
ayna_araba:'Bir sanatçının "herkes içinde kendini görsün" diye kapladığı araç. Trafiğe çıkması yasaklandı.',
bakir_chopper:'Emekli bir bakırcı ustasının on dokuz yıllık işi. Ejderin her pulu elle dövülmüş.',
eski_pc:'Belleğinde bir çocuğun yazdığı, sonu olmayan bir macera oyunu var.',
ankesor:'Gar binasının son telefonu. Jeton kutusundan iki yüz yedi jeton çıktı.',
tv_ahsap:'Sokağın ilk televizyonu. Arkasında komşuların imza attığı bir teşekkür notu var.',
konsol_nadir:'Yalnızca fuar ziyaretçilerine dağıtıldı. Kartuş yuvasında çıkmamış bir oyun takılı.',
atari:'En yüksek puan otuz yıldır aynı üç harfe ait.',
muzik_kutusu:'Bir sahil gazinosundan. B-7 tuşu, hangi plağı koyarsan koy aynı şarkıyı çalıyor.',
buzdolabi_retro:'Kapısının içinde altmış yıllık bir alışveriş listesi asılı.',
dikis:'Bu makinede dikilen gelinliklerin sayısı, tabanına çentiklerle işlenmiş.',
buhar:'Bir iplik fabrikasını kırk yıl tek başına döndürdü. Düdüğü kasabanın saatiydi.',
matbaa:'Kasabanın ilk gazetesi bunda basıldı. Harf kasasında yalnızca "ş" eksik.',
lokomotif_kabin:'Karda mahsur kalan treni iki gün ısıtan makinistin kabini.',
pervaneli_ucak:'Posta çantası hâlâ yerinde. Son uçuş defterinde tek kelime var: "İndik."'
};
D.sets = {
  klasik:{n:'Klasik araçlar',need:5,money:120000,pr:40,bonus:'Nadir keşif şansı +%10'},
  spor:{n:'Spor araçlar',need:4,money:160000,pr:45,bonus:'Araç satışlarına +%4'},
  yaris:{n:'Yarış araçları',need:3,money:260000,pr:60,bonus:'Restorasyon kalitesine +2'},
  antika:{n:'Antika motosikletler',need:3,money:90000,pr:35,bonus:'Nadir keşif şansı +%10'},
  makine:{n:'Tarihi makineler',need:7,money:140000,pr:50,bonus:'Parça satışlarına +%4'},
  prototip:{n:'Prototip araçlar',need:3,money:600000,pr:90,bonus:'Nadir keşif şansı +%15'},
  benzersiz:{n:'Benzersiz tasarımlar',need:3,money:400000,pr:80,bonus:'Araç satışlarına +%6'}
};

/* ---------- Bölgeler ---------- */
D.regions = [
 {n:'Şehir Mahalleleri',d:'Kapı önüne bırakılan eşyalar, küçük araçlar.',lvl:1,fee:0,fuel:20,h:1,sc:'city'},
 {n:'Eski Garajlar',d:'Yıllardır açılmamış kepenkler.',lvl:1,fee:0,fuel:35,h:2,sc:'garage'},
 {n:'Kırsal Bölge',d:'Traktörler, pikaplar, samanlıkta unutulanlar.',lvl:3,fee:900,fuel:70,h:3,sc:'rural'},
 {n:'Eski Çiftlikler',d:'Tarım makineleri ve ağır demir.',lvl:4,fee:2500,fuel:90,h:3,sc:'farm'},
 {n:'Komşu Hurdalıklar',d:'Toptan araç ve motor lotları.',lvl:5,fee:4500,fuel:80,h:2,sc:'junk'},
 {n:'Kapanmış Fabrikalar',d:'Sahibinden izinli makine tahliyesi.',lvl:7,fee:14000,fuel:160,h:4,sc:'factory'},
 {n:'Araç Mezarlığı',d:'Spor, klasik ve ağır vasıta sahası.',lvl:9,fee:32000,fuel:220,h:4,sc:'grave'},
 {n:'Endüstriyel Depolar',d:'Ağır makine ve elektronik stokları.',lvl:11,fee:75000,fuel:320,h:4,sc:'depot'},
 {n:'Ticaret Limanı',d:'Gemi sökümünden çıkan dev parçalar.',lvl:14,fee:190000,fuel:650,h:5,sc:'port'},
 {n:'Uçak Mezarlığı',d:'Titanyum, alaşım ve gökyüzü hatıraları.',lvl:17,fee:480000,fuel:1400,h:6,sc:'air'}
];

/* ---------- Ekipman: hız, koruma, dayanıklılık, bakım, açtığı işlem ---------- */
D.equip = [
 {id:'canta',n:'Temel takım çantası',d:'Dedenin eski çantası. Her işi görür, hiçbirini hızlı yapmaz.',cost:0,lvl:1,sp:0,pr:0,dur:999,mt:0,own:1},
 {id:'anahtar',n:'Profesyonel anahtar seti',d:'Anahtar işleri %45 hızlanır, parçalar korunur.',cost:1400,lvl:1,sp:.45,pr:.15,dur:220,mt:3,tool:'anahtar'},
 {id:'elaleti',n:'Elektrikli el aletleri',d:'Tornavida ve kesici işleri %70 hızlanır.',cost:3800,lvl:3,sp:.7,pr:.1,dur:200,mt:7,tool:'tornavida,kesici'},
 {id:'hava',n:'Havalı sökme seti',d:'Bütün sökümler %35 hızlanır.',cost:16000,lvl:6,sp:.35,pr:.1,dur:260,mt:16,tool:'*'},
 {id:'analiz',n:'Parça analiz cihazı',d:'İncelemede arıza, gizli parça ve gerçek değeri gösterir.',cost:6500,lvl:4,sp:0,pr:0,dur:160,mt:8},
 {id:'kaldirici',n:'Hidrolik kaldırıcı',d:'Motor ve şanzıman için kiralama gerekmez.',cost:2600,lvl:2,sp:0,pr:.1,dur:240,mt:5},
 {id:'lift',n:'Araç lifti',d:'Ağır parçalar hasarsız çıkar, restorasyonda +3 kalite.',cost:24000,lvl:6,sp:.15,pr:.25,dur:300,mt:22,tool:'*'},
 {id:'vinc',n:'Köprülü vinç',d:'5 tonun üzerindeki hurdaları ek ücretsiz yükler.',cost:78000,lvl:10,sp:.1,pr:.1,dur:320,mt:60,tool:'*'},
 {id:'pres',n:'Endüstriyel pres',d:'Karkas ve ayrıştırmadan tam malzeme alırsın.',cost:46000,lvl:8,sp:0,pr:0,dur:300,mt:45},
 {id:'otosokum',n:'Otomatik söküm hattı',d:'Seçtiğin hurdayı makineye ver: parçalar %15 yıpranmış çıkar.',cost:240000,lvl:13,sp:0,pr:0,dur:260,mt:160},
 {id:'robot',n:'Geri dönüşüm robotları',d:'Fabrika verimi +%15, ayrıştırma kaybı biter.',cost:950000,lvl:17,sp:0,pr:0,dur:400,mt:520}
];
/* ---------- Taşıma ---------- */
D.trucks = [
 {n:'Yaşlı kamyonet',kg:1300,cost:0,lvl:1,rate:.030},{n:'Kasalı kamyonet',kg:2600,cost:6500,lvl:3,rate:.026},{n:'Çekici',kg:6000,cost:28000,lvl:6,rate:.021},
 {n:'Vinçli kamyon',kg:12000,cost:120000,lvl:10,rate:.017},{n:'Ağır lowbed',kg:30000,cost:520000,lvl:14,rate:.013},{n:'Lojistik filosu',kg:90000,cost:2400000,lvl:20,rate:.010}
];

/* ---------- Hurdalık binaları ---------- */
D.build = {
 depo:{n:'Depo',d:'Parça ve malzeme kapasitesi.',cost:1500,g:1.75,max:40,lvl0:1,ef:l=>`${fmtKg(1800*Math.pow(1.62,l-1))} kapasite`},
 park:{n:'Araç park alanı',d:'Aynı anda tutabildiğin hurda sayısı.',cost:1300,g:1.7,max:24,lvl0:1,ef:l=>`${2+l*2} yer`},
 tamir:{n:'Tamir atölyesi',d:'Parça onarımında tavan kondisyon ve maliyet.',cost:1800,g:1.85,max:12,lvl0:0,ef:l=>l?`En çok %${Math.min(98,66+l*4)} kondisyon, maliyet -%${l*3}`:'Kurulu değil: onarım en çok %62'},
 resto:{n:'Restorasyon garajı',d:'Araç restorasyonunu açar, kaliteyi artırır.',cost:2400,g:2,max:12,lvl0:0,ef:l=>l?`Kalite +${l}, ${1+Math.floor(l/3)} araç aynı anda`:'Kurulu değil'},
 boya:{n:'Boya kabini',d:'Boyada toz ve akma azalır.',cost:4500,g:2,max:10,lvl0:0,ef:l=>`Boya kalitesi +${l*2}`},
 magaza:{n:'Parça mağazası',d:'Parça satış fiyatını yükseltir.',cost:3200,g:1.95,max:15,lvl0:0,ef:l=>`Parça satışı +%${l*3}`},
 ayirma:{n:'Metal ayırma merkezi',d:'Ayrıştırmada daha çok malzeme ve temiz ayrım.',cost:7500,g:2,max:12,lvl0:0,ef:l=>`Ayrıştırma verimi %${Math.min(100,70+l*3)}`},
 donusum:{n:'Geri dönüşüm merkezi',d:'Fabrika kurma izni ve malzeme satış bonusu.',cost:20000,g:2.1,max:12,lvl0:0,ef:l=>l?`${Math.min(7,l+1)} fabrika türü, malzeme +%${l*2}`:'Kurulu değil: fabrika kurulamaz'},
 ofis:{n:'Yönetim ofisi',d:'Çalışan kadrosu ve sözleşmeler.',cost:5500,g:1.9,max:15,lvl0:0,ef:l=>l?`${l*2} çalışan, kredi limiti artar`:'Kurulu değil: çalışan alınamaz'},
 galeri:{n:'Koleksiyon garajı',d:'Nadir araçlarını sergile.',cost:6000,g:1.6,max:30,lvl0:0,ef:l=>l?`${l*3} sergi yeri`:'Kurulu değil'}
};

/* ---------- Çalışanlar ---------- */
D.jobs = {
 toplayici:{n:'Hurda toplayıcı',d:'Her gün hurda malzeme satın alıp depoya getirir.',pay:90},
 sofor:{n:'Şoför',d:'Taşıma ücretini ve yol süresini düşürür.',pay:95},
 mekanik:{n:'Mekanik ustası',d:'İşaretlediğin araç ve makineleri söker.',pay:140},
 elektronik:{n:'Elektronik teknisyeni',d:'İşaretlediğin elektronikleri söker.',pay:130},
 restorator:{n:'Restorasyon uzmanı',d:'Sıradaki restorasyon aşamasını yapar (kalite en çok 78).',pay:210},
 satis:{n:'Satış danışmanı',d:'Satışa ayırdığın parçaları satar, araç teklifi getirir.',pay:120},
 depocu:{n:'Depo sorumlusu',d:'Kapasite +%10, kötü parçaları ayrıştırır.',pay:100},
 operator:{n:'Fabrika operatörü',d:'Fabrikaların tam kapasite çalışması için gerekir.',pay:150},
 mudur:{n:'İşletme müdürü',d:'Bütün ekibi %12 hızlandırır, sözleşme ödemelerini %5 artırır.',pay:320}
};
D.first='Kemal,Ayşe,Hasan,Nermin,Yusuf,Zehra,Orhan,Selin,Tahir,Gülten,Murat,Derya,Cemil,Pınar,Rıza,Leyla,Ferit,Nalan,İlyas,Hande,Bekir,Sevgi,Tuncay,Melek,Salih,Esin'.split(',');
D.last='Demirel,Taşkın,Korkut,Yalın,Ergün,Sönmez,Aral,Tezcan,Uysal,Barlas,Güney,Sezer,Alkan,Duran,Kaplan,Önal'.split(',');

/* ---------- Fabrikalar: girdi kg/saat, çıktı ---------- */
D.goods = {
 kulce:{n:'Ayrılmış metal balyası',p:4.6,c:'#8e979f'}, granul:{n:'Plastik granül',p:3.1,c:'#4f8fc0'}, devre:{n:'Geri kazanılmış kontak metali',p:95,c:'#e0b84a'},
 kiris:{n:'Çelik profil',p:4.1,c:'#aab6c0'}, profil:{n:'Alüminyum profil',p:18,c:'#d9e0e6'}, kit:{n:'Oto parça kiti',p:17.5,c:'#e07b2e'}, super:{n:'Süper alaşım külçesi',p:340,c:'#a98be0'}
};
D.fact = {
 ayirma:{n:'Metal ayırma tesisi',in:{demir:30,bakir:1.5},out:'kulce',q:29,en:14,cost:38000,lvl:9,need:1},
 plastik:{n:'Plastik geri dönüşüm tesisi',in:{plastik:40,lastik:10},out:'granul',q:44,en:18,cost:62000,lvl:10,need:1},
 elektronik:{n:'Elektronik geri dönüşüm tesisi',in:{elek:10},out:'devre',q:3.4,en:26,cost:160000,lvl:12,need:2},
 celik:{n:'Çelik üretim tesisi',in:{demir:60,celik:60},out:'kiris',q:108,en:60,cost:320000,lvl:14,need:3},
 alu:{n:'Alüminyum işleme tesisi',in:{alu:45},out:'profil',q:41,en:70,cost:480000,lvl:15,need:4},
 oto:{n:'Otomotiv parça fabrikası',in:{celik:60,alu:15,plastik:15,bakir:2},out:'kit',q:82,en:150,cost:1400000,lvl:18,need:5},
 ileri:{n:'Gelişmiş geri dönüşüm merkezi',in:{titan:6,alasim:4,alu:10},out:'super',q:13,en:420,cost:5200000,lvl:22,need:6}
};

/* ---------- Şirket şubeleri ---------- */
D.cities = [
 {n:'Karasu',c:'Anadolya',m:1,lvl:8},{n:'Yenihisar',c:'Anadolya',m:1.5,lvl:10},{n:'Porto Velda',c:'Lusiterra',m:2.4,lvl:12},{n:'Nordheim',c:'Skalvia',m:3.6,lvl:14},
 {n:'Brennau',c:'Altmark',m:5.2,lvl:16},{n:'Costa Mirra',c:'Iberalia',m:7.5,lvl:18},{n:'Vostograd',c:'Ruvania',m:11,lvl:20},{n:'Al Safir',c:'Kumeyra',m:16,lvl:22},
 {n:'Hanabori',c:'Nihora',m:24,lvl:25},{n:'Port Kestrel',c:'Avelonya',m:36,lvl:28},{n:'San Cordo',c:'Amarenta',m:55,lvl:31},{n:'Lungwei',c:'Shanxou',m:80,lvl:35}
];
D.branch = {
 toplama:{n:'Hurda toplama merkezi',cost:42000,d:'Depona günlük karışık malzeme yollar; satın alma bedelini öder.'},
 tamir:{n:'Tamir atölyesi',cost:70000,d:'Yerel onarım işleri. Araç piyasasına bağlı.'},
 resto:{n:'Restorasyon merkezi',cost:120000,d:'Yüksek marj, dalgalı gelir. Prestijle büyür.'},
 fabrika:{n:'Geri dönüşüm fabrikası',cost:210000,d:'Yerel malzemeyi işler. Metal piyasasına bağlı.'},
 dagitim:{n:'Dağıtım deposu',cost:95000,d:'Kapasite +%6, sözleşme ödemeleri +%3.'}
};
D.rivals = 'Demirhan Metal|Çelikkanat Hurda|Yıldız Geri Dönüşüm|Korkmaz Oto Söküm|Batı Yakası Parça|Ege Dönüşüm|Altınpas Holding|Velda Sucata|Nordskrot|Brennau Altmetall|Mirra Reciclo|Ruvania Vtorsyr|Safir Scrap Trading|Hanabori Kaitai|Kestrel Salvage|Cordo Ferralla|Lungwei Recycling|Pasifik Demir|Titan Yard|Kuzey Işığı Metal|Orion Parts|Bakırcılar Birliği|Globalis Metals|Atlas Hurda Grubu'.split('|').map((n,i)=>({n,w:Math.round(26000*Math.pow(1.55,i)),g:.0012+((i*7)%9)*.0004}));

/* ---------- Boya, jant, iç, aksesuar ---------- */
D.colors = [['Kiremit','#a63a24'],['Gece','#16202c'],['Krem','#e0d6bd'],['Zeytin','#5b6a3a'],['Petrol','#1d5a66'],['Gümüş','#b4bcc3'],['Hardal','#cf9a20'],['Bordo','#6d1a28'],['Gök','#4f94c4'],['Siyah','#101114'],['Beyaz','#eceeec'],['Turuncu','#e0651a'],['Orman','#1f5a3c'],['Mor sedef','#5a3a86'],['Nane','#8cc7b0'],['Yarış kırmızısı','#c4161c']];
D.rims = [{n:'Orijinal',c:0,v:0},{n:'Çelik',c:300,v:.005},{n:'Beş kollu',c:1400,v:.03},{n:'Çok telli',c:2600,v:.045},{n:'Yarış disk',c:4200,v:.05},{n:'Altın derin',c:6500,v:.04}];
D.inter = [{n:'Orijinal kumaş',c:0,v:0,col:'#5b5148'},{n:'Siyah deri',c:.02,v:.035,col:'#1d1c1e'},{n:'Taba deri',c:.028,v:.05,col:'#8a4f25'},{n:'Kırmızı spor',c:.025,v:.03,col:'#8f1d20'},{n:'Krem lüks',c:.04,v:.06,col:'#d9caa8'}];
D.acc = {spoiler:{n:'Arka spoiler',c:.012,v:{spor:.03,arac:.01,klasik:-.06}},serit:{n:'Yarış şeridi',c:.008,v:{spor:.025,arac:.012,klasik:-.02}},bagaj:{n:'Tavan bagajı',c:.008,v:{spor:-.02,arac:.018,klasik:.02}},sis:{n:'Sis farları',c:.006,v:{spor:.012,arac:.012,klasik:-.01}},film:{n:'Cam filmi',c:.005,v:{spor:.015,arac:.01,klasik:-.04}},krom:{n:'Krom paket',c:.01,v:{spor:-.01,arac:.01,klasik:.035}}};
D.perf = [{n:'Standart',c:0},{n:'Sokak ayarı',c:.03},{n:'Pist paketi',c:.07},{n:'Yarış kalbi',c:.13}];
D.theme = [{n:'Yok',c:0,v:0},{n:'Çöl Fırtınası',c:.05,v:.06,col:['#c9a467','#6b3a1c']},{n:'Gece Ekspresi',c:.05,v:.06,col:['#12151d','#3f7fd0']},{n:'Endüstri Turuncusu',c:.05,v:.065,col:['#e0651a','#1a1a1c']}];

/* ---------- Başarımlar: ad, ölçüt, hedef, ödül ---------- */
D.ach = `İlk Cıvata|bolts|1|50
Anahtar Eli|bolts|100|200
Cıvata Avcısı|bolts|1000|2500
Cıvata Fırtınası|bolts|5000|25000
İlk Söküm|partsOut|1|50
Parça Ustası|partsOut|50|400
Yürüyen Atölye|partsOut|250|3000
Söküm Efsanesi|partsOut|1500|40000
Boş Karkas|shells|1|150
Pres Kuyruğu|shells|15|1500
Hurda Dağı|shells|100|30000
İlk Alışveriş|bought|1|50
Müdavim|bought|15|600
Toptancı|bought|75|6000
Hurda Baronu|bought|400|80000
Tatlı Dil|haggle|3|200
Pazarlık Ustası|haggle|25|3000
Söz Cambazı|haggle|120|30000
Dedektif|inspect|10|200
Keskin Göz|inspect|80|4000
Tertemiz|cleaned|10|200
Parlayan Parçalar|cleaned|100|4000
Tamirci Çırağı|fixed|5|300
Usta Eller|fixed|60|6000
İlk Restorasyon|restored|1|1000
Garaj Ustası|restored|5|5000
Zamanı Geri Saran|restored|20|40000
Yaşayan Efsane|restored|75|400000
Kusursuz İş|bestQ|90|2500
Müze Kalitesi|bestQ|97|20000
İlk Satış|sales|1|50
Tüccar|sales|100|1500
Satış Makinesi|sales|1000|40000
İlk On Bin|earned|10000|300
Yüz Binlik|earned|100000|4000
Milyonluk Ciro|earned|1000000|40000
On Milyonluk Ciro|earned|10000000|400000
Yüz Milyonluk Ciro|earned|100000000|4000000
Borcun Yarısı|debtPaid|7500|500
Özgür Hurdacı|legacy|1|3000
Milyoner|worth|1000000|30000
On Milyonluk Servet|worth|10000000|300000
Yüz Milyonluk Servet|worth|100000000|3000000
Milyarder|worth|1000000000|30000000
İlk Keşif|rares|1|500
Nadir Koleksiyoncu|rares|8|8000
Efsane Avcısı|legends|1|10000
Efsaneler Kulübü|legends|5|150000
Vitrin|gallery|1|1000
Küçük Müze|gallery|8|40000
Büyük Müze|gallery|20|500000
Set Tamam|setsDone|1|20000
Koleksiyonların Efendisi|setsDone|7|2000000
Çekiç Düştü|auctions|1|500
Artırma Kurdu|auctions|15|20000
Kapıyı Aç|units|1|300
Depo Avcısı|units|12|15000
İlk Maaş Günü|workers|1|500
Kalabalık Kadro|workers|8|15000
Bacalar Tütüyor|factories|1|10000
Sanayi Bölgesi|factories|5|300000
Ton Ton Üretim|produced|10000|50000
Yeni Şube|branches|1|10000
Dünya Markası|branches|10|1000000
Siparişe Sadık|orders|5|2000
Güvenilir Tedarikçi|orders|40|60000
Sözleşme Ustası|contracts|5|50000
Gezgin|regions|5|3000
Haritanın Sonu|regions|10|200000
İlk Onda|rankTop|10|500000
Zirve|rankTop|1|5000000
Yüz Gün|days|100|20000`.split('\n').map((l,i)=>{const a=l.split('|');return{id:'a'+i,n:a[0],k:a[1],v:+a[2],r:+a[3]}});
D.metricN={bolts:'bağlantı sök',partsOut:'parça çıkar',shells:'karkas ayrıştır',bought:'hurda satın al',haggle:'pazarlıkla fiyat düşür',inspect:'hurda incele',cleaned:'parça temizle',fixed:'parça tamir et',restored:'restorasyon bitir',bestQ:'restorasyon kalitesi',sales:'satış yap',earned:'TL toplam gelir',debtPaid:'TL borç öde',legacy:'miras borcunu kapat',worth:'TL net servet',rares:'nadir keşif',legends:'efsanevi keşif',gallery:'aracı sergile',setsDone:'koleksiyon seti tamamla',auctions:'açık artırma kazan',units:'gizemli depo aç',workers:'çalışan istihdam et',factories:'fabrika kur',produced:'kg fabrika üretimi',branches:'şube aç',orders:'sipariş teslim et',contracts:'sözleşme tamamla',regions:'bölge aç',rankTop:'. sıraya yüksel',days:'gün işlet'};

/* ---------- Günlük görevler ---------- */
D.quests = [
 {t:'{n} parça sök',k:'partsOut',n:[6,12]},{t:'{n} bağlantı çöz',k:'bolts',n:[20,40]},{t:'{n} satış yap',k:'sales',n:[5,12]},{t:'{n} parça temizle',k:'cleaned',n:[2,5]},
 {t:'{n} hurda incele',k:'inspect',n:[2,4]},{t:'{n} hurda satın al',k:'bought',n:[1,3]},{t:'{n} parça tamir et',k:'fixed',n:[1,3]},{t:'{n} karkas ayrıştır',k:'shells',n:[1,2]},{t:'{n} restorasyon aşaması bitir',k:'stages',n:[2,4]}
];
D.stages = ['Genel inceleme','Temizlik','Hasarlı parçalar','Parça temini','Mekanik onarım','Gövde onarımı','Boyama','İç yenileme','Kalite kontrol'];
if (typeof module!=='undefined') module.exports = D;
