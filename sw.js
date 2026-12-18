var C="mivoz-v7",F=["./","index.html","menores.html","manifest-menores.webmanifest","manifest.webmanifest","icon-192.png","icon-512.png"];
self.addEventListener("install",function(e){e.waitUntil(caches.open(C).then(function(c){return c.addAll(F)}));self.skipWaiting()});
self.addEventListener("activate",function(e){e.waitUntil(self.clients.claim())});
self.addEventListener("fetch",function(e){
  if(e.request.method!=="GET"||new URL(e.request.url).origin!==location.origin)return;
  e.respondWith(caches.open(C).then(function(c){
    return c.match(e.request,{ignoreSearch:true}).then(function(hit){
      var red=fetch(e.request).then(function(r){if(r.ok)c.put(e.request,r.clone());return r});
      if(hit){e.waitUntil(red.catch(function(){}));return hit}
      return red;
    });
  }));
});
