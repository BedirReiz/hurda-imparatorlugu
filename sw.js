/* Çevrimdışı çalışma: ilk açılışta bütün dosyalar saklanır */
const V='hurda-v6';
const FILES=['./','index.html','manifest.webmanifest','css/style.css','js/data.js','js/slots.js','js/core.js','js/core2.js','js/art.js','js/scene.js','js/audio.js','js/stage.js','js/ui.js','js/main.js','js/ui2.js','icons/icon-180.png','icons/icon-192.png','icons/icon-512.png','icons/icon-maskable.png',...['500','600','700'].flatMap(w=>[`fonts/bc-latin-${w}.woff2`,`fonts/bc-latin-ext-${w}.woff2`])];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('hurda-')&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request).catch(()=>e.request.mode==='navigate'?caches.match('index.html'):Response.error())));});
