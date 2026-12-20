import SearchBox from "@/components/SearchBox";

export const metadata = { title: "Tìm hồ sơ · Hồ sơ Áo Đen" };

export default function Page() {
  return (
    <main className="page">
      <h1 className="pt">Tìm hồ sơ</h1>
      <SearchBox />
    </main>
  );
}
