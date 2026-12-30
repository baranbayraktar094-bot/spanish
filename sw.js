// Bump VERSION whenever any file changes, so phones fetch the new files next time they are online.
const VERSION='es-v2';
importScripts('audio.js');
const FILES=['./','index.html','data.js','dialogues.js','audio.js','app.js','manifest.webmanifest','icon-192.png','icon-512.png','apple-touch-icon.png']
  .concat([...new Set(Object.values(AUDIO))].map(f=>'audio/'+f));
self.addEventListener('install',e=>{e.waitUntil(caches.open(VERSION).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==VERSION).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
  e.respondWith(caches.match(r,{ignoreSearch:true}).then(hit=>hit||fetch(r).catch(()=>r.mode==='navigate'?caches.match('index.html'):Response.error())))});
