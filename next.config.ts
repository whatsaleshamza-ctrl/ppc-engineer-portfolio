import type { NextConfig } from "next";

// Static export: `npm run build` writes plain HTML/CSS/JS to /out,
// which runs on every Hostinger plan (no Node.js server needed).
const config: NextConfig = {
  output: "export",
  // Only for hosting in a subfolder, such as the GitHub Pages preview
  basePath: process.env.NEXT_PUBLIC_BASE_PATH || undefined,
  trailingSlash: true,
  images: { unoptimized: true },
  reactStrictMode: true,
  devIndicators: false,
};

export default config;
