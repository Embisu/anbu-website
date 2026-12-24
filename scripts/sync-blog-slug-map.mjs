// Sinh src/content/blogSlugMap.generated.json (slug VI -> slug EN) từ toàn bộ bài:
// src/content/custom_posts.json (bài đăng qua admin) + src/content/posts.ts (bài dựng sẵn).
// middleware.ts dùng bảng này để 308 /en/blog/<slug-vi> -> /en/blog/<slug-en> và ngược lại;
// LanguageSwitcher và liên kết trong bài cũng dựa vào nó. Trước đây bảng gõ tay nên bài mới
// đăng qua admin bị thiếu (link đổi ngôn ngữ trỏ vào redirect 307).
// Chạy tự động trước `next build` (xem package.json). Thêm --check để chỉ báo lệch, không ghi.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const contentDir = path.join(root, "src", "content");
const outFile = path.join(contentDir, "blogSlugMap.generated.json");

const pairs = [];
const custom = JSON.parse(fs.readFileSync(path.join(contentDir, "custom_posts.json"), "utf8"));
for (const p of Array.isArray(custom) ? custom : []) pairs.push([p.slug, p.slug_en]);
const builtin = fs.readFileSync(path.join(contentDir, "posts.ts"), "utf8");
for (const m of builtin.matchAll(/\n\s{4}slug: "([^"]+)",\r?\n\s{4}slug_en: "([^"]+)",/g)) pairs.push([m[1], m[2]]);

const map = {};
for (const [vi, en] of pairs) {
  if (!vi || !en || vi === en) continue;
  if (map[vi] && map[vi] !== en) console.warn(`[slug-map] ${vi}: hai slug EN khác nhau (${map[vi]} / ${en}), giữ bản đầu`);
  else map[vi] = en;
}
const sorted = Object.fromEntries(Object.keys(map).sort().map((k) => [k, map[k]]));
const next = JSON.stringify(sorted, null, 2) + "\n";
const prev = fs.existsSync(outFile) ? fs.readFileSync(outFile, "utf8") : "";

if (process.argv.includes("--check")) {
  if (prev !== next) {
    console.error("[slug-map] blogSlugMap.generated.json lệch với bài viết. Chạy: node scripts/sync-blog-slug-map.mjs");
    process.exit(1);
  }
  console.log(`[slug-map] khớp (${Object.keys(sorted).length} cặp)`);
} else {
  if (prev !== next) fs.writeFileSync(outFile, next);
  console.log(`[slug-map] ${Object.keys(sorted).length} cặp slug VI->EN${prev === next ? " (không đổi)" : " (đã cập nhật)"}`);
}
