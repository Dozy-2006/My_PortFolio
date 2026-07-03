import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  basePath: "/My_PortFolio",
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
