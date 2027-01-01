/* PUSULA — offline çalışma için önbellek */
const CACHE = 'pusula-v8.3.1';
const ASSETS = ['./', './index.html', './styles.css', './v2.css', './v3.css', './v4.css', './v5.css', './v6.css', './v7.css', './v8.css', './v9.css', './v10.css', './v11.css', './v12.css', './v13.css', './v14.css', './v15.css', './v16.css', './v17.css', './v18.css', './v19.css', './v20.css', './v21.css', './v22.css', './v23.css', './v24.css', './v25.css', './v26.css', './v27.css', './v28.css', './v29.css', './v30.css', './v31.css', './v32.css', './v33.css', './app.js', './vendor/freehand.js', './vendor/morphdom.min.js', './ink.js', './tools.js', './mail.js', './feedback.js', './planner.js', './notes.js', './ux.js', './focus.js', './games2.js', './extras.js', './ux2.js', './v2.js', './v3.js', './v4.js', './v5.js', './v6.js', './v7.js', './v8.js', './v9.js', './v10.js', './v11.js', './v12.js', './v13.js', './v14.js', './v15.js', './v16.js', './v17.js', './v18.js', './v19.js', './v20.js', './v21.js', './v22.js', './v23.js', './v24.js', './v25.js', './v26.js', './v27.js', './v28.js', './v29.js', './v30.js', './v31.js', './v32.js', './v33.js', './v34.js', './v35.js', './v36.js', './bridge.js', './words-tr.txt', './words-en.txt', './words-tr-4.txt', './words-tr-6.txt', './words-en-4.txt', './words-en-6.txt', './words-tr-all.txt', './manifest.webmanifest', './icons/icon-192.png', './icons/icon-512.png', './icons/maskable-512.png', './icons/sc-task.png', './icons/sc-focus.png',
  './fonts/carlito-400.woff2', './fonts/carlito-400-ext.woff2', './fonts/carlito-700.woff2', './fonts/carlito-700-ext.woff2', './fonts/source-sans-3.woff2', './fonts/source-sans-3-ext.woff2',
  './fonts/plex-400.woff2', './fonts/plex-400-ext.woff2', './fonts/plex-500.woff2', './fonts/plex-500-ext.woff2', './fonts/plex-600.woff2', './fonts/plex-600-ext.woff2', './fonts/plex-700.woff2', './fonts/plex-700-ext.woff2', './fonts/manrope.woff2', './fonts/manrope-ext.woff2', './fonts/literata.woff2', './fonts/literata-ext.woff2', './fonts/fraunces-600.woff2', './fonts/fraunces-600-ext.woff2'];

