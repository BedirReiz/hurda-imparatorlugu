/* Hurda İmparatorluğu — oyun çekirdeği. Çizim ve arayüzden bağımsızdır; testler bu dosyayı Node içinde çalıştırır. */
function fmtKg(k){ if(k>=10000) return (k/1000).toLocaleString('tr-TR',{maximumFractionDigits:1})+' t'; if(k>0&&k<1) return Math.max(1,Math.round(k*1000)).toLocaleString('tr-TR')+' g'; return (k<100?Math.round(k*10)/10:Math.round(k)).toLocaleString('tr-TR')+' kg'; }
function fmtTL(v){ return Math.round(v).toLocaleString('tr-TR')+' TL'; }
function fmtS(v){ const a=Math.abs(v),s=v<0?'-':''; const f=(x,u)=>s+x.toLocaleString('tr-TR',{maximumFractionDigits:x<100?1:0})+u; if(a>=1e9) return f(a/1e9,' mr'); if(a>=1e6) return f(a/1e6,' mn'); if(a>=1e5) return f(a/1e3,' bin'); return Math.round(v).toLocaleString('tr-TR'); }

const G = { s:null, rnd:Math.random, on:()=>{}, SAVE:'hurda_imp_v1', store:null };
const cl=(v,a,b)=>v<a?a:v>b?b:v, rr=(a,b)=>a+(b-a)*G.rnd(), ri=(a,b)=>Math.floor(rr(a,b+1)), pick=a=>a[Math.floor(G.rnd()*a.length)];
G.uid=()=>G.s.nid++;

/* ================= Yeni oyun ================= */
G.fresh=function(){
  const s=G.s={ v:1,nid:1,cash:500,day:1,hour:8,frac:0,xp:0,lvl:1,prestige:0,
    loans:[{id:'miras',n:'Miras borcu',left:15000,p0:15000,rate:.0012,inst:350,every:7,due:8,late:0,cap:19000}],
    led:{in:{},out:{}},hist:[],mats:{},goods:{},parts:[],items:[],
    regs:{own:[0,1],off:{},finds:{}},equip:{canta:{dur:999}},truck:0,build:{depo:1,park:1},
    workers:[],cands:[],facts:{},branches:{},contracts:[],orders:[],quests:[],ach:{},stats:{},best:{},
    mk:{m:{},c:{},h:{}},auc:[],units:[],myUnits:[],evq:[],log:[],ins:false,
    set:{sound:1,vib:1,amb:1,offCollect:0,offFactory:0,tut:1},lastSeen:Date.now(),rivals:D.rivals.map(r=>({n:r.n,w:r.w,g:r.g})),
    coll:{},jobDay:0,jobs:0,rescueDay:-20,boost:{},restr:-99,rankPrev:25,name:'Miras Hurdalık' };
  Object.keys(D.mats).forEach(k=>{s.mats[k]=0;s.mk.m[k]=1;s.mk.h[k]=[1];});
  Object.keys(D.cats).forEach(k=>s.mk.c[k]=1);
  const a=G.make('anvera_kent',{cond:52,rust:62,miss:2}), b=G.make('borak_mini',{cond:58,rust:48,miss:1});
  a.k=1;b.k=1;a.paid=b.paid=0;a.own=b.own=1; s.items.push(a,b);
  D.regions.forEach((r,i)=>G.fillRegion(i,true));
  G.newQuests(); G.newCands(); G.newAuctions(); G.newUnits(); G.newOrder(true);
  G.logit('Dedenden kalan hurdalığın anahtarı artık sende.');
  return s;
};

/* ================= Para ================= */
G.spend=function(v,cat){ v=Math.round(v); if(!(v>=0)||!isFinite(v)) return false; if(G.s.cash<v) return false; G.s.cash-=v; const o=G.s.led.out; o[cat]=(o[cat]||0)+v; G.stat('spent',v); return true; };
G.earn=function(v,cat){ v=Math.round(v); if(!(v>0)||!isFinite(v)) return 0; G.s.cash+=v; const o=G.s.led.in; o[cat]=(o[cat]||0)+v; G.stat('earned',v); return v; };
G.today=()=>{const l=G.s.led,S=o=>Object.entries(o).filter(([k])=>k!=='kredi'&&k!=='anapara').reduce((a,[,b])=>a+b,0);return S(l.in)-S(l.out);};
G.stat=function(k,v=1){ const t=G.s.stats; t[k]=(t[k]||0)+v; };
G.xp=function(v){ const s=G.s; s.xp+=Math.round(v); let up=false; while(s.xp>=G.need(s.lvl)){s.xp-=G.need(s.lvl);s.lvl++;up=true;} if(up){G.logit(`Seviye ${s.lvl} oldun.`);G.on('level',s.lvl);} };
G.need=l=>Math.round(100*Math.pow(l,1.5));
G.logit=function(t){ G.s.log.unshift({d:G.s.day,h:G.s.hour,t}); if(G.s.log.length>60) G.s.log.length=60; };

/* ================= Hurda oluşturma ve değerleme ================= */
G.T=it=>D.items[it.t]; G.slots=it=>SL.get(G.T(it).f,G.T(it).v);
G._d={};
G.def=function(t){ if(G._d[t.id]) return G._d[t.id]; const sl=SL.get(t.f,t.v); const S=sl.reduce((a,x)=>a+D.parts[x.type].s,0), W=sl.reduce((a,x)=>a+D.parts[x.type].w,0); return G._d[t.id]={sl,S,W,shell:t.f==='car'?.42:t.f==='pcb'||t.f==='phone'?.1:.34}; };
G.slotKg=(t,x)=>{const d=G.def(t);return t.kg*(1-d.shell)*D.parts[x.type].w/d.W;};
G.slotBase=(t,x)=>t.V*D.parts[x.type].s/G.def(t).S;
G.make=function(tid,o={}){
  const t=D.items[tid], c=o.cond!=null?o.cond:cl(Math.round(rr(22,78)),12,90), sl=G.def(t).sl;
  const it={id:G.uid(),t:tid,y:ri(t.y0,t.y1),seed:ri(1,99999),col:t.col,rust:o.rust!=null?o.rust:cl(Math.round(100-c+rr(-18,18)),4,96),dirt:cl(Math.round(rr(45,98)),0,100),dent:cl(Math.round((100-c)/14+rr(-1,2)),0,8),cond:c,p:{},k:0,paid:0,fault:pick(G.faults(t))};
  let miss=o.miss!=null?o.miss:ri(0,Math.round((100-c)/22)); const m=new Set(); let g=0;
  const big=x=>x.req.length; while(m.size<miss&&g++<40){const x=pick(sl); if(sl.every(y=>!y.req.includes(x.id)||m.has(y.id)||!big(x))) m.add(x.id);}
  sl.forEach(x=>{ if(!m.has(x.id)) it.p[x.id]={c:cl(Math.round(c+rr(-26,26)),5,98)}; });
  if(G.rnd()<(o.hid!=null?o.hid:.16+G.rareBonus()*.3)){ const ks=Object.keys(it.p); if(ks.length) it.p[pick(ks)].r=1; }
  if(G.rnd()<.14) it.cashbox=Math.round(t.V*rr(.02,.09));
  return it;
};
G.faults=t=>t.f==='car'||['truck','bus','tractor','moto','excav','forklift'].includes(t.f)?['Motor çalışmıyor','Şanzıman geçişleri sert','Elektrik kaçağı','Fren sistemi sıkışmış','Yakıt hattı tıkalı','Uzun süre hareketsiz kalmış']:t.cat==='elek'||t.cat==='beyaz'?['Güç almıyor','Besleme arızası','Kontak oksitlenmesi','Aralıklı çalışıyor','Gövde kırığı']:['Yatak sesi var','Hidrolik kaçak','Sargı arızası','Kilitlenmiş mil','Eksik bakım'];
G.cv=c=>.12+.88*Math.pow(cl(c,0,100)/100,1.4);
G.catI=t=>G.s.mk.c[t.cat]||1;
G.partBonus=()=>1+(G.s.build.magaza||0)*.03+(G.s.coll['_makine']?.04:0)+G.staff('satis')*.015;
G.partValRaw=(t,x,pc)=>G.slotBase(t,x)*G.cv(pc.c)*(pc.r?3.2:1);
G.partVal=function(p){ const t=D.items[p.t],x=G.def(t).sl.find(q=>q.id===p.slot); return Math.max(1,Math.round(G.partValRaw(t,x,p)*(p.d?.82:1)*G.catI(t)*G.partBonus()*(p.fx?1.04:1))); };
G.matVal=(m,kg)=>kg*D.mats[m].p*G.s.mk.m[m]*(1+(G.s.build.donusum||0)*.02);
G.yieldRate=()=>Math.min(1,.7+(G.s.build.ayirma||0)*.03+(G.eq('robot')?.2:0));
G.partMats=p=>{const o={};Object.entries(D.parts[p.type].m).forEach(([m,f])=>o[m]=p.kg*f*G.yieldRate());return o;};
G.shellMats=function(it){ const t=G.T(it),kg=t.kg*G.def(t).shell*(G.eq('pres')?1:.72)*G.yieldRate(); const M=t.cat==='elek'||t.cat==='beyaz'?{celik:.7,plastik:.25,bakir:.05}:t.cat==='ucak'?{alu:.82,titan:.13,alasim:.05}:t.cat==='gemi'?{celik:.85,pirinc:.1,bakir:.05}:{celik:.8,demir:.14,alu:.04,bakir:.02}; const o={}; Object.entries(M).forEach(([m,f])=>o[m]=kg*f); return o; };
G.matsWorth=o=>Object.entries(o).reduce((a,[m,k])=>a+G.matVal(m,k),0);
G.dismVal=function(it,known){ const t=G.T(it); let v=G.matsWorth(G.shellMats(it)); G.def(t).sl.forEach(x=>{const pc=it.p[x.id]; if(pc) v+=G.partValRaw(t,x,known?pc:{c:pc.c})*.82*G.catI(t);}); return v; };
G.modMult=function(it){ const t=G.T(it),o=it.mod||{}; const g=t.cat==='klasik'||t.set==='antika'?'klasik':t.cat==='spor'?'spor':'arac'; let m=1;
  const orig=!o.rim&&!o.inter&&!o.perf&&!o.theme&&!Object.keys(o.acc||{}).length&&it.col===t.col;
  if(orig) m+= g==='klasik'||t.set?.14:.02; else if(g==='klasik'||t.set) m-=.04;
  const k=g==='klasik'?-.6:1;
  m+=(D.rims[o.rim||0].v)*k+(D.inter[o.inter||0].v)*(g==='klasik'?.3:1)+(D.theme[o.theme||0].v)*(g==='klasik'?-1:1);
  m+=[0,.02,.05,.07][o.perf||0]*(g==='spor'?1.7:g==='klasik'?-1:.6);
  Object.keys(o.acc||{}).forEach(a=>m+=D.acc[a].v[g]); return Math.max(.6,m); };
G.restVal=function(it,q){ const t=G.T(it); if(q==null) q=it.q||75; return Math.round(t.R*G.catI(t)*(.42+.64*Math.pow(q/100,1.25))*G.modMult(it)*(1+(G.s.coll['_spor']?.04:0)+(G.s.coll['_benzersiz']?.06:0))); };
G.itemVal=it=>it.q?G.restVal(it):G.dismVal(it,true);
G.estRange=function(it){ const v=it.k>=2?G.dismVal(it,true):G.dismVal(it), e=it.k>=2?.03:it.k?.14:.42, sh=it.k?0:((it.seed%41)-20)/100; return [Math.round(v*(1+sh)*(1-e)),Math.round(v*(1+sh)*(1+e))]; };
G.potential=function(it){ const t=G.T(it); if(!t.R) return 0; const r=G.restCost(it),v=G.restVal({t:it.t,col:t.col},80); return v/(r+G.dismVal(it)*.8); };
G.potN=x=>x===0?'Restore edilmez':x>1.9?'Çok yüksek':x>1.5?'Yüksek':x>1.2?'Orta':'Düşük';

