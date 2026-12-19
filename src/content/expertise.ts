export type Service = { id: string; name: string; text: string; tools: string[] };

export const services: Service[] = [
  { id: "google", name: "Google Ads Management", text: "Catching demand at the moment somebody searches for it, and structuring the account so budget follows intent.", tools: ["Search", "Performance Max", "Display", "YouTube"] },
  { id: "meta", name: "Meta Ads Management", text: "Creating demand where nobody was searching. The creative does the targeting, so it gets tested properly.", tools: ["Facebook", "Instagram"] },
  { id: "leads", name: "Lead Generation Systems", text: "Getting an enquiry is half the job. The other half is making sure it’s qualified and somebody follows it up.", tools: ["Lead forms", "Qualification", "Local campaigns"] },
  { id: "ecommerce", name: "E-commerce Performance Marketing", text: "Product feeds, shopping campaigns and creative working towards profitable orders, not just more traffic.", tools: ["Shopping feeds", "Performance Max", "Catalogue ads"] },
  { id: "tracking", name: "Conversion Tracking and Analytics", text: "If the data is wrong, every decision after it is wrong. This gets fixed before the budget goes up.", tools: ["Tag Manager", "GA4", "Meta Pixel", "Conversions API"] },
  { id: "scaling", name: "Campaign Strategy and Scaling", text: "Spending more is easy. Spending more while acquisition cost stays under control takes a plan.", tools: ["Strategy", "Budgeting", "Attribution", "Reporting"] },
  { id: "landing", name: "Landing Page and Conversion Optimisation", text: "The same click is worth more on a better page. Message, layout and form, tested one change at a time.", tools: ["Page strategy", "CRO", "Testing"] },
  { id: "automation", name: "Marketing Automation and CRM Integration", text: "Leads land in the CRM, follow-up starts by itself, and what happened next feeds back into the campaigns.", tools: ["CRM", "Automation", "Offline conversions"] },
];
