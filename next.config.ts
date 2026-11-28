import type { NextConfig } from "next";
import { initOpenNextCloudflareForDev } from "@opennextjs/cloudflare";

const nextConfig: NextConfig = {
  // Images ship as pre-generated AVIF/WebP derivatives (see scripts/), so the
  // runtime optimizer, which needs a Cloudflare Images binding, is not used.
  images: { unoptimized: true },
  poweredByHeader: false,
};

export default nextConfig;

// Makes Cloudflare bindings available to `next dev`.
initOpenNextCloudflareForDev();
