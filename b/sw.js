// Stranica radi i bez interneta. Ovdje se sprema samo prazna stranica, nikad podaci.
const C='blagoslov-b1';
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(['./','index.html','manifest.webmanifest'])).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
// Prvo svjeza stranica s mreze; ako je nema za 3 sekunde, spremljena.
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
 const mreza=fetch(e.request).then(async r=>{if(r.ok){const c=await caches.open(C);await c.put(e.request,r.clone())}return r});e.waitUntil(mreza.catch(()=>{}));
 const iz=()=>caches.open(C).then(c=>c.match(e.request,{ignoreSearch:true}));
 e.respondWith(Promise.race([mreza,new Promise((_,x)=>setTimeout(()=>x(1),3000))]).catch(async()=>await iz()||mreza))});
