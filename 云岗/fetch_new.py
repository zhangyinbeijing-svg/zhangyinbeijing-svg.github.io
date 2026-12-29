# -*- coding: utf-8 -*-
"""下载新增景点配图并压缩为标准尺寸。"""
import os, urllib.request
from PIL import Image

os.makedirs("assets", exist_ok=True)

ITEMS = {
    "c0102": ("https://aka.doubaocdn.com/l/kOHiMBA0N9", 1400),
    "c04":   ("https://aka.doubaocdn.com/l/fHgTCBxqKo", 1400),
    "c11":   ("https://aka.doubaocdn.com/l/lnOr6uiV4X", 1200),
    "c14":   ("https://aka.doubaocdn.com/l/v0NxclhtXV", 1200),
    "c15":   ("https://aka.doubaocdn.com/l/UV1H2f9MdL", 1400),
    "c16":   ("https://aka.doubaocdn.com/l/Gk0WEXH0c1", 1000),
    "c17":   ("https://aka.doubaocdn.com/l/Ic8a6rOihU", 1200),
    "c38":   ("https://aka.doubaocdn.com/l/idO3cf5iCk", 1400),
    "museum":("https://aka.doubaocdn.com/l/ISPh9ZaSdU", 1400),
    "shop":  ("https://aka.doubaocdn.com/l/7HyQtXfVWr", 1200),
    "map":   ("https://aka.doubaocdn.com/l/ECC8yXgjdW", 1600),
}

for name, (url, maxw) in ITEMS.items():
    raw = f"assets/_raw_{name}"
    req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0"})
    with urllib.request.urlopen(req, timeout=60) as r, open(raw, "wb") as f:
        f.write(r.read())
    im = Image.open(raw).convert("RGB")
    if im.width > maxw:
        im = im.resize((maxw, round(im.height * maxw / im.width)), Image.LANCZOS)
    out = f"assets/{name}.jpg"
    im.save(out, quality=84, optimize=True)
    print(name, im.size, os.path.getsize(out) // 1024, "KB")
    os.remove(raw)
