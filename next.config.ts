import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // כאשר תעברו לתמונות אמיתיות מאחסון חיצוני, הוסיפו כאן remotePatterns.
    remotePatterns: [],
  },
};

export default nextConfig;
