import type { MetadataRoute } from "next";
import { cases } from "@/data/cases";
import { site } from "@/data/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/so-tham-tu", "/nhan-vat", "/tim-kiem", "/gioi-thieu", "/gop-y"];
  return [...pages, ...cases.map((c) => `/ho-so/${c.slug}`), ...cases.flatMap((c) => c.episodes.map((e) => `/xem/${e.id}`))]
    .map((path) => ({ url: site.url + path }));
}
