import type { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/config/site";

const LAST_UPDATED = new Date("2026-12-04T00:00:00.000Z");

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: SITE_CONFIG.url,
      lastModified: LAST_UPDATED,
      changeFrequency: "weekly",
      priority: 1,
      images: [`${SITE_CONFIG.url}${SITE_CONFIG.ogImage}`],
    },
  ];
}
