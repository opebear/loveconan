import type { NextConfig } from "next";

// Trên GitHub Actions, trang dự án nằm dưới /<tên repo>; chạy tại máy thì ở gốc.
const repo = process.env.GITHUB_REPOSITORY?.split("/")[1] ?? "";
const basePath = process.env.PAGES_BASE_PATH ?? (process.env.GITHUB_ACTIONS && !repo.endsWith(".github.io") ? `/${repo}` : "");

const nextConfig: NextConfig = {
  output: "export", // xuất trang tĩnh ra thư mục out/ cho GitHub Pages
  basePath,
  env: { BASE_PATH: basePath }, // cho ảnh trong public/ gọi bằng thẻ img
  images: { unoptimized: true },
  allowedDevOrigins: ["172.28.240.1"],
  /* config options here */
  experimental: {
    agentFeedback: true,
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
