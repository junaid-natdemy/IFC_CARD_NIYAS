"use client";

import { motion, MotionConfig } from "motion/react";
import { GoldWaveBackdrop } from "@/components/ui/GoldWaveBackdrop";
import { ACTIVE_PROFILE } from "@/data/profile";
import type { DigitalCardProfile } from "@/types";
import { AboutExpertise } from "./AboutExpertise";
import { AboutHeader } from "./AboutHeader";
import { AboutQuote } from "./AboutQuote";

interface AboutSectionProps {
  profile?: DigitalCardProfile;
}

export function AboutSection({ profile = ACTIVE_PROFILE }: AboutSectionProps) {
  const { about, fullName } = profile;

  return (
    <MotionConfig reducedMotion="user">
      <section
        id="about"
        aria-label={`About ${fullName}`}
        className="relative overflow-hidden border-t border-soft-white/[0.06] bg-[#08090B] py-14 sm:py-18 md:py-20 lg:py-24"
      >
        {/* Restrained architectural tonal variation — low-contrast obsidian depth */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(16,18,23,0.45) 0%, rgba(8,9,11,0.95) 48%, rgba(8,9,11,1) 100%)",
          }}
        />

        {/* Signature Champagne-Gold Architectural Wave */}
        <GoldWaveBackdrop
          placement="bottom-right"
          className="opacity-35 sm:opacity-50 lg:opacity-65"
        />

        <div className="relative z-10 mx-auto w-full max-w-6xl space-y-10 px-5 sm:space-y-12 sm:px-8 lg:space-y-14 lg:px-12">
          {/* Editorial Two-Part Composition (Side-by-side on Tablet & Desktop) */}
          <div className="grid grid-cols-1 items-start gap-9 md:grid-cols-12 md:items-end md:gap-8 lg:gap-12">
            {/* Primary Narrative (7 columns) */}
            <div className="space-y-5 md:col-span-7">
              <AboutHeader
                sectionIndex={about.sectionIndex}
                sectionLabel={about.sectionLabel}
                headingLineOne={about.headingLineOne}
                headingLineTwoPrefix={about.headingLineTwoPrefix}
                headingEmphasis={about.headingEmphasis}
              />

              <motion.p
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{
                  duration: 0.5,
                  delay: 0.06,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="max-w-[48ch] text-[14px] leading-[1.75] text-secondary sm:text-[15px] lg:text-[15.5px] lg:leading-[1.8]"
              >
                {about.biography}
              </motion.p>
            </div>

            {/* Working Philosophy Statement (5 columns) */}
            <div className="md:col-span-5 md:pb-0.5">
              <AboutQuote
                label={about.philosophyLabel}
                quote={about.quote}
                signature={fullName}
              />
            </div>
          </div>

          {/* Three-Column Expertise Strip */}
          <AboutExpertise items={about.expertise} />
        </div>
      </section>
    </MotionConfig>
  );
}
