import type { NextConfig } from "next"

// A static site (next build writes out/), served by nginx: see Dockerfile. Without a server next/image can't optimize.
const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
  trailingSlash: true,
}

export default nextConfig
