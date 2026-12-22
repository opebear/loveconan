"use client";
import { useEffect } from "react";
import { setLast, setWatched, useProgress } from "@/components/progress";

// Trang xem tập: ghi nhớ tập đang xem dở, nút đánh dấu đã xem
export default function WatchProgress({ id }: { id: string }) {
  const { watched } = useProgress();
  const seen = watched.includes(id);
  useEffect(() => { setLast(id); }, [id]);
  return (
    <button type="button" className={`btn ${seen ? "dark" : "light"}`} aria-pressed={seen} onClick={() => setWatched(id, !seen)}>
      {seen ? "✓ Đã xem" : "Đánh dấu đã xem"}
    </button>
  );
}
