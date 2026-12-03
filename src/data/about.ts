import type { AboutSectionContent } from "@/types/about";

export const ABOUT_CONTENT: AboutSectionContent = {
  sectionIndex: "02",
  sectionLabel: "ABOUT",
  headingLineOne: "The Person Behind",
  headingLineTwoPrefix: "the",
  headingEmphasis: "Profile",
  biography:
    "A Full-Stack Python Developer who enjoys turning ideas into practical, user-focused digital products. With experience in web and mobile development, I build reliable, scalable and meaningful solutions for clients and real-world needs.",
  philosophyLabel: "Working Philosophy",
  quote: "Build with purpose, solve real problems, create lasting value.",
  signature: "Athish Ulleri",
  expertise: [
    {
      id: "development",
      index: "01",
      title: "Development",
      subtitle: "Web & Mobile",
      icon: "development",
    },
    {
      id: "backend",
      index: "02",
      title: "Backend",
      subtitle: "APIs & Systems",
      icon: "backend",
    },
    {
      id: "product",
      index: "03",
      title: "Product",
      subtitle: "Idea to Launch",
      icon: "product",
    },
  ],
};
