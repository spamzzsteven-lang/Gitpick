const CACHE='gitpick-shell-v3';
const SHELL=['./index.html','./styles.css','./app.js','./manifest.json','./icon.svg'];
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(SHELL)).then(()=>self.skipWaiting())));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',event=>{const request=event.request,url=new URL(request.url);if(request.method!=='GET')return;if(url.hostname==='api.github.com'){event.respondWith(fetch(request));return}if(url.origin===self.location.origin&&SHELL.some(path=>new URL(path,self.location.href).pathname===url.pathname)){event.respondWith(caches.match(request).then(cached=>cached||fetch(request)));return} });
