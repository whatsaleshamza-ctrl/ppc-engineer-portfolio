/**
 * THE ABOUT SECTION
 *
 * Every published line comes from the project brief, the story video's transcript
 * or Hamza's own public posts. The two chapters with `published: false` aren't
 * covered by any of those. Write the text, flip the flag to true, and they appear
 * in order. A chapter without an image uses a text-only layout.
 */
export type Chapter = {
  heading: string;
  body: string[];
  image?: { src: string; width: number; height: number; alt: string };
  published: boolean;
};

export const story = {
  opening: "An engineer doesn’t experiment at random. They study the system, build a structure, test it, and fix what’s inefficient.",
  openingNote: "That’s how I approach paid advertising.",
  chapters: [
    {
      heading: "How I got into this",
      body: ["TODO: how Hamza entered performance marketing. Not covered in the story video."],
      published: false,
    },
    {
      heading: "Eleven years, hands on",
      body: [
        "I’m Hamza. I’ve spent 11 years working hands-on in paid advertising, with Google Ads and Meta Ads at the centre of it.",
        "The businesses have been in the UK, the US, Canada and the Middle East. Dentists, law firms, builders, car detailers, online stores. Different offers, different customers, different reasons for advertising in the first place.",
      ],
      image: { src: "/images/hamza-suit", width: 646, height: 840, alt: "Hamza Yaqoob walking along a garden path at night in a double-breasted pinstripe suit" },
      published: true,
    },
    {
      heading: "Lost in the handoff",
      body: [
        "You find a great agency. The ads person is brilliant, but the designer is slow, and in week three the developer is still working on the landing page. So you hire freelancers instead. Four weeks and 12 Zoom calls later, you’ve spent thousands and nothing is live.",
        "That’s an industry built in silos. The PPC specialist doesn’t talk to the designer. The designer doesn’t understand conversion. The developer’s page looks great, loads in six seconds and has no tracking on it. You’re not paying for results. You’re paying for coordination.",
      ],
      published: true,
    },
    {
      heading: "Why The PPC Engineer",
      body: [
        "Because the ad is only one part. Someone clicks, lands on a page, fills in a form, and then somebody has to call them back. If any of those steps is broken, a better ad won’t save it.",
        "So I don’t just run advertisements. I build the system around them: advertising, tracking, landing pages, lead management, and the growth they’re all supposed to produce.",
      ],
      image: { src: "/images/hamza-reading", width: 595, height: 800, alt: "Hamza Yaqoob reading a book in a wooden chair beside a stone wall and shelves" },
      published: true,
    },
    {
      heading: "One person, every layer",
      body: [
        "I build the ad creatives, edit the videos, design the landing pages, set up the tracking and run the campaigns. From the first impression a customer sees to the moment they fill in a form or pick up the phone, it’s one person and one point of contact.",
        "I use the latest AI tools in that work, so what takes a traditional agency four to six weeks, I deliver in days. No silos, no handoffs, and no finger pointing when something doesn’t work.",
      ],
      published: true,
    },
    {
      heading: "Away from the ad account",
      body: [
        "I like talking about this work as much as doing it. I publish on The Hamza Yaqoob Show, sit down for podcast conversations, and share what I’m seeing in Google and Meta on Instagram.",
        "If you’d rather hear it than read it, the film below is the place to start.",
      ],
      image: { src: "/images/hamza-dubai", width: 631, height: 845, alt: "Hamza Yaqoob standing with arms folded in front of the Burj Khalifa in Dubai" },
      published: true,
    },
    {
      heading: "Where I’m taking it",
      body: ["TODO: where Hamza wants to take the career and personal brand. Not covered in the story video."],
      published: false,
    },
  ] as Chapter[],
  /**
   * Results exactly as Hamza states them in the story video. Keep evidence for
   * each one, and delete any line you can't back up. An empty list hides the block.
   */
  results: [
    { value: "1M+", text: "Leads generated for clients" },
    { value: "10x", text: "Return on ad spend for dental practices" },
    { value: "7x", text: "Return on ad spend for car detailing services in Canada" },
    { value: "65%", text: "Sales growth for pharmacies in the UK" },
    { value: "20,000", text: "Appointments in six months for healthcare providers" },
  ],
  /** Word for word from the linked post. */
  quote: {
    text: "Everyone is guessing ads… smart marketers are reverse-engineering them.",
    source: "From my Instagram",
    href: "https://www.instagram.com/p/DWj_DwkEqS-/",
  },
};
