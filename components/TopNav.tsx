"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cases, caseOfEpisode } from "@/data/cases";
import { all } from "@/data/all";
import { site } from "@/data/site";
import { useProgress } from "@/components/progress";
import "./TopNav.css";

// Thanh đầu trang chung: tên web, 5 chuyên đề, tiến độ xem. Màu thanh theo chuyên đề đang mở.
export default function TopNav() {
  const path = usePathname();
  const [, section, key] = path.split("/");
  const current = section === "ho-so" ? key : section === "xem" ? caseOfEpisode(key)?.slug : undefined;
  const { watched } = useProgress();
  const ids = new Set(all.map((e) => e.id));
  const seen = watched.filter((id) => ids.has(id)).length;

  return (
    <header className="topbar" data-theme={current ?? "home"}>
      <Link href="/" className="brand">{site.name}</Link>
      <nav className="topnav" aria-label="Chuyên đề">
        {cases.map((c) => (
          <Link key={c.slug} href={`/ho-so/${c.slug}`} className={c.slug === current ? "on" : undefined} aria-current={c.slug === current ? "page" : undefined}>
            {c.name}
          </Link>
        ))}
        <Link href="/nhan-vat" className={section === "nhan-vat" ? "on" : undefined}>Nhân vật</Link>
        <Link href="/tim-kiem" className={section === "tim-kiem" ? "on" : undefined}>Tìm kiếm</Link>
      </nav>
      <span className="progress-pill" title="Số tập bạn đã đánh dấu xem, lưu trên trình duyệt này">
        Đã xem {seen}/{all.length}
      </span>
    </header>
  );
}
