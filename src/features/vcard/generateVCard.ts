import type { BusinessProfile } from "@/types";

export interface VCardInput {
  firstName: string;
  lastName: string;
  profile: BusinessProfile;
}

function escapeVCardValue(value: string): string {
  return value
    .replace(/\\/g, "\\\\")
    .replace(/\n/g, "\\n")
    .replace(/;/g, "\\;")
    .replace(/,/g, "\\,");
}

/**
 * Generates an RFC-compatible vCard 3.0 payload for instant mobile contact saving.
 */
export function buildVCardContent({
  firstName,
  lastName,
  profile,
}: VCardInput): string {
  const fullTitle = profile.secondaryRole
    ? `${profile.jobTitle} | ${profile.secondaryRole}`
    : profile.jobTitle;

  const lines: string[] = [
    "BEGIN:VCARD",
    "VERSION:3.0",
    `N:${escapeVCardValue(lastName)};${escapeVCardValue(firstName)};;;`,
    `FN:${escapeVCardValue(profile.fullName)}`,
    `TITLE:${escapeVCardValue(fullTitle)}`,
  ];

  if (profile.company) {
    lines.push(`ORG:${escapeVCardValue(profile.company)}`);
  }

  if (profile.contact.phone) {
    lines.push(`TEL;TYPE=CELL,VOICE:${profile.contact.phone.replace(/\s+/g, "")}`);
  }

  if (profile.contact.email) {
    lines.push(`EMAIL;TYPE=WORK,INTERNET:${profile.contact.email}`);
  }

  if (profile.contact.website) {
    lines.push(`URL:${profile.contact.website}`);
  }

  if (profile.bio) {
    lines.push(`NOTE:${escapeVCardValue(profile.bio)}`);
  }

  lines.push("END:VCARD");

  return lines.join("\r\n");
}

/**
 * Triggers a client-side .vcf file download for the given profile.
 */
export function downloadVCard(input: VCardInput): void {
  const vcard = buildVCardContent(input);
  const blob = new Blob([vcard], { type: "text/vcard;charset=utf-8" });
  const url = URL.createObjectURL(blob);

  const link = document.createElement("a");
  link.href = url;
  link.download = `${input.profile.slug}.vcf`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  setTimeout(() => {
    URL.revokeObjectURL(url);
  }, 1000);
}
