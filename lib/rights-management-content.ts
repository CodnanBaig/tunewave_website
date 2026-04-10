/** Rights Management page — Figma `0:25123` (Tunewave Website). */

export const rightsManagementHero = {
  title: "Rights Management",
  subtitle: "Digital Rights in Safe Hands.",
} as const;

export const rightsManagementClaim = {
  title: "Claim the Royalties You Deserve",
  paragraphs: [
    "Your music is being used across YouTube, TikTok, Instagram Reels, and Shorts - even in sped-up, slowed, or remixed versions. Every use of your music can generate royalties.",
    "Unfortunately, many artists miss out on these earnings when viral content isn't properly tracked. Tunewave helps you identify, claim, and monetize your music across user-generated content platforms, so you get paid whenever your music is used.",
    "Your music powers viral trends. Make sure it powers your revenue too.",
  ],
} as const;

export const rightsManagementCopyright = {
  title: "Protect & Monetize Your Digital Assets",
  paragraphs: [
    "At Tunewave, we ensure your music is identified, protected, and monetized across major platforms like YouTube, Instagram, and TikTok.",
    "Using advanced content recognition systems, we track where your music is used - from videos to social content and turn those uses into revenue.",
    "Every piece of your content holds value, and we make sure it works for you.",
  ],
} as const;

export const rightsManagementExperts = {
  title: "Dedicated Rights Management Experts",
  paragraphs: [
    "At Tunewave, protecting your digital assets isn't optional - it's essential.",
    "We've built a specialized team focused on monitoring, managing, and securing your music rights in real time, ensuring no opportunity is lost due to delays or missed claims.",
    "Your music is constantly tracked and protected - so it always remains yours, wherever it exists in the digital world.",
  ],
} as const;

export type RightsManagementFaq = { question: string; answer: string };

export const rightsManagementFaqs: readonly RightsManagementFaq[] = [
  {
    question: "How does YouTube Content ID work?",
    answer:
      "Content ID matches your audio against uploads on YouTube. When a match is found, you can choose to monetize, track, or block usage depending on your policy. Tunewave helps you register and manage your catalog so claims are accurate and timely.",
  },
  {
    question: "Do I earn when my music is used on Reels, TikTok, or YouTube?",
    answer:
      "Yes—when your music is used in eligible user-generated content and properly licensed or claimed through the right programs, royalties can be collected. Availability varies by platform and territory; we help route your rights through the correct channels.",
  },
  {
    question: "What should I do if someone uses my music without permission?",
    answer:
      "Document the use, confirm you control the relevant rights, and open a case with our team. We can guide takedowns, claims, or licensing depending on the situation and platform rules.",
  },
] as const;
