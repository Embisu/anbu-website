"""Tạo bản .webp cạnh mỗi ảnh .jpg/.jpeg/.png trong public/ (chạy tay trên máy, cần Pillow).

- Ảnh rộng hơn MAX_W bị thu về MAX_W (giữ tỉ lệ); chất lượng QUALITY.
- Chỉ tạo khi chưa có .webp hoặc ảnh gốc mới hơn. Không xóa ảnh gốc
  (og:image, JSON-LD, admin và CDN dự phòng vẫn dùng ảnh gốc).
- Bỏ qua ảnh mà bản webp không nhỏ hơn đáng kể (khi đó không ghi file).
Sau khi chạy: `node scripts/sync-webp-manifest.mjs` (build cũng tự chạy).
Dùng: python scripts/make-webp.py [thư-mục-con ...]
"""
import os, sys
from PIL import Image

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "public")
SKIP_DIRS = {"og", "icons"}
MAX_W, QUALITY = 1600, 80

def convert(path):
    out = os.path.splitext(path)[0] + ".webp"
    if os.path.exists(out) and os.path.getmtime(out) >= os.path.getmtime(path):
        return None
    with Image.open(path) as im:
        im.load()
        if im.mode not in ("RGB", "RGBA"):
            im = im.convert("RGBA" if "transparency" in im.info or im.mode in ("LA", "P") else "RGB")
        if im.width > MAX_W:
            im = im.resize((MAX_W, round(im.height * MAX_W / im.width)), Image.LANCZOS)
        tmp = out + ".tmp"
        im.save(tmp, "WEBP", quality=QUALITY, method=6)
    before, after = os.path.getsize(path), os.path.getsize(tmp)
    if after >= before * 0.9:
        os.remove(tmp)
        return (path, before, before, False)
    os.replace(tmp, out)
    return (path, before, after, True)

def main():
    subdirs = sys.argv[1:] or [d for d in os.listdir(ROOT) if os.path.isdir(os.path.join(ROOT, d)) and d not in SKIP_DIRS]
    tb = ta = n = 0
    for sd in subdirs:
        for dp, _, files in os.walk(os.path.join(ROOT, sd)):
            for f in files:
                if f.lower().endswith((".jpg", ".jpeg", ".png")):
                    r = convert(os.path.join(dp, f))
                    if r and r[3]:
                        n += 1; tb += r[1]; ta += r[2]
    print(f"webp: {n} new, {tb/1048576:.1f} MB -> {ta/1048576:.1f} MB")

if __name__ == "__main__":
    main()
