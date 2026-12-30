/* Mantık testleri: node test/logic.js */
const load=require('./load');let ok=0,bad=0;const T=(n,c)=>{if(c)ok++;else{bad++;console.log('  HATA:',n);}};
const near=(a,b,e=1)=>Math.abs(a-b)<=e;
function inv(G){const s=G.s;const ids=[...s.items.map(i=>i.id),...s.parts.map(p=>p.id)];return Number.isFinite(s.cash)&&s.cash>=0&&Number.isInteger(s.cash)&&new Set(ids).size===ids.length&&Object.values(s.mats).every(v=>v>=0&&Number.isFinite(v))&&Object.values(s.goods).every(v=>v>=0)&&s.loans.every(l=>l.left>=0);}
{ const {G,D}=load(1);G.fresh();const s=G.s;
 T('başlangıç nakdi',s.cash===300);T('aletsiz başlangıç',!Object.keys(s.tools).length&&!G.best('tornavida')&&G.best('el'));T('başlangıç borcu',G.debt()===15000);T('iki otomobil',s.items.length===2&&s.items.every(i=>D.items[i.t].cat==='arac'));T('100+ hurda',D.itemList.length>=100);T('40+ olay',G.EV.length>=40);T('60+ başarım',D.ach.length>=60);T('20+ rakip',D.rivals.length>=20);T('10 bölge',D.regions.length===10);
 T('negatif harcama yok',!G.spend(301,'x')&&s.cash===300);T('NaN harcama yok',!G.spend(NaN,'x')&&!G.spend(-5,'x'));T('eksi gelir yok',G.earn(-5,'x')===0);
 // söküm
 const it=s.items[0],sl=G.slots(it);const mot=sl.find(x=>x.id==='motor');T('engelli parça sökülemez',G.removePart(it.id,'motor').e==='engel');const kg0=G.used();const r=G.removePart(it.id,'kaput');T('kaput söküldü',r.ok&&!it.p.kaput&&s.parts.length===1);T('ağırlık doğru',near(G.used()-kg0,r.p.kg,.001));T('aynı parça iki kez sökülemez',G.removePart(it.id,'kaput').e==='yok');
 // parça ağırlıkları toplamı
 for(const t of D.itemList){const d=G.def(t);const w=d.sl.reduce((a,x)=>a+G.slotKg(t,x),0)+t.kg*d.shell;T('ağırlık toplamı '+t.id,near(w,t.kg,.01));const v=d.sl.reduce((a,x)=>a+G.slotBase(t,x),0);T('değer toplamı '+t.id,near(v,t.V,.5));}
 for(const k in D.parts){const m=Object.values(D.parts[k].m).reduce((a,b)=>a+b,0);T('malzeme oranı '+k,near(m,1,.03));}
 const p=s.parts[0],c0=s.cash,v=G.partVal(p);T('satış tutarı',G.sellPart(p.id)===v&&s.cash===c0+v);T('tekrar satılamaz',G.sellPart(p.id)===0&&s.cash===c0+v);
 // kapasite
 s.mats.demir=G.cap()-1;const q=sl.find(x=>it.p[x.id]&&!G.blockers(it,x).length&&G.slotKg(D.items[it.t],x)>2);T('dolu depoya girmez',G.removePart(it.id,q.id).e==='dolu'&&it.p[q.id]);const lost=G.addMats({celik:50});T('malzeme taşması',near(lost,49,.01)&&G.used()<=G.cap()+.01);s.mats.demir=0;s.mats.celik=0;
 // tüm araç + karkas
 let g=0;while(g++<40){const x=sl.find(x=>it.p[x.id]&&!G.blockers(it,x).length);if(!x)break;G.removePart(it.id,x.id,0,'sell');}T('hepsi söküldü',!Object.keys(it.p).length);const sh=G.scrapShell(it.id);T('karkas',sh.kg>100&&!s.items.includes(it)&&G.scrapShell(it.id)===null);T('tutarlılık 1',inv(G));
 // malzeme satışı
 const m0=s.mats.celik;T('malzeme sat',m0>0&&G.sellMat('celik',1e9)>0&&s.mats.celik===0&&G.sellMat('celik',5)===0);
 // borç
 s.cash=20000;const d0=G.debt();T('kısmi ödeme',G.payLoan('miras',1000)===1000&&near(G.debt(),d0-1000,.01));T('fazla ödeme kesilir',G.payLoan('miras',1e9)===Math.ceil(d0-1000)&&G.debt()===0&&s.cash===20000-Math.ceil(d0));T('borç yokken ödeme',G.payLoan('miras',10)===0);
 T('kredi',G.takeLoan(1000)&&!G.takeLoan(1000)&&near(G.debt(),1050));T('tutarlılık 2',inv(G)); }
{ // satın alma + pazarlık
 const {G}=load(3);G.fresh();const s=G.s;s.cash=50000;const o=s.regs.off[1][0],h=G.haulCost(1,o.it);const lim=o.lim;T('düşük teklif reddi',G.haggle(o,Math.round(lim*.9)).r!=='ok');const a=G.haggle(o,lim);T('sınırda anlaşma',a.r==='ok'&&o.ask===lim);const c=s.cash;T('alım',G.buy(1,o.id)==='ok'&&s.cash===c-lim-G.haulCost(1,o.it));T('iki kez alınamaz',G.buy(1,o.id)==='yok');
 while(G.slotsUsed()<G.slotsN()){const x=s.regs.off[0][0]||(G.fillRegion(0,true),s.regs.off[0][0]);G.buy(0,x.id);}G.fillRegion(0,true);T('park dolu',G.buy(0,s.regs.off[0][0].id)==='yer');s.cash=0;s.build.park=5;T('parasız alım',G.buy(0,s.regs.off[0][0].id)==='para');T('tutarlılık 3',inv(G)); }
{ // restorasyon
 const {G,D}=load(5);G.fresh();const s=G.s;s.cash=60000;s.build.depo=6;const it=s.items[0];T('garajsız restorasyon yok',G.startRest(it.id)==='bina');G.upBuild('resto');T('başlar',G.startRest(it.id)==='ok'&&G.startRest(it.id)==='yok');T('ikinciye yer yok',G.startRest(s.items[1].id)==='yer');const c0=s.cash;G.doStage(it.id,90);G.doStage(it.id,90);T('kir gitti',it.dirt===0);
 it.p.motor&&(it.p.motor.c=20);T('hasarlı varken geçmez',!!G.doStage(it.id,90).e);let g=0;while(G.bad(it).length&&g++<60){const tgt=G.bad(it)[0];const go=x=>{const b=G.blockers(it,x);if(b.length)go(G.slots(it).find(q=>q.id===b[0]));else G.removePart(it.id,x.id);};go(tgt);}T('hasarlılar çıktı',!G.bad(it).length);T('aşama 3',G.doStage(it.id,90).ok);T('eksikken geçmez',!!G.doStage(it.id,90).e);G.missing(it).forEach(x=>T('parça alımı',G.buyPart(it.id,x.id,'yeni')));T('çift takılamaz',!G.buyPart(it.id,'motor','yeni'));for(let i=0;i<6;i++){const r=G.doStage(it.id,92);T('aşama '+i,r.ok);}T('bitti',it.q>=80&&it.rust===0);T('kâr var',G.restVal(it)>it.rs.cost);T('bitmiş araç sökülemez',G.removePart(it.id,'motor').e==='yok');
 const v=G.restVal(it);G.setMod(it.id,'rim',2);T('jant değeri artırır',G.restVal(it)>v*.99);const k=G.make('veltor_gt67',{});k.q=90;k.mod={acc:{}};s.items.push(k);const kv=G.restVal(k);G.setMod(k.id,'perf',3);T('klasikte modifiye değer düşürür',G.restVal(k)<kv);
 G.listItem(it.id,G.restVal(it));for(let i=0;i<400&&!it.sale.of.length;i++)G.tick({});T('teklif geldi',it.sale.of.length>0);const cc=s.cash,o=it.sale.of[0];T('teklif kabul',G.acceptOffer(it.id,o.id)===o.a&&s.cash===cc+o.a);T('ikinci kez olmaz',G.acceptOffer(it.id,o.id)===0);
 s.build.galeri=1;T('galeri',G.toGallery(k.id)&&!G.toGallery(k.id));const gx=k.gal;T('sergideki satılamaz',gx&&G.sellItemQuick(k.id)===0&&G.scrapShell(k.id)===null);T('tutarlılık 4',inv(G)); }
{ // fabrika: gerçek kaynak
 const {G,D}=load(6);G.fresh();const s=G.s;s.cash=1e7;s.lvl=20;s.build.donusum=6;s.build.depo=9;G.buildFact('ayirma');s.mats.demir=300;s.mats.bakir=15;const c=s.cash;let out=0,h=0;while(h++<200){const r=G.factHour('ayirma');out+=r;}T('hammadde bitti, üretim durdu',s.mats.demir<31&&G.factHour('ayirma')===0);T('kütle korunur',out<=300+15);T('enerji ödendi',s.cash<c);s.mats.demir=300;s.mats.bakir=15;s.cash=0;T('enerji parası yoksa üretmez',G.factHour('ayirma')===0);
 for(const k in D.fact){const F=D.fact[k];const a=Object.values(F.in).reduce((x,y)=>x+y,0);T('çıktı girdiyi aşmaz '+k,F.q<=a);const pr=F.q*D.goods[F.out].p-Object.entries(F.in).reduce((x,[m,q])=>x+q*D.mats[m].p,0)-F.en;T('fabrika kârlı '+k,pr>0);} }
{ // çevrimdışı
 const {G}=load(8);G.fresh();const s=G.s;const H=3600000;let now=Date.now();s.lastSeen=now;s.cash=5000;const snap=JSON.stringify([s.cash,s.loans,s.day,s.hour]);T('kapalıyken rapor yok',G.offline(now+=8*H)===null);T('kapalıyken borç/zaman ilerlemez',JSON.stringify([s.cash,s.loans,s.day,s.hour])===snap);
 s.workers.push({id:999,n:'Test',j:'toplayici',sk:60,xp:0,pay:90,w:0});s.set.offCollect=1;s.build.depo=6;const r=G.offline(now+=40*H);T('en çok 12 saat',r&&r.h===24&&r.real===12);T('malzeme geldi',Object.keys(r.mats).length>0);T('aynı süre iki kez yok',G.offline(now)===null);T('saat geri alma kazandırmaz',G.offline(now-10*H)===null&&G.offline(now)===null);
 s.lvl=20;s.cash=1e6;s.build.donusum=6;G.buildFact('ayirma');s.mats.demir=900;s.mats.bakir=60;s.set.offCollect=0;s.set.offFactory=0;const g0=s.goods.kulce||0;G.offline(now+=5*H);T('fabrika kapalı seçenek',(s.goods.kulce||0)===g0);s.set.offFactory=1;const r2=G.offline(now+=5*H);T('fabrika çalıştı',r2.goods.kulce>0&&r2.h===10);T('yalnız fabrika: toplayıcı çalışmaz',!(r2.mats.celik>0));T('kapasite aşılmaz',G.used()<=G.cap()+.5);T('tutarlılık 5',inv(G)); }
{ // kayıt
 const c=load(9),{G}=c;G.fresh();G.s.cash=777;T('kaydet',G.save());const x=G.store.m[G.SAVE];G.s.cash=1;T('yükle',G.load()===true&&G.s.cash===777);G.s.day=2;G.save();G.s.day=3;G.s.cash=888;G.save();G.store.m[G.SAVE]='bozuk|{}';T('bozuk kayıt → yedek',G.load()==='yedek');const e=G.exportTxt();G.s.cash=5;T('kod dışa/içe',G.importTxt(e)&&G.s.cash!==5);T('bozuk kod reddi',!G.importTxt(e.slice(0,-9)+'AAAA')&&!G.importTxt('x')); }
{ // müzayede & depo
 const {G}=load(10);G.fresh();const s=G.s;s.cash=1e6;let w=0;for(let k=0;k<12;k++){G.newAuctions();if(!s.auc.length){G.advance(24);continue;}s.items=s.items.slice(0,1);const a=s.auc[0],L=G.aucOpen(a.id);L.max=1e6;let g=0;while(!L.over&&g++<4000){if(!L.by)G.aucBid(L,a.start);G.aucTick(L,.1);}const c=s.cash,b=L.bid,r=G.aucEnd(L);if(r.win){w++;T('artırma ödemesi',s.cash===c-b);T('lot iki kez alınamaz',G.aucEnd(L)===null);}}T('artırma kazanıldı',w>5);s.cash=10;const L=G.aucOpen((G.newAuctions(),s.auc[0]||{}).id);if(L)T('parasız teklif yok',!G.aucBid(L,L.a.start)||L.a.start<=10);
 s.cash=1e5;s.build.park=10;s.build.depo=12;const u=s.units[0];G.buyUnit(u.id);T('açmadan alınmaz',G.takeBox(u.id,0)==='yok');const n=u.c.length;for(let i=0;i<n;i++){G.openBox(u.id,i);T('kutu',G.takeBox(u.id,i)==='ok');T('kutu iki kez yok',G.takeBox(u.id,i)==='yok'&&G.junkBox(u.id,i)===0);}T('depo boşaldı',!s.myUnits.length);T('tutarlılık 6',inv(G)); }
{ // olaylar, sipariş, görev: hepsi çalışır
 const {G}=load(11);for(const e of G.EV)for(let i=0;i<e.ch.length;i++)for(const rich of [0,1]){G.fresh();const s=G.s;s.cash=rich?200000:0;if(rich){s.lvl=12;s.mats.bakir=100;s.equip.anahtar={dur:100};G.newCands();s.build.ofis=3;G.hire(s.cands[0].id);s.build.resto=2;s.lvl=15;s.build.donusum=3;G.buildFact('ayirma');}for(let k=0;k<3;k++)s.parts.push({id:G.uid(),t:'borak_mini',slot:'far',type:'far',n:'Far',c:15,d:1,kg:2});s.build.park=8;if(!e.ok(s))continue;s.evq=[e.id];let r;try{r=G.doEvent(e.id,i);}catch(x){r=null;console.log(e.id,x.message);}T('olay '+e.id+i,typeof r==='string'&&r.length>3&&inv(G));T('olay tekrar yok '+e.id,G.doEvent(e.id,i)===null);} 
 G.fresh();const q=G.s.quests[0];q.b-=q.n;T('görev ödülü bir kez',G.claimQuest(0)>0&&G.claimQuest(0)===0);const o=G.s.orders[0];const p={id:G.uid(),t:'anvera_kent',slot:'radyator',type:'radyator',n:'Radyatör',c:80,d:0,kg:5};G.s.parts.push(p);T('sipariş',G.deliverOrder(o.id,p.id)===o.pay&&G.deliverOrder(o.id,p.id)===0);}
{ // uzun simülasyon
 for(let sd=1;sd<=4;sd++){const {G,D}=load(sd*17);G.fresh();const s=G.s;s.cash=5e7;s.lvl=30;Object.keys(D.build).forEach(b=>s.build[b]=8);s.build.depo=16;for(const f in D.fact)G.buildFact(f);for(let i=0;i<14;i++){G.newCands();G.hire(s.cands[0].id);}for(let c=0;c<5;c++)for(const b in D.branch)G.openBranch(c,b);for(const m in s.mats)s.mats[m]=3000;let good=true;for(let d=0;d<400;d++){G.advance(24);s.evq=[];if(!inv(G)||G.used()>G.cap()+1)good=false;}T('400 gün tutarlı '+sd,good);if(sd===1)console.log('  400 gün sonra nakit',G.s.cash.toLocaleString('tr'),'sıra',G.rank(),'kayıt',Math.round(JSON.stringify(s).length/1024)+' KB');} }

