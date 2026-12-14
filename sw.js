/* 한 번 열면 인터넷 없이도 열리도록 파일을 iPad에 보관합니다 */
const V='ulnol-v4';
const FILES=['./','index.html','manifest.json','icon-180.png','icon-512.png','js/art.js','js/illus.js','js/illus2.js','js/bank.js','js/sheet.js','js/core.js','js/parts.js','js/screens.js','js/missions.js'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!==V).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request).then(res=>{const c=res.clone();caches.open(V).then(x=>x.put(e.request,c));return res;})))});
