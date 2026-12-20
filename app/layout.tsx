import type { Metadata } from "next";
import { Be_Vietnam_Pro } from "next/font/google";
import Link from "next/link";
import "./globals.css";
import CaseMenu from "@/components/CaseMenu";
import ClickBurst from "@/components/ClickBurst";
import PageFlash from "@/components/PageFlash";
import SoundToggle from "@/components/SoundToggle";
import "@/components/Site.css";

const font = Be_Vietnam_Pro({ subsets: ["vietnamese", "latin"], weight: ["400", "600", "800"] });

export const metadata: Metadata = {
  title: "Hồ sơ Áo Đen",
  description: "Các tập theo mạch truyện Tổ chức Áo đen",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="vi" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: 'try{if(sessionStorage.getItem("intro")==="1")document.documentElement.dataset.intro="seen"}catch(e){}' }} />
      </head>
      <body className={font.className}>
        <header>
          <CaseMenu />
          <nav className="topnav">
            <Link href="/nhan-vat">Nhân vật</Link>
            <Link href="/tim-kiem">Tìm kiếm</Link>
          </nav>
        </header>
        {children}
        <footer className="foot">
          <span>Web của người hâm mộ, không chính thức. Video nhúng từ kênh phát hành hợp pháp.</span>
          <Link href="/gioi-thieu">Giới thiệu</Link>
          <Link href="/gop-y">Báo lỗi / góp ý</Link>
        </footer>
        <ClickBurst />
        <PageFlash />
        <SoundToggle />
      </body>
    </html>
  );
}
