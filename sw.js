const V='tongmon-pwa-v4';
const CORE=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png',
'fonts/BeVietnamPro-400-latin.woff2','fonts/BeVietnamPro-400-vietnamese.woff2','fonts/BeVietnamPro-500-latin.woff2','fonts/BeVietnamPro-500-vietnamese.woff2',
'fonts/BeVietnamPro-600-latin.woff2','fonts/BeVietnamPro-600-vietnamese.woff2','fonts/BeVietnamPro-800-latin.woff2','fonts/BeVietnamPro-800-vietnamese.woff2',
'fonts/PatrickHand-400-latin.woff2','fonts/PatrickHand-400-vietnamese.woff2'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>Promise.all(CORE.map(u=>c.add(new Request(u,{cache:'reload'}))))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
// Mở ngay từ bộ nhớ máy; âm thầm cập nhật bản mới ở nền.
self.addEventListener('fetch',e=>{
 const r=e.request;
 if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
 e.respondWith(caches.open(V).then(async c=>{
  const hit=await c.match(r,{ignoreSearch:true})||(r.mode==='navigate'?await c.match('index.html'):null);
  const net=fetch(r,{cache:'no-cache'}).then(res=>{if(res.ok)c.put(r,res.clone());return res}).catch(()=>null);
  if(hit){e.waitUntil(net);return hit}
  return (await net)||Response.error();
 }));
});
