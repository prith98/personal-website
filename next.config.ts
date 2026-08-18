import path from "path";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: {
    root: path.join(__dirname),
  },
  async rewrites() {
    return [
      // The Rift Analyst case study is a self-contained static document with
      // its own design system, served from public/ rather than the shared
      // template. Returning an array makes these `afterFiles` rewrites, which
      // are checked before dynamic routes — and the study is filtered out of
      // generateStaticParams, so /work/[slug] never claims this path.
      {
        source: "/work/rift-analyst",
        destination: "/work/rift-analyst/full.html",
      },
      {
        source: "/work/paylinq-surfaces",
        destination: "/work/paylinq/full.html",
      },
    ];
  },
};

export default nextConfig;
