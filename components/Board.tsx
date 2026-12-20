"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { play } from "@/components/sound";
import { Pin, PinDefs } from "@/components/Pin";
import { cases } from "@/data/cases";
import "./Board.css";

// [trái, trên, góc xoay] trên bảng 1200x720
const spots = [[385, 50, -3], [660, 85, 2], [935, 45, -2], [935, 395, 3], [660, 425, -2], [385, 385, 3]];
// 6 ghim trên hồ sơ, thêm 2 ghim góc (số 6, 7) để chỉ quấn qua bên phải
const pins = [...spots.map(([x, y]) => [x + 115, y + 14]), [1184, 72], [1184, 388]];
// [ghim đầu, ghim cuối, độ võng, độ phình ngang]
const links = [[0, 1, 30, 0], [1, 2, 30, 0], [2, 6, 3, 0], [6, 7, 0, 4], [7, 3, 3, 0], [3, 4, 30, 0], [4, 5, 30, 0]];

const FIXED = [[1184, 72], [1184, 388]]; // 2 ghim góc để chỉ quấn qua bên phải
const cardPins = (pos: number[][]) => pos.map(([x, y]) => [x + 115, y + 14]);
const P = [...cardPins(spots), ...FIXED]; // vị trí 8 ghim

const curve = ([i, j, sag, out]: number[], P: number[][], push = 0) => {
  const [ax, ay] = P[i], [bx, by] = P[j];
  const x = (ax + bx) / 2 + out + (out ? push : 0);
  const y = (ay + by) / 2 + sag + (out ? 0 : push);
  return `M${ax} ${ay}Q${x} ${y} ${bx} ${by}`;
};

// Chữ chạy ký tự lộn xộn rồi hiện đúng từng chữ, như bản mật đang được giải mã
function Scramble({ text, run }: { text: string; run: boolean }) {
  const [out, setOut] = useState(text);
  useEffect(() => {
    if (!run || matchMedia("(prefers-reduced-motion: reduce)").matches) { setOut(text); return; }
    const glyphs = "#%&@$*0123456789ABCDEF";
    let n = 0;
    const id = setInterval(() => {
      n++;
      const reveal = Math.floor((n / 14) * text.length);
      setOut(text.split("").map((c, i) => (c === " " || i < reveal ? c : glyphs[Math.floor(Math.random() * glyphs.length)])).join(""));
      if (n >= 14) { clearInterval(id); setOut(text); }
    }, 32);
    return () => clearInterval(id);
  }, [run, text]);
  return <>{out}</>;
}

type Ep = { id: string; number: string; title: string; note: string };

