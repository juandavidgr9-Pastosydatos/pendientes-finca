// Guarda la app en el teléfono para que abra sin señal.
const V='pf-v4',APP=['./','index.html','manifest.webmanifest','potreros.json','lib/leaflet.js','lib/leaflet.css','lib/exifr.js','lib/jspdf.js','icon-192.png','icon-512.png','apple-touch-icon.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(APP)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V&&x!=='teselas').map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);if(e.request.method!=='GET')return;
  if(u.hostname==='server.arcgisonline.com'){ // mapa satelital: primero lo guardado
    e.respondWith(caches.open('teselas').then(async c=>{const h=await c.match(e.request.url);if(h)return h;try{const r=await fetch(e.request.url,{mode:'cors'});if(r.ok)c.put(e.request.url,r.clone());return r}catch(x){return new Response('',{status:504})}}));return}
  if(u.origin!==location.origin)return;
  // la app: muestra lo guardado y se actualiza por detrás cuando hay señal
  e.respondWith(caches.open(V).then(async c=>{const h=await c.match(e.request,{ignoreSearch:true});const red=fetch(e.request).then(r=>{if(r.ok)c.put(e.request,r.clone());return r}).catch(()=>h);return h||red}));
});
