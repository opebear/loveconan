import SearchBox from "@/components/SearchBox";
import { pageMeta } from "@/data/seo";

export const metadata = pageMeta({ title: "Tìm tập Conan theo tên, số tập Việt hoặc Nhật", description: "Tra số tập bản Việt và bản Nhật của Thám tử lừng danh Conan: gõ tên tập hoặc số tập, lọc theo chuyên đề, theo tập chưa xem.", path: "/tim-kiem" });

export default function Page() {
  return (
    <main className="page">
      <h1 className="pt">Tìm hồ sơ</h1>
      <SearchBox />
    </main>
  );
}
