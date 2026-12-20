"""Tarayıcı testleri: gerçek dokunma olaylarıyla (CDP). python3 test/e2e.py"""
from playwright.sync_api import sync_playwright
import subprocess,time,sys,math
sv=subprocess.Popen(['python3','-m','http.server','8123','--directory','/home/claude/hurda'],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(1)
ok=bad=0;errs=[]
def T(n,c):
    global ok,bad
    if c: ok+=1
    else: bad+=1;print('  HATA:',n)
try:
  with sync_playwright() as p:
    b=p.chromium.launch();x=b.new_context(viewport={'width':390,'height':844},device_scale_factor=2,has_touch=True,is_mobile=True);pg=x.new_page()
    pg.on('console',lambda m:errs.append(m.text) if m.type=='error' else None);pg.on('pageerror',lambda e:errs.append(str(e)))
    pg.goto('http://localhost:8123/');pg.wait_for_timeout(2500);cdp=x.new_cdp_session(pg);E=pg.evaluate
    def touch(t,X=None,Y=None): cdp.send('Input.dispatchTouchEvent',{'type':t,'touchPoints':[] if X is None else [{'x':X,'y':Y}]})
    def sh(n): pg.screenshot(path=f'/tmp/e_{n}.png')
    def tap(sel): pg.locator(sel).first.tap();pg.wait_for_timeout(350)
    tap('[data-a=introGo]'); T('açılış kaydı',E("!!localStorage.getItem('hurda_imp_v1')"))
    # --- dokunmatik söküm (araç sabit: eksik parça yok)
    E("G.s.items[0]=Object.assign(G.make('anvera_kent',{cond:55,miss:0}),{k:1});UI.render()")
    tap('.hint [data-a=dis]');T('söküm sahnesi',E("!!Stage.cur&&!!Stage.cur.it"))
    def bolts(): return E("""()=>{const m=Stage.cur,W=innerWidth;return m.bolts.filter(b=>b.p<1).map(b=>[(b.x-m.cam.x)*m.cam.s+W/2,(b.y-m.cam.y)*m.cam.s+m.cam.ay])}""")
    def strip(slot,tool):
        pg.locator(f'[data-a=dsPick][data-v={slot}]').scroll_into_view_if_needed();tap(f'[data-a=dsPick][data-v={slot}]');pg.wait_for_timeout(700)
        if E("!Stage.cur.safe"): tap('[data-a=dsSafe]')
        tap(f'[data-a=dsTool][data-v={tool}]')
        for _ in range(12):
            B=bolts()
            if not B: break
            X,Y=B[0];touch('touchStart',X,Y)
            for i in range(26):
                a=i*.9;touch('touchMove',X+math.cos(a)*22,Y+math.sin(a)*22);pg.wait_for_timeout(16)
                if len(bolts())<len(B): break
            touch('touchEnd');pg.wait_for_timeout(60)
        T('bağlantılar çözüldü '+slot,E('Stage.cur.loose'))
        if E('!Stage.cur.lift'): tap('[data-a=dsLift]')
        n=E('G.s.parts.length');touch('touchStart',195,380)
        for i in range(10): touch('touchMove',195+i*16,380-i*8);pg.wait_for_timeout(16)
        if slot=='kaput': sh('sokum')
        touch('touchEnd');pg.wait_for_timeout(900);T('parça çıktı '+slot,E('G.s.parts.length')==n+1)
    strip('kaput','anahtar');strip('kapi1','anahtar');strip('far','tornavida');sh('sokum2')
    T('engelli parça uyarısı',E("(()=>{Stage.cur.pick('motor');return Stage.cur.sel===null})()"))
    strip('radyator','anahtar');strip('aku','anahtar');strip('motor','anahtar');sh('sokum3');pg.reload();pg.wait_for_timeout(2200);T('yenilemeden sonra ilerleme korunur',E('G.s.parts.length')==6)
    # --- satış
    tap('[data-a=nav][data-v=market]');sh('pazar');c=E('G.s.cash');tap('[data-a=part]');v=E('G.partVal(G.s.parts.slice().sort((a,b)=>G.partVal(b)-G.partVal(a))[0])');tap('[data-a=psell]');T('satış parası',E('G.s.cash')>=c+v)
    # --- keşif, inceleme, satın alma
    E('G.s.cash=40000');tap('[data-a=nav][data-v=find]');tap('[data-a=travel][data-v="1"]');pg.wait_for_timeout(600);sh('bolge');tap('[data-a=offer]');tap('#sheet [data-a=insp]');pg.wait_for_timeout(400);sh('fener')
    E('Stage.cur.f=4');tap('[data-a=stFin]');pg.wait_for_timeout(500);T('inceleme bilgi açtı',E('G.s.regs.off[1][0].it.k')==1);sh('teklif');n=E('G.s.items.length');pg.locator('[data-a=buy]').scroll_into_view_if_needed();tap('[data-a=buy]');T('satın alındı',E('G.s.items.length')==n+1);tap('[data-a=stageBack]')
    E("document.querySelector('#rare').classList.remove('open')")
    # --- restorasyon: bütün aşamalar
    E("G.s.build.resto=1;G.s.build.depo=5;G.s.cash=60000");E("window.RID=G.s.items.find(i=>G.T(i).f==='car').id");E("UI.A.rstart(String(RID))");pg.wait_for_timeout(500)
    def nxt(): pg.wait_for_timeout(900);T('aşama paneli',pg.locator('#sheet.open [data-a=rest]').count()>0);tap('#sheet [data-a=rest]');pg.wait_for_timeout(500)
    E('Stage.cur.f=5');tap('[data-a=stFin]');nxt();sh('r1')
    def scrub():
        g=E("(()=>{const m=Stage.cur;return [m.x,m.y,m.w,m.h]})()")
        y=g[1]
        while y<g[1]+g[3]:
            touch('touchStart',max(4,g[0]),y)
            for i in range(1,15): touch('touchMove',max(4,min(386,g[0]+g[2]*i/14)),y);pg.wait_for_timeout(6)
            touch('touchEnd');y+=13
            if E('!Stage.cur||Stage.cur.done'): return
    def dents():
        for _ in range(30):
            d=E("(()=>{const m=Stage.cur;return m&&m.ham})()")
            if not d: return
    scrub();sh('r1b')
    if E('!!Stage.cur&&!Stage.cur.done'): tap('[data-a=stFin]')
    T('temizlik',E("G.s.items.find(i=>i.id===RID).rs.st")==2);nxt()
    if E('!!Stage.cur'):
        sh('r2');E("""()=>{const it=G.s.items.find(i=>i.id===RID);let g=0;while(G.bad(it).length&&g++<80){const go=x=>{const b=G.blockers(it,x);if(b.length)go(G.slots(it).find(q=>q.id===b[0]));else G.removePart(it.id,x.id)};go(G.bad(it)[0])}UI.A.stageBack();UI.A.rest(String(RID))}""");pg.wait_for_timeout(500)
    nxt();sh('r3')
    if pg.locator('[data-a=supAll][data-v=cikma]').count(): tap('[data-a=supAll][data-v=cikma]')
    tap('[data-a=supOk]');nxt();sh('r4')
    for _ in range(6): tap('[data-a=stTap]');pg.wait_for_timeout(500)
    nxt();E("""()=>{const m=Stage.cur;for(let k=0;k<60;k++){for(let x=0;x<=1;x+=.04)for(let y=.1;y<1;y+=.06){if(k<4){m.down(m.x+x*m.w,m.y+y*m.h);m.up();}}}}""");sh('r5');scrub()
    if E('!!Stage.cur&&!Stage.cur.done'): tap('[data-a=stFin]')
    T('gövde',E("G.s.items.find(i=>i.id===RID).rs.st")==6);nxt();sh('r6');tap('[data-a=pcol]:nth-child(6)');tap('[data-a=pgo]');pg.wait_for_timeout(400);scrub();sh('r6b')
    if E('!!Stage.cur&&!Stage.cur.done'): scrub()
    if E('!!Stage.cur&&!Stage.cur.done'): tap('[data-a=stFin]')
    nxt();sh('r7');pg.wait_for_timeout(10500);nxt();sh('r8');tap('[data-a=qgo]');pg.wait_for_timeout(2600);sh('r9');T('restorasyon bitti',E("G.s.items.find(i=>i.id===RID).q")>30)
    tap('[data-a=doneGo][data-v^=mod]');pg.wait_for_timeout(700);sh('mod');E("UI.A.setM(RID+':rim:2')");T('jant takıldı',E("G.s.items.find(i=>i.id===RID).mod.rim")==2);E("UI.A.close()")
    # --- artırma, depo
    E("G.newAuctions();G.s.build.park=6;UI.A.auc(String(G.s.auc[0].id))");pg.wait_for_timeout(900);tap('[data-a=aucBid]');pg.wait_for_timeout(1200);sh('artirma');T('teklif verildi',E("Stage.cur.L.log.some(l=>l[0]==='Sen')"));E("Stage.cur.L.over=1");E("Stage.ui()");tap('[data-a=aucEnd]')
    E("UI.A.buyU(String(G.s.units[0].id))");pg.wait_for_timeout(1500);sh('depo0');P=E('[Stage.cur.pos[0].x,Stage.cur.pos[0].y-20]');pg.touchscreen.tap(*P);pg.wait_for_timeout(900);sh('depo');T('kutu açıldı',E('G.s.myUnits[0].c[0].open')==1);E("UI.hideSheet();Stage.close()")
    E("document.querySelector('#rare').classList.remove('open')")
    # --- bütün ekranlar hatasız ve taşmasız
    E("G.s.lvl=24;G.s.cash=5e7;Object.keys(D.build).forEach(b=>G.s.build[b]=7);['ayirma','plastik'].forEach(f=>G.buildFact(f));for(let i=0;i<5;i++){G.newCands();G.hire(G.s.cands[0].id)};G.newCands();G.openBranch(0,'tamir');for(const m in G.s.mats)G.s.mats[m]=500;const q=G.make('demra_imparator',{});q.q=93;q.mod={acc:{}};G.s.items.push(q);G.toGallery(q.id);G.advance(24);G.s.evq=[]")
    for s,ts in {'yard':[''],'find':['reg','auc','unit'],'work':['sok','res','mod','eq'],'market':['part','mat','car','ord'],'comp':['menu','fin','wrk','fac','bra','con','rank','col','ach','log','set']}.items():
        for t in ts:
            E("([s,t])=>UI.A.go(t?s+':'+t:s)",[s,t]);pg.wait_for_timeout(450);T(f'taşma yok {s}:{t}',E("document.documentElement.scrollWidth<=innerWidth&&document.querySelector('#view').scrollWidth<=innerWidth+1"));sh(f'v_{s}_{t}')
            dead=E("[...document.querySelectorAll('[data-a]')].filter(b=>!UI.A[b.dataset.a]).map(b=>b.dataset.a)");T(f'işlevsiz buton yok {s}:{t} {dead}',not dead)
            small=E("[...document.querySelectorAll('#view button:not(:disabled)')].filter(b=>{const r=b.getBoundingClientRect();return r.width&&(r.height<33||r.width<33)}).length");T(f'dokunma hedefi {s}:{t}',small==0)
    E("UI.rare('haznedar_38')");pg.wait_for_timeout(1100);sh('nadir');E("UI.A.rareX()")
    E("G.s.evq=['coll'];UI.event()");pg.wait_for_timeout(400);sh('olay');E("UI.A.ev('coll:1')");E('UI.A.close()')
    # --- çevrimdışı ilerleme arayüzü
    E("UI.A.go('comp:set')");pg.wait_for_timeout(300);tap('[data-a=sett][data-v=offFactory]');T('ayar açıldı',E('G.s.set.offFactory')==1);E("G.s.lastSeen-=5*3600000;localStorage.setItem(G.SAVE,G.pack());G.noStamp=1;G.store={getItem:()=>null,setItem(){}}");pg.reload();pg.wait_for_timeout(2500);sh('offline');T('çevrimdışı rapor',pg.locator('#shH h2').inner_text()=='Sen yokken');tap('#sheet [data-a=close]');pg.reload();pg.wait_for_timeout(2000);T('iki kez rapor yok',pg.locator('#sheet.open').count()==0)
    # --- internetsiz
    pg.wait_for_timeout(1500);sv.kill();x.set_offline(True);pg.reload();pg.wait_for_timeout(2500);T('internetsiz açılır',E('!!G.s&&G.s.lvl>=24'));E("UI.A.nav('yard')");pg.wait_for_timeout(600);sh('yard');T('yazı tipi internetsiz',E("document.fonts.check('700 20px \"Barlow Condensed\"')"));x.set_offline(False)
    # --- ekran boyları
    sv=subprocess.Popen(['python3','-m','http.server','8123','--directory','/home/claude/hurda'],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(1)
    for w,h,n in [(320,568,'se1'),(375,667,'se'),(430,932,'max'),(844,390,'yatay'),(820,1180,'ipad'),(1180,820,'ipady'),(360,740,'android')]:
        pg.set_viewport_size({'width':w,'height':h});pg.wait_for_timeout(700);E("UI.A.nav('yard')");pg.wait_for_timeout(500);sh('z_'+n);T('taşma '+n,E("document.documentElement.scrollWidth<=innerWidth"));E("UI.hideSheet();Stage.dismantle(G.s.items.find(i=>!i.q&&!i.rs&&Object.keys(i.p).length)||G.gain(G.make('korvan_lir'))||G.s.items.at(-1))");pg.wait_for_timeout(700);sh('d_'+n)
        T('aletler görünür '+n,E("(()=>{const r=document.querySelector('.tools').getBoundingClientRect();return r.bottom<=innerHeight+1&&r.right<=innerWidth+1})()"));E('Stage.close()')
    # --- hız
    pg.set_viewport_size({'width':390,'height':844});pg.wait_for_timeout(600)
    for n,js in [('hurdalık',"UI.A.nav('yard')"),('söküm',"Stage.dismantle(G.s.items.find(i=>!i.q&&!i.rs&&Object.keys(i.p).length))")]:
        E(js);pg.wait_for_timeout(900);r=E("""()=>{const a=[];for(let i=0;i<60;i++){const t=performance.now();if(Stage.cur)Stage.frame(.016,i*.016);else UI.Yard.frame(.016,i*.016);a.push(performance.now()-t);}a.sort((x,y)=>x-y);return [a[30],a[57]]}""");print(f'  {n}: kare çizim komutu ort. {r[0]:.1f} ms, en kötü {r[1]:.1f} ms');T('hız '+n,r[0]<12)
    T('konsol hatası yok',not errs);print(*errs[:8],sep='\n');b.close()
finally: sv.kill()
print(f'TARAYICI: {ok} başarılı, {bad} başarısız');sys.exit(1 if bad else 0)
