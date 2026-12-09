import type { NextConfig } from "next";

const config: NextConfig = {
  reactStrictMode: true,
  // Since Next.js 16.5, `next dev` injects a `nextjs-agent-upgrade` managed
  // block into AGENTS.md by default. Keep the repo's dev workflow as it was on
  // 16.4 (documentation block only); set to a policy string ('security',
  // 'latest', 'experimental-future') to opt back in.
  experimental: { agentUpgrade: false },
};

export default config;
