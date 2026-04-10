export const navItems = [{ label: "Home", href: "/", active: true }] as const;

export const whatWeDoMenu = [
  { label: "Music Distribution", href: "/music-distribution" },
  { label: "Rights Management", href: "/rights-management" },
  { label: "Music Promotion", href: "/music-promotion" },
  { label: "Analytics & Reporting", href: "/analytics-reporting" },
  { label: "Music Publishing", href: "/music-publishing" },
  { label: "Music Investment", href: "/music-investment" },
  { label: "CMS Services", href: "/cms-services" },
] as const;

export const aboutMenu = [
  { label: "Company", href: "/about-us" },
  { label: "Career", href: "/about/career" },
] as const;

export const services = [
  {
    title: ["Music", "Distribution"],
    image: "/figma/service-distribution.webp",
    width: 190,
    height: 285,
    href: "/music-distribution",
    tone: "teal",
    imageTop: -6,
    titleWidth: 142,
    arrowLeft: 336,
  },
  {
    title: ["Rights", "Management"],
    image: "/figma/service-rights.webp",
    width: 190,
    height: 186,
    href: "/rights-management",
    tone: "teal",
    imageTop: 22,
    titleWidth: 167,
    arrowLeft: 336,
  },
  {
    title: ["Music", "Promotion"],
    image: "/figma/service-promotion.webp",
    width: 190,
    height: 171,
    href: "/music-promotion",
    tone: "green",
    imageTop: 26,
    titleWidth: 128,
    arrowLeft: 336,
  },
  {
    title: ["Analytics &", "Reporting"],
    image: "/figma/service-analytics.webp",
    width: 184,
    height: 187,
    href: "/analytics-reporting",
    tone: "teal",
    imageTop: 20,
    titleWidth: 139,
    arrowLeft: 336,
  },
  {
    title: ["Music", "Publishing"],
    image: "/figma/service-publishing.webp",
    width: 190,
    height: 171,
    href: "/music-publishing",
    tone: "teal",
    imageTop: 29,
    titleWidth: 128,
    arrowLeft: 336,
  },
  {
    title: ["Music", "Investment"],
    image: "/figma/service-investment.webp",
    width: 190,
    height: 196,
    href: "/music-investment",
    tone: "teal",
    imageTop: 17,
    titleWidth: 140,
    arrowLeft: 361,
  },
  {
    title: ["CMS", "Services"],
    image: "/figma/service-cms.webp",
    width: 190,
    height: 175,
    href: "/cms-services",
    tone: "teal",
    imageTop: 27,
    titleWidth: 103,
    arrowLeft: 336,
  },
] as const;

export const serviceRows = [
  services.slice(0, 2),
  services.slice(2, 5),
  services.slice(5, 7),
] as const;

export const whyItems = [
  ["EXPERIENCE", "Founded in 2025, with expertise in media industry"],
  ["TECHNOLOGY", "Release your music just within 1 day (in most circumstances)"],
  ["CONNECTION", "Directly connected to 95% platforms"],
  ["COVERAGE", "Delivering to 249 countries & territories"],
  ["EFFICIENCY", "Clients support, royalties payment, protection of rights, etc."],
  ["PROMOTION", "Tailored marketing campaigns"],
] as const;

export const platformRows = [
  [
    { name: "SoundCloud", icon: "/figma/platform-soundcloud.webp" },
    { name: "Spotify", icon: "/figma/platform-spotify.webp" },
    { name: "TikTok Music", icon: "/figma/platform-tiktok-music.webp" },
    { name: "TikTok", icon: "/figma/platform-tiktok.webp" },
    { name: "YouTube Music", icon: "/figma/platform-youtube-music.webp" },
    { name: "YouTube", icon: "/figma/platform-youtube.webp" },
  ],
  [
    { name: "KKBOX", icon: "/figma/platform-kkbox.webp" },
    { name: "JOOX", icon: "/figma/platform-joox.webp" },
    { name: "Zing MP3", icon: "/figma/platform-zingmp3.webp" },
    { name: "TME (Tencent Music Entertainment)", icon: "/figma/exported/tme-tencent-music-entertainment.webp" },
    { name: "Tidal", icon: "/figma/platform-tidal.webp" },
    { name: "NetEase Cloud Music", icon: "/figma/exported/netease-cloud-music.webp" },
  ],
  [
    { name: "imusica", icon: "/figma/exported/imusica.webp" },
    { name: "JioSaavn", icon: "/figma/platform-jiosaavn.webp" },
    { name: "LINE Music", icon: "/figma/exported/line-music.webp" },
    { name: "Trebel", icon: "/figma/exported/trebel.webp" },
    { name: "Canva", icon: "/figma/exported/canva.webp" },
    { name: "Melon", icon: "/figma/platform-melon.webp" },
  ],
  [
    { name: "adaptr", icon: "/figma/exported/adaptr.webp" },
    { name: "Twitch", icon: "/figma/exported/twitch.webp" },
    { name: "SoundTrack Your Brand", icon: "/figma/exported/soundtrack-your-brand.webp" },
    { name: "PELOTON", icon: "/figma/exported/peloton.webp" },
    { name: "Napster", icon: "/figma/platform-napster.webp" },
    { name: "MIXCLOUD", icon: "/figma/platform-mixcloud.webp" },
  ],
] as const;

export const partners = [
  { name: "IPRS", logo: "/figma/partner-iprs.webp" },
  { name: "Warner Music Group", logo: "/figma/partner-warner.webp" },
  { name: "Block X", logo: "/figma/partner-blockx.webp" },
] as const;

export const faqs = [
  {
    question: "Who uses Tunewave?",
    answer:
      "Independent artists, record labels, songwriters, music publishers, music aggregators, and YouTube content creators - all are proud clients of Tunewave!",
    defaultOpen: true,
  },
  {
    question: "What services do Tunewave provide for clients?",
    answer:
      "Music distribution, rights management, promotion, analytics, publishing, investment, and CMS support tailored for labels and artists.",
  },
  {
    question: "Is it free to use Tunewave’s services?",
    answer:
      "Service structure depends on the engagement. Tunewave aligns the model to the needs of the artist, label, or catalog partner.",
  },
  {
    question: "How much does Tunewave take from my earnings?",
    answer:
      "Revenue share depends on the service mix and agreement, with clear expectations set before onboarding.",
  },
  {
    question: "How does Tunewave manage my music rights?",
    answer:
      "Tunewave supports rights administration, claims handling, royalty workflows, and partner coordination across distribution channels.",
  },
  {
    question: "What’s the difference between music distribution and music publishing?",
    answer:
      "Distribution focuses on delivering masters to platforms, while publishing manages composition rights, collections, and administration.",
  },
] as const;

export const footerServices = [
  "Music Distribution",
  "Rights Management",
  "Music Promotion",
  "Analytics & Reporting",
  "Music Publishing",
  "Music Investment",
  "CMS Services",
] as const;

export const footerAboutLinks = [
  { label: "Company Profile", href: "/about-us" },
  { label: "Brand Assets", href: "/about-us#brand-assets" },
  { label: "Cultures", href: "/about-us#cultures" },
  { label: "Locations", href: "/about-us#locations" },
  { label: "Career", href: "/about/career" },
  { label: "Blog", href: "/blog" },
] as const;
