import { defineCloudflareConfig } from "@opennextjs/cloudflare";
import staticAssetsIncrementalCache from "@opennextjs/cloudflare/overrides/incremental-cache/static-assets-incremental-cache";

// เว็บนี้เป็น SSG เกือบทั้งหมด (ไม่มี ISR/revalidate) — ใช้ static assets เป็น incremental cache ได้เลย ไม่ต้องใช้ R2/KV
export default defineCloudflareConfig({
  incrementalCache: staticAssetsIncrementalCache,
  enableCacheInterception: true,
});
