"use client";
import { useState } from "react";

// Điểm nhấn của tập, giấu cho tới khi người xem bấm hiện
export default function WatchExtras({ note }: { note: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="w-spoiler">
      <span>{open ? <>Điểm nhấn: <b>{note}</b></> : "Điểm nhấn của tập đang được giấu, có thể lộ tình tiết"}</span>
      <button type="button" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? "Giấu lại" : "Hiện nội dung"}</button>
    </div>
  );
}
