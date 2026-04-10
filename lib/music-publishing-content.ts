/** Music Publishing page — Figma `0:25971` (Tunewave Website). */

export const musicPublishingHero = {
  title: "Music Publishing",
  subtitle: "Maximise royalties from your melody.",
} as const;

export const musicPublishingEarning = {
  title: "Start Earning Publishing Royalties",
  paragraphs: [
    "When you partner with Tunewave, you're not just unlocking recording royalties — you're also tapping into publishing royalties.",
    "Every stream, every use in user-generated content (UGC), and multiple other channels contribute to this additional revenue stream — helping you maximize your earnings.",
    "There's untapped potential in your music that often goes unnoticed. With Tunewave, you can capture every opportunity and ensure no revenue is left behind.",
  ],
} as const;

export const musicPublishingWorldwide = {
  title: "Manage Your Rights Worldwide",
  paragraphs: [
    "At Tunewave, we simplify the complexities of music publishing so you can focus on creating.",
    "From Mechanical Rights and Performance Rights to Synchronization Rights, we manage everything - ensuring your music is executed seamlessly on a global scale.",
    "Your rights stay yours. We help you maximize their value worldwide while maintaining full ownership. No need to navigate multiple copyright societies or complex systems — Tunewave handles it all for you.",
  ],
} as const;

export const musicPublishingRecover = {
  title: "Recover What You've Been Missing",
  paragraphs: [
    "At Tunewave, we go beyond securing your future earnings - we help you recover the royalties you may have already missed. Our team identifies and claims uncollected publishing revenue across platforms, ensuring no opportunity is left behind. Even if you've never claimed publishing royalties before, we guide you step-by-step to unlock what's rightfully yours. Let's uncover the full earning potential of your music.",
  ],
} as const;

export type MusicPublishingFaq = { question: string; answer: string };

export const musicPublishingFaqs: readonly MusicPublishingFaq[] = [
  {
    question: "Are streaming royalties the same as publishing royalties?",
    answer:
      "No. Recording (or “streaming”) royalties and publishing royalties come from different rights and royalty streams. We help you understand both and collect what applies to your catalog.",
  },
  {
    question: "Are all songs eligible for publishing?",
    answer:
      "Eligibility depends on the work, rights you control, and registrations. Our team reviews your repertoire and territory rules to confirm what can be registered and collected.",
  },
  {
    question: "Who can register publishing rights?",
    answer:
      "Typically songwriters, composers, and rights holders who own or control the underlying composition can register publishing interests, subject to local rules and existing agreements.",
  },
  {
    question: "Does distribution automatically include publishing?",
    answer:
      "Distribution and publishing are related but distinct. You may need to opt in or register separately for publishing collection depending on your deal and territories.",
  },
  {
    question: "How do I register for publishing with Tunewave?",
    answer:
      "Start from your Tunewave account or contact us — we'll walk you through repertoire details, splits, and registrations needed for your setup.",
  },
  {
    question: "What is back-claiming royalties?",
    answer:
      "Back-claiming is the process of identifying and recovering publishing revenue that may not have been collected in the past, where eligible under platform and society rules.",
  },
] as const;
