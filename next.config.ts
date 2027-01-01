import "~/config/env";
import { createMDX } from "fumadocs-mdx/next";
import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const withIntl = createNextIntlPlugin({
  experimental: {
    extract: true,
    messages: {
      path: "./messages",
      format: "json",
      locales: "infer",
      sourceLocale: "en",
    },
    srcPath: "./src",
  },
});

const withMDX = createMDX();

const config: NextConfig = {
  agentRules: false,
  reactStrictMode: true,
  // Keep the original host for internal locale rewrites when binding to a loopback IP.
  skipProxyUrlNormalize: true,
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    qualities: [75, 100],
    remotePatterns: [
      {
        hostname: "github.com",
      },
    ],
  },
  // oxlint-disable-next-line require-await -- Next.js requires redirects to return a Promise.
  redirects: async () => [
    {
      source: "/github",
      destination: "https://github.com/fellipeutaka/website",
      permanent: false,
    },
  ],
};

export default withIntl(withMDX(config));
