"use client";

import { ArrowUpRight, Calendar, MessageCircle } from "lucide-react";
import { motion } from "motion/react";

interface ConnectIntroProps {
  sectionIndex: string;
  sectionLabel: string;
  headingLineOne: string;
  headingEmphasis: string;
  invitation: string;
  whatsappHref?: string;
  whatsappLabel: string;
  bookingUrl?: string;
  scheduleLabel: string;
}

export function ConnectIntro({
  sectionIndex,
  sectionLabel,
  headingLineOne,
  headingEmphasis,
  invitation,
  whatsappHref,
  whatsappLabel,
  bookingUrl,
  scheduleLabel,
}: ConnectIntroProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className="space-y-5 sm:space-y-6"
    >
      <div className="space-y-3.5 sm:space-y-4">
        <div className="flex items-center gap-3">
          <span aria-hidden="true" className="h-px w-6 bg-accent/75" />
          <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-accent">
            {sectionIndex} — {sectionLabel}
          </p>
        </div>

        <h2 className="font-serif text-[2.1rem] font-normal leading-[1.06] tracking-[-0.025em] text-foreground min-[375px]:text-[2.35rem] sm:text-5xl lg:text-[3.1rem] xl:text-[3.45rem]">
          <span className="block">{headingLineOne}</span>
          <span className="block italic text-accent">{headingEmphasis}</span>
        </h2>
      </div>

      <p className="max-w-[44ch] text-[14px] leading-[1.72] text-secondary sm:text-[15px]">
        {invitation}
      </p>

      {/* Action Controls */}
      <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3.5">
        {whatsappHref ? (
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-11 w-full shrink-0 items-center justify-center gap-2.5 whitespace-nowrap rounded-[4px] bg-accent px-6 text-[13px] font-medium tracking-[0.02em] text-midnight ring-1 ring-inset ring-soft-white/15 transition-colors duration-200 hover:bg-accent-hover sm:w-auto"
          >
            <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{whatsappLabel}</span>
            <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          </a>
        ) : null}

        {bookingUrl ? (
          <a
            href={bookingUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-11 w-full shrink-0 items-center justify-center gap-2.5 whitespace-nowrap rounded-[4px] border border-soft-white/15 bg-background/50 px-6 text-[13px] font-normal tracking-[0.01em] text-foreground/90 transition-colors duration-200 hover:border-accent/65 hover:text-accent sm:w-auto"
          >
            <Calendar
              className="h-4 w-4 shrink-0 text-accent"
              aria-hidden="true"
            />
            <span>{scheduleLabel}</span>
          </a>
        ) : null}
      </div>
    </motion.div>
  );
}