/* ================= Kapasite ================= */
G.cap=()=>Math.round(1800*Math.pow(1.62,(G.s.build.depo||1)-1)*(1+G.staff('depocu')*.1)*(1+G.brN('dagitim')*.06));
G.used=function(){ const s=G.s; let k=0; for(const p of s.parts) k+=p.kg; for(const m in s.mats) k+=s.mats[m]; for(const g in s.goods) k+=s.goods[g]; return k; };
G.free=()=>Math.max(0,G.cap()-G.used());
G.slotsN=()=>2+(G.s.build.park||1)*2; G.slotsUsed=()=>G.s.items.filter(i=>!i.gal).length;
G.galN=()=>(G.s.build.galeri||0)*3; G.galUsed=()=>G.s.items.filter(i=>i.gal).length;
G.addMats=function(o){ let f=G.free(),lost=0; for(const m in o){ const a=Math.min(o[m],f); G.s.mats[m]+=a; f-=a; lost+=o[m]-a; } return lost; };

/* ================= Ekipman ================= */
G.eq=id=>{const e=G.s.equip[id];return !!e&&e.dur>0;};
G.rate=function(tool){ let r=1; D.equip.forEach(e=>{ if(G.eq(e.id)&&e.tool&&(e.tool==='*'||e.tool.split(',').includes(tool))) r+=e.sp; }); return r*(1+G.s.lvl*.008); };
G.prot=function(){ let r=0; D.equip.forEach(e=>{if(G.eq(e.id)) r+=e.pr;}); return Math.min(.85,r); };
G.wear=function(tool,n=1){ D.equip.forEach(e=>{const q=G.s.equip[e.id]; if(!q||e.id==='canta'||q.dur<=0) return; if(e.id===tool||(e.tool&&(e.tool==='*'||e.tool.split(',').includes(tool)))){ q.dur=Math.max(0,q.dur-n); if(q.dur===0){G.logit(e.n+' bakıma ihtiyaç duyuyor.');G.on('toast',e.n+' yıprandı, bakım yaptır');} }}); };
G.buyEquip=function(id,fin){ const e=D.equip.find(x=>x.id===id),s=G.s; if(!e||s.equip[id]||s.lvl<e.lvl) return false;
  if(fin){ if(e.cost<5000||s.loans.length>=5||s.loans.some(l=>l.id==='eq_'+id)) return false; const dn=Math.round(e.cost*.2); if(!G.spend(dn,'ekipman')) return false; const left=Math.round((e.cost-dn)*1.06); s.loans.push({id:'eq_'+id,n:e.n+' finansmanı',left,p0:left,rate:.0008,inst:Math.ceil(left/12),every:5,due:s.day+5,late:0,cap:left*1.3}); }
  else if(!G.spend(e.cost,'ekipman')) return false;
  s.equip[id]={dur:e.dur}; G.xp(20+e.cost/400>400?400:20+e.cost/400); return true; };
G.fixCost=id=>{const e=D.equip.find(x=>x.id===id);return Math.round(e.cost*.12*(1-G.s.equip[id].dur/e.dur)+5);};
G.fixEquip=function(id){ const e=D.equip.find(x=>x.id===id),q=G.s.equip[id]; if(!q||q.dur>=e.dur) return false; if(!G.spend(G.fixCost(id),'bakım')) return false; q.dur=e.dur; return true; };
G.buyTruck=function(){ const t=D.trucks[G.s.truck+1]; if(!t||G.s.lvl<t.lvl||!G.spend(t.cost,'ekipman')) return false; G.s.truck++; return true; };

/* ================= Binalar ================= */
G.bCost=id=>{const b=D.build[id],l=G.s.build[id]||0;return Math.round(b.cost*Math.pow(b.g,l-(b.lvl0||0))/10)*10;};
G.upBuild=function(id){ const b=D.build[id],l=G.s.build[id]||0; if(l>=b.max||!G.spend(G.bCost(id),'yatırım')) return false; G.s.build[id]=l+1; G.stat('invested',G.bCost(id)/b.g); G.xp(25+10*l); G.logit(`${b.n} seviye ${l+1} oldu.`); return true; };

/* ================= Bölgeler, satın alma, pazarlık ================= */
G.rareBonus=()=>{const c=G.s.coll;return (c['_klasik']?.1:0)+(c['_antika']?.1:0)+(c['_prototip']?.15:0)+(G.s.boost.rare>G.s.day?.25:0);};
G.pool=function(r,lv){ lv=lv||G.s.lvl; const lim=6200*Math.pow(1.42,lv-1),b=1+G.rareBonus(); return D.itemList.filter(t=>t.rg.includes(r)&&t.V<=lim*(t.rar>=2?2.4:1)).map(t=>[t,[10,4.2,1.1,.32,.09][t.rar]*(t.rar>=2?b:1)*(t.R&&t.f!=='retro'?1.4:1)]); };
G.roll=function(p){ let S=p.reduce((a,x)=>a+x[1],0)*G.rnd(); for(const [t,w] of p){S-=w;if(S<=0) return t;} return p[0][0]; };
const SELL=['Emekli Nuri','Bakkal Saadet','Hurdacı Rasim','Öğretmen Filiz','Çiftçi Durmuş','Garajcı Sami','Ev sahibi Melahat','Kaptan Yakup','Usta Cevat','Komşu Nazlı','Tüccar Vedat','Memur Sevim'];
G.offer=function(r,tid){ const p=G.pool(r); const t=tid?D.items[tid]:G.roll(p.length?p:D.itemList.filter(t=>t.rg.includes(r)).sort((a,b)=>a.V-b.V).slice(0,3).map(t=>[t,1])); const it=G.make(t.id), base=G.dismVal(it)+(t.R?G.restVal({t:t.id,col:t.col},72)*(t.rar>=2?.13:.035):0); const ask=Math.max(15,Math.round(base*rr(.46,.82)/5)*5);
  return {id:G.uid(),it,ask,lim:Math.round(ask*rr(.68,.94)),pat:3,who:pick(SELL),mood:ri(0,2),exp:G.s.day+ri(2,5)}; };
G.fillRegion=function(i,full){ const o=G.s.regs.off; let a=(o[i]||[]).filter(x=>x.exp>G.s.day); const n=4+(i>0?1:0); while(a.length<n&&(full||G.rnd()<.75)) a.push(G.offer(i)); o[i]=a; G.s.regs.finds[i]=3; };
G.tripCost=i=>Math.round(D.regions[i].fuel*(1-.12*Math.min(4,G.staff('sofor'))));
G.tripH=i=>Math.max(1,D.regions[i].h-(G.staff('sofor')?1:0));
G.openRegion=function(i){ const r=D.regions[i]; if(G.s.regs.own.includes(i)||G.s.lvl<r.lvl||!G.spend(r.fee,'yatırım')) return false; G.s.regs.own.push(i); G.fillRegion(i,true); G.xp(40+i*25); return true; };
G.travel=function(i){ if(!G.s.regs.own.includes(i)) return false; const c=G.tripCost(i); if(G.s.cash<c){ if(i===0) {/* mahalleye yürüyerek gidilir */} else return false; } else G.spend(c,'taşıma'); G.advance(G.tripH(i)); G.stat('trips'); return true; };
G.haulCost=function(i,it){ const t=G.T(it),tr=D.trucks[G.s.truck]; let c=t.kg*tr.rate*(1+i*.12); if(t.kg>tr.kg) c=t.kg*.055*(1+i*.12)+60; if(t.kg>5000&&!G.eq('vinc')) c+=t.kg*.02; return Math.round(c*(1-.1*Math.min(5,G.staff('sofor')))); };
G.inspect=function(it,lv){ if(it.k>=lv) return false; it.k=lv; G.stat('inspect'); G.xp(6+lv*4); if(lv>=2) G.wear('analiz'); return true; };
G.expertFee=it=>Math.max(40,Math.round(G.T(it).V*.025));
G.haggle=function(o,price){ price=Math.round(price); if(o.pat<=0) return {r:'final'}; if(price>=o.ask) return {r:'ok',p:o.ask}; if(price>=o.lim){ const save=o.ask-price; o.ask=price; o.deal=1; if(save>0){G.stat('haggle');G.stat('haggled',save);G.xp(8);} return {r:'ok',p:price}; }
  o.pat-=price<o.lim*.6?2:1; if(o.pat<=0){ o.pat=0; return {r:'final',p:o.ask}; } o.ask=Math.max(o.lim,Math.round((o.ask-(o.ask-o.lim)*rr(.18,.42))/5)*5); return {r:'counter',p:o.ask}; };
G.buy=function(r,oid){ const a=G.s.regs.off[r],o=a&&a.find(x=>x.id===oid); if(!o) return 'yok'; if(G.slotsUsed()>=G.slotsN()) return 'yer'; const h=G.haulCost(r,o.it); if(G.s.cash<o.ask+h) return 'para'; a.splice(a.indexOf(o),1); G.spend(o.ask,'hurda alımı'); G.spend(h,'taşıma'); o.it.paid=o.ask+h; G.gain(o.it); G.stat('bought'); G.xp(10+Math.sqrt(o.ask)/2); return 'ok'; };
G.gain=function(it){ const s=G.s,t=G.T(it); s.items.push(it); G.see(it.t); };
G.see=function(tid){ const s=G.s,t=D.items[tid]; if(!s.coll[tid]){ s.coll[tid]=s.day; if(t.rar>=2){ G.stat('rares'); if(t.rar>=4) G.stat('legends'); s.prestige+=t.rar*2; G.xp(60*t.rar); G.logit('Nadir keşif: '+t.n); G.on('rare',tid); } } };
G.pickFind=function(r){ const f=G.s.regs.finds; if(!(f[r]>0)) return null; f[r]--; const sc=1+r*1.6; const m=pick(['demir','celik','bakir','alu','plastik','pirinc']); const kg=Math.round(({demir:14,celik:12,bakir:1.5,alu:3.2,plastik:9,pirinc:1.8})[m]*sc*rr(.6,1.5)*10)/10; const o={};o[m]=kg; const lost=G.addMats(o); G.stat('finds'); G.xp(2); return {m,kg:kg-lost,lost}; };

/* ================= Söküm ================= */
G.blockers=(it,x)=>x.req.filter(r=>it.p[r]);
G.heavyFee=it=>Math.round(45+Math.sqrt(G.T(it).V)*.6);
G.canLift=x=>!D.parts[x.type].h||G.eq('kaldirici')||G.eq('lift')||G.eq('vinc');
G.removePart=function(itemId,slot,loss=0,mode='store'){ const s=G.s,it=s.items.find(i=>i.id===itemId); if(!it||!it.p[slot]||it.q) return {e:'yok'}; const t=G.T(it),x=G.slots(it).find(q=>q.id===slot); if(G.blockers(it,x).length) return {e:'engel'};
  const pc=it.p[slot],kg=Math.round(G.slotKg(t,x)*1000)/1000; const p={id:G.uid(),t:it.t,slot,type:x.type,n:x.n,c:cl(Math.round(pc.c-loss),3,100),d:it.dirt>25?1:0,kg,r:pc.r||0};
  if(mode==='store'&&kg>G.free()) return {e:'dolu',p};
  delete it.p[slot]; let cash=0;
  if(it.cashbox&&G.rnd()<.2){cash=it.cashbox; delete it.cashbox; G.earn(cash,'keşif');}
  G.stat('partsOut'); G.xp(4+Math.sqrt(G.slotBase(t,x))/5); if(p.r){G.stat('hiddenParts');G.xp(15);}
  if(mode==='store') s.parts.push(p); else if(mode==='sell'){ G.earn(G.partVal(p)*.75,'parça satışı'); G.stat('sales'); } else G.addMats(G.partMats(p));
  return {ok:1,p,cash}; };
