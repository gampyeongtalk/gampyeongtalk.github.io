const C='gampyeongtalk-v1';
const OFF='<!DOCTYPE html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>감평TALK</title><body style="font-family:sans-serif;text-align:center;padding:40px;color:#1f3f86"><h2>인터넷 연결이 없습니다</h2><p>연결을 확인한 뒤 다시 열어 주세요.<br>급하시면 010-7934-1293으로 전화 주세요.</p></body>';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(['/','/index.html','/icon-192.png','/icon-512.png','/manifest.webmanifest']).catch(()=>{})))});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
  e.respondWith(fetch(e.request).catch(()=>caches.match(e.request).then(r=>r||(e.request.mode==='navigate'?new Response(OFF,{headers:{'Content-Type':'text/html; charset=utf-8'}}):Response.error()))));
});
