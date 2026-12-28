"use client";
import Link from "next/link";
import { ArtDefs, Stars } from "@/components/art";
import Scene from "@/components/Scene";
import { play } from "@/components/sound";
import { useProgress } from "@/components/progress";
import type { CaseFile } from "@/data/cases";
import "./Stage.css";
import "./HaibaraBoard.css";

// Sáu ô cửa trên mặt đứng, khung 1440x836: ba cột, hai tầng
const X = [640, 892, 1144], Y = [260, 512], W = 228;

const roofSnow = "M448 246q12-14 26-22L612 98q8-10 22-10H1278q14 0 24 10L1410 222q14 10 24 24-28 10-50-2-24 14-52 0-30 14-60 0-34 14-66 0-26 12-56 0-34 14-68 0-28 12-58 0-34 14-66 0-28 12-58 0-34 14-64 0-30 12-60 0-32 14-62 0-30 12-56 0-22 10-46 2z";

const tree = (x: number, y: number, s: number, o: number) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} fill="none" stroke="#2a2036" strokeLinecap="round" opacity={o}>
    <path d="M0 0V-150" strokeWidth="9" />
    <path d="M0-60L-42-118M0-80L38-140M0-112L-26-168M0-130L22-184M-24-93L-52-98M22-115L50-122" strokeWidth="5" />
  </g>
);

// Dấu chân đi tới cửa
const steps = Array.from({ length: 9 }, (_, i) => [Math.round(84 + i * 56.5), Math.round(812 - Math.sin((i / 8) * 1.5) * 34) + (i % 2 ? 7 : -5)]);

// Ngôi nhà đêm tuyết: đèn hiên luôn sáng, cửa tròn chỉ sáng khi đủ sáu ô
function House({ lit, done }: { lit: boolean[]; done: boolean }) {
  return (
    <svg className="ha-scene stage-only-wide" viewBox="0 0 1440 836" aria-hidden="true">
      <defs>
        <linearGradient id="ha-wall" x2="0" y2="1"><stop stopColor="#77677f" /><stop offset="1" stopColor="#8d7b90" /></linearGradient>
        <radialGradient id="ha-glow"><stop stopColor="#ffcf7a" stopOpacity=".75" /><stop offset="1" stopColor="#ffcf7a" stopOpacity="0" /></radialGradient>
        {/* Tuyết không rơi qua khối chữ: hạt tuyết đè lên chữ tiếng Việt trông như dấu */}
        <clipPath id="ha-sky"><path clipRule="evenodd" d="M0 0H1440V836H0zM40 70H450V480H40z" /></clipPath>
      </defs>
      <rect width="1440" height="836" fill="url(#lc-dusk)" />
      <path d="M0 690Q180 610 360 660T760 640 1130 650 1440 610V836H0z" fill="#75668a" opacity=".55" />
      <g clipPath="url(#ha-sky)">
        <g className="ha-snow"><Stars w={1440} h={836} n={150} seed={11} /><g transform="translate(0 -836)"><Stars w={1440} h={836} n={150} seed={11} /></g></g>
        <g className="ha-snow slow"><Stars w={1440} h={836} n={120} seed={29} /><g transform="translate(0 -836)"><Stars w={1440} h={836} n={120} seed={29} /></g></g>
      </g>
      {tree(430, 752, 1.05, 0.9)}{tree(36, 770, 1.35, 0.55)}
      <path className="ha-smoke" d="M1225 30q-14-14 2-26t-4-24" fill="none" stroke="#d8cfe2" strokeWidth="7" strokeLinecap="round" />
      <rect x="1196" y="42" width="58" height="96" fill="#5b4c63" /><path d="M1188 46q37-24 74 0v8h-74z" fill="#f1ecf6" />
      <rect x="484" y="236" width="912" height="528" fill="url(#ha-wall)" />
      <path d={Array.from({ length: 17 }, (_, i) => `M484 ${264 + i * 30}H1396`).join("")} stroke="#6a5a72" strokeWidth="1.5" opacity=".5" />
      <rect x="484" y="488" width="912" height="10" fill="#5b4c63" />
      <path d="M446 250L612 96H1290L1434 250z" fill="#4a3d54" />
      <g transform="translate(0 -17)"><path d={roofSnow} fill="#f4f0f8" /><path d="M640 100L540 214M760 100L706 226M1262 100L1350 214M1140 100L1186 226" stroke="#dcd3e6" strokeWidth="5" strokeLinecap="round" opacity=".55" /></g>
      {done && <circle cx="560" cy="356" r="96" fill="url(#ha-glow)" />}
      <circle cx="560" cy="356" r="44" fill="#efe8f4" /><circle className="ha-round" cx="560" cy="356" r="34" fill={done ? "#ffd98f" : "#2b2338"} /><path d="M560 322v68M526 356h68" stroke="#efe8f4" strokeWidth="5" />
      <circle className="ha-lamp" cx="561" cy="600" r="120" fill="url(#ha-glow)" />
      <path d="M500 548h122l-14-26H514z" fill="#4a3d54" /><path d="M496 548q10-34 22-34h86q12 0 22 34z" fill="#f4f0f8" />
      <rect x="512" y="560" width="98" height="204" fill="#efe8f4" /><rect x="520" y="568" width="82" height="196" fill="#7a2f3a" />
      <path d="M530 580h26v70h-26zM566 580h26v70h-26zM530 664h26v84h-26zM566 664h26v84h-26z" fill="none" stroke="#a5535e" strokeWidth="3" /><circle cx="592" cy="660" r="4.5" fill="#f3c969" />
      <path d="M0 768Q240 742 484 762H1396Q1420 758 1440 760V836H0z" fill="#e8e2f0" /><path d="M0 800Q400 776 760 800T1440 790V836H0z" fill="#f7f4fb" />
      {steps.map(([x, y]) => <ellipse key={x} cx={x} cy={y} rx="8" ry="4.2" fill="#a99dba" />)}
      {lit.map((on, i) => on && i > 2 && <ellipse key={i} cx={X[i % 3] + W / 2} cy="784" rx="126" ry="15" fill="#ffd98f" opacity=".5" />)}
    </svg>
  );
}

