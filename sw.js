const CACHE='chronos-v1.4.0';const ASSETS=['./','./index.html','./style.css?v=1.4.0','./content.js?v=1.4.0','./app.js?v=1.4.0','./manifest.webmanifest','./icon-192.png','./icon-512.png','./hero.jpg','./period-1.jpg','./period-2.jpg','./period-3.jpg','./period-4.jpg','./period-5.jpg','./period-6.jpg','./period-7.jpg','./period-8.jpg','./period-9.jpg','./period-10.jpg','./period-11.jpg','./period-12.jpg'];
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(ASSETS.map(url=>new Request(url,{cache:"reload"})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('chronos-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',event=>{const url=new URL(event.request.url);if(event.request.method!=='GET'||url.origin!==self.location.origin)return;
if(event.request.mode==='navigate'){event.respondWith(fetch(event.request,{cache:'no-store'}).catch(()=>caches.match('./index.html')));return;}
if(/\.(js|css)$/.test(url.pathname)){event.respondWith(caches.match(event.request).then(hit=>hit||fetch(event.request,{cache:'no-store'})));return;}
event.respondWith(caches.match(event.request).then(hit=>hit||fetch(event.request)));});