// Hồ sơ được nhấc khỏi ghim, bay ra giữa màn hình để đọc rồi bay về gài lại
function Reader({ ep, rect, rot, getRect, onDone }: { ep: Ep; rect: DOMRect; rot: number; getRect: () => DOMRect | null; onDone: () => void }) {
  const box = useRef<HTMLDivElement>(null);
  const back = useRef<HTMLDivElement>(null);
  const final = useRef<DOMRect | null>(null);
  const closing = useRef(false);
  const calm = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
  const from = (r: DOMRect) => {
    const f = final.current!;
    const dx = r.left + r.width / 2 - (f.left + f.width / 2), dy = r.top + r.height / 2 - (f.top + f.height / 2);
    return `translate(${dx}px,${dy}px) scale(${r.width / f.width}) rotate(${rot}deg)`;
  };
  useEffect(() => {
    final.current = box.current!.getBoundingClientRect();
    if (calm()) return;
    box.current!.animate([{ transform: from(rect) }, { transform: "none" }], { duration: 520, easing: "cubic-bezier(.2,.9,.3,1.12)" });
    back.current!.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 400, easing: "ease-out" });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const close = () => {
    if (closing.current) return;
    closing.current = true;
    const r = getRect();
    if (calm() || !r) { onDone(); return; }
    box.current!.animate([{ transform: "none" }, { transform: from(r) }], { duration: 380, easing: "cubic-bezier(.5,0,.7,.4)", fill: "forwards" });
    back.current!.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 380, fill: "forwards" }).onfinish = onDone;
  };
  useEffect(() => {
    const key = (e: KeyboardEvent) => e.key === "Escape" && close();
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return (
    <div className="reader-wrap" role="dialog" aria-modal="true" aria-label={`Hồ sơ tập ${ep.number}`}>
      <div className="reader-back" ref={back} onClick={close} />
      <div className="reader paper" ref={box}>
        <span className="photo">?</span>
        <em>Hồ sơ tập {ep.number}</em>
        <h3>{ep.title}</h3>
        <p>Điểm nhấn: {ep.note}</p>
        <p className="spoil">Không tiết lộ diễn biến.</p>
        <div className="reader-actions">
          <Link href={`/xem/${ep.id}`} className="btn">Xem tập ▸</Link>
          <button type="button" className="btn dark" onClick={close}>Gài lại lên bảng</button>
        </div>
        <span className="mark">Tuyệt mật</span>
      </div>
    </div>
  );
}

export default function Board({ file = cases[0] }) {
  const { episodes } = file;
  const [reader, setReader] = useState<{ id: string; i: number; rect: DOMRect } | null>(null);
  const cardEls = useRef<Record<string, HTMLDivElement | null>>({});
  const [scan, setScan] = useState<string | null>(null);
  const [hover, setHover] = useState<string | null>(null);
  const gs = useRef<(SVGGElement | null)[]>([]);
  const lastWob = useRef<number[]>([]);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);

  // Sợi chỉ bật rung: đường cong tính từ vị trí ghim hiện tại
  const wobble = (k: number, amp = 1) => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const now = performance.now();
    if (now - (lastWob.current[k] || 0) < 700) return;
    lastWob.current[k] = now;
    const l = links[k], Q = P;
    const f = Math.min(1, Math.hypot(Q[l[0]][0] - Q[l[1]][0], Q[l[0]][1] - Q[l[1]][1]) / 300) * amp;
    const frames = [0, 55, -40, 26, -14, 6, 0].map((p) => ({ d: `path("${curve(l, Q, p * f)}")` }));
    gs.current[k]?.querySelectorAll("path:not(.hit)").forEach((el) => el.animate(frames, { duration: 900, easing: "ease-out" }));
  };
  const touching = (i: number, amp: number) => links.forEach((l, k) => { if (l[0] === i || l[1] === i) wobble(k, amp); });
  const lift = (id: string, i: number) => {
    if (reader || scan) return;
    setScan(id); // dải sáng quét vân tay, rồi hồ sơ được nhấc khỏi ghim
    timer.current = setTimeout(() => {
      setScan(null);
      const el = cardEls.current[id];
      if (el) { setReader({ id, i, rect: el.getBoundingClientRect() }); touching(i, 1.3); play("rustle"); }
    }, 520);
  };
  const done = () => { if (reader) touching(reader.i, 1.4); setReader(null); play("clack"); };
  const tilt = (e: React.PointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect(), px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height, st = e.currentTarget.style;
    st.setProperty("--ry", `${(px - 0.5) * 22}deg`); st.setProperty("--rx", `${-(py - 0.5) * 22}deg`);
    st.setProperty("--gx", `${px * 100}%`); st.setProperty("--gy", `${py * 100}%`);
  };
  const untilt = (e: React.PointerEvent<HTMLDivElement>) => { e.currentTarget.style.setProperty("--rx", "0deg"); e.currentTarget.style.setProperty("--ry", "0deg"); setHover(null); };
  const title = `HỒ SƠ ${file.name.toUpperCase()}`;
  useEffect(() => { try { sessionStorage.setItem("intro", "1"); } catch {} }, []); // màn mở đầu chỉ hiện một lần mỗi lần mở web

  return (
    <div className="board">
      <div className="curtain" aria-hidden="true">
        <div className="pool" />
        <div className="lampA"><span /></div>
        {Array.from({ length: 22 }, (_, i) => (
          <i key={i} className="dust" style={{ left: `${34 + ((i * 37) % 100) * 0.32}%`, top: `${22 + ((i * 53) % 100) * 0.5}%`,
            "--d": `${4 + (i % 5)}s`, "--x": `${((i * 29) % 40) - 20}px`, animationDelay: `${-(i % 7)}s` } as React.CSSProperties} />
        ))}
        <div className="folder">
          <div className="label">
            <b className="typed" style={{ "--n": title.length } as React.CSSProperties}>{title}</b>
            <em>đang mở hồ sơ...</em>
          </div>
          <div className="bar"><u /></div>
        </div>
      </div>
      <section className="intro paper">
        <span className="stamp">Tuyệt mật</span>
        <h1>{file.title}</h1>
        <p>Đối tượng: {file.subject}<br />Số hồ sơ: {episodes.length}<br />Tình trạng: đang điều tra</p>
        <Link href={`/xem/${episodes[0].id}`} className="btn">Mở hồ sơ đầu tiên</Link>
      </section>

      <div className="cards">
      {episodes.slice(0, spots.length).map((e, i) => {
        const lifted = reader?.id === e.id;
        const toggle = () => lift(e.id, i);
        return (
          <div key={e.id} ref={(el) => { cardEls.current[e.id] = el; }} className={`card${lifted ? " lifted" : ""}${scan === e.id ? " scanning" : ""}`} role="button" tabIndex={0} aria-haspopup="dialog"
            onClick={toggle} onKeyDown={(ev) => (ev.key === "Enter" || ev.key === " ") && (ev.preventDefault(), toggle())}
            onPointerEnter={() => setHover(e.id)} onPointerMove={tilt} onPointerLeave={untilt}
            style={{ left: spots[i][0], top: spots[i][1], rotate: `${spots[i][2]}deg`, animationDelay: `calc(var(--t0) + ${i * 0.12}s)` }}>
            <span className="scanline" aria-hidden="true" />
            <div className="face front paper">
              <svg className="clip" width="24" height="62" viewBox="0 0 24 62" aria-hidden="true">
                <path d="M2 4v46a10 10 0 0 0 20 0V12a7 7 0 0 0-14 0v34" fill="none" stroke="#c3c8d0" strokeWidth="3" />
              </svg>
              <span className="photo">?</span>
              <em>Hồ sơ tập {e.number}</em>
              <b><Scramble text={e.title} run={hover === e.id} /></b>
              <small>{e.note}</small>
              <span className="mark">Tuyệt mật</span>
            </div>
          </div>
        );
      })}
      </div>

      {reader && createPortal(<Reader ep={episodes[reader.i]} rect={reader.rect} rot={spots[reader.i][2]} getRect={() => cardEls.current[reader.id]?.getBoundingClientRect() ?? null} onDone={done} />, document.body)}

      <svg className="strings" viewBox="0 0 1200 720" aria-hidden="true">
        <PinDefs />
        {links.map((l, k) => (
          <g key={k} ref={(el) => { gs.current[k] = el; }} fill="none" style={{ "--k": k } as React.CSSProperties}>
            <path d={curve(l, P)} pathLength={1} transform="translate(5 11)" stroke="#000" strokeWidth="4" opacity=".4" filter="url(#threadBlur)" />
            <path d={curve(l, P)} pathLength={1} stroke="#7d0610" strokeWidth="5" strokeLinecap="round" />
            <path d={curve(l, P)} pathLength={1} stroke="#d3202e" strokeWidth="3.6" strokeLinecap="round" />
            <path d={curve(l, P)} pathLength={1} stroke="#ff9a9f" strokeWidth="1.1" strokeLinecap="round" transform="translate(0 -1.2)" />
            <path d={curve(l, P)} className="hit" stroke="transparent" strokeWidth="28" strokeDasharray="none" onPointerEnter={() => wobble(k)} />
          </g>
        ))}
        {P.map(([x, y], i) => (
          <g key={i} className="pinin" style={{ animationDelay: `calc(var(--t0) + ${i < 6 ? i * 0.12 : 0.9}s)` }}><Pin x={x} y={y} /></g>
        ))}
        <g className="pinin" style={{ animationDelay: "calc(var(--t0) + 1s)" }}><Pin x={190} y={534} /></g>
      </svg>
      <p className="note paper">{file.note[0]}<br />{file.note[1]}</p>
    </div>
  );
}
