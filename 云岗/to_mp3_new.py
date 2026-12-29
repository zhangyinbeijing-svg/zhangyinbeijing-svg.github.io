# -*- coding: utf-8 -*-
"""把新生成的讲解 WAV 转成 24kHz / 64kbps 单声道 MP3。"""
import os, urllib.request, wave, json
import lameenc

URLS = {
    "c0102": "https://aka.doubaocdn.com/s/MtKxSo9w7o",
    "c04":   "https://aka.doubaocdn.com/s/pR8zRA7Mcl",
    "c11":   "https://aka.doubaocdn.com/s/iYgiIPS8XD",
    "c14":   "https://aka.doubaocdn.com/s/W7nYpZbwAM",
    "c15":   "https://aka.doubaocdn.com/s/mSFLk8cL9Z",
    "c16":   "https://aka.doubaocdn.com/s/tDUcgwIEUA",
    "c17":   "https://aka.doubaocdn.com/s/UdrR3Z8ycO",
    "c38":   "https://aka.doubaocdn.com/s/q8ncJQKaBs",
    "museum": "https://aka.doubaocdn.com/s/BMeux4Sxgr",
    "shop":  "https://aka.doubaocdn.com/s/50BWTOPVH0",
}

os.makedirs("assets/audio", exist_ok=True)
durations = {}

for name, url in URLS.items():
    wav_path = f"assets/audio/{name}.wav"
    req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0"})
    with urllib.request.urlopen(req, timeout=180) as r, open(wav_path, "wb") as f:
        f.write(r.read())

    with wave.open(wav_path, "rb") as w:
        ch, sw, sr, n = w.getnchannels(), w.getsampwidth(), w.getframerate(), w.getnframes()
        raw = w.readframes(n)
    assert sw == 2, (name, sw)

    # 混为单声道 + 24kHz 简单抽样
    import array
    samples = array.array("h", raw)
    if ch == 2:
        mono = array.array("h", [(samples[i] + samples[i + 1]) // 2 for i in range(0, len(samples) - 1, 2)])
    else:
        mono = samples
    if sr != 24000:
        ratio = sr / 24000
        out_len = int(len(mono) / ratio)
        res = array.array("h", (mono[min(len(mono) - 1, int(i * ratio))] for i in range(out_len)))
        mono = res
        sr = 24000

    enc = lameenc.Encoder()
    enc.set_bit_rate(64)
    enc.set_in_sample_rate(sr)
    enc.set_channels(1)
    enc.set_quality(3)
    mp3 = enc.encode(mono.tobytes()) + enc.flush()
    out = f"assets/audio/{name}.mp3"
    open(out, "wb").write(mp3)

    secs = len(mono) / sr
    durations[name] = f"{int(secs // 60)}:{int(secs % 60):02d}"
    print(name, round(secs, 1), "s", os.path.getsize(out) // 1024, "KB")
    os.remove(wav_path)

print(json.dumps(durations, ensure_ascii=False))
open("audio_urls.json", "w", encoding="utf-8").write("{}")
open("durations.json", "w", encoding="utf-8").write(json.dumps(durations, ensure_ascii=False, indent=1))
