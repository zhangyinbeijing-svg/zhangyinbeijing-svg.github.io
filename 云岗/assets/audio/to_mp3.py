import wave, os, lameenc, array

SRC = r"D:\项目\云岗\assets\audio"
OUT = r"D:\项目\云岗\assets\audio"
TARGET_SR = 24000
BITRATE = 64

def decode_wav(path):
    w = wave.open(path, "rb")
    ch, sw, sr, n = w.getnchannels(), w.getsampwidth(), w.getframerate(), w.getnframes()
    raw = w.readframes(n)
    w.close()
    a = array.array("h")
    a.frombytes(raw)
    if ch == 2:
        mono = array.array("h", [0]) * (len(a)//2)
        for i in range(len(a)//2):
            mono[i] = (a[2*i] + a[2*i+1]) // 2
        a = mono
    return a, sr

def resample(a, sr, target=TARGET_SR):
    if sr == target:
        return a, sr
    ratio = sr / target
    out = array.array("h")
    n = len(a)
    for i in range(int(n / ratio)):
        s = int(i * ratio)
        e = min(n, int((i+1) * ratio))
        if e <= s:
            e = s + 1
        acc = 0
        for j in range(s, e):
            acc += a[j]
        out.append(int(acc / (e - s)))
    return out, target

files = sorted([f for f in os.listdir(SRC) if f.endswith(".wav") and f != "test.wav"])
total = 0
for f in files:
    a, sr = decode_wav(os.path.join(SRC, f))
    a2, sr2 = resample(a, sr)
    enc = lameenc.Encoder()
    enc.set_bit_rate(BITRATE)
    enc.set_in_sample_rate(sr2)
    enc.set_channels(1)
    enc.set_quality(3)
    data = enc.encode(a2.tobytes())
    data += enc.flush()
    out = os.path.join(OUT, f.replace(".wav", ".mp3"))
    with open(out, "wb") as fh:
        fh.write(data)
    dur = len(a2) / sr2
    total += len(data)
    print(f"{f:9s} {dur:6.1f}s  {len(data)/1024:7.1f} KB -> {os.path.basename(out)}")
print(f"TOTAL {total/1024/1024:.2f} MB")
