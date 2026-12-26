"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import CaseMenu from "@/components/CaseMenu";
import { caseOfEpisode } from "@/data/cases";
import { site } from "@/data/site";
import SoundToggle from "@/components/SoundToggle";
import "./TopNav.css";

// Thanh đầu trang chung: tên web, bìa hồ sơ chứa mọi chuyên đề, hai trang tra cứu. Màu thanh theo chuyên đề đang mở.
export default function TopNav() {
  const path = usePathname();
  const [, section, key] = path.split("/");
  const current = section === "ho-so" ? key : section === "xem" ? caseOfEpisode(key)?.slug : undefined;
  const here = (name: string) => (section === name ? { className: "on", "aria-current": "page" as const } : {});

  return (
    <header className="topbar" data-theme={current ?? "home"}>
      <Link href="/" className="brand">{site.name}</Link>
      <CaseMenu current={current} />
      <nav className="topnav" aria-label="Tra cứu">
        <Link href="/nhan-vat" {...here("nhan-vat")}>Nhân vật</Link>
        <Link href="/tim-kiem" {...here("tim-kiem")}><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5" /><path d="M15.5 15.5L21 21" /></svg><span>Tìm kiếm</span></Link>
      </nav>
      <SoundToggle />
    </header>
  );
}
