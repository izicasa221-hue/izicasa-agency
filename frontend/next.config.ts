import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
   output: "standalone",
  images: {
    dangerouslyAllowLocalIP: true,
    remotePatterns: [
      {
        protocol: "https",

        hostname: "izicasa-agency-production.up.railway.app",

      },
    ],
  },
};

export default nextConfig;
