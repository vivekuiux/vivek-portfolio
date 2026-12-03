import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  // let a phone on the same Wi-Fi open the dev server (e.g. http://192.168.1.2:3000)
  allowedDevOrigins: ["192.168.*.*", "10.*.*.*"],
  partialPrefetching: true,
};

export default nextConfig;
