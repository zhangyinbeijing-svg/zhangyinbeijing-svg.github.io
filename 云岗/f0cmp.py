import subprocess, wave, sys, json
import numpy as np
import imageio_ffmpeg

FF = imageio_ffmpeg.get_ffmpeg_exe()


def load(path):
    out = path + '.wav'
    subprocess.run([FF, '-hide_banner', '-loglevel', 'error', '-y', '-i', path,
                    '-ac', '1', '-ar', '16000', out], check=True)
    w = wave.open(out, 'rb')
    d = np.frombuffer(w.readframes(w.getnframes()), dtype=np.int16).astype(np.float32)
    sr = w.getframerate()
    w.close()
    return d, sr


def f0_stats(path):
    x, sr = load(path)
    win, hop = int(0.04 * sr), int(0.02 * sr)
    f0s = []
    for i in range(0, len(x) - win, hop):
        fr = x[i:i + win]
        if np.sqrt((fr ** 2).mean()) < 400:
            continue
        fr = fr - fr.mean()
        c = np.correlate(fr, fr, 'full')[len(fr) - 1:]
        lo, hi = int(sr / 400), int(sr / 70)
        if hi >= len(c):
            continue
        seg = c[lo:hi]
        pk = int(np.argmax(seg)) + lo
        if c[pk] > 0.3 * c[0]:
            f0s.append(sr / pk)
    f0s = np.array(f0s)
    return {
        'dur': round(len(x) / sr, 1),
        'voiced_frames': int(len(f0s)),
        'f0_median': round(float(np.median(f0s)), 1) if len(f0s) else None,
        'f0_p10': round(float(np.percentile(f0s, 10)), 1) if len(f0s) else None,
        'f0_p90': round(float(np.percentile(f0s, 90)), 1) if len(f0s) else None,
    }


for p in sys.argv[1:]:
    print(p, json.dumps(f0_stats(p), ensure_ascii=False))
