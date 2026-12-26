import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: "/book-a-slot",
        destination: "https://growthtodo.neetocal.com/shipping-with-ai",
        permanent: false,
      },
      // Static page in public/looks: Rahul and Gautham pick a new look here. Unlisted.
      {
        source: "/looks",
        destination: "/looks/index.html",
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
