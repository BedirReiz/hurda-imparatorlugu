/* Hurda İmparatorluğu — oyun çekirdeği. Çizim ve arayüzden bağımsızdır; testler bu dosyayı Node içinde çalıştırır. */
function fmtKg(k){ if(k>=10000) return (k/1000).toLocaleString('tr-TR',{maximumFractionDigits:1})+' t'; if(k>0&&k<1) return Math.max(1,Math.round(k*1000)).toLocaleString('tr-TR')+' g'; return (k<100?Math.round(k*10)/10:Math.round(k)).toLocaleString('tr-TR')+' kg'; }
function fmtTL(v){ return Math.round(v).toLocaleString('tr-TR')+' TL'; }
function fmtS(v){ const a=Math.abs(v),s=v<0?'-':''; const f=(x,u)=>s+x.toLocaleString('tr-TR',{maximumFractionDigits:x<100?1:0})+u; if(a>=1e9) return f(a/1e9,' mr'); if(a>=1e6) return f(a/1e6,' mn'); if(a>=1e5) return f(a/1e3,' bin'); return Math.round(v).toLocaleString('tr-TR'); }

const G = { s:null, rnd:Math.random, on:()=>{}, SAVE:'hurda_imp_v1', store:null };
const cl=(v,a,b)=>v<a?a:v>b?b:v, rr=(a,b)=>a+(b-a)*G.rnd(), ri=(a,b)=>Math.floor(rr(a,b+1)), pick=a=>a[Math.floor(G.rnd()*a.length)];
G.uid=()=>G.s.nid++;

