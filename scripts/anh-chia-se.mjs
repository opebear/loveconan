// Tạo ảnh xem trước khi chia sẻ link (1200x630) cho từng chuyên đề, từng tập, ghi vào public/chia-se/.
// Dùng: npm run build, rồi npm run anh-chia-se [tên...]    Ví dụ: npm run anh-chia-se kid-76 kaito-kid
// Cần Node 22 trở lên và Edge hoặc Chrome trên máy (đường dẫn khác thì đặt biến BROWSER).
import { spawn } from "node:child_process";
import { existsSync, mkdirSync, mkdtempSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const root = join(import.meta.dirname, ".."), out = join(root, "public", "chia-se"), PORT = 4517;
const names = (dir) => readdirSync(join(root, "out", dir)).filter((f) => f.endsWith(".html")).map((f) => f.slice(0, -5));
const only = process.argv.slice(2);
const jobs = [...names("ho-so").map((n) => ["ho-so", n]), ...names("xem").map((n) => ["xem", n])].filter(([, n]) => !only.length || only.includes(n));
const exe = [process.env.BROWSER, "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe", "C:/Program Files/Google/Chrome/Application/chrome.exe", "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome", "/usr/bin/google-chrome"].find((p) => p && existsSync(p));
if (!exe) throw new Error("Không thấy Edge hoặc Chrome, đặt biến BROWSER là đường dẫn trình duyệt.");

// Trang tập: phủ lên trang một thẻ gồm cảnh ở banner, số tập và tên. Trang chuyên đề: giữ nguyên, chỉ bỏ thanh đầu trang.
const dress = `(async () => {
  const css = document.createElement("style"), from = document.querySelector(".bn-scene, .w-scene");
  css.textContent = "*{animation:none!important;transition:none!important}.topbar,.foot{display:none!important}html,body{overflow:hidden!important}.nhi-badge .scene{filter:none!important}.hei-window::after{translate:0 calc(8px - 100%)!important}.den-photo .scene{filter:none!important}.cs{position:fixed;inset:0;z-index:999;background:var(--screen);color:#fff}.cs>img,.cs>svg{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:50% 50%;mask:none}.cs::after{content:'';position:absolute;inset:38% 0 0;background:linear-gradient(#05070f00,#05070fe6 72%)}.cs em,.cs strong,.cs i{position:absolute;z-index:1;font-style:normal}.cs em{left:56px;bottom:var(--up);font-size:34px;font-weight:800;color:#ffd98a}.cs strong{left:56px;right:300px;bottom:44px;font:700 52px/1.18 var(--head),'Be Vietnam Pro',sans-serif;font-variant-numeric:lining-nums;text-wrap:balance}.cs i{right:56px;bottom:52px;font-size:30px;font-weight:800}.giay{color:#22324d}.giay::after{background:linear-gradient(#fbf5e100,#fbf5e1 72%)}.giay em{color:#a12a21}";
  document.head.append(css);
  let title;
  if (from) {
    const card = document.createElement("div"), art = from.cloneNode(true), theme = document.querySelector("main").dataset.theme;
    const text = (tag, s) => { const e = document.createElement(tag); e.textContent = s; card.append(e); return e; };
    if (art.src) art.src = art.src.replace("#dong", "");
    card.className = "watch cs" + (!art.src && theme === "tham-tu-nhi" ? " giay" : "");
    card.dataset.theme = theme;
    card.append(art);
    const no = document.querySelector(".w-no").cloneNode(true);
    no.querySelector("span").remove();
    text("em", no.textContent.trim());
    title = text("strong", document.querySelector("h1").textContent);
    text("i", "LoveConan");
    document.body.append(card);
  }
  const images = [...document.querySelectorAll(from ? ".cs img" : "main img")];
  for (const i of images) i.loading = "eager";
  await document.fonts.ready;
  for (let i = 0; i < 100 && !images.every((x) => x.complete && x.naturalWidth); i++) await new Promise((r) => setTimeout(r, 50));
  if (title) title.parentNode.style.setProperty("--up", 44 + title.offsetHeight + 12 + "px");
  await new Promise((r) => setTimeout(r, 300));
  if (!images.every((x) => x.naturalWidth)) return "thiếu hình";
  if (title && !/[0-9]/.test(document.querySelector(".cs em").textContent)) return "thiếu số tập";
  return title && (title.scrollWidth > title.clientWidth || title.offsetHeight > 200) ? "tên dài quá khung" : "";
})()`;

const profile = mkdtempSync(join(tmpdir(), "anh-chia-se-"));
const server = spawn(process.execPath, [join(root, "scripts", "preview.mjs")], { env: { ...process.env, PORT }, stdio: "ignore" });
const browser = spawn(exe, ["--headless=new", "--remote-debugging-port=0", "--hide-scrollbars", "--no-first-run", `--user-data-dir=${profile}`, "about:blank"], { stdio: ["ignore", "ignore", "pipe"] });
try {
  const ws = await new Promise((ok, no) => { let log = ""; browser.stderr.on("data", (d) => { const m = (log += d).match(/ws:\/\/\S+/); if (m) ok(m[0]); }); setTimeout(() => no(new Error("Trình duyệt không mở được")), 20000); });
  const base = process.env.PAGES_BASE_PATH ?? "", host = new URL(ws).host;
  mkdirSync(out, { recursive: true });
  const shoot = async ([dir, name]) => {
    const tab = await (await fetch(`http://${host}/json/new?about:blank`, { method: "PUT" })).json(), sock = new WebSocket(tab.webSocketDebuggerUrl), wait = new Map(), events = new Map();
    await new Promise((r) => { sock.onopen = r; });
    sock.onmessage = (e) => { const m = JSON.parse(e.data); (m.id ? wait.get(m.id) : events.get(m.method))?.(m); };
    let n = 0;
    const send = (method, params = {}) => new Promise((ok, no) => { wait.set(++n, (m) => (m.error ? no(new Error(m.error.message)) : ok(m.result))); sock.send(JSON.stringify({ id: n, method, params })); });
    const wide = dir === "ho-so"; // chuyên đề vẽ cho khung rộng 1440, thu lại còn 1200
    await send("Page.enable");
    await send("Emulation.setDeviceMetricsOverride", { width: wide ? 1440 : 1200, height: wide ? 756 : 630, deviceScaleFactor: wide ? 1200 / 1440 : 1, mobile: false });
    const loaded = new Promise((r) => events.set("Page.loadEventFired", r));
    await send("Page.navigate", { url: `http://127.0.0.1:${PORT}${base}/${dir}/${name}` });
    await loaded;
    const { result, exceptionDetails } = await send("Runtime.evaluate", { expression: dress, awaitPromise: true, returnByValue: true });
    const why = exceptionDetails ? exceptionDetails.exception?.description ?? "lỗi script" : result.value;
    if (why) { console.log(`${name}: ${why}`); process.exitCode = 1; }
    const { data } = await send("Page.captureScreenshot", { format: "jpeg", quality: 82 });
    writeFileSync(join(out, `${name}.jpg`), Buffer.from(data, "base64"));
    await fetch(`http://${host}/json/close/${tab.id}`);
  };
  const queue = [...jobs];
  await Promise.all(Array.from({ length: 4 }, async () => { for (let j; (j = queue.shift()); ) await shoot(j); }));
  console.log(`Đã tạo ${jobs.length} ảnh trong public/chia-se/`);
} finally {
  server.kill();
  await new Promise((r) => { browser.on("exit", r); browser.kill(); setTimeout(r, 3000); });
  try { rmSync(profile, { recursive: true, force: true, maxRetries: 5, retryDelay: 300 }); } catch { /* trình duyệt còn giữ tệp thì để hệ điều hành dọn */ }
}
