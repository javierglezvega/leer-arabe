/* Guarda la app en el dispositivo para usarla sin conexión.
   Si cambias cualquier archivo, cambia también VERSION: así los móviles descargan lo nuevo. */
const VERSION='leer-arabe-a2a05c87dd';
const BASE=["./", "fuentes/naskh.woff2", "fuentes/readex-latin-ext.woff2", "fuentes/readex-latin.woff2", "iconos/apple-180.png", "iconos/icono-192.png", "iconos/icono-512.png", "iconos/icono-maskable-512.png", "index.html", "manifest.webmanifest", "palabras.json"];
const AUDIO=["audio/campana.mp3", "audio/palabras-1.mp3", "audio/palabras-10.mp3", "audio/palabras-11.mp3", "audio/palabras-12.mp3", "audio/palabras-13.mp3", "audio/palabras-14.mp3", "audio/palabras-15.mp3", "audio/palabras-16.mp3", "audio/palabras-17.mp3", "audio/palabras-18.mp3", "audio/palabras-19.mp3", "audio/palabras-2.mp3", "audio/palabras-20.mp3", "audio/palabras-21.mp3", "audio/palabras-22.mp3", "audio/palabras-23.mp3", "audio/palabras-24.mp3", "audio/palabras-25.mp3", "audio/palabras-26.mp3", "audio/palabras-27.mp3", "audio/palabras-28.mp3", "audio/palabras-3.mp3", "audio/palabras-4.mp3", "audio/palabras-5.mp3", "audio/palabras-6.mp3", "audio/palabras-7.mp3", "audio/palabras-8.mp3", "audio/palabras-9.mp3", "audio/silabas-1.mp3", "audio/silabas-2.mp3"];
self.addEventListener('install',e=>e.waitUntil((async()=>{
  const c=await caches.open(VERSION),nuevo=u=>new Request(u,{cache:'reload'});
  await c.addAll(BASE.map(nuevo));
  await Promise.allSettled(AUDIO.map(u=>c.add(nuevo(u))));
  await self.skipWaiting();
})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
  for(const k of await caches.keys())if(k.startsWith('leer-arabe-')&&k!==VERSION)await caches.delete(k);
  await self.clients.claim();
})()));
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=='GET'||u.origin!==location.origin)return;
  e.respondWith((async()=>{
    const c=await caches.open(VERSION);
    const hit=await c.match(e.request.mode==='navigate'?'./':e.request,{ignoreSearch:true});
    if(hit)return hit;
    const r=await fetch(e.request);
    if(r.status===200)c.put(e.request,r.clone());
    return r;
  })());
});
