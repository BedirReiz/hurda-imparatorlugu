/* Her hurda ailesinin parça yerleşimi. Dünya kutusu 1000x560, zemin y=500.
   Çekirdek (ekonomi) ve çizim aynı tabloyu kullanır; böylece görünen her parça gerçekten sökülebilir. */
const SL = {};
/* Araba stilleri */
SL.car = {
 sedan:{x0:60,x1:940,hF:335,hB:302,wsB:335,wsT:432,roof:212,rfE:635,rgB:752,tr:302,tE:314,sill:452,r:62,fx:212,rx:764,d:[[348,522],[522,694]]},
 hatch:{x0:115,x1:880,hF:338,hB:298,wsB:322,wsT:415,roof:200,rfE:700,rgB:828,tr:302,tE:330,sill:452,r:60,fx:248,rx:744,d:[[336,515],[515,672]]},
 wagon:{x0:60,x1:938,hF:335,hB:302,wsB:335,wsT:430,roof:208,rfE:815,rgB:900,tr:304,tE:322,sill:452,r:62,fx:212,rx:764,d:[[348,522],[522,694]]},
 limo:{x0:35,x1:968,hF:326,hB:296,wsB:335,wsT:440,roof:204,rfE:700,rgB:812,tr:298,tE:308,sill:454,r:65,fx:188,rx:806,d:[[350,548],[548,740]]},
 suv:{x0:75,x1:925,hF:300,hB:268,wsB:318,wsT:392,roof:150,rfE:815,rgB:890,tr:272,tE:290,sill:430,r:78,fx:222,rx:764,d:[[334,508],[508,684]],rack:1},
 van:{x0:85,x1:922,hF:318,hB:272,wsB:188,wsT:300,roof:112,rfE:895,rgB:914,tr:268,tE:280,sill:448,r:62,fx:214,rx:760,d:[[300,442],[452,668]],belt:262},
 pickup:{x0:55,x1:945,hF:318,hB:290,wsB:318,wsT:400,roof:178,rfE:528,rgB:560,tr:300,tE:302,sill:440,r:72,fx:208,rx:772,d:[[334,548]],bed:1},
 oldpickup:{x0:80,x1:925,hF:300,hB:268,wsB:345,wsT:392,roof:166,rfE:510,rgB:556,tr:310,tE:314,sill:438,r:72,fx:222,rx:764,d:[[356,540]],bed:1,round:1,chrome:1},
 classic:{x0:70,x1:930,hF:312,hB:288,wsB:348,wsT:418,roof:192,rfE:610,rgB:742,tr:298,tE:322,sill:452,r:66,fx:214,rx:762,d:[[360,528],[528,690]],round:1,chrome:1},
 finclassic:{x0:30,x1:972,hF:312,hB:294,wsB:345,wsT:415,roof:200,rfE:650,rgB:752,tr:294,tE:262,sill:456,r:66,fx:194,rx:784,d:[[358,540],[540,712]],fin:1,chrome:1},
 beetle:{x0:130,x1:872,hF:372,hB:290,wsB:345,wsT:412,roof:182,rfE:585,rgB:742,tr:300,tE:392,sill:452,r:62,fx:252,rx:746,d:[[358,580]],round:2,chrome:1},
 muscle:{x0:42,x1:955,hF:318,hB:306,wsB:400,wsT:500,roof:226,rfE:640,rgB:800,tr:304,tE:300,sill:456,r:70,fx:200,rx:774,d:[[412,632]],chrome:1},
 roadster:{x0:70,x1:935,hF:336,hB:312,wsB:418,wsT:470,roof:238,rfE:500,rgB:520,tr:314,tE:338,sill:458,r:68,fx:214,rx:768,d:[[430,598]],open:1,round:1,chrome:1,belt:322},
 prewar:{x0:60,x1:940,hF:248,hB:240,wsB:408,wsT:424,roof:130,rfE:735,rgB:800,tr:300,tE:372,sill:440,r:84,fx:190,rx:772,d:[[424,572],[572,690]],round:1,chrome:1,belt:252},
 coupe:{x0:62,x1:938,hF:348,hB:308,wsB:372,wsT:486,roof:222,rfE:610,rgB:808,tr:296,tE:300,sill:458,r:67,fx:208,rx:770,d:[[386,612]]},
 super:{x0:45,x1:948,hF:385,hB:326,wsB:338,wsT:486,roof:240,rfE:588,rgB:842,tr:302,tE:304,sill:466,r:70,fx:200,rx:776,d:[[386,600]],vent:1,belt:330},
 race:{x0:35,x1:955,hF:402,hB:352,wsB:420,wsT:452,roof:300,rfE:500,rgB:520,tr:330,tE:350,sill:470,r:76,fx:195,rx:790,d:[[430,600]],open:1,num:1,wing:1,belt:356},
 proto:{x0:30,x1:962,hF:412,hB:336,wsB:350,wsT:470,roof:246,rfE:570,rgB:742,tr:322,tE:312,sill:474,r:72,fx:196,rx:786,d:[[396,594]],num:1,wing:1,vent:1,belt:340},
 wedge:{x0:48,x1:946,hF:412,hB:324,wsB:330,wsT:500,roof:232,rfE:640,rgB:886,tr:304,tE:306,sill:464,r:68,fx:204,rx:772,d:[[388,620]],vent:1,belt:330}
};
SL.lab = {kol1:'Ön kapı kolu',kol2:'Arka kapı kolu',tf:'Ön tekerlekler',tr:'Arka tekerlekler',t3:'Üçüncü aks tekerleri',kapi1:'Ön kapı',kapi2:'Arka kapı',kaput:'Kaput ve çamurluk',tamponO:'Ön tampon',tamponA:'Arka tampon',cam:'Ön cam',koltuk1:'Ön koltuk',koltuk2:'Arka koltuk'};
function xF0(P,y){return P.wsB+(P.wsT-P.wsB)*(P.hB-y)/Math.max(1,P.hB-P.roof);}
function carSlots(P){
  const s=[],b0=P.x0+34,b1=P.d[0][0]-10,bw=b1-b0,hy=x=>P.hF+(P.hB-P.hF)*Math.max(0,Math.min(1,(x-P.x0)/(P.wsB-P.x0)));
  const a=(id,type,x,y,w,h,z,req)=>s.push({id,type,x,y,w,h,z,req:req||[],n:SL.lab[id]||null});
  const belt=P.belt||P.hB+6, wy=500-P.r;
  a('egzoz','egzoz',P.fx+P.r+20,P.sill-2,P.rx-P.fx+60,30,-3,['tr']);
  a('sanziman','sanziman',b0+bw*.60,372,bw*.46,70,-2.5,['motor']);
  a('motor','motor',b0+bw*.17,hy(b0+bw*.4)+10,bw*.52,Math.max(88,420-hy(b0+bw*.4)),-2,['aku','radyator','alternator','enjektor']);
  a('alternator','alternator',b0+bw*.06,Math.min(392,hy(b0+bw*.1)+64),bw*.16,40,-1.75,['kaput']);
  a('mars','mars',b0+bw*.5,404,bw*.14,28,-2.2,['motor']);
  a('enjektor','enjektor',b0+bw*.24,hy(b0+bw*.4)+6,bw*.34,18,-1.7,['kaput']);
  a('kablo','kablo',b0+bw*.42,hy(b0+bw*.6)+30,bw*.3,26,-1.65,['kaput']);
  a('radyator','radyator',b0+2,hy(b0)+12,bw*.14,Math.max(62,408-hy(b0)),-2,['kaput']);
  a('aku','aku',b0+bw*.70,hy(b1)+16,bw*.2,36,-1.8,['kaput']);
  a('ecu','ecu',b0+bw*.74,hy(b1)+58,bw*.18,26,-1.9,['aku']);
  const d=P.d[0];
  a('koltuk1','koltuk',d[0]+(d[1]-d[0])*.36,belt-46,(d[1]-d[0])*.58,P.sill-belt+30,-1.5,['kapi1']);
  a('direksiyon','direksiyon',d[0]+6,belt-16,44,44,-1.4,['kapi1']);
  a('teyp','teyp',d[0]+52,belt-4,42,20,-1.45,['kapi1']);
  a('hoparlor','hoparlor',d[0]+(d[1]-d[0])*.12,P.sill-66,40,38,-1.4,['kapi1']);
  if(P.d[1]) a('koltuk2','koltuk',P.d[1][0]+(P.d[1][1]-P.d[1][0])*.34,belt-40,(P.d[1][1]-P.d[1][0])*.55,P.sill-belt+22,-1.5,['kapi2']);
  const top=P.open?belt-4:P.roof;
  a('kaput','kaput',P.x0+8,Math.min(P.hF,P.hB)-2,b1-P.x0-8,430-Math.min(P.hF,P.hB),1,[]);
  P.d.forEach((q,i)=>a('kapi'+(i+1),'kapi',q[0],top,q[1]-q[0],P.sill-12-top,1,i?['kol2']:['kol1','ayna']));
  P.d.forEach((q,i)=>a('kol'+(i+1),'kol',q[1]-46,belt+29,32,13,1.25,[]));
  a('ayna','ayna',Math.max(P.d[0][0]-8,xF0(P,belt)-12),belt-26,36,24,1.3,[]);
  a('sinyal','sinyal',P.x0+(P.round?22:10),P.hF+(P.round?52:46),28,14,1.55,[]);
  if(!P.open) a('silecek','silecek',P.wsB+6,P.hB-22,Math.max(50,(P.wsT-P.wsB)*.62),20,1.2,[]);
  a('cam','cam',P.wsB-4,P.roof,P.wsT-P.wsB+12,P.hB-P.roof,1.1,[]);
  a('far','far',P.x0+(P.round?18:6),P.hF+(P.round?2:12),P.round?46:54,P.round?46:30,1.5,[]);
  a('stop','stop',P.x1-(P.round?34:40),P.tE+(P.fin?6:14),34,P.fin?50:40,1.5,[]);
  a('tamponO','tampon',P.x0-12,P.sill-48,74,44,1.6,[]);
  a('tamponA','tampon',P.x1-60,P.sill-48,74,44,1.6,[]);
  a('tf','tekerlek',P.fx-P.r,wy-P.r,P.r*2,P.r*2,2,[]);
  a('tr','tekerlek',P.rx-P.r,wy-P.r,P.r*2,P.r*2,2,[]);
  return s;
}
/* Diğer aileler — biçim: id tür x y w h [<önkoşul,..] [=Etiket]. Sıra: içten dışa çizim sırası. z<0 gövde arkası. */
SL.raw = {
'truck:flat':'#K', 'truck:dump':'#K piston piston 560 330 60 90 1', 'truck:tank':'#K vana vana 880 395 60 50 1|vana2 vana 560 395 60 50 1 =Boşaltma vanası',
'bus:city':'#B', 'bus:tour':'#B gosterge gosterge 112 262 60 44 -1 <kapi1',
'tractor:old':'#T', 'tractor:cab':'#T kabincam kabincam 545 105 190 140 2.5|kompresor kompresor 250 408 80 50 1.2 =Hidrolik pompa',
'moto:std':'#M', 'moto:chopper':'#M', 'moto:antique':'#M gosterge gosterge 385 195 44 40 3','moto:scooter':'#M on panel 285 260 90 170 2.6 =Ön grenaj','moto:sport':'#M on panel 300 230 250 170 2.6 =Yan grenaj|ekran gosterge 330 186 50 36 2.7',
'pc:tower':'anakart kart 420 170 190 200 1 <kapak =Anakart|islemci cip 480 225 46 46 1.2 <sogutucu|sogutucu fan 462 208 82 82 1.4 <kapak =İşlemci soğutucu|guc emotor 420 385 130 75 1.1 <kapak =Güç kaynağı|disk disk 560 300 62 90 1.3 <kapak|kapak panel 365 118 270 360 3 =Yan kapak',
'pc:gamer':'anakart kart 420 160 190 220 1 <kapak =Anakart|islemci cip 480 205 46 46 1.2 <sogutucu|sogutucu fan 455 180 96 96 1.4 <kapak =Kule soğutucu|ekran kart 405 300 200 48 1.6 <kapak =Ekran kartı|guc emotor 420 395 140 72 1.1 <kapak =Güç kaynağı|disk disk 575 360 48 100 1.3 <kapak|fan1 fan 352 150 60 110 1.5 <kapak =Kasa fanı|kapak panel 365 108 270 370 3 =Temperli kapak',
'server:rack':'k1 kart 380 130 240 46 1 <kapak =Üst sunucu kartı|k2 kart 380 190 240 46 1 <kapak =Orta sunucu kartı|k3 kart 380 250 240 46 1 <kapak =Alt sunucu kartı|d1 disk 380 312 110 70 1 <kapak =Disk kafesi A|d2 disk 510 312 110 70 1 <kapak =Disk kafesi B|guc pil 380 396 240 60 1 <kapak =Kesintisiz güç modülü|fan fan 440 60 120 50 1.4 =Tavan fanı|kapak panel 365 118 270 355 3 =Ön kapı',
'server:switch':'k1 kart 280 130 150 130 1 <kapak =Hat kartı A|k2 kart 440 130 150 130 1 <kapak =Hat kartı B|k3 kart 600 130 130 130 1 <kapak =Hat kartı C|kablo kablo 280 280 450 50 1 <kapak|guc emotor 290 345 180 100 1 <kapak =Besleme ünitesi|rele boru 500 350 220 80 1 <kapak =Röle barası|kapak panel 255 110 495 360 3 =Dolap kapağı',
'laptop:std':'ekran ekran 300 110 400 240 2|kart kart 330 385 190 60 1 <kasa|pil pil 530 390 150 52 1 <kasa|kasa panel 290 370 420 90 2 =Klavye kasası',
'phone:box':'ekran ekran 405 105 190 330 2|kart kart 425 130 70 230 1 <ekran|pil pil 505 150 75 220 1 <ekran|cip cip 440 160 40 40 1.2 <ekran|cam1 disk 520 385 50 40 1 <ekran =Kamera modülü','phone:old':'kapak panel 420 110 160 330 2 =Tuş takımı|ekran ekran 440 130 120 90 2.2|kart kart 440 240 60 180 1 <kapak|pil pil 510 250 60 150 1 <kapak',
'retro:home':'klavye panel 250 300 500 130 2 =Klavye|kart kart 290 310 280 105 1 <klavye|islemci cip 600 330 60 60 1 <klavye|guc emotor 665 330 70 80 1 <klavye =Güç kaynağı|ekran ekran 370 90 260 180 2',
'retro:payphone':'kart kart 430 250 140 110 1 <on|jeton kazan 430 380 140 70 1 <on =Jeton kutusu|on panel 400 130 200 350 2 =Ön kapak|ahize hoparlor 320 170 60 200 2 =Ahize|ekran gosterge 440 150 120 50 3',
'retro:radio':'hop hoparlor 310 190 180 180 1 <on|lamba cip 540 230 60 90 1 <on =Lambalar|trafo emotor 610 250 100 100 1 <on =Trafo|on panel 285 165 440 230 2 =Kumaş ön yüz|ibre gosterge 500 330 200 50 3 =Frekans göstergesi',
'retro:lab':'kart kart 340 280 180 130 1 <on|pompa vana 540 300 70 90 1 <on|lazer cip 630 300 70 70 1 <on =Optik modül|on panel 320 260 400 170 2 =Servis kapağı|ekran ekran 350 110 220 130 2|tus gosterge 590 130 120 90 2',
'retro:sewing':'disli disli 430 290 110 60 1 <kapak|mil emotor 600 220 80 90 2 =Volan|kapak panel 340 200 260 60 2 =Üst kol kapağı|igne piston 330 260 40 130 2 =İğne mili|taban panel 300 400 400 50 2 =Ahşap taban',
'tv:crt':'tup ekran 290 150 330 260 2 =Resim tüpü|kart kart 350 330 220 70 1 <tup|bobin emotor 400 200 120 110 1 <tup =Sapma bobini|hop hoparlor 645 290 80 110 2|dugme gosterge 645 160 80 110 2 =Kanal paneli',
'tv:flat':'ekran ekran 200 120 600 320 2|kart kart 260 180 180 150 1 <ekran|guc kart 470 180 160 150 1 <ekran =Güç kartı|hop1 hoparlor 650 340 110 70 1 <ekran',
'tv:wood':'tup ekran 300 160 300 240 2 =Resim tüpü|lamba cip 360 320 70 70 1 <tup =Lambalar|bobin emotor 440 220 110 100 1 <tup =Sapma bobini|hop hoparlor 630 280 100 120 2|dugme gosterge 630 160 100 100 2 =Kanal paneli',
'console:std':'kart kart 350 260 240 120 1 <ust|cip cip 440 290 56 56 1.2 <fan|fan fan 420 270 96 96 1.4 <ust|disk disk 600 270 90 100 1 <ust|ust panel 300 240 410 160 3 =Üst kapak','console:rare':'kart kart 350 260 300 110 1 <ust|cip cip 460 280 60 60 1.2 <ust|yuva disk 560 270 90 80 1.1 <ust =Kartuş yuvası|ust panel 300 230 410 160 3 =Üst kapak',
'arcade:std':'ekran ekran 380 150 230 170 2|kart kart 400 400 190 70 1 <alt|kumanda gosterge 370 335 260 50 2 =Kumanda paneli|hop hoparlor 400 90 190 46 2|jeton kazan 610 410 60 60 1 <alt =Jeton kutusu|alt panel 380 395 240 95 3 =Alt kapak',
'arcade:juke':'plak disli 400 190 200 130 1 <cam =Plak mekanizması|cam kabincam 370 130 260 210 2 =Ön cam|hop hoparlor 390 370 220 110 2|tus gosterge 380 345 240 26 3 =Şarkı tuşları|lamba cip 340 150 26 200 3 =Işık tüpleri|amfi kart 400 385 190 80 1 <hop =Lambalı amfi',
'printer:std':'tarayici panel 310 160 380 70 2 =Tarayıcı kapağı|kart kart 560 260 110 130 1 <yan|motor emotor 360 280 90 80 1 <yan|tambur kazan 460 290 90 90 1 <yan|yan panel 320 245 360 160 3 =Ön kapak|tepsi panel 340 420 320 46 2 =Kâğıt tepsisi',
'printer:big':'tarayici panel 300 100 400 60 2 =Tarayıcı kapağı|kart kart 580 200 100 150 1 <yan|motor emotor 340 210 110 110 1 <yan|tambur kazan 460 210 110 110 1 <yan|lazer cip 480 340 80 50 1 <yan =Lazer ünitesi|yan panel 310 180 380 220 3 =Ön kapak|tepsi panel 320 415 360 60 2 =Kâğıt çekmecesi',
'pcb:box':'k1 kart 300 190 190 120 1 =Anakart destesi|k2 kart 510 180 190 130 1 =Sunucu kartları|k3 kart 320 325 170 110 1 =Modem kartları|cip cip 520 330 80 80 1 =İşlemci tepsisi|bel kart 615 330 90 60 1 =Bellek modülleri',
'washer:front':'kazan kazan 385 215 230 230 1 <kapak|motor emotor 400 420 100 60 1 <on|pompa vana 530 425 70 55 1 <on|on panel 340 180 320 310 2 <kapak =Ön sac|kapak kabincam 390 215 220 220 3 =Cam kapak|kart kart 560 112 90 50 1 <ust|ust gosterge 345 105 310 64 2 =Kumanda paneli',
'washer:dish':'kazan kazan 380 210 240 150 1 <on =Yıkama haznesi|motor emotor 400 390 100 80 1 <on|pompa vana 530 395 80 70 1 <on|on panel 345 180 310 310 2 =Ön kapak|kart kart 480 112 150 46 1 <ust|ust gosterge 345 108 310 60 2 =Kumanda paneli',
'fridge:std':'kapiU panel 355 75 290 120 2 =Dondurucu kapağı|kapiA panel 355 200 290 280 2 =Ana kapak|raf cam 385 230 230 110 1 <kapiA =Cam raflar|komp kompresor 520 385 110 85 1 <kapiA|serp boru 385 385 120 80 1 <kapiA =Soğutma serpantini|kart kart 400 95 120 60 1 <kapiU','fridge:retro':'kapiA panel 355 90 290 385 2 =Bombeli kapak|raf cam 390 140 220 150 1 <kapiA =Cam raflar|komp kompresor 500 360 120 95 1 <kapiA|serp boru 390 320 110 120 1 <kapiA =Bakır serpantin',
'fridge:oven':'kapi kabincam 365 240 270 170 2 =Fırın camı|rez boru 400 270 200 60 1 <kapi =Rezistans|fan fan 450 310 100 90 1 <kapi|ocak vana 360 130 280 46 2 =Ocak gözleri|dugme gosterge 360 185 280 42 2 =Kumanda paneli|tepsi panel 365 425 270 50 2 =Alt çekmece',
'compressor:ac':'fan fan 330 190 210 210 1 <izgara|komp kompresor 565 290 100 130 1 <yan|serp radyator 565 180 100 90 1 <yan =Serpantin|izgara panel 320 180 230 230 2 =Fan ızgarası|yan panel 560 170 120 260 2 =Yan kapak|kart kart 575 130 90 36 1 <yan',
'compressor:ind':'vida kompresor 300 230 190 150 1 <kap1 =Vida bloğu|motor emotor 520 230 170 150 1 <kap2|rad radyator 520 130 180 70 2 =Yağ soğutucu|tank tank 250 400 500 90 2 =Hava tankı|kap1 panel 270 210 235 180 3 =Sol kapak|kap2 panel 510 210 225 180 3 =Sağ kapak|pano gosterge 300 125 180 70 2',
'compressor:trafo':'bob1 emotor 290 230 120 200 1 <on =Bobin A|bob2 emotor 440 230 120 200 1 <on =Bobin B|bob3 emotor 590 230 120 200 1 <on =Bobin C|yag tank 300 120 400 60 2 =Genleşme tankı|iz1 boru 330 50 60 70 2 =Porselen geçit|iz2 boru 610 50 60 70 2 =Porselen geçit 2|rad radyator 730 230 70 210 2 =Soğutma petekleri|on panel 270 210 450 240 3 =Kazan kapağı',
'compressor:pump':'motor emotor 240 260 220 170 2|govde vana 520 250 180 190 2 =Salyangoz gövde|cark pervane 560 290 100 100 1 <govde =Çark|kaplin disli 465 310 50 70 2 =Kaplin|boru boru 560 120 110 120 3 =Basma hattı',
'engine:i4':'kapak panel 320 120 360 70 2 =Üst kapak|eks disli 340 195 320 50 1 <kapak =Eksantrik mili|piston piston 360 250 280 90 1 <kapak,eks =Piston grubu|krank aks 330 370 340 60 1 <karter =Krank mili|karter panel 320 360 360 100 2 =Karter|alt emotor 240 300 90 90 2 =Alternatör|egz egzoz 300 260 60 130 3 =Manifold|filtre vana 690 260 80 80 2 =Yakıt pompası',
'engine:v8':'hava fan 420 70 160 80 3 =Hava filtresi|kapL panel 270 150 210 80 2 =Sol supap kapağı|kapR panel 520 150 210 80 2 =Sağ supap kapağı|karb vana 440 145 120 70 2.5 <hava =Karbüratör|piston piston 330 245 340 90 1 <kapL,kapR =Piston grubu|krank aks 320 370 360 60 1 <karter =Krank mili|karter panel 320 360 360 100 2 =Karter|alt emotor 235 280 90 90 2 =Alternatör|egzL egzoz 250 245 70 130 3 =Manifold',
'engine:diesel':'kapak panel 280 100 440 80 2 =Külbütör kapağı|turbo fan 700 130 130 130 2 =Turbo|eks disli 300 185 400 50 1 <kapak =Eksantrik mili|piston piston 320 245 360 110 1 <kapak,eks =Piston grubu|krank aks 290 385 420 70 1 <karter =Krank mili|karter panel 280 375 440 100 2 =Karter|pompa vana 200 260 90 110 2 =Enjeksiyon pompası|alt emotor 715 300 100 100 2 =Marş motoru',
'engine:loco':'k1 panel 170 110 320 80 2 =Kapak A|k2 panel 510 110 320 80 2 =Kapak B|turbo fan 830 110 120 150 2 =Turbo|piston piston 200 205 600 120 1 <k1,k2 =On iki silindir takımı|krank aks 170 380 660 70 1 <karter =Krank mili|karter panel 160 365 680 110 2 =Karter|jen emotor 40 220 130 200 2 =Ana jeneratör|pompa vana 850 290 90 110 2 =Yağ pompası|gos gosterge 440 335 120 34 3',
'engine:ship':'k1 panel 180 80 300 90 2 =Kapak A|k2 panel 500 80 300 90 2 =Kapak B|piston piston 200 180 580 150 1 <k1,k2 =Dev pistonlar|krank aks 160 375 680 80 1 <karter =Krank mili|karter panel 150 365 700 120 2 =Karter|turbo fan 820 80 140 160 2 =Egzoz turbosu|bakir boru 60 130 110 260 2 =Soğutma hattı|pompa vana 860 280 90 120 2 =Deniz suyu pompası|gos gosterge 430 340 140 34 3',
'generator:std':'motor motor 260 220 230 180 1 <kap1 =Dizel motor|alt emotor 510 230 170 160 1 <kap2 =Alternatör|rad radyator 700 220 60 190 2|aku aku 280 410 80 60 2|tank tank 400 425 330 56 2 =Yakıt tankı|kap1 panel 240 200 260 210 3 =Motor kapağı|kap2 panel 505 200 190 210 3 =Alternatör kapağı|pano gosterge 520 130 150 64 3',
'generator:big':'stator emotor 420 170 300 280 1 <on =Stator|rotor aks 450 260 240 90 1.2 <on =Rotor|on panel 400 150 340 320 2 =Gövde kapağı|uyar emotor 750 250 110 120 2 =Uyartım ünitesi|kaplin disli 330 260 70 100 2 =Kaplin|fan fan 160 190 160 230 2 =Soğutma fanı|pano gosterge 480 80 180 60 3',
'machine:lathe':'ayna disli 300 220 90 120 2 =Ayna|kutu disli 170 230 110 110 1 <kap =Hız kutusu|kap panel 150 200 140 170 2 =Dişli kapağı|motor emotor 160 385 130 90 1 <alt|alt panel 150 375 150 115 2 =Ayak kapağı|araba vana 480 270 110 90 2 =Araba ve kalemlik|mil aks 390 350 400 34 2 =Ana mil|punta piston 720 240 110 90 2 =Gezer punta',
'machine:mill':'kafa emotor 400 90 200 120 2 =Freze kafası|mil piston 470 215 60 90 2 =Fener mili|tabla panel 260 320 480 46 2 =Tabla|vida aks 300 370 400 34 1 <tabla =Tabla vidası|kutu disli 560 210 110 90 1 <yan =İlerleme kutusu|yan panel 550 200 130 110 2 =Yan kapak|pano gosterge 700 160 100 110 2',
'machine:press':'volan kazan 610 90 190 190 2 =Volan|motor emotor 640 310 120 100 2|krank aks 340 120 260 60 1 <kap =Krank mili|kap panel 320 100 280 100 2 =Üst kapak|koc piston 400 215 130 140 2 =Koç|kalip kova 350 400 240 60 2 =Kalıp seti|pano gosterge 240 230 80 100 2',
'machine:loom':'merdane kazan 230 180 540 60 2 =Kumaş merdanesi|cerceve panel 300 250 400 90 2 =Gücü çerçevesi|mekik disli 320 350 360 46 2 =Mekik yatağı|motor emotor 700 360 110 100 2|kasnak kazan 170 340 110 110 2 =Kasnak|kam disli 400 400 200 60 1 <mekik =Kam mili',
'machine:conveyor':'bant palet 120 240 760 70 2 =Taşıyıcı bant|rulo1 kazan 130 315 70 70 1 <bant =Tahrik rulosu|rulo2 kazan 800 315 70 70 1 <bant =Gergi rulosu|motor emotor 230 330 130 100 2|red disli 370 340 100 80 2 =Redüktör|pano gosterge 640 340 100 80 2',
'machine:steam':'volan tekerlek 610 170 300 300 2 =Dev volan|silindir piston 130 280 190 100 2 =Buhar silindiri|biyel aks 310 305 320 44 2.5 =Biyel kolu|reg vana 430 150 80 130 2 =Santrifüj regülatör|boru boru 150 170 170 110 2 =Pirinç buhar hattı|gos gosterge 350 190 60 60 2 =Basınç saati',
'machine:printpress':'volan tekerlek 620 180 220 220 2 =Volan|tabla panel 330 210 220 160 2 =Baskı tablası|murekkep kazan 380 120 150 70 2 =Mürekkep diski|harf disli 360 240 160 100 1 <tabla =Harf kasası|pedal aks 340 430 260 36 2 =Pedal mili',
'robot:arm':'taban emotor 360 390 220 100 2 =Taban motoru|kol1 piston 400 220 80 180 2 =Alt kol aktüatörü|eklem disli 390 165 110 90 2.4 =Dirsek redüktörü|kol2 aks 480 150 250 60 2 =Üst kol|bilek emotor 710 160 80 90 2.5 =Bilek motoru|torc kesici_ 760 250 60 100 2 =Kaynak torcu|kablo kablo 470 100 240 50 2.6|beyin kart 160 330 130 130 1 <dolap =Kontrol kartı|dolap panel 140 300 170 180 2 =Kontrol dolabı',
'farm:plow':'b1 kova 260 330 120 140 2 =Pulluk kulağı 1|b2 kova 420 330 120 140 2 =Pulluk kulağı 2|b3 kova 580 330 120 140 2 =Pulluk kulağı 3|ask aks 180 210 120 80 2 =Askı düzeni|tek tekerlek 740 350 120 120 2 =Derinlik tekeri','farm:seeder':'hazne tank 230 140 540 120 2 =Tohum haznesi|disk disli 260 350 480 60 2 =Ekim diskleri|boru boru 280 265 440 80 1 <hazne =Tohum boruları|t1 tekerlek 150 330 140 140 2 =Sol teker|t2 tekerlek 710 330 140 140 2 =Sağ teker|sanz disli 440 270 110 70 2 =Aktarma',
'farm:baler':'t1 tekerlek 520 350 140 140 3 =Teker|volan kazan 180 230 150 150 2 =Volan|piston piston 350 230 170 90 1 <yan =Balya pistonu|yan panel 340 200 360 160 2 =Yan sac|dugum disli 560 130 130 80 2 =Düğüm atıcı|toplayici kazan 300 390 200 70 2 =Toplayıcı tambur|mil aks 60 290 130 40 2 =Kuyruk mili',
'farm:harvester':'t1 tekerlek 290 290 200 200 3 =Ön tekerler|t2 tekerlek 690 370 120 120 3 =Arka tekerler|biçki kazan 40 330 220 140 3 =Biçki tablası|dolap disli 60 270 180 70 3 =Dolap|cam kabincam 290 110 170 140 3 =Kabin camı|motor motor 620 150 190 130 1 <yan =Dizel motor|yan panel 520 140 330 200 2 =Yan sac|elek_ panel 560 270 180 70 1 <yan =Elek ünitesi|kol boru 480 60 330 60 3 =Boşaltma helezonu|ecu ecu 400 250 60 34 3',
'excav:track':'palet palet 180 400 420 95 3 =Paletler|kova kova 830 340 130 130 3|bom piston 470 110 330 110 3 =Bom silindirleri|kol aks 740 140 70 210 2.8 =Arka kol|cam kabincam 400 180 130 130 3 =Kabin camı|motor motor 200 270 180 110 1 <yan =Dizel motor|yan panel 180 250 210 140 2 =Motor kapağı|pompa vana 330 320 60 70 1 <yan =Hidrolik pompa|koltuk koltuk 430 230 90 110 1 <cam',
'excav:backhoe':'t1 tekerlek 260 360 130 130 3 =Ön tekerler|t2 tekerlek 560 310 180 180 3 =Arka tekerler|on kova 90 350 160 120 3 =Yükleyici kova|arka kova 880 340 90 110 3 =Kazıcı kova|bom piston 730 130 160 190 2.8 =Kazıcı bom|cam kabincam 480 110 170 150 3 =Kabin camı|motor motor 290 250 170 110 1 <yan =Dizel motor|yan panel 270 235 200 130 2 =Motor kaputu|koltuk koltuk 530 170 90 110 1 <cam',
'excav:dozer':'palet palet 230 380 520 110 3 =Paletler|bicak kova 90 290 130 190 3 =Dozer bıçağı|sil piston 210 290 160 60 3 =Bıçak silindiri|motor motor 290 220 190 130 1 <yan =Dizel motor|yan panel 270 200 230 170 2 =Motor kaputu|cam kabincam 520 90 180 150 3 =Kabin camı|riper aks 760 340 130 100 3 =Riper|egz egzoz 380 100 30 110 3',
'excav:roller':'on tambur_ 110 300 200 190 3 =Çelik silindir|arka tekerlek 640 300 190 190 3 =Arka tekerler|motor motor 600 210 180 110 1 <yan =Dizel motor|yan panel 590 190 220 130 2 =Motor kaputu|cam kabincam 420 90 160 150 3 =Kabin camı|piston piston 320 330 120 60 3 =Direksiyon silindiri|koltuk koltuk 460 170 90 110 1 <cam',
'forklift:std':'t1 tekerlek 330 370 120 120 3 =Ön tekerler|t2 tekerlek 640 390 100 100 3 =Arka tekerler|catal aks 110 450 190 34 3 =Çatallar|asansor piston 270 90 50 360 3 =Asansör pistonu|pil pil 480 320 150 90 1 <yan =Traksiyon bataryası|emotor emotor 640 310 110 80 1 <yan|yan panel 460 300 300 120 2 =Yan kapak|koltuk koltuk 530 200 100 100 2|dir direksiyon 450 210 50 50 2',
'train:bogie':'t1 tekerlek 180 310 180 180 3 =Aks takımı A|t2 tekerlek 640 310 180 180 3 =Aks takımı B|sase panel 140 240 720 90 2 =Yan şasi|yay1 piston 400 260 60 130 3.2 =Süspansiyon yayı A|yay2 piston 540 260 60 130 3.2 =Süspansiyon yayı B|fren disli 450 400 100 60 3 =Fren düzeni|cer emotor 420 180 160 100 1 <sase =Cer motoru',
'train:cab':'cam kabincam 250 140 160 110 3 =Ön cam|yan kabincam 480 140 200 110 3 =Yan cam|kapi panel 710 130 110 280 3 =Kabin kapısı|kon gosterge 300 280 200 90 1 <on =Makinist konsolu|on panel 280 265 400 150 2 =Yan sac|koltuk koltuk 530 280 110 120 1 <on|fren vana 440 290 80 90 1.2 <on =Fren vanası|korna boru 300 70 160 40 3 =Havalı korna','train:drezin':'t1 tekerlek 220 350 130 130 3 =Ön teker|t2 tekerlek 640 350 130 130 3 =Arka teker|kol aks 430 160 140 60 3 =Pompa kolu|disli disli 420 300 160 90 1 <yan|yan panel 380 290 240 110 2 =Dişli kapağı|far far 180 270 60 60 3|sele koltuk 620 220 110 90 2',
'ship:prop':'prop pervane 300 80 400 400 3|mil aks 60 250 260 60 2 =Pervane şaftı|salmastra vana 330 240 60 80 2 <prop =Salmastra','ship:winch':'tambur kazan 350 200 300 220 2 =Halat tamburu|halat kablo 380 180 240 60 2.5 =Çelik halat|motor emotor 180 250 160 150 2|red disli 660 240 130 150 1 <kap =Redüktör|kap panel 650 220 150 190 2 =Redüktör kapağı|fren vana 250 410 100 70 2 =Fren grubu',
'ship:console':'radar ekran 300 130 180 150 2 =Radar ekranı|harita ekran 520 130 180 150 2 =Harita ekranı|dumen tekerlek 440 290 120 120 3 =Dümen|tel gosterge 250 300 170 90 2 =Makine telgrafı|kart kart 300 400 200 70 1 <alt|kablo kablo 520 405 180 60 1 <alt|alt panel 270 390 460 100 3 =Servis kapağı|anten anten 600 40 120 80 2','ship:boat':'cam kabincam 430 190 170 80 3 =Ön cam|motor motor 620 300 170 100 1 <kap =Marin motor|kap panel 610 280 200 60 2 =Motor kapağı|prop pervane 850 400 80 80 3|koltuk koltuk 520 240 80 90 2 |dir direksiyon 480 235 46 46 2|krom tampon 80 290 130 40 3 =Krom burun|gos gosterge 440 270 70 36 2 =Konsol',
'plane:jet':'fan turbin 110 130 130 300 3 =Ana fan|kap1 panel 260 120 230 320 2 =Ön kaporta|kap2 panel 500 140 210 280 2 =Arka kaporta|komp turbin 280 170 200 220 1 <kap1 =Kompresör|yan turbin 510 190 180 180 1 <kap2 =Yanma odası|noz egzoz 730 190 170 180 2 =Nozul|ecu ecu 400 440 90 40 3 =Motor kontrol ünitesi|pompa vana 520 430 90 50 3 =Yakıt pompası',
'plane:gear':'dik piston 450 60 100 270 2 =Ana dikme|t1 tekerlek 290 320 170 170 3 =Sol teker|t2 tekerlek 540 320 170 170 3 =Sağ teker|aks aks 400 370 200 60 1 <t1,t2 =Bojili aks|kol piston 560 110 170 60 2 =Katlama pistonu|fren disli 440 350 120 50 2 =Karbon fren','plane:cockpit':'cam kabincam 240 130 270 130 3 =Kokpit camı|pano gosterge 300 270 190 80 1 <yan =Gösterge paneli|lovye direksiyon 400 320 60 60 1.2 <yan =Lövye|k1 koltuk 500 240 100 150 1 <yan =Pilot koltuğu|avi kart 620 260 130 120 1 <yan =Aviyonik raf|yan panel 290 260 480 170 2 =Gövde paneli|radar anten 90 280 120 110 2 <burun =Hava radarı|burun panel 70 250 160 160 3 =Burun konisi',
'plane:prop':'perv pervane 40 170 90 260 3 =Pervane|motor motor 130 230 130 130 1 <kap =Yıldız motor|kap panel 125 215 145 160 2 =Motor kaportası|cam kabincam 380 170 130 70 3 =Kanopi|kanat kanatcik 330 330 260 50 3 =Kanat|kuyruk kanatcik 840 170 110 140 3 =Kuyruk dikmesi|t1 tekerlek 270 420 80 80 3 =İniş tekeri|gos gosterge 390 250 70 40 1 <yan|yan panel 370 240 160 90 2 =Yan panel|koltuk koltuk 455 225 60 80 1 <cam','plane:heli':'rotor kanatcik 130 60 740 40 3 =Ana rotor|gob disli 450 100 100 60 3 <rotor =Rotor göbeği|turb turbin 430 160 170 80 1 <kap =Türbin|kap panel 420 150 200 90 2 =Motor kaportası|cam kabincam 190 200 170 150 3 =Kabin camı|kapi panel 370 240 130 160 3 =Sürgülü kapı|koltuk koltuk 250 260 90 110 1 <cam|kuyruk pervane 870 150 90 130 3 =Kuyruk rotoru|avi kart 400 270 80 80 1 <kapi =Aviyonik'
};
const MAC_ = {
 '#K':'egz egzoz 306 130 22 270 -0.5|motor motor 86 318 170 112 -2 <kaput,kapi1|radyator radyator 64 300 24 110 -2 <kaput|sanziman sanziman 255 385 130 56 -3 <motor|koltuk1 koltuk 190 200 90 140 -1.5 <kapi1|direksiyon direksiyon 138 250 46 46 -1.4 <kapi1|ecu ecu 150 300 50 26 -1.3 <kapi1|kaput kaput 58 280 80 140 1 =Ön panel|kapi1 kapi 140 150 140 270 1|cam cam 60 150 40 130 1.1|far far 62 372 46 34 1.5|tamponO tampon 48 410 90 46 1.6|aku aku 322 428 60 46 1.2|depo depo 396 428 120 58 1.2|tf tekerlek 130 376 124 124 2|tr tekerlek 640 376 124 124 2|t3 tekerlek 786 376 124 124 2',
 '#B':'motor motor 800 318 130 104 -2 <kaput|radyator radyator 774 322 26 90 -2 <kaput|sanziman sanziman 700 420 100 40 -3 <motor|koltuk1 koltuk 300 230 70 100 -1.5 <cam|koltuk2 koltuk 420 230 70 100 -1.5 <cam =Yolcu koltukları|direksiyon direksiyon 118 290 50 50 -1.4 <kapi1|ecu ecu 590 390 60 30 -1.3 <kapi2|kapi1 kapi 106 165 92 262 1 =Ön kapı|kapi2 kapi 566 165 96 262 1 =Orta kapı|kaput kaput 776 306 164 118 1 =Motor kapağı|cam kabincam 214 165 340 140 1.1 =Yan camlar|far far 50 372 50 36 1.5|stop stop 918 290 28 60 1.5|tamponO tampon 40 412 100 36 1.6|aku aku 420 400 70 40 1.2|klima kompresor 430 92 180 40 1.2 =Tavan kliması|tf tekerlek 206 372 128 128 2|tr tekerlek 664 372 128 128 2',
 '#T':'motor motor 262 296 190 110 1 <kaput|radyator radyator 206 262 40 110 1 <kaput|sanziman sanziman 455 320 150 100 1 <motor|aku aku 470 270 60 44 1.1|kaput kaput 190 226 330 100 2|far far 180 256 40 44 2.2|egz egzoz 330 110 20 120 1.9 <|depo depo 455 232 100 42 1.1 <kaput|direksiyon direksiyon 528 178 56 56 2|koltuk1 koltuk 590 170 100 110 1.5|tf tekerlek 196 372 128 128 3|tr tekerlek 570 270 230 230 3',
 '#M':'motor motor 410 320 175 125 1 <egzoz|sanziman sanziman 560 375 80 66 0.9 <motor|aku aku 590 300 56 46 1 <sele|ecu ecu 655 288 52 28 1 <sele|depo depo 395 212 185 92 2 |sele sele 560 226 200 54 2.1|gidon gidon 290 150 120 90 2.2|far far 262 214 56 56 2.3|egzoz egzoz 440 428 350 40 2.4|zincir zincir 600 398 170 34 1.9|tf tekerlek 162 324 176 176 1.8|tr tekerlek 662 324 176 176 1.8'
};
SL.parse = function(str){
  return str.split('|').filter(x=>x.trim()).map(l=>{
    const m=l.match(/^\s*(\S+)\s+(\S+)\s+(\S+)\s+(\S+)\s+(\S+)\s+(\S+)\s+(\S+)(?:\s+<(\S*))?\s*(?:=(.*))?$/);
    if(!m) throw new Error('slot: '+l);
    let type=m[2]; if(type==='kesici_') type='vana'; if(type==='tambur_') type='kazan';
    return {id:m[1],type,x:+m[3],y:+m[4],w:+m[5],h:+m[6],z:+m[7],req:m[8]?m[8].split(',').filter(Boolean):[],n:m[9]?m[9].trim():(SL.lab[m[1]]||null)};
  });
};
SL._c={};
SL.get=function(f,v){
  const k=f+':'+v; if(SL._c[k]) return SL._c[k];
  let r;
  if(f==='car') r=carSlots(SL.car[v]);
  else { let s=SL.raw[k]; if(s==null) throw new Error('aile yok '+k);
    r=[]; const mm=s.match(/^#([KBTM])\s*/); if(mm){r=SL.parse(MAC_['#'+mm[1]]); s=s.slice(mm[0].length);} r=r.concat(SL.parse(s)); }
  r.forEach(s=>{ if(!D.parts[s.type]) throw new Error('parça türü yok '+s.type+' '+k); if(!s.n) s.n=D.parts[s.type].n; });
  r=r.slice().sort((a,b)=>a.z-b.z);
  return SL._c[k]=r;
};
if (typeof module!=='undefined') module.exports = SL;
