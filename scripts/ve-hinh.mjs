// Vẽ lại toàn bộ hình minh họa trong art/ từ các hàm ở scripts/hinh/. Dùng: npm run ve-hinh
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import canh from "./hinh/canh.mjs";
import canhKid from "./hinh/canh-kid.mjs";
import cua from "./hinh/cua.mjs";
import vat from "./hinh/vat.mjs";

const root = join(import.meta.dirname, "..", "art");

// Cảnh dùng qua thẻ img. Mở kèm "#dong" thì chuyển động (màn chờ), không kèm thì đứng yên (thẻ nhỏ).
const style = `<style>.kanji{font-family:"Yu Mincho","Hiragino Mincho ProN","Noto Serif CJK JP","MS Mincho",serif;font-weight:900}
@media(prefers-reduced-motion:no-preference){svg:target .fx-snow{animation:s 34s steps(1020) infinite}svg:target .fx-fire{animation:f 1.1s ease-in-out infinite alternate}svg:target .fx-smoke{animation:k 6s ease-in-out infinite alternate}svg:target .fx-beam{animation:b 6s ease-in-out infinite alternate}svg:target .fx-glide{animation:g 5s ease-in-out infinite alternate}}
@keyframes s{to{transform:translateY(900px)}}@keyframes f{30%{transform:scale(1.04,.95) skewX(-2deg)}60%{transform:scale(.97,1.05) skewX(3deg)}to{transform:scale(1.02,1.01) skewX(-1deg)}}@keyframes k{to{transform:translate(-14px,-9px)}}@keyframes b{to{opacity:.42}}@keyframes g{from{transform:translate(-10px,5px)}to{transform:translate(12px,-7px)}}</style>`;

const sets = [
  ["canh", { ...canh, ...canhKid }, (s) => `<svg xmlns="http://www.w3.org/2000/svg" id="dong" viewBox="0 0 1600 900" width="1600" height="900" preserveAspectRatio="xMidYMid slice">${style}${s}</svg>`],
  ["cua", cua, (s) => `<svg viewBox="0 0 496 686" preserveAspectRatio="xMidYMin slice">${s}</svg>`],
  ["vat", vat, (s) => `<svg viewBox="0 0 400 210" preserveAspectRatio="xMidYMid slice">${s}</svg>`],
];
for (const [dir, list, wrap] of sets) {
  mkdirSync(join(root, dir), { recursive: true });
  for (const [name, draw] of Object.entries(list)) writeFileSync(join(root, dir, `${name}.svg`), wrap(draw().replace(/\n\s*/g, "")) + "\n");
  console.log(`art/${dir}: ${Object.keys(list).length} hình`);
}