G.shellHours=it=>cl(Math.round(G.T(it).kg/1500),1,8)*(G.eq('pres')?.5:1);
G.scrapShell=function(itemId){ const s=G.s,it=s.items.find(i=>i.id===itemId); if(!it||it.q||it.gal) return null; if(Object.keys(it.p).length) return {e:'dolu'}; const o=G.shellMats(it),kg=Object.values(o).reduce((a,b)=>a+b,0); s.items.splice(s.items.indexOf(it),1); let sold=0; const f=G.free(); if(kg>f){ const ex=1-f/kg; const sell={}; for(const m in o){sell[m]=o[m]*ex;o[m]*=(1-ex);} sold=G.earn(G.matsWorth(sell)*.8,'malzeme satışı'); } G.addMats(o); if(it.cashbox){G.earn(it.cashbox,'keşif');} G.stat('shells'); G.xp(12+Math.sqrt(G.T(it).V)/4); G.wear('pres'); return {o,kg,sold,box:it.cashbox||0}; };
G.autoDismantle=function(itemId){ const it=G.s.items.find(i=>i.id===itemId); if(!it||it.q||!G.eq('otosokum')) return null; let n=0,g=0,full=false; while(g++<60){ const x=G.slots(it).find(x=>it.p[x.id]&&!G.blockers(it,x).length); if(!x) break; const r=G.removePart(it.id,x.id,15); if(r.e){full=true;break;} n++; } G.wear('otosokum',4); G.advance(1); return {n,full}; };

/* ================= Parçalar ================= */
G.cleanCost=p=>Math.max(1,Math.round(2+Math.sqrt(p.kg)*.8));
G.cleanPart=function(id,q=1){ const p=G.s.parts.find(x=>x.id===id); if(!p||!p.d||!G.spend(G.cleanCost(p),'temizlik')) return false; p.d=0; if(q>.9) p.c=Math.min(100,p.c+2); G.stat('cleaned'); G.xp(4); return true; };
G.fixCap=()=>{const l=G.s.build.tamir||0;return l?Math.min(98,66+l*4):62;};
G.fixCostPart=function(p){ const c=G.fixCap(); if(p.c>=c) return 0; return Math.max(2,Math.round((G.partVal({...p,c})-G.partVal(p))*.46*(1-(G.s.build.tamir||0)*.03))); };
G.fixPart=function(id,q=1){ const p=G.s.parts.find(x=>x.id===id); if(!p) return false; const cap=G.fixCap(); if(p.c>=cap||!G.spend(G.fixCostPart(p),'tamir')) return false; p.c=Math.round(p.c+(cap-p.c)*cl(q,.45,1)); p.fx=1; G.stat('fixed'); G.xp(8+Math.sqrt(G.partVal(p))/5); return true; };
G.sellPart=function(id,f=1,cat){ const s=G.s,i=s.parts.findIndex(x=>x.id===id); if(i<0) return 0; const p=s.parts[i],v=Math.round(G.partVal(p)*f); s.parts.splice(i,1); G.earn(v,cat||(p.fx?'tamirli parça':'parça satışı')); G.stat('sales'); const c=D.items[p.t].cat; s.mk.c[c]=Math.max(.6,s.mk.c[c]-Math.min(.012,v/ (900000*Math.pow(1.3,s.lvl)))); G.xp(1+Math.sqrt(v)/9); return v; };
G.scrapPart=function(id){ const s=G.s,i=s.parts.findIndex(x=>x.id===id); if(i<0) return null; const p=s.parts[i]; s.parts.splice(i,1); const o=G.partMats(p); G.addMats(o); G.stat('scrapped'); G.xp(1); return o; };
G.sellMat=function(m,kg){ const s=G.s; kg=Math.min(kg,s.mats[m]||0); if(!(kg>0)) return 0; const v=G.matVal(m,kg); s.mats[m]=Math.max(0,s.mats[m]-kg); if(s.mats[m]<1e-6) s.mats[m]=0; const depth=2500*Math.pow(1.35,s.lvl)/D.mats[m].p; s.mk.m[m]=Math.max(.45,s.mk.m[m]*(1-Math.min(.18,kg/depth*.06))); G.earn(v,'malzeme satışı'); G.stat('sales'); G.stat('matSold',kg); G.xp(Math.sqrt(v)/8); return Math.round(v); };
G.goodVal=(g,kg)=>kg*D.goods[g].p*(G.s.mk.m[{kulce:'bakir',granul:'plastik',devre:'elek',kiris:'celik',profil:'alu',kit:'celik',super:'alasim'}[g]]||1);
G.sellGood=function(g,kg){ const s=G.s; kg=Math.min(kg,s.goods[g]||0); if(!(kg>0)) return 0; const v=G.goodVal(g,kg); s.goods[g]-=kg; if(s.goods[g]<1e-6) s.goods[g]=0; G.earn(v,'fabrika ürünü'); G.stat('sales'); G.xp(Math.sqrt(v)/8); return Math.round(v); };
G.sellItemQuick=function(id){ const s=G.s,it=s.items.find(i=>i.id===id); if(!it||it.gal) return 0; const v=Math.round(it.q?G.restVal(it)*.82:G.dismVal(it)*.62); s.items.splice(s.items.indexOf(it),1); G.earn(v,it.q?'araç satışı':'ham hurda'); G.stat('sales'); if(it.q){G.stat('carSold');} G.xp(4+Math.sqrt(v)/5); return v; };
G.listItem=function(id,ask){ const it=G.s.items.find(i=>i.id===id); if(!it||!it.q||it.gal||!(ask>0)) return false; it.sale={ask:Math.round(ask),of:[]}; return true; };
G.acceptOffer=function(id,oid){ const s=G.s,it=s.items.find(i=>i.id===id); if(!it||!it.sale) return 0; const o=it.sale.of.find(x=>x.id===oid); if(!o) return 0; s.items.splice(s.items.indexOf(it),1); G.earn(o.a,'araç satışı'); G.stat('sales'); G.stat('carSold'); G.xp(20+Math.sqrt(o.a)/4); return o.a; };

/* ================= Restorasyon ================= */
const SC=[0,.006,0,0,.05,.05,.035,.035,.004];
G.restSlots=()=>{const l=G.s.build.resto||0;return l?1+Math.floor(l/3):0;};
G.restActive=()=>G.s.items.filter(i=>i.rs&&!i.q).length;
G.missing=it=>G.slots(it).filter(x=>!it.p[x.id]);
G.bad=it=>G.slots(it).filter(x=>it.p[x.id]&&it.p[x.id].c<40);
G.newPrice=(it,x,q)=>Math.max(3,Math.round(G.slotBase(G.T(it),x)*(q==='yeni'?1.2:.72)*G.catI(G.T(it))));
G.stageCost=(it,i)=>Math.round(G.T(it).R*(SC[i]||0));
G.restCost=function(it){ let c=0; for(let i=(it.rs?it.rs.st:0);i<9;i++) c+=G.stageCost(it,i); if(!it.rs||it.rs.st<=3) [...G.missing(it),...G.bad(it)].forEach(x=>c+=G.newPrice(it,x,'cikma')); return Math.round(c); };
G.startRest=function(id){ const it=G.s.items.find(i=>i.id===id); if(!it||it.rs||it.q||!G.T(it).R) return 'yok'; if(!G.restSlots()) return 'bina'; if(G.restActive()>=G.restSlots()) return 'yer'; it.rs={st:0,q:{},cost:0}; it.k=Math.max(it.k,1); return 'ok'; };
G.mastery=()=>{const n=G.s.stats.restored||0;return {lv:Math.floor(Math.sqrt(n*1.6)),n};};
G.stageReady=function(it){ const st=it.rs.st; if(st===2) return G.bad(it).length===0; if(st===3) return G.missing(it).length===0; return true; };
G.doStage=function(id,q,auto){ const it=G.s.items.find(i=>i.id===id); if(!it||!it.rs||it.q) return {e:'yok'}; const st=it.rs.st; if(!G.stageReady(it)) return {e:'hazır değil'}; const c=G.stageCost(it,st); if(!G.spend(c,'restorasyon')) return {e:'para'}; it.rs.cost+=c;
  q=cl(q,0,100)+(auto?0:Math.min(8,G.mastery().lv)+(G.s.build.resto||0)*.6+(st===6?(G.s.build.boya||0)*2:0)+(st===4&&G.eq('lift')?3:0)+(G.s.coll['_yaris']?2:0)); q=cl(Math.round(q),10,auto?78:100); it.rs.q[st]=q; it.rs.st++;
  if(st===1) it.dirt=0; if(st===4) Object.values(it.p).forEach(p=>p.c=Math.max(p.c,Math.round(60+q*.35))); if(st===5){it.rust=0;it.dent=0;}
  if(st===3){ const a=Object.values(it.p).map(p=>p.c); it.rs.q[3]=cl(Math.round(a.reduce((x,y)=>x+y,0)/a.length+18),20,100); }
  G.stat('stages'); G.xp(14+Math.sqrt(G.T(it).R)/14);
  if(it.rs.st>=9) return {ok:1,q,done:G.finishRest(it)};
  return {ok:1,q}; };
G.finishRest=function(it){ const W=[.5,1,.3,1.2,1.6,1.6,1.8,1.2,.8]; let a=0,b=0; W.forEach((w,i)=>{a+=w*(it.rs.q[i]!=null?it.rs.q[i]:70);b+=w;}); it.q=cl(Math.round(a/b),10,100); it.mod=it.mod||{acc:{}}; it.cond=it.q; const t=G.T(it); delete it.rs.auto; G.stat('restored'); G.s.best[it.t]=Math.max(G.s.best[it.t]||0,it.q); G.s.stats.bestQ=Math.max(G.s.stats.bestQ||0,it.q); G.s.prestige+=1+t.rar; G.xp(80+Math.sqrt(t.R)/2); G.logit(`${t.n} restore edildi, kalite ${it.q}.`); G.see(it.t); return it.q; };
G.install=function(id,slot,pid){ const s=G.s,it=s.items.find(i=>i.id===id); if(!it||it.p[slot]||it.q) return false; const x=G.slots(it).find(q=>q.id===slot),i=s.parts.findIndex(p=>p.id===pid); if(i<0||s.parts[i].type!==x.type) return false; const p=s.parts[i]; s.parts.splice(i,1); it.p[slot]={c:p.c,r:0}; return true; };
G.buyPart=function(id,slot,q){ const it=G.s.items.find(i=>i.id===id); if(!it||it.p[slot]||it.q) return false; const x=G.slots(it).find(z=>z.id===slot); const c=G.newPrice(it,x,q); if(!G.spend(c,'parça alımı')) return false; if(it.rs) it.rs.cost+=c; it.p[slot]={c:q==='yeni'?95:58}; return true; };
G.modCost=function(it,k,v){ const R=G.T(it).R; if(k==='col') return Math.round(R*.02+80); if(k==='rim') return Math.round(D.rims[v].c*(1+R/120000)); if(k==='inter') return Math.round(R*D.inter[v].c); if(k==='perf') return Math.round(R*D.perf[v].c); if(k==='theme') return Math.round(R*D.theme[v].c); if(k==='acc') return Math.round(R*D.acc[v].c+60); return 0; };
G.setMod=function(id,k,v){ const it=G.s.items.find(i=>i.id===id); if(!it||!it.q) return false; const o=it.mod=it.mod||{acc:{}}; o.acc=o.acc||{};
  if(k==='acc'){ if(o.acc[v]){delete o.acc[v];return true;} if(!G.spend(G.modCost(it,k,v),'modifiye')) return false; o.acc[v]=1; G.stat('mods'); return true; }
  if(k==='col'){ if(it.col===v) return false; if(!G.spend(G.modCost(it,k,v),'modifiye')) return false; it.col=v; G.stat('mods'); return true; }
  if((o[k]||0)===v) return false; if(!G.spend(G.modCost(it,k,v),'modifiye')) return false; o[k]=v; G.stat('mods'); return true; };

