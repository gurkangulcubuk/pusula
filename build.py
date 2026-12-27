#!/usr/bin/env python3
"""Sürüm yazıcı: python3 build.py 7.3.0
app.js VERSION, index.html VER27 ve sw.js içindeki dosya özetlerini (SHA-256) birlikte yazar.
Service worker kurulumda her dosyayı bu özetle karşılaştırır; biri bile eski gelirse yeni sürüm kurulmaz, eldeki tam sürüm çalışmaya devam eder."""
import re, sys, json, hashlib
v = sys.argv[1]
a = open('app.js').read(); a, n1 = re.subn(r"(VERSION = ')[^']+(')", r"\g<1>%s\2" % v, a, 1); open('app.js', 'w').write(a)
i = open('index.html').read(); i, n2 = re.subn(r"(VER27 = ')[^']+(')", r"\g<1>%s\2" % v, i, 1); open('index.html', 'w').write(i)
s = open('sw.js').read(); s, n3 = re.subn(r"(CACHE = 'pusula-v)[^']+(')", r"\g<1>%s\2" % v, s, 1)
assert n1 == n2 == n3 == 1, (n1, n2, n3)
files = [f for f in re.findall(r"'(\./[^']+)'", re.search(r"const ASSETS = \[(.*?)\];", s, re.S).group(1))]
used = set(re.findall(r'(?:src|href)="([^":]+\.(?:js|css))"', i)); miss = [u for u in used if './' + u not in files]
assert not miss, 'sw.js ASSETS eksik: %s' % miss
H = {f: hashlib.sha256(open(f[2:], 'rb').read()).hexdigest()[:20] for f in files}
H['./'] = H['./index.html']
s, n = re.subn(r"const HASH = \{.*?\};", lambda m: 'const HASH = ' + json.dumps(H, separators=(',', ':')) + ';', s, 1, re.S); assert n == 1
open('sw.js', 'w').write(s); print(v, len(H), 'dosya')
