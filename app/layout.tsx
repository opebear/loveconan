import type { Metadata, Viewport } from "next";
import Link from "next/link";
import "./globals.css";
import TopNav from "@/components/TopNav";
import ClickBurst from "@/components/ClickBurst";
import PageFlash from "@/components/PageFlash";
import Pwa from "@/components/Pwa";
import { base, themeFonts } from "@/components/fonts";
import { site } from "@/data/site";
import { pageMeta } from "@/data/seo";
import "@/components/Site.css";

export const metadata: Metadata = {
  ...pageMeta({ title: site.title, description: site.description, path: "/" }),
  alternates: undefined, // địa chỉ chuẩn do từng trang tự khai, không cho trang con thừa hưởng của trang chủ
  metadataBase: new URL(new URL(site.url).origin), // Next tự ghép basePath vào sau tên miền
  title: { default: site.title, template: `%s · ${site.name}` },
  robots: { index: true, follow: true, "max-image-preview": "large", "max-video-preview": -1, "max-snippet": -1 },
  ...(site.google && { verification: { google: site.google } }),
};

export const viewport: Viewport = { themeColor: "#0d0e12" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="vi" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: 'try{if(sessionStorage.getItem("intro")==="1")document.documentElement.dataset.intro="seen"}catch(e){}' }} />
      </head>
      <body className={`${base.className} ${themeFonts}`}>
        <TopNav />
        {children}
        <footer className="foot">
          <span>Web của người hâm mộ, không chính thức. Video nhúng từ kênh <a href="https://www.youtube.com/@POPSAnime" target="_blank" rel="noreferrer">POPS Anime</a>.</span>
          <Link href="/so-tham-tu">Sổ thám tử</Link>
          <Link href="/gioi-thieu">Giới thiệu</Link>
          <Link href="/gop-y">Báo lỗi / góp ý</Link>
        </footer>
        <ClickBurst />
        <PageFlash />
        <Pwa />
      </body>
    </html>
  );
}
