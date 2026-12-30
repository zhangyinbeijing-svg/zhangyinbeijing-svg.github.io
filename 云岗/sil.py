import sys, wave, array, math, urllib.request, json

url, out = sys.argv[1], sys.argv[2]
urllib.request.urlretrieve(url, out)
w = wave.open(out, 'rb')
n, ch, sw, sr = w.getnframes(), w.getnchannels(), w.getsampwidth(), w.getframerate()
data = array.array('h'); data.frombytes(w.readframes(n))
if ch == 2:
    mono = [(data[i] + data[i+1]) / 2 for i in range(0, len(data)-1, 2)]
else:
    mono = list(data)
dur = len(mono) / sr
win = 0.02
step = int(sr * win)
rms = []
for i in range(0, len(mono) - step, step):
    s = 0
    for v in mono[i:i+step]:
        s += v*v
    rms.append(math.sqrt(s/step))
thr = 250
sil = [r < thr for r in rms]
# find runs of silence >= 0.6s
runs = []
i = 0
while i < len(sil):
    if sil[i]:
        j = i
        while j < len(sil) and sil[j]:
            j += 1
        if (j-i)*win >= 0.6:
            runs.append((round(i*win, 2), round((j-i)*win, 2)))
        i = j
    else:
        i += 1
print(json.dumps({'dur': round(dur, 1), 'pauses': runs}, ensure_ascii=False))
