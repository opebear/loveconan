"use client";
import Link from "next/link";
import { ArtDefs, Glider, Icon, RedThread, Skyline, Stars, ThreadPin } from "@/components/art";
import { byId } from "@/data/all";
import { cases } from "@/data/cases";
import { useProgress } from "@/components/progress";
import "./Doors.css";

// Hình trên từng cánh cửa; khung hình chung 236x686 (riêng Kid 496x686), cắt theo khung khi cửa co giãn
const art: Record<string, React.ReactNode> = {
  "ao-den": (
    <svg viewBox="0 0 236 686" preserveAspectRatio="xMidYMin slice">
      <rect width="236" height="686" fill="#131418" />
      <circle cx="118" cy="230" r="200" fill="#3a2f29" />
      <path d="M118 250q-44 0-50-60h100q-6 60-50 60z" fill="#08080a" />
      <path d="M46 186q72-26 144 0l-30-8-8-62q-34-16-68 0l-8 62z" fill="#08080a" />
      <path d="M10 560q10-250 108-300 98 50 108 300z" fill="#08080a" />
      <path d="M118 262l-22 46 22 110 22-110z" fill="#2c2d33" />
      <RedThread points={[[-5, 90], [60, 60], [190, 80], [245, 140]]} />
      <RedThread points={[[-5, 450], [90, 490], [245, 420]]} />
      <ThreadPin x={60} y={60} /><ThreadPin x={190} y={80} /><ThreadPin x={90} y={490} />
    </svg>
  ),
  "kaito-kid": (
    <svg viewBox="0 0 496 686" preserveAspectRatio="xMidYMin slice">
      <rect width="496" height="686" fill="url(#lc-night)" />
      <Stars w={496} h={400} n={70} />
      <circle cx="300" cy="215" r="138" fill="url(#lc-moon)" />
      <Glider x={265} y={215} s={1.5} />
      <Skyline w={496} h={480} color="#0a1230" max={120} />
      <rect y="479" width="496" height="210" fill="#0a1230" />
    </svg>
  ),
  "tham-tu-nhi": (
    <svg viewBox="0 0 236 686" preserveAspectRatio="xMidYMin slice">
      <rect width="236" height="686" fill="#fbf5e1" />
      <rect width="236" height="686" fill="url(#lc-grid)" />
      <path d="M40 60Q200 90 170 180T60 300 150 420" fill="none" stroke="#e2574c" strokeWidth="6" strokeDasharray="4 15" strokeLinecap="round" />
      <path d="M134 424l34 34M168 424l-34 34" stroke="#e2574c" strokeWidth="10" strokeLinecap="round" />
      <circle cx="76" cy="190" r="42" fill="#f4b93a" />
      <circle cx="76" cy="190" r="31" fill="#2f7d5f" />
      <g transform="translate(55 169) scale(.68)" fill="none" stroke="#fff" strokeWidth="6" strokeLinecap="round" dangerouslySetInnerHTML={{ __html: '<circle cx="26" cy="26" r="17"/><path d="M39 39l17 17"/>' }} />
      <g transform="translate(150 262)"><Icon name="tent" size={62} color="#2f7d5f" width={4} /></g>
    </svg>
  ),
  "hattori-heiji": (
    <svg viewBox="0 0 236 686" preserveAspectRatio="xMidYMin slice">
      <rect width="236" height="686" fill="#b84a15" />
      <rect width="236" height="686" fill="url(#lc-wave-o)" opacity=".45" />
      <path d="M0 0H236V150L0 360z" fill="#16294f" />
      <path d="M0 0H236V150L0 360z" fill="url(#lc-wave-b)" opacity=".6" />
      <path d="M0 360L236 150" stroke="#fff6e2" strokeWidth="7" />
      <text x="30" y="170" className="kanji" fontSize="112" fill="#fff6e2">東</text>
      <text x="98" y="440" className="kanji" fontSize="112" fill="#fff6e2">西</text>
      <rect y="550" width="236" height="136" fill="#8f2f08" />
    </svg>
  ),
  "shinichi-ran": (
    <svg viewBox="0 0 236 686" preserveAspectRatio="xMidYMin slice">
      <rect width="236" height="686" fill="url(#lc-rose)" />
      <g transform="rotate(-9 118 170)"><rect x="32" y="100" width="172" height="116" fill="#fffaf0" /><path d="M32 100l86 66 86-66" fill="none" stroke="#d9b0a6" strokeWidth="3" /></g>
      <g transform="rotate(7 118 380)"><rect x="32" y="322" width="172" height="116" fill="#fffaf0" /><path d="M32 322l86 66 86-66" fill="none" stroke="#d9b0a6" strokeWidth="3" /></g>
      <path d="M118 166C230 240 20 290 118 390" fill="none" stroke="#b3273f" strokeWidth="4" />
      <circle cx="118" cy="166" r="13" fill="#b3273f" /><circle cx="118" cy="390" r="13" fill="#b3273f" />
    </svg>
  ),
  "haibara-ai": (
    <svg viewBox="0 0 236 686" preserveAspectRatio="xMidYMin slice">
      <rect width="236" height="686" fill="url(#lc-dusk)" />
      <path d="M-20 214L118 84 256 214z" fill="#4a3d54" />
      <path d="M-34 222L112 76q6-6 12 0L270 222q-20 10-40-2-20 12-42 0-20 12-42 0-22 12-44 0-20 12-42 0-22 12-44 0-18 10-50 2z" fill="#f4f0f8" />
      <rect x="12" y="214" width="212" height="330" fill="#7d6c84" />
      {[[34, 244], [128, 244], [34, 342], [128, 342], [34, 440], [128, 440]].map(([x, y], i) => (
        <g key={i} stroke="#efe8f4"><rect x={x} y={y} width="74" height="72" fill={i < 4 ? "#ffd488" : "#2b2338"} strokeWidth="6" /><path d={`M${x + 37} ${y}v72`} strokeWidth="4" /></g>
      ))}
      <rect y="540" width="236" height="150" fill="#eee9f5" />
      <Stars w={236} h={540} n={44} seed={5} />
    </svg>
  ),
};

