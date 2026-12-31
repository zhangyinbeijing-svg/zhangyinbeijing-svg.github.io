from PIL import Image
import numpy as np
src = r'C:\Users\53143\Desktop\MouseWithoutBorders\ScreenCaptures\报名照片.jpg'
im = Image.open(src).convert('RGB')
a = np.asarray(im).astype(int)
print('corner px', a[2,2], a[2,-3], a[8,8], a[8,-3])
bg = np.array([a[2,2], a[2,-3]], dtype=float).mean(axis=0)
print('bg', bg)
mask = (np.abs(a - bg).sum(axis=2) > 45)
rows = mask.sum(axis=1)
# 头部区域：从上往下逐行，找首个非背景行
first = next(y for y in range(a.shape[0]) if rows[y] > 6)
print('head top', first)
# 头部最宽处
widths = [(y, rows[y]) for y in range(first, 320)]
mx = max(widths, key=lambda t: t[1])
print('widest row', mx)
cols = mask[first:300].sum(axis=0)
xs = np.nonzero(cols)[0]
print('head x range', xs.min(), xs.max())
# 下巴：行宽在颈部会先收窄
for y in range(first, 340, 6):
    seg = np.nonzero(mask[y])[0]
    print(y, rows[y], (seg.min(), seg.max()) if len(seg) else None)
