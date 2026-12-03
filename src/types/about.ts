export type ExpertiseIconKey = "development" | "backend" | "product";

export interface ExpertiseHighlight {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  icon: ExpertiseIconKey;
}

export interface AboutSectionContent {
  sectionIndex: string;
  sectionLabel: string;
  headingLineOne: string;
  headingLineTwoPrefix: string;
  headingEmphasis: string;
  biography: string;
  philosophyLabel: string;
  quote: string;
  signature: string;
  expertise: readonly ExpertiseHighlight[];
}
