import type { NextConfig } from "next";

const config: NextConfig = {
  reactStrictMode: true,
  // Since Next.js 16.5, `next dev` injects a `nextjs-agent-upgrade` managed
  // block into AGENTS.md by default. Keep the repo's dev workflow as it was on
  // 16.4 (documentation block only); set to a policy string ('security',
  // 'latest', 'experimental-future') to opt back in.
  experimental: { agentUpgrade: false },
  async headers() {
    return [
      {
        // Pages and RSC payloads: 24h at the CDN edge, stale-while-revalidate for a day.
        // Next.js serves /_next/static as immutable for a year on its own.
        source: "/((?!_next/static).*)",
        headers: [
          {
            key: "Cache-Control",
            value: "public, s-maxage=86400, stale-while-revalidate=86400",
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
