import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Icon } from "@/components/art";
import EpisodeList from "@/components/EpisodeList";
import WatchExtras from "@/components/WatchExtras";
import WatchProgress from "@/components/WatchProgress";
import { cases, caseOfEpisode } from "@/data/cases";
import { people } from "@/data/people";
import "@/components/Watch.css";

type Props = { params: Promise<{ tap: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => cases.flatMap((c) => c.episodes.map((e) => ({ tap: e.id })));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { tap } = await params;
  const file = caseOfEpisode(tap), ep = file?.episodes.find((e) => e.id === tap);
  return file && ep ? { title: `Tập ${ep.number}: ${ep.title}`, description: `Tập ${ep.number} Thám tử lừng danh Conan, chuyên đề ${file.name}.` } : {};
}

export default async function Watch({ params }: Props) {
  const { tap } = await params;
  const file = caseOfEpisode(tap);
  if (!file) notFound();
  const { episodes } = file;
  const i = episodes.findIndex((e) => e.id === tap);
  const ep = episodes[i], prev = episodes[i - 1], next = episodes[i + 1];
  const debut = people.filter((p) => p.first?.id === ep.id);

  return (
    <main className="watch" data-theme={file.slug}>
      <div className="w-main">
        <div className="player">
          {ep.youtubeId ? (
            <iframe src={`https://www.youtube-nocookie.com/embed/${ep.youtubeId}`} title={ep.title}
              allow="autoplay; encrypted-media; picture-in-picture" allowFullScreen />
          ) : (
            <div className="w-poster"><Icon name={ep.icon ?? "lens"} size={132} width={2.2} /><p>Video tập này đang được cập nhật.</p></div>
          )}
        </div>
        <div className="w-head">
          <h1>Tập {ep.number}: {ep.title}</h1>
          <WatchProgress id={ep.id} />
        </div>
        <WatchExtras key={ep.id} note={ep.note} />
        <nav className="w-nav" aria-label="Chuyển tập">
          {prev ? <Link href={`/xem/${prev.id}`}>‹ Tập {prev.number}: {prev.title}</Link> : <Link href={`/ho-so/${file.slug}`}>‹ Về chuyên đề {file.name}</Link>}
          {next ? <Link href={`/xem/${next.id}`}>Tập {next.number}: {next.title} ›</Link> : <Link href={`/ho-so/${file.slug}`}>Hết chuyên đề, quay về {file.name} ›</Link>}
        </nav>
      </div>

      <section className="w-sheet" aria-labelledby="w-sheet">
        <h2 id="w-sheet">Phiếu hồ sơ</h2>
        <dl>
          <div><dt>Chuyên đề</dt><dd><Link href={`/ho-so/${file.slug}`}>{file.name}</Link></dd></div>
          <div><dt>Số tập bản Nhật</dt><dd>{ep.number}</dd></div>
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
    </main>
  );
}
