const C='softstart-901630ed09',F=["./", "index.html", "app.css", "moves.js", "app.js", "icon-180.png", "manifest.webmanifest"];
addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(f=>new Request(f,{cache:'reload'})))).then(()=>skipWaiting())));
// versions 1-4 can't refresh themselves, so this does it for them
const OLD=["softstart-982b715fff", "softstart-c064f6d600", "softstart-cc395815dc", "softstart-cf6f30c3f6"];
// other apps share this address, so only ever clear our own old caches
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('softstart-')&&x!==C).map(x=>caches.delete(x))).then(()=>k.some(x=>OLD.includes(x)))).then(async o=>{await clients.claim();if(o)for(const w of await clients.matchAll({type:'window'}))w.navigate(w.url).catch(()=>{})})));
addEventListener('fetch',e=>{if(e.request.method==='GET'&&e.request.url.startsWith(registration.scope))e.respondWith(caches.open(C).then(c=>c.match(e.request,{ignoreSearch:true})).then(r=>r||fetch(e.request)))});
