import type { MetadataRoute } from "next";
import { cases } from "@/data/cases";
import { abs, episodeVideos, mainId } from "@/data/seo";

export const dynamic = "force-static";

// Tập nằm ở hai chuyên đề chỉ ghi một địa chỉ. Next không tự đổi dấu & trong phần video nên phải đổi ở đây.
const xml = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["/", ...cases.map((c) => `/ho-so/${c.slug}`), "/nhan-vat", "/tim-kiem", "/so-tham-tu", "/gioi-thieu", "/gop-y"];
  return [
    ...pages.map((path) => ({ url: abs(path) })),
    ...cases.flatMap((c) => c.episodes).filter((e) => mainId(e) === e.id).map((e) => ({
      url: abs(`/xem/${e.id}`),
      videos: episodeVideos(e).map((v) => ({
        title: xml(v.name), description: xml(v.description), thumbnail_loc: v.thumbnail, player_loc: v.embed, duration: v.seconds, publication_date: v.date,
      })),
    })),
  ];
}
