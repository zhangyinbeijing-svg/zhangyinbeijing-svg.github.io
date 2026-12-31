from PIL import Image
import numpy as np

files = {
    'assets/avatar_idle.jpg': r'D:\项目\云岗\assets\avatar_idle.jpg',
    'assets/avatar_mid.jpg': r'D:\项目\云岗\assets\avatar_mid.jpg',
    'assets/avatar_talk.jpg': r'D:\项目\云岗\assets\avatar_talk.jpg',
}

# 旧构图：头顶 y=48，头宽 145，head 高≈186 → 头中心 (159.5, 141)
k = 0.64 / 0.58          # 放大倍率
CANVAS = 320
target_cx, target_cy = 160, round(CANVAS * 0.42)

for out, p in files.items():
    im = Image.open(p).convert('RGB')
    a = np.asarray(im).astype(int)
    bg = np.array([253, 253, 253])
    mask = (np.abs(a - bg).sum(axis=2) > 45)
    rows = mask.sum(axis=1)
    top = next(y for y in range(a.shape[0]) if rows[y] > 6)
    sub = mask[top:top + 200]
    wy = max(range(sub.shape[0]), key=lambda y: sub[y].sum())
    seg = np.nonzero(sub[wy])[0]
    # 头宽取发型最宽行按行宽近似（不含耳朵行），这里直接用整体上半部 x 范围做尺度更稳
    half = mask[top:top + 200].sum(axis=0)
    xs = np.nonzero(half)[0]
    head_w = xs.max() - xs.min()
    cx = (xs.min() + xs.max()) / 2
    cy = top + head_w / 2 * 1.15
    # 以头宽为尺度缩放
    new_w = im.width * k
    im2 = im.resize((round(im.width * k), round(im.height * k)), Image.LANCZOS)
    ox = round(target_cx - cx * k)
    oy = round(target_cy - cy * k)
    canvas = Image.new('RGB', (CANVAS, CANVAS), (253, 253, 253))
    canvas.paste(im2, (ox, oy))
    canvas.save(p, quality=94)
    print('ok', out, 'headw', head_w, 'cx', round(cx, 1), 'top', top)
