import type { NextConfig } from "next";

// output: "export":整站纯静态导出,部署物走 Vercel CDN 文件层,
// 不再产生 ISR Read Units 计费(全站本就 100% SSG,无服务端特性)。
// 重定向不受 export 支持,已迁到 vercel.json(生成:scripts/gen-vercel-redirects.ts)。
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  reactStrictMode: true,
  poweredByHeader: false,
};

export default nextConfig;