const HASH = {"./index.html":"e55a553563f211f27fc2","./styles.css":"fd84749acd25ad124cde","./v2.css":"eb072970cbc2c374da16","./v3.css":"c61478bf2c61335933a8","./v4.css":"93f037c9e7c32bdb2c01","./v5.css":"3fec566b93c3fb4ffcd0","./v6.css":"81e2b0589299861e93ad","./v7.css":"8f411649ec243e1a1f82","./v8.css":"b903133bda3175ab62e0","./v9.css":"15c4cf8be1b20035e7f8","./v10.css":"888ef4bf7120d3c75e8d","./v11.css":"77c0169c56e2cbb029e1","./v12.css":"f0e0843143a1b6387716","./v13.css":"52bca240b9719b81cd6f","./v14.css":"97f9ca8188a43674746a","./v15.css":"40fa7f60c6305f07c51d","./v16.css":"42f451f5f46c1f0c4c1e","./v17.css":"02f1bae61c0ee705a51b","./v18.css":"641aab3bcf10f0c51710","./v19.css":"1823cc33b510232b9dbb","./v20.css":"73779ad43aa0676925f5","./v21.css":"e94b81eb2d4a4296ca09","./v22.css":"040b99b5bf1b63ce209a","./v23.css":"d926f5f7b079e40cc108","./v24.css":"0e8e3753d4cd9c049d64","./v25.css":"be31a2abea8a671841ea","./v26.css":"741efcf994c6a5bf7640","./v27.css":"8408805b95589af728bf","./v28.css":"7201a851b0e3bd5e3cbd","./v29.css":"7b8ecf3eaad9629d0cba","./v30.css":"6465afee598d3f0c66c8","./v31.css":"3899021ac4f019477a2b","./v32.css":"6ce4023b2604c65eef2a","./v33.css":"e3f448274a15d73bb54a","./app.js":"e6b83ebb5bd0b385499d","./vendor/freehand.js":"83d1db3e8c06628b3bfc","./vendor/morphdom.min.js":"7de128d61778142f65dc","./ink.js":"a09579dee078ecba7611","./tools.js":"2c823b08e7ceee52f687","./mail.js":"4c699e3d54c2c8165d21","./feedback.js":"63f1f6c001dd7f658843","./planner.js":"3c6b4de65b1c5cf9fd0b","./notes.js":"c091b1f0b8d0f310e236","./ux.js":"f93d4004414846d0e423","./focus.js":"a8a7f7291e572cc45aee","./games2.js":"29a866f7130de70a797f","./extras.js":"b1f3005507e9f57a63c3","./ux2.js":"21db44b93ddcbe74a840","./v2.js":"51461ebf1fdffb4658d7","./v3.js":"c8c256ceb9cfa6c7714b","./v4.js":"0e000df0242fd4491aba","./v5.js":"0ee1d92db6dde755bd65","./v6.js":"f5d1c156dcdd43a23349","./v7.js":"b1d20e9fe6c622aefde5","./v8.js":"435a6d94bac623ce6a47","./v9.js":"daa470594c8078fd2752","./v10.js":"b07ec8ada827dee3a0fe","./v11.js":"ccda1a34cce73918d8c7","./v12.js":"80ab6dabbc1345d85eb6","./v13.js":"c23c5638a7dcad35e482","./v14.js":"1af6dd3710e0ea79321c","./v15.js":"b4c9f3cff0e5385800ba","./v16.js":"f9f77e3f957deb9c2fb8","./v17.js":"adeba413d92dcd0007ab","./v18.js":"c56af2e7d84b1cb96f80","./v19.js":"970db15e9bf148f1948d","./v20.js":"63be56012e29c7c82cc9","./v21.js":"30a10c5c69cd2e0a5b59","./v22.js":"20496c01536b6bbed89f","./v23.js":"f7e69b69f0a4ec63704c","./v24.js":"284719a764efa7b3d79e","./v25.js":"49a5cc9a95d9c03be1d5","./v26.js":"3bf60f58dc44c70c188b","./v27.js":"c3882b5345aa308ddbe6","./v28.js":"9f510db1411bfbf1ac50","./v29.js":"0ac9f8cb214571c8e5eb","./v30.js":"6048bd0fa8353818e0a2","./v31.js":"f26d0c7956a062f80f04","./v32.js":"4b3414da3f00444ed3d8","./v33.js":"5ba51e6d6918896b8d96","./v34.js":"22453a17a5c68a3839d4","./v35.js":"943a86bfd68e42c8e890","./v36.js":"a445a0c58f8e6a7836c6","./bridge.js":"a51bb74d24723b161f68","./words-tr.txt":"bf2da19a2880f74f98dc","./words-en.txt":"26e50eee80983a7648ed","./words-tr-4.txt":"80bdefeb04f1971d6cd6","./words-tr-6.txt":"760996e1c46f26aa9852","./words-en-4.txt":"5ad7e5698cc1d405c238","./words-en-6.txt":"ac6ab1baae649ab96239","./words-tr-all.txt":"b84417ddc8386587bda3","./manifest.webmanifest":"959dfbd538a3623586d3","./icons/icon-192.png":"32cff1ba853efa640919","./icons/icon-512.png":"922876cdaa80702e664d","./icons/maskable-512.png":"9bc30ca26a93ddaa555a","./icons/sc-task.png":"a0c6110e4598e3dae788","./icons/sc-focus.png":"d1dacefb34425e79d245","./fonts/carlito-400.woff2":"a29c4a4e61863753cf6a","./fonts/carlito-400-ext.woff2":"c62f0fc5db6a6c05165f","./fonts/carlito-700.woff2":"af249cfe4107221070ff","./fonts/carlito-700-ext.woff2":"ac72169e5c95728df58c","./fonts/source-sans-3.woff2":"19143dca075972bc84e3","./fonts/source-sans-3-ext.woff2":"a85a7459bdb3cdc11367","./fonts/plex-400.woff2":"3b646991d30055a93a4e","./fonts/plex-400-ext.woff2":"c93d2a12aaa280f68b9a","./fonts/plex-500.woff2":"0717336fb31fcdcde4b8","./fonts/plex-500-ext.woff2":"2846035d85100f84c793","./fonts/plex-600.woff2":"8960851d691c054ed38e","./fonts/plex-600-ext.woff2":"b25dfd4f979e442ae1e2","./fonts/plex-700.woff2":"42e7b0c143c19df9d99f","./fonts/plex-700-ext.woff2":"92f0392bd74fa3955bfa","./fonts/manrope.woff2":"8f0d4877beac82c6ff9e","./fonts/manrope-ext.woff2":"e6764cc24e3edebb21b0","./fonts/literata.woff2":"affa3ff6a23994a86340","./fonts/literata-ext.woff2":"96e6c1dd52ba4f93d684","./fonts/fraunces-600.woff2":"3a1de7711d147bad4422","./fonts/fraunces-600-ext.woff2":"69e09c7910e64d829e05","./":"e55a553563f211f27fc2"};
const hex = async b => [...new Uint8Array(await crypto.subtle.digest('SHA-256', b))].map(x => x.toString(16).padStart(2, '0')).join('').slice(0, 20);
/* Her dosya özetiyle doğrulanır: sunucudan yarısı eski yarısı yeni gelirse bu sürüm kurulmaz (karışık dosyalar sayfayı dağıtıyordu).
   Değişmeyen dosyalar eldeki sürümden kopyalanır, tekrar indirilmez. */
