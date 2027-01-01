var C='footacademy-v12',A=['./','index.html','foot.webmanifest','offline.html','ballon-192.png','ballon-512.png','ballon-masque.png','ballon-apple.png'];
self.addEventListener('install',function(e){e.waitUntil(caches.open(C).then(function(c){return Promise.all(A.map(function(u){return c.add(u).catch(function(){})}))}).then(function(){return self.skipWaiting()}))});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(x){return x!==C}).map(function(x){return caches.delete(x)}))}).then(function(){return self.clients.claim()}))});
self.addEventListener('fetch',function(e){var r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
if(r.mode==='navigate'){e.respondWith(fetch(r).then(function(x){if(x.ok){var y=x.clone();caches.open(C).then(function(c){c.put('index.html',y)})}return x}).catch(function(){return caches.match('index.html').then(function(m){return m||caches.match('offline.html')})}));return}
e.respondWith(caches.match(r).then(function(m){return m||fetch(r).then(function(x){var y=x.clone();caches.open(C).then(function(c){c.put(r,y)});return x})}))});
