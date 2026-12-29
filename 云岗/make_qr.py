# -*- coding: utf-8 -*-
"""生成云冈石窟导览页的二维码海报，并做可扫性自检。"""
import math, sys
import segno
from PIL import Image, ImageDraw, ImageFont, ImageFilter

URL = ("https://zhangyinbeijing-svg.github.io/%E4%BA%91%E5%B2%97/"
       "%E4%BA%91%E5%86%88%E7%9F%B3%E7%AA%9F%E5%AF%BC%E8%A7%88.html")

INK   = (44, 35, 26)
CLAY  = (176, 112, 58)
GOLD  = (198, 165, 118)
SAND  = (243, 233, 216)
MUTED = (122, 95, 67)

F_TITLE = "C:/Windows/Fonts/msyhbd.ttc"
F_BODY  = "C:/Windows/Fonts/msyh.ttc"
F_LAT   = "C:/Windows/Fonts/bahnschrift.ttf"


def font(path, size):
    return ImageFont.truetype(path, size)


def rounded(draw, box, r, fill=None, outline=None, width=1):
    draw.rounded_rectangle(box, radius=r, fill=fill, outline=outline, width=width)


def qr_matrix(text):
    qr = segno.make(text, error="h")
    rows = [[1 if v else 0 for v in row] for row in qr.matrix]
    return rows


