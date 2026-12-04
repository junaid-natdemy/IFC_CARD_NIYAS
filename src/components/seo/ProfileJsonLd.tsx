import { SITE_CONFIG } from "@/config/site";
import type { DigitalCardProfile } from "@/types/profile";

interface ProfileJsonLdProps {
  profile: DigitalCardProfile;
}

function getVerifiedSocialUrls(profile: DigitalCardProfile): string[] {
  return profile.socials
    .map((social) => social.url)
    .filter((url) => {
      try {
        const parsed = new URL(url);
        return parsed.pathname !== "/" && parsed.pathname.length > 1;
      } catch {
        return false;
      }
    });
}

export function ProfileJsonLd({ profile }: ProfileJsonLdProps) {
  const sameAs = getVerifiedSocialUrls(profile);
  const ogImageUrl = `${SITE_CONFIG.url}${SITE_CONFIG.ogImage}`;
  const portraitUrl = profile.avatarUrl
    ? `${SITE_CONFIG.url}${encodeURI(profile.avatarUrl)}`
    : ogImageUrl;

  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${SITE_CONFIG.url}/#website`,
        url: SITE_CONFIG.url,
        name: SITE_CONFIG.shortName,
        description: SITE_CONFIG.description,
        inLanguage: "en",
        publisher: {
          "@id": `${SITE_CONFIG.url}/#person`,
        },
      },
      {
        "@type": "ImageObject",
        "@id": `${SITE_CONFIG.url}/#og-image`,
        url: ogImageUrl,
        contentUrl: ogImageUrl,
        width: 1200,
        height: 630,
        caption: `${profile.fullName} — ${profile.jobTitle} & ${profile.secondaryRole}`,
      },
      {
        "@type": "ProfilePage",
        "@id": `${SITE_CONFIG.url}/#profilepage`,
        url: SITE_CONFIG.url,
        name: SITE_CONFIG.title,
        description: SITE_CONFIG.description,
        inLanguage: "en",
        isPartOf: {
          "@id": `${SITE_CONFIG.url}/#website`,
        },
        about: {
          "@id": `${SITE_CONFIG.url}/#person`,
        },
        mainEntity: {
          "@id": `${SITE_CONFIG.url}/#person`,
        },
        primaryImageOfPage: {
          "@id": `${SITE_CONFIG.url}/#og-image`,
        },
      },
      {
        "@type": "Person",
        "@id": `${SITE_CONFIG.url}/#person`,
        name: profile.fullName,
        givenName: profile.firstName,
        familyName: profile.lastName,
        alternateName: profile.initials,
        jobTitle: `${profile.jobTitle} & ${profile.secondaryRole}`,
        description: profile.bio,
        url: SITE_CONFIG.url,
        mainEntityOfPage: {
          "@id": `${SITE_CONFIG.url}/#profilepage`,
        },
        image: {
          "@type": "ImageObject",
          url: portraitUrl,
          caption: `${profile.fullName} — ${profile.jobTitle}`,
        },
        email: `mailto:${profile.contact.email}`,
        telephone: profile.contact.phone,
        sameAs,
        knowsAbout: [
          "Project Management",
          "Team Leadership",
          ...profile.servicesSection.services.map((service) => service.title),
          "Web, Mobile & Backend Architecture",
          "High-Level Design (HLD)",
          "Low-Level Design (LLD)",
          "Data Structures and Algorithms (DSA)",
        ],
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
      }}
    />
  );
}
