"use client";
import Link from "next/link";
import { useState } from "react";
import { Icon, ThreadPin } from "@/components/art";
import Scene, { hasScene } from "@/components/Scene";
import { play } from "@/components/sound";
import { useProgress } from "@/components/progress";
import type { CaseFile } from "@/data/cases";
import "./Stage.css";
import "./DenBoard.css";

// [trái, trên, góc xoay] của 6 hồ sơ trên khung 1440x836; hàng dưới đi ngược từ phải sang trái
const spots = [[430, 56, -3], [770, 96, 2], [1120, 48, -2], [1130, 436, 3], [780, 476, -2], [440, 446, 2]];
const pins = spots.map(([x, y]) => [x + 113, y + 8]);
const corner = [[1400, 106], [1400, 406]]; // hai ghim góc để chỉ quấn qua bên phải
const curve = (a: number[], b: number[], sag: number) => `M${a[0]} ${a[1]}Q${(a[0] + b[0]) / 2} ${(a[1] + b[1]) / 2 + sag} ${b[0]} ${b[1]}`;
// Đoạn chỉ thứ k nối hồ sơ k với hồ sơ k + 1
const links = [
  curve(pins[0], pins[1], 26),
  curve(pins[1], pins[2], 26),
  `${curve(pins[2], corner[0], 4)}L${corner[1].join(" ")}Q${(corner[1][0] + pins[3][0]) / 2} ${(corner[1][1] + pins[3][1]) / 2 + 4} ${pins[3].join(" ")}`,
  curve(pins[3], pins[4], 26),
  curve(pins[4], pins[5], 26),
];

// Chuyên đề Áo Đen: phòng tối, xem xong hồ sơ nào thì sợi chỉ chạy tới đó và một dòng bôi đen được mở
export default function DenBoard({ file }: { file: CaseFile }) {
  const { watched } = useProgress();
  const [reveal, setReveal] = useState(false);
  const eps = file.episodes;
  const seen = eps.map((e) => watched.includes(e.id));
  const count = seen.filter(Boolean).length;
  const run = seen.includes(false) ? seen.indexOf(false) : eps.length; // số hồ sơ đã xem liền mạch từ đầu
  const next = eps[run] ?? eps[0];
  const done = count === eps.length;

  return (
    <main className="den stagebox">
      <div className="stagefit">
        <div className="stage">
          <section className="den-intro">
            <h1>Tổ chức<br />Áo Đen</h1>
            <p>Sáu hồ sơ nối nhau bằng một sợi chỉ. Xem xong hồ sơ nào, sợi chỉ chạy tới đó và một dòng bị bôi đen được mở ra.</p>
            <Link href={`/xem/${next.id}`} className="btn den-cta">{done ? "Xem lại từ đầu" : `Mở hồ sơ kế: tập ${next.number}`}</Link>
          </section>

          <ol className="den-files" aria-label="Các hồ sơ">
            {eps.map((e, i) => {
              const [x, y, r] = spots[i] ?? [0, 0, 0];
              return (
                <li key={e.id} className={`den-file${seen[i] ? " seen" : ""}${e.id === next.id && !done ? " next" : ""}`} style={{ "--x": `${x}px`, "--y": `${y}px`, "--r": `${r}deg` } as React.CSSProperties}>
                  <Link href={`/xem/${e.id}`} onClick={() => play("rustle")}>
                    <span className="den-photo">{seen[i] && <span className="den-tick">Đã xem</span>}{hasScene(e.id) ? <Scene id={e.id} /> : <Icon name={e.icon} size={76} color="#a39a87" width={2.6} />}</span>
                    <em>Tập {e.number} <span>Bản Nhật {e.jp}</span></em>
                    <b>{e.title}</b>
                    {seen[i] ? <small>Manh mối: {e.note}</small> : <span className="den-redact"><i /><i /><span className="sr">Manh mối đang bị bôi đen</span></span>}
                  </Link>
                </li>
              );
            })}
          </ol>

          <svg className="den-thread stage-only-wide" viewBox="0 0 1440 836" aria-hidden="true">
            {links.map((d, k) => (
              <g key={k} fill="none">
                <path d={d} transform="translate(3 8)" stroke="#000" strokeWidth="4" opacity=".35" />
                <path d={d} stroke="#d3202e" strokeWidth="3.4" opacity=".34" />
                <path d={d} pathLength={1} className={`den-live${k < run ? " on" : ""}`} style={{ transitionDelay: `${k * 0.12}s` }} />
              </g>
            ))}
            {[...pins, ...corner].map(([x, y]) => <ThreadPin key={`${x}-${y}`} x={x} y={y} />)}
          </svg>

          <section className="den-question" aria-live="polite">
            <h2>Kẻ cầm đầu là ai?</h2>
            {!done && <p>Manh mối đã mở: {count}/{eps.length}. Đủ sáu mảnh mới đọc được câu trả lời.</p>}
            {done && !reveal && <button type="button" className="btn den-open" onClick={() => { setReveal(true); play("thud"); }}>Đọc câu trả lời (lộ tình tiết lớn)</button>}
            {done && reveal && <p><b>Karasuma Renya</b>, một nhà tài phiệt mà cả thế giới tưởng đã chết từ lâu.</p>}
          </section>
        </div>
      </div>
    </main>
  );
}
