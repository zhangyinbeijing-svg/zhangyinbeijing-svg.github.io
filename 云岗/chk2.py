import re, json
s = open('D:/项目/云岗/云冈石窟导览.html', encoding='utf-8').read()
objs = re.findall(r'audio: \{must:"([^"]+)",intro:"([^"]+)",legend:"([^"]+)"\}', s)
print('audio objs:', len(objs))
toks = [t for o in objs for t in o]
print('unique tokens:', len(set(toks)))
d = re.search(r'const DUR = \{([^}]*)\};', s).group(1)
print('DUR entries:', len(re.findall(r'[a-z0-9]+_(?:must|intro|legend):"', d)))
print('sample:', objs[0])
print('helpers:', all(k in s for k in ['function totDur', 'function setAudioForTab', 'const TAB_NAME']))
