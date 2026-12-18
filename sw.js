/* Service worker: chạy offline + cập nhật nhanh.
   - HTML/CSS/JS: ưu tiên mạng (luôn mới), mất mạng thì dùng bản đã lưu.
   - data/*.js (đề thi): ưu tiên bản đã lưu, cập nhật ngầm ở nền. */
const VER='efz-v23';
const CORE=['./','index.html','css/app.css','js/data-loader.js','js/app.js','js/a11y.js','manifest.webmanifest','icon.svg','icons/icon-192.png'];
/* Phần tải theo yêu cầu + trang Ngữ Pháp Master: lưu sẵn ở nền để dùng được offline, không chặn lần mở đầu. */
const LAZY=['toeic.html','css/toeic.css','js/toeic/store.js','js/toeic/app.js','js/toeic/data.js','js/toeic/score.js','js/toeic/exam.js','js/toeic/exam-ui.js','js/toeic/library.js','js/toeic/mistakes.js','js/toeic/notebook-ui.js','js/toeic/practice.js','js/toeic/practice-ui.js','js/toeic/vocab.js','js/toeic/vocab-ui.js','data/toeic/vocab/cong-so.js','js/toeic/roadmap.js','js/toeic/checkpoint.js','js/toeic/roadmap-ui.js','js/toeic/speakwrite.js','js/toeic/speaking-exam.js','js/toeic/writing-exam.js','js/toeic/criteria.js','js/toeic/games.js','js/toeic/ai.js','js/toeic/sw-ui.js','data/toeic/sw/sw-01.js','data/toeic/roadmap.js','data/toeic/lessons/cd-09.js','data/toeic/lessons/cd-01.js','data/toeic/lessons/cd-02.js','data/toeic/lessons/cd-03.js','data/toeic/lessons/cd-04.js','data/toeic/lessons/cd-05.js','data/toeic/lessons/cd-06.js','data/toeic/lessons/cd-07.js','data/toeic/lessons/cd-08.js','data/toeic/lessons/cd-10.js','data/toeic/lessons/cd-11.js','data/toeic/lessons/cd-12.js','data/toeic/lessons/cd-13.js','data/toeic/lessons/cd-14.js','data/toeic/lessons/cd-15.js','data/toeic/lessons/cd-16.js','data/toeic/lessons/cd-17.js','data/toeic/lessons/cd-20.js','data/toeic/lessons/cd-18.js','data/toeic/lessons/cd-19.js','data/toeic/lessons/cd-21.js','data/toeic/lessons/cd-22.js','data/toeic/lessons/cd-23.js','data/toeic/lessons/cd-24.js','data/toeic/lessons/cd-25.js','data/toeic/lessons/cd-26.js','data/toeic/lessons/cd-27.js','data/toeic/lessons/cd-28.js','data/toeic/lessons/cd-29.js','data/toeic/lessons/cd-30.js','data/toeic/lessons/cd-31.js','data/toeic/lessons/cd-32.js','data/toeic/lessons/cd-33.js','data/toeic/lessons/cd-34.js','data/toeic/lessons/cd-35.js','data/toeic/lessons/cd-36.js','data/toeic/lessons/cd-37.js','data/toeic/lessons/cd-38.js','data/toeic/lessons/cd-39.js','data/toeic/lessons/cd-40.js','data/toeic/lessons/cd-41.js','data/toeic/lessons/cd-42.js','data/toeic/lessons/cd-43.js','data/toeic/lessons/cd-44.js','data/toeic/tips.js','data/toeic/config.js','data/toeic/tests/ets-01.js','data/toeic/tests/ets-02.js','data/toeic/tests/ets-03.js','data/toeic/tests/ets-04.js','data/toeic/tests/ets-05.js','data/toeic/tests/ets-06.js','data/toeic/tests/ets-07.js','data/toeic/tests/ets-08.js','data/toeic/tests/ets-09.js','data/toeic/tests/ets-10.js','data/toeic/index.js','js/chunks/grades.js','js/chunks/grammar.js','js/chunks/games.js','js/chunks/td.js','js/chunks/ielts.js','grammar.html','on-thi-hk1-lop11.html','data/hk1-l11.js','data/hk1-l11-de1.js','data/hk1-l11-de2.js','data/hk1-l11-de3.js','on-theo-unit-lop11.html','on-thi-hk1-lop6.html','data/hk1-l6.js','data/hk1-l6-de1.js','data/hk1-l6-de2.js','data/hk1-l6-de3.js','data/unit-l11-u5.js',
  /* Word Strike 3D: trang game + script mở rộng + three.js r128 (local) để chơi offline */
  'word-strike-3d.html','js/ws-extras.js','js/ws-maps.js','js/ws-avatar.js','js/ws-outfits.js','js/ws-gacha.js','js/ws-hud.js','js/ws-relay.js','js/ws-combat.js','js/ws-port.js','data/ws-questions.js','data/ws-view.js','data/ws-outfits.js','data/ws-gacha.js','data/ws-relay.js','data/ws-combat.js','data/ws-port.js',
  'js/vendor/three/three.min.js','js/vendor/three/CopyShader.js','js/vendor/three/LuminosityHighPassShader.js',
  'js/vendor/three/EffectComposer.js','js/vendor/three/RenderPass.js','js/vendor/three/ShaderPass.js','js/vendor/three/UnrealBloomPass.js'];
self.addEventListener('install',e=>{
  e.waitUntil(caches.open(VER).then(c=>Promise.allSettled(CORE.map(u=>c.add(u))).then(()=>{Promise.allSettled(LAZY.map(u=>c.add(u)))})).then(()=>self.skipWaiting()));
});
self.addEventListener('activate',e=>{
  e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==VER).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));
});
self.addEventListener('fetch',e=>{
  const r=e.request;
  if(r.method!=='GET')return;
  const u=new URL(r.url);
  if(u.origin!==location.origin)return;
  if(r.headers.has('range'))return;                  // mp3 bài nghe: để trình duyệt tự tải từng đoạn               // font, API ngoài: để trình duyệt tự xử lý
  const isData=u.pathname.includes('/data/');
  e.respondWith(caches.open(VER).then(async c=>{
    const hit=await c.match(r,{ignoreSearch:true});
    const net=fetch(r).then(res=>{if(res&&res.status===200)c.put(r,res.clone()).catch(()=>{});return res}).catch(()=>null);
    if(isData&&hit){net.catch(()=>{});return hit}      // stale-while-revalidate
    const res=await net;
    return res||hit||new Response('Offline',{status:503,statusText:'Offline'});
  }));
});
