// НЕОБОВ'ЯЗКОВИЙ файл: дозволяє відкривати застосунок без інтернету. Дані користувача тут не зберігаються.
// Сторінки (HTML) беремо спершу з мережі, щоб оновлення приходили з першого відкриття; без інтернету — з кешу.
// Решту файлів — з кешу з оновленням у фоні.
const V='budget-single-v2';
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(['./','./index.html'])).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
const keep=(req,res)=>{if(res.ok&&new URL(req.url).origin===location.origin){const cp=res.clone();caches.open(V).then(c=>c.put(req,cp))}return res};
self.addEventListener('fetch',e=>{const req=e.request;if(req.method!=='GET')return;
  if(req.mode==='navigate'){
    e.respondWith(fetch(req.url,{cache:'no-cache',credentials:'same-origin'}).then(res=>keep(req,res)).catch(()=>caches.match(req,{ignoreSearch:true}).then(r=>r||caches.match('./'))));
    return}
  e.respondWith(caches.match(req,{ignoreSearch:true}).then(r=>{
    const net=fetch(req).then(res=>keep(req,res)).catch(()=>r);
    return r||net}))});
