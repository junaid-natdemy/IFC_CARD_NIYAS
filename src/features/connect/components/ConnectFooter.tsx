import { Nfc } from "lucide-react";
import type { SocialLink, SocialPlatform } from "@/types";

interface ConnectFooterProps {
  initials: string;
  fullName: string;
  roleSummary: string;
  copyrightYear: number;
  copyrightName: string;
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

function GitHubIcon({ className, "aria-hidden": ariaHidden = true }: IconProps) {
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

function InstagramIcon({ className, "aria-hidden": ariaHidden = true }: IconProps) {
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

const FOOTER_SOCIAL_PLATFORMS: readonly SocialPlatform[] = [
  "linkedin",
  "github",
  "instagram",
];

const FOOTER_ICONS: Partial<Record<SocialPlatform, React.ComponentType<IconProps>>> = {
  linkedin: LinkedInIcon,
  github: GitHubIcon,
  instagram: InstagramIcon,
};

export function ConnectFooter({
  initials,
  fullName,
  roleSummary,
  copyrightYear,
  copyrightName,
  socials,
}: ConnectFooterProps) {
  const footerSocials = FOOTER_SOCIAL_PLATFORMS.map((platform) =>
    socials.find((s) => s.platform === platform)
  ).filter((item): item is SocialLink => Boolean(item));

  return (
    <footer className="relative z-10 border-t border-accent/45 bg-[#08090B]/75 pt-7 sm:pt-8">
      {/* Upper Row: Horizontally Centered on Mobile, Balanced Left/Right on Desktop */}
      <div className="flex flex-col items-center justify-between gap-6 text-center sm:flex-row sm:text-left">
        <div className="flex flex-col items-center gap-2.5 sm:flex-row sm:gap-4">
          <span className="font-serif text-[1.85rem] leading-none font-medium tracking-[0.06em] text-accent sm:text-[2rem]">
            {initials}
          </span>
          <span
            aria-hidden="true"
            className="hidden h-8 w-px bg-soft-white/15 sm:inline-block"
          />
          <div className="space-y-0.5">
            <p className="text-sm font-medium text-foreground">{fullName}</p>
            <p className="text-xs text-muted">{roleSummary}</p>
          </div>
        </div>

        {footerSocials.length > 0 ? (
          <div className="flex items-center justify-center gap-2.5">
            {footerSocials.map((item) => {
              const Icon = FOOTER_ICONS[item.platform];
              if (!Icon) return null;
              return (
                <a
                  key={item.platform}
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={item.label}
                  title={item.label}
                  className="inline-flex h-11 w-11 items-center justify-center rounded-[4px] border border-accent/30 bg-background/70 text-accent/90 transition-colors duration-200 hover:border-accent hover:text-accent sm:h-10 sm:w-10"
                >
                  <Icon className="h-4 w-4" aria-hidden={true} />
                </a>
              );
            })}
          </div>
        ) : null}
      </div>

      {/* Bottom Row: Centered on Mobile, Left/Right on Desktop */}
      <div className="mt-6 flex flex-col items-center justify-between gap-3 border-t border-soft-white/10 pt-5 text-center sm:mt-7 sm:flex-row sm:text-left">
        <p className="text-xs text-muted">
          © {copyrightYear} {copyrightName}. All Rights Reserved.
        </p>

        <div className="inline-flex items-center justify-center gap-2 text-xs text-secondary/85">
          <Nfc className="h-3.5 w-3.5 shrink-0 text-accent" aria-hidden="true" />
          <span>NFC Digital Card</span>
        </div>
      </div>
    </footer>
  );
}
