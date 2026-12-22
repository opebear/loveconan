import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Pin, PinDefs, Thread } from "@/components/Pin";
import WatchExtras from "@/components/WatchExtras";
import WatchProgress from "@/components/WatchProgress";
import { cases, caseOfEpisode } from "@/data/cases";

export function generateStaticParams() {
  return cases.flatMap((c) => c.episodes.map((e) => ({ tap: e.id })));
}

const ROW = 92; // chiều cao một dòng (82) + khoảng cách (10)

async function WatchContent({ params }: { params: Promise<{ tap: string }> }) {
  const { tap } = await params;
  const file = caseOfEpisode(tap);
  if (!file) notFound();
  const { episodes } = file;
  const i = episodes.findIndex((e) => e.id === tap);
  const ep = episodes[i];

  return (
    <main className="watch">
      <section>
        <div className="player">
          {ep.youtubeId ? (
            <iframe src={`https://www.youtube-nocookie.com/embed/${ep.youtubeId}`} title={ep.title}
              allow="autoplay; encrypted-media; picture-in-picture" allowFullScreen />
          ) : (
            <p>Video tập này đang được cập nhật.</p>
          )}
        </div>
        <h1>Tập {ep.number}: {ep.title}</h1>
        <nav>
          <WatchProgress id={ep.id} />
          {i > 0 && <Link className="btn dark" href={`/xem/${episodes[i - 1].id}`}>Tập trước</Link>}
          {i < episodes.length - 1 && <Link className="btn blue" href={`/xem/${episodes[i + 1].id}`}>Tập tiếp theo</Link>}
        </nav>
        <WatchExtras caseName={file.name} note={ep.note} index={i + 1} total={episodes.length} />
      </section>

      <aside>
        {episodes.map((e) => (
          <Link key={e.id} href={`/xem/${e.id}`} className={e.id === ep.id ? "row active" : "row"}>
            <span className="thumb">{e.number}</span>
            <span><b>{e.title}</b><small>{e.note}</small></span>
          </Link>
        ))}
        <svg width="30" height={episodes.length * ROW} aria-hidden="true">
          <PinDefs />
          {episodes.slice(1).map((e, k) => <Thread key={e.id} a={[16, 41 + k * ROW]} b={[16, 41 + (k + 1) * ROW]} sag={0} />)}
          {episodes.map((e, k) => <Pin key={e.id} x={16} y={41 + k * ROW} />)}
        </svg>
      </aside>
    </main>
  );
}

export default function Watch({ params }: { params: Promise<{ tap: string }> }) {
  return (
    <Suspense fallback={null}>
      <WatchContent params={params} />
    </Suspense>
  );
}
