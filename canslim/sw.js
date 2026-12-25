const version='canslim-gh-shell-v1';
const url=p=>new URL(p,self.registration.scope).href;
const assets=['./','theme.css','mobile.css','app.js','research.js','chart.js','icons.js','manifest.webmanifest','icon-192.png','icon-512.png','mask-512.png'].map(url);
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const cache=await caches.open(version);
 await Promise.all(assets.map(async key=>{
   const response=await fetch(key,{cache:'reload',credentials:'same-origin'});
   if(!response.ok||response.redirected||(key!==url('./')&&response.headers.get('Content-Type')?.includes('text/html')))throw Error('Unavailable asset');
   await cache.put(key,response);
 }));
 await self.skipWaiting();
})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 for(const key of await caches.keys())if(key.startsWith('canslim-gh-shell-')&&key!==version)await caches.delete(key);
 await self.clients.claim();
})()));
self.addEventListener('fetch',e=>{
 const u=new URL(e.request.url);
 if(e.request.method!=='GET'||u.origin!==location.origin||u.search)return;
 const key=u.href;
 if(!assets.includes(key))return;
 e.respondWith(fetch(e.request).catch(async()=>{
   const c=await caches.open(version);
   return (await c.match(key))||Response.error();
 }));
});
