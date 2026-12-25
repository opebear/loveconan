import type { Metadata } from "next";
import { cases, type CaseFile } from "./cases";
import { duration, type Episode } from "./episodes";
import ngayDang from "./ngay-dang.json";
import { site } from "./site";

// Địa chỉ đầy đủ của một trang. Trang chủ có gạch chéo cuối vì GitHub Pages tự chuyển /loveconan sang /loveconan/
export const abs = (path = "/") => site.url + path;

// Ảnh xem trước khi chia sẻ link, tạo bằng npm run anh-chia-se
const image = (name: string) => abs(`/chia-se/${name}.jpg`);

type Page = { title: string; description: string; path: string; canonical?: string; image?: string; alt?: string };

// Thẻ đầu trang dùng chung: mỗi trang có tiêu đề, mô tả, địa chỉ chuẩn và thẻ chia sẻ của riêng nó
export const pageMeta = ({ title, description, path, canonical = path, image = abs("/opengraph-image.png"), alt = "Sáu cánh cửa vào sáu chuyên đề Thám tử lừng danh Conan" }: Page): Metadata => ({
  title,
  description,
  alternates: { canonical: abs(canonical) },
  openGraph: {
    type: "website", locale: "vi_VN", siteName: site.name, title, description, url: abs(path),
    images: [{ url: image, width: 1200, height: 630, alt }],
  },
  twitter: { card: "summary_large_image", title, description, images: [{ url: image, alt }] },
});

export const caseMeta = (file: CaseFile) => pageMeta({
  title: `${file.subject}: những tập Conan nên xem, theo thứ tự`,
  description: `Những tập Thám tử lừng danh Conan nên xem về ${file.subject}: tập ${file.episodes.map((e) => e.number).join(", ")} (số bản Việt), kèm video từ kênh POPS Anime.`,
  path: `/ho-so/${file.slug}`, image: image(file.slug), alt: `Chuyên đề ${file.name} trên ${site.name}`,
});

// Một tập có thể nằm ở hai chuyên đề. Máy tìm kiếm chỉ cần một địa chỉ: lấy trang ở chuyên đề đứng trước.
const mainPage = new Map<string, string>();
for (const e of cases.flatMap((c) => c.episodes)) {
  const video = e.parts[0]?.[1] ?? e.id;
  if (!mainPage.has(video)) mainPage.set(video, e.id);
}
export const mainId = (e: Episode) => mainPage.get(e.parts[0]?.[1] ?? e.id) ?? e.id;

export const episodeMeta = (file: CaseFile, ep: Episode) => pageMeta({
  title: `Conan tập ${ep.number}: ${ep.title}`,
  description: `Xem Thám tử lừng danh Conan tập ${ep.number}, ${ep.title} (bản Nhật tập ${ep.jp})${ep.seconds > 0 ? `: ${ep.parts.length > 1 ? `${ep.parts.length} phần, ` : ""}${duration(ep.seconds)}` : ""}. Thuộc chuyên đề ${file.name}.`,
  path: `/xem/${ep.id}`, canonical: `/xem/${mainId(ep)}`, image: image(ep.id), alt: `Hình minh họa tập ${ep.number}: ${ep.title}`,
});

const iso = (s: number) => `PT${Math.floor(s / 60)}M${s % 60}S`;

// Từng video của một tập, dùng cho dữ liệu cấu trúc và sơ đồ trang. Video chưa có ngày đăng thật thì bỏ qua, không đoán.
export const episodeVideos = (ep: Episode) => ep.parts.flatMap(([vn, yt, seconds], i) => {
  const date = (ngayDang as Record<string, string>)[yt];
  return date ? [{
    name: `Thám tử lừng danh Conan tập ${vn}: ${ep.title}${ep.parts.length > 1 ? ` (phần ${i + 1})` : ""}`,
    description: `Tập ${vn} bản Việt, thuộc “${ep.title}” (bản Nhật tập ${ep.jp}). Video của kênh POPS Anime.`,
    thumbnail: image(ep.id), embed: `https://www.youtube.com/embed/${yt}`, seconds, date,
  }] : [];
});

const crumbs = (items: [name: string, path: string][]) => ({
  "@type": "BreadcrumbList",
  itemListElement: items.map(([name, path], i) => ({ "@type": "ListItem", position: i + 1, name, item: abs(path) })),
});

export const homeData = [{ "@type": "WebSite", name: site.name, url: abs(), description: site.description, inLanguage: "vi" }];

export const caseData = (file: CaseFile) => [
  crumbs([[site.name, "/"], [file.name, `/ho-so/${file.slug}`]]),
  {
    "@type": "ItemList", name: `${file.subject}: những tập Conan nên xem, theo thứ tự`, numberOfItems: file.episodes.length,
    itemListElement: file.episodes.map((e, i) => ({ "@type": "ListItem", position: i + 1, name: `Tập ${e.number}: ${e.title}`, url: abs(`/xem/${mainId(e)}`) })),
  },
];

export const episodeData = (file: CaseFile, ep: Episode) => [
  crumbs([[site.name, "/"], [file.name, `/ho-so/${file.slug}`], [`Tập ${ep.number}: ${ep.title}`, `/xem/${ep.id}`]]),
  ...episodeVideos(ep).map((v) => ({
    "@type": "VideoObject", name: v.name, description: v.description, thumbnailUrl: v.thumbnail, uploadDate: v.date, duration: iso(v.seconds), embedUrl: v.embed, inLanguage: "vi",
  })),
];
