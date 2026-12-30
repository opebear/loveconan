// Vẽ lại toàn bộ hình minh họa trong art/ từ các hàm ở scripts/hinh/. Dùng: npm run ve-hinh
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import canh from "./hinh/canh.mjs";
import canhDen from "./hinh/canh-den.mjs";
import canhKid from "./hinh/canh-kid.mjs";
import canhNhi from "./hinh/canh-nhi.mjs";
import canhTau from "./hinh/canh-tau.mjs";
import canhThu from "./hinh/canh-thu.mjs";
import cua from "./hinh/cua.mjs";
import doi, { muc, tram } from "./hinh/doi.mjs";
import hangXom, { muc as mucHx, tram as tramHx } from "./hinh/hang-xom.mjs";
import the from "./hinh/the.mjs";
import vat from "./hinh/vat.mjs";

const root = join(import.meta.dirname, "..", "art");

// Cảnh dùng qua thẻ img. Mở kèm "#dong" thì chuyển động (màn chờ), không kèm thì đứng yên (thẻ nhỏ).
// Mỗi loại chuyển động là một lớp fx-*, chỉ ghi vào những cảnh có dùng: [animation, keyframes]
const kanji = `.kanji{font-family:"Yu Mincho","Hiragino Mincho ProN","Noto Serif CJK JP","MS Mincho",serif;font-weight:900}`;
const fx = {
  snow: ["34s steps(1020) infinite", "to{transform:translateY(900px)}"],
  rain: ["1.3s steps(39) infinite", "to{transform:translate(-198px,900px)}"],
  fire: ["1.1s ease-in-out infinite alternate", "30%{transform:scale(1.04,.95) skewX(-2deg)}60%{transform:scale(.97,1.05) skewX(3deg)}to{transform:scale(1.02,1.01) skewX(-1deg)}"],
  smoke: ["6s ease-in-out infinite alternate", "to{transform:translate(-14px,-9px)}"],
  beam: ["6s ease-in-out infinite alternate", "to{opacity:.42}"],
  glide: ["5s ease-in-out infinite alternate", "from{transform:translate(-10px,5px)}to{transform:translate(12px,-7px)}"],
  nhay: ["1.6s ease-in-out infinite", "50%{opacity:.18}"], // đèn xe tuần tra: chậm hơn hẳn mức ba lần một giây có thể gây khó chịu
};
const style = (s) => {
  const used = Object.entries(fx).filter(([k]) => s.includes(`fx-${k}`));
  const move = used.map(([k, [a]]) => `svg:target .fx-${k}{animation:${k} ${a}}`).join("") + (s.includes("fx-tre") ? "svg:target .fx-tre{animation-delay:-.8s}" : "");
  return `<style>${s.includes("kanji") ? kanji : ""}${move && `@media(prefers-reduced-motion:no-preference){${move}}`}${used.map(([k, [, f]]) => `@keyframes ${k}{${f}}`).join("")}</style>`;
};

const sets = [
  ["canh", { ...canh, ...canhKid, ...canhNhi, ...canhTau, ...canhDen, ...canhThu }, (s) => `<svg xmlns="http://www.w3.org/2000/svg" id="dong" viewBox="0 0 1600 900" width="1600" height="900" preserveAspectRatio="xMidYMid slice">${style(s)}${s}</svg>`],
  ["cua", cua, (s) => `<svg viewBox="0 0 496 686" preserveAspectRatio="xMidYMin slice">${s}</svg>`],
  ["doi", doi, (s) => { const [nen, nv] = s.split("<!--nv-->"); return `<svg viewBox="0 0 600 800" preserveAspectRatio="xMidYMid slice"><defs>${tram}</defs>${nen}${muc(nv)}</svg>`; }],
  // Cùng nhân vật nhưng bỏ nền: người dẫn đường ở các trang, sticker
  ["nguoi", doi, (s) => { const [nen, nv] = s.split("<!--nv-->"); return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="40 0 520 800" width="520" height="800"><defs>${tram}</defs>${nen.match(/^<defs>.*?<\/defs>/)?.[0] ?? ""}${muc(nv)}</svg>`; }],
  // Lớp "mat", "dieu", "khoi" trong hình chuyển động nhờ PersonCard.css
  ["hang-xom", hangXom, (s) => { const [nen, nv] = s.split("<!--nv-->"); return `<svg viewBox="0 0 600 800" preserveAspectRatio="xMidYMid slice"><defs>${tramHx}</defs>${nen}${mucHx(nv)}</svg>`; }],
  ["the", the, (s) => `<svg viewBox="0 0 600 800" preserveAspectRatio="xMidYMid slice">${s}</svg>`],
  ["vat", vat, (s) => `<svg viewBox="0 0 400 210" preserveAspectRatio="xMidYMid slice">${s}</svg>`],
];
for (const [dir, list, wrap] of sets) {
  mkdirSync(join(root, dir), { recursive: true });
  for (const [name, draw] of Object.entries(list)) writeFileSync(join(root, dir, `${name}.svg`), wrap(draw().replace(/\n\s*/g, "")) + "\n");
  console.log(`art/${dir}: ${Object.keys(list).length} hình`);
}
