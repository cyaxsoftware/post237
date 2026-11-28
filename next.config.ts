import type { NextConfig } from "next";
import { initOpenNextCloudflareForDev } from "@opennextjs/cloudflare";
import { legacyRedirects } from "./src/lib/redirects";

const nextConfig: NextConfig = {
  // Images ship as pre-generated AVIF/WebP derivatives (see scripts/), so the
  // runtime optimizer, which needs a Cloudflare Images binding, is not used.
  images: { unoptimized: true },
  poweredByHeader: false,
  // The old Weebly site's URLs (see src/lib/redirects.ts and docs/legacy-redirects.md).
  async redirects() {
    return legacyRedirects.map(({ source, destination, permanent }) => ({ source, destination, permanent }));
  },
};

export default nextConfig;

// Makes Cloudflare bindings available to `next dev`.
initOpenNextCloudflareForDev();
