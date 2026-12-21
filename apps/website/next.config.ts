import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      { source: "/hire/platform-engineers", destination: "/hire/ai-platform-engineers", permanent: true },
      { source: "/hire/devops-engineers", destination: "/hire/ai-devops-engineers", permanent: true },
      { source: "/hire/ai-solution-architects", destination: "/hire/ai-product-engineers", permanent: true },
      { source: "/hire/data-engineers", destination: "/hire", permanent: true },
      { source: "/hire/llmops-engineers", destination: "/hire/ai-engineers", permanent: true },
    ];
  },
};

export default nextConfig;
