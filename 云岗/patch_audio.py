import json, re

urls = json.load(open('audio_urls2.json', encoding='utf-8'))
durs = {d['key']: d['dur'] for d in json.load(open('_dur.json', encoding='utf-8'))}
p = 'D:\\项目\\云岗\\云冈石窟导览.html'
s = open(p, encoding='utf-8').read()

secs = ['must', 'intro', 'legend']
keys = list(urls.keys())
assert len(keys) == 63, len(keys)
ids = sorted({k.rsplit('_', 1)[0] for k in keys})
assert len(ids) == 21, ids

lines = s.split('\n')
cur = None
n = 0
for i, ln in enumerate(lines):
    m = re.search(r'id:\s*"([A-Za-z0-9]+)"', ln)
    if m:
        cur = m.group(1)
    if 'audio: AUD+' in ln:
        assert cur, ln
        tok = [urls[f'{cur}_{v}']['token'] for v in secs]
        indent = ln[:len(ln) - len(ln.lstrip())]
        lines[i] = (f'{indent}audio: {{must:"{tok[0]}",intro:"{tok[1]}",legend:"{tok[2]}"}},')
        n += 1
assert n == 21, n
s = '\n'.join(lines)

def mmss(x):
    x = int(round(x))
    return f'{x//60}:{x%60:02d}'

items = []
for k in urls:  # urls dict keeps upload order (alphabetical), fine
    items.append(f'{k}:"{mmss(durs[k])}"')
dur_line = 'const DUR = {' + ','.join(sorted(items)) + '};'
s = re.sub(r'const DUR = \{[^}]*\};', dur_line, s, count=1)

open(p, 'w', encoding='utf-8').write(s)
print('audio replaced:', n)
print('DUR entries:', len(items))
tot = sum(durs[k] for k in keys)
print('total lecture seconds:', round(tot))
