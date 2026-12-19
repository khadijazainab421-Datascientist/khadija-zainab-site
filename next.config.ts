import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Fully static site: `next build` writes plain HTML/CSS/JS to `out/`,
  // which any static host (Netlify, Vercel, GitHub Pages) can serve.
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
