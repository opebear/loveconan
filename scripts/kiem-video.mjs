// Kiểm mọi video trong data/videos.ts: còn mở được, còn cho nhúng, đúng kênh, xem được ở Việt Nam.
// Kèm theo: ghi ngày đăng thật của từng video vào data/ngay-dang.json, máy tìm kiếm cần ngày này để nhận video.
// Dùng: npm run kiem-video    Thoát mã 1 nếu có video hỏng. Chạy ở Việt Nam vì YouTube trả kết quả theo nước.
import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OWNER = "POPS Anime";
const data = join(import.meta.dirname, "..", "data"), dateFile = join(data, "ngay-dang.json");
const src = readFileSync(join(data, "videos.ts"), "utf8"), dates = JSON.parse(readFileSync(dateFile, "utf8"));
const where = new Map();
let card = "";
for (const line of src.split("\n")) {
  card = line.match(/^ {2}"([\w-]+)": \[/)?.[1] ?? card;
  const m = line.match(/^ {4}\["([^"]+)", "([\w-]{11})", \d+\]/);
  if (m) where.set(m[2], [...(where.get(m[2]) ?? []), `${card} (tập ${m[1]})`]);
}

async function check(id) {
  for (let turn = 0; turn < 2; turn++) {
    try {
      const res = await fetch(`https://www.youtube.com/watch?v=${id}&hl=vi`, { headers: { "user-agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/143 Safari/537.36", "accept-language": "vi" }, signal: AbortSignal.timeout(20000) });
      const html = await res.text(), get = (re) => html.match(re)?.[1];
      const status = get(/"playabilityStatus":\{"status":"(\w+)"/), countries = get(/"availableCountries":\[([^\]]*)\]/);
      if (!status) throw new Error("không đọc được trang");
      if (status !== "OK") return `không phát được (${status})`;
      if (get(/"playableInEmbed":(true|false)/) !== "true") return "cấm nhúng";
      if (get(/"ownerChannelName":"([^"]*)"/) !== OWNER) return "không phải kênh " + OWNER;
      if (countries && !countries.includes('"VN"')) return "không xem được ở Việt Nam";
      dates[id] = get(/"uploadDate":"([^"]+)"/) ?? dates[id];
      return "";
    } catch (e) {
      if (turn) return `chưa kiểm được (${e.message})`;
    }
  }
}

const ids = [...where.keys()], bad = [];
await Promise.all(Array.from({ length: 8 }, async () => {
  for (let id; (id = ids.pop()); ) {
    const why = await check(id);
    if (why) bad.push(`${where.get(id).join(", ")}: ${why}  https://www.youtube.com/watch?v=${id}`);
  }
}));
writeFileSync(dateFile, JSON.stringify(Object.fromEntries([...where.keys()].sort().filter((id) => dates[id]).map((id) => [id, dates[id]])), null, 2) + "\n");
const undated = [...where.keys()].filter((id) => !dates[id]);
if (undated.length) console.log(`Chưa lấy được ngày đăng của ${undated.length} video: ${undated.join(", ")}`);
console.log(`Đã kiểm ${where.size} video, hỏng ${bad.length}.`);
if (bad.length) { console.log(bad.sort().join("\n")); process.exitCode = 1; }
