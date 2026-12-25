"use client";
// Nghe trạng thái của khung YouTube đã nhúng (hết video, video lỗi) bằng IFrame Player API chính thức.
// Tệp của YouTube chỉ tải khi người xem bấm phát. Không tải được thì video vẫn chạy, chỉ thiếu lời nhắc phần kế.
type Event = { data: number };
type YT = { Player: new (el: HTMLIFrameElement, o: { events: { onStateChange: (e: Event) => void; onError: (e: Event) => void } }) => unknown };
type W = Window & { YT?: Partial<YT>; onYouTubeIframeAPIReady?: () => void };

let api: Promise<YT> | null = null;
const load = () => (api ??= new Promise<YT>((ok, no) => {
  const w = window as W;
  if (w.YT?.Player) return ok(w.YT as YT);
  w.onYouTubeIframeAPIReady = () => ok(w.YT as YT);
  const s = document.createElement("script");
  s.src = "https://www.youtube.com/iframe_api";
  s.onerror = () => { api = null; no(new Error("iframe_api")); };
  document.head.append(s);
}));

export function watchPlayer(el: HTMLIFrameElement, on: { end: () => void; error: (code: number) => void }) {
  let live = true;
  load().then((yt) => { if (live) new yt.Player(el, { events: { onStateChange: (e) => { if (live && e.data === 0) on.end(); }, onError: (e) => { if (live) on.error(e.data); } } }); }).catch(() => {});
  return () => { live = false; };
}
