"use client";
// Nghe trạng thái của khung YouTube đã nhúng (giây đang xem, hết video, video lỗi) bằng IFrame Player API chính thức.
// Tệp của YouTube chỉ tải khi người xem bấm phát. Không tải được thì video vẫn chạy, chỉ thiếu lời nhắc phần kế.
type Event = { data: number };
type Video = { getCurrentTime?: () => number; getDuration?: () => number; getPlayerState?: () => number };
type YT = { Player: new (el: HTMLIFrameElement, o: { events: { onStateChange: (e: Event) => void; onError: (e: Event) => void } }) => Video };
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

// at: giây đang xem và độ dài video, báo mỗi 2 giây khi đang phát, lúc tạm dừng và lúc rời trang
export function watchPlayer(el: HTMLIFrameElement, on: { at: (sec: number, total: number) => void; end: () => void; error: (code: number) => void }) {
  let live = true, video: Video | null = null;
  // Hỏi thẳng trình phát: video tự chạy có thể bắt đầu trước khi kịp nghe sự kiện đầu tiên
  const playing = () => video?.getPlayerState?.();
  const report = () => {
    if (!live || (playing() !== 1 && playing() !== 2)) return;
    const sec = video?.getCurrentTime?.(), total = video?.getDuration?.();
    if (sec !== undefined && total) on.at(sec, total);
  };
  const timer = setInterval(() => { if (playing() === 1) report(); }, 2000);
  window.addEventListener("pagehide", report);
  load().then((yt) => {
    if (!live) return;
    video = new yt.Player(el, { events: {
      onStateChange: (e) => { if (!live) return; if (e.data === 0) on.end(); else report(); },
      onError: (e) => { if (live) on.error(e.data); },
    } });
  }).catch(() => {});
  return () => { report(); live = false; clearInterval(timer); window.removeEventListener("pagehide", report); };
}