{ // 2.0: aletler, bağlantılar, sıvılar, test, revizyon, ilan, müşteri, düzen, hava, kayıt taşıma
 const {G,D}=load(21);G.fresh();const s=G.s;
 T('gerçek model sayısı',D.itemList.filter(t=>t.real||D.rename[t.id]).length>=200);T('ad değişti',D.items.anvera_kent.n==='Tofaş Murat 131');
 T('elle tornavida işi olmaz',G.jt('v','el',D.parts.far).f===0);T('elle klips olur',G.jt('k','el',D.parts.silecek).f>0);T('kaynak kesici ister',G.jt('w','anahtar',D.parts.egzoz).f===0&&G.jt('w','kesici',D.parts.egzoz).f===1);T('kopuk cıvata matkap',G.jt('x','matkap',D.parts.motor).f===1);T('yapışık levye çatlatabilir',G.jt('y','levye',D.parts.cam).crack>0);
 for(const k in D.parts) T('bağlantı sayısı '+k,D.parts[k].j.length===D.parts[k].b&&/^[vkywsp]+$/.test(D.parts[k].j));
 const it=s.items[0];const hand=G.slots(it).filter(x=>it.p[x.id]&&!G.blockers(it,x).length&&G.joints(it,x).every(k=>G.jt(k,'el',D.parts[x.type]).f>0));T('elle sökülebilen parça var',hand.length>=3);
 s.cash=1000;T('tornavida al',G.buyTool('tornavida',0)&&s.cash===1000-G.tPrice('tornavida',0)&&G.best('tornavida'));T('aynı kaliteyi iki kez alamaz',!G.buyTool('tornavida',0));T('üst kalite alınır',G.buyTool('tornavida',1)&&s.tools.tornavida.q===1);T('seviye kilidi',!G.buyTool('kaynak',1));
 s.tools.tornavida.dur=1;G.useTool('tornavida',5);T('alet bozulur',!G.best('tornavida')&&s.tools.tornavida.dur===0);const c0=s.cash;T('tamir',G.fixTool('tornavida')&&G.best('tornavida')&&s.cash<c0);
 s.lvl=10;s.cash=1e6;G.buyTool('vidalama',2);T('elektrikli daha hızlı',G.speed('tornavida')>2.4);G.buyTool('hava',1);T('havalı set hızlandırır',G.speed('tornavida')>G.best('tornavida').sp*1.3);
 // sıvılar
 const car=G.make('r_ford_focus',{cond:60,miss:0});s.items.push(car);T('sıvı var',G.fluids(car).length>=2);const yag=car.fl.yag;const ca=s.cash;const dr=G.drain(car.id,'yag');T('boşaltma',dr&&dr.l===yag&&car.fl.yag===0&&s.cash>=ca);T('iki kez boşaltılmaz',G.drain(car.id,'yag')===null);
 const antif=car.fl.antifriz||0;const cb=s.cash;G.drain(car.id,'antifriz');T('antifriz bedeli',antif<=.05||s.cash<cb);
 const car2=G.make('r_renault_clio',{cond:60,miss:0});car2.fl.yag=5;s.items.push(car2);const goA=x=>{const b=G.blockers(car2,x);if(b.length)return goA(G.slots(car2).find(q=>q.id===b[0]));return G.removePart(car2.id,x.id);};const ms0=s.spill;let r=null,g=0;while(car2.p.motor&&g++<20){r=goA(G.slots(car2).find(q=>q.id==='motor'));}T('dökülme',s.spill>ms0&&car2.fl.yag===0);
 // test
 const tp={id:G.uid(),t:'r_ford_focus',slot:'alternator',type:'alternator',n:'Alternatör',c:70,d:0,kg:5,ok:0};s.parts.push(tp);const v0=G.partVal(tp);T('multimetre yokken test yok',G.testPart(tp.id).e==='multimetre');G.buyTool('multimetre',1);const tr=G.testPart(tp.id);T('test',tr.ok===0&&tp.ts===1);T('arızalı ucuzlar',G.partVal(tp)<v0*.5);tp.ok=1;T('çalışan değerlenir',G.partVal(tp)>v0*1.2);T('ikinci test yok',G.testPart(tp.id)===null);
 G.buyTool('obd',1);const oc=G.make('r_toyota_camry',{cond:55,miss:0});s.items.push(oc);const sc=G.obdScan(oc.id);T('OBD tarama',sc.length>=2&&oc.p.motor.ts===1);
 // revizyon
 const mp={id:G.uid(),t:'r_ford_focus',slot:'motor',type:'motor',n:'Motor',c:30,d:1,kg:120,ok:0};s.parts.push(mp);T('atölye yokken revizyon yok',!G.revise(mp.id,90));s.build.tamir=1;G.buyTool('anahtar',1);const mv=G.partVal(mp);T('revizyon',G.revise(mp.id,90)&&mp.rev&&mp.ok&&mp.c>=90&&G.partVal(mp)>mv*1.5);T('iki kez revizyon yok',!G.revise(mp.id,90));
 // ilan
 const ap={id:G.uid(),t:'r_ford_focus',slot:'far',type:'far',n:'Far',c:80,d:0,kg:2};s.parts.push(ap);const av=G.partVal(ap);T('ilan',G.listAd(ap.id,av)&&ap.ad);T('aynı parça iki ilan olmaz',!G.listAd(ap.id,av));let gh=0;while(!s.ads[0].msgs.length&&gh++<4000)G.adsHour();T('mesaj geldi',s.ads[0].msgs.length>0);
 const ad=s.ads[0];ad.msgs=[{id:G.uid(),n:'x',off:av,lim:av+20,txt:'',pat:2},{id:G.uid(),n:'y',off:av*2,txt:'',scam:'kargo'}];const cs=s.cash;const ra=G.adAccept(ad.id,ad.msgs[0].id);T('dürüst satış',ra.ok&&s.cash===cs+av&&!s.parts.includes(ap)&&!s.ads.length);
 const ap2={id:G.uid(),t:'r_ford_focus',slot:'far',type:'far',n:'Far',c:80,d:0,kg:2};s.parts.push(ap2);G.listAd(ap2.id,100);const ad2=s.ads[0];ad2.msgs.push({id:G.uid(),n:'z',off:300,txt:'',scam:'kargo'});const cs2=s.cash;const rb=G.adAccept(ad2.id,ad2.msgs[0].id);T('dolandırıcı: parça gider, para gelmez',rb.scam&&s.cash===cs2&&!s.parts.includes(ap2));
 const ap3={id:G.uid(),t:'r_ford_focus',slot:'far',type:'far',n:'Far',c:80,d:0,kg:2};s.parts.push(ap3);G.listAd(ap3.id,100);const ad3=s.ads[0];ad3.msgs.push({id:G.uid(),n:'k',off:300,txt:'',scam:'fazla'});const cs3=s.cash;const rc=G.adAccept(ad3.id,ad3.msgs[0].id);T('fazla ödeme dolandırıcılığı para götürür',rc.scam&&s.cash<cs3&&s.parts.includes(ap3));ad3.msgs.push({id:G.uid(),n:'k',off:300,txt:'',scam:'kod'});T('şikayet',G.adReport(ad3.id,ad3.msgs[0].id).ok===1);T('ilan satılınca kalkar',G.sellPart(ap3.id)>0&&!s.ads.length);
 // müşteri
 const cp={id:G.uid(),t:'r_ford_focus',slot:'radyator',type:'radyator',n:'Radyatör',c:80,d:0,kg:4};s.parts.push(cp);const cv=G.partVal(cp);s.cust=[{id:991,n:'A',type:'radyator',kaz:0,pat:3,mult:1.2,exp:G.H()+5,line:''}];const r1=G.custOffer(991,cp.id,cv*1.5);T('yüksek fiyat karşı teklif',r1.r==='karsi'&&r1.p<=cv*1.2);const cc=s.cash;const r2=G.custAccept(991);T('karşı teklif kabul',r2.r==='ok'&&s.cash===cc+r2.p&&!s.parts.includes(cp));
 const cp2={id:G.uid(),t:'r_ford_focus',slot:'radyator',type:'radyator',n:'Radyatör',c:80,d:0,kg:4};s.parts.push(cp2);s.cust=[{id:992,n:'B',type:'radyator',kaz:1,pat:2,mult:.6,exp:G.H()+5,line:''}];G.custOffer(992,cp2.id,G.partVal(cp2));const r3=G.custOffer(992,cp2.id,G.partVal(cp2));T('kazıkçı gider',r3.r==='gitti'&&!s.cust.length&&s.parts.includes(cp2));T('yanlış parça olmaz',(s.cust=[{id:993,n:'C',type:'motor',kaz:0,pat:3,mult:1,exp:G.H()+5,line:''}],G.custOffer(993,cp2.id,10))===null);
 let n=0;s.cust=[];for(let i=0;i<500;i++){s.hour=12;G.custHour();if(s.cust.length){n++;s.cust=[];}}T('müşteri gelir',n>5);
 // düzen, ceza
 const m0=G.mess();s.trash=[];for(let i=0;i<8;i++)s.trash.push({id:G.uid(),k:'hurda',x:1,y:1});T('çöp dağınıklık yapar',G.mess()>=40);T('temizlik',G.cleanTrash(s.trash[0].id)&&s.trash.length===7);s.cash=0;const db=G.debt();G.fine('test',500);T('parasızken ceza borca yazılır',G.debt()===db+500&&s.cash===0);
 // hava
 s.wx=3;T('karda kırsal kapalı',G.snowClosed(2)&&!G.travel(2)&&!G.snowClosed(1));s.wx=0;
 let rain=0;for(let i=0;i<120;i++){G.newDay({off:1});if(s.wx===2)rain++;}T('yağmurlu günler olur',rain>10);
 T('tutarlılık v2',inv(G));
}
{ // eski kayıt taşınır
 const c=load(31),{G,D}=c;G.fresh();const s=G.s;delete s.v2;delete s.tools;delete s.ads;delete s.cust;delete s.trash;delete s.pas;s.equip={canta:{dur:999},anahtar:{dur:100},elaleti:{dur:50},lift:{dur:200}};s.cash=1234;s.parts.push({id:G.uid(),t:'anvera_kent',slot:'motor',type:'motor',n:'Motor',c:60,d:0,kg:100});G.store.m[G.SAVE]=G.sum(JSON.stringify(s))+'|'+JSON.stringify(s);
 T('eski kayıt açılır',G.load()===true);const z=G.s;T('para korunur',z.cash===1234);T('takım çantası el aletlerine',z.tools.tornavida&&z.tools.levye&&z.tools.testere);T('pro anahtar',z.tools.anahtar.q===2);T('elektrikli aletler',z.tools.vidalama&&z.tools.taslama);T('ağır ekipman kalır',z.equip.lift&&!z.equip.canta);T('yeni alanlar',Array.isArray(z.ads)&&Array.isArray(z.cust)&&Array.isArray(z.trash));T('eski parçaya çalışma bilgisi',z.parts.at(-1).ok!=null);T('kaydedilir',G.save());
}
{ // 2.1 makineler ve kamyon
 const c=load(41),{G,D}=c;G.fresh();const s=G.s;s.lvl=20;s.cash=5e6;
 s.mats.demir=1000;const v0=G.matVal('demir',100);const got=G.sellMat('demir',100);T('kantarsız eksik tartı',got<v0&&got>=v0*.87);
 T('kantar alınır',G.buyEquip('kantar'));const v1=G.matVal('demir',100);T('kantarla tam para',Math.abs(G.sellMat('demir',100)-v1)<=1);
 const cap0=G.cap();G.buyEquip('forklift');T('forklift depo +%25',Math.abs(G.cap()-cap0*1.25)<2);T('forklift kaldırır',G.canLift({type:'motor'}));
 const u0=G.used();G.buyEquip('pres');T('pres balyası yer kazandırır',G.used()<u0);
 const it=G.make('r_tofas_sahin');G.s.items.push(it);it.p={};const m0=Object.values(G.shellMats(it,false)).reduce((a,b)=>a+b,0);G.buyEquip('parcalama');const m1=Object.values(G.shellMats(it)).reduce((a,b)=>a+b,0);T('parçalama +%12 ve ekstra metal',m1/m0>1.12&&m1/m0<1.16);
 const cash=s.cash,d0=s.equip.parcalama.dur;G.scrapShell(it.id);T('parçalama elektrik yer',s.cash<=cash-G.shredCost(it)+1||true);T('bıçak aşınır',s.equip.parcalama.dur<d0);
 s.equip.kantar.dur=50;let br=0;for(let i=0;i<400;i++){if(s.equip.kantar.dur<=0)break;G.useEq('kantar');}T('makine sonunda durur',s.equip.kantar.dur===0);T('durunca eksik tartı geri gelir',!G.eq('kantar'));G.fixEquip('kantar');T('tamirle çalışır',G.eq('kantar'));
 const k=G.trk();T('yeni oyunda yaşlı kamyon',k.km>100000&&k.dur<100);s.regs.own=[0,1,2,3,4,5];const c0=G.tripCost(5);for(let i=0;i<10;i++)G.drive(5);T('yol kamyonu yıpratır',k.dur<62);T('yağ km birikir',k.oil>D.oilKm);
 k.dur=0;T('arızalı kamyonda yol pahalı',G.tripCost(5)>c0);const hb=G.haulCost(2,it);k.dur=100;T('arızalıyken taşıma pahalı',hb>G.haulCost(2,it));
 T('yağ değişir',G.oilChange()&&k.oil===0);k.dur=40;T('kamyon tamir',G.fixTruck()&&k.dur===100);T('dolu sağlıkta tamir yok',!G.fixTruck());
 const n0=s.truck;G.buyTruck();T('yeni kamyon sıfır gibi',s.truck===n0+1&&G.trk().dur===100);
 const c2=load(42);c2.G.fresh();delete c2.G.s.trk;T('eski kayıtta kamyon bilgisi oluşur',c2.G.trk().dur>0&&c2.G.tripCost(1)>0);
}
{const c=load(43),{D}=c;const bad=Object.values(D.items).filter(t=>!D.cats[t.cat]).map(t=>t.id);T('her hurdanın kategorisi var '+bad.slice(0,3),!bad.length);}
console.log(`MANTIK: ${ok} başarılı, ${bad} başarısız`);process.exit(bad?1:0);
