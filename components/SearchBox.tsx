"use client";
import Link from "next/link";
import { useMemo, useState } from "react";
import { all, norm } from "@/data/all";

export default function SearchBox() {
  const [q, setQ] = useState("");
  const list = useMemo(() => {
    const k = norm(q.trim());
    return k ? all.filter((e) => norm(`${e.number} ${e.title} ${e.note} ${e.caseName}`).includes(k)) : all;
  }, [q]);
  return (
    <>
      <label className="typer">
        <span>▸</span>
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Gõ tên tập, số tập hoặc tên hồ sơ..." autoFocus />
      </label>
      <p className="lead">{q.trim() ? `Tìm thấy ${list.length} hồ sơ` : `Tất cả ${list.length} hồ sơ`}</p>
      <ul className="results">
        {list.map((e) => (
          <li key={e.id}>
            <Link href={`/xem/${e.id}`} className="sheet hit">
              <i style={{ background: e.color }}>{e.number}</i>
              <span><b>{e.title}</b><small>{e.caseName} · {e.note}</small></span>
            </Link>
          </li>
        ))}
        {list.length === 0 && <li className="lead">Không có hồ sơ nào khớp. Thử gõ ngắn hơn hoặc bỏ dấu.</li>}
      </ul>
    </>
  );
}
