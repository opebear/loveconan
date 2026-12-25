import Link from "next/link";
import { inlineArt } from "@/components/inlineArt";
import { byId } from "@/data/all";
import { people } from "@/data/people";
import { pageMeta } from "@/data/seo";

export const metadata = pageMeta({ title: "Nhân vật Thám tử lừng danh Conan và tập nên xem", description: `Hồ sơ ngắn, không tiết lộ diễn biến: ${people.map((p) => p.name).join(", ")}, kèm tập nên xem để gặp từng người.`, path: "/nhan-vat" });

export default function Page() {
  return (
    <main className="page wide">
      <h1 className="pt">Hồ sơ nhân vật</h1>
      <p className="lead">Mỗi người một thẻ, không tiết lộ diễn biến. Thông tin do chúng tôi tự viết, không dùng hình ảnh chính thức.</p>
      <ul className="people">
        {people.map((p) => {
          const ep = p.first ? byId.get(p.first) : undefined;
          return (
          <li key={p.name} className="sheet person" style={{ "--c": p.color } as React.CSSProperties}>
            <div className="person-art" aria-hidden="true" dangerouslySetInnerHTML={{ __html: inlineArt(`vat/${p.art}`) }} />
            <h2>{p.name}</h2>
            {p.alias && <em>{p.alias}</em>}
            <b>{p.role}</b>
            <p>{p.blurb}</p>
            {ep && <Link href={`/xem/${ep.id}`}>Gặp ở tập {ep.number}</Link>}
          </li>
          );
        })}
      </ul>
    </main>
  );
}
