/** CMS Services page — Figma `0:26541` (Tunewave Website). */

export const cmsServicesHero = {
  title: "CMS Services",
  subtitle: "Transform videos into valuable assets.",
} as const;

export const cmsServicesProtected = {
  title: "Your Content, Fully Protected",
  paragraphs: [
    "By joining TuneWave's Content Management System (CMS), you get access to powerful tools to manage and protect your audio and video content across platforms.",
    "Think of it as a smart system that scans platforms like YouTube and others, identifying any unauthorized uploads or reuse of your content.",
    "You can detect misuse instantly, take control of your rights, and even monetize those uses through TuneWave CMS.",
  ],
} as const;

export const cmsServicesAudio = {
  title: "High-Quality Audio Collection",
  paragraphs: [
    "TuneWave offers an exclusive audio library designed for creators and artists across platforms. Our library gives you access to high-quality, copyright-safe tracks for your content.",
    "No more worrying about copyright claims or demonetization due to music usage.",
    "Explore a wide range of sounds and make your content stand out with unique, high-quality audio.",
  ],
} as const;

export const cmsServicesTogether = {
  title: "Create Together, Everywhere",
  paragraphs: [
    "TuneWave isn't just a distribution platform — it's a space where creators connect and grow together.",
    "Collaborating with other artists can unlock new audiences, boost streams, and create powerful content.",
    "Expand your reach with TuneWave and connect with a network of creators worldwide.",
  ],
} as const;

export type CmsServicesFaq = { question: string; answer: string };

export const cmsServicesFaqs: readonly CmsServicesFaq[] = [
  {
    question: "What types of content are supported in Tunewave CMS?",
    answer:
      "Tunewave CMS is built around protecting and managing audio and video across supported platforms, with tooling tuned to how your catalog is registered and claimed.",
  },
  {
    question: "When will I receive my content revenue?",
    answer:
      "Payout timing depends on the platform, territory, and your account setup. Monthly or periodic statements summarize what has been collected and what is payable.",
  },
  {
    question: "Do I get reports for my earnings?",
    answer:
      "Yes — you get reporting that breaks down CMS-related revenue where data is available, alongside your broader Tunewave analytics.",
  },
  {
    question: "Is there a contract required to use Tunewave CMS?",
    answer:
      "Commercial terms depend on your plan and eligibility. Our team walks you through what you need to sign before CMS features go live.",
  },
] as const;
