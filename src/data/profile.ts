import type { BusinessProfile } from "@/types";

export interface NavItem {
  label: string;
  href: string;
  id: string;
}

export const PROFILE_NAV_ITEMS: readonly NavItem[] = [
  { id: "profile", label: "Profile", href: "#profile" },
  { id: "about", label: "About", href: "#about" },
  { id: "services", label: "Services", href: "#services" },
  { id: "connect", label: "Connect", href: "#connect" },
] as const;

export const DEMO_PROFILE: BusinessProfile & {
  initials: string;
  eyebrow: string;
  firstName: string;
  lastName: string;
} = {
  id: "profile-au-01",
  slug: "athish-ulleri",
  initials: "AU",
  eyebrow: "DIGITAL BUSINESS CARD",
  firstName: "Athish",
  lastName: "Ulleri",
  fullName: "Athish Ulleri",
  jobTitle: "Full-Stack Python Developer",
  company: "Freelance Web & Mobile Developer",
  bio: "Full-stack Python engineer crafting scalable web platforms and mobile applications with Django, REST APIs, React, and Flutter—helping clients turn ideas into reliable products.",
  avatarUrl: "/Athish in Timeless Business Elegance (1).png",
  contact: {
    phone: "+919876543210",
    whatsapp: "919876543210",
    email: "athish@example.com",
    website: "https://www.linkedin.com/in/athish-ulleri-56055222b/",
  },
  socials: [
    {
      platform: "linkedin",
      label: "LinkedIn",
      handle: "/in/athish-ulleri",
      url: "https://www.linkedin.com/in/athish-ulleri-56055222b/",
    },
    {
      platform: "instagram",
      label: "Instagram",
      url: "https://instagram.com",
    },
    {
      platform: "github",
      label: "GitHub",
      handle: "github.com",
      url: "https://github.com",
    },
    {
      platform: "youtube",
      label: "YouTube",
      url: "https://youtube.com",
    },
    {
      platform: "x",
      label: "X",
      url: "https://x.com",
    },
  ],
  services: [],
  isActive: true,
};
