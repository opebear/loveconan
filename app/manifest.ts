import type { MetadataRoute } from "next";
import { site } from "@/data/site";

export const dynamic = "force-static";

// Đường dẫn tương đối, tính từ chỗ đặt manifest: đúng cả khi web nằm ở /loveconan
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: site.name, short_name: site.name, description: site.description, lang: "vi",
    start_url: "./", scope: "./", display: "standalone", background_color: "#0d0e12", theme_color: "#0d0e12",
    icons: [
      { src: "icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "icon-512.png", sizes: "512x512", type: "image/png" },
      { src: "icon-maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
    shortcuts: [{ name: "Sổ thám tử", url: "so-tham-tu" }, { name: "Tìm tập", url: "tim-kiem" }],
  };
}
