import type { NextConfig } from "next";

/** Next.js configuration for the Step app (React Compiler + allowed dev origins). */
const nextConfig: NextConfig = {
  /* config options here */
  reactCompiler: true,
  allowedDevOrigins: ['192.168.1.69'],
};

export default nextConfig;
