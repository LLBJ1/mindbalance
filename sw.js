'use strict';
const CACHE='mindbalance-shell-v1.3.5';
const SHELL=['./','./index.html','./style.css','./vault.js','./app.js','./ui.js','./smart.js','./device.js','./ocean.js','./experience.js','./experience.css','./mobile.css','./mobile.js','./library.js','./library.css','./design.css','./manifest.webmanifest','./icon.svg','./icon-192.png','./icon-512.png','./คู่มือ.html'];
const urls=new Set(SHELL.map(p=>new URL(p,self.registration.scope).href));
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(SHELL))));
self.addEventListener('message',e=>{if(e.data?.type==='SKIP_WAITING')self.skipWaiting()});
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith('mindbalance-shell-')&&k!==CACHE)await caches.delete(k);await self.clients.claim()})()));
// Serve the same shell version until the user approves an update. Never cache OAuth/API responses.
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==self.location.origin||!u.href.startsWith(self.registration.scope))return;if(e.request.mode==='navigate'&&(u.pathname===new URL('./',self.registration.scope).pathname||u.pathname===new URL('./index.html',self.registration.scope).pathname)){e.respondWith(caches.open(CACHE).then(c=>c.match('./index.html')).then(r=>r||fetch(e.request)));return}if(urls.has(u.href))e.respondWith(caches.open(CACHE).then(c=>c.match(e.request)).then(r=>r||fetch(e.request)))});
