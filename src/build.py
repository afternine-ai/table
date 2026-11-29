#!/usr/bin/env python3
"""table. 빌드 — src/ 원본으로 table_app/(설치형 웹앱) 를 만든다.

사용법 (저장소 루트에서):
  python3 src/build.py                 # table_app/ 갱신
  python3 src/build.py --artifact X    # Claude 아티팩트용 단일 HTML(X)도 함께 생성 (PWA 태그 없음)
"""
import base64, glob, hashlib, json, os, shutil, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(ROOT, 'src')
OUT = os.path.join(ROOT, 'table_app')


def data_js():
    photos = sorted(os.path.splitext(f)[0] for f in os.listdir(os.path.join(SRC, 'assets/photos')) if f.endswith('.jpg'))
    photos_js = 'globalThis.PHOTOS = ' + json.dumps(photos) + ';\nglobalThis.PHOTO_V = 1;\n'
    recipe_files = sorted(glob.glob(os.path.join(SRC, 'recipes_*.js')))
    parts = [open(os.path.join(SRC, 'ing.js')).read()]
    parts += [open(f).read() for f in recipe_files]
    parts += [open(os.path.join(SRC, f)).read() for f in ('logic.js', 'thumbs.js')]
    parts.append(photos_js)
    data = '\n'.join(parts)
    assert '</script' not in data.lower()
    return data, photos


def base_html():
    data, photos = data_js()
    font = base64.b64encode(open(os.path.join(SRC, 'assets/font/pret-sub.woff2'), 'rb').read()).decode()
    user_icon = '<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>'
    html = open(os.path.join(SRC, 'app.html')).read()
    html = html.replace('/*__DATA__*/', data).replace('/*__FONT__*/', font).replace('__ICON_user__', user_icon)
    return html, photos


HEAD = '''<link rel="manifest" href="manifest.webmanifest">
<meta name="theme-color" content="#FCFCF9">
<meta name="description" content="매일 차려지는 나만의 저탄고단 식탁 — 맞춤 레시피, 장보기 목록, 식사 기록">
<link rel="icon" type="image/png" sizes="192x192" href="icons/icon-192.png">
<link rel="apple-touch-icon" href="icons/icon-180.png">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-status-bar-style" content="default">
<meta name="apple-mobile-web-app-title" content="table.">
'''

SW_REG = '''<script>
if ('serviceWorker' in navigator) {
  // 업데이트를 바로 반영: sw.js는 브라우저 캐시를 거치지 않고 확인, 앱을 다시 볼 때마다 새 버전 확인
  let reloaded = false; const hadCtrl = !!navigator.serviceWorker.controller;
  navigator.serviceWorker.addEventListener('controllerchange', () => { if (reloaded || !hadCtrl) return; reloaded = true; location.reload(); });
  addEventListener('load', () => navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' }).then(reg => {
    document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') reg.update().catch(() => {}); });
  }).catch(() => {}));
}
if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {});
</script>
</body>'''


def build_pwa():
    html, photos = base_html()
    html = html.replace('<title>table.</title>', '<title>table.</title>\n' + HEAD, 1)
    assert html.count('</body>') == 1
    html = html.replace('</body>', SW_REG)
    # table_app/ 다시 만들기 (git 기록은 저장소 루트에 있으니 폴더째 지워도 안전)
    if os.path.isdir(OUT):
        shutil.rmtree(OUT)
    os.makedirs(os.path.join(OUT, 'icons')); os.makedirs(os.path.join(OUT, 'photos'))
    open(os.path.join(OUT, 'index.html'), 'w').write(html)
    for f in os.listdir(os.path.join(SRC, 'assets/icons')):
        if f != 'icon-1024.png':
            shutil.copy(os.path.join(SRC, 'assets/icons', f), os.path.join(OUT, 'icons', f))
    for p in photos:
        shutil.copy(os.path.join(SRC, 'assets/photos', p + '.jpg'), os.path.join(OUT, 'photos', p + '.jpg'))
    man = {"name": "table.", "short_name": "table.", "description": "매일 차려지는 나만의 저탄고단 식탁", "lang": "ko",
           "start_url": "./", "scope": "./", "display": "standalone", "orientation": "portrait",
           "background_color": "#FCFCF9", "theme_color": "#FCFCF9",
           "icons": [{"src": "icons/icon-192.png", "sizes": "192x192", "type": "image/png", "purpose": "any"},
                     {"src": "icons/icon-512.png", "sizes": "512x512", "type": "image/png", "purpose": "any"},
                     {"src": "icons/icon-maskable-512.png", "sizes": "512x512", "type": "image/png", "purpose": "maskable"}]}
    json.dump(man, open(os.path.join(OUT, 'manifest.webmanifest'), 'w'), ensure_ascii=False, indent=1)
    ver = hashlib.sha1(html.encode() + ''.join(photos).encode()).hexdigest()[:10]
    assets = ['./', 'index.html', 'manifest.webmanifest', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/icon-180.png',
              'icons/icon-maskable-512.png'] + ['photos/' + p + '.jpg' for p in photos]
    sw = f'''// table. 오프라인 캐시 — 버전 {ver}
const CACHE = 'table-{ver}';
const ASSETS = {json.dumps(assets)};
self.addEventListener('install', e => {{ e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)).then(() => self.skipWaiting())); }});
self.addEventListener('activate', e => {{ e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); }});
self.addEventListener('fetch', e => {{
  const req = e.request; if (req.method !== 'GET') return;
  const url = new URL(req.url);
  // 앱 화면은 최신 우선(업데이트 반영), 실패하면 저장본
  if (req.mode === 'navigate' || (url.origin === location.origin && url.pathname.endsWith('/index.html'))) {{
    e.respondWith(fetch(url.href, {{ cache: 'no-cache', credentials: 'same-origin' }}).then(r => {{ if (r.ok) {{ const cp = r.clone(); caches.open(CACHE).then(c => c.put('index.html', cp)); }} return r; }}).catch(() => caches.match('index.html')));
    return;
  }}
  // 사진·아이콘·글꼴은 저장본 우선
  e.respondWith(caches.match(req, {{ ignoreSearch: url.origin === location.origin }}).then(hit => hit || fetch(req).then(r => {{
    if (r.ok && (url.origin === location.origin || url.host.endsWith('gstatic.com') || url.host.endsWith('googleapis.com'))) {{ const cp = r.clone(); caches.open(CACHE).then(c => c.put(req, cp)); }}
    return r;
  }})));
}});
'''
    open(os.path.join(OUT, 'sw.js'), 'w').write(sw)
    open(os.path.join(OUT, '404.html'), 'w').write('<!DOCTYPE html><meta charset="utf-8"><meta http-equiv="refresh" content="0;url=./"><title>table.</title>')
    print('table_app built', ver, 'photos', len(photos))


def build_artifact(path):
    html, _ = base_html()
    open(path, 'w').write(html)
    print('artifact html', path)


if __name__ == '__main__':
    build_pwa()
    if '--artifact' in sys.argv:
        build_artifact(sys.argv[sys.argv.index('--artifact') + 1])
