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
