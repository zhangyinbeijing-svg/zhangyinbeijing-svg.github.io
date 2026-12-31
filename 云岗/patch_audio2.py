import json, re

urls = json.load(open('audio_urls3.json', encoding='utf-8'))
durs = {d['key']: d['dur'] for d in json.load(open('_dur3.json', encoding='utf-8'))}
assert len(urls) == 63 and len(durs) == 63
p = 'D:\\项目\\云岗\\云冈石窟导览.html'
s = open(p, encoding='utf-8').read()

secs = ['must', 'intro', 'legend']
lines = s.split('\n')
cur, n = None, 0
pat = re.compile(r'audio: \{must:"[^"]+",intro:"[^"]+",legend:"[^"]+"\}')
for i, ln in enumerate(lines):
    m = re.search(r'id:\s*"([A-Za-z0-9]+)"', ln)
    if m:
        cur = m.group(1)
    if pat.search(ln):
        tok = [urls[f'{cur}_{v}']['token'] for v in secs]
        indent = ln[:len(ln) - len(ln.lstrip())]
        lines[i] = pat.sub(f'audio: {{must:"{tok[0]}",intro:"{tok[1]}",legend:"{tok[2]}"}}', ln)
        n += 1
assert n == 21, n
s = '\n'.join(lines)

def mmss(x):
    x = int(round(x))
    return f'{x//60}:{x%60:02d}'

items = sorted(f'{k}:"{mmss(v)}"' for k, v in durs.items())
s = re.sub(r'const DUR = \{[^}]*\};', 'const DUR = {' + ','.join(items) + '};', s, count=1)
open(p, 'w', encoding='utf-8').write(s)
print('audio replaced:', n, 'dur entries:', len(items), 'total min:', round(sum(durs.values())/60, 1))
