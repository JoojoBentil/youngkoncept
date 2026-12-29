import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  serverExternalPackages: ["pg"],
  images: {
    // Serve color-calibrated sRGB (4:4:4 MozJPEG) studio masters directly so
    // Vercel's image proxy never strips ICC profiles or double-compresses to AVIF.
    unoptimized: true,
  },
};

export default nextConfig;
