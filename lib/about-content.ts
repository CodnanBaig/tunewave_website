/** Copy and structured data for the Company / About Us page (Figma node `0:1358`). */

export const aboutHero = {
  title: "Tunewave",
  subtitle: "Company Profile",
} as const;

export const aboutSummary = {
  paragraphs: [
    "Tunewave is a next-generation platform for artists, labels, and content creators founded in 2025.\nWe understand the real challenges that come after music creation from distribution to monetization and that’s where we step in.",
    "From digital distribution and recording rights to publishing, promotion, data analytics, and CMS services, Tunewave simplifies the entire journey.\nBuilt on innovation, technology, and industry expertise, we empower creators to grow, reach global audiences, and maximize their earnings.",
  ],
} as const;

/** Meter widths match Figma `0:1402`: fill 375.25px / track 395px ≈ 95% each. */
export const aboutSkills = [
  { label: "Creator Support", value: 95 },
  { label: "Growth & Promotion", value: 95 },
  { label: "Global Distribution", value: 95 },
  { label: "Rights & Monetization", value: 95 },
] as const;

export const skillsFooter =
  "We believe in continuous improvement - always evolving to serve creators better.";

export const aboutMission =
  "To give artists and labels one trusted partner for the full journey after the master is finished—distribution, rights, insight, and growth—so great music finds its audience everywhere.";

export const aboutHobbies = [
  { label: "listening\nto music", image: "/figma/about/hobby-music.webp", width: 120, height: 120 },
  { label: "watching\nvideos", image: "/figma/about/hobby-video.webp", width: 120, height: 120 },
  { label: "searching\ntalents", image: "/figma/about/hobby-talent.webp", width: 120, height: 120 },
] as const;

export const aboutClients = [
  { label: "Label" },
  { label: "Artist" },
  { label: "Content\nCreator" },
  { label: "Songwriter" },
  { label: "Publisher" },
] as const;

/**
 * Meter fill % from Figma `0:1544` (inner fill width ÷ 177.5px track), rounded.
 * English 157.5, Hindi 142.5, Telugu 157.5, Marathi 146.5, Malayalam 157.5,
 * Kannada 157.5, Urdu 127.5, Tamil 148.63.
 */
export const aboutLanguages = [
  { label: "English", value: 89 },
  { label: "Hindi", value: 80 },
  { label: "Telugu", value: 89 },
  { label: "Marathi", value: 83 },
  { label: "Malayalam", value: 89 },
  { label: "Kannada", value: 89 },
  { label: "Urdu", value: 72 },
  { label: "Tamil", value: 84 },
] as const;

export const aboutFavouriteColours = [
  { hex: "#15A79F", label: "15A79F" },
  { hex: "#1277BA", label: "1277BA" },
  { hex: "#ffffff", label: "#ffffff" },
] as const;

/** Copy matches Figma `0:1731` (Brand Assets fieldset disclaimer). */
export const aboutBrandAssets = {
  disclaimerBeforeLink: "Click",
  disclaimerAfterLink: " to download. Only use in a relevant and legal manner.",
  disclaimerSecondLine: "Do not modify us in any way.",
} as const;

export const aboutCulturesIntro = {
  title: "Our Cultures",
  subtitle: "What define us.",
} as const;

/** Card photos: use `culture-bg-*.png` exports in `public/figma/about/`. */
export const aboutCultureCards = [
  {
    title: "Innovative",
    body: "Boundaries of innovation? Never\nfor us.",
    image: "/figma/about/culture-bg-innovative.webp",
  },
  {
    title: "Diverse",
    body: "One instrument cannot form an\norchestra.",
    image: "/figma/about/culture-bg-diverse.webp",
  },
  {
    title: "Adaptable",
    body: "We’re able to harmonize with\nevery new tune.",
    image: "/figma/about/culture-bg-adaptable.webp",
  },
  {
    title: "Playful",
    body: "We don’t just work together; we\nalso play together.",
    image: "/figma/about/culture-bg-playful.webp",
  },
  {
    title: "Passionate",
    body: "We just love what we’re doing.",
    image: "/figma/about/culture-bg-passionate.webp",
  },
] as const;

/** CTA copy from Figma `0:1782` (team name uses Tunewave). */
export const aboutCultureCta = {
  line: "Interested in joining the Tunewave team?",
  linkPrefix: "Explore our ",
  linkText: "available job positions.",
  href: "/about/career",
} as const;

/** Office locations (copy in Locations section). Map pins: `Frame 1000006593.png` over `india-map.png`. */
export const aboutLocations = [
  {
    title: "VSKR TUNEWAVE MUSIC LLP",
    lines: ["A4, Chandrasekaran Avenue, 1st Main Rd, Thoraipakkam, Chennai - 600097"],
    email: "support@tunewave.in",
  },
  {
    title: "VSKR TUNEWAVE MUSIC LLP",
    lines: ["Ops: 209, 2nd Floor, Ram's Enclave, Erragadda, Hyderabad - 500038"],
    email: "support@tunewave.in",
  },
  {
    title: "VSKR TUNEWAVE MUSIC LLP",
    lines: [
      "Address:",
      "602, Chaitanya CHS LTD, Near Ram Mandir Signal, Goregaon West, Mumbai – 400104",
    ],
    email: "support@tunewave.in",
  },
] as const;