/* ================= Koleksiyon ================= */
G.toGallery=function(id){ const it=G.s.items.find(i=>i.id===id); if(!it||!it.q||it.gal||G.galUsed()>=G.galN()) return false; delete it.sale; it.gal=1; G.s.stats.gallery=Math.max(G.s.stats.gallery||0,G.galUsed()); G.s.prestige+=G.T(it).rar; return true; };
G.fromGallery=function(id){ const it=G.s.items.find(i=>i.id===id); if(!it||!it.gal||G.slotsUsed()>=G.slotsN()) return false; delete it.gal; G.s.prestige=Math.max(0,G.s.prestige-G.T(it).rar); return true; };
G.setProg=k=>new Set(G.s.items.filter(i=>i.gal&&G.T(i).set===k).map(i=>i.t)).size;
G.claimSet=function(k){ const S=D.sets[k]; if(G.s.coll['_'+k]||G.setProg(k)<S.need) return false; G.s.coll['_'+k]=1; G.earn(S.money,'koleksiyon'); G.s.prestige+=S.pr; G.stat('setsDone'); G.xp(400); G.logit('Koleksiyon tamamlandı: '+S.n); return true; };
G.galIncome=()=>G.s.items.filter(i=>i.gal).reduce((a,i)=>a+G.restVal(i)*.0012,0);

/* ================= Finans ================= */
G.debt=()=>G.s.loans.reduce((a,l)=>a+l.left,0);
G.payLoan=function(id,v){ const s=G.s,l=s.loans.find(x=>x.id===id); if(!l) return 0; v=Math.min(Math.ceil(l.left),Math.round(v),s.cash); if(!(v>0)||!G.spend(v,'anapara')) return 0; l.left=Math.max(0,l.left-v); G.stat('debtPaid',v); G.xp(v/200); if(l.left<1){ s.loans.splice(s.loans.indexOf(l),1); if(id==='miras'){G.stat('legacy');G.logit('Miras borcu kapandı. Hurdalık artık tamamen senin.');G.xp(150);G.on('debtfree');} } return v; };
G.creditMax=()=>{const s=G.s;return Math.max(0,Math.round((1500+s.lvl*900+(s.build.ofis||0)*6000+Math.max(0,G.worth())*.25)/500)*500);};
G.takeLoan=function(v){ const s=G.s; v=Math.round(v); if(s.loans.some(l=>l.id==='isletme')||!(v>=500)||v>G.creditMax()) return false; const left=Math.round(v*1.05); s.loans.push({id:'isletme',n:'İşletme kredisi',left,p0:left,rate:.0015,inst:Math.ceil(left/10),every:5,due:s.day+5,late:0,cap:left*1.35}); s.cash+=v; s.led.in.kredi=(s.led.in.kredi||0)+v; return true; };
G.restructure=function(id){ const s=G.s,l=s.loans.find(x=>x.id===id); if(!l||s.day-s.restr<20) return false; s.restr=s.day; l.inst=Math.max(50,Math.ceil(l.inst*.6)); l.due=s.day+l.every+4; l.late=0; G.logit(l.n+' yapılandırıldı, taksit düştü.'); return true; };
G.canRescue=()=>{const s=G.s;return s.cash<400&&s.items.filter(i=>!i.gal).length===0&&s.parts.reduce((a,p)=>a+G.partVal(p),0)<300&&s.day-s.rescueDay>=5;};
G.rescue=function(){ if(!G.canRescue()) return false; G.s.rescueDay=G.s.day; const it=G.make(pick(['borak_mini','borak_mini2','anvera_kent']),{cond:55,miss:1}); it.k=1; G.gain(it); G.logit('Mahalleli kapına bedava bir hurda araç bıraktı.'); return true; };
G.jobPay=()=>Math.round(95+G.s.lvl*28);
G.doJob=function(score){ const s=G.s; if(s.jobDay!==s.day){s.jobDay=s.day;s.jobs=0;} if(s.jobs>=3) return 0; s.jobs++; const v=Math.round(G.jobPay()*cl(score,.2,1)); G.earn(v,'günlük iş'); G.stat('jobs'); G.xp(10); G.advance(3); return v; };
G.investVal=function(){ const s=G.s; let v=0; for(const b in s.build){const B=D.build[b];for(let l=B.lvl0||0;l<s.build[b];l++) v+=B.cost*Math.pow(B.g,l-(B.lvl0||0));} D.equip.forEach(e=>{if(s.equip[e.id]) v+=e.cost*.7*(.4+.6*s.equip[e.id].dur/e.dur);}); for(let i=1;i<=s.truck;i++) v+=D.trucks[i].cost*.6; for(const f in s.facts) v+=G.fInvest(f,s.facts[f].l); for(const k in s.branches){const [c,b]=k.split(':');v+=G.brInvest(+c,b,s.branches[k].l);} return v*.65; };
G.worth=function(){ const s=G.s; let v=s.cash-G.debt()+G.investVal(); s.parts.forEach(p=>v+=G.partVal(p)*.85); for(const m in s.mats) v+=G.matVal(m,s.mats[m]); for(const g in s.goods) v+=G.goodVal(g,s.goods[g]); s.items.forEach(i=>v+=G.itemVal(i)*.85); return Math.round(v); };
G.rank=function(){ const w=G.worth(); return 1+G.s.rivals.filter(r=>r.w>w).length; };

/* ================= Çalışanlar ================= */
G.staff=k=>G.s.workers.filter(w=>w.j===k&&!w.unpaid).length;
G.maxStaff=()=>(G.s.build.ofis||0)*2;
G.newCands=function(){ const s=G.s; s.cands=[]; const ks=Object.keys(D.jobs); for(let i=0;i<5;i++){ const j=pick(ks),sk=cl(Math.round(rr(30,60)+s.lvl*1.4+s.prestige*.05),25,96); s.cands.push({id:G.uid(),n:pick(D.first)+' '+pick(D.last),j,sk,xp:0,pay:Math.round(D.jobs[j].pay*(.6+sk/90)*(1+s.lvl*.03)),f:ri(0,5)}); } };
G.hire=function(id){ const s=G.s,i=s.cands.findIndex(c=>c.id===id); if(i<0||s.workers.length>=G.maxStaff()) return false; const c=s.cands[i]; if(!G.spend(c.pay,'maaş')) return false; s.cands.splice(i,1); c.since=s.day; c.w=0; s.workers.push(c); s.stats.workers=Math.max(s.stats.workers||0,s.workers.length); return true; };
G.fire=function(id){ const i=G.s.workers.findIndex(w=>w.id===id); if(i<0) return false; G.s.workers.splice(i,1); return true; };
G.train=function(id){ const w=G.s.workers.find(x=>x.id===id); if(!w||w.sk>=98) return false; if(!G.spend(w.pay*4,'eğitim')) return false; w.sk=Math.min(98,w.sk+5); return true; };
G.effi=w=>w.unpaid?0:(w.sk/60)*(1+Math.min(.4,w.xp/900))*(1+Math.min(2,G.staff('mudur'))*.12);
const MIX={demir:.42,celik:.25,plastik:.13,alu:.07,lastik:.05,cam:.05,bakir:.022,elek:.006,pirinc:.002};
G.workHour=function(o){ const s=G.s; const all=!o.off;
  for(const w of s.workers){ const e=G.effi(w); if(!e) continue;
    if(w.j==='toplayici'&&(all||o.collect)){ const kg=Math.min(G.free(),(11+s.lvl*3.2)*e); if(kg>.5){ const mix={}; for(const m in MIX) mix[m]=kg*MIX[m]; const cost=Math.ceil(G.matsWorth(mix)*.52); if(G.spend(cost,'hurda alımı')){ G.addMats(mix); w.w+=kg; w.xp+=.4; } } }
    if(!all) continue;
    if(w.j==='mekanik'||w.j==='elektronik'){ const el=w.j==='elektronik'; const it=s.items.find(i=>i.auto&&!i.q&&!i.rs&&!i.gal&&((['elek','beyaz'].includes(G.T(i).cat))===el)); if(!it) continue; w.acc=(w.acc||0)+e/2.6; let g=0; while(w.acc>=1&&g++<6){ w.acc--; const x=G.slots(it).find(x=>it.p[x.id]&&!G.blockers(it,x).length); if(!x){ G.scrapShell(it.id); break; } const r=G.removePart(it.id,x.id,ri(8,16)); if(r.e) break; w.w++; w.xp+=1; } }
    if(w.j==='restorator'){ const it=s.items.find(i=>i.rs&&i.rs.auto&&!i.q); if(!it) continue; w.acc=(w.acc||0)+e/7; if(w.acc>=1){ w.acc=0; const st=it.rs.st; if(st===2) G.bad(it).forEach(x=>{ if(!G.blockers(it,x).length) G.removePart(it.id,x.id,0,G.free()>G.slotKg(G.T(it),x)?'store':'sell'); else {it.p[x.id].c=40;} }); if(st===3) G.missing(it).forEach(x=>G.buyPart(it.id,x.id,'cikma')); G.doStage(it.id,ri(54,66)+w.sk*.16,true); w.w++; w.xp+=2; } }
    if(w.j==='satis'){ w.acc=(w.acc||0)+e*1.5; let g=0; while(w.acc>=1&&g++<12){ const p=s.parts.find(p=>p.sell); if(!p){w.acc=0;break;} w.acc--; G.sellPart(p.id,.96); w.w++; w.xp+=.3; } }
    if(w.j==='depocu'){ const p=s.parts.find(p=>p.c<24&&!p.keep&&!p.r); if(p){G.scrapPart(p.id);w.w++;w.xp+=.2;} }
  } };

/* ================= Fabrikalar ================= */
G.fCost=id=>{const F=D.fact[id],f=G.s.facts[id],l=f?f.l:0;return Math.round(F.cost*(l?Math.pow(1.75,l)*.8:1)/100)*100;};
G.fInvest=(id,l)=>{let v=0;for(let i=0;i<l;i++) v+=D.fact[id].cost*(i?Math.pow(1.75,i)*.8:1);return v;};
G.fScale=l=>Math.pow(1.55,l-1);
G.buildFact=function(id){ const s=G.s,F=D.fact[id],f=s.facts[id]; if(!f){ if(s.lvl<F.lvl||(s.build.donusum||0)<F.need) return false; } if(!G.spend(G.fCost(id),'yatırım')) return false; if(f) f.l++; else {s.facts[id]={l:1,on:1,made:0}; s.stats.factories=Object.keys(s.facts).length;} G.xp(120); return true; };
G.fRate=function(){ const n=Object.values(G.s.facts).filter(f=>f.on).length; if(!n) return 1; const op=G.s.workers.filter(w=>w.j==='operator').reduce((a,w)=>a+G.effi(w),0); return cl(.35+.65*op/n,.35,1.25)*(G.eq('robot')?1.15:1); };
G.factHour=function(id){ const s=G.s,f=s.facts[id],F=D.fact[id]; if(!f||!f.on) return 0; let r=G.fScale(f.l)*G.fRate(); for(const m in F.in) r=Math.min(r,(s.mats[m]||0)/F.in[m]); const inK=Object.values(F.in).reduce((a,b)=>a+b,0); const net=F.q-inK; if(net>0) r=Math.min(r,G.free()/net); if(r<.02){f.st='ham';return 0;} const en=Math.ceil(F.en*r); if(!G.spend(en,'enerji')){f.st='para';return 0;} for(const m in F.in) s.mats[m]=Math.max(0,s.mats[m]-F.in[m]*r); s.goods[F.out]=(s.goods[F.out]||0)+F.q*r; f.made+=F.q*r; f.st='ok'; G.stat('produced',F.q*r); return F.q*r; };

