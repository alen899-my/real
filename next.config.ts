import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
   experimental: {
    // Allow CommonJS packages in API Routes
    serverComponentsExternalPackages: ["bcryptjs", "jsonwebtoken"],
  },
};

export default nextConfig;
