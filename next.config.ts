import type { NextConfig } from "next";
import { siteBrand } from "./src/config/brands";

const nextConfig: NextConfig = {
  // The logo used to live at /logo.png, and other sites may still point there.
  async rewrites() {
    return siteBrand.logo ? [{ source: "/logo.png", destination: siteBrand.logo.png ?? siteBrand.logo.src }] : [];
  },
};

export default nextConfig;
