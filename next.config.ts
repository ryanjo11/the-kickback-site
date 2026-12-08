import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
  async redirects() {
    return [
      {
        source: "/concert",
        destination:
          "https://www.ticketmaster.com/event/0E0065848B1B513A?utm_source=tiktok&utm_medium=bio&utm_campaign=kickback-concert",
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
