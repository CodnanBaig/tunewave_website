/** Music Distribution page — Figma `0:24561` (Tunewave Website). */

/** Figma `0:24563` — hero only (title + subtitle, image left). */
export const musicDistributionHero = {
  title: "Music Distribution",
  subtitle: "Take your music everywhere it deserves to be.",
} as const;

/** Copy that follows the hero on the page (not inside `0:24563`). */
export const musicDistributionIntro = {
  kicker: "Upload. Manage. Grow.",
  body: [
    "Our intuitive dashboard makes uploading and managing your music effortless.",
    "No complexity, no technical barriers - just a smooth experience built for artists and labels.",
  ],
} as const;

export const musicDistributionRelease = {
  title: "Release on Your Schedule",
  subtitle: "Plan your releases exactly the way you want",
  speedTitle: "“Speed! Speed!! SPEED!!!”",
  speedLines: [
    "We’ve got you covered. Release your song to the world, just within 1 day after uploading.",
    "Take your time, no matter if you’re an early bird or a procrastinator.",
  ],
} as const;

export const musicDistributionWorldwide = {
  title: "Worldwide Music Distribution",
  paragraphs: [
    "With Tunewave, your music reaches the world without limits. We provide next-generation global distribution designed to take artists and labels to new heights.",
    "Through our direct partnerships with leading streaming platforms worldwide, we ensure your music is delivered seamlessly across all major digital services — helping you expand your audience, grow your brand, and unlock new opportunities globally.",
    "Tunewave is building the future of music distribution where creators grow faster, reach further, and succeed together.",
  ],
} as const;

export const musicDistributionUnlimited = {
  title: "Unlimited Releases. Zero Fees.",
  lines: [
    "Release as much music as you want - without worrying about costs.",
    "At Tunewave, we remove distribution fees so you can focus on what matters most: creating and growing your music.",
  ],
} as const;

export type MusicDistributionFaq = { question: string; answer: string };

/** FAQ questions from Figma; answers are product-consistent copy (not all in file). */
export const musicDistributionFaqs: readonly MusicDistributionFaq[] = [
  {
    question: "Do I need to pay to distribute my music?",
    answer:
      "Tunewave does not charge distribution fees for releasing your music to major platforms. You keep more of what you earn while we handle delivery and tooling.",
  },
  {
    question: "How much does Tunewave take from my earnings?",
    answer:
      "Our revenue share is defined in your agreement and is competitive with industry standards. Reach out to our team for the latest commercial terms.",
  },
  {
    question: "When will I receive my royalties?",
    answer:
      "Royalty reporting follows each platform’s payout cycle. You’ll see earnings in your dashboard as stores report and settle, typically on a monthly cadence unless a platform specifies otherwise.",
  },
  {
    question: "How long does it take for my music to go live?",
    answer:
      "Most releases go live after stores process your delivery—often within a few days. Urgent timelines can be discussed with our ops team.",
  },
  {
    question: "Can I choose my release date?",
    answer:
      "Yes. You can schedule releases in advance so your marketing, pre-saves, and distribution line up.",
  },
  {
    question: "Can I distribute cover songs?",
    answer:
      "Covers are supported when you have the required licenses and metadata. Our team can guide you on clearances.",
  },
  {
    question: "Can I distribute music videos too?",
    answer:
      "Yes—where partner platforms support video, we can help route your content through the right channels.",
  },
  {
    question: "Can I control TikTok sound clips?",
    answer:
      "You can work with our team on clip start times and how your track surfaces in short-form environments, within platform rules.",
  },
  {
    question: "Do I need to sign a contract?",
    answer:
      "Commercial relationships are governed by a straightforward agreement so rights, territories, and fees are clear up front.",
  },
  {
    question: "Can I transfer my music from another distributor?",
    answer:
      "In many cases, yes—moves require matching metadata and ISRCs. We’ll walk you through the transfer checklist.",
  },
  {
    question: "What’s the difference between distribution and publishing?",
    answer:
      "Distribution gets your recordings to stores and collects master-side revenue. Publishing covers the underlying composition (songwriting) and PRO / mechanical income—often handled separately.",
  },
] as const;

export const musicDistributionPlatforms = {
  title: "Music Distribution Platforms",
  rows: [
    "/figma/music-distribution/platforms-row-1.webp",
    "/figma/music-distribution/platforms-row-2.webp",
    "/figma/music-distribution/platforms-row-3.webp",
    "/figma/music-distribution/platforms-row-4.webp",
  ] as const,
} as const;