/* ================= Şirket ================= */
G.brN=b=>{let n=0;for(const k in G.s.branches) if(k.endsWith(':'+b)) n+=1;return n;};
G.brCost=(c,b)=>{const k=G.s.branches[c+':'+b];return Math.round(D.branch[b].cost*D.cities[c].m*(k?Math.pow(1.9,k.l)*.75:1)/100)*100;};
G.brInvest=(c,b,l)=>{let v=0;for(let i=0;i<l;i++) v+=D.branch[b].cost*D.cities[c].m*(i?Math.pow(1.9,i)*.75:1);return v;};
G.openBranch=function(c,b){ const s=G.s,k=c+':'+b; if((s.build.ofis||0)<3||s.lvl<D.cities[c].lvl||!G.spend(G.brCost(c,b),'yatırım')) return false; if(s.branches[k]) s.branches[k].l++; else s.branches[k]={l:1,tot:0,last:0}; s.stats.branches=Object.keys(s.branches).length; G.xp(150); return true; };
G.branchDay=function(){ const s=G.s; for(const k in s.branches){ const [c,b]=k.split(':'),B=s.branches[k],base=D.branch[b].cost*D.cities[c].m*Math.pow(1.7,B.l-1); if(b==='dagitim'){ const cost=Math.round(base*.004); G.spend(cost,'şube gideri'); B.last=-cost; B.tot-=cost; continue; }
    if(b==='toplama'){ const kg=Math.min(G.free(),base/60); const mix={}; for(const m in MIX) mix[m]=kg*MIX[m]; const cost=Math.round(G.matsWorth(mix)*.62); if(kg>1&&G.spend(cost,'şube gideri')){G.addMats(mix);B.last=-cost;B.tot-=cost;B.kg=kg;} else {B.last=0;B.kg=0;} continue; }
    const ix=b==='tamir'?s.mk.c.arac:b==='resto'?(s.mk.c.klasik+s.mk.c.spor)/2:(s.mk.m.celik+s.mk.m.bakir+s.mk.m.alu)/3; const ro={tamir:.024,resto:.027,fabrika:.025}[b]; const rev=Math.round(base*ro*ix*rr(.7,1.3)*(b==='resto'?1+Math.min(.3,s.prestige/1500):1)), ex=Math.round(base*.0125); const net=rev-ex; if(net>=0) G.earn(net,'şube geliri'); else if(!G.spend(-net,'şube gideri')) {B.last=0;continue;} B.last=net; B.tot+=net; } };
G.contractPool=function(){ const s=G.s; const big=G.rnd()<.45&&Object.keys(s.facts).length; const sc=Math.pow(1.5,s.lvl-6); let c;
  if(big){ const g=D.fact[pick(Object.keys(s.facts))].out; const kg=Math.min(Math.max(20,Math.round(D.fact[Object.keys(D.fact).find(f=>D.fact[f].out===g)].q*rr(20,60)*G.fScale(s.facts[Object.keys(D.fact).find(f=>D.fact[f].out===g)].l)/10)*10),Math.round(G.cap()*.05)*10); c={g,kg,pay:Math.round(kg*D.goods[g].p*rr(1.25,1.55))}; }
  else { const m=pick(['demir','celik','bakir','alu','plastik']); const kg=Math.max(40,Math.round(Math.min(G.cap()*rr(.2,.5),700*sc/D.mats[m].p*rr(.6,1.6))/10)*10); c={m,kg,pay:Math.round(kg*D.mats[m].p*rr(1.3,1.65))}; }
  c.id=G.uid(); c.who=pick(D.rivals).n; const ci=pick(D.cities); c.where=ci.n+', '+ci.c; c.days=ri(4,9); c.pay=Math.round(c.pay*(1+G.brN('dagitim')*.03)*(G.staff('mudur')?1.05:1)); return c; };
G.acceptContract=function(id){ const c=G.s.contracts.find(x=>x.id===id); if(!c||c.due) return false; c.due=G.s.day+c.days; return true; };
G.deliverContract=function(id){ const s=G.s,i=s.contracts.findIndex(x=>x.id===id),c=s.contracts[i]; if(!c||!c.due) return false; const b=c.g?s.goods:s.mats,k=c.g||c.m; if((b[k]||0)<c.kg) return false; b[k]-=c.kg; s.contracts.splice(i,1); G.earn(c.pay,'sözleşme'); G.stat('contracts'); s.prestige+=3; G.xp(60+Math.sqrt(c.pay)/3); return true; };

/* ================= Müşteri siparişleri ve görevler ================= */
G.newOrder=function(first){ const s=G.s; if(s.orders.length>=4) return; const r=first?.1:G.rnd(); let o; const pl=G.pool(pick(s.regs.own)); const t=pl.length?G.roll(pl):D.items.anvera_kent;
  if(r<.5||!(s.build.resto)){ const tt=first?D.items.anvera_kent:t,x=first?G.def(tt).sl.find(q=>q.id==='radyator'):pick(G.def(tt).sl); const mc=first?35:pick([40,50,60,70]); o={k:'part',type:x.type,mc,pay:Math.max(60,Math.round(G.slotBase(tt,x)*G.cv(mc+12)*rr(1.5,1.95)))}; }
  else if(r<.78){ const pool=D.itemList.filter(i=>i.R&&!i.set&&i.V<6200*Math.pow(1.42,s.lvl-1)); const c=pick(pool).cat,mx=Math.max(...pool.filter(i=>i.cat===c).map(i=>i.R)); o={k:'car',cat:c,mq:pick([60,68,75,82]),mul:Math.round(rr(112,130))/100}; }
  else { const m=pick(['demir','celik','bakir','alu','pirinc']); const kg=Math.max(5,Math.round(Math.min(G.cap()*rr(.12,.3),240*Math.pow(1.35,s.lvl)/D.mats[m].p*rr(.5,1.2)))); o={k:'mat',m,kg,pay:Math.round(kg*D.mats[m].p*rr(1.35,1.7))}; }
  o.id=G.uid(); o.who=pick(D.first)+' '+pick(D.last); o.exp=s.day+ri(4,8); s.orders.push(o); };
G.orderFits=function(o){ const s=G.s; if(o.k==='part') return s.parts.filter(p=>p.type===o.type&&p.c>=o.mc&&!p.d).sort((a,b)=>G.partVal(a)-G.partVal(b)).map(p=>p.id); if(o.k==='car') return s.items.filter(i=>i.q>=o.mq&&!i.gal&&G.T(i).cat===o.cat).map(i=>i.id); return s.mats[o.m]>=o.kg?[0]:[]; };
G.deliverOrder=function(oid,tid){ const s=G.s,i=s.orders.findIndex(x=>x.id===oid),o=s.orders[i]; if(!o||!G.orderFits(o).includes(tid)) return 0; let v=o.pay; if(o.k==='part') s.parts.splice(s.parts.findIndex(p=>p.id===tid),1); else if(o.k==='car'){ const it=s.items.find(q=>q.id===tid); v=Math.round(G.restVal(it)*o.mul); s.items.splice(s.items.indexOf(it),1); G.stat('carSold'); } else s.mats[o.m]-=o.kg; s.orders.splice(i,1); G.earn(v,'sipariş'); G.stat('orders'); G.stat('sales'); s.prestige+=1; G.xp(20+Math.sqrt(v)/4); return v; };
G.newQuests=function(){ const s=G.s; const q=D.quests.filter(q=>(q.k!=='stages'||s.build.resto)); s.quests=[]; while(s.quests.length<3){ const t=pick(q); if(s.quests.some(x=>x.k===t.k)) continue; const n=ri(t.n[0],t.n[1]); s.quests.push({k:t.k,n,t:t.t.replace('{n}',n),b:s.stats[t.k]||0,r:Math.round((70+s.lvl*45)*rr(.9,1.3)/5)*5}); } };
G.questProg=q=>Math.min(q.n,(G.s.stats[q.k]||0)-q.b);
G.claimQuest=function(i){ const q=G.s.quests[i]; if(!q||q.done||G.questProg(q)<q.n) return 0; q.done=1; G.earn(q.r,'görev'); G.xp(25); G.stat('quests'); return q.r; };
G.metric=function(k){ const s=G.s; if(k==='worth') return G.worth(); if(k==='regions') return s.regs.own.length; if(k==='days') return s.day; if(k==='rankTop') return G.rank(); return s.stats[k]||0; };
G.checkAch=function(){ const s=G.s,w=G.worth(),out=[]; for(const a of D.ach){ if(s.ach[a.id]) continue; const v=a.k==='worth'?w:G.metric(a.k); if(a.k==='rankTop'?v<=a.v:v>=a.v){ s.ach[a.id]=s.day; G.earn(a.r,'başarım'); G.xp(20); out.push(a); } } return out; };

/* ================= Açık artırma ================= */
G.newAuctions=function(){ const s=G.s; s.auc=s.auc.filter(a=>a.exp>s.day); while(s.auc.length<3){ const r=pick(s.regs.own.concat([Math.min(9,s.regs.own.length)])); const p=G.pool(r,s.lvl+3).filter(x=>x[0].V>1200).map(([t,w])=>[t,t.rar>=2?w*3:w]); if(!p.length) break; const it=G.make(G.roll(p).id); s.auc.push(G.mkAuc(it)); } };
G.mkAuc=function(it){ const t=G.T(it),v=G.dismVal(it,true)*.95+(t.R?G.restVal({t:t.id,col:t.col},75)*(t.rar>=2?.17:.06):0); const n=ri(2,4); return {id:G.uid(),it,start:Math.max(50,Math.round(v*rr(.22,.4)/10)*10),est:[Math.round(v*rr(.7,.85)/50)*50,Math.round(v*rr(1.1,1.35)/50)*50],riv:Array.from({length:n},()=>({n:pick(D.rivals).n,lim:Math.round(v*rr(.55,1.02))})),exp:G.s.day+ri(1,2),vis:G.visible(it)}; };
G.visible=function(it){ const a=[]; if(it.rust>65) a.push('Yaygın pas'); else if(it.rust>35) a.push('Bölgesel pas'); if(it.dent>3) a.push('Belirgin ezikler'); const m=G.missing(it); if(m.length) a.push('Eksik: '+m.slice(0,3).map(x=>x.n.toLowerCase()).join(', ')); a.push(it.fault); return a; };
G.aucOpen=function(id){ const a=G.s.auc.find(x=>x.id===id); if(!a) return null; return {a,bid:0,by:null,t:12,next:a.start,max:0,over:0,log:[]}; };
G.aucStep=L=>Math.max(10,Math.round(Math.max(L.bid,L.a.start)*.06/10)*10);
G.aucBid=function(L,v){ if(L.over||v<(L.bid?L.bid+1:L.a.start)||v>G.s.cash) return false; L.bid=Math.round(v); L.by='sen'; L.t=Math.max(L.t,9); L.log.unshift(['Sen',L.bid]); return true; };
G.aucTick=function(L,dt){ if(L.over) return; L.t-=dt; L.cd=(L.cd||1)-dt; if(L.cd<=0){ L.cd=rr(.8,2.2); const nx=L.bid?L.bid+G.aucStep(L):L.a.start; const c=L.a.riv.filter(r=>r.lim>=nx&&L.by!==r.n); if(c.length&&(L.by==='sen'||!L.by||G.rnd()<.3)){ const r=pick(c); L.bid=nx; L.by=r.n; L.t=Math.max(L.t,8); L.log.unshift([r.n,nx]); } }
  if(L.by&&L.by!=='sen'&&L.max){ const nx=L.bid+G.aucStep(L); if(nx<=L.max&&nx<=G.s.cash&&L.t<7) G.aucBid(L,nx); } if(L.t<=0){ L.t=0; L.over=1; } };
