/**
 * ADD AN INTERVIEW: copy one entry, paste the YouTube ID (the part after `v=`),
 * save a 1280x720 thumbnail as /public/video/<id>.webp, done.
 * Titles are the real YouTube titles with the hashtags removed.
 */
export type Video = {
  id: string;
  /** Start time in seconds */
  start?: number;
  title: string;
  series?: string;
  guest?: string;
  description: string;
};

export const storyVideo: Video = {
  id: "hSDcD2jKMwk",
  title: "Digital Marketing Agencies Are LYING to You (Here’s the Truth)",
  series: "The Hamza Yaqoob Show",
  description: "Why digital marketing gets stuck between vendors, and how I do it instead.",
};

export const interviews: Video[] = [
  {
    id: "5BrNK1vCHZE",
    start: 990,
    title: "The Performance Marketing Playbook for UK Businesses",
    series: "Trickle Up Digital, episode 2",
    guest: "With Nasya",
    description: "What performance marketing is missing, and a playbook for businesses in the UK.",
  },
  {
    id: "3mG4WG5fGr8",
    title: "Tausif Abdul’s Journey From The UK to Pakistan",
    series: "Mind the Gap, episode 1",
    guest: "With Tausif Abdul",
    description: "Moving from the UK to Pakistan, merging two very different work cultures, and the future of outsourcing.",
  },
  {
    id: "BUwRdw8ubWw",
    title: "Digital Marketing and PPC that Actually Works in 2024",
    series: "Trickle Up Podcast",
    guest: "With Sami-ul-Haq",
    description: "A conversation about the digital marketing and PPC that was working in 2024.",
  },
  {
    id: "xhQiJpwtrrY",
    title: "Is your pharmacy missing out? Secrets you must know",
    series: "Pharmacy Growth Podcast",
    guest: "With Tausif Abdul",
    description: "A conversation about growing a pharmacy with digital marketing.",
  },
];

export const watchUrl = (v: Video) =>
  `https://www.youtube.com/watch?v=${v.id}${v.start ? `&t=${v.start}s` : ""}`;

export const embedUrl = (v: Video) =>
  `https://www.youtube-nocookie.com/embed/${v.id}?autoplay=1&rel=0&playsinline=1${v.start ? `&start=${v.start}` : ""}`;