def draw_qr(rows, px, dark=INK, light=(255, 255, 255), logo_path=None, logo_box=None, quiet=4):
    """自定义绘制：圆角模块 + 圆角定位眼，浅色底，含标准静区。"""
    n = len(rows)
    total = n + quiet * 2
    s = px / total
    off = quiet * s
    img = Image.new("RGB", (px, px), light)
    d = ImageDraw.Draw(img)

    def is_finder(r, c):
        return (r < 7 and c < 7) or (r < 7 and c >= n - 7) or (r >= n - 7 and c < 7)

    rad = max(1, int(s * 0.22))
    for r in range(n):
        for c in range(n):
            if not rows[r][c] or is_finder(r, c):
                continue
            x0, y0 = off + c * s, off + r * s
            rounded(d, (x0, y0, x0 + s - 1, y0 + s - 1), rad, fill=dark)

    # 定位眼：严格 7/5/3 模组比例 + 轻微圆角，既好看又不影响识别
    for (r0, c0) in [(0, 0), (0, n - 7), (n - 7, 0)]:
        x, y = off + c0 * s, off + r0 * s
        er = max(2, int(7 * s * 0.12))
        rounded(d, (x, y, x + 7 * s - 1, y + 7 * s - 1), er, fill=dark)
        rounded(d, (x + s, y + s, x + 6 * s - 1, y + 6 * s - 1), max(1, er - 4), fill=light)
        rounded(d, (x + 2 * s, y + 2 * s, x + 5 * s - 1, y + 5 * s - 1), max(1, er - 6), fill=dark)

    # 中心 logo：白底圆角 + 圆图
    if logo_path:
        box = logo_box or int(px * 0.20)
        cx = cy = px // 2
        half = box // 2
        pad = int(box * 0.10)
        rounded(d, (cx - half - pad, cy - half - pad, cx + half + pad, cy + half + pad),
                int(box * 0.22), fill=(255, 255, 255))
        logo = Image.open(logo_path).convert("RGB")
        side = min(logo.size)
        logo = logo.crop(((logo.width - side) // 2, (logo.height - side) // 2,
                          (logo.width + side) // 2, (logo.height + side) // 2)).resize((box, box), Image.LANCZOS)
        mask = Image.new("L", (box * 4, box * 4), 0)
        ImageDraw.Draw(mask).ellipse((0, 0, box * 4 - 1, box * 4 - 1), fill=255)
        mask = mask.resize((box, box), Image.LANCZOS)
        img.paste(logo, (cx - half, cy - half), mask)
    return img


def spaced_text(d, xy, text, f, fill, tracking=0, anchor_center=True):
    """手工字距排版。"""
    widths = [d.textlength(ch, font=f) for ch in text]
    total = sum(widths) + tracking * (len(text) - 1)
    x = xy[0] - total / 2 if anchor_center else xy[0]
    for ch, w in zip(text, widths):
        d.text((x, xy[1]), ch, font=f, fill=fill, anchor="lm")
        x += w + tracking


def poster(qr_img, path, W=1080, H=1440):
    img = Image.new("RGB", (W, H), SAND)
    d = ImageDraw.Draw(img)
    # 边框
    rounded(d, (34, 34, W - 34, H - 34), 28, outline=GOLD, width=3)
    rounded(d, (46, 46, W - 46, H - 46), 22, outline=(222, 206, 178), width=1)

    # 顶部标题
    spaced_text(d, (W / 2, 132), "云 冈 石 窟", font(F_TITLE, 92), INK, tracking=6)
    d.text((W / 2, 200), "Y U N G A N G   G R O T T O E S", font=font(F_LAT, 26), fill=CLAY, anchor="mm")
    d.line((W / 2 - 120, 236, W / 2 + 120, 236), fill=GOLD, width=2)

    # QR 白卡
    card = 764
    cx, cy = W // 2, 640
    shadow = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    ImageDraw.Draw(shadow).rounded_rectangle(
        (cx - card // 2 + 6, cy - card // 2 + 14, cx + card // 2 + 6, cy + card // 2 + 14),
        radius=44, fill=(120, 92, 62, 44))
    shadow = shadow.filter(ImageFilter.GaussianBlur(18))
    img.paste(Image.alpha_composite(img.convert("RGBA"), shadow).convert("RGB"), (0, 0))
    d = ImageDraw.Draw(img)
    rounded(d, (cx - card // 2, cy - card // 2, cx + card // 2, cy + card // 2), 44,
            fill=(252, 248, 241), outline=(230, 214, 186), width=2)

    qr_size = 640
    img.paste(qr_img.resize((qr_size, qr_size), Image.LANCZOS),
              (cx - qr_size // 2, cy - qr_size // 2))

    # 卡片四角的小刻线装饰
    for sx, sy in [(-1, -1), (1, -1), (-1, 1), (1, 1)]:
        x = cx + sx * (card // 2 - 44)
        y = cy + sy * (card // 2 - 44)
        d.line((x, y, x - sx * 26, y), fill=CLAY, width=3)
        d.line((x, y, x, y - sy * 26), fill=CLAY, width=3)

    # 说明
    d.text((W / 2, 1068), "扫码 · 边走边听", font=font(F_TITLE, 42), fill=INK, anchor="mm")
    d.text((W / 2, 1122), "定位就近推荐 ｜ 真人质感语音讲解 ｜ 必看要点", 
           font=font(F_BODY, 27), fill=MUTED, anchor="mm")

    # 底部
    d.line((W / 2 - 150, 1188, W / 2 + 150, 1188), fill=(222, 206, 178), width=1)
    d.text((W / 2, 1246), "山西 · 大同 · 武州山南麓", font=font(F_BODY, 30), fill=CLAY, anchor="mm")
    d.text((W / 2, 1300), "北魏文成帝和平初年（460 年）开凿 ｜ 世界文化遗产", 
           font=font(F_BODY, 22), fill=(160, 138, 112), anchor="mm")
    img.save(path, quality=95)
    return path


def sticker(qr_img, path, S=1080):
    img = Image.new("RGB", (S, S), (252, 248, 241))
    d = ImageDraw.Draw(img)
    d.text((S / 2, 70), "云冈石窟", font=font(F_TITLE, 56), fill=INK, anchor="mm")
    d.text((S / 2, 112), "掌上导览 · 扫码进入", font=font(F_BODY, 24), fill=MUTED, anchor="mm")
    rounded(d, (26, 26, S - 26, S - 26), 40, outline=CLAY, width=4)

    # 纯白面板承托二维码，保证静区与底色对比
    q, panel, y = 780, 856, 128
    rounded(d, (S // 2 - panel // 2, y, S // 2 + panel // 2, y + panel), 24, fill=(255, 255, 255))
    img.paste(qr_img.resize((q, q), Image.LANCZOS),
              (S // 2 - q // 2, y + (panel - q) // 2))

    d.text((S / 2, 1020), "扫码听讲解 · 边走边看", font=font(F_TITLE, 30), fill=CLAY, anchor="mm")
    img.save(path, quality=95)
    return path


def verify(path):
    import cv2, numpy as np
    arr = cv2.imdecode(np.frombuffer(open(path, "rb").read(), np.uint8), cv2.IMREAD_COLOR)
    data, *_ = cv2.QRCodeDetector().detectAndDecode(arr)
    return data


if __name__ == "__main__":
    rows = qr_matrix(URL)
    print("modules:", len(rows))
    logo = "assets/c20.jpg"
    qr = draw_qr(rows, 1400, logo_path=logo, logo_box=196)
    qr.save("assets/qr_raw.png")
    print("raw ok:", verify("assets/qr_raw.png") == URL)
    poster(qr, "云冈石窟二维码海报.png")
    sticker(qr, "云冈石窟二维码贴纸.png")
    for p in ["云冈石窟二维码海报.png", "云冈石窟二维码贴纸.png"]:
        got = verify(p)
        print(p, "MATCH" if got == URL else "FAIL", len(got))
