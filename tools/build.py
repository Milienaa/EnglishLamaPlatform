"""Build index.html: inline the styles (tokens, components, page layout), the app scripts and the brand SVGs into one file.

Run from the repository root:  python3 tools/build.py   (or, without Python:  node tools/build.mjs)
The page head lives in tools/head.html.
"""
import re, os, base64
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
def read(p): return open(os.path.join(ROOT, p), encoding='utf-8').read().replace('\r\n', '\n')
tokens = read('src/styles/tokens.css')
bundle = re.sub(r'^@import[^\n]*\n', '', read('src/styles/components.css'), flags=re.M)
layout = read('src/styles/layout.css')
head = read('tools/head.html').replace('{tokens}', tokens).replace('{bundle}', bundle).replace('{layout}', layout)
body = ''.join(read(f'src/{p}') for p in ['i18n.js', 'data-state.js', 'views.js', 'lesson.js', 'events.js', 'boot.js'])
for f in ['englishlama-logo.svg', 'llama.svg']:
    data = 'data:image/svg+xml;base64,' + base64.b64encode(read(f'assets/brand/{f}').encode('utf-8')).decode('ascii')
    body = body.replace(f'assets/brand/{f}', data)
open(os.path.join(ROOT, 'index.html'), 'w', encoding='utf-8', newline='\n').write(head + body)
print('index.html built,', len((head + body).encode('utf-8')), 'bytes')
