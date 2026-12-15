const C='shot-cashier-v2';
const A=['./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
self.addEventListener('install',e=>{
  e.waitUntil(caches.open(C).then(c=>Promise.all(A.map(u=>c.add(u).catch(()=>null)))).then(()=>self.skipWaiting()));
});
self.addEventListener('activate',e=>{
  e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()));
});
self.addEventListener('fetch',e=>{
  const r=e.request;
  if(r.method!=='GET') return;
  const u=new URL(r.url);
  if(u.origin!==location.origin) return;
  e.respondWith(
    caches.match(r,{ignoreSearch:true}).then(hit=>{
      if(hit) return hit;
      return fetch(r).then(resp=>{
        if(resp&&resp.ok){ const cp=resp.clone(); caches.open(C).then(c=>c.put(r,cp)); }
        return resp;
      }).catch(()=>caches.match('./index.html'));
    })
  );
});
