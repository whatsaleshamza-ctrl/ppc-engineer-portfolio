/**
 * ADD A CASE STUDY
 * 1. Replace one of the placeholders below (or add another entry).
 * 2. Set `placeholder: false`. This removes the "Template" stamp and lets
 *    search engines index the page at /case-studies/<slug>/.
 * 3. Only publish client names and numbers you have approval and evidence for.
 */
export type CaseStudy = {
  slug: string;
  placeholder: boolean;
  client: string;
  industry: string;
  market: string;
  platforms: string[];
  summary: string;
  challenge: string;
  strategy: string;
  execution: string[];
  /** e.g. { value: "…", label: "Cost per lead", period: "Jan to Mar 2026" } */
  results: { value: string; label: string; period?: string }[];
  learning: string;
};

const template = (n: number, platforms: string[], summary: string): CaseStudy => ({
  slug: `template-${n}`,
  placeholder: true,
  client: "Client name",
  industry: "Industry",
  market: "Market",
  platforms,
  summary,
  challenge: "What was going wrong, or what the business needed, in two or three sentences. Include where things stood before the work started.",
  strategy: "The thinking: who to reach, on which platform, with what offer, and why that route was chosen over the alternatives.",
  execution: [
    "How the campaigns were structured",
    "What was tracked, and how",
    "What was tested along the way",
  ],
  results: [
    { value: "—", label: "Primary metric" },
    { value: "—", label: "Efficiency metric" },
    { value: "—", label: "Business outcome" },
  ],
  learning: "The one thing this project taught that now gets applied to others.",
});

export const caseStudies: CaseStudy[] = [
  template(1, ["Google Ads"], "Reserved for a search-led lead generation project."),
  template(2, ["Meta Ads"], "Reserved for a paid social project."),
  template(3, ["Google Ads", "Meta Ads"], "Reserved for a full-system project, from tracking to CRM."),
];
