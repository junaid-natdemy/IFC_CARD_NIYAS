/**
 * Shared domain types for future NFC digital business card profiles.
 * Pure TypeScript contracts — no runtime implementation or database coupling.
 */

export type SocialPlatform =
  | "linkedin"
  | "instagram"
  | "x"
  | "youtube"
  | "github"
  | "website";

export interface ContactChannels {
  phone?: string;
  whatsapp?: string;
  email?: string;
  website?: string;
  bookingUrl?: string;
}

export interface SocialLink {
  platform: SocialPlatform;
  label: string;
  handle?: string;
  url: string;
}

export interface BusinessService {
  id: string;
  title: string;
  description?: string;
}

export interface BusinessProfile {
  id: string;
  slug: string;
  fullName: string;
  jobTitle: string;
  company: string;
  headline?: string;
  bio?: string;
  location?: string;
  avatarUrl?: string;
  contact: ContactChannels;
  socials: SocialLink[];
  services: BusinessService[];
  isActive: boolean;
}
