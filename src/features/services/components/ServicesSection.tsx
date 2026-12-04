"use client";

import { MotionConfig } from "motion/react";
import { ACTIVE_PROFILE } from "@/data/profile";
import type { DigitalCardProfile } from "@/types";
import { ServiceCard } from "./ServiceCard";
import { ServicesHeader } from "./ServicesHeader";
import { ServicesWaveBackdrop } from "./ServicesWaveBackdrop";

const MOBILE_STICKY_BASE_TOP = 84;
const MOBILE_STICKY_STEP = 14;

interface ServicesSectionProps {
  profile?: DigitalCardProfile;
}

export function ServicesSection({
  profile = ACTIVE_PROFILE,
}: ServicesSectionProps) {
  const { servicesSection } = profile;

  return (
    <MotionConfig reducedMotion="user">
      <section
        id="services"
        aria-label="Services and Capabilities"
        className="relative overflow-x-clip border-t border-soft-white/[0.06] bg-[#08090B] py-16 sm:py-20 lg:py-28"
      >
        {/* Clipped wave container so overflow-x-clip on section preserves sticky cards */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden"
        >
          <ServicesWaveBackdrop />
        </div>

        <div className="relative z-10 mx-auto w-full max-w-6xl px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
            {/* Left Column: Editorial Heading & Introduction */}
            <div className="lg:col-span-4">
              <ServicesHeader
                sectionIndex={servicesSection.sectionIndex}
                sectionLabel={servicesSection.sectionLabel}
                headingLineOne={servicesSection.headingLineOne}
                headingEmphasis={servicesSection.headingEmphasis}
                introduction={servicesSection.introduction}
              />
            </div>

            {/* Mobile Sticky Card Deck (< sm) */}
            <div className="flex flex-col gap-10 pb-4 sm:hidden">
              {servicesSection.services.map((service, index) => (
                <ServiceCard
                  key={service.id}
                  service={service}
                  order={index}
                  className="sticky"
                  style={{
                    top: `${MOBILE_STICKY_BASE_TOP + index * MOBILE_STICKY_STEP}px`,
                    zIndex: index + 1,
                  }}
                />
              ))}
            </div>

            {/* Tablet & Desktop 2×2 Service Capabilities Grid (sm+) */}
            <div className="hidden gap-4 sm:grid sm:grid-cols-2 lg:col-span-8 lg:gap-5">
              {servicesSection.services.map((service, index) => (
                <ServiceCard key={service.id} service={service} order={index} />
              ))}
            </div>
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}
