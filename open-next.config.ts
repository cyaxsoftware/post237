import { defineCloudflareConfig } from "@opennextjs/cloudflare";
import staticAssetsIncrementalCache from "@opennextjs/cloudflare/overrides/incremental-cache/static-assets-incremental-cache";

// The flat site is fully prerendered, so the cache is served from Workers static assets
// and needs no Cloudflare account resources. Switch to the R2 cache (see the OpenNext
// caching guide) when Supabase-backed pages need on-demand revalidation.
export default defineCloudflareConfig({
  incrementalCache: staticAssetsIncrementalCache,
  enableCacheInterception: true,
});
