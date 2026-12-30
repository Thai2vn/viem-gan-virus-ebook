// Trang: lấy bản mới khi có mạng, dùng bản đã lưu khi mất mạng. Trang, ảnh: ưu tiên bản mới để không hiện lưu đồ cũ. Font: dùng bản đã lưu, đồng thời cập nhật ngầm.
var C='vgv',V='fcb86deb71',CORE=['./','style.css?v='+V,'app.js?v='+V,'fonts/bvp-r.woff2','fonts/bvp-b.woff2'];
self.addEventListener('install',function(e){e.waitUntil(caches.open(C).then(function(c){return c.addAll(CORE)}).then(function(){return self.skipWaiting()}))});
self.addEventListener('activate',function(e){e.waitUntil(caches.open(C).then(function(c){return c.keys().then(function(k){return Promise.all(k.filter(function(r){var s=new URL(r.url).search;return s.indexOf('?v=')===0&&s!=='?v='+V}).map(function(r){return c.delete(r)}))})}).then(function(){return self.clients.claim()}))});
function net(q,key){return fetch(q).then(function(n){if(n.ok&&n.status===200){var k=n.clone();caches.open(C).then(function(c){c.put(key,k)})}return n})}
self.addEventListener('fetch',function(e){var u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin||/\.epub$/.test(u.pathname))return;
 var key=u.search.indexOf('?v=')===0?u.href:u.origin+u.pathname;
 if(/\/fonts\//.test(u.pathname)||u.search.indexOf('?v=')===0){e.respondWith(caches.open(C).then(function(c){return c.match(key)}).then(function(r){var n=net(e.request,key);if(r){n.catch(function(){});return r}return n}));return}
 e.respondWith(net(e.request,key).catch(function(){return caches.open(C).then(function(c){return c.match(key).then(function(r){return r||(e.request.mode==='navigate'?c.match(new URL('./',location.href).href):Response.error())})})}))});
