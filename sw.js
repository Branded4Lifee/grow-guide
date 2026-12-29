// Raise V whenever any file changes, so phones download the new version.
const V="gg-2", F=["./","index.html","style.css","coach.js","strains.js","guides.js","pictures.js","photo.js","app.js","strains-db.txt","manifest.webmanifest","icon.svg","icon-192.png","icon-512.png"];
addEventListener("install",e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F.map(u=>new Request(u,{cache:"reload"})))).then(()=>skipWaiting())));
addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith("gg-")&&x!==V).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener("fetch",e=>{if(e.request.method!=="GET"||new URL(e.request.url).origin!==location.origin)return;e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request)))});
