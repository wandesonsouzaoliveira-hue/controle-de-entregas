const CACHE="zess-entregas-pwa-v20";
const FILES=["./zess-entregas.html","./zess-entregas-manifest.json","./zess-entregas-icon.svg"];
self.addEventListener("install",event=>event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener("activate",event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(key=>key.startsWith("zess-entregas-pwa-")&&key!==CACHE).map(key=>caches.delete(key)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",event=>{
  const request=event.request;
  if(request.method!=="GET"||new URL(request.url).origin!==self.location.origin)return;
  if(request.mode==="navigate"){
    event.respondWith(fetch(request).then(response=>{
      if(response.ok){const copy=response.clone();caches.open(CACHE).then(cache=>cache.put("./zess-entregas.html",copy));}
      return response;
    }).catch(()=>caches.match("./zess-entregas.html")));
    return;
  }
  event.respondWith(caches.match(request).then(cached=>cached||fetch(request)));
});