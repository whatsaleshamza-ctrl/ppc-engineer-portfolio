/**
 * ADD A POST: paste the code from instagram.com/p/<code>/ and a headline.
 * Headlines below are taken from the real captions.
 */
export type Post = { code: string; headline: string; topic: string };

export const posts: Post[] = [
  { code: "DhGh2e-I4sz", headline: "Running Google Ads for your dental practice? These 3 things could be costing you new patients", topic: "Google Ads" },
  { code: "DWj_DwkEqS-", headline: "Everyone is guessing ads… smart marketers are reverse-engineering them.", topic: "Meta Ads" },
  { code: "DgkUvcwRfMR", headline: "The No.1 Mistake by Dental Practices in the UK", topic: "Dental marketing" },
  { code: "DW88iVFiFdn", headline: "Google Ads just got smarter with Gemini", topic: "Google Ads" },
  { code: "Dg5ZQNsIgqs", headline: "Dental marketing should never rely on just word-of-mouth", topic: "Dental marketing" },
];

export const postUrl = (p: Post) => `https://www.instagram.com/p/${p.code}/`;
