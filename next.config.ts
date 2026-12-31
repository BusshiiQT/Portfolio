import createMDX from "@next/mdx";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // MDX files need to be listed here for Next to compile them with its own React.
  pageExtensions: ["ts", "tsx", "mdx"],
  images: {
    remotePatterns: [
      // Add all the domains you actually use:
      { protocol: "https", hostname: "images.unsplash.com" },
      { protocol: "https", hostname: "picsum.photos" },
      { protocol: "https", hostname: "i.imgur.com" },
      // Example for GitHub raw:
      // { protocol: "https", hostname: "raw.githubusercontent.com" },
      // Example for your own CDN/domain:
      // { protocol: "https", hostname: "cdn.yourdomain.com" },
    ],
  },
  eslint: { ignoreDuringBuilds: true },
  experimental: {},
};

const withMDX = createMDX({});

export default withMDX(nextConfig);
