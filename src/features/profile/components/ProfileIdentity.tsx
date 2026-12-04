"use client";

import { motion } from "motion/react";

interface ProfileIdentityProps {
  eyebrow?: string;
  firstName: string;
  lastName: string;
  jobTitle: string;
  secondaryRole?: string;
  company?: string;
  bio?: string;
}

export function ProfileIdentity({
  eyebrow = "Digital Business Card",
  firstName,
  lastName,
  jobTitle,
  secondaryRole,
  company,
  bio,
}: ProfileIdentityProps) {
  const subRole = secondaryRole ?? company;

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
      className="space-y-4 lg:space-y-5"
    >
      {/* Restrained Identity Label */}
      <div className="flex items-center gap-3">
        <span aria-hidden="true" className="h-px w-6 bg-accent/75" />
        <p className="text-xs font-medium tracking-[0.14em] text-accent/95">
          {eyebrow}
        </p>
      </div>

      {/* Editorial Serif Name — Parallel Single-Line Lockup */}
      <h1 className="font-serif text-[2.25rem] font-normal leading-[1.02] tracking-[-0.025em] text-foreground min-[375px]:text-[2.55rem] sm:text-5xl lg:text-[4.25rem] xl:text-[4.85rem]">
        {firstName} {lastName}
      </h1>

      {/* Designation & Secondary Role Hierarchy */}
      <div className="space-y-1">
        <p className="text-[15px] font-medium tracking-[0.01em] text-foreground/95 sm:text-base lg:text-[17px]">
          {jobTitle}
        </p>
        {subRole ? (
          <p className="text-[13px] font-normal tracking-[0.02em] text-accent/90 sm:text-sm">
            {subRole}
          </p>
        ) : null}
      </div>

      {/* Subtle Rule & Concise Professional Statement */}
      {bio ? (
        <div className="pt-1.5">
          <span
            aria-hidden="true"
            className="mb-3.5 block h-px w-8 bg-accent/45"
          />
          <p className="max-w-[46ch] text-[13.5px] leading-[1.68] text-secondary sm:text-[15px] sm:leading-[1.72]">
            {bio}
          </p>
        </div>
      ) : null}
    </motion.div>
  );
}
