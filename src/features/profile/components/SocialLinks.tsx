"use client";

import { Globe } from "lucide-react";
import { motion } from "motion/react";
import type { SocialLink, SocialPlatform } from "@/types";

interface SocialLinksProps {
  socials: SocialLink[];
}

interface IconProps {
  className?: string;
  "aria-hidden"?: boolean;
}

function LinkedInIcon({ className, "aria-hidden": ariaHidden = true }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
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

function InstagramIcon({ className, "aria-hidden": ariaHidden = true }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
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

function GitHubIcon({ className, "aria-hidden": ariaHidden = true }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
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

function YouTubeIcon({ className, "aria-hidden": ariaHidden = true }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden={ariaHidden}
    >
      <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
      <path d="m10 15 5-3-5-3v6Z" />
    </svg>
  );
}

function XIcon({ className, "aria-hidden": ariaHidden = true }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden={ariaHidden}
    >
      <path d="M4 4l11.733 16h4.267l-11.733 -16z" />
      <path d="M4 20l6.768 -6.768m2.46 -2.46l6.772 -6.772" />
    </svg>
  );
}

const PLATFORM_ICONS: Record<
  SocialPlatform,
  React.ComponentType<IconProps>
> = {
  linkedin: LinkedInIcon,
  instagram: InstagramIcon,
  github: GitHubIcon,
  youtube: YouTubeIcon,
  x: XIcon,
  website: Globe,
};

export function SocialLinks({ socials }: SocialLinksProps) {
  if (socials.length === 0) {
    return null;
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
      className="flex w-full items-center gap-2 pt-1 sm:gap-2.5"
    >
      {socials.map((item) => {
        const Icon = PLATFORM_ICONS[item.platform];
        return (
          <a
            key={item.platform}
            href={item.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={item.label}
            className="group inline-flex h-11 flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-[4px] border border-soft-white/10 bg-background/40 px-2 text-xs text-secondary/75 transition-colors duration-200 hover:border-accent/55 hover:bg-surface/60 hover:text-accent sm:h-10 sm:flex-auto sm:px-2.5"
          >
            <Icon
              className="h-4 w-4 shrink-0 transition-colors duration-200 group-hover:text-accent sm:h-3.5 sm:w-3.5"
              aria-hidden={true}
            />
            <span className="hidden tracking-[0.03em] transition-colors duration-200 sm:inline">
              {item.label}
            </span>
          </a>
        );
      })}
    </motion.div>
  );
}
