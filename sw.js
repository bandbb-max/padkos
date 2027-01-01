// Everything is saved on the phone on first visit. Bump V on every release so phones fetch the new files.
const V='padkos-5';
const FILES=['./','index.html','game.js','puzzles.js','words.js','facts.js','manifest.webmanifest','icon-192.png','icon-512.png',...['earth','ocean','sa','tech','books','ent','history','sport','world','potter'].map(p=>`packs/${p}.js`)];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('padkos-')&&x!==V&&x!=='padkos-fonts').map(x=>caches.delete(x)))).then(()=>clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;const u=new URL(e.request.url);
  if(u.origin===location.origin)e.respondWith(caches.match(e.request,{ignoreSearch:true,cacheName:V}).then(r=>r||fetch(e.request)));
  else if(/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname))e.respondWith(caches.open('padkos-fonts').then(async c=>{const r=await c.match(e.request);if(r)return r;const n=await fetch(e.request);c.put(e.request,n.clone());return n}))});
