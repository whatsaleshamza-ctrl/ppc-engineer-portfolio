const clean = (v?: string) => (v && v.trim() ? v.trim() : undefined);

/** Set only when the site lives in a subfolder. Put it in front of every root-relative path. */
export const base = clean(process.env.NEXT_PUBLIC_BASE_PATH) ?? "";

export const site = {
  name: "Hamza Yaqoob",
  title: "The PPC Engineer",
  url: (clean(process.env.NEXT_PUBLIC_SITE_URL) ?? "https://hamzayaqoob.com").replace(/\/$/, ""),
  description:
    "Hamza Yaqoob is The PPC Engineer: 11 years of hands-on Google Ads and Meta Ads experience, helping businesses across the UK, USA, Canada and the Middle East turn advertising spend into measurable growth.",
  contact: {
    email: clean(process.env.NEXT_PUBLIC_CONTACT_EMAIL),
    whatsapp: clean(process.env.NEXT_PUBLIC_WHATSAPP_NUMBER)?.replace(/\D/g, ""),
    booking: clean(process.env.NEXT_PUBLIC_BOOKING_URL),
  },
  social: {
    linkedin: clean(process.env.NEXT_PUBLIC_LINKEDIN_URL),
    // Both handles were confirmed from the supplied Instagram posts.
    instagram: "https://www.instagram.com/theppcengineer/",
    instagramShow: "https://www.instagram.com/thehamzayaqoobshow/",
    // Confirmed from the supplied story video.
    youtube: "https://www.youtube.com/@thehamzayaqoobshow",
  },
} as const;

export const nav = [
  { label: "Home", id: "home" },
  { label: "About", id: "about" },
  { label: "Expertise", id: "expertise" },
  { label: "Case Studies", id: "case-studies" },
  { label: "Podcasts", id: "podcasts" },
  { label: "Contact", id: "contact" },
] as const;