async function grab(c, old, u) {
  const want = HASH[u];
  for (const o of old) { const r = await o.match(u); if (r && want && await hex(await r.clone().arrayBuffer()) === want) return c.put(u, r); }
  for (let i = 0; i < 3; i++) {
    const r = await fetch(new Request(u + (i ? '?v=' + CACHE + '.' + i : ''), { cache: 'reload' }));
    if (r.ok && (!want || await hex(await r.clone().arrayBuffer()) === want)) return c.put(u, new Response(await r.blob(), { status: 200, headers: r.headers }));
    await new Promise(z => setTimeout(z, 1500 * (i + 1)));
  }
  throw new Error('eski dosya: ' + u);
}
self.addEventListener('install', e => {
  e.waitUntil((async () => {
    const names = (await caches.keys()).filter(k => k.startsWith('pusula-') && k !== CACHE), old = await Promise.all(names.map(k => caches.open(k))), c = await caches.open(CACHE), L = ASSETS.slice();
    try { await Promise.all(Array.from({ length: 6 }, async () => { while (L.length) await grab(c, old, L.shift()); })); } catch (x) { await caches.delete(CACHE); throw x; }
  })());
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('message', e => { if (e.data === 'skip') self.skipWaiting(); });
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return; // senkron istekleri doğrudan ağa gider
  if (req.mode === 'navigate') {
    e.respondWith(caches.open(CACHE).then(c => c.match('./index.html')).then(r => r || fetch(req)));
    return;
  }
  e.respondWith(caches.open(CACHE).then(c => c.match(req)).then(r => r || fetch(req).then(res => {
    if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
    return res;
  })));
});
/* PUSULA köprüsünden gelen bildirim: uygulama ekrandaysa ona ilet (kendisi gösterir), değilse bildirim göster */
self.addEventListener('push', e => {
  let m = {}; try { m = e.data ? e.data.json() : {}; } catch (x) { m = { title: 'PUSULA', body: e.data ? e.data.text() : '' }; }
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(list => {
    const vis = list.filter(c => c.visibilityState === 'visible');
    if (vis.length && m.kind !== undefined) { vis.forEach(c => c.postMessage({ pusula: 'push', msg: m })); return; }
    return self.registration.showNotification(m.title || 'PUSULA', { body: m.body || '', tag: m.tag || 'pusula', renotify: m.kind !== 'rem', icon: 'icons/icon-192.png', badge: 'icons/icon-192.png', vibrate: [300, 150, 300], requireInteraction: m.kind === 'rem', data: m.data || {}, actions: m.actions || [] });
  }));
});
self.addEventListener('notificationclick', e => {
  e.notification.close();
  const d = e.notification.data || {}, act = e.action;
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(list => {
    if (d.mail !== undefined) { // yeni mail bildirimi: uygulamayı aç ve maili göster
      for (const c of list) { if ('focus' in c) { c.postMessage({ pusula: 'mail', id: d.mail }); return c.focus(); } }
      return self.clients.openWindow('./?go=mail&id=' + encodeURIComponent(d.mail || ''));
    }
    if (act && d.rem) { // Tamamlandı / 10 dk ertele: açık uygulamaya ilet, yoksa açıp ilet
      if (list.length) { list[0].postMessage({ pusula: 'rem', action: act, r: d.rem }); return; }
      return self.clients.openWindow('./?go=rem&a=' + encodeURIComponent(act) + '&r=' + encodeURIComponent(JSON.stringify(d.rem)));
    }
    for (const c of list) { if ('focus' in c) return c.focus(); }
    return self.clients.openWindow('./');
  }));
});