G.aucEnd=function(L){ const s=G.s,i=s.auc.findIndex(x=>x.id===L.a.id); if(i<0||!L.over) return null; s.auc.splice(i,1); if(L.by!=='sen') return {win:0}; if(G.slotsUsed()>=G.slotsN()) { /* yer yoksa teslim alma ücretiyle bekletilir */ s.hold=(s.hold||[]); } if(!G.spend(L.bid,'hurda alımı')) return {win:0}; const it=L.a.it; it.paid=L.bid; it.k=Math.max(1,it.k); if(G.slotsUsed()>=G.slotsN()) {s.hold.push(it);} else G.gain(it); G.stat('auctions'); G.stat('bought'); G.xp(40+Math.sqrt(L.bid)/3); return {win:1,it,held:!s.items.includes(it)}; };
G.takeHold=function(id){ const s=G.s,i=(s.hold||[]).findIndex(x=>x.id===id); if(i<0||G.slotsUsed()>=G.slotsN()) return false; const it=s.hold[i]; s.hold.splice(i,1); G.gain(it); return true; };

/* ================= Gizemli depolar ================= */
G.newUnits=function(){ const s=G.s; s.units=s.units.filter(u=>u.exp>s.day); while(s.units.length<3) s.units.push(G.mkUnit()); };
G.mkUnit=function(){ const s=G.s,n=ri(5,8),c=[]; const pl=()=>{const r=pick(s.regs.own);return G.pool(r,s.lvl+1);}; let nv=0;
  for(let i=0;i<n;i++){ const r=G.rnd(); if(r<.3&&nv<2){ const p=pl(); const it=G.make(G.roll(p).id); c.push({k:'item',it}); nv++; } else if(r<.62){ const t=G.roll(pl()),x=pick(G.def(t).sl); c.push({k:'part',p:{id:G.uid(),t:t.id,slot:x.id,type:x.type,n:x.n,c:ri(25,92),d:1,kg:Math.round(G.slotKg(t,x)*1000)/1000,r:G.rnd()<.12?1:0}}); } else if(r<.84){ const m=pick(['demir','celik','bakir','pirinc','alu','elek']); c.push({k:'mat',m,kg:Math.round(70*Math.pow(1.28,s.lvl)/D.mats[m].p*rr(.5,1.5)*10)/10}); } else if(r<.9) c.push({k:'cash',v:Math.round(60*Math.pow(1.3,s.lvl)*rr(.5,2.2))}); else c.push({k:'cop'}); }
  if(G.rnd()<.1+G.rareBonus()*.4){ const p=D.itemList.filter(t=>t.rar>=2&&t.rar<=3&&t.V<9000*Math.pow(1.45,s.lvl)); if(p.length) c.push({k:'item',it:G.make(pick(p).id),gizli:1}); }
  const v=c.reduce((a,x)=>a+(x.k==='item'?G.dismVal(x.it)*.8+(G.T(x.it).rar>=2?G.T(x.it).R*.05:0):x.k==='part'?G.partVal(x.p)*.8:x.k==='mat'?G.matVal(x.m,x.kg):x.k==='cash'?x.v:0),0), avg=220*Math.pow(1.4,s.lvl); const clues=[]; const it=c.filter(x=>x.k==='item');
  it.forEach(x=>{const t=G.T(x.it); clues.push(t.kg>600?'Örtünün altından kalın lastik izleri çıkıyor.':t.cat==='elek'?'Toz tabakasında kablo gölgeleri seçiliyor.':t.f==='moto'?'Bir gidon ucu branda kenarından taşıyor.':'Köşede dökme demir bir gövde var.'); if(t.rar>=2) clues.push('Kapı aralığından krom bir parıltı geliyor.');});
  if(c.some(x=>x.k==='mat'&&['bakir','pirinc'].includes(x.m))) clues.push('Kızıl-sarı bir metal yığını ışığı yansıtıyor.'); if(c.filter(x=>x.k==='cop').length) clues.push('Islak karton kokusu geliyor.'); if(c.filter(x=>x.k==='part').length>2) clues.push('Raflar etiketli kutularla dolu.'); if(c.some(x=>x.k==='cash')) clues.push('Eski bir çekmeceli masa göze çarpıyor.');
  if(G.rnd()<.2) clues.push(pick(['Kapı aralığından krom bir parıltı geliyor.','Raflar etiketli kutularla dolu.'])); clues.push(pick(['Kilit yıllardır açılmamış.','Son kirası üç yıl önce ödenmiş.','Komşu depocu içeride gece sesler duyduğunu söylüyor.']));
  const price=Math.max(60,Math.round((v*.55+avg*.28)*rr(.75,1.2)/10)*10); return {id:G.uid(),no:ri(100,999),c,price,clues:[...new Set(clues)].sort(()=>G.rnd()-.5).slice(0,3),exp:s.day+ri(2,4)}; };
G.buyUnit=function(id){ const s=G.s,i=s.units.findIndex(u=>u.id===id); if(i<0||s.myUnits.length>=2||!G.spend(s.units[i].price,'depo alımı')) return false; const u=s.units.splice(i,1)[0]; s.myUnits.push(u); G.stat('units'); G.xp(30); return true; };
G.openBox=function(uid,i){ const u=G.s.myUnits.find(x=>x.id===uid); if(!u||!u.c[i]||u.c[i].open) return null; const c=u.c[i]; c.open=1; G.xp(5); if(c.k==='item'&&G.T(c.it).rar>=2) c.star=1; return c; };
G.takeBox=function(uid,i){ const s=G.s,u=s.myUnits.find(x=>x.id===uid),c=u&&u.c[i]; if(!c||!c.open||c.got) return 'yok'; if(c.k==='item'){ if(G.slotsUsed()>=G.slotsN()) return 'yer'; c.got=1; c.it.k=1; G.gain(c.it); } else if(c.k==='part'){ if(c.p.kg>G.free()) return 'dolu'; c.got=1; s.parts.push(c.p); } else if(c.k==='mat'){ if(c.kg>G.free()) return 'dolu'; c.got=1; const o={};o[c.m]=c.kg;G.addMats(o); } else if(c.k==='cash'){ c.got=1; G.earn(c.v,'keşif'); } else c.got=1; G.unitGc(u); return 'ok'; };
G.junkBox=function(uid,i){ const u=G.s.myUnits.find(x=>x.id===uid),c=u&&u.c[i]; if(!c||!c.open||c.got) return 0; c.got=1; let v=0; if(c.k==='item') v=G.dismVal(c.it)*.55; if(c.k==='part') v=G.partVal(c.p)*.7; if(c.k==='mat') v=G.matVal(c.m,c.kg)*.85; if(c.k==='cash') v=c.v; v=G.earn(v,'ham hurda'); G.unitGc(u); return v; };
G.unitGc=function(u){ if(u.c.every(c=>c.got)) G.s.myUnits.splice(G.s.myUnits.indexOf(u),1); };

/* ================= Zaman ================= */
G.advance=function(h){ h=Math.round(h); for(let i=0;i<h;i++) G.tick({}); };
G.tick=function(o){ const s=G.s; s.hour++; G.workHour(o); if(!o.off||o.factory) for(const id in s.facts) G.factHour(id);
  if(!o.off) for(const it of s.items) if(it.sale&&it.sale.of.length<4){ const v=G.restVal(it),ra=v/it.sale.ask; if(G.rnd()<.1*Math.pow(cl(ra,.2,1.4),3)*(1+G.staff('satis')*.35)){ const n=pick(D.first)+' '+pick(D.last).slice(0,1)+'.'; it.sale.of.push({id:G.uid(),n,a:Math.round(Math.min(it.sale.ask,v*rr(.86,1.1))/10)*10}); G.on('toast',G.T(it).n+' için teklif geldi'); } }
  if(s.hour>=24){ s.hour=0; G.newDay(o); } };
G.bills=function(){ const s=G.s; let m=0; D.equip.forEach(e=>{if(s.equip[e.id]) m+=e.mt;}); const b=Object.entries(s.build).reduce((a,[k,l])=>a+l*2.2*(1+D.build[k].cost/4000),0); return {bakim:Math.round(m+b-14>0?m+b-14:0),maas:s.workers.reduce((a,w)=>a+w.pay,0),sigorta:s.ins?Math.round(20+G.investVal()*.0012):0}; };
G.newDay=function(o={}){ const s=G.s; s.day++; const bl=G.bills();
  if(bl.bakim&&!G.spend(bl.bakim,'bakım')) { const k=Object.keys(s.equip).filter(x=>x!=='canta'); if(k.length) s.equip[pick(k)].dur*=.85; }
  if(bl.sigorta&&!G.spend(bl.sigorta,'sigorta')){ s.ins=false; G.logit('Sigorta primi ödenemedi, poliçe durdu.'); }
  s.workers.forEach(w=>{ if(G.spend(w.pay,'maaş')){w.unpaid=0;w.xp+=3;} else {w.unpaid=1;} }); if(s.workers.some(w=>w.unpaid)) G.logit('Bazı maaşlar ödenemedi; o çalışanlar bugün çalışmıyor.');
  for(const l of s.loans.slice()){ l.left=Math.min(l.cap,l.left+l.left*l.rate); if(s.day>=l.due){ l.due+=l.every; const v=Math.min(Math.ceil(l.left),l.inst); if(s.cash>=v){ G.payLoan(l.id,v); } else { l.late++; l.left=Math.min(l.cap,l.left*1.01); G.logit(l.n+' taksiti ödenemedi, küçük bir gecikme farkı eklendi.'); G.on('toast','Taksit gecikti: '+l.n); } } }
  /* piyasa: ortalamaya dönen rastgele yürüyüş */
  for(const m in s.mk.m){ s.mk.m[m]=cl(s.mk.m[m]+(1-s.mk.m[m])*.12+rr(-.07,.07),.45,2.2); const h=s.mk.h[m]; h.push(Math.round(s.mk.m[m]*1000)/1000); if(h.length>30) h.shift(); }
  for(const c in s.mk.c) s.mk.c[c]=cl(s.mk.c[c]+(1-s.mk.c[c])*.14+rr(-.045,.045),.6,1.7);
  const gi=G.galIncome(); if(gi>=1) G.earn(gi,'sergi bileti');
  G.branchDay();
  s.hist.push({d:s.day-1,n:G.today(),w:G.worth()}); if(s.hist.length>60) s.hist.shift(); s.led={in:{},out:{}};
  D.regions.forEach((r,i)=>{ if(s.regs.own.includes(i)) G.fillRegion(i); }); G.newAuctions(); G.newUnits();
  s.orders=s.orders.filter(x=>x.exp>s.day); if(G.rnd()<.55||!s.orders.length) G.newOrder(); G.newQuests(); if(s.day%3===0) G.newCands();
  s.contracts=s.contracts.filter(c=>{ if(c.due&&c.due<=s.day){ s.prestige=Math.max(0,s.prestige-2); G.logit('Sözleşme süresi doldu: '+c.who); return false; } return c.due||G.rnd()<.8; }); if((s.build.ofis||0)>=2) while(s.contracts.filter(c=>!c.due).length<2) s.contracts.push(G.contractPool());
  s.rivals.forEach(r=>{ r.w=Math.max(5000,Math.round(r.w*(1+r.g+rr(-.004,.005)))); });
  const rk=G.rank(); s.rankPrev=s.rank||rk; s.rank=rk;
  if(!o.off&&s.day>3&&G.rnd()<.5&&!s.evq.length){ const e=G.rollEvent(); if(e) s.evq.push(e); }
  G.on('day',s.day); };

