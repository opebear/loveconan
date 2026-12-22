import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";
import TopNav from "@/components/TopNav";
import ClickBurst from "@/components/ClickBurst";
import PageFlash from "@/components/PageFlash";
import SoundToggle from "@/components/SoundToggle";
import { base, themeFonts } from "@/components/fonts";
import { site } from "@/data/site";
import "@/components/Site.css";

export const metadata: Metadata = {
  metadataBase: new URL(new URL(site.url).origin), // Next tự ghép basePath vào sau tên miền
  title: { default: site.name, template: `%s · ${site.name}` },
  description: site.description,
  openGraph: { type: "website", locale: "vi_VN", siteName: site.name, title: site.name, description: site.description },
  twitter: { card: "summary_large_image" },
};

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
