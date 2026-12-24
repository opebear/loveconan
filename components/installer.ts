"use client";
// Lời mời cài đặt của trình duyệt (Chrome, Edge, Cốc Cốc) chỉ báo một lần lúc tải trang nên phải giữ lại
type Prompt = Event & { prompt: () => Promise<void>; userChoice: Promise<{ outcome: string }> };
let ask: Prompt | null = null;
const subs = new Set<() => void>();
const set = (p: Prompt | null) => { ask = p; subs.forEach((f) => f()); };

export const getAsk = () => ask;
export const onAsk = (f: () => void) => { subs.add(f); return () => { subs.delete(f); }; };
export async function install() {
  const p = ask;
  if (!p) return;
  await p.prompt();
  await p.userChoice;
  set(null);
}

export function startPwa() {
  const keep = (e: Event) => { e.preventDefault(); set(e as Prompt); }, done = () => set(null);
  window.addEventListener("beforeinstallprompt", keep);
  window.addEventListener("appinstalled", done);
  // sw.js nằm cạnh manifest, nhờ vậy đúng cả khi web ở /loveconan
  const manifest = document.querySelector<HTMLLinkElement>('link[rel="manifest"]')?.href;
  if (process.env.NODE_ENV === "production" && manifest && "serviceWorker" in navigator) navigator.serviceWorker.register(new URL("sw.js", manifest)).catch(() => {});
  return () => { window.removeEventListener("beforeinstallprompt", keep); window.removeEventListener("appinstalled", done); };
}
