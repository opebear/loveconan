"use client";
import Link from "next/link";
import { useState } from "react";
import { useProgress } from "@/components/progress";
import { all, byId, type Flat } from "@/data/all";
import { duration } from "@/data/episodes";

// [nhãn, số giây tối đa]; nới thêm vài phút vì một tập thường dài hơn 25 phút
const slots: [string, number][] = [["Nửa tiếng", 35 * 60], ["Một tiếng", 65 * 60], ["Hai tiếng", 130 * 60], ["Cả buổi", Infinity]];

const oneOf = <T,>(a: T[]) => a[Math.floor(Math.random() * a.length)];

// Nút "Tối nay xem gì": bốc một tập chưa xem vừa với thời gian rảnh
export default function Tonight() {
  const { watched } = useProgress();
  const [open, setOpen] = useState(false);
  const [slot, setSlot] = useState(-1);
  const [pick, setPick] = useState<Flat | null>(null);

  const roll = (k: number) => {
    // Một tập có thể nằm ở hai chuyên đề: xem ở đâu cũng tính là đã xem, và chỉ bốc một lần
    const video = (e: Flat) => e.parts[0][1];
    const seen = new Set(watched.map((id) => byId.get(id)?.parts[0]?.[1]));
    const fresh = [...new Map(all.filter((e) => e.parts.length && !seen.has(video(e))).map((e) => [video(e), e])).values()];
    const fit = fresh.filter((e) => e.seconds <= slots[k][1]);
    // Ưu tiên tập lấp đầy khung giờ, không có thì lấy tập ngắn hơn
    const full = fit.filter((e) => e.seconds > (slots[k - 1]?.[1] ?? 0));
    let pool = full.length ? full : fit;
    if (pool.length > 1) pool = pool.filter((e) => e.id !== pick?.id);
    setSlot(k);
    setPick(oneOf(pool) ?? null);
  };

  return (
    <>
      <button type="button" className="tile alt" aria-expanded={open} onClick={() => setOpen(!open)}><small>Chưa biết chọn gì?</small><b>Tối nay xem gì</b></button>
      {open && (
        <div className="tonight">
          <div className="tonight-times" role="group" aria-label="Thời gian rảnh">
            <p>Bạn rảnh bao lâu?</p>
            {slots.map(([label], k) => <button key={label} type="button" aria-pressed={k === slot} onClick={() => roll(k)}>{label}</button>)}
          </div>
          <div role="status">
            {slot >= 0 && (pick ? (
              <div className="tonight-pick">
                <div><small>{pick.caseName} · Tập {pick.number} · {duration(pick.seconds)}</small><b>{pick.title}</b></div>
                <span><Link className="btn gold" href={`/xem/${pick.id}`}>Xem tập này</Link><button type="button" className="btn ghost" onClick={() => roll(slot)}>Chọn tập khác</button></span>
              </div>
            ) : <p>Bạn đã xem hết các tập vừa với khoảng này. Thử khoảng dài hơn nhé.</p>)}
          </div>
        </div>
      )}
    </>
  );
}
