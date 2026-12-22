"use client";
import Link from "next/link";
import { useProgress } from "@/components/progress";
import type { Episode } from "@/data/episodes";

export default function EpisodeList({ episodes, current }: { episodes: Episode[]; current: string }) {
  const { watched } = useProgress();
  return (
    <ol className="w-list">
      {episodes.map((e) => (
        <li key={e.id}>
          <Link href={`/xem/${e.id}`} aria-current={e.id === current ? "page" : undefined}>
            <span>{e.number}</span><b>{e.title}</b>{watched.includes(e.id) && <small>đã xem</small>}
          </Link>
        </li>
      ))}
    </ol>
  );
}
