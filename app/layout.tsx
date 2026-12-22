import type { Metadata } from "next";
import { Be_Vietnam_Pro, Playfair_Display } from "next/font/google";
import Link from "next/link";
import "./globals.css";
import TopNav from "@/components/TopNav";
import ClickBurst from "@/components/ClickBurst";
import PageFlash from "@/components/PageFlash";
import SoundToggle from "@/components/SoundToggle";
import "@/components/Site.css";

const font = Be_Vietnam_Pro({ subsets: ["vietnamese", "latin"], weight: ["400", "600", "800"] });
// Phông có chân cho chuyên đề Kaito Kid (và các chuyên đề cổ điển sau này)
const play = Playfair_Display({ subsets: ["vietnamese", "latin"], weight: ["500", "800"], style: ["normal", "italic"], variable: "--font-play" });

export const metadata: Metadata = {
  title: "LoveConan",
  description: "Xem Thám tử lừng danh Conan theo từng chuyên đề: Tổ chức Áo đen, Kaito Kid, Đội Thám Tử Nhí, Hattori Heiji, Shinichi và Ran.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="vi" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: 'try{if(sessionStorage.getItem("intro")==="1")document.documentElement.dataset.intro="seen"}catch(e){}' }} />
      </head>
      <body className={`${font.className} ${play.variable}`}>
        <TopNav />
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