const doors = [
  { slug: "ao-den", title: ["Tổ chức", "Áo Đen"], line: "Lần theo sợi chỉ đỏ" },
  { slug: "kaito-kid", title: ["Siêu trộm", "Kaito Kid"], line: "6 lá thư báo trước đang chờ bạn mở" },
  { slug: "tham-tu-nhi", title: ["Đội", "Thám Tử Nhí"], line: "Đi tìm kho báu" },
  { slug: "hattori-heiji", title: ["Hattori", "Heiji"], line: "Đông hay Tây giỏi hơn?" },
  { slug: "shinichi-ran", title: ["Shinichi", "& Ran"], line: "Những điều chưa nói" },
  { slug: "haibara-ai", title: ["Haibara", "Ai"], line: "Sáu ô cửa chờ sáng đèn" },
];

export default function Doors() {
  const { last, parts, watched } = useProgress();
  const resume = last ? byId.get(last) : undefined;
  const part = resume ? Math.min(parts[resume.id] ?? 0, resume.parts.length - 1) + 1 : 0;
  const eps = (slug: string) => cases.find((c) => c.slug === slug)?.episodes ?? [];
  return (
    <main className="hub">
      <ArtDefs />
      <ul className="doors">
        {doors.map((d) => (
          <li key={d.slug} className={`door door-${d.slug}`}>
            <Link href={`/ho-so/${d.slug}`}>
              <span className="art" aria-hidden="true">{art[d.slug]}</span>
              <span className="label">
                <b>{d.title[0]}<br />{d.title[1]}</b>
                <small>{d.line}</small>
                <span className="dots" role="img" aria-label={`Đã xem ${eps(d.slug).filter((e) => watched.includes(e.id)).length} trong ${eps(d.slug).length} tập`}>
                  {eps(d.slug).map((e) => <i key={e.id} className={watched.includes(e.id) ? "on" : undefined} />)}
                </span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
      <section className="hub-foot">
        <h1>Hơn nghìn tập Conan. Chọn một chuyện để theo.</h1>
        {resume ? (
          <Link href={`/xem/${resume.id}`} className="tile dark"><small>Đang xem dở{resume.parts.length > 1 && `, phần ${part}/${resume.parts.length}`}</small><b>{resume.title}</b></Link>
        ) : (
          <Link href="/tim-kiem" className="tile dark"><small>Đã biết muốn xem gì?</small><b>Tìm theo tên hoặc số tập</b></Link>
        )}
        <Link href="/xem/1" className="tile gold"><small>Chưa xem bao giờ?</small><b>Bắt đầu với tập 1</b></Link>
      </section>
    </main>
  );
}
