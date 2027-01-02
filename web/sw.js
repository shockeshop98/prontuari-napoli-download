const CACHE='ricettivita-napoli-v133';
const SHELL=["./","./index.html","./allegati/Prontuario_Ricettivita_Napoli_Normativa.pdf","./ricettivita-verbali.js","./ricettivita-verbali.css","./prontuari-ui.js","./prontuari-ui.css","./preferiti.html","./preferiti-catalogo.json","./apk-version.js","./telaio.html","./telaio.js","./telaio-data.js","./telaio.css","./telaio.svg"];
// Activate an update only after the entire version is stored; retain the previous cache if installation fails.
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const c=await caches.open(CACHE);
 try{await Promise.all(SHELL.map(async path=>{
   const u=new URL(path,self.registration.scope);const r=await fetch(u,{cache:'reload'});
   if(!r.ok||new URL(r.url).origin!==self.location.origin) throw new Error('Shell incomplete: '+u.pathname);
   await c.put(u,r.clone());if(r.url!==u.href)await c.put(r.url,r);
 }));}catch(err){await caches.delete(CACHE);throw err;}
 await self.skipWaiting();
})()));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('ricettivita-napoli-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET'||new URL(e.request.url).origin!==self.location.origin)return;
 const u=new URL(e.request.url), base=self.registration.scope, bare=new URL(u.pathname,u.origin).href;
 const normalize=url=>new URL(url,base).pathname.replace(/\.html$/,'').replace(/\/index$/,'/');
 const known=SHELL.some(p=>normalize(p)===normalize(bare));
 if(!known)return;
 e.respondWith((async()=>{
   try{const response=await fetch(e.request,{cache:'no-cache'});if(response.ok)return response;throw new Error('Response '+response.status);}
   catch(_){const c=await caches.open(CACHE);const matching=SHELL.find(p=>normalize(p)===normalize(bare));return await c.match(bare)||await c.match(new URL(matching,base))||Response.error();}
 })());
});
