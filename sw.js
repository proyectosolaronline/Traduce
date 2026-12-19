var C="mivoz-v10",F=["./","index.html","menores.html","manifest-menores.webmanifest","manifest.webmanifest","icon-192.png","icon-512.png"];
self.addEventListener("install",function(e){e.waitUntil(caches.open(C).then(function(c){return c.addAll(F)}));self.skipWaiting()});
self.addEventListener("activate",function(e){e.waitUntil(self.clients.claim())});
self.addEventListener("fetch",function(e){
  if(e.request.method!=="GET"||new URL(e.request.url).origin!==location.origin)return;
  if(e.request.url.indexOf("upd=")>-1){var q=new URL(e.request.url);q.search="";e.respondWith(fetch(e.request,{cache:"no-store"}).then(function(r){if(r.ok){var k=r.clone();caches.open(C).then(function(c){c.put(q.href,k)})}return r}));return}
  e.respondWith(caches.open(C).then(function(c){
    return c.match(e.request,{ignoreSearch:true}).then(function(hit){
      var red=fetch(e.request).then(function(r){if(r.ok)c.put(e.request,r.clone());return r});
      if(hit){e.waitUntil(red.catch(function(){}));return hit}
      return red;
    });
  }));
});
