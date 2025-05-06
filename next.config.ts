import type { NextConfig } from "next";
// add this domain to the images config https://ezpz-files.s3.amazonaws.com
const nextConfig: NextConfig = {
  reactStrictMode: false,
  output: "standalone",
  images: {
    remotePatterns: [
      {
        hostname: "ezpz-files.s3.amazonaws.com",
      },
      {
        hostname: "ezpz-be-dev.webcentriq.services",
      },
    ],
  },
};

export default nextConfig;
