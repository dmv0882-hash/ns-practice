/* Lessons that were opened once also open without internet. */
const C='training-ea3935fe';
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('training-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin||e.request.headers.has('range'))return;
 const keep=r=>{if(r.ok&&r.status===200){const c=r.clone();caches.open(C).then(k=>k.put(e.request,c)).catch(()=>{});}return r;};
 if(/\/(m|d)\//.test(u.pathname))e.respondWith(caches.match(e.request).then(h=>h||fetch(e.request).then(keep)));
 else if(e.request.mode==='navigate'&&/\/(index\.html)?$/.test(u.pathname))e.respondWith(fetch(e.request).then(keep).catch(()=>caches.match(e.request)));});