/* ================= Olaylar ================= */
const E_=[]; const ev=(id,t,d,ok,ch)=>E_.push({id,t,d,ok,ch});
const sc=()=>Math.round(120*Math.pow(1.33,G.s.lvl)/10)*10, mk=(m,f)=>()=>{G.s.mk.m[m]=cl(G.s.mk.m[m]*f,.45,2.2);}, ck=(c,f)=>()=>{G.s.mk.c[c]=cl(G.s.mk.c[c]*f,.6,1.7);};
const fin='Anlaşıldı';
ev('rare','Nadir araç ihbarı','Bir müşteri, mahalle arasında yıllardır duran özel bir araçtan söz ediyor.',s=>s.lvl>=2,[['Adresi al',()=>{const p=D.itemList.filter(t=>t.rar>=2&&t.V<7000*Math.pow(1.45,G.s.lvl)&&t.rg.some(r=>G.s.regs.own.includes(r))); if(!p.length) return 'Adres boş çıktı.'; const t=pick(p),r=pick(t.rg.filter(x=>G.s.regs.own.includes(x))); const o=G.offer(r,t.id); o.exp=G.s.day+4; G.s.regs.off[r].unshift(o); return `${t.n}, ${D.regions[r].n} bölgesinde satışta.`;}],['Aldırma',()=>'Dedikodu başka bir hurdacının kulağına gitti.']]);
ev('cuUp','Bakır yükselişte','Kablo fabrikaları stok yapıyor.',()=>1,[[fin,()=>{mk('bakir',1.45)();return 'Bakır fiyatı hızla yükseldi.';}]]);
ev('stDn','Çelik fiyatı düştü','Limana ucuz çelik indi.',()=>1,[[fin,()=>{mk('celik',.68)();mk('demir',.8)();return 'Çelik ve demir birkaç gün ucuz.';}]]);
ev('stUp','Köprü ihalesi','Büyük köprü inşaatı çelik topluyor.',()=>1,[[fin,()=>{mk('celik',1.5)();return 'Çelik fiyatı yükseldi.';}]]);
ev('alUp','Alüminyum açığı','Pencere üreticileri alüminyum bulamıyor.',()=>1,[[fin,()=>{mk('alu',1.4)();return 'Alüminyum değerlendi.';}]]);
ev('plDn','Plastik bolluğu','Depolar granülle dolu.',()=>1,[[fin,()=>{mk('plastik',.65)();return 'Plastik ucuzladı.';}]]);
ev('auUp','Altına hücum','Yatırımcılar değerli metale yöneldi.',s=>s.lvl>3,[[fin,()=>{mk('altin',1.3)();mk('gumus',1.25)();return 'Altın ve gümüş yükseldi.';}]]);
ev('elUp','Çip kıtlığı','Elektronik onarımcıları her kartı topluyor.',()=>1,[[fin,()=>{mk('elek',1.5)();ck('elek',1.2)();return 'Elektronik fiyatları arttı.';}]]);
ev('brUp','Pirinç modası','Mimarlar pirinç aksesuar istiyor.',()=>1,[[fin,()=>{mk('pirinc',1.4)();return 'Pirinç değerlendi.';}]]);
ev('rubDn','Lastik yığını','Belediye bedava lastik dağıtıyor.',()=>1,[[fin,()=>{mk('lastik',.6)();return 'Lastik fiyatı düştü.';}]]);
ev('clUp','Klasik araç festivali','Şehir klasik tutkunlarıyla doldu.',()=>1,[[fin,()=>{ck('klasik',1.3)();ck('moto',1.15)();return 'Klasik ve motosiklet fiyatları yükseldi.';}]]);
ev('spUp','Pist günleri','Spor araçlara talep arttı.',()=>1,[[fin,()=>{ck('spor',1.28)();return 'Spor araç piyasası canlandı.';}]]);
ev('carDn','Yeni araç kampanyası','Bayiler sıfır araçta indirim yaptı.',()=>1,[[fin,()=>{ck('arac',.82)();return 'İkinci el otomobil fiyatları geriledi.';}]]);
ev('agUp','Hasat telaşı','Çiftçiler parça arıyor.',s=>s.lvl>=3,[[fin,()=>{ck('tarim',1.3)();return 'Tarım makinesi değerleri arttı.';}]]);
ev('facClose','Bir fabrika kapanıyor','Sahibi makineleri toplu satmak istiyor.',s=>s.lvl>=5,[['Lotu incele',()=>{const r=G.s.regs.own.includes(5)?5:pick(G.s.regs.own);for(let i=0;i<2;i++){const o=G.offer(r);o.ask=Math.round(o.ask*.7);o.lim=Math.round(o.lim*.7);G.s.regs.off[r].push(o);}return `${D.regions[r].n} bölgesine iki ucuz lot eklendi.`;}],['Geç',()=>'Lotu rakipler paylaştı.']]);
ev('bigC','Büyük hurda sözleşmesi','Bir inşaat şirketi düzenli demir istiyor.',s=>s.lvl>=4,[['Sözleşmeyi al',()=>{const kg=Math.round(120*Math.pow(1.3,G.s.lvl)/10)*10;G.s.contracts.push({id:G.uid(),m:'demir',kg,pay:Math.round(kg*2.1),who:'Temel İnşaat',where:'Merkez',days:7,due:G.s.day+7});return `${fmtKg(kg)} demiri 7 günde teslim et.`;}],['Reddet',()=>'Teklif geri çekildi.']]);
ev('riv','Rakip şube açtı','Yan sokağa yeni bir hurdacı geldi.',()=>1,[['Fiyat kır',()=>{G.s.prestige+=2;ck('arac',.94)();return 'Müşterilerin sende kaldı, fiyatlar biraz düştü.';}],['Kaliteye güven',()=>{if(G.s.stats.restored>2){G.s.prestige+=5;return 'İşçiliğin konuştu, itibarın arttı.';}return 'Birkaç müşteri karşıya geçti ama zararın olmadı.';}]]);
ev('coll','Çatı katındaki koleksiyon','Bir aile dedelerinin kutularını satıyor.',()=>1,[['Satın al',()=>{const c=sc();if(!G.spend(c,'hurda alımı')) return 'Paran yetmedi.';const v=G.earn(c*rr(.6,2.4),'keşif');return `Kutulardan ${fmtTL(v)} değerinde eşya çıktı.`;},()=>sc()],['Nazikçe reddet',()=>'Aile teşekkür edip gitti.']]);
ev('eqB','Ekipman arızası','Atölyede bir alet ses yapmaya başladı.',s=>Object.keys(s.equip).length>1,[['Hemen baktır',()=>{const c=Math.round(sc()*.5);if(G.s.ins) return 'Sigorta bakım masrafını karşıladı.';if(G.spend(c,'bakım')) return `Bakım ${fmtTL(c)} tuttu.`;return 'Paran yetmedi, alet idare ediyor.';},()=>G.s.ins?0:Math.round(sc()*.5)],['İdare et',()=>{const k=pick(Object.keys(G.s.equip).filter(x=>x!=='canta'));G.s.equip[k].dur=Math.round(G.s.equip[k].dur*.55);return D.equip.find(e=>e.id===k).n+' hızla yıprandı.';}]]);
ev('pipe','Beklenmedik gider','Deponun su borusu patladı.',()=>1,[['Tamir ettir',()=>{const c=Math.round(sc()*.35);if(G.s.ins) return 'Sigorta karşıladı.';return G.spend(c,'bakım')?`Tesisatçıya ${fmtTL(c)} ödedin.`:'Komşu tesisatçı iyilik yaptı, ücret almadı.';}],['Kendin yap',()=>{if(G.rnd()<.55){G.xp(30);return 'Eline sağlık, boru tuttu.';}const p=G.s.parts.slice(0,3);p.forEach(x=>{x.d=1;x.c=Math.max(5,x.c-6);});return 'Su birkaç parçanı ıslattı.';}]]);
ev('celeb','Ünlü koleksiyoncu','Koleksiyoner Sedef Arkan kaliteli bir klasik arıyor.',s=>s.build.resto,[['Siparişi al',()=>{G.s.orders.push({id:G.uid(),k:'car',cat:'klasik',mq:80,mul:1.45,who:'Sedef Arkan',exp:G.s.day+25});return 'Kalite 80 üstü klasik için %45 fazla ödeyecek (25 gün).';}],['Şimdilik hayır',()=>'Kartını bıraktı.']]);
ev('unit','Gizemli depo fırsatı','Depo sahibi kirayı ödemeyen birimi ucuza veriyor.',()=>1,[['Listeye aldır',()=>{const u=G.mkUnit();u.price=Math.round(u.price*.6);u.exp=G.s.day+3;G.s.units.unshift(u);return `Depo ${u.no}, %40 indirimle listede.`;}],['Geç',()=>'Depo başkasına gitti.']]);
ev('spRest','Özel restorasyon anlaşması','Belediye müzesi bakımlı bir ticari araç istiyor.',s=>s.build.resto&&s.lvl>=4,[['Kabul et',()=>{G.s.orders.push({id:G.uid(),k:'car',cat:'ticari',mq:70,mul:1.35,who:'Belediye Müzesi',exp:G.s.day+20});return '20 gün içinde ticari araç teslim et, %35 fazla ödensin.';}],['Reddet',()=>'Müze başka atölyeye gitti.']]);
ev('kid','Meraklı çırak','Bir meslek lisesi öğrencisi bir gün yanında çalışmak istiyor.',()=>1,[['Öğret',()=>{G.xp(40+G.s.lvl*6);G.s.prestige+=1;return 'İkiniz de bir şey öğrendiniz.';}],['Bugün yoğunum',()=>'Başka gün gelecek.']]);
ev('film','Film ekibi','Yönetmen hurdalığında sahne çekmek istiyor.',s=>s.lvl>=3,[['Kirala',()=>{const v=G.earn(sc()*1.1,'kira');return `${fmtTL(v)} kira geldi.`;}],['Filmde oyna',()=>{G.s.prestige+=6;return 'İki saniye göründün, itibarın arttı.';}]]);
ev('insp','Çevre denetimi','Denetçi atık düzenine bakıyor.',s=>s.lvl>=3,[['Düzenli göster',()=>{if((G.s.build.ayirma||0)>0){const v=G.earn(sc()*.8,'teşvik');return `Ayırma merkezin beğenildi: ${fmtTL(v)} teşvik.`;}const c=Math.round(sc()*.3);G.spend(c,'bakım');return 'Ayırma merkezi önerildi, küçük bir düzenleme masrafı çıktı.';}]]);
ev('storm','Fırtına uyarısı','Gece kuvvetli rüzgâr bekleniyor.',()=>1,[['Brandaları bağla',()=>{G.xp(15);return 'Her şey yerinde.';}],['Boş ver',()=>{if(G.s.ins) return 'Çatı uçtu ama sigorta karşıladı.';const c=Math.round(Math.min(G.s.cash*.1,sc()*.5));G.spend(c,'bakım');return `Çatı sacı uçtu, ${fmtTL(c)} gitti.`;}]]);
ev('bulk','Toplu parça alıcısı','Bir tüccar bütün parçalarına %10 fazla teklif ediyor.',s=>s.parts.length>=6,[['İşaretsizleri sat',()=>{const a=G.s.parts.filter(p=>!p.keep);let v=0;a.forEach(p=>v+=G.sellPart(p.id,1.1));return `${a.length} parça ${fmtTL(v)} etti.`;}],['Kalsın',()=>'Tüccar selam verip gitti.']]);
ev('fuel','Akaryakıt indirimi','İstasyon esnafa indirim yaptı.',()=>1,[[fin,()=>{const v=G.earn(sc()*.25,'iade');return `${fmtTL(v)} yakıt iadesi aldın.`;}]]);
ev('lucky','Koltuk arası','Eski bir koltuğun içinden zarf çıktı.',()=>1,[['Sahibini ara',()=>{G.s.prestige+=4;const v=G.earn(sc()*.3,'keşif');return `Sahibi bulundu, ${fmtTL(v)} teşekkür bıraktı.`;}],['Sakla',()=>{const v=G.earn(sc()*.5,'keşif');return `Zarfta ${fmtTL(v)} vardı.`;}]]);
ev('rumor','Nadir eşya söylentisi','Eski bir toplayıcı iyi yerleri anlatıyor.',()=>1,[['Çay ısmarla',()=>{G.s.boost.rare=G.s.day+6;return 'Altı gün boyunca nadir hurda ihtimali arttı.';}],['İşine dön',()=>'Adam hikâyesini yan dükkâna anlattı.']]);
ev('wrk','Maaş pazarlığı','Ekipten biri zam istiyor.',s=>s.workers.length>0,[['Zam ver',()=>{const w=pick(G.s.workers);w.pay=Math.round(w.pay*1.1);w.sk=Math.min(98,w.sk+6);return `${w.n} daha hevesli: beceri +6.`;}],['Şimdi olmaz',()=>{const w=pick(G.s.workers);w.sk=Math.max(20,w.sk-3);return `${w.n} biraz kırıldı: beceri -3.`;}]]);
ev('train','Ücretsiz kurs','Meslek odası ekibine kurs veriyor.',s=>s.workers.length>0,[['Gönder',()=>{G.s.workers.forEach(w=>w.sk=Math.min(98,w.sk+3));return 'Bütün ekibin becerisi +3.';}]]);
ev('power','Enerji tarifesi','Sanayi elektriğine geçici zam geldi.',s=>Object.keys(s.facts).length>0,[['Verimli çalış',()=>{const c=Math.round(sc()*.6);G.spend(Math.min(c,G.s.cash),'enerji');return 'Bu dönem enerji gideri arttı.';}],['Fabrikaları durdur',()=>{Object.values(G.s.facts).forEach(f=>f.on=0);return 'Fabrikalar kapalı. Şirket ekranından tekrar açabilirsin.';}]]);
ev('grant','Geri dönüşüm desteği','Kalkınma ajansı küçük işletmelere destek veriyor.',s=>G.worth()<400000,[['Başvur',()=>{const v=G.earn(sc()*1.4,'teşvik');return `${fmtTL(v)} hibe onaylandı.`;}]]);
ev('swap','Takas teklifi','Garajcı Sami, 60 kg bakır karşılığı hazır bir motosiklet öneriyor.',s=>s.mats.bakir>=60&&G.slotsUsed()<G.slotsN(),[['Takas et',()=>{G.s.mats.bakir-=60;const it=G.make('veltor_r6',{cond:60});it.k=1;G.gain(it);return 'Veltor Rüzgâr 600 hurdalıkta.';}],['Bakır kalsın',()=>'Sami omuz silkti.']]);
ev('school','Okul gezisi','Çocuklar hurdalığı görmek istiyor.',()=>1,[['Gezdir',()=>{G.s.prestige+=3;G.advance(2);return 'İtibar +3, iki saat geçti.';}],['Uygun değil',()=>'Başka zamana kaldı.']]);
ev('paper','Gazete röportajı','Yerel gazete dedenin hurdalığını yazıyor.',s=>s.day>10,[['Hikâyeyi anlat',()=>{G.s.prestige+=5;G.newOrder();return 'İtibar +5 ve yeni bir müşteri.';}]]);
ev('fake','Şüpheli altın','Biri çok ucuza "altın külçe" satıyor.',s=>s.lvl>=3,[['Analiz et',()=>G.eq('analiz')?(G.xp(50),'Pirinç çıktı. Cihaz seni zarardan korudu.'):'Cihazın yok, riske girmedin.'],['Satın al',()=>{const c=sc();if(!G.spend(c,'hurda alımı')) return 'Paran yetmedi.';if(G.rnd()<.25){const v=G.earn(c*3.5,'keşif');return `Gerçekmiş! ${fmtTL(v)} etti.`;}G.addMats({pirinc:4});return 'Boyalı pirinç çıktı: 4 kg pirinç.';},()=>sc()]]);
ev('rail','Demiryolu tasfiyesi','Eski hat sökülüyor, vagon parçaları satışta.',s=>s.lvl>=8,[['İlgilen',()=>{ck('tren',1.2)();const it=G.make(pick(['boji','ray_drezin']));G.s.auc.unshift(G.mkAuc(it));return 'Özel bir açık artırma açıldı.';}]]);
ev('port','Batık yük','Limanda sahipsiz yük satışa çıktı.',s=>s.lvl>=10,[['Artırmaya yazıl',()=>{G.s.auc.unshift(G.mkAuc(G.make(pick(['irgat','kopru_konsol','gemi_pervane']))));return 'Liman lotu açık artırmada.';}]]);
ev('tax','Rakip iflas etti','Küçük bir rakip dükkânı kapatıyor.',s=>s.lvl>=6,[['Müşterilerini al',()=>{G.newOrder();G.newOrder();G.s.prestige+=3;return 'Yeni siparişler geldi.';}],['Ekibini al',()=>{G.newCands();G.s.cands.forEach(c=>c.sk=Math.min(96,c.sk+12));return 'Deneyimli adaylar başvurdu.';}]]);
ev('over','Depo düzeni','Depo tıklım tıklım, parça bulmak zorlaştı.',s=>G.used()>G.cap()*.85,[['Düzenle',()=>{G.advance(2);let n=0;G.s.parts.filter(p=>p.c<20&&!p.keep&&!p.r).forEach(p=>{G.scrapPart(p.id);n++;});return `${n} kötü parça ayrıştırıldı.`;}],['Böyle kalsın',()=>{const p=G.s.parts[0];if(p) p.c=Math.max(5,p.c-10);return 'Bir parça çizildi.';}]]);
G.EV=E_;
G.rollEvent=function(){ const s=G.s; s.evSeen=s.evSeen||[]; let a=E_.filter(e=>e.ok(s)&&!s.evSeen.includes(e.id)); if(!a.length) return null; const e=pick(a); s.evSeen.push(e.id); if(s.evSeen.length>16) s.evSeen.shift(); return e.id; };
G.doEvent=function(id,i){ const s=G.s,q=s.evq.indexOf(id); if(q<0) return null; s.evq.splice(q,1); const e=E_.find(x=>x.id===id),r=e.ch[i][1](); G.stat('events'); G.logit(e.t+': '+r); return r; };

