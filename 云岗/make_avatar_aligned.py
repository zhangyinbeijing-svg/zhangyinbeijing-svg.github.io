import numpy as np
from PIL import Image

idle_p = r'D:\项目\云岗\assets\avatar_idle.jpg'
jobs = [
    (r'D:\项目\云岗\assets\_talk_raw.png', r'D:\项目\云岗\assets\avatar_talk.jpg'),
    (r'D:\项目\云岗\assets\_mid_raw.png', r'D:\项目\云岗\assets\avatar_mid.jpg'),
]

def head_bbox(im):
    a = np.asarray(im.convert('RGB')).astype(int)
    bg = np.array([253, 253, 253], dtype=int)
    mask = (np.abs(a - bg).sum(axis=2) > 45)
    rows = mask.sum(axis=1)
    top = next(y for y in range(a.shape[0]) if rows[y] > 6)
    sub = mask[top:top + int(a.shape[0] * 0.62)]
    widths = [(y, sub[y].sum()) for y in range(sub.shape[0])]
    wy = max(widths, key=lambda t: t[1])[0]
    seg = np.nonzero(sub[wy])[0]
    return top, (seg.min() + seg.max()) / 2, seg.max() - seg.min()

idle = Image.open(idle_p).convert('RGB')
hi, hcx, iw = head_bbox(idle)
print('idle head', hi, hcx, iw)

for raw, out in jobs:
    im = Image.open(raw).convert('RGB')
    ht, tcx, tw = head_bbox(im)
    scale = iw / tw
    im_s = im.resize((round(im.width * scale), round(im.height * scale)), Image.LANCZOS)
    canvas = Image.new('RGB', idle.size, (253, 253, 253))
    canvas.paste(im_s, (round(hcx - tcx * scale), round(hi - ht * scale)))
    canvas.save(out, quality=94)
    print('ok', out, round(scale, 4), ht, round(tcx, 1), tw)