// Chuyên đề Haibara Ai: một ngôi nhà đêm tuyết, xem xong một tập thì một ô cửa sáng đèn
export default function HaibaraBoard({ file }: { file: CaseFile }) {
  const { watched } = useProgress();
  const eps = file.episodes;
  const lit = eps.map((e) => watched.includes(e.id));
  const count = lit.filter(Boolean).length;
  const done = count === eps.length;
  const next = eps.find((e) => !watched.includes(e.id)) ?? eps[0];

  return (
    <main className={`ha stagebox${done ? " done" : ""}`}>
      <ArtDefs />
      <div className="stagefit">
        <div className="stage">
          <House lit={lit} done={done} />

          <section className="ha-intro">
            <h1>Haibara<br />Ai</h1>
            <p>{done ? "Cả sáu ô cửa đã sáng. Ngoài trời vẫn còn tuyết, nhưng trong nhà có người đợi." : "Một ngôi nhà, sáu ô cửa tối. Xem xong một tập, một ô cửa sáng đèn."}</p>
            <Link href={`/xem/${next.id}`} className="btn ha-cta" onClick={() => play("clack")}>{done ? "Xem lại từ đầu" : count ? `Thắp ô cửa kế: tập ${next.number}` : "Thắp ô cửa đầu tiên"}</Link>
            <p className="ha-count"><b>{count}/{eps.length}</b> ô cửa đã sáng</p>
          </section>

          <ol className="ha-windows" aria-label="Các ô cửa, theo thứ tự">
            {eps.map((e, i) => (
              <li key={e.id} className={lit[i] ? "on" : e.id === next.id && !done ? "next" : undefined} style={{ "--x": `${X[i % 3]}px`, "--y": `${Y[Math.floor(i / 3)] ?? Y[1]}px`, "--i": i } as React.CSSProperties}>
                <Link href={`/xem/${e.id}`} onClick={() => play("clack")}>
                  <span className="ha-top"><Scene id={e.id} /><b><span className="sr">Tập </span>{e.number}</b></span>
                  <span className="ha-pane">
                    <i>Bản Nhật {e.jp}{lit[i] && <em>Đã xem</em>}</i>
                    <strong>{e.title}</strong>
                    <small>{e.note}</small>
                  </span>
                </Link>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </main>
  );
}
