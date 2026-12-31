import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
    unoptimized: false,
  },
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [
          {
            type: "host",
            value: "www.ourclinic.in",
          },
        ],
        destination: "https://ourclinic.in/:path*",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
