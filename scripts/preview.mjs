// Xem thử bản xuất tĩnh trong out/ đúng như trên GitHub Pages: /duong-dan trỏ tới duong-dan.html, sai thì trả 404.html
// Dùng: npm run build && npm run preview    (đổi cổng: PORT=4000, đường dẫn gốc: PAGES_BASE_PATH=/loveconan)
import { createReadStream, existsSync, statSync } from "node:fs";
import { createServer } from "node:http";
import { extname, join, normalize, sep } from "node:path";

const root = join(import.meta.dirname, "..", "out");
const base = process.env.PAGES_BASE_PATH ?? "";
const port = Number(process.env.PORT ?? 3000);
const types = { ".html": "text/html; charset=utf-8", ".js": "text/javascript", ".css": "text/css", ".json": "application/json", ".webmanifest": "application/manifest+json", ".txt": "text/plain; charset=utf-8", ".xml": "application/xml", ".svg": "image/svg+xml", ".png": "image/png", ".webp": "image/webp", ".jpg": "image/jpeg", ".ico": "image/x-icon", ".woff2": "font/woff2" };
// Bản dựng trên Windows đặt tệp nạp trước vào thư mục con (__next.xem/$d$tap/__PAGE__.txt), trên Linux thì nối bằng dấu chấm
const windowsSegment = (p) => p.replace(/__next\.(?!_)(.+)\.txt$/, (_, s) => `__next.${s.replaceAll(".", "/")}.txt`);
const isFile = (p) => existsSync(p) && statSync(p).isFile();

if (!existsSync(root)) {
  console.error("Chưa có thư mục out/. Chạy npm run build trước.");
  process.exit(1);
}

createServer((req, res) => {
  const path = decodeURIComponent(new URL(req.url, "http://x").pathname);
  const inside = path === base || path.startsWith(`${base}/`);
  const file = normalize(join(root, inside ? path.slice(base.length) : "/khong-co"));
  const hit = (file === root || file.startsWith(root + sep)) && [file, `${file}.html`, join(file, "index.html"), windowsSegment(file)].find(isFile);
  const send = hit || join(root, "404.html");
  res.writeHead(hit ? 200 : 404, { "content-type": types[extname(send)] ?? "application/octet-stream" });
  createReadStream(send).pipe(res);
}).listen(port, "127.0.0.1", () => console.log(`http://127.0.0.1:${port}${base}/`));
