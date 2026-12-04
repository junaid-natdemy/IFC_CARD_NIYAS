import type { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/config/site";
import { BRAND_COLORS } from "@/config/theme";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: SITE_CONFIG.title,
    short_name: SITE_CONFIG.name,
    description: SITE_CONFIG.description,
    start_url: "/",
    display: "standalone",
    background_color: BRAND_COLORS.midnightBlack,
    theme_color: SITE_CONFIG.themeColor,
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
    ],
  };
}
