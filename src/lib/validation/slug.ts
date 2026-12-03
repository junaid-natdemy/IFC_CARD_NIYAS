import { z } from "zod";
import { RESERVED_PROFILE_SLUGS } from "@/config/routes";

const reservedSlugSet = new Set<string>(RESERVED_PROFILE_SLUGS);

/**
 * Validates public NFC profile route slugs (e.g. "johndoe", "john-doe").
 */
export const profileSlugSchema = z
  .string()
  .trim()
  .min(2, "Profile slug must be at least 2 characters.")
  .max(48, "Profile slug must be 48 characters or fewer.")
  .regex(
    /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
    "Profile slug may only contain lowercase letters, numbers, and single hyphens."
  )
  .refine((slug) => !reservedSlugSet.has(slug), {
    message: "This profile slug is reserved by the system.",
  });
