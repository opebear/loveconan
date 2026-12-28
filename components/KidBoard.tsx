"use client";
import Link from "next/link";
import { useState } from "react";
import { ArtDefs, Glider, Skyline, Stars } from "@/components/art";
import Scene from "@/components/Scene";
import { play } from "@/components/sound";
import { marks } from "@/components/KidGuess";
import { setWatched, useProgress } from "@/components/progress";
import type { CaseFile } from "@/data/cases";
import "./KidBoard.css";

const tilt = [-6, -3, -1, 2, 4, 6];

// Chuyên đề Kaito Kid: đêm trăng, mỗi tập là một lá thư báo trước, bấm để lật thư
export default function KidBoard({ file }: { file: CaseFile }) {
  const { watched, guesses } = useProgress();
  const [open, setOpen] = useState<string | null>(null);
  const eps = file.episodes;
  const next = eps.find((e) => !watched.includes(e.id)) ?? eps[0];
  const score = (m: string) => eps.filter((e) => guesses[e.id]?.mark === m).length;
  const won = score("trung"), near = score("gan"), lost = score("truot");
  const flip = (id: string) => { setOpen((o) => (o === id ? null : id)); play("rustle"); };

  return (
    <main className="kid">
      <ArtDefs />
      <svg className="kid-sky" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMin slice" aria-hidden="true">
        <Stars w={1440} h={520} n={170} skip={(x, y) => x < 620 && y < 440} />
      </svg>
      <svg className="kid-moon" viewBox="0 0 560 560" aria-hidden="true">
        <circle cx="280" cy="280" r="255" fill="#fff6c8" opacity=".1" />
        <circle cx="280" cy="280" r="200" fill="url(#lc-moon)" />
        <g fill="#d9cfa2" opacity=".5"><circle cx="350" cy="210" r="30" /><circle cx="220" cy="370" r="42" /><circle cx="375" cy="340" r="18" /></g>
        <path d="M-70 470Q110 430 240 300" fill="none" stroke="#fff" strokeWidth="3" strokeDasharray="3 12" strokeLinecap="round" opacity=".8" />
        <Glider x={270} y={250} s={2.1} />
      </svg>
      <svg className="kid-city" viewBox="0 0 1440 300" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
        <Skyline w={1440} h={300} color="#081030" max={190} />
      </svg>

      <section className="kid-intro">
        <h1>Kaito Kid</h1>
        <p className="kid-quote">“Khi trăng chạm nóc tháp, tôi sẽ đến<br />lấy thứ đẹp nhất trong thành phố.”</p>
        <p>Mỗi tập là một lá thư báo trước. Lật thư, đoán cách hắn biến mất, niêm phong lời đoán rồi mới xem.</p>
        <button type="button" className="btn kid-cta" onClick={() => flip(next.id)}>
          {watched.includes(next.id) ? "Mở lá thư đầu tiên" : `Mở lá thư kế: tập ${next.number}`}
        </button>
        {won + near + lost > 0 && <p className="kid-score" aria-label="Kết quả đoán"><b>{won}</b> đoán trúng <b>{near}</b> gần trúng <b>{lost}</b> Kid thắng</p>}
      </section>

      <ol className="kid-cards" aria-label="Các lá thư báo trước">
        {eps.map((e, i) => {
          const seen = watched.includes(e.id), isOpen = open === e.id, guess = guesses[e.id];
          return (
            <li key={e.id} className={`kc${isOpen ? " open" : ""}${e.id === next.id && !seen ? " next" : ""}${seen ? " seen" : ""}`} style={{ "--t": `${tilt[i % tilt.length]}deg` } as React.CSSProperties}>
              <div className="kc-inner">
                <button type="button" className="kc-face kc-front" onClick={() => flip(e.id)} aria-expanded={isOpen} aria-label={`Lá thư tập ${e.number}: ${e.title}. Bấm để lật`} tabIndex={isOpen ? -1 : 0}>
                  <span className="kc-pic"><Scene id={e.id} /></span>
                  <i>{e.number}</i>
                  <span className="kc-jp">Bản Nhật {e.jp}</span>
                  <b>{e.title}</b>
                  <small>{e.note}</small>
                  {seen && <span className="kc-seen">Đã xem</span>}
                </button>
                <div className="kc-face kc-back" aria-hidden={!isOpen}>
                  <em>Thư báo trước<br />Tập {e.number}</em>
                  <p>{e.note}.</p>
                  <p className="kc-guess">{guess?.mark ? marks[guess.mark] : guess ? "Lời đoán đã niêm phong" : seen ? "" : "Đoán cách Kid thoát trước khi xem nhé"}</p>
                  <Link href={`/xem/${e.id}`} className="kc-go" tabIndex={isOpen ? 0 : -1}>Xem tập ▸</Link>
                  <label className="kc-mark">
                    <input type="checkbox" checked={seen} onChange={(ev) => setWatched(e.id, ev.target.checked)} tabIndex={isOpen ? 0 : -1} /> Đã xem
                  </label>
                  <button type="button" className="kc-close" onClick={() => flip(e.id)} aria-label="Gập thư lại" title="Gập thư lại" tabIndex={isOpen ? 0 : -1}>×</button>
                </div>
              </div>
            </li>
          );
        })}
      </ol>
    </main>
  );
}
