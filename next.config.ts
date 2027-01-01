import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: "/book-a-slot",
        destination: "https://growthtodo.neetocal.com/shipping-with-ai",
        permanent: false,
      },
      // Addresses used while the new look was being picked (Dec 2026).
      ...["/looks", "/looks/:path*", "/look-8", "/look-10"].map((source) => ({ source, destination: "/", permanent: false })),
    ];
  },
};

export default nextConfig;
