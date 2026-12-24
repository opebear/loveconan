"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useOnline } from "@/components/online";
import { setPart, setWatched, useProgress } from "@/components/progress";
import { watchPlayer } from "@/components/youtube";
import { duration } from "@/data/episodes";
import type { Part } from "@/data/videos";

// Khung xem: màn chờ, dãy nút phần, nguồn video. Khung YouTube chỉ tải khi người xem bấm phát.
export default function Player({ id, title, parts, children }: { id: string; title: string; parts: Part[]; children: React.ReactNode }) {
  const { parts: saved, watched } = useProgress();
  const online = useOnline();
  const [playing, setPlaying] = useState(false);
  const [end, setEnd] = useState<"" | "het" | "loi">("");
  const box = useRef<HTMLDivElement>(null);
  const frame = useRef<HTMLIFrameElement>(null);
  const many = parts.length > 1;
  const i = Math.min(saved[id] ?? 0, parts.length - 1);
  const yt = parts[i]?.[1];

  useEffect(() => {
    if (!playing || !frame.current) return;
    return watchPlayer(frame.current, { end: () => setEnd("het"), error: () => setEnd("loi") });
  }, [playing, yt]);

  if (!yt) return <div className="player">{children}<div className="w-start"><span className="w-label"><b>Video tập này đang được cập nhật</b></span></div></div>;

  const [vn, , sec] = parts[i];
  const start = (k: number) => {
    setPart(id, k); setEnd(""); setPlaying(true);
    box.current?.scrollIntoView({ block: "nearest", behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  };
  const next = i + 1 < parts.length ? parts[i + 1] : null;
  const seen = watched.includes(id);

  return (
    <div className="w-video">
      <div className="player" ref={box}>
        {playing ? (
          <iframe key={yt} ref={frame} src={`https://www.youtube-nocookie.com/embed/${yt}?autoplay=1&rel=0&hl=vi&enablejsapi=1`} title={many ? `${title}, phần ${i + 1}` : title}
            allow="autoplay; encrypted-media; picture-in-picture" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen />
        ) : (
          <>
            {children}
            <button type="button" className="w-start" onClick={() => start(i)} disabled={!online}>
              <span className="w-play" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M8 5.2v13.6L19 12z" /></svg></span>
              <span className="w-label"><b>{!online ? "Đang mất mạng, chưa phát được" : many ? `${saved[id] ? "Xem tiếp" : "Xem"} phần ${i + 1}` : "Xem tập này"}</b>
              <small>Tập {vn}, {duration(sec)}</small></span>
            </button>
          </>
        )}
      </div>

      <div className="w-source">
        <a href={`https://www.youtube.com/watch?v=${yt}`} target="_blank" rel="noreferrer">Video: kênh POPS Anime <span aria-hidden="true">↗</span><span className="sr"> (mở trên YouTube)</span></a>
        <span>{many ? `Phần ${i + 1}/${parts.length}, tập ${vn}` : `Tập ${vn}`}, {duration(sec)}</span>
      </div>

      {end && (
        <div className="w-after" role="status">
          {end === "loi" ? (
            <><p><b>Video này không phát được ở đây.</b> Thử mở trên YouTube, hoặc báo để trang thay link.</p><span><a className="btn" href={`https://www.youtube.com/watch?v=${yt}`} target="_blank" rel="noreferrer">Mở trên YouTube</a><Link className="btn ghost" href="/gop-y">Báo link hỏng</Link></span></>
          ) : next ? (
            <><p>Hết phần {i + 1}. Phần kế là tập {next[0]}, {duration(next[2])}.</p><button type="button" className="btn" onClick={() => start(i + 1)}>Xem phần {i + 2}</button></>
          ) : seen ? (
            <p>Hết tập. Bạn đã đánh dấu tập này rồi.</p>
          ) : (
            <><p>Hết tập rồi. Ghi vào sổ thám tử nhé?</p><button type="button" className="btn" onClick={() => setWatched(id, true)}>Đánh dấu đã xem</button></>
          )}
        </div>
      )}

      {many && (
        <div className="w-parts" role="group" aria-label="Chọn phần">
          {parts.map(([n, y, m], k) => (
            <button key={y} type="button" aria-pressed={k === i} aria-label={`Phần ${k + 1}, tập ${n}, ${duration(m)}`} onClick={() => start(k)}>
              <b>Phần {k + 1}</b><small>Tập {n}</small>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
