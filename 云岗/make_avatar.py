from PIL import Image, ImageEnhance
src = r'C:\Users\53143\Desktop\MouseWithoutBorders\ScreenCaptures\报名照片.jpg'
im = Image.open(src).convert('RGB')

head_top, head_bottom, head_cx = 32, 296, 148
head_h = head_bottom - head_top

CANVAS = 320
head_ratio = 0.64          # 头高占圆直径的比例
scale = (CANVAS * head_ratio) / head_h

new = im.resize((round(295 * scale), round(413 * scale)), Image.LANCZOS)
head_center_y_scaled = ((head_top + head_bottom) / 2) * scale
off_x = round(CANVAS / 2 - head_cx * scale)
off_y = round(CANVAS * 0.42 - head_center_y_scaled)

canvas = Image.new('RGB', (CANVAS, CANVAS), (253, 253, 253))
canvas.paste(new, (off_x, off_y))
canvas = ImageEnhance.Color(canvas).enhance(1.05)
canvas = ImageEnhance.Brightness(canvas).enhance(1.03)
canvas.save(r'D:\项目\云岗\assets\avatar_idle.jpg', quality=94)
print('idle ok', round(scale, 3), off_x, off_y)
