import sys, os, json, urllib.request, wave, io
import lameenc
from array import array

def to_mono16(frames, sw, ch):
    if sw != 2:
        if sw == 1:
            a = array("h", [(b - 128) << 8 for b in frames])
            return a.tobytes(), 1
        raise ValueError("unsupported sample width %s" % sw)
    a = array("h"); a.frombytes(frames[: len(frames) // 2 * 2])
    if ch == 2:
        mono = array("h", [(a[i] + a[i + 1]) // 2 for i in range(0, len(a) - 1, 2)])
    else:
        mono = a
    return mono.tobytes(), 1

def fetch(url, key, outdir="assets/audio2"):
    os.makedirs(outdir, exist_ok=True)
    req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0"})
    data = urllib.request.urlopen(req, timeout=180).read()
    w = wave.open(io.BytesIO(data), "rb")
    ch, sr, n, sw = w.getnchannels(), w.getframerate(), w.getnframes(), w.getsampwidth()
    frames = w.readframes(n)
    w.close()
    dur = n / sr
    mono, mch = to_mono16(frames, sw, ch)
    enc = lameenc.Encoder()
    enc.set_bit_rate(64)
    enc.set_in_sample_rate(sr)
    enc.set_channels(mch)
    enc.set_quality(5)
    mp3 = enc.encode(mono) + enc.flush()
    path = os.path.join(outdir, key + ".mp3")
    open(path, "wb").write(mp3)
    return {"key": key, "dur": round(dur, 1), "sr": sr, "ch": ch, "kb": len(mp3) // 1024}

if __name__ == "__main__":
    pairs = json.load(open(sys.argv[1], "r", encoding="utf-8"))
    res = []
    for key, url in pairs:
        try:
            r = fetch(url, key); res.append(r); print(r, flush=True)
        except Exception as e:
            print("ERR", key, repr(e), flush=True)
    json.dump(res, open("_dur.json", "w", encoding="utf-8"), ensure_ascii=False, indent=1)
