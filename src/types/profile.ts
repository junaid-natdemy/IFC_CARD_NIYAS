import type { AboutSectionContent } from "./about";
import type { ConnectSectionContent } from "./connect";
import type { ServicesSectionContent } from "./services";

/**
 * Shared domain types for NFC digital business card profiles.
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
  secondaryRole?: string;
  company?: string;
  headline?: string;
  bio?: string;
  location?: string;
  avatarUrl?: string;
  contact: ContactChannels;
  socials: SocialLink[];
  services: BusinessService[];
  isActive: boolean;
}

export interface DigitalCardProfile extends BusinessProfile {
  initials: string;
  eyebrow: string;
  firstName: string;
  lastName: string;
  about: Omit<AboutSectionContent, "signature">;
  servicesSection: ServicesSectionContent;
  connectSection: Omit<ConnectSectionContent, "copyrightName">;
}
