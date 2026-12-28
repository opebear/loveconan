"use client";
import Link from "next/link";
import { Icon, ThreadPin } from "@/components/art";
import Scene, { hasScene } from "@/components/Scene";
import { play } from "@/components/sound";
import { setHide, useProgress } from "@/components/progress";
import type { CaseFile } from "@/data/cases";
import "./Stage.css";
import "./RanBoard.css";

// [trái, trên, góc xoay] của 6 bưu thiếp trên khung 1440x836
const spots = [[500, 56, -4], [830, 28, 3], [1136, 166, -3], [1110, 426, 4], [800, 586, -3], [480, 556, 3]];

// Chuyên đề Shinichi & Ran: sáu bưu thiếp, một sợi chỉ, đọc theo thứ tự
export default function RanBoard({ file }: { file: CaseFile }) {
  const { watched, hide } = useProgress();
  const eps = file.episodes;
  const count = eps.filter((e) => watched.includes(e.id)).length;
  const done = count === eps.length;
  const next = eps.find((e) => !watched.includes(e.id)) ?? eps[0];

  return (
    <main className="ran stagebox">
      <div className="stagefit">
        <div className="stage">
          <svg className="ran-thread stage-only-wide" viewBox="0 0 1440 836" aria-hidden="true">
            <circle cx="880" cy="366" r="170" fill="#fff3e4" opacity=".55" />
            <path d="M631 66C740 -4 860 -4 961 38S1220 86 1267 176 1370 336 1241 436 1080 536 931 596 760 526 611 566" fill="none" stroke="#b3273f" strokeWidth="4" />
          </svg>

          <section className="ran-intro">
            <h1>Shinichi<br />và Ran</h1>
            <p>Sáu bưu thiếp, một sợi chỉ. Đọc lần lượt, vì chuyện này chỉ đúng khi theo thứ tự.</p>
            <Link href={`/xem/${next.id}`} className="btn ran-cta">{done ? "Đọc lại từ đầu" : count ? `Mở bưu thiếp kế: tập ${next.number}` : "Mở bưu thiếp đầu"}</Link>
            <div className="ran-hide">
              <button type="button" role="switch" aria-checked={hide} aria-labelledby="ran-hide" onClick={() => { setHide(!hide); play("clack"); }} />
              <p><b id="ran-hide">Giấu tình tiết</b><br />Chỉ hiện tên tập và nơi chốn cho tới khi bạn xem xong.</p>
            </div>
          </section>

          <p className="ran-ask">{done ? "Tớ về rồi đây." : "Bao giờ cậu về?"}</p>

          <ol className="ran-cards" aria-label="Các bưu thiếp, theo thứ tự">
            {eps.map((e, i) => {
              const [x, y, r] = spots[i] ?? [0, 0, 0];
              const seen = watched.includes(e.id);
              return (
                <li key={e.id} className={`ran-card${seen ? " seen" : ""}${e.id === next.id && !done ? " next" : ""}`} style={{ "--x": `${x}px`, "--y": `${y}px`, "--r": `${r}deg` } as React.CSSProperties}>
                  <Link href={`/xem/${e.id}`} onClick={() => play("rustle")}>
                    <i>Tập {e.number}</i>
                    <span className="ran-jp">Bản Nhật {e.jp}</span>
                    <span className="ran-stamp">{hasScene(e.id) ? <Scene id={e.id} /> : <span><Icon name={e.icon} size={32} color="#fff" width={3.6} /></span>}</span>
                    {seen && <span className="ran-mark">Đã xem</span>}
                    <b>{e.title}</b>
                    <small>{hide && !seen ? e.teaser ?? "Đang giấu" : e.note}</small>
                  </Link>
                </li>
              );
            })}
          </ol>

          <svg className="ran-pins stage-only-wide" viewBox="0 0 1440 836" aria-hidden="true">
            {spots.map(([x, y]) => <ThreadPin key={x} x={x + 131} y={y - 1} r={8} />)}
          </svg>
        </div>
      </div>
    </main>
  );
}
