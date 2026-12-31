"use strict";
// Static app shell only. GitHub API responses and user wardrobe data are never cached.
const VERSION="wardrobe-app-0.4.1-r2";
const FILES=["./","./index.html","./style.css","./core.js","./app.js","./intake.js","./outfits.js","./backup-core.js","./backup-ui.js","./device-key.js","./manifest.webmanifest","./assets/icon.svg","./assets/icon-180.png","./assets/icon-192.png","./assets/icon-512.png","./assets/garments.png","./assets/denim.png","./assets/vest.png","./assets/outerwear.png"];
const allowed=new Set(FILES.map(p=>new URL(p,self.registration.scope).href));
self.addEventListener("install",e=>{e.waitUntil((async()=>{const cache=await caches.open(VERSION);try{for(const p of FILES){const url=new URL(p,self.registration.scope);const response=await fetch(new Request(url,{cache:"reload",credentials:"same-origin",redirect:"error"}));if(!response.ok)throw Error("App shell caching failed");if((p==="./"||p.endsWith(".html"))&&!(response.headers.get("content-type")||"").includes("text/html"))throw Error("Invalid app shell");await cache.put(url,response);}await self.skipWaiting();}catch(err){await caches.delete(VERSION);throw err;}})());});
self.addEventListener("activate",e=>{e.waitUntil((async()=>{for(const key of await caches.keys())if(key.startsWith("wardrobe-app-")&&key!==VERSION)await caches.delete(key);await self.clients.claim();})());});
self.addEventListener("fetch",e=>{const r=e.request;if(r.method!=="GET")return;const url=new URL(r.url);if(url.origin!==self.location.origin||!url.href.startsWith(self.registration.scope))return;
 if(r.mode==="navigate"){if(url.pathname!==new URL(self.registration.scope).pathname&&url.pathname!==new URL("index.html",self.registration.scope).pathname)return;e.respondWith((async()=>{const c=await caches.open(VERSION);return await c.match(new URL("index.html",self.registration.scope))||fetch(r);})());return;}
 if(!allowed.has(url.href))return;e.respondWith((async()=>{const c=await caches.open(VERSION);return await c.match(url)||fetch(r);})());
});
