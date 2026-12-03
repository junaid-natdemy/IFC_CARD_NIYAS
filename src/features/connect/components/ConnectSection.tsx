"use client";

import { MotionConfig } from "motion/react";
import { GoldWaveBackdrop } from "@/components/ui/GoldWaveBackdrop";
import { CONNECT_CONTENT } from "@/data/connect";
import { DEMO_PROFILE } from "@/data/profile";
import { ConnectDetails } from "./ConnectDetails";
import { ConnectFooter } from "./ConnectFooter";
import { ConnectIntro } from "./ConnectIntro";

export function ConnectSection() {
  const whatsappHref = DEMO_PROFILE.contact.whatsapp
    ? `https://wa.me/${DEMO_PROFILE.contact.whatsapp.replace(/[^0-9]/g, "")}`
    : undefined;

  return (
    <MotionConfig reducedMotion="user">
      <section
        id="connect"
        aria-label="Connect with Athish Ulleri"
        className="relative overflow-hidden border-t border-soft-white/[0.06] bg-[#08090B] pb-8 pt-16 sm:pb-10 sm:pt-20 lg:pb-12 lg:pt-28"
      >
        {/* Subtle Champagne-Gold Architectural Waves (Lower Edge & Upper Right) */}
        <GoldWaveBackdrop
          placement="bottom-left"
          className="bottom-28 opacity-40 sm:bottom-24 sm:opacity-65 lg:bottom-28 lg:opacity-85"
        />
        <GoldWaveBackdrop
          placement="top-right"
          className="w-[240px] opacity-25 sm:w-[340px] sm:opacity-40 lg:w-[460px] lg:opacity-55"
        />

        <div className="relative z-10 mx-auto w-full max-w-6xl space-y-14 px-5 sm:space-y-16 sm:px-8 lg:space-y-24 lg:px-12">
          {/* Two-Column Editorial Connection Layout */}
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:items-center lg:gap-0">
            {/* Left Column: Heading, Invitation & CTAs */}
            <div className="lg:col-span-6 lg:pr-12 xl:pr-16">
              <ConnectIntro
                sectionIndex={CONNECT_CONTENT.sectionIndex}
                sectionLabel={CONNECT_CONTENT.sectionLabel}
                headingLineOne={CONNECT_CONTENT.headingLineOne}
                headingEmphasis={CONNECT_CONTENT.headingEmphasis}
                invitation={CONNECT_CONTENT.invitation}
                whatsappHref={whatsappHref}
                whatsappLabel={CONNECT_CONTENT.whatsappCtaLabel}
                bookingUrl={DEMO_PROFILE.contact.bookingUrl}
                scheduleLabel={CONNECT_CONTENT.scheduleCtaLabel}
              />
            </div>

            {/* Right Column: Direct Contact Rows with Vertical Separator */}
            <div className="lg:col-span-6 lg:border-l lg:border-soft-white/10 lg:pl-12 xl:pl-16">
              <ConnectDetails profile={DEMO_PROFILE} />
            </div>
          </div>

          {/* Closing Executive Footer */}
          <ConnectFooter
            initials={DEMO_PROFILE.initials}
            fullName={DEMO_PROFILE.fullName}
            jobTitle={DEMO_PROFILE.jobTitle}
            copyrightYear={CONNECT_CONTENT.copyrightYear}
            copyrightName={CONNECT_CONTENT.copyrightName}
            socials={DEMO_PROFILE.socials}
          />
        </div>
      </section>
    </MotionConfig>
  );
}