/* ================= Çevrimdışı ilerleme =================
   1 gerçek saat = 2 oyun saati, en çok 12 gerçek saat. İki seçenek de kapalıysa hiçbir şey ilerlemez. */
G.offline=function(now){ const s=G.s; now=now||Date.now(); const el=now-(s.lastSeen||now); s.lastSeen=Math.max(now,s.lastSeen||0); if(!(el>0)) return null;
  const c=!!s.set.offCollect,f=!!s.set.offFactory; if(!c&&!f) return null; const real=Math.min(12,el/3600000),h=Math.floor(real*2); if(h<1) return null;
  const b={cash:s.cash,debt:G.debt(),mats:{...s.mats},goods:{...s.goods},day:s.day}; for(let i=0;i<h;i++) G.tick({off:1,collect:c,factory:f});
  const d={},g={}; for(const m in s.mats) if(s.mats[m]-b.mats[m]>.05||s.mats[m]-b.mats[m]<-.05) d[m]=s.mats[m]-b.mats[m]; for(const m in s.goods){const x=s.goods[m]-(b.goods[m]||0); if(x>.05) g[m]=x;} return {h,real,cash:s.cash-b.cash,debt:G.debt()-b.debt,mats:d,goods:g,c,f}; };

/* ================= Kayıt ================= */
G.sum=t=>{let h=2166136261;for(let i=0;i<t.length;i++){h^=t.charCodeAt(i);h=Math.imul(h,16777619);}return (h>>>0).toString(36);};
G.pack=()=>{const t=JSON.stringify(G.s);return G.sum(t)+'|'+t;};
G.unpack=function(x){ try{ const i=x.indexOf('|'),t=x.slice(i+1); if(i<1||G.sum(t)!==x.slice(0,i)) return null; const s=JSON.parse(t); if(!s||s.v!==1||!Number.isFinite(s.cash)||s.cash<0||!Array.isArray(s.items)||!Array.isArray(s.parts)||!s.items.every(i=>D.items[i.t])||!s.parts.every(p=>D.items[p.t]&&D.parts[p.type])) return null; return s; }catch(e){return null;} };
G.save=function(){ if(!G.s||!G.store) return false; if(!G.noStamp) G.s.lastSeen=Math.max(Date.now(),G.s.lastSeen||0); try{ const x=G.pack(); const old=G.store.getItem(G.SAVE); G.store.setItem(G.SAVE,x); if(old&&G.s.day!==G._bday){ G._bday=G.s.day; G.store.setItem(G.SAVE+'_b'+(G.s.day%3),old); } return true; }catch(e){ try{[0,1,2].forEach(i=>G.store.removeItem(G.SAVE+'_b'+i));G.store.setItem(G.SAVE,G.pack());return true;}catch(_){return false;} } };
G.backups=function(){ if(!G.store) return []; return [0,1,2].map(i=>{try{const s=G.unpack(G.store.getItem(G.SAVE+'_b'+i)||'');return s?{i,day:s.day,cash:s.cash,t:s.lastSeen}:null;}catch(e){return null;}}).filter(Boolean).sort((a,b)=>b.day-a.day); };
G.load=function(){ if(!G.store) return false; let x=null; try{x=G.store.getItem(G.SAVE);}catch(e){} let s=x&&G.unpack(x),rec=false; if(!s){ const b=G.backups()[0]; if(b){ s=G.unpack(G.store.getItem(G.SAVE+'_b'+b.i)); rec=true; } } if(!s) return false; G.s=G.migrate(s); return rec?'yedek':true; };
G.migrate=function(s){ const c=G.s; const f=G.fresh(); G.s=s; for(const k in f) if(s[k]===undefined) s[k]=f[k]; for(const k in f.set) if(s.set[k]===undefined) s.set[k]=f.set[k]; for(const m in f.mats){ if(s.mats[m]===undefined) s.mats[m]=0; if(s.mk.m[m]===undefined) s.mk.m[m]=1; if(!s.mk.h[m]) s.mk.h[m]=[1]; } for(const k in f.mk.c) if(s.mk.c[k]===undefined) s.mk.c[k]=1; return s; };
G.exportTxt=()=>'HURDA1.'+(typeof btoa!=='undefined'?btoa(unescape(encodeURIComponent(G.pack()))):Buffer.from(G.pack()).toString('base64'));
G.importTxt=function(t){ t=(t||'').replace(/\s+/g,''); if(!t.startsWith('HURDA1.')) return false; let x; try{ x=typeof atob!=='undefined'?decodeURIComponent(escape(atob(t.slice(7)))):Buffer.from(t.slice(7),'base64').toString(); }catch(e){return false;} const s=G.unpack(x); if(!s) return false; G.s=G.migrate(s); G.s.lastSeen=Date.now(); return true; };
if (typeof module!=='undefined') module.exports = G;