/* ================= Yeni oyun ================= */
G.fresh=function(){
  const s=G.s={ v:1,v2:1,nid:1,cash:300,day:1,hour:8,frac:0,xp:0,lvl:1,prestige:0,
    loans:[{id:'miras',n:'Miras borcu',left:15000,p0:15000,rate:.0012,inst:450,every:7,due:8,late:0,cap:19000}],
    led:{in:{},out:{}},hist:[],mats:{},goods:{},parts:[],items:[],
    regs:{own:[0,1],off:{},finds:{}},equip:{},tools:{},pas:0,wx:0,season:0,spill:0,trash:[],cust:[],ads:[],truck:0,trk:{km:184000,oil:4800,dur:62},build:{depo:1,park:1},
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
  const has=id=>sl.some(x=>x.type===id&&it.p[x.id]); if(['car','truck','bus','tractor','moto','excav','forklift','generator'].includes(t.f)){ it.fl={}; if(has('depo')||t.f!=='car') it.fl.yakit=Math.round(rr(0,Math.min(60,t.kg*.03))*10)/10; if(has('motor')) it.fl.yag=Math.round((1.5+t.kg*.003)*rr(.4,1)*10)/10; if(has('radyator')) it.fl.antifriz=Math.round((1+t.kg*.004)*rr(.5,1)*10)/10; if(has('sanziman')) it.fl.yag=(it.fl.yag||0)+Math.round(t.kg*.0015*10)/10; }
  sl.forEach(x=>{ const pc=it.p[x.id]; if(pc&&D.testable[x.type]) pc.ok=G.okRoll(it,x.id,x.type,pc.c)?1:0; });
  return it;
};
G.faults=t=>t.f==='car'||['truck','bus','tractor','moto','excav','forklift'].includes(t.f)?['Motor çalışmıyor','Şanzıman geçişleri sert','Elektrik kaçağı','Fren sistemi sıkışmış','Yakıt hattı tıkalı','Uzun süre hareketsiz kalmış']:t.cat==='elek'||t.cat==='beyaz'?['Güç almıyor','Besleme arızası','Kontak oksitlenmesi','Aralıklı çalışıyor','Gövde kırığı']:['Yatak sesi var','Hidrolik kaçak','Sargı arızası','Kilitlenmiş mil','Eksik bakım'];
G.cv=c=>.12+.88*Math.pow(cl(c,0,100)/100,1.4);
G.catI=t=>G.s.mk.c[t.cat]||1;
G.partBonus=()=>1+(G.s.build.magaza||0)*.03+(G.s.coll['_makine']?.04:0)+G.staff('satis')*.015;
G.partValRaw=(t,x,pc)=>G.slotBase(t,x)*G.cv(pc.c)*(pc.r?3.2:1);
G.partVal=function(p){ const t=D.items[p.t],x=G.def(t).sl.find(q=>q.id===p.slot); if(!x) return 1; const tm=D.testable[p.type]&&p.ts?(p.ok?1.3:.4):1; return Math.max(1,Math.round(G.partValRaw(t,x,p)*(p.d?.82:1)*G.catI(t)*G.partBonus()*(p.fx?1.04:1)*tm*(p.rev?1.1:1)*(p.cr?.55:1))); };
G.matVal=(m,kg)=>kg*D.mats[m].p*G.s.mk.m[m]*(1+(G.s.build.donusum||0)*.02);
G.yieldRate=()=>Math.min(1,.7+(G.s.build.ayirma||0)*.03+(G.eq('robot')?.2:0));
G.partMats=p=>{const o={};Object.entries(D.parts[p.type].m).forEach(([m,f])=>o[m]=p.kg*f*G.yieldRate());return o;};
G.shredOn=it=>G.eq('parcalama')&&G.s.cash>=G.shredCost(it);
G.shredCost=it=>Math.round(G.T(it).kg*G.def(G.T(it)).shell*.3);
G.shellMats=function(it,sh){ if(sh===undefined) sh=G.shredOn(it); const t=G.T(it),kg=t.kg*G.def(t).shell*(G.eq('pres')?1:.72)*(sh?1.12:1)*G.yieldRate(); const M=t.cat==='elek'||t.cat==='beyaz'?{celik:.7,plastik:.25,bakir:.05}:t.cat==='ucak'?{alu:.82,titan:.13,alasim:.05}:t.cat==='gemi'?{celik:.85,pirinc:.1,bakir:.05}:{celik:.8,demir:.14,alu:.04,bakir:.02}; const o={}; Object.entries(M).forEach(([m,f])=>o[m]=kg*f); if(sh){ o.bakir=(o.bakir||0)+kg*.008; o.alu=(o.alu||0)+kg*.015; } return o; };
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
G.cap=()=>Math.round(1800*Math.pow(1.62,(G.s.build.depo||1)-1)*(1+G.staff('depocu')*.1)*(1+G.brN('dagitim')*.06)*(G.eq('forklift')?1.25:1));
G.used=function(){ const s=G.s; let k=0; for(const p of s.parts) k+=p.kg; const bal=G.eq('pres')?.6:1; for(const m in s.mats) k+=s.mats[m]*(m==='demir'||m==='celik'?bal:1); for(const g in s.goods) k+=s.goods[g]; return k; };
G.free=()=>Math.max(0,G.cap()-G.used());
G.rafCap=()=>12+(G.s.build.raf||0)*14;
G.mess=function(){ const s=G.s; let m=0; s.items.forEach(i=>{ if(!i.q&&!i.gal&&!Object.keys(i.p).length) m+=8; }); m+=Math.max(0,s.parts.length-G.rafCap())*1.2; m+=s.trash.length*5; m+=Math.min(30,s.spill*.6); return Math.min(100,Math.round(m)); };
G.cleanTrash=function(id){ const s=G.s,i=s.trash.findIndex(t=>t.id===id); if(i<0) return false; const t=s.trash.splice(i,1)[0]; if(t.k==='yag') s.spill=Math.max(0,s.spill*.6-2); G.stat('cleanedYard'); G.xp(2); return true; };
G.slotsN=()=>2+(G.s.build.park||1)*2; G.slotsUsed=()=>G.s.items.filter(i=>!i.gal).length;
G.galN=()=>(G.s.build.galeri||0)*3; G.galUsed=()=>G.s.items.filter(i=>i.gal).length;
G.addMats=function(o){ let f=G.free(),lost=0; for(const m in o){ const a=Math.min(o[m],f); G.s.mats[m]+=a; f-=a; lost+=o[m]-a; } return lost; };

/* ================= Ekipman ================= */
G.eq=id=>{const e=G.s.equip[id];return !!e&&e.dur>0;};
/* ---- 2.0 aletler ---- */
G.tPrice=(id,q)=>Math.round(D.tl[id].p*D.tq[q].m/10)*10;
G.hasT=id=>{const t=G.s.tools[id];return !!t&&t.dur>0;};
G.best=function(cat){ if(cat==='el') return {id:'el',n:'Eller',sp:.5}; let b=null; for(const id in D.tl){ const T=D.tl[id],t=G.s.tools[id]; if(T.cat!==cat||!t||t.dur<=0) continue; const sp=T.sp*D.tq[t.q].sp; if(!b||sp>b.sp) b={id,n:T.n,sp,q:t.q}; } return b; };
G.speed=function(cat){ const b=G.best(cat); if(!b) return 0; let r=b.sp; if((cat==='anahtar'||cat==='tornavida')&&G.hasT('hava')) r*=D.tl.hava.sp*D.tq[G.s.tools.hava.q].sp; D.equip.forEach(e=>{ if(G.eq(e.id)&&e.tool==='*') r*=1+e.sp; }); return r*(1+G.s.lvl*.008); };
G.rate=cat=>G.speed(cat)||.3;
G.useTool=function(cat,n=1){ const b=G.best(cat); if(!b||b.id==='el') return; const t=G.s.tools[b.id]; t.dur=Math.max(0,t.dur-n*(t.q===0?1.7:1)*(1+G.s.lvl*.01)); if(t.dur===0){ G.logit(D.tl[b.id].n+' bozuldu.'); G.on('toast',D.tl[b.id].n+' bozuldu, tamir ettir ya da yenisini al'); } if(G.hasT('hava')&&(cat==='anahtar'||cat==='tornavida')) G.s.tools.hava.dur=Math.max(0,G.s.tools.hava.dur-.4*n); };
G.buyTool=function(id,q){ const T=D.tl[id],s=G.s,o=s.tools[id]; if(!T||!(q>=0&&q<=2)||s.lvl<T.lvl) return false; if(o&&o.q>=q&&o.dur>0) return false; if(!G.spend(G.tPrice(id,q),'alet')) return false; s.tools[id]={q,dur:D.tq[q].dur}; G.stat('toolsBought'); G.xp(10+G.tPrice(id,q)/300); return true; };
G.tFixCost=id=>{const t=G.s.tools[id];return Math.round(G.tPrice(id,t.q)*.35*(1-t.dur/D.tq[t.q].dur)+5);};
G.fixTool=function(id){ const t=G.s.tools[id]; if(!t||t.dur>=D.tq[t.q].dur) return false; if(!G.spend(G.tFixCost(id),'bakım')) return false; t.dur=D.tq[t.q].dur; return true; };
G.buyPas=function(){ if(!G.spend(D.pasP,'alet')) return false; G.s.pas+=10; return true; };
/* bağlantı + alet uyumu: f hız çarpanı (0: olmaz), d saniyede hasar, risk bitişte */
G.jt=function(k,slot,P){ const W={f:.3,d:5}; if(k==='v'||k==='p'){ if(slot===P.t) return {f:k==='p'?.45:1,d:0,snap:k==='p'?.14:0}; if(slot==='kesici') return {f:.6,d:6}; if(slot==='el') return {f:0,need:P.t}; return W; }
  if(k==='k'){ if(slot==='el') return {f:1,d:0,risk:.08}; if(slot==='levye') return {f:1.5,d:1}; if(slot==='tornavida') return {f:1.2,d:0}; return W; }
  if(k==='s'){ if(slot==='pense') return {f:1,d:0}; if(slot==='el') return {f:1,d:0,risk:.25}; return W; }
  if(k==='y'){ if(slot==='isi') return {f:1,d:0}; if(slot==='levye') return {f:.8,d:0,crack:.35}; if(slot==='el') return {f:0,need:'isi'}; return {f:.3,d:6}; }
  if(k==='w'){ if(slot==='kesici') return {f:1,d:0}; return {f:0,need:'kesici'}; }
  if(k==='x'){ if(slot==='matkap') return {f:1,d:0}; if(slot==='levye') return {f:.5,d:10}; return {f:0,need:'matkap'}; }
  return W; };
G.joints=function(it,x){ const P=D.parts[x.type]; let r=(it.seed*31+x.id.length*7)%97; return [...P.j].map((k,i)=>{ r=(r*61+17+i*13)%97; return k==='v'&&r<it.rust*.85?'p':k; }); };
/* ---- 2.0 sıvılar, ceza, test ---- */
G.fine=function(n,v){ const s=G.s; v=Math.round(v); if(!(v>0)) return 0; const pay=Math.min(s.cash,v); if(pay) G.spend(pay,'ceza'); const rest=v-pay; if(rest>0){ let l=s.loans.find(x=>x.id==='ceza'); if(!l){ l={id:'ceza',n:'Belediye ceza borcu',left:0,p0:0,rate:.001,inst:0,every:5,due:s.day+5,late:0,cap:1e9}; s.loans.push(l);} l.left+=rest; l.p0=Math.max(l.p0,l.left); l.inst=Math.ceil(l.left/5); } G.stat('fines'); G.stat('fined',v); G.logit(`${n}: ${fmtTL(v)}`); G.on('toast',`${n}: ${fmtTL(v)}`); return v; };
G.fluids=it=>it.fl?Object.entries(it.fl).filter(([k,l])=>l>.05):[];
G.drainVal=(k,l)=>Math.round(D.fluids[k].p*l);
G.drain=function(id,k){ const it=G.s.items.find(i=>i.id===id); if(!it||!it.fl||!(it.fl[k]>.05)) return null; const l=it.fl[k],v=G.drainVal(k,l); if(v<0&&!G.spend(-v,'atık bertarafı')) return {e:'para'}; if(v>0) G.earn(v,'sıvı satışı'); it.fl[k]=0; G.stat('drained'); G.xp(3); return {l,v}; };
G.spillPart=function(it,x){ const k=D.fluidPart[x.type]; if(!k||!it.fl||!(it.fl[k]>.05)) return null; const l=it.fl[k],s=G.s; it.fl[k]=0; s.spill+=l; s.trash.push({id:G.uid(),k:'yag',x:900+G.rnd()*1600,y:700+G.rnd()*240}); G.stat('spills'); let fine=0; if(G.rnd()<.45+G.mess()/250) fine=G.fine('Sıvı sızıntısı cezası',90+l*10+s.lvl*35); return {k,l,fine}; };
G.faultOf=it=>({'Motor çalışmıyor':['motor'],'Şanzıman geçişleri sert':['sanziman'],'Elektrik kaçağı':['alternator','ecu','mars'],'Yakıt hattı tıkalı':['enjektor'],'Güç almıyor':['kart','emotor'],'Besleme arızası':['kart','pil'],'Kontak oksitlenmesi':['kart','ekran'],'Sargı arızası':['emotor']})[it.fault]||[];
G.okRoll=(it,slot,type,c)=>!G.faultOf(it).includes(type)&&G.rnd()<.2+c/100*.75;
G.testPart=function(id){ const p=G.s.parts.find(x=>x.id===id); if(!p||p.ts||!D.testable[p.type]) return null; const need=D.testable[p.type]==='obd'?'obd':'multimetre'; if(!G.hasT(need)) return {e:need}; p.ts=1; G.stat('tested'); G.xp(4); const t=G.s.tools[need]; t.dur=Math.max(0,t.dur-.5); return {ok:p.ok}; };
G.obdScan=function(id){ const it=G.s.items.find(i=>i.id===id); if(!it||it.obd||!G.hasT('obd')) return null; it.obd=1; G.stat('tested'); G.xp(6); const r=[]; G.slots(it).forEach(x=>{const pc=it.p[x.id]; if(pc&&D.testable[x.type]==='obd'){ if(pc.ok==null) pc.ok=G.okRoll(it,x.id,x.type,pc.c)?1:0; pc.ts=1; r.push([x.n,pc.ok]); }}); return r; };
G.revOk=p=>['motor','sanziman','emotor'].includes(p.type)&&!p.rev;
G.revCost=p=>Math.max(60,Math.round(G.slotBase(D.items[p.t],G.def(D.items[p.t]).sl.find(q=>q.id===p.slot))*.45*G.catI(D.items[p.t])));
G.revise=function(id,q){ const p=G.s.parts.find(x=>x.id===id); if(!p||!G.revOk(p)||!(G.s.build.tamir>0)||!G.best('anahtar')) return false; if(!G.spend(G.revCost(p),'revizyon')) return false; p.c=cl(Math.round(66+q*.3),40,98); p.ok=1; p.ts=1; p.rev=1; p.d=0; p.fx=1; delete p.cr; G.useTool('anahtar',3); G.stat('revised'); G.xp(30+Math.sqrt(G.partVal(p))/3); return true; };
G.prot=function(){ let r=0; D.equip.forEach(e=>{if(G.eq(e.id)) r+=e.pr;}); return Math.min(.85,r); };
G._oldRate=null;
G.wear=function(tool,n=1){ D.equip.forEach(e=>{const q=G.s.equip[e.id]; if(!q||q.dur<=0) return; if(e.id===tool||(e.tool&&(e.tool==='*'||e.tool.split(',').includes(tool)))){ q.dur=Math.max(0,q.dur-n); if(q.dur===0){G.logit(e.n+' bakıma ihtiyaç duyuyor.');G.on('toast',e.n+' yıprandı, bakım yaptır');} }}); };
G.buyEquip=function(id,fin){ const e=D.equip.find(x=>x.id===id),s=G.s; if(!e||s.equip[id]||s.lvl<e.lvl) return false;
  if(fin){ if(e.cost<5000||s.loans.length>=5||s.loans.some(l=>l.id==='eq_'+id)) return false; const dn=Math.round(e.cost*.2); if(!G.spend(dn,'ekipman')) return false; const left=Math.round((e.cost-dn)*1.06); s.loans.push({id:'eq_'+id,n:e.n+' finansmanı',left,p0:left,rate:.0008,inst:Math.ceil(left/12),every:5,due:s.day+5,late:0,cap:left*1.3}); }
  else if(!G.spend(e.cost,'ekipman')) return false;
  s.equip[id]={dur:e.dur}; G.xp(20+e.cost/400>400?400:20+e.cost/400); return true; };
G.useEq=function(id,n=1){ const e=D.equip.find(x=>x.id===id),q=G.s.equip[id]; if(!e||!q||q.dur<=0) return; if(q.dur<e.dur*.2&&G.rnd()<.04){ q.dur=0; G.logit(e.n+' arızalandı.'); G.on('toast',e.n+' arızalandı! Ekipman ekranından tamir ettir.'); return; } q.dur=Math.max(0,q.dur-n); if(!q.dur){ G.logit(e.n+' bakıma ihtiyaç duyuyor.'); G.on('toast',e.n+' yıprandı ve durdu. Bakım gerekiyor.'); } };
G.fixCost=id=>{const e=D.equip.find(x=>x.id===id);return Math.round(e.cost*.12*(1-G.s.equip[id].dur/e.dur)+5);};
G.fixEquip=function(id){ const e=D.equip.find(x=>x.id===id),q=G.s.equip[id]; if(!q||q.dur>=e.dur) return false; if(!G.spend(G.fixCost(id),'bakım')) return false; q.dur=e.dur; return true; };
G.buyTruck=function(){ const t=D.trucks[G.s.truck+1]; if(!t||G.s.lvl<t.lvl||!G.spend(t.cost,'ekipman')) return false; G.s.truck++; G.s.trk={km:D.trkKm[G.s.truck]||0,oil:0,dur:100}; return true; };
G.trk=()=>G.s.trk||(G.s.trk={km:184000,oil:0,dur:70});
G.trkOk=()=>G.trk().dur>0;
G.oilCost=()=>Math.round(220+110*G.s.truck);
G.trkFixCost=()=>Math.round((100-G.trk().dur)*(28+30*G.s.truck)*(G.trk().dur>0?1:1.3));
G.oilChange=function(){ const k=G.trk(); if(k.oil<500) return false; if(!G.spend(G.oilCost(),'bakım')) return false; k.oil=0; return true; };
G.fixTruck=function(){ const k=G.trk(); if(k.dur>=100) return false; if(!G.spend(G.trkFixCost(),'bakım')) return false; k.dur=100; return true; };
G.drive=function(i){ const k=G.trk(),km=D.regions[i].h*40*2; if(k.dur<=0) return null; k.km+=km; k.oil+=km; const late=k.oil>D.oilKm; k.dur=Math.max(0,k.dur-km/180*(late?2.2:1)*(G.s.truck<2?1.3:1)); if(k.dur<25&&G.rnd()<(25-k.dur)/90){ k.dur=0; const tow=Math.round(140+i*70); G.fine('Çekici ücreti',tow); G.logit('Kamyon yolda kaldı.'); G.on('toast',`Kamyon yolda arızalandı! Çekici ${fmtTL(tow)}. Tamir ettirene kadar kiralık araç kullanırsın.`); return 'ariza'; } if(late&&G.rnd()<.25) G.on('toast','Kamyonun yağ değişimi geçti, motor yıpranıyor.'); return 'ok'; };

/* ================= Binalar ================= */
G.bCost=id=>{const b=D.build[id],l=G.s.build[id]||0;return Math.round(b.cost*Math.pow(b.g,l-(b.lvl0||0))/10)*10;};
G.upBuild=function(id){ const b=D.build[id],l=G.s.build[id]||0; if(l>=b.max||!G.spend(G.bCost(id),'yatırım')) return false; G.s.build[id]=l+1; G.stat('invested',G.bCost(id)/b.g); G.xp(25+10*l); G.logit(`${b.n} seviye ${l+1} oldu.`); return true; };

/* ================= Bölgeler, satın alma, pazarlık ================= */
G.rareBonus=()=>{const c=G.s.coll;return (c['_klasik']?.1:0)+(c['_antika']?.1:0)+(c['_prototip']?.15:0)+(G.s.boost.rare>G.s.day?.25:0);};
G.pool=function(r,lv){ lv=lv||G.s.lvl; const lim=6200*Math.pow(1.42,lv-1),b=1+G.rareBonus(); return D.itemList.filter(t=>t.rg.includes(r)&&t.V<=lim*(t.rar>=2?2.4:1)).map(t=>[t,[10,4.2,1.1,.32,.09][t.rar]*(t.rar>=2?b:1)*(t.R&&t.f!=='retro'?1.4:1)*(['elek','beyaz'].includes(t.cat)?2.2:1)*(t.f==='car'&&D.itemList.length>200?.55:1)]); };
G.roll=function(p){ let S=p.reduce((a,x)=>a+x[1],0)*G.rnd(); for(const [t,w] of p){S-=w;if(S<=0) return t;} return p[0][0]; };
const SELL=['Emekli Nuri','Bakkal Saadet','Hurdacı Rasim','Öğretmen Filiz','Çiftçi Durmuş','Garajcı Sami','Ev sahibi Melahat','Kaptan Yakup','Usta Cevat','Komşu Nazlı','Tüccar Vedat','Memur Sevim'];
G.offer=function(r,tid){ const p=G.pool(r); const t=tid?D.items[tid]:G.roll(p.length?p:D.itemList.filter(t=>t.rg.includes(r)).sort((a,b)=>a.V-b.V).slice(0,3).map(t=>[t,1])); const it=G.make(t.id), base=G.dismVal(it)+(t.R?G.restVal({t:t.id,col:t.col},72)*(t.rar>=2?.13:.035):0); const ask=Math.max(15,Math.round(base*rr(.46,.82)/5)*5);
  return {id:G.uid(),it,ask,lim:Math.round(ask*rr(.68,.94)),pat:3,who:pick(SELL),mood:ri(0,2),exp:G.s.day+ri(2,5)}; };
G.fillRegion=function(i,full){ const o=G.s.regs.off; let a=(o[i]||[]).filter(x=>x.exp>G.s.day); const n=4+(i>0?1:0); while(a.length<n&&(full||G.rnd()<.75)) a.push(G.offer(i)); o[i]=a; G.s.regs.finds[i]=3; };
G.tripCost=i=>Math.round(D.regions[i].fuel*(1+.22*G.s.truck)*(G.trkOk()?1:1.6)*(1-.12*Math.min(4,G.staff('sofor'))));
G.tripH=i=>Math.max(1,D.regions[i].h-(G.staff('sofor')?1:0));
G.openRegion=function(i){ const r=D.regions[i]; if(G.s.regs.own.includes(i)||G.s.lvl<r.lvl||!G.spend(r.fee,'yatırım')) return false; G.s.regs.own.push(i); G.fillRegion(i,true); G.xp(40+i*25); return true; };
G.snowClosed=i=>G.s.wx===3&&[2,3,6,9].includes(i);
G.travel=function(i){ if(!G.s.regs.own.includes(i)||G.snowClosed(i)) return false; const c=G.tripCost(i); if(G.s.cash<c){ if(i===0) {/* mahalleye yürüyerek gidilir */} else return false; } else G.spend(c,'taşıma'); G.advance(G.tripH(i)); G.drive(i); G.stat('trips'); return true; };
G.haulCost=function(i,it){ const t=G.T(it),tr=D.trucks[G.s.truck]; let c=t.kg*tr.rate*(1+i*.12); if(t.kg>tr.kg) c=t.kg*.055*(1+i*.12)+60; if(t.kg>5000&&!G.eq('vinc')) c+=t.kg*.02; if(!G.trkOk()) c=c*1.7+80; return Math.round(c*(1-.1*Math.min(5,G.staff('sofor')))); };
G.inspect=function(it,lv){ if(it.k>=lv) return false; it.k=lv; G.stat('inspect'); G.xp(6+lv*4); if(lv>=2) G.wear('analiz'); return true; };
G.expertFee=it=>Math.max(40,Math.round(G.T(it).V*.025));
G.haggle=function(o,price){ price=Math.round(price); if(o.pat<=0) return {r:'final'}; if(price>=o.ask) return {r:'ok',p:o.ask}; if(price>=o.lim){ const save=o.ask-price; o.ask=price; o.deal=1; if(save>0){G.stat('haggle');G.stat('haggled',save);G.xp(8);} return {r:'ok',p:price}; }
  o.pat-=price<o.lim*.6?2:1; if(o.pat<=0){ o.pat=0; return {r:'final',p:o.ask}; } o.ask=Math.max(o.lim,Math.round((o.ask-(o.ask-o.lim)*rr(.18,.42))/5)*5); return {r:'counter',p:o.ask}; };
G.buy=function(r,oid){ const a=G.s.regs.off[r],o=a&&a.find(x=>x.id===oid); if(!o) return 'yok'; if(G.slotsUsed()>=G.slotsN()) return 'yer'; const h=G.haulCost(r,o.it); if(G.s.cash<o.ask+h) return 'para'; a.splice(a.indexOf(o),1); G.spend(o.ask,'hurda alımı'); G.spend(h,'taşıma'); o.it.paid=o.ask+h; if(G.T(o.it).kg>5000) G.useEq('vinc',2); G.gain(o.it); G.stat('bought'); G.xp(10+Math.sqrt(o.ask)/2); return 'ok'; };
G.gain=function(it){ const s=G.s,t=G.T(it); s.items.push(it); G.see(it.t); };
G.see=function(tid){ const s=G.s,t=D.items[tid]; if(!s.coll[tid]){ s.coll[tid]=s.day; if(t.rar>=2){ G.stat('rares'); if(t.rar>=4) G.stat('legends'); s.prestige+=t.rar*2; G.xp(60*t.rar); G.logit('Nadir keşif: '+t.n); G.on('rare',tid); } } };
G.pickFind=function(r){ const f=G.s.regs.finds; if(!(f[r]>0)) return null; f[r]--; const sc=1+r*1.6; const m=pick(['demir','celik','bakir','alu','plastik','pirinc']); const kg=Math.round(({demir:14,celik:12,bakir:1.5,alu:3.2,plastik:9,pirinc:1.8})[m]*sc*rr(.6,1.5)*10)/10; const o={};o[m]=kg; const lost=G.addMats(o); G.stat('finds'); G.xp(2); return {m,kg:kg-lost,lost}; };

/* ================= Söküm ================= */
G.blockers=(it,x)=>x.req.filter(r=>it.p[r]);
G.heavyFee=it=>Math.round(45+Math.sqrt(G.T(it).V)*.6);
G.lifter=()=>['lift','vinc','forklift','kaldirici'].find(G.eq);
G.canLift=x=>!D.parts[x.type].h||!!G.lifter();
G.removePart=function(itemId,slot,loss=0,mode='store'){ const s=G.s,it=s.items.find(i=>i.id===itemId); if(!it||!it.p[slot]||it.q) return {e:'yok'}; const t=G.T(it),x=G.slots(it).find(q=>q.id===slot); if(G.blockers(it,x).length) return {e:'engel'}; if(D.parts[x.type].h){ const u=G.lifter(); if(u) G.useEq(u); }
  const pc=it.p[slot],kg=Math.round(G.slotKg(t,x)*1000)/1000; const p={id:G.uid(),t:it.t,slot,type:x.type,n:x.n,c:cl(Math.round(pc.c-loss),3,100),d:it.dirt>25?1:0,kg,r:pc.r||0}; if(pc.cr) p.cr=1; if(D.testable[x.type]){ p.ok=pc.ok!=null?pc.ok:(G.okRoll(it,slot,x.type,p.c)?1:0); if(loss>20) p.ok=0; if(pc.ts) p.ts=1; }
  if(mode==='store'&&kg>G.free()) return {e:'dolu',p};
  delete it.p[slot]; let cash=0; const spill=G.spillPart(it,x);
  if(it.cashbox&&G.rnd()<.2){cash=it.cashbox; delete it.cashbox; G.earn(cash,'keşif');}
  G.stat('partsOut'); G.xp(4+Math.sqrt(G.slotBase(t,x))/5); if(p.r){G.stat('hiddenParts');G.xp(15);}
  if(mode==='store') s.parts.push(p); else if(mode==='sell'){ G.earn(G.partVal(p)*.75,'parça satışı'); G.stat('sales'); } else G.addMats(G.partMats(p));
  if(G.rnd()<.12) G.s.trash.length<10&&G.s.trash.push({id:G.uid(),k:'hurda',x:200+G.rnd()*2300,y:700+G.rnd()*250});
  return {ok:1,p,cash,spill}; };
G.shellHours=it=>cl(Math.round(G.T(it).kg/1500),1,8)*(G.eq('pres')?.5:1);
G.scrapShell=function(itemId){ const s=G.s,it=s.items.find(i=>i.id===itemId); if(!it||it.q||it.gal) return null; if(Object.keys(it.p).length) return {e:'dolu'}; const sh=G.shredOn(it); if(sh){ G.spend(G.shredCost(it),'elektrik'); G.useEq('parcalama',3); } if(G.eq('pres')) G.useEq('pres',2); const o=G.shellMats(it,sh),kg=Object.values(o).reduce((a,b)=>a+b,0); s.items.splice(s.items.indexOf(it),1); let sold=0; const f=G.free(); if(kg>f){ const ex=1-f/kg; const sell={}; for(const m in o){sell[m]=o[m]*ex;o[m]*=(1-ex);} sold=G.earn(G.matsWorth(sell)*.8,'malzeme satışı'); } G.addMats(o); if(it.cashbox){G.earn(it.cashbox,'keşif');} G.stat('shells'); G.xp(12+Math.sqrt(G.T(it).V)/4); G.wear('pres'); return {o,kg,sold,box:it.cashbox||0}; };
G.autoDismantle=function(itemId){ const it=G.s.items.find(i=>i.id===itemId); if(!it||it.q||!G.eq('otosokum')) return null; G.fluids(it).forEach(([k])=>G.drain(it.id,k)); let n=0,g=0,full=false; while(g++<60){ const x=G.slots(it).find(x=>it.p[x.id]&&!G.blockers(it,x).length); if(!x) break; const r=G.removePart(it.id,x.id,15); if(r.e){full=true;break;} n++; } G.wear('otosokum',4); G.advance(1); return {n,full}; };

/* ================= Parçalar ================= */
G.cleanCost=p=>Math.max(1,Math.round(2+Math.sqrt(p.kg)*.8));
G.cleanPart=function(id,q=1){ const p=G.s.parts.find(x=>x.id===id); if(!p||!p.d||!G.spend(G.cleanCost(p),'temizlik')) return false; p.d=0; if(q>.9) p.c=Math.min(100,p.c+2); G.stat('cleaned'); G.xp(4); return true; };
G.fixCap=()=>{const l=G.s.build.tamir||0;return l?Math.min(98,66+l*4):62;};
G.fixCostPart=function(p){ const c=G.fixCap(); if(p.c>=c) return 0; return Math.max(2,Math.round((G.partVal({...p,c})-G.partVal(p))*.46*(1-(G.s.build.tamir||0)*.03))); };
G.fixPart=function(id,q=1){ const p=G.s.parts.find(x=>x.id===id); if(!p) return false; const cap=G.fixCap(); if(p.c>=cap||!G.spend(G.fixCostPart(p),'tamir')) return false; p.c=Math.round(p.c+(cap-p.c)*cl(q,.45,1)); p.fx=1; G.stat('fixed'); G.xp(8+Math.sqrt(G.partVal(p))/5); return true; };
G.sellPart=function(id,f=1,cat){ const s=G.s,i=s.parts.findIndex(x=>x.id===id); if(i<0) return 0; const p=s.parts[i]; if(p.ad) G.adRemove(s.ads.find(a=>a.pid===id).id); const v=Math.round(G.partVal(p)*f); s.parts.splice(i,1); G.earn(v,cat||(p.fx?'tamirli parça':'parça satışı')); G.stat('sales'); const c=D.items[p.t].cat; s.mk.c[c]=Math.max(.6,s.mk.c[c]-Math.min(.012,v/ (900000*Math.pow(1.3,s.lvl)))); G.xp(1+Math.sqrt(v)/9); return v; };
G.scrapPart=function(id){ const s=G.s,i=s.parts.findIndex(x=>x.id===id); if(i<0) return null; const p=s.parts[i]; if(p.ad) G.adRemove(s.ads.find(a=>a.pid===id).id); s.parts.splice(i,1); const o=G.partMats(p); G.addMats(o); G.stat('scrapped'); G.xp(1); return o; };
G.sellMat=function(m,kg){ const s=G.s; kg=Math.min(kg,s.mats[m]||0); if(!(kg>0)) return 0; let v=G.matVal(m,kg); s.mats[m]=Math.max(0,s.mats[m]-kg); if(s.mats[m]<1e-6) s.mats[m]=0; const depth=2500*Math.pow(1.35,s.lvl)/D.mats[m].p; s.mk.m[m]=Math.max(.45,s.mk.m[m]*(1-Math.min(.18,kg/depth*.06))); let v_=v; if(G.eq('kantar')) G.useEq('kantar'); else { const sh=.05+G.rnd()*.07; v_=v*(1-sh); s.short=(s.short||0)+(v-v_); if(v-v_>=20) G.on('toast',`Alıcı tartıyı eksik gösterdi: ${fmtTL(v-v_)} kayıp. Kantar alırsan olmaz.`); } v=v_; G.earn(v,'malzeme satışı'); G.stat('sales'); G.stat('matSold',kg); G.xp(Math.sqrt(v)/8); return Math.round(v); };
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
G.rank=function(){ const w=G.worth(); if(!isFinite(w)) return G.s.rivals.length+1; return 1+G.s.rivals.filter(r=>r.w>w).length; };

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
    if(w.j==='mekanik'||w.j==='elektronik'){ const el=w.j==='elektronik'; const it=s.items.find(i=>i.auto&&!i.q&&!i.rs&&!i.gal&&((['elek','beyaz'].includes(G.T(i).cat))===el)); if(!it) continue; G.fluids(it).forEach(([k])=>G.drain(it.id,k)); w.acc=(w.acc||0)+e/2.6; let g=0; while(w.acc>=1&&g++<6){ w.acc--; const x=G.slots(it).find(x=>it.p[x.id]&&!G.blockers(it,x).length); if(!x){ G.scrapShell(it.id); break; } const r=G.removePart(it.id,x.id,ri(8,16)); if(r.e) break; w.w++; w.xp+=1; } }
    if(w.j==='restorator'){ const it=s.items.find(i=>i.rs&&i.rs.auto&&!i.q); if(!it) continue; w.acc=(w.acc||0)+e/7; if(w.acc>=1){ w.acc=0; const st=it.rs.st; if(st===2) G.bad(it).forEach(x=>{ if(!G.blockers(it,x).length) G.removePart(it.id,x.id,0,G.free()>G.slotKg(G.T(it),x)?'store':'sell'); else {it.p[x.id].c=40;} }); if(st===3) G.missing(it).forEach(x=>G.buyPart(it.id,x.id,'cikma')); G.doStage(it.id,ri(54,66)+w.sk*.16,true); w.w++; w.xp+=2; } }
    if(w.j==='satis'){ w.acc=(w.acc||0)+e*1.5; let g=0; while(w.acc>=1&&g++<12){ const p=s.parts.find(p=>p.sell); if(!p){w.acc=0;break;} w.acc--; G.sellPart(p.id,.96); w.w++; w.xp+=.3; } }
    if(w.j==='depocu'){ const p=s.parts.find(p=>p.c<24&&!p.keep&&!p.r); if(p){G.scrapPart(p.id);w.w++;w.xp+=.2;} }
  } };

