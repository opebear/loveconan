// Chỉ dùng ở thành phần chạy lúc dựng trang: đọc hình trong art/ để chèn thẳng vào HTML
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";

export const inlineArt = (name: string) => {
  const file = join(process.cwd(), "art", `${name}.svg`);
  return existsSync(file) ? readFileSync(file, "utf8") : "";
};
