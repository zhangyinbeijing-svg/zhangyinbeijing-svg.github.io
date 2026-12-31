import urllib.request, numpy as np
from PIL import Image

idle_p = r'D:\项目\云岗\assets\avatar_idle.jpg'
talk_url = 'https://aka.doubaocdn.com/s/Nk9ZTsnGQQ'
raw_p = r'D:\项目\云岗\assets\_talk_raw.png'

urllib.request.urlretrieve(talk_url, raw_p)

def head_bbox(im):
    a = np.asarray(im.convert('RGB')).astype(int)
    bg = np.array([253, 253, 253], dtype=int)
    mask = (np.abs(a - bg).sum(axis=2) > 45)
    rows = mask.sum(axis=1)
    top = next(y for y in range(a.shape[0]) if rows[y] > 6)
    cols = mask[top:top + int(a.shape[0] * 0.62)].sum(axis=0)
    xs = np.nonzero(cols)[0]
    # 头部中心：取发型最宽行的 x 中点
    sub = mask[top:top + int(a.shape[0] * 0.62)]
    widths = [(y, sub[y].sum()) for y in range(sub.shape[0])]
    wy = max(widths, key=lambda t: t[1])[0]
    seg = np.nonzero(sub[wy])[0]
    return top, (seg.min() + seg.max()) / 2, xs.min(), xs.max(), seg.max() - seg.min()

idle = Image.open(idle_p).convert('RGB')
talk = Image.open(raw_p).convert('RGB')
hi, hcx, ix0, ix1, iw = head_bbox(idle)
ht, tcx, tx0, tx1, tw = head_bbox(talk)
print('idle', hi, hcx, iw, idle.size)
print('talk', ht, tcx, tw, talk.size)

# 以头部宽度为尺度，把 talk 对齐到 idle
scale = iw / tw
W, H = talk.size
tw2, th2 = round(W * scale), round(H * scale)
talk_s = talk.resize((tw2, th2), Image.LANCZOS)
# 目标：头部中心 x=hcx，头顶 y=hi
new_cx = tcx * scale
new_top = ht * scale
off_x = round(hcx - new_cx)
off_y = round(hi - new_top)
canvas = Image.new('RGB', idle.size, (253, 253, 253))
canvas.paste(talk_s, (off_x, off_y))
canvas.save(r'D:\项目\云岗\assets\avatar_talk.jpg', quality=94)
print('talk ok', off_x, off_y, scale)
