import { existsSync } from "node:fs";
import { join } from "node:path";
import { inlineArt } from "@/components/inlineArt";
import PersonCard from "@/components/PersonCard";
import { byId } from "@/data/all";
import { crew, neighbors } from "@/data/crew";
import { people } from "@/data/people";
import { pageMeta } from "@/data/seo";

export const metadata = pageMeta({ title: "Nhân vật Thám tử lừng danh Conan và tập nên xem", description: `Hồ sơ ngắn, không tiết lộ diễn biến: ${people.map((p) => p.name).join(", ")}, kèm tập nên xem để gặp từng người.`, path: "/nhan-vat" });

// Ảnh riêng đặt ở public/anh-nhan-vat/<tên hình>.webp (hoặc jpg, png) thì thẻ tự dùng ảnh đó thay cho hình vẽ
const photo = (art: string) => {
  const ext = ["webp", "jpg", "jpeg", "png"].find((x) => existsSync(join(process.cwd(), "public", "anh-nhan-vat", `${art}.${x}`)));
  return ext && `${process.env.BASE_PATH ?? ""}/anh-nhan-vat/${art}.${ext}`;
};

export default function Page() {
  return (
    <main className="page wide">
      <h1 className="pt">Hồ sơ nhân vật</h1>
      <p className="lead">Bấm vào thẻ để lật sang mặt sau. Thông tin do chúng tôi tự viết, không tiết lộ diễn biến.</p>
      <section className="pc-group" aria-labelledby="van-phong">
        <h2 id="van-phong">Văn phòng Ngõ Nhỏ</h2>
        <p>Tám người dẫn đường của LoveConan, mỗi người trông một góc của trang. Đây là nhân vật riêng của web, không có trong truyện.</p>
        <ul className="pcs">
          {crew.map((g) => <PersonCard key={g.name} name={g.name} alias={g.kind} role={g.role} blurb={g.blurb} color={g.color} art={inlineArt(`doi/${g.art}`)} links={[{ href: g.href, text: g.to }]} />)}
        </ul>
      </section>
      <section className="pc-group" aria-labelledby="hang-xom">
        <h2 id="hang-xom">Hàng xóm Ngõ Nhỏ</h2>
        <p>Tám người sống quanh văn phòng, mỗi người biết một mẩu chuyện. Đây cũng là nhân vật riêng của web, không có trong truyện.</p>
        <ul className="pcs">
          {neighbors.map((n) => <PersonCard key={n.name} name={n.name} alias="" role={n.role} blurb={n.blurb} color={n.color} art={inlineArt(`hang-xom/${n.art}`)} links={[]} />)}
        </ul>
      </section>
      <section className="pc-group" aria-labelledby="trong-truyen">
        <h2 id="trong-truyen">Nhân vật trong truyện</h2>
        <p>Ai là ai, và nên gặp họ ở tập nào.</p>
        <ul className="pcs">
          {people.map((p) => {
            const ep = p.first ? byId.get(p.first) : undefined;
            const file = photo(p.art);
            return (
              <PersonCard key={p.name} name={p.name} alias={p.alias} role={p.role} blurb={p.blurb} color={p.color} photo={file} art={file ? "" : inlineArt(`the/${p.art}`)}
                links={ep ? [{ href: `/xem/${ep.id}`, text: `Gặp ở tập ${ep.number}` }, { href: `/ho-so/${ep.caseSlug}`, text: `Hồ sơ ${ep.caseName}` }] : []} />
            );
          })}
        </ul>
      </section>
    </main>
  );
}
