import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  images: {
    domains: [
      "imagedelivery.net",
      "upload.wikimedia.org",
      "static.vecteezy.com"
    ],
  },
};

export default nextConfig;
