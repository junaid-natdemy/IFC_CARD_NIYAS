"use client";

import { Check, Mail, MessageCircle, Phone, UserPlus } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { downloadVCard } from "@/features/vcard/generateVCard";
import type { BusinessProfile } from "@/types";

interface ProfileActionsProps {
  firstName: string;
  lastName: string;
  profile: BusinessProfile;
}

export function ProfileActions({
  firstName,
  lastName,
  profile,
}: ProfileActionsProps) {
  const [saved, setSaved] = useState(false);

  const handleSaveContact = () => {
    downloadVCard({ firstName, lastName, profile });
    setSaved(true);
    setTimeout(() => setSaved(false), 2200);
  };

  const whatsappHref = profile.contact.whatsapp
    ? `https://wa.me/${profile.contact.whatsapp.replace(/[^0-9]/g, "")}`
    : undefined;

  const phoneHref = profile.contact.phone
    ? `tel:${profile.contact.phone.replace(/\s+/g, "")}`
    : undefined;

  const emailHref = profile.contact.email
    ? `mailto:${profile.contact.email}`
    : undefined;

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
      className="flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3"
    >
      {/* Primary Control: Save Contact (.vcf) */}
      <button
        type="button"
        onClick={handleSaveContact}
        className="inline-flex h-11 w-full shrink-0 cursor-pointer items-center justify-center gap-2.5 whitespace-nowrap rounded-[4px] bg-accent px-6 text-[13px] font-medium tracking-[0.02em] text-midnight ring-1 ring-inset ring-soft-white/15 transition-colors duration-200 hover:bg-accent-hover active:scale-[0.99] sm:w-auto"
      >
        {saved ? (
          <>
            <Check className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Contact Saved</span>
          </>
        ) : (
          <>
            <UserPlus className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Save Contact</span>
          </>
        )}
      </button>

      {/* Secondary Controls: Consistent h-11 Proportions & Restrained Borders */}
      <div className="grid grid-cols-3 gap-2 sm:flex sm:items-center sm:gap-2.5">
        {whatsappHref ? (
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-11 items-center justify-center gap-1.5 whitespace-nowrap rounded-[4px] border border-soft-white/14 bg-background/50 px-2.5 text-[12.5px] font-normal tracking-[0.01em] text-foreground/90 transition-colors duration-200 hover:border-accent/65 hover:bg-surface/65 hover:text-foreground sm:px-4 sm:text-[13px]"
          >
            <MessageCircle
              className="h-3.5 w-3.5 shrink-0 text-accent"
              aria-hidden="true"
            />
            <span>WhatsApp</span>
          </a>
        ) : null}

        {phoneHref ? (
          <a
            href={phoneHref}
            className="inline-flex h-11 items-center justify-center gap-1.5 whitespace-nowrap rounded-[4px] border border-soft-white/14 bg-background/50 px-2.5 text-[12.5px] font-normal tracking-[0.01em] text-foreground/90 transition-colors duration-200 hover:border-accent/65 hover:bg-surface/65 hover:text-foreground sm:px-4 sm:text-[13px]"
          >
            <Phone
              className="h-3.5 w-3.5 shrink-0 text-accent"
              aria-hidden="true"
            />
            <span>Call</span>
          </a>
        ) : null}

        {emailHref ? (
          <a
            href={emailHref}
            className="inline-flex h-11 items-center justify-center gap-1.5 whitespace-nowrap rounded-[4px] border border-soft-white/14 bg-background/50 px-2.5 text-[12.5px] font-normal tracking-[0.01em] text-foreground/90 transition-colors duration-200 hover:border-accent/65 hover:bg-surface/65 hover:text-foreground sm:px-4 sm:text-[13px]"
          >
            <Mail
              className="h-3.5 w-3.5 shrink-0 text-accent"
              aria-hidden="true"
            />
            <span>Email</span>
          </a>
        ) : null}
      </div>
    </motion.div>
  );
}
