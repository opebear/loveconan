import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import CaseBanner from "@/components/CaseBanner";
import EpisodeList from "@/components/EpisodeList";
import JsonLd from "@/components/JsonLd";
import KidGuess from "@/components/KidGuess";
import Player from "@/components/Player";
import Poster from "@/components/Poster";
import WatchExtras from "@/components/WatchExtras";
import WatchProgress from "@/components/WatchProgress";
import { byId } from "@/data/all";
import { cases, caseOfEpisode } from "@/data/cases";
import { duration } from "@/data/episodes";
import { people } from "@/data/people";
import { episodeData, episodeMeta } from "@/data/seo";
import "@/components/Watch.css";

type Props = { params: Promise<{ tap: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => cases.flatMap((c) => c.episodes.map((e) => ({ tap: e.id })));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { tap } = await params;
  const file = caseOfEpisode(tap), ep = file?.episodes.find((e) => e.id === tap);
  return file && ep ? episodeMeta(file, ep) : {};
}

export default async function Watch({ params }: Props) {
  const { tap } = await params;
  const file = caseOfEpisode(tap);
  if (!file) notFound();
  const { episodes } = file;
  const i = episodes.findIndex((e) => e.id === tap);
  const ep = episodes[i], prev = episodes[i - 1], next = episodes[i + 1];
  // Một tập có thể nằm ở hai chuyên đề: so theo video đầu tiên, không so theo mã tập
  const debut = people.filter((p) => p.first && byId.get(p.first)?.parts[0]?.[1] === ep.parts[0]?.[1]);

  return (
    <main className="watch" data-theme={file.slug}>
      <JsonLd data={episodeData(file, ep)} />
      <CaseBanner file={file} ep={ep} />
      <div className="w-grid">
      <div className="w-main">
        <Player key={ep.id} id={ep.id} title={ep.title} parts={ep.parts}
          after={next ? { href: `/xem/${next.id}`, title: `Vụ kế: ${next.title}.`, label: "Xem vụ kế" } : { href: `/ho-so/${file.slug}`, title: `Đây là vụ cuối của ${file.name}.`, label: "Về chuyên đề" }}><Poster theme={file.slug} /></Player>
        <div className="w-head">
          <p>Vụ {i + 1}/{episodes.length} của {file.name}</p>
          <WatchProgress id={ep.id} />
        </div>
        {file.slug === "kaito-kid" && <KidGuess key={`doan-${ep.id}`} id={ep.id} />}
        <WatchExtras key={`nhan-${ep.id}`} note={ep.note} />
        <nav className="w-nav" aria-label="Chuyển tập">
          {prev ? <Link href={`/xem/${prev.id}`}><small>‹ Tập trước</small>{prev.title}</Link> : <Link href={`/ho-so/${file.slug}`}><small>‹ Đầu chuyên đề</small>Về {file.name}</Link>}
          {next ? <Link href={`/xem/${next.id}`}><small>Tập kế ›</small>{next.title}</Link> : <Link href={`/ho-so/${file.slug}`}><small>Hết chuyên đề ›</small>Về {file.name}</Link>}
        </nav>
      </div>

      <section className="w-sheet" aria-labelledby="w-sheet">
        <h2 id="w-sheet">Phiếu hồ sơ</h2>
        <dl>
          <div><dt>Chuyên đề</dt><dd><Link href={`/ho-so/${file.slug}`}>{file.name}</Link></dd></div>
          <div><dt>Số tập bản Việt</dt><dd>{ep.number}</dd></div>
          <div><dt>Số tập bản Nhật</dt><dd>{ep.jp}</dd></div>
          {ep.seconds > 0 && <div><dt>Thời lượng</dt><dd>{ep.parts.length > 1 && `${ep.parts.length} phần, `}{duration(ep.seconds)}</dd></div>}
          <div><dt>Thứ tự trong chuyên đề</dt><dd>{i + 1}/{episodes.length}</dd></div>
          {prev && <div><dt>Nên xem trước</dt><dd>Tập {prev.number}</dd></div>}
        </dl>
        {debut.length > 0 && (
          <>
            <h3>Nhân vật xuất hiện</h3>
            <ul className="w-chips">{debut.map((p) => <li key={p.name}><Link href="/nhan-vat">{p.name}</Link></li>)}</ul>
          </>
        )}
        <h3>Các tập trong chuyên đề</h3>
        <EpisodeList episodes={episodes} current={ep.id} />
      </section>
      </div>
    </main>
  );
}
