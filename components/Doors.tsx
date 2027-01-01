"use client";
import Link from "next/link";
import { byId } from "@/data/all";
import { cases } from "@/data/cases";
import { useProgress } from "@/components/progress";
import Tonight from "@/components/Tonight";
import "./Doors.css";

const doors = [
  { slug: "ao-den", title: ["Tổ chức", "Áo Đen"], line: "Lần theo sợi chỉ đỏ" },
  { slug: "kaito-kid", title: ["Siêu trộm", "Kaito Kid"], line: "6 lá thư báo trước đang chờ bạn mở" },
  { slug: "tham-tu-nhi", title: ["Đội", "Thám Tử Nhí"], line: "Đi tìm kho báu" },
  { slug: "hattori-heiji", title: ["Hattori", "Heiji"], line: "Đông hay Tây giỏi hơn?" },
  { slug: "shinichi-ran", title: ["Shinichi", "& Ran"], line: "Những điều chưa nói" },
  { slug: "haibara-ai", title: ["Haibara", "Ai"], line: "Sáu ô cửa chờ sáng đèn" },
];

// art: hình từng cánh cửa (art/cua/*.svg). Cảnh rộng hơn cửa, cửa mở ra thì thấy thêm hai bên.
export default function Doors({ art }: { art: Record<string, string> }) {
  const { last, parts, watched } = useProgress();
  const resume = last ? byId.get(last) : undefined;
  const part = resume ? Math.min(parts[resume.id] ?? 0, resume.parts.length - 1) + 1 : 0;
  const eps = (slug: string) => cases.find((c) => c.slug === slug)?.episodes ?? [];
  return (
    <main className="hub">
      <ul className="doors">
        {doors.map((d) => (
          <li key={d.slug} className={`door door-${d.slug}`}>
            <Link href={`/ho-so/${d.slug}`}>
              <span className="art" aria-hidden="true" dangerouslySetInnerHTML={{ __html: art[d.slug] ?? "" }} />
              <span className="label">
                <b>{d.title[0]}<br />{d.title[1]}</b>
                <small>{d.line}</small>
                <span className="dots" role="img" aria-label={`Đã xem ${eps(d.slug).filter((e) => watched.includes(e.id)).length} trong ${eps(d.slug).length} tập`}>
                  {eps(d.slug).map((e) => <i key={e.id} className={watched.includes(e.id) ? "on" : undefined} />)}
                </span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
      <section className="hub-foot">
        <h1>Hơn nghìn tập Conan. Chọn một chuyện để theo.</h1>
        {resume ? (
          <Link href={`/xem/${resume.id}`} className="tile dark"><small>Đang xem dở{resume.parts.length > 1 && `, phần ${part}/${resume.parts.length}`}</small><b>{resume.title}</b></Link>
        ) : (
          <Link href="/tim-kiem" className="tile dark"><small>Đã biết muốn xem gì?</small><b>Tìm theo tên hoặc số tập</b></Link>
        )}
        <Link href="/xem/1" className="tile gold"><small>Chưa xem bao giờ?</small><b>Bắt đầu với tập 1</b></Link>
        <Tonight />
      </section>
    </main>
  );
}
