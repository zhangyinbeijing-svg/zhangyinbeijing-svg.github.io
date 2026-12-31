import json, sys
import tts_fetch

pairs = json.load(open(sys.argv[1], 'r', encoding='utf-8'))
res = []
for key, url in pairs:
    try:
        r = tts_fetch.fetch(url, key, outdir='assets/audio3')
        res.append(r)
        print(r, flush=True)
    except Exception as e:
        print('ERR', key, repr(e), flush=True)
json.dump(res, open('_dur3.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
print('done', len(res))
