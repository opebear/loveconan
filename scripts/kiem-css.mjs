// Tìm lớp CSS trùng tên giữa các tệp. Dùng: npm run kiem-css
// Next giữ CSS của trang đã mở khi chuyển trang: hai tệp dùng chung một tên lớp thì mở trang này xong quay lại trang kia sẽ vỡ hình.
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const dir = join(import.meta.dirname, "..", "components");
const shared = new Set(["Site.css", "TopNav.css", "CaseMenu.css"]); // luôn có mặt ở mọi trang
const ok = new Set(["btn", "gold", "ghost", "scene", "stage", "kanji", "sr"]); // thành phần dùng chung có chủ ý
const files = readdirSync(dir).filter((f) => f.endsWith(".css"));
const classes = (s) => [...s.matchAll(/\.([A-Za-z_][\w-]*)/g)].map((m) => m[1]);
const parsed = files.map((name) => {
  const css = readFileSync(join(dir, name), "utf8").replace(/\/\*[\s\S]*?\*\//g, "").replace(/url\("[^"]*"\)/g, "url()");
  const selectors = [...css.matchAll(/([^{}]+)\{/g)].flatMap((m) => (m[1].trim().startsWith("@") ? [] : m[1].split(/,(?![^(]*\))/))).map((s) => s.trim()).filter((s) => classes(s).length);
  return { name, selectors, used: new Set(selectors.flatMap(classes)) };
});
// Bộ chọn của tệp A mà mọi lớp trong đó đều có ở tệp B thì có thể đè lên phần tử của B
const bad = parsed.flatMap((a) => parsed.filter((b) => b !== a && !(shared.has(a.name) && shared.has(b.name))).flatMap((b) =>
  a.selectors.filter((s) => { const c = classes(s).filter((x) => !ok.has(x)); return c.length > 0 && c.every((x) => b.used.has(x)); }).map((s) => `${a.name}: "${s}" trùng lớp với ${b.name}`)));
console.log(bad.length ? [...new Set(bad)].join("\n") : `Không có lớp trùng tên giữa ${files.length} tệp CSS`);
process.exitCode = bad.length ? 1 : 0;
