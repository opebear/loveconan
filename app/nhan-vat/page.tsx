import Link from "next/link";
import { people } from "@/data/people";

export const metadata = { title: "Nhân vật · Hồ sơ Áo Đen" };

export default function Page() {
  return (
    <main className="page wide">
      <h1 className="pt">Hồ sơ nhân vật</h1>
      <p className="lead">Thông tin tóm lược do chúng tôi tự viết, không dùng hình ảnh chính thức. Ký hiệu chỉ để dễ nhận biết.</p>
      <ul className="people">
        {people.map((p) => (
          <li key={p.name} className="sheet person">
            <span className="glyph" style={{ background: p.color }}>{p.glyph}</span>
            <h2>{p.name}</h2>
            {p.alias && <em>{p.alias}</em>}
            <b>{p.role}</b>
            <p>{p.blurb}</p>
            {p.first && <Link href={`/xem/${p.first.id}`}>Xuất hiện: {p.first.label} ▸</Link>}
          </li>
        ))}
      </ul>
    </main>
  );
}
