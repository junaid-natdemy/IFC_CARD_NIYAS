/**
 * Obsidian Executive theme constants for programmatic consumers
 * (e.g. metadata, OpenGraph, QR code generation).
 * Visual styles should consume CSS tokens / Tailwind theme classes.
 */
export const THEME_NAME = "Obsidian Executive" as const;

export const BRAND_COLORS = {
  midnightBlack: "#08090B",
  softWhite: "#F5F3EF",
  champagneGold: "#C6A76A",
} as const;

export const TYPOGRAPHY_TOKENS = {
  serifVar: "--font-serif",
  sansVar: "--font-sans",
} as const;
