"use client";
import Link from "next/link";
import { useMemo, useState } from "react";
import { Icon } from "@/components/art";
import { Says } from "@/components/Guide";
import Scene, { hasScene } from "@/components/Scene";
import { useProgress } from "@/components/progress";
import { all, norm } from "@/data/all";
import { cases } from "@/data/cases";
import { duration } from "@/data/episodes";

const states: [string, string][] = [["", "Tất cả"], ["chua", "Chưa xem"], ["roi", "Đã xem"]];
const span = (s: string) => { const [a, b] = s.split("–").map(Number); return [a, b ?? a]; };

export default function SearchBox() {
  const { watched } = useProgress();
  const [q, setQ] = useState("");
  const [slug, setSlug] = useState("");
  const [state, setState] = useState("");
  const list = useMemo(() => {
    const k = norm(q.trim()), n = /^\d+$/.test(k) ? Number(k) : null;
    // Gõ số thì tìm cả tập nằm giữa khoảng, ví dụ 113 ra "112–115"
    const inside = (s: string) => { const [a, b] = span(s); return n !== null && n >= a && n <= b; };
    return all.filter((e) =>
      (!slug || e.caseSlug === slug) && (!state || (state === "roi") === watched.includes(e.id)) &&
      (!k || inside(e.number) || inside(e.jp) || norm(`${e.number} ${e.title} ${e.note} ${e.caseName}`).includes(k)));
  }, [q, slug, state, watched]);
  return (
    <>
      <label className="typer">
        <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5" /><path d="M15.5 15.5L21 21" /></svg>
        <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Tên tập, số tập Việt hoặc Nhật" aria-label="Tìm tập" autoFocus />
      </label>
      <div className="filters">
        <div role="group" aria-label="Lọc theo chuyên đề">
          <button type="button" aria-pressed={!slug} onClick={() => setSlug("")}>Mọi chuyên đề</button>
          {cases.map((c) => <button key={c.slug} type="button" aria-pressed={slug === c.slug} onClick={() => setSlug(slug === c.slug ? "" : c.slug)}>{c.name}</button>)}
        </div>
        <div role="group" aria-label="Lọc theo tiến độ">
          {states.map(([k, label]) => <button key={k} type="button" aria-pressed={state === k} onClick={() => setState(k)}>{label}</button>)}
        </div>
      </div>
      <p className="lead" role="status">{list.length === 0 ? "Không có tập nào khớp. Thử gõ ngắn hơn, hoặc bỏ bớt bộ lọc." : `${list.length} tập, xếp theo số tập bản Việt`}</p>
      {list.length === 0 && <Says who="da">Ngăn này trống. Bạn thử gõ số tập, hoặc hai chữ đầu của tên thôi, cụ tìm lại cho.</Says>}
      <ul className="results">
        {list.map((e) => (
          <li key={e.id}>
            <Link href={`/xem/${e.id}`} className="hit" style={{ "--c": e.color } as React.CSSProperties}>
              <span className="hit-art">{hasScene(e.id) ? <Scene id={e.id} /> : <Icon name={e.icon} size={38} width={3.4} />}</span>
              <span className="hit-text">
                <em>Tập {e.number}<span>Bản Nhật {e.jp}</span></em>
                <b>{e.title}</b>
                <small>{e.caseName}, {duration(e.seconds)}{watched.includes(e.id) && <strong>Đã xem</strong>}</small>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
