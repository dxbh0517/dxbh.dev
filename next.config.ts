import type { NextConfig } from "next";

const DAY = 60 * 60 * 24; // seconds

const config: NextConfig = {
  reactStrictMode: true,
  async headers() {
    return [
      {
        // Pages and RSC payloads: 24h at the CDN edge, stale-while-revalidate for a day.
        source: "/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, s-maxage=86400, stale-while-revalidate=86400",
          },
        ],
      },
      {
        // Hashed static assets (/_next/static/*) are immutable; browser cache 24h+.
        source: "/_next/static/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=86400, s-maxage=604800, immutable",
          },
        ],
      },
      {
        // Public files (logo, images): 24h browser cache.
        source: "/:icon.svg|/:logo.svg|/:path*.(svg|png|jpg|jpeg|webp|ico|woff2)",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=86400, s-maxage=86400, stale-while-revalidate=86400",
          },
        ],
      },
    ];
  },
};

export default config;
