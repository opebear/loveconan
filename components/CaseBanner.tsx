import Link from "next/link";
import Scene, { hasScene } from "@/components/Scene";
import type { CaseFile } from "@/data/cases";
import { duration, type Episode } from "@/data/episodes";
import "./CaseBanner.css";

// Dải trên cùng của từng vụ: cảnh riêng của vụ, trang trí theo chuyên đề. Phần cảnh lộ ra trong dải: [ngang, dọc] tính theo %, không ghi thì lấy giữa.
const focus: Record<string, string> = {
  "1": "50% 34%", "129": "50% 62%", "176": "50% 68%", "345": "50% 78%", "425": "50% 42%", "491": "50% 45%",
  "kid-356": "50% 22%", "kid-515": "50% 18%",
  "ran-1": "50% 40%", "ran-188": "50% 62%", "ran-286": "50% 70%", "ran-521": "50% 64%", "ran-616": "50% 30%", "ran-927": "50% 40%",
};

const pin = (x: number, y: number) => <g key={x}><ellipse cx={x + 4} cy={y + 7} rx="9" ry="7" fill="#000" opacity=".45" /><circle cx={x} cy={y} r="9" fill="#c4101f" /><circle cx={x - 3} cy={y - 3} r="2.8" fill="#fff" opacity=".85" /></g>;

const deco: Record<string, React.ReactNode> = {
  // Sợi chỉ đỏ vắt ngang mép trên
  "ao-den": <svg viewBox="0 0 1440 60" preserveAspectRatio="xMidYMin slice"><path d="M-20 10Q240 58 520 20T1040 24 1460 8" fill="none" stroke="#000" strokeWidth="4" opacity=".4" transform="translate(3 7)" /><path d="M-20 10Q240 58 520 20T1040 24 1460 8" fill="none" stroke="#e0323c" strokeWidth="3.6" />{pin(520, 20)}{pin(1040, 24)}</svg>,
  // Dấu chân mực đỏ chạy tới chữ X
  "tham-tu-nhi": <svg viewBox="0 0 1440 60" preserveAspectRatio="xMinYMax slice"><path d="M-20 46Q180 10 400 38T722 28" fill="none" stroke="#e2574c" strokeWidth="6" strokeDasharray="2 17" strokeLinecap="round" /><path d="M738 12l28 28M766 12l-28 28" stroke="#e2574c" strokeWidth="9" strokeLinecap="round" /></svg>,
  // Tuyết đọng trên bậu cửa
  "haibara-ai": <svg viewBox="0 0 1440 30" preserveAspectRatio="none"><path d="M0 30V16Q50 2 110 12T250 10 400 15 560 8 700 14 860 7 1010 14 1170 8 1310 14 1440 9V30z" fill="#f4f0f8" /></svg>,
};

export default function CaseBanner({ file, ep }: { file: CaseFile; ep: Episode }) {
  return (
    <section className="bn" data-theme={file.slug} aria-label={`Hồ sơ vụ án, chuyên đề ${file.name}`}>
      {hasScene(ep.id) && <div className="bn-art" style={{ "--at": focus[ep.id] } as React.CSSProperties}><Scene id={ep.id} live className="bn-scene" alt={`Hình minh họa tập ${ep.number}: ${ep.title}`} /></div>}
      <div className="bn-text">
        <p className="bn-file"><Link href={`/ho-so/${file.slug}`}>{file.name}</Link></p>
        <h1>{ep.title}</h1>
        <p className="w-no">Tập {ep.number} <span>Bản Nhật {ep.jp}{ep.seconds > 0 && `, ${duration(ep.seconds)}`}</span></p>
      </div>
      {deco[file.slug] && <div className="bn-deco" aria-hidden="true">{deco[file.slug]}</div>}
    </section>
  );
}
