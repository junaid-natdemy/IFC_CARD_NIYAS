import type { ServicesSectionContent } from "@/types";

export const SERVICES_CONTENT: ServicesSectionContent = {
  sectionIndex: "03",
  sectionLabel: "SERVICES",
  headingLineOne: "Expertise &",
  headingEmphasis: "Capabilities",
  introduction:
    "End-to-end digital solutions across web, backend, mobile and product development.",
  services: [
    {
      id: "web-development",
      index: "01",
      title: "Web Development",
      description: "Custom websites and modern web applications.",
      imageSrc: "/images/service-web.jpg",
      imageAlt: "Dark luxury metallic laptop in warm directional studio light",
    },
    {
      id: "backend-api-development",
      index: "02",
      title: "Backend & API Development",
      description:
        "Scalable backend systems, REST APIs and database solutions.",
      imageSrc: "/images/service-backend.jpg",
      imageAlt: "Dark brushed-metal enterprise server racks in obsidian light",
    },
    {
      id: "mobile-application-development",
      index: "03",
      title: "Mobile Application Development",
      description: "Cross-platform mobile experiences using Flutter.",
      imageSrc: "/images/service-mobile.jpg",
      imageAlt: "Dark flagship smartphone with warm champagne-gold light arcs",
    },
    {
      id: "product-development",
      index: "04",
      title: "Product Development",
      description: "Turning ideas into functional digital products.",
      imageSrc: "/images/service-product.jpg",
      imageAlt:
        "Dark architectural wireframe blueprint paper and black-and-gold fountain pen",
    },
  ],
};
