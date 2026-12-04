import { env } from "./env";
import { BRAND_COLORS, THEME_NAME } from "./theme";

export const SITE_CONFIG = {
  url: env.NEXT_PUBLIC_APP_URL,
  name: "Athish Ulleri",
  shortName: "Athish Ulleri — NFC Card",
  title: "Athish Ulleri | Project Manager & Team Lead",
  tagline: "Project Manager & Team Lead — NFC Digital Business Card",
  description:
    "Official NFC digital business card and executive profile of Athish Ulleri — Project Manager and Team Lead specializing in Full-Stack Development, DevOps, Cloud Computing, Computer Networking, and System Design (HLD/LLD & DSA).",
  ogImage: "/images/og-thumbnail.jpg",
  keywords: [
    "Athish Ulleri",
    "Athish Ulleri Project Manager",
    "Athish Ulleri Team Lead",
    "Athish Ulleri NFC Card",
    "Athish Ulleri Digital Business Card",
    "Project Manager",
    "Team Lead",
    "Full-Stack Development",
    "Web Mobile Backend Development",
    "DevOps and Cloud Computing",
    "Computer Networking Infrastructure",
    "System Design HLD LLD",
    "Data Structures and Algorithms",
    "NFC Digital Business Card",
  ],
  theme: THEME_NAME,
  themeColor: BRAND_COLORS.midnightBlack,
} as const;
