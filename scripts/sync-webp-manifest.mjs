// Liệt kê ảnh trong public/ có bản .webp đi kèm -> src/content/webpManifest.generated.json.
// src/lib/webp.ts dùng danh sách này để đổi src sang .webp; ảnh chưa có webp
// (ví dụ ảnh mới tải lên qua admin) vẫn dùng file gốc nên không bao giờ vỡ ảnh.
// Chạy tự động trước `next build`. Tạo webp bằng: python scripts/make-webp.py
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const pub = path.join(root, "public");
const outFile = path.join(root, "src", "content", "webpManifest.generated.json");
const list = [];
(function walk(dir) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p);
    else if (/\.(jpe?g|png)$/i.test(e.name) && fs.existsSync(p.replace(/\.(jpe?g|png)$/i, ".webp"))) {
      list.push("/" + path.relative(pub, p).split(path.sep).join("/"));
    }
  }
})(pub);
list.sort();
const next = JSON.stringify(list, null, 0).replace(/","/g, '",\n"') + "\n";
const prev = fs.existsSync(outFile) ? fs.readFileSync(outFile, "utf8") : "";
if (prev !== next) fs.writeFileSync(outFile, next);
console.log(`[webp] ${list.length} ảnh có bản webp${prev === next ? " (không đổi)" : " (đã cập nhật)"}`);
