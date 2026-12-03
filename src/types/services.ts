export interface ServiceItem {
  id: string;
  index: string;
  title: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
}

export interface ServicesSectionContent {
  sectionIndex: string;
  sectionLabel: string;
  headingLineOne: string;
  headingEmphasis: string;
  introduction: string;
  services: readonly ServiceItem[];
}
