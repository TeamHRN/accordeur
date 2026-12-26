/* Accordeur: garde l'application disponible hors ligne. Change VERSION à chaque mise à jour. */
var VERSION="accordeur-v45";
var CORE=["./","index.html","manifest.webmanifest","icon-192.png","icon-512.png","apple-touch-icon.png","logo.webp","intro.webp","intro.mp3","vexflow.js"];
self.addEventListener("install",function(e){e.waitUntil(caches.open(VERSION).then(function(c){return c.addAll(CORE);}).then(function(){return self.skipWaiting();}));});
self.addEventListener("activate",function(e){e.waitUntil(caches.keys().then(function(ks){return Promise.all(ks.filter(function(k){return k!==VERSION;}).map(function(k){return caches.delete(k);}));}).then(function(){return self.clients.claim();}));});
self.addEventListener("fetch",function(e){
  if(e.request.method!=="GET")return;
  e.respondWith(fetch(e.request).then(function(r){
    if(r&&(r.ok||r.type==="opaque")){var copy=r.clone();caches.open(VERSION).then(function(c){c.put(e.request,copy);}).catch(function(){});return r;}
    return caches.match(e.request,{ignoreSearch:true}).then(function(m){return m||r;});
  }).catch(function(){return caches.match(e.request,{ignoreSearch:true}).then(function(m){return m||caches.match("index.html");});}));
});
