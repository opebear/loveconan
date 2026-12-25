"use client";
import Link from "next/link";
import { useState } from "react";
import { Icon } from "@/components/art";
import Scene, { hasScene } from "@/components/Scene";
import { play } from "@/components/sound";
import { setWatched, useProgress } from "@/components/progress";
import { norm } from "@/data/all";
import type { CaseFile } from "@/data/cases";
import "./Stage.css";
import "./NhiBoard.css";

// [trái, trên, màu, góc xoay, phần cảnh lộ ra trong huy hiệu tính từ mép trái] của 6 trạm trên khung 1440x836
const stops: [number, number, string, number, string][] = [
  [360, 176, "#d94c41", -6, "4%"], [650, 56, "#2f7d5f", 5, "50%"], [960, 106, "#a86c00", -4, "22%"],
  [1190, 336, "#7a55a8", 7, "50%"], [870, 506, "#2c73b8", -5, "74%"], [560, 546, "#b84a7f", 4, "82%"],
];
const trees = [[400, 396], [450, 416], [590, 386], [1260, 116], [1310, 141], [1350, 116]];
const ANSWER = "chi co mot su that";
// Mật mã dịch mỗi chữ lên một bậc trong bảng chữ cái
const CODE = ANSWER.toUpperCase().replace(/[A-Z]/g, (c) => String.fromCharCode(((c.charCodeAt(0) - 64) % 26) + 65));

// Đủ 6 huy hiệu: giải mật mã ở chỗ dấu X
function Cipher() {
  const [text, setText] = useState("");
  const [state, setState] = useState<"" | "sai" | "dung">("");
  const check = (e: React.FormEvent) => {
    e.preventDefault();
    const ok = norm(text).replace(/[^a-z]/g, "") === ANSWER.replaceAll(" ", "");
    setState(ok ? "dung" : "sai");
    play(ok ? "thud" : "clack");
  };
  if (state === "dung") return <p role="status"><b>Giải được rồi!</b> “Chỉ có một sự thật.” Bạn chính thức là thành viên thứ sáu của đội.</p>;
  return (
    <form onSubmit={check} className="nhi-cipher">
      <p>Dưới dấu X có mảnh giấy: <b className="nhi-code">{CODE}</b> Mẹo: lùi mỗi chữ một bậc.</p>
      <label><span className="sr">Lời giải</span><input value={text} onChange={(e) => { setText(e.target.value); setState(""); }} placeholder="Lời giải của bạn" autoComplete="off" /></label>
      <button type="submit">Giải</button>
      {state === "sai" && <p role="status" className="nhi-wrong">Chưa đúng, thử lại chữ đầu tiên xem: {CODE[0]} lùi một bậc là gì?</p>}
    </form>
  );
}

// Chuyên đề Đội Thám Tử Nhí: bản đồ kho báu trên vở kẻ ô, xem xong một tập thì dán một huy hiệu
export default function NhiBoard({ file }: { file: CaseFile }) {
  const { watched } = useProgress();
  const eps = file.episodes;
  const count = eps.filter((e) => watched.includes(e.id)).length;
  const done = count === eps.length;
  const next = eps.find((e) => !watched.includes(e.id)) ?? eps[0];
  const stick = (id: string, on: boolean) => { setWatched(id, on); play(on ? "clack" : "rustle"); };

  return (
    <main className={`nhi stagebox${done ? " done" : ""}`}>
      <div className="stagefit">
        <div className="stage">
          <svg className="nhi-map stage-only-wide" viewBox="0 0 1440 836" aria-hidden="true">
            <path d="M330 416q30-70 120-40t170-20q90 10 40 80t-160 50-170-70z" fill="#bfe0b0" opacity=".8" />
            <path d="M1130 126q90-70 190-10t90 110-130 40-150-140z" fill="#bfe0b0" opacity=".8" />
            <path d="M700 366q100-60 210-10t210-10q50 40-30 80t-190 0-200-60z" fill="#a8d8ea" opacity=".85" />
            <g fill="none" stroke="#2f7d5f" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
              {trees.map(([x, y]) => <path key={`${x}-${y}`} d={`M${x} ${y}l-16 30h32zM${x} ${y + 30}v12`} />)}
            </g>
            <path d="M800 376q12-10 24 0t24 0M960 396q12-10 24 0t24 0" fill="none" stroke="#2c73b8" strokeWidth="4" strokeLinecap="round" />
            <g fill="none" strokeWidth="6" strokeDasharray="2 17" strokeLinecap="round">
              <path d="M458 256Q560 126 748 136T1058 186Q1290 226 1288 416T968 586Q820 676 658 626" stroke="#2a3550" />
              <path d="M658 626Q560 556 462 586" stroke="#e2574c" />
            </g>
            <path className="nhi-x" d="M400 566l46 46M446 566l-46 46" stroke="#e2574c" strokeWidth="13" strokeLinecap="round" />
          </svg>

          <section className="nhi-intro">
            <h1>Đội <span>Thám Tử Nhí</span></h1>
            <p>Đi theo dấu chân trên bản đồ. Xem xong một tập thì được dán một huy hiệu.</p>
          </section>

          <ol className="nhi-stops" aria-label="Các trạm trên bản đồ">
            {eps.map((e, i) => {
              const [x, y, color, r, part] = stops[i] ?? stops[0];
              const seen = watched.includes(e.id);
              return (
                <li key={e.id} className={`nhi-stop${seen ? " seen" : ""}${e.id === next.id && !done ? " next" : ""}`} style={{ "--x": `${x}px`, "--y": `${y}px`, "--c": color, "--r": `${r}deg`, "--part": part } as React.CSSProperties}>
                  <Link href={`/xem/${e.id}`}>
                    <span className="nhi-badge">{hasScene(e.id) ? <Scene id={e.id} /> : <Icon name={e.icon} size={56} width={3.6} />}</span>
                    <span className="nhi-name"><b>{e.title}</b><small><span>Tập {e.number},</span> <span>bản Nhật {e.jp}</span></small></span>
                  </Link>
                  <button type="button" aria-pressed={seen} onClick={() => stick(e.id, !seen)}>{seen ? "✓ Đã dán" : "Dán huy hiệu"}</button>
                </li>
              );
            })}
          </ol>

          <section className="nhi-memo">
            <h2>Huy hiệu: {count}/{eps.length}</h2>
            {done ? <Cipher /> : <p>Đủ {eps.length} cái thì mở được mật mã chỗ dấu X.</p>}
          </section>
          <Link href={`/xem/${next.id}`} className="btn nhi-cta">{done ? "Đi lại từ đầu" : `Đi tiếp: tập ${next.number}`}</Link>
        </div>
      </div>
    </main>
  );
}
