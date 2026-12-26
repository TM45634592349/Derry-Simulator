// Derry Simulator: keeps a copy of the game on the device so solo play works with no signal.
// Online, the newest upload always wins; the saved copy is only used when the network can't answer.
// It never needs changing when a new version of the game goes up.
const C='derry-sim-1',PAGE='./',FILES=['manifest.webmanifest','icon-192.png','icon-512.png','icon-round-512.png','peerjs.min.js'];
const at=u=>new URL(u,self.registration.scope).href;
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(async c=>{
  await c.add(new Request(at(PAGE),{cache:'no-cache'}));
  await Promise.all(FILES.map(f=>c.add(new Request(at(f),{cache:'no-cache'})).catch(()=>{})));}));});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('derry-sim-')&&n!==C).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET')return;
  const u=q.url.split(/[?#]/)[0],page=u===at(PAGE)||u===at('index.html');
  if(!page&&!FILES.some(f=>at(f)===u))return; // anything else, co-op included, goes straight to the network
  const key=page?at(PAGE):u;
  const net=fetch(key,{cache:'no-cache'}).then(r=>{if(r.ok&&!r.redirected){const k=r.clone();e.waitUntil(caches.open(C).then(c=>c.put(key,k)).catch(()=>{}));}return r;});
  e.waitUntil(net.catch(()=>{}));
  e.respondWith((async()=>{const old=await caches.match(key,{cacheName:C});if(!old)return net;
    const slow=new Promise(ok=>setTimeout(ok,4000)),r=await Promise.race([net.catch(()=>null),slow]);
    return r&&r.ok?r:old;})());});
