/**
 * Centralized application route definitions.
 * Supports future dynamic NFC profile routes (e.g. /johndoe).
 */
export const RESERVED_PROFILE_SLUGS = [
  "api",
  "admin",
  "dashboard",
  "login",
  "logout",
  "auth",
  "settings",
  "_next",
  "favicon.ico",
  "robots.txt",
  "sitemap.xml",
] as const;

export const APP_ROUTES = {
  home: "/",
  profile: (slug: string) => `/${slug}`,
  admin: "/admin",
  api: {
    health: "/api/health",
    vcard: (slug: string) => `/api/vcard/${slug}`,
  },
} as const;
