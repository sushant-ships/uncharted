# Same job as build.js, for machines without Node.  Usage: python build/build.py
import io, os
here = os.path.dirname(os.path.abspath(__file__))
t = io.open(os.path.join(here, 'template.html'), encoding='utf-8', newline='').read()
m = io.open(os.path.join(here, 'map.json'), encoding='utf-8', newline='').read()
io.open(os.path.join(here, '..', 'index.html'), 'w', encoding='utf-8', newline='').write(t.replace('__MAP__', m, 1))
print('built index.html')
