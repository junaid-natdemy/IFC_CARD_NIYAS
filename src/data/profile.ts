import type { DigitalCardProfile } from "@/types";

export interface NavItem {
  label: string;
  href: string;
  id: string;
}

export const PROFILE_NAV_ITEMS: readonly NavItem[] = [
  { id: "profile", label: "Profile", href: "#profile" },
  { id: "about", label: "About", href: "#about" },
  { id: "services", label: "Services", href: "#services" },
  { id: "connect", label: "Connect", href: "#connect" },
] as const;

export const ACTIVE_PROFILE: DigitalCardProfile = {
  id: "profile-au-01",
  slug: "athish-ulleri",
  initials: "AU",
  eyebrow: "Digital Business Card",
  firstName: "Athish",
  lastName: "Ulleri",
  fullName: "Athish Ulleri",
  jobTitle: "Project Manager",
  secondaryRole: "Team Lead",
  bio: "Project Manager and Team Lead with a strong technical foundation across full-stack development, DevOps, cloud computing and networking. Focused on system architecture, technical problem-solving and building reliable digital solutions.",
  avatarUrl: "/Athish in Timeless Business Elegance (1).png",
  contact: {
    phone: "+91 85940 45760",
    whatsapp: "918594045760",
    email: "athishulleri@gmail.com",
    website: "https://www.linkedin.com/in/athish-ulleri-56055222b/",
  },
  socials: [
    {
      platform: "linkedin",
      label: "LinkedIn",
      handle: "/in/athish-ulleri",
      url: "https://www.linkedin.com/in/athish-ulleri-56055222b/",
    },
    {
      platform: "instagram",
      label: "Instagram",
      handle: "@athish_ulleri",
      url: "https://www.instagram.com/athish_ulleri/",
    },
    {
      platform: "github",
      label: "GitHub",
      handle: "github.com",
      url: "https://github.com",
    },
    {
      platform: "youtube",
      label: "YouTube",
      url: "https://youtube.com",
    },
    {
      platform: "x",
      label: "X",
      url: "https://x.com",
    },
  ],
  services: [],
  isActive: true,
  about: {
    sectionIndex: "02",
    sectionLabel: "ABOUT",
    headingLineOne: "The Person Behind",
    headingLineTwoPrefix: "the",
    headingEmphasis: "Leadership",
    biography:
      "Combining technical knowledge with project leadership, Athish works across software development, infrastructure and system architecture. His interests span full-stack engineering, cloud technologies, networking and structured system design.",
    philosophyLabel: "Working Philosophy",
    quote: "Lead with clarity. Engineer with purpose. Build for scale.",
    expertise: [
      {
        id: "full-stack",
        index: "01",
        title: "Full-Stack",
        subtitle: "Web, Mobile & Backend",
        icon: "development",
      },
      {
        id: "devops-cloud",
        index: "02",
        title: "DevOps & Cloud",
        subtitle: "Infrastructure & Ops",
        icon: "backend",
      },
      {
        id: "system-design",
        index: "03",
        title: "System Design",
        subtitle: "HLD, LLD & DSA",
        icon: "product",
      },
    ],
  },
  servicesSection: {
    sectionIndex: "03",
    sectionLabel: "SERVICES",
    headingLineOne: "Expertise &",
    headingEmphasis: "Capabilities",
    introduction:
      "Core technical capabilities spanning full-stack engineering, DevOps, cloud infrastructure, networking and system architecture.",
    services: [
      {
        id: "full-stack-development",
        index: "01",
        title: "Full-Stack Development",
        description: "Frontend, backend and mobile application development.",
        imageSrc: "/images/service-web.jpg",
        imageAlt: "Dark luxury studio laptop representing full-stack engineering",
      },
      {
        id: "devops-cloud-computing",
        index: "02",
        title: "DevOps & Cloud Computing",
        description:
          "Cloud infrastructure, deployment and operational workflows.",
        imageSrc: "/images/service-backend.jpg",
        imageAlt:
          "Dark brushed-metal enterprise server racks in obsidian studio light",
      },
      {
        id: "networking-infrastructure",
        index: "03",
        title: "Networking & Infrastructure",
        description: "Computer networking and infrastructure fundamentals.",
        imageSrc: "/images/service-networking.jpg",
        imageAlt:
          "Dark enterprise network switches and structured cabling in obsidian light",
      },
      {
        id: "system-design",
        index: "04",
        title: "System Design",
        description:
          "High-Level Design (HLD), Low-Level Design (LLD) and Data Structures & Algorithms (DSA).",
        imageSrc: "/images/service-product.jpg",
        imageAlt:
          "Dark architectural blueprint grid paper and black-and-gold fountain pen",
      },
    ],
  },
  connectSection: {
    sectionIndex: "04",
    sectionLabel: "CONNECT",
    headingLineOne: "Let’s Make a",
    headingEmphasis: "Connection",
    invitation:
      "Have an idea, a project or a collaboration in mind? I’d be glad to connect and explore how we can build something meaningful together.",
    whatsappCtaLabel: "Chat on WhatsApp",
    scheduleCtaLabel: "Schedule a Call",
    copyrightYear: 2026,
  },
};
