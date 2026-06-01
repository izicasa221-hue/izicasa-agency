import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  images: {
    dangerouslyAllowLocalIP: true,
    remotePatterns: [
      {
        protocol: "https",

        hostname: "izicasa-agency-production.up.railway.app",

      },
      {
        protocol: "http",

        hostname: "127.0.0.1",

        port: "1337",
      },

      {
        protocol: "https",
        hostname: "res.cloudinary.com",
      },

      {
        protocol: "http",

        hostname: "localhost",

        port: "1337",
      },
    ],
  },
};

export default nextConfig;
