"use client";

import { ArrowUpRight, Globe, Mail, MapPin, Phone } from "lucide-react";
import { motion } from "motion/react";
import type { BusinessProfile, SocialPlatform } from "@/types";

interface ConnectDetailsProps {
  profile: BusinessProfile;
}

interface IconProps {
  className?: string;
  "aria-hidden"?: boolean;
}

interface ContactRowItem {
  id: string;
  label: string;
  value?: string;
  href?: string;
  external?: boolean;
  icon: React.ComponentType<IconProps>;
}

function LinkedInMark({
  className,
  "aria-hidden": ariaHidden = true,
}: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden={ariaHidden}
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

function InstagramMark({
  className,
  "aria-hidden": ariaHidden = true,
}: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden={ariaHidden}
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

function GitHubMark({
  className,
  "aria-hidden": ariaHidden = true,
}: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden={ariaHidden}
    >
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

const CONNECT_SOCIAL_PLATFORMS: readonly SocialPlatform[] = [
  "linkedin",
  "instagram",
  "github",
];

const SOCIAL_ROW_ICONS: Partial<
  Record<SocialPlatform, React.ComponentType<IconProps>>
> = {
  linkedin: LinkedInMark,
  instagram: InstagramMark,
  github: GitHubMark,
  website: Globe,
};

export function ConnectDetails({ profile }: ConnectDetailsProps) {
  const rows: ContactRowItem[] = [];

  if (profile.contact.email) {
    rows.push({
      id: "email",
      label: "Email",
      value: profile.contact.email,
      href: `mailto:${profile.contact.email}`,
      icon: Mail,
    });
  }

  if (profile.contact.phone) {
    rows.push({
      id: "phone",
      label: "Phone",
      value: profile.contact.phone,
      href: `tel:${profile.contact.phone.replace(/\s+/g, "")}`,
      icon: Phone,
    });
  }

  for (const platform of CONNECT_SOCIAL_PLATFORMS) {
    const social = profile.socials.find((s) => s.platform === platform);
    if (!social) continue;
    const icon = SOCIAL_ROW_ICONS[social.platform] ?? Globe;
    rows.push({
      id: social.platform,
      label: social.label,
      value: social.handle,
      href: social.url,
      external: true,
      icon,
    });
  }

  if (profile.location) {
    rows.push({
      id: "location",
      label: "Location",
      value: profile.location,
      icon: MapPin,
    });
  }

  if (rows.length === 0) {
    return null;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.55, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
      className="divide-y divide-soft-white/10 border-y border-soft-white/10"
    >
      {rows.map((row) => {
        const Icon = row.icon;
        const inner = (
          <div className="flex min-h-14 items-center justify-between gap-3 py-3 sm:gap-4 sm:py-3.5">
            <div className="flex min-w-0 flex-1 items-center gap-3.5 sm:gap-5">
              <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-[4px] border border-accent/30 bg-background/60 text-accent transition-colors duration-200 group-hover:border-accent/65">
                <Icon className="h-4 w-4" aria-hidden={true} />
              </span>

              {row.value ? (
                <>
                  <span className="w-16 shrink-0 text-xs font-normal tracking-[0.02em] text-muted sm:w-20 sm:text-[13px]">
                    {row.label}
                  </span>
                  <span className="min-w-0 truncate text-[13px] font-normal text-foreground/95 transition-colors duration-200 group-hover:text-accent sm:text-sm">
                    {row.value}
                  </span>
                </>
              ) : (
                <span className="min-w-0 truncate text-[13px] font-normal text-foreground/95 transition-colors duration-200 group-hover:text-accent sm:text-sm">
                  {row.label}
                </span>
              )}
            </div>

            {row.href ? (
              <ArrowUpRight
                className="h-4 w-4 shrink-0 text-accent/65 transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent"
                aria-hidden={true}
              />
            ) : null}
          </div>
        );

        if (!row.href) {
          return (
            <div key={row.id} className="group">
              {inner}
            </div>
          );
        }

        return (
          <a
            key={row.id}
            href={row.href}
            target={row.external ? "_blank" : undefined}
            rel={row.external ? "noopener noreferrer" : undefined}
            className="group block transition-colors"
          >
            {inner}
          </a>
        );
      })}
    </motion.div>
  );
}
