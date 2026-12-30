// internetsiz çalışma
const C='calisma-v1', FB='https://www.gstatic.com/firebasejs/10.12.2/firebase-';
const FILES=['./','manifest.json','icon-192.png','icon-512.png',FB+'app.js',FB+'auth.js',FB+'firestore.js'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)));self.skipWaiting()});
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
self.addEventListener('fetch',e=>{
  const r=e.request,u=new URL(r.url),lib=u.href.startsWith(FB);
  if(r.method!=='GET'||(u.origin!==location.origin&&!lib))return;
  const key=r.mode==='navigate'?'./':r;
  const net=()=>fetch(r).then(res=>{if(res.ok){const copy=res.clone();caches.open(C).then(c=>c.put(key,copy))}return res});
  const old=()=>caches.match(key);
  // kütüphane: önce kayıtlı kopya; uygulama: önce internet, yoksa kayıtlı kopya
  e.respondWith(lib?old().then(x=>x||net()):net().catch(old));
});
