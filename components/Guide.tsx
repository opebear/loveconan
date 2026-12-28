"use client";
import cam from "@/art/nguoi/cam.svg";
import com from "@/art/nguoi/com.svg";
import da from "@/art/nguoi/da.svg";
import may from "@/art/nguoi/may.svg";
import ram from "@/art/nguoi/ram.svg";
import suong from "@/art/nguoi/suong.svg";
import than from "@/art/nguoi/than.svg";
import ven from "@/art/nguoi/ven.svg";
import { useProgress } from "@/components/progress";
import type { CaseFile } from "@/data/cases";
import { crew } from "@/data/crew";
import "./Guide.css";

const art: Record<string, { src: string }> = { cam, com, da, may, ram, suong, than, ven };

// Một nhân vật của Văn phòng Ngõ Nhỏ và ô lời thoại
export function Says({ who, children, slug }: { who: string; children: React.ReactNode; slug?: string }) {
  const g = crew.find((c) => c.art === who)!;
  return (
    <aside className="gd" data-theme={slug} aria-label={`Lời của ${g.name}`} style={{ "--c": g.color } as React.CSSProperties}>
      {/* eslint-disable-next-line @next/next/no-img-element -- hình vẽ SVG, không cần thu nhỏ */}
      <span className="gd-pic"><img src={art[who].src} width={520} height={800} alt="" loading="lazy" /></span>
      <div className="gd-say"><b>{g.name}, {g.role.toLowerCase()}</b><p>{children}</p></div>
    </aside>
  );
}

// Người dẫn đường của chuyên đề: lời đổi theo số vụ đã xem
export default function Guide({ file }: { file: CaseFile }) {
  const { watched } = useProgress();
  const g = crew.find((c) => c.slug === file.slug);
  if (!g?.say) return null;
  const left = file.episodes.filter((e) => !watched.includes(e.id)).length;
  const [first, going, done] = g.say;
  return <Says who={g.art} slug={file.slug}>{left === 0 ? done : left === file.episodes.length ? first : going.replace("{n}", String(left))}</Says>;
}
