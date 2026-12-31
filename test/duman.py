#!/usr/bin/env python3
"""PUSULA duman denemesi. Kullanım: python3 test/duman.py   (gerekirse: pip install playwright && playwright install chromium)
Örnek verili deneme alanını açar; her sayfayı, Hayatım'ın bölümlerini, ekleme penceresini, maaş hesabını ve Claude ekranını
açık ve koyu temada, iki ekran boyunda gezer. Konsol hatası, yana taşma ya da boş sayfa varsa 1 ile çıkar."""
import asyncio, functools, http.server, os, shutil, sys, threading
from playwright.async_api import async_playwright
KOK = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
class Sessiz(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
srv = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(Sessiz, directory=KOK)); threading.Thread(target=srv.serve_forever, daemon=True).start()
URL = 'http://localhost:%d/index.html' % srv.server_port; HATA = []; N = 0
TASMA = "(()=>{const w=document.documentElement.clientWidth;return [...document.querySelectorAll('#view *, #sheetRoot *')].filter(e=>{const r=e.getBoundingClientRect();if(!(r.width>1&&r.right>w+2))return false;for(let p=e.parentElement;p;p=p.parentElement){if(/auto|scroll|hidden|clip/.test(getComputedStyle(p).overflowX)&&p.getBoundingClientRect().right<=w+2)return false}return true}).slice(0,3).map(e=>e.className||e.tagName)})()"
async def main():
    global N
    async with async_playwright() as pw:
        exe = next((x for x in map(shutil.which, ['google-chrome', 'chromium', 'chromium-browser']) if x), None)
        b = await pw.chromium.launch(args=['--no-sandbox'], **({'executable_path': exe} if exe else {}))
        for w, h, tema in ((393, 800, 'light'), (360, 640, 'dark')):
            c = await b.new_context(service_workers='block', viewport={'width': w, 'height': h}, is_mobile=True, has_touch=True, timezone_id='Europe/Istanbul', locale='tr-TR'); yer = ['açılış']
            await c.route('**/*', lambda r: r.continue_() if r.request.url.startswith('http://localhost') else r.fulfill(status=404, body=''))
            p = await c.new_page(); p.on('pageerror', lambda e: HATA.append((w, tema, yer[0], str(e)[:200]))); p.on('console', lambda m: HATA.append((w, tema, yer[0], m.text[:200])) if m.type in ('error', 'warning') and not any(x in m.text for x in ('Failed to load', 'GSI', 'SW ', 'Service Worker')) else None)
            await p.goto(URL); await p.wait_for_timeout(2500); await p.evaluate("(async()=>{closeSheet();const s=settings();s.theme='%s';s.tourOff=true;await save(s,{silent:true});applyTheme();await dn35In('ornek','today')})()" % tema); await p.wait_for_timeout(4000)
            assert await p.evaluate('DN35 && list("task").length > 5'), 'örnek veri gelmedi'
            async def bak(ad, js, bos=True):
                global N
                yer[0] = ad; N += 1
                try: await p.evaluate('(async()=>{%s})()' % js)
                except Exception as e: HATA.append((w, tema, ad, str(e)[:200])); return
                await p.wait_for_timeout(450); t = await p.evaluate(TASMA)
                if t: HATA.append((w, tema, ad, 'yana taşma: %s' % t))
                if bos and await p.evaluate("(($('#sheetRoot.open')||$('#view')).innerText||'').trim().length<5"): HATA.append((w, tema, ad, 'boş'))
            for k in ('today', 'agenda', 'pencere', 'info', 'menu', 'games', 'tools', 'settings'): await bak(k, "closeSheet();navTo('%s')" % k)
            for k in ('alis', 'spor', 'cuzdan', 'tarih', 'ufuk'): await bak('hayatım ' + k, "life30('%s')" % k)
            await bak('ekle', "navTo('today');add33Open()"); await bak('tümü', "closeSheet();all33('today')"); await bak('maaş', 'closeSheet();mh35()'); await bak('maaş sonuç', "F30.v.g=120000;F30.v.z=30;F30.v.tp='brut';ACTIONS['f30-ok']();await new Promise(r=>setTimeout(r,400))")
            await bak('antrenman denemesi', "closeSheet();ACTIONS['sp35-try']();await new Promise(r=>setTimeout(r,300))"); await bak('kapat', 'sp30Fin()', False); await c.close()
        m = await b.new_page(); await m.goto(URL); await m.wait_for_timeout(2000)
        r = await m.evaluate('(()=>{const r=pay35(2026,flat35(100000),{});return [r[0].net,r[11].net,pay35(2027,flat35(42966),{}).every(x=>x.net===36521.1)]})()')
        if r != [75953.03, 67156.8, True]: HATA.append(('bordro', r))
        await b.close()
    print(N, 'ekran gezildi,', len(HATA), 'sorun'); [print('✗', *x) for x in HATA[:25]]; sys.exit(1 if HATA else 0)
asyncio.run(main())
