"use client";
import Link from "next/link";
import Scene from "@/components/Scene";
import { play } from "@/components/sound";
import { useProgress, vote, type Side } from "@/components/progress";
import type { CaseFile } from "@/data/cases";
import "./HeijiBoard.css";

const sides: [Side, string, string][] = [["dong", "Đông", "Conan"], ["tay", "Tây", "Heiji"]];

// Chuyên đề Hattori Heiji: Đông gặp Tây, mỗi vụ là một vé tàu, người xem chấm ai phá án trước
export default function HeijiBoard({ file }: { file: CaseFile }) {
  const { watched, votes } = useProgress();
  const eps = file.episodes;
  const count = eps.filter((e) => watched.includes(e.id)).length;
  const done = count === eps.length;
  const next = eps.find((e) => !watched.includes(e.id)) ?? eps[0];
  const score = (s: Side) => eps.filter((e) => votes[e.id] === s).length;
  const east = score("dong"), west = score("tay");
  const lead = east === west ? "Đang hòa" : east > west ? "Phía Đông dẫn trước" : "Phía Tây dẫn trước";

  return (
    <main className="hei">
      <div className="hei-east" aria-hidden="true" />
      <div className="hei-line" aria-hidden="true" />
      <div className="hei-kanji" aria-hidden="true"><span>東</span><span>西</span></div>

      <div className="hei-duel">
        <section>
          <p className="hei-place">Phía Đông, Tokyo</p>
          <h2>Conan</h2>
          <p>Bình tĩnh, gom chứng cứ, để người khác nói lời kết.</p>
        </section>
        <section className="hei-west">
          <p className="hei-place">Phía Tây, Osaka</p>
          <h1>Hattori Heiji</h1>
          <p>Nóng nảy, lao vào trước, rồi cãi cho bằng được.</p>
        </section>
      </div>

      <section className="hei-score" aria-live="polite">
        <b className="e"><span className="sr">Phía Đông: </span>{east}</b>
        <p><b>Bạn chấm ai phá án trước?</b><br />{east + west ? lead : "Mỗi tập một phiếu"}</p>
        <b className="w"><span className="sr">Phía Tây: </span>{west}</b>
      </section>

      <ol className="hei-line-up" aria-label="Các vé tàu">
        {eps.map((e) => {
          const seen = watched.includes(e.id);
          return (
            <li key={e.id} className={`${seen ? "seen" : ""}${e.id === next.id && !done ? " next" : ""}`}>
              <div className="hei-ticket">
                <Link href={`/xem/${e.id}`}>
                  <span className="hei-window"><Scene id={e.id} /></span>
                  <i>{e.number}</i>
                  <span className="hei-jp">Bản Nhật {e.jp}</span>
                  <b>{e.title}</b>
                  <small>{e.note}</small>
                  {seen && <span className="hei-punch">Đã soát</span>}
                </Link>
                <div className="hei-stub" role="group" aria-label={`Chấm điểm tập ${e.number}`}>
                  {sides.map(([s, label, who]) => (
                    <button key={s} type="button" className={s} aria-pressed={votes[e.id] === s} aria-label={`${label}: ${who} phá án trước`} onClick={() => { vote(e.id, s); play("clack"); }}>{label}</button>
                  ))}
                </div>
              </div>
            </li>
          );
        })}
      </ol>

      <div className="hei-foot">
        <p>Mỗi vé một vụ. Đã soát {count}/{eps.length} vé.</p>
        <Link href={`/xem/${next.id}`} className="btn hei-cta">{done ? "Đi lại từ ga đầu" : `Lên tàu: tập ${next.number}`}</Link>
      </div>
    </main>
  );
}
