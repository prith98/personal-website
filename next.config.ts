import path from "path";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: {
    root: path.join(__dirname),
  },
  async rewrites() {
    return [
      // The full visual case study is a self-contained static document with its
      // own design system, served from public/. The rewrite exists only to drop
      // the .html extension. It cannot collide with /work/[slug], which matches
      // a single segment.
      {
        source: "/work/rift-analyst/full",
        destination: "/work/rift-analyst/full.html",
      },
    ];
  },
};

export default nextConfig;
