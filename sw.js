const CACHE_NAME='rastro-shell-v6';
const APP_SHELL=['./','./index.html','./admin.html','./jogo.json','./firebase-config.json','./manifest.webmanifest','./icons/rastro.svg'];

self.addEventListener('install',event=>{
  event.waitUntil(caches.open(CACHE_NAME).then(cache=>cache.addAll(APP_SHELL)).catch(()=>{}));
  self.skipWaiting();
});

self.addEventListener('activate',event=>{
  event.waitUntil(
    caches.keys()
      .then(keys=>Promise.all(keys.filter(key=>key!==CACHE_NAME).map(key=>caches.delete(key))))
      .then(()=>self.clients.claim())
  );
});

// Network-first em tudo: link novo mostra a versão nova sem precisar limpar
// o cache (limpar o cache apagava o rascunho salvo no aparelho). O cache só
// entra como reserva offline.
self.addEventListener('fetch',event=>{
  const request=event.request;
  const url=new URL(request.url);
  if(request.method!=='GET'||url.origin!==self.location.origin)return;

  event.respondWith((async()=>{
    const cache=await caches.open(CACHE_NAME);
    try{
      const fresh=new Request(request,{cache:'no-store'});
      const response=await fetch(fresh);
      if(response.ok)await cache.put(request,response.clone());
      return response;
    }catch{
      return await cache.match(request)||await cache.match('./index.html');
    }
  })());
});
