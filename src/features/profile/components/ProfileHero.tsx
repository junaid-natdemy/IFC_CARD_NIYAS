"use client";

import { MotionConfig } from "motion/react";
import Image from "next/image";
import { ACTIVE_PROFILE, PROFILE_NAV_ITEMS } from "@/data/profile";
import type { DigitalCardProfile } from "@/types";
import { ProfileActions } from "./ProfileActions";
import { ProfileHeader } from "./ProfileHeader";
import { ProfileIdentity } from "./ProfileIdentity";
import { ProfileImage } from "./ProfileImage";
import { SocialLinks } from "./SocialLinks";

interface ProfileHeroProps {
  profile?: DigitalCardProfile;
}

export function ProfileHero({ profile = ACTIVE_PROFILE }: ProfileHeroProps) {
  const portraitSrc =
    profile.avatarUrl ?? "/Athish in Timeless Business Elegance (1).png";

  return (
    <MotionConfig reducedMotion="user">
      <section
        id="profile"
        aria-label="Executive Digital Business Card"
        className="relative flex min-h-dvh flex-col justify-between overflow-hidden bg-[#08090B]"
      >
        {/* Continuous Edge-to-Edge Obsidian Atmosphere (Zero Rectangular Panels) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0"
        >
          <Image
            src="/images/executive-backdrop.jpg"
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover object-[28%_center] opacity-35 blur-[1px] lg:object-center lg:opacity-45"
          />

          {/* Seamless radial & directional vignette dissolving any architectural edges */}
          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse 85% 75% at 64% 48%, rgba(8,9,11,0.28) 0%, rgba(8,9,11,0.74) 56%, #08090B 100%)",
            }}
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(90deg, #08090B 0%, rgba(8,9,11,0.82) 38%, rgba(8,9,11,0.22) 74%, rgba(8,9,11,0.72) 100%)",
            }}
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, rgba(8,9,11,0.75) 0%, transparent 25%, transparent 74%, #08090B 100%)",
            }}
          />
          {/* Subtle warm champagne architectural reflection on the right */}
          <div
            className="hidden lg:block absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse 38% 62% at 86% 45%, rgba(198,167,106,0.055) 0%, transparent 72%)",
            }}
          />
        </div>

        {/* Discreet Top Navigation */}
        <ProfileHeader
          initials={profile.initials}
          navItems={PROFILE_NAV_ITEMS}
          activeId="profile"
        />

        {/* MOBILE / TABLET COMPOSITION (< lg): Portrait-First Digital Identity */}
        <div className="relative z-10 flex flex-1 flex-col justify-center px-5 pb-6 pt-1 sm:px-8 sm:pb-10 lg:hidden">
          <div className="mx-auto w-full max-w-[460px]">
            <ProfileImage
              src={portraitSrc}
              alt={`${profile.fullName} — ${profile.jobTitle}`}
              variant="mobile"
            />

            <div className="relative z-20 -mt-8 w-full space-y-5">
              <ProfileIdentity
                eyebrow={profile.eyebrow}
                firstName={profile.firstName}
                lastName={profile.lastName}
                jobTitle={profile.jobTitle}
                secondaryRole={profile.secondaryRole}
                company={profile.company}
                bio={profile.bio}
              />

              <ProfileActions
                firstName={profile.firstName}
                lastName={profile.lastName}
                profile={profile}
              />

              <SocialLinks socials={profile.socials} />
            </div>
          </div>
        </div>

        {/* DESKTOP COMPOSITION (lg+): Continuous Asymmetrical Executive Stage */}
        <div className="relative z-10 mx-auto hidden w-full max-w-7xl flex-1 items-end px-10 pb-16 pt-8 lg:flex xl:px-12">
          {/* Unframed Executive Portrait on the Right */}
          <div className="pointer-events-none absolute bottom-0 right-[2%] z-10 xl:right-[5%]">
            <ProfileImage
              src={portraitSrc}
              alt={`${profile.fullName} — ${profile.jobTitle}`}
              variant="desktop"
            />
          </div>

          {/* Left-Anchored Editorial Identity & Controls */}
          <div className="relative z-20 w-full max-w-xl space-y-7 pb-2">
            <ProfileIdentity
              eyebrow={profile.eyebrow}
              firstName={profile.firstName}
              lastName={profile.lastName}
              jobTitle={profile.jobTitle}
              secondaryRole={profile.secondaryRole}
              company={profile.company}
              bio={profile.bio}
            />

            <ProfileActions
              firstName={profile.firstName}
              lastName={profile.lastName}
              profile={profile}
            />

            <SocialLinks socials={profile.socials} />
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}
