import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
        pathname: "/**",
      },
    ],
  },
  webpack: (config, { dev }) => {
    // macOS'ta EMFILE / bozuk .next bundle hatalarını azaltır
    if (dev) {
      config.watchOptions = {
        poll: 1000,
        aggregateTimeout: 300,
        ignored: ["**/node_modules/**", "**/.git/**"],
      };
    }
    return config;
  },
  async redirects() {
    return [
      { source: "/kullanicilar", destination: "/", permanent: false },
      { source: "/mekanlar", destination: "/partner-ol", permanent: false },
      { source: "/bookie-pay", destination: "/", permanent: false },
      { source: "/secilmis-mekanlar", destination: "/", permanent: false },
    ];
  },
};

export default nextConfig;
