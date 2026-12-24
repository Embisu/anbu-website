import manifest from "@/content/webpManifest.generated.json";

// Ảnh trong public/ đã có bản .webp (sinh bởi scripts/make-webp.py, liệt kê bởi
// scripts/sync-webp-manifest.mjs lúc build). Ảnh không có trong danh sách giữ nguyên.
const available = new Set<string>(manifest as string[]);

/** Trả về bản .webp của một ảnh nội bộ nếu có, nếu không trả lại src gốc. */
export function webpSrc<T extends string | undefined>(src: T): T {
  if (!src || src[0] !== "/") return src;
  const cut = src.search(/[?#]/);
  const pathPart = cut === -1 ? src : src.slice(0, cut);
  if (!available.has(pathPart)) return src;
  return (pathPart.replace(/\.(jpe?g|png)$/i, ".webp") + (cut === -1 ? "" : src.slice(cut))) as T;
}
