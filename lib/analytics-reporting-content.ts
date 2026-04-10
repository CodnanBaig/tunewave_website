/** Analytics & Reporting page — Figma `0:25679` (Tunewave Website). */

export const analyticsReportingHero = {
  title: "Data Analytics & Reporting",
  subtitle: "Crunch all the numbers for you.",
} as const;

export const analyticsReportingTrack = {
  title: "Track Your Music Performance",
  paragraphs: [
    "Streaming data is more than numbers; it shows your audience's preferences. We go a step further by analyzing the data based on geographical locations, streaming platforms, periods, and etc.",
    "Understanding where and when your music resonates the most. You can then make informed decisions about your music marketing strategies. We empower you to tailor your approach, ensuring your music reaches the right ears at the right time.",
  ],
} as const;

export const analyticsReportingRoyalties = {
  title: "Royalties, Right on Point, Right on Time",
  paragraphs: [
    "Our system consolidates royalties data from all streaming platforms you have distributed to. Then, we provide you with a clear, concise overview of royalties earnings.",
    "We guarantee monthly reports for recording royalties, and quarterly reports for publishing royalties. This swift reporting schedule keeps you always up-to-date with your earnings.",
    "With us, your hard-earned royalties will be calculated accurately and disbursed promptly. You will receive the royalties on time, every time.",
    "Your music isn't just heard; it's valued, analyzed, and compensated with the precision it deserves.",
  ],
} as const;

export const analyticsReportingSplit = {
  title: "Split Royalties with Other Participants",
  paragraphs: [
    "Whether it's between artists, or among multiple composers for a single song, these collaborations enrich the music industry nowadays.",
    "Recognizing this, Tunewave offers a solution for splitting royalties among all contributors. You could then easily divide the royalties with any other participants involved in your music project.",
    "You have the flexibility to set and adjust the percentage paid out to each person. It ensures fairness and transparency in every collaboration, and makes the entire process hassle-free for you.",
  ],
} as const;

export type AnalyticsReportingFaq = { question: string; answer: string };

export const analyticsReportingFaqs: readonly AnalyticsReportingFaq[] = [
  {
    question: "Will I receive royalty reports?",
    answer:
      "Yes. Recording royalties are reported on a monthly cadence, and publishing royalties on a quarterly cadence, with consolidated views across the platforms you distribute to.",
  },
  {
    question: "Can I track earnings by platform?",
    answer:
      "Your dashboard is built to break down performance and earnings by store and territory where data is available, so you can see which services drive the most value.",
  },
  {
    question: "Can I download my reports?",
    answer:
      "You can export reporting data for your records from the analytics area, subject to the formats and retention rules available in your account.",
  },
] as const;
