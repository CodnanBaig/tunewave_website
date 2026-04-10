/** Career page copy — Figma `0:24066` (Tunewave Website). */
export const careerHero = {
  title: "Career",
  subtitle:
    "Explore our current openings and find the perfect opportunity to grow your career with Tunewave.",
} as const;

export type CareerJob = {
  id: string;
  title: string;
  bullets: readonly string[];
  requirement: string;
};

/** In-app apply form (Figma `0:24262`). */
export const careerApplyPath = "/about/career/apply" as const;

export function careerApplyUrl(jobId: string) {
  const q = new URLSearchParams({ job: jobId });
  return `${careerApplyPath}?${q.toString()}`;
}

export const careerJobs: readonly CareerJob[] = [
  {
    id: "ui-ux-designer-hyderabad",
    title: "UI/UX Designer, Hyderabad",
    bullets: [
      "Design intuitive and visually engaging user interfaces",
      "Create user flows, wireframes, and high-fidelity prototypes",
      "Ensure seamless user experience across web and mobile platforms",
      "Collaborate with developers to bring designs to life",
      "Conduct user research and improve designs based on feedback",
    ],
    requirement: "Minimum requirement: 2 years of experience",
  },
  {
    id: "ui-ux-designer-hyderabad-2",
    title: "UI/UX Designer, Hyderabad",
    bullets: [
      "Design intuitive and visually engaging user interfaces",
      "Create user flows, wireframes, and high-fidelity prototypes",
      "Ensure seamless user experience across web and mobile platforms",
      "Collaborate with developers to bring designs to life",
      "Conduct user research and improve designs based on feedback",
    ],
    requirement: "Minimum requirement: 2 years of experience",
  },
] as const;

/** Role dropdown: unique job titles from listings. */
export const careerRoleSelectOptions = Array.from(new Set(careerJobs.map((j) => j.title)));

export const careerFormCatalogSizes = ["1-499", "500-999", "1000–4999", "5000+"] as const;

export const careerFormServices = [
  "Music Distribution",
  "Rights Management",
  "Music Promotion",
  "Analytics & Reporting",
  "Music Publishing",
  "Music Investment",
  "MCN Services",
] as const;

export const careerFormFindUs = [
  "Google",
  "Social media",
  "Referral",
  "Event / conference",
  "Other",
] as const;

/** Apply form hero + intro — Figma `0:24262`. */
export const careerApplyHero = {
  title: "Apply Now",
  line1: "Let us know more about you!",
  line2:
    "We review each inquiry carefully, and will reach out if there's a potential match for collaboration.",
} as const;
