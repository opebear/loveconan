"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useOnline } from "@/components/online";
import { setPart, setTime, setWatched, useProgress } from "@/components/progress";
import { watchPlayer } from "@/components/youtube";
import { duration } from "@/data/episodes";
import type { Part } from "@/data/videos";

const clock = (s: number) => `${s >= 3600 ? `${Math.floor(s / 3600)}:` : ""}${String(Math.floor(s / 60) % 60).padStart(s >= 3600 ? 2 : 1, "0")}:${String(s % 60).padStart(2, "0")}`;

// Khung xem: màn chờ, dãy nút phần, nguồn video. Khung YouTube chỉ tải khi người xem bấm phát.
type After = { href: string; title: string; label: string };

export default function Player({ id, title, parts, after, children }: { id: string; title: string; parts: Part[]; after: After; children: React.ReactNode }) {
  const { parts: saved, times } = useProgress();
  const online = useOnline();
  const [playing, setPlaying] = useState(false);
  const [end, setEnd] = useState<"" | "het" | "loi">("");
  // Đang phát thì giữ nguyên phần và giây bắt đầu, để khung không tải lại khi tiến độ được lưu
  const [at, setAt] = useState({ part: 0, from: 0 });
  const box = useRef<HTMLDivElement>(null);
  const frame = useRef<HTMLIFrameElement>(null);
  const many = parts.length > 1;
  const i = Math.min(playing ? at.part : saved[id] ?? 0, parts.length - 1);
  const yt = parts[i]?.[1];

  useEffect(() => {
    if (!playing || !frame.current) return;
    const last = i === parts.length - 1;
    return watchPlayer(frame.current, {
      // Mười giây đầu và nửa phút cuối thì không nhớ, lần sau xem từ đầu
      at: (sec, total) => setTime(yt, sec < 10 || sec > total - 30 ? 0 : sec),
      end: () => { setTime(yt, 0); if (last) setWatched(id, true); else setPart(id, i + 1); setEnd("het"); },
      error: () => setEnd("loi"),
    });
  }, [playing, yt, id, i, parts.length]);

  if (!yt) return <div className="player">{children}<div className="w-start"><span className="w-label"><b>Video tập này đang được cập nhật</b></span></div></div>;

  const [vn, , sec] = parts[i];
  const resume = times[yt] ?? 0;
  const start = (k: number, from = times[parts[k][1]] ?? 0) => {
    setPart(id, k); setEnd("");
    if (!from) setTime(parts[k][1], 0);
    if (!playing || k !== i) setAt({ part: k, from });
    setPlaying(true);
    box.current?.scrollIntoView({ block: "nearest", behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  };
  const next = i + 1 < parts.length ? parts[i + 1] : null;

  return (
    <div className="w-video">
      <div className="player" ref={box}>
        {playing ? (
          <iframe key={yt} ref={frame} src={`https://www.youtube-nocookie.com/embed/${yt}?autoplay=1&rel=0&hl=vi&enablejsapi=1${at.from ? `&start=${at.from}` : ""}`} title={many ? `${title}, phần ${i + 1}` : title}
            allow="autoplay; encrypted-media; picture-in-picture" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen />
        ) : (
          <>
            {children}
            <button type="button" className="w-start" onClick={() => start(i)} disabled={!online}>
              <span className="w-play" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M8 5.2v13.6L19 12z" /></svg></span>
              <span className="w-label"><b>{!online ? "Đang mất mạng, chưa phát được" : many ? `${saved[id] || resume ? "Xem tiếp" : "Xem"} phần ${i + 1}${resume ? `, từ ${clock(resume)}` : ""}` : resume ? `Xem tiếp từ ${clock(resume)}` : "Xem tập này"}</b>
              <small>Tập {vn}, {duration(sec)}</small></span>
            </button>
          </>
        )}
      </div>

      <div className="w-source">
        <a href={`https://www.youtube.com/watch?v=${yt}`} target="_blank" rel="noreferrer">Video: kênh POPS Anime <span aria-hidden="true">↗</span><span className="sr"> (mở trên YouTube)</span></a>
        <span>{many ? `Phần ${i + 1}/${parts.length}, tập ${vn}` : `Tập ${vn}`}, {duration(sec)}</span>
        {!playing && resume > 0 && <button type="button" onClick={() => start(i, 0)} disabled={!online}>Xem từ đầu</button>}
      </div>

      {end && (
        <div className="w-after" role="status">
          {end === "loi" ? (
            <><p><b>Video này không phát được ở đây.</b> Thử mở trên YouTube, hoặc báo để trang thay link.</p><span><a className="btn" href={`https://www.youtube.com/watch?v=${yt}`} target="_blank" rel="noreferrer">Mở trên YouTube</a><Link className="btn ghost" href="/gop-y">Báo link hỏng</Link></span></>
          ) : next ? (
            <><p>Hết phần {i + 1}. Phần kế là tập {next[0]}, {duration(next[2])}.</p><button type="button" className="btn" onClick={() => start(i + 1)}>Xem phần {i + 2}</button></>
          ) : (
            <><p>Hết tập, đã đánh dấu là đã xem. {after.title}</p><Link className="btn" href={after.href}>{after.label}</Link></>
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
