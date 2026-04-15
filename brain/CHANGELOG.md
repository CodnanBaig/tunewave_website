# Changelog

## TW-2026-04-15-130 — Git remote: `github` → CodnanBaig/tunewave_website

**Change**

- Added Git remote `github` pointing to `https://github.com/CodnanBaig/tunewave_website.git` and ran `git fetch github` so `github/main` is available locally. Push from this environment requires GitHub HTTPS credentials or SSH; after authenticating, run `git push --force-with-lease github main` if GitHub `main` must match this repo (replaces the previous GitHub history that diverged from `origin` on GitLab).

## TW-2026-04-15-129 — Music Promotion fanlink: `Container.png` left visual

**Change**

- `components/music-promotion/music-promotion-sections.tsx`: `MusicPromotionFanlinkSection` left column uses `public/figma/music-promotion/Container.png` (614×752) instead of `section-fanlink.webp`.

**Verification**

- `pnpm lint` passes.

## TW-2026-04-15-128 — Sticky site header on scroll

**Change**

- `components/site/site-header.tsx`: Root `<header>` uses `sticky top-0` (replacing `relative`) so the Tunewave bar stays pinned to the viewport top while scrolling; `z-20` unchanged.

## TW-2026-04-15-127 — Music Promotion fanlink: image column truly left

**Change**

- `components/music-promotion/music-promotion-sections.tsx`: `MusicPromotionFanlinkSection` used `order-1` on copy and `order-2` on `section-fanlink.webp`, which in CSS Grid places lower order first — so typed copy was in column 1 (left) and the asset in column 2 (right). Switched to `md:order-none` on both so document order applies: image first in the DOM → left column; mobile still stacks copy first via `order-1` / `order-2`.

## TW-2026-04-15-126 — Music Promotion fanlink section: image left, copy only in HTML

**Change**

- `public/figma/music-promotion/section-fanlink.webp`: Cropped raster to remove baked-in headline/body (same copy as the adjacent HTML column), which produced a third “column” of tiny duplicate text between the phone and the real text. Kept the phone illustration and white tail; new size 1320×1504.
- `components/music-promotion/music-promotion-sections.tsx`: Updated `MusicPromotionFanlinkSection` `Image` width/height to match the cropped asset.

**Verification**

- `pnpm lint` passes.

## TW-2026-04-15-125 — Career job card CTA: mail icon + vertical center

**Change**

- `components/career/career-job-card.tsx`: Replaced arrow with Lucide `Mail` (`size-9`). Job row uses `md:items-center` so the CTA column aligns vertically with the copy; removed `md:pt-2`.

**Verification**

- `pnpm lint` passes.

## TW-2026-04-15-124 — Career job card CTA matches Figma `0:24081`

**Change**

- `components/career/career-job-card.tsx`: Apply Figma **Final CTA** fill as the site brand gradient (`linear-gradient(90deg, tw-surface-left → tw-surface-right)`), keep **90×90** circle / **40px** (`size-10`) arrow per node `0:24081`, drop `shadow-md` on the chip, slightly reduce arrow stroke (`1.75`), add `shrink-0` on the chip.

**Verification**

- `pnpm lint` passes.

## TW-2026-04-15-123 — About hero logo uses Container.png

**Change**

- `components/about/about-hero.tsx`: Hero mark `src` set to `/figma/about/Container.png` (130×118) instead of `/figma/logo-header-chip.webp`.

**Verification**

- `pnpm lint` passes.

## TW-2026-04-15-122 — Related FAQ: larger vertical gap

**Change**

- `components/site/related-faq-section.tsx`: FAQ item spacing `gap-6` → `gap-8`.

## TW-2026-04-15-121 — Related FAQ: vertical spacing between items

**Change**

- `components/site/related-faq-section.tsx`: `Accordion` adds `gap-6` between FAQ items.

**Verification**

- `read_lints` clean.

## TW-2026-04-15-120 — Related FAQ: bottom rule only, no boxed outline

**Change**

- `components/site/related-faq-section.tsx`: Removed per-item `border` wrapper and `gap-[34px]`. Each question row uses `border-x-0 border-t-0 border-b border-[#d5d8dc]` on `AccordionTrigger` so only a horizontal line appears below each question; expanded copy uses `pt-3` under that line.

**Verification**

- `pnpm lint` passes.

## TW-2026-04-15-119 — Related FAQ aligned to Figma `0:25783` (MCP)

**Change**

- `components/site/related-faq-section.tsx`: Per Figma MCP node `0:25783` (Analytics FAQ list), restored each row as a stroked frame `border border-[#d5d8dc]`, `gap-[34px]` between rows (matches y-spacing 51→85→170), container `pb-[34px]`; trigger uses `border-0` (stroke comes from wrapper). Typography unchanged (20/20, 17px chevron, 15×11 padding).

**Verification**

- `pnpm lint` passes.

## TW-2026-04-15-118 — Related FAQ: one line under each question only

**Change**

- `components/site/related-faq-section.tsx`: Removed accordion `border-t` / `border-b` / `divide-y`. Each `AccordionTrigger` now has `border-b border-[#d5d8dc]` so a single rule sits directly under every question row; answers use `pt-3` below that line when expanded.

**Verification**

- `pnpm lint` passes.

## TW-2026-04-15-117 — Related FAQ: horizontal rules instead of boxed rows

**Change**

- `components/site/related-faq-section.tsx`: Removed per-item `border` / `bg-white` wrapper. Accordion uses `border-t border-b` + `divide-y` with `#d5d8dc` so FAQs read as a single list with separators (matches reference: lines above, between, and below items). Cleared default `AccordionItem` bottom border with `not-last:border-b-0` so rules don’t double up with `divide-y`.

**Verification**

- `pnpm lint` passes.

## TW-2026-04-15-116 — Related FAQ trigger matches Figma (Analytics `0:25782`)

**Change**

- `components/site/related-faq-section.tsx`: Accordion triggers aligned to Figma MCP export for node `0:25782` — `items-center`, `rounded-none`, `leading-[20px]` (20/20 title), chevron `17px` via `**:data-[slot=accordion-trigger-icon]:size-[17px]` (overrides shared accordion `size-4`). Applies to all service-page Related FAQ blocks.

**Verification**

- `pnpm lint` passes.

## TW-2026-04-15-115 — Home FAQ accordion chevrons white

**Change**

- `components/home/faq-section.tsx`: set `**:data-[slot=accordion-trigger-icon]:text-white` on `AccordionTrigger` so chevrons match the shared accordion’s icon color override (default `text-muted-foreground` was winning over trigger `text-white`).

**Verification**

- `read_lints` on edited file — clean.

## TW-2026-04-13-114 — Footer links all routed to valid destinations

**Change**

- `components/site/site-footer.tsx`:
  - Social icons now route to valid destinations (`/about-us#cultures`, `/about-us#brand-assets`, `/music-promotion`, `/about/career`, `mailto:demo@tunewave.com`).
  - Service footer links now map all seven labels to their real service pages (no `#services` fallback for known items).
  - Bottom nav links updated: `Home` -> `/`, `Login` -> `/about/career/apply`, `Contact US` -> `/about/career/apply`.
- Added `app/blog/page.tsx` so `Blog` link in footer About column resolves to a real route.

**Verification**

- `pnpm lint` and `pnpm build` pass; route list includes `/blog`.

## TW-2026-04-13-113 — Framer Motion rollout: section reveals + hero parallax

**Change**

- Added `framer-motion` dependency (`12.38.0`).
- Added `components/site/motion-effects.tsx`:
  - `RevealSection` (while-in-view fade/translate with stagger delay support)
  - `ParallaxY` (scroll-driven Y transform for image assets)
  - both honor `prefers-reduced-motion`.
- `HeroSection` now uses parallax layers for banner blur and all three hero artist assets, plus reveal timing for title and copy/CTA cluster.
- `ServiceHero` now animates with parallax on the hero artwork and reveal on title/subtitle copy.
- Route-level section reveal wrappers applied across all pages (`/`, service routes, `/about-us`, `/about/career`, `/about/career/apply`) via `RevealSection` around each major section block.

**Verification**

- `pnpm lint` and `pnpm build` pass.

## TW-2026-04-13-112 — Motion: route enter, mobile overlay transitions, easing token

**Change**

- `app/globals.css`: `@keyframes tw-site-page-enter` (subtle slide + near-full opacity), `.tw-site-page-enter` utility, `.tw-ease-brand` cubic-bezier helper, `prefers-reduced-motion` clears page animation.
- `app/template.tsx`: wraps segment children in `.tw-site-page-enter` so each client navigation runs the enter animation (template re-mounts per Next.js App Router).
- `SiteHeader`: mobile sheet uses always-mounted backdrop + panel with `opacity` / `translate-x` transitions; fullscreen menu uses `opacity` + `translate-y` + light `scale`; `inert` + `aria-*` when closed; hamburger and nav links get `tw-ease-brand` / `duration-200` / `active:scale-95` with `motion-reduce` overrides.

## TW-2026-04-13-111 — Mobile nav default: full-screen gradient

**Change**

- `mobileNavPresentation` set to `"fullscreen"` (was `"sheet"`). Set back to `"sheet"` in `components/site/site-header.tsx` for the white drawer.

## TW-2026-04-13-110 — Mobile nav: optional full-screen gradient menu

**Change**

- `components/site/site-header.tsx`: second mobile UI — **`fullscreen`** — full-viewport diagonal brand gradient, white typography, large tap rows, frosted close control, section labels in caps. Original **`sheet`** (white right drawer) remains the default via `mobileNavPresentation` (`"sheet"` | `"fullscreen"`). Exported `MobileNavPresentation` type and `mobileNavPresentation` constant for a one-line switch.

## TW-2026-04-13-109 — Mobile drawer: fix link text color (contrast)

**Change**

- `SiteHeader` mobile menu: `body` uses white text and `a { color: inherit }`, so drawer links inherited white and looked “white on light blue” when active. Drawer panel now sets `text-tw-copy-blue`; links use `!text-tw-copy-blue` (inactive) and active state `!text-[#15427b]` on `bg-[#dbeafe]` with a light ring. Section labels use `!text-[#3165d6]/75`; menu title, close, and hamburger use `!text-tw-copy-blue` where needed.

## TW-2026-04-13-108 — Responsive layout: mobile nav, fluid service cards, section headings

**Change**

- **`SiteHeader`**: Below `xl` (1280px), show logo + Login + menu button; slide-over panel lists Home, What we do links, and About links (Escape closes; backdrop tap closes). Full desktop grid + dropdowns unchanged from `xl` and up. Removed `useEffect` that closed the menu on `pathname` (lint rule); all in-panel navigation still closes via `onClick`.
- **`app/layout.tsx`**: `body` gets `overflow-x-hidden` to avoid stray horizontal scroll.
- **`ServiceCard`**: `max-w-[393px] w-full` layout, fluid inner white card, arrow anchored bottom-right on small screens; optional `arrowLeft` retained on props for data compatibility.
- **Home sections**: Smaller display headings on narrow viewports for hero title, What we do, Why, Platforms, Partners, FAQ (`text-4xl` / `sm:text-5xl` scaling up to prior Figma sizes at `md`/`lg`).

**Verification**

- `pnpm lint` and `pnpm build` pass.

## TW-2026-04-13-107 — Shared `ServiceHero` + `RelatedFaqSection`

**Change**

- Added `components/site/service-hero.tsx`: single 470px gradient + art + title/subtitle layout; `titleVariant` `default` | `longTitle` for Analytics & Reporting typography.
- Added `components/site/related-faq-section.tsx`: shared “Related FAQ” accordion (compact section divider, items from props); `triggerTextLeft` (default `true`; Music Distribution passes `false`).
- Refactored seven `*-hero.tsx` service wrappers to compose `ServiceHero` with Figma notes and asset paths unchanged.
- Five service routes now import `RelatedFaqSection` with FAQ arrays from `lib/*-content`; removed duplicated `*-faq.tsx` files under feature folders.
- Home `FaqSection` (gradient FAQ) unchanged.

**Verification**

- `pnpm lint` and `pnpm build` pass.

## TW-2026-04-10-106 — ESLint: career apply form, CTA copy, section wave

**Change**

- `CareerApplyForm`: split `CareerApplyFormFields` with `key={jobId ?? "default"}` and `initialRole` so the role select syncs to `?job=` without `setState` in `useEffect` (fixes `react-hooks/set-state-in-effect`).
- `CtaSection`: replace literal straight quotes with `&ldquo;` / `&rdquo;` (fixes `react/no-unescaped-entities`).
- `SectionWave`: use `next/image` with intrinsic dimensions 1440×55 (fixes `@next/next/no-img-element`).

## TW-2026-04-10-105 — Public assets: WebP migration + unused cleanup

**Change**

- Removed **144** unreferenced image files from `public/` (default Next placeholders, duplicate `figma/exported/` mocks, superseded about/map assets, design-reference PNGs, etc.).
- Converted all **in-use** raster assets from PNG to **WebP** (quality ~88 via `sharp`); left **`navbar-curve.svg`** and **`nav-selected-sketch.svg`** unchanged.
- Updated every app reference under `app/`, `components/`, `lib/`, and `app/globals.css` from `.png` to `.webp`, including URL-encoded paths (`Background%20Icons%20About%20Page`, `Frame%201000006593`).
- **`logo-header-chip.png`** was corrupt (libpng IDAT error); **`logo-header-chip.webp`** is generated by resizing **`logo-header.png`** to the chip frame (130×118 fit) so the About hero still has a valid asset.

**Tooling**

- `sharp` added as a **devDependency** for batch conversion; one-off script: `temp/migrate-public-webp.mjs` (partial run safe to re-run only on remaining PNGs; migration complete).

## TW-2026-04-10-104 — CMS Services page (Figma `0:26541`)

**Source**

- Figma [Tunewave Website](https://www.figma.com/design/XUmkcq5wEiMXPb3rY5Mfbt/Tunewave-Website) node `0:26541` — hero + three rows + Related FAQ (4 questions); MCP PNGs under `public/figma/cms-services/`.

**Change**

- `app/cms-services/page.tsx`: `/cms-services` — hero → `SectionWave` → three sections + dividers → `CmsServicesFaq` → `PlatformsSection` `leadIn="figma-bridge"` → `CtaSection` → gradient + `SiteFooter`.
- `lib/cms-services-content.ts`: copy from MCP (TuneWave spelling in body where Figma uses it); FAQ questions from visible labels.
- `components/cms-services/*`: hero, sections, FAQ (`AccordionTrigger` `text-left` for long questions).
- `lib/home-content.ts`: services grid CMS card `href` → `/cms-services`.

## TW-2026-04-10-103 — Music Investment page (Figma `0:26274`)

**Source**

- Figma [Tunewave Website](https://www.figma.com/design/XUmkcq5wEiMXPb3rY5Mfbt/Tunewave-Website) node `0:26274` — hero + three rows (no FAQ); MCP PNGs under `public/figma/music-investment/`.

**Change**

- `app/music-investment/page.tsx`: `/music-investment` — hero → `SectionWave` → three sections + dividers → `PlatformsSection` `leadIn="figma-bridge"` → `CtaSection` → gradient + `SiteFooter`.
- `lib/music-investment-content.ts`: copy from MCP; `demo@tunewave.com` for demo lines (Figma mixed legacy instance text; unified here).
- `components/music-investment/*`: sections include `mailto:` demo lines with `text-primary`.
- `lib/home-content.ts`: services grid Music Investment `href` → `/music-investment`.

## TW-2026-04-10-102 — Music Publishing page (Figma `0:25971`)

**Source**

- Figma [Tunewave Website](https://www.figma.com/design/XUmkcq5wEiMXPb3rY5Mfbt/Tunewave-Website) node `0:25971` — hero + three rows + Related FAQ (6 questions); MCP PNGs under `public/figma/music-publishing/`.

**Change**

- `app/music-publishing/page.tsx`: `/music-publishing` — hero → `SectionWave` → three sections + dividers → `MusicPublishingFaq` (6 items) → `PlatformsSection` `leadIn="figma-bridge"` → `CtaSection` → gradient + `SiteFooter`.
- `lib/music-publishing-content.ts`: copy from MCP; subtitle keeps UK “Maximise”; worldwide block punctuation/spacing normalized (`ownership. No` → sentence break; em dash before Tunewave).
- `components/music-publishing/*`: hero, sections, FAQ (`AccordionTrigger` `text-left` for long questions).

## TW-2026-04-10-101 — Analytics & Reporting page (Figma `0:25679`)

**Source**

- Figma [Tunewave Website](https://www.figma.com/design/XUmkcq5wEiMXPb3rY5Mfbt/Tunewave-Website) node `0:25679` — hero + three rows + Related FAQ; MCP PNGs under `public/figma/analytics-reporting/`.

**Change**

- `app/analytics-reporting/page.tsx`: `/analytics-reporting` — hero (long title at 84px breakpoint) → `SectionWave` → three sections + dividers → `AnalyticsReportingFaq` → `PlatformsSection` `leadIn="figma-bridge"` → `CtaSection` → gradient + `SiteFooter`.
- `lib/analytics-reporting-content.ts`: copy from MCP; split section uses “Tunewave” instead of stray “Euphoria”; “Partcipants” corrected to “Participants”; grammar fix “keeps you” in royalties copy.
- `components/analytics-reporting/*`: hero, three sections, FAQ (same accordion spec as other service FAQs).
- `lib/home-content.ts`: services grid Analytics card `href` → `/analytics-reporting`.

## TW-2026-04-10-100 — Music Promotion page (Figma `0:25414`)

**Source**

- Figma [Tunewave Website](https://www.figma.com/design/XUmkcq5wEiMXPb3rY5Mfbt/Tunewave-Website) node `0:25414` — hero + three alternating rows (no FAQ in frame); MCP PNGs under `public/figma/music-promotion/`.

**Change**

- `app/music-promotion/page.tsx`: `/music-promotion` — hero → `SectionWave` → three sections with `MusicDistributionSectionDivider` between → `PlatformsSection` `leadIn="figma-bridge"` → `CtaSection` → gradient + `SiteFooter` (same shell as Rights / Music Distribution).
- `lib/music-promotion-content.ts`: copy from MCP text nodes.
- `components/music-promotion/*`: `MusicPromotionHero`, `MusicPromotionAmplifySection`, `MusicPromotionFanlinkSection`, `MusicPromotionGlobalSection`.
- `lib/home-content.ts`: home services grid “Music Promotion” card `href` → `/music-promotion`.

## TW-2026-04-10-99 — Rights Management page (Figma `0:25123`)

**Source**

- Figma [Tunewave Website](https://www.figma.com/design/XUmkcq5wEiMXPb3rY5Mfbt/Tunewave-Website) node `0:25123` — hero + three alternating copy/image rows + Related FAQ + platforms/CTA/footer pattern (MCP exports under `public/figma/rights-management/`).

**Change**

- `app/rights-management/page.tsx`: route `/rights-management` (matches `whatWeDoMenu`); `RightsManagementHero` → `SectionWave` → three sections with `MusicDistributionSectionDivider` between → `RightsManagementFaq` → `PlatformsSection` `leadIn="figma-bridge"` → `CtaSection`; gradient strip + `SiteFooter`.
- `lib/rights-management-content.ts`: hero strings, section copy from Figma, three FAQ Q&As (answers product-consistent placeholders).
- `components/rights-management/*`: `RightsManagementHero` (pattern from Music Distribution hero), `RightsManagementClaimSection` / `CopyrightSection` / `ExpertsSection`, `RightsManagementFaq` (same accordion spec as Music Distribution FAQ).

## TW-2026-04-10-98 — `CtaSection`: brand gradient background

**Change**

- `components/home/cta-section.tsx`: `section` uses `linear-gradient(90deg, --color-tw-surface-left, --color-tw-surface-right)` so the contact strip matches platforms/footer when nested under `bg-white` (e.g. Music Distribution).

## TW-2026-04-10-97 — Platforms: Figma `0:24746` bridge after white FAQ

**Change**

- MCP export `public/figma/platforms-section-connector.png` from Figma `0:24746` (full-width bridge into gradient).
- `PlatformsSection`: `leadIn` prop — `section-wave` (default, home) or `figma-bridge` (Music Distribution: replaces `SectionWave`, full-bleed connector, inner `pt-10`/`md:pt-16`).

## TW-2026-04-10-96 — `PlatformsSection`: explicit brand gradient background

**Change**

- `components/home/platforms-section.tsx`: `section` uses `linear-gradient(90deg, --color-tw-surface-left, --color-tw-surface-right)` so the block reads as gradient on white page layouts (e.g. Music Distribution) and matches site `body` tokens.

## TW-2026-04-10-95 — Music Distribution: platforms under FAQ

**Change**

- `app/music-distribution/page.tsx`: below FAQ use shared `PlatformsSection` (same as home), not `PartnersSection`.

## TW-2026-04-10-94 — Music Distribution: partners under FAQ

**Change**

- `app/music-distribution/page.tsx`: replaced `MusicDistributionPlatforms` with shared `PartnersSection` (same as home) below FAQ.

## TW-2026-04-10-93 — Music Distribution FAQ: Figma `0:24678`

**Change**

- `MusicDistributionFaq`: matches Figma `0:24678` — `px-[10px]`, `MusicDistributionSectionDivider` with `density="compact"` (`py-[21px]`); heading “Related FAQ” Poppins 30 semibold / 40, `#3165d6`, centered; accordion `max-w-[795px]`, `gap-[34px]`, each item `border` `#d5d8dc`, trigger `20` semibold `11×15` padding, body `17`/`25`; chevrons `text-tw-copy-blue`; no default-open item.
- `MusicDistributionSectionDivider`: optional `density` (`default` | `compact`).

## TW-2026-04-10-92 — Music Distribution: `0:24658` Unlimited block below hero

**Change**

- Figma `0:24658` (`Margin` — “Unlimited Releases. Zero Fees.” + art) belongs immediately under `SectionWave`, before intro/release/worldwide. `music-distribution/page.tsx` reordered; `MusicDistributionUnlimitedSection` accepts `placement="below-hero"` for top padding.

## TW-2026-04-10-91 — Music Distribution: Figma `0:24579` white content block

**Source**

- Figma [Tunewave Website](https://www.figma.com/design/XUmkcq5wEiMXPb3rY5Mfbt/Tunewave-Website) node `0:24579` (`Background`): fill `#ffffff`; copy `#3165d6` Poppins 30 semibold / 40, 17 / 25; `section_break.png` dividers (`py-[50px]`); two-column rows (intro / release / worldwide / unlimited) with exported art.

**Change**

- `app/globals.css`: `--color-tw-copy-blue: #3165d6` (`text-tw-copy-blue`).
- `music-distribution-section-divider.tsx`: centered `public/figma/exported/section_break.png` (340×19).
- `music-distribution-sections.tsx`: layouts and typography aligned to MCP tree; MCP `save_screenshots` → `section-intro-dashboard.png`, `section-release-schedule.png`, `section-worldwide.png`, `section-visual-unlimited.png` under `public/figma/music-distribution/`.
- `music-distribution/page.tsx`: `MusicDistributionSectionDivider` between `SectionWave` and intro and between each content section.

## TW-2026-04-10-90 — Music Distribution hero: restore brand gradient (drop broken SVG mask)

**Change**

- Figma MCP (`get_node` `0:24563`): hero is 470×1440 `Background` with full-bleed `RECTANGLE` "Image" + white `#ffffff` Square Peg copy — requires visible blue→teal gradient.
- `MusicDistributionHero`: removed SVG `<mask>` + external `hero-backdrop.png` + `feColorMatrix` path (often fails cross-browser → all-white hero, unreadable white text). Restored solid `linear-gradient(90deg, --color-tw-surface-left, --color-tw-surface-right)`.
- `music-distribution/page.tsx`: restored `SectionWave` under hero for gradient→white transition.

## TW-2026-04-10-89 — Music Distribution: `hero-backdrop.png` as SVG wave mask

**Change**

- `MusicDistributionHero`: `hero-backdrop.png` drives the hero bottom shape via SVG `<mask>` — inverted luminance (`feColorMatrix`) so Figma black = brand gradient, white = true white (`bg-white` base layer matches `bg-white` below). Removed `SectionWave` between hero and intro to avoid double waves.
- `app/music-distribution/page.tsx`: dropped `SectionWave` import and usage.

## TW-2026-04-10-88 — Music Distribution hero: drop misused `hero-backdrop.png` overlay

**Change**

- `MusicDistributionHero`: removed full-bleed `hero-backdrop.png` layer (it is a black/white wave mask from Figma, not a texture; `opacity` + `mix-blend-soft-light` made the hero look pale and the PNG white not match site `bg-white`). Hero is solid brand gradient; white transition remains `SectionWave` on `music-distribution/page.tsx`.

## TW-2026-04-10-87 — Music Distribution: nav matches home; hero-to-white wave

**Change**

- `app/music-distribution/page.tsx`: removed root `bg-white` so `body` gradient shows through `nav-shell` / `navbar-curve.svg` like the home page (fixes flat white bar + hard cut under the header).
- Same file: `SectionWave` (`Vector 290.png`) between hero and white content for the same section transition pattern as home.
- `MusicDistributionHero`: `hero-backdrop.png` uses `object-top` so the export’s built-in bottom wave doesn’t stack awkwardly with the shared wave divider.

## TW-2026-04-10-86 — Music Distribution hero: brand gradient + texture

**Change**

- `MusicDistributionHero`: base layer uses site gradient `linear-gradient(90deg, --color-tw-surface-left, --color-tw-surface-right)`; `hero-backdrop.png` layered on top at 50% opacity with `mix-blend-soft-light` for depth.

## TW-2026-04-10-85 — Music Distribution: white below hero, gradient footer strip

**Change**

- `music-distribution/page.tsx`: removed `AboutPageBackground`; page root `bg-white`; content below hero in white wrapper; footer in brand gradient strip so light footer copy stays readable.
- Intro, release, worldwide, unlimited, FAQ, platforms: dark text / neutral borders / light cards for white background. FAQ: dropped `SectionWave`. Platforms: subtle border on logo rows.

## TW-2026-04-10-84 — Music Distribution hero matches Figma `0:24563`

**Change**

- `MusicDistributionHero`: `0:24563` layout — 470px min-height, full backdrop, 1000px row with image left (400px + 10px inset) and copy right (600px); Square Peg 92/82 title and 50/82 subtitle. Kicker + dashboard lines moved to new `MusicDistributionIntro` + `musicDistributionIntro` in `lib/music-distribution-content.ts`.

## TW-2026-04-10-83 — Music Distribution page from Figma `0:24561`

**Change**

- Added `app/music-distribution/page.tsx` (About background, header/footer, `CtaSection`). Copy in `lib/music-distribution-content.ts`.
- Components: `music-distribution-hero.tsx`, `music-distribution-sections.tsx` (release / worldwide / unlimited), `music-distribution-faq.tsx` (accordion + `SectionWave`), `music-distribution-platforms.tsx`.
- Assets via MCP `save_screenshots`: `hero-backdrop.png`, `hero-art.png`, `section-visual-1.png`, `platforms-row-1..4.png` under `public/figma/music-distribution/`.

## TW-2026-04-10-82 — Career apply: Send uses shared `Button`

**Change**

- `career-apply-form.tsx`: submit control uses `Button` from `components/ui/button` (variant `ghost` + Figma classes) instead of a raw `<button>`.

## TW-2026-04-10-81 — Career apply form `0:24262` + job cards link to `/about/career/apply`

**Change**

- Added `app/about/career/apply/page.tsx` and `components/career/career-apply-form.tsx` (client form, mailto submit). Hero PNGs from Figma `0:24265`, `0:24268` → `public/figma/career/apply-hero-*.png`. `?job=` pre-fills Role from `careerJobs`.
- `CareerJobCard`: whole card links to `careerApplyUrl(job.id)`; `lib/career-content.ts` adds `careerApplyPath`, role/catalog/service/find-us options.

## TW-2026-04-10-80 — `/about/career` page from Figma `0:24066`

**Change**

- Added `app/about/career/page.tsx` with `CareerPageSection` (hero + job cards), `lib/career-content.ts`, `components/career/career-page-section.tsx`, `career-job-card.tsx`. Hero PNGs exported from Figma (`0:24068`, `0:24071`) → `public/figma/career/hero-backdrop.png`, `hero-gradient.png`.
- Nav/footer/about CTA: Career link → `/about/career`; `next.config.ts` permanent redirect `/career` → `/about/career`.

## TW-2026-04-10-79 — Locations map: pin overlay `Frame 1000006593.png` (replaces sprite pins)

**Change**

- `AboutIndiaMap`: base `india-map.png` + absolute overlay `Frame%201000006593.png` (494×604, same aspect as map); removed per-marker `Group 1000006511.png` sprite and `pins` prop. `aboutLocations` no longer includes `mapPin` / `spriteIndex` / `pinLabel`.

## TW-2026-04-10-78 — Locations map: `india-map.png` + Figma pin sprite (`Group 1000006511.png`)

**Change**

- `AboutIndiaMap`: base image is `/figma/about/india-map.png` (dotted map); markers use `/figma/about/Group%201000006511.png` with per-pin clip regions (`SPRITE_REGIONS`) for the three diagonal pins; `spriteIndex` on each `aboutLocations` entry selects which pin graphic (0–2). Lucide `MapPin` and `india-map-shape` / invert blend removed for this section.

## TW-2026-04-10-77 — Locations map: separate pins on India silhouette (Chennai / Hyderabad / Mumbai)

**Change**

- Added `components/about/about-india-map.tsx`: base `india-map-shape.png` (987×1207) with `invert mix-blend-screen` for the gradient; Lucide `MapPin` markers at `%` positions; `mapPin` + `pinLabel` on each `aboutLocations` entry (tweak `leftPct` / `topPct` in `lib/about-content.ts` to fine-tune).
- Replaced single `locations-map-1869.png` composite in `AboutLocationsSection`.

## TW-2026-04-10-76 — Locations map: wrapper + layout dimensions so size caps apply

**Fix**

- Map: outer `max-w-[340px] sm:380 lg:420` wrapper; `Image` uses `493×603` props (was `987×1207`, which dominated layout). `w-full object-contain` inside wrapper.

## TW-2026-04-10-75 — Locations: `SectionWave` divider + smaller map

**Change**

- `AboutLocationsSection`: restored `<SectionWave />` above content; spacing `mt-8` / `md:mt-10` after divider.
- India map `max-w` reduced (`380` → `420` sm → `480` lg, vs. prior 640/720).

## TW-2026-04-10-74 — Locations section matches Figma `0:1869`

**Change**

- `AboutLocationsSection`: two-column layout (`grid`) — copy left `max-w-[397px]`, map right (`1fr`); “Locations” `80px` / `leading-[80px]` at `md`, left-aligned; `SectionWave` removed.
- Map asset: exported `0:1872` → `public/figma/about/locations-map-1869.png` (pins included); responsive `max-w` up to ~720px on large screens.
- Email links use `text-tw-teal` with hover underline.

## TW-2026-04-10-73 — Cultures CTA link uses brand green (`text-tw-teal`)

**Change**

- `AboutCulturesSection` job link: `text-[#13a89e]` → `text-tw-teal` (`--color-tw-teal` / `#15a79f`).

## TW-2026-04-10-72 — Culture section: standardized card image frame

**Change**

- `CultureCard`: fixed **287×399** media box (`max-w-[287px]`, `aspect-[287/399]`), `object-center` + `object-cover`, shared `sizes`; card and body copy use **287px** max width for alignment.

## TW-2026-04-10-71 — Culture cards: no border

**Change**

- `AboutCulturesSection` `CultureCard`: removed `border border-white/30`.

## TW-2026-04-10-70 — Culture cards: use `culture-bg-*.png` assets

**Change**

- `aboutCultureCards` image paths updated from `culture-*.png` to `culture-bg-*.png` in `public/figma/about/` so the exported card art loads.

## TW-2026-04-10-69 — Our Cultures section matches Figma `0:1782`

**Change**

- `AboutCulturesSection`: full-bleed background `public/figma/about/cultures-section-bg.png` (exported from node `0:1785`); content `max-w-[1000px]`; heading Square Peg `80px` / `leading-[80px]` at `md`, subtitle Poppins `20` / `leading-6` / `font-medium`; grid row 1 three cards (`gap-x-[30px]`), row 2 two cards centered; cards `max-w-[307px]`, `rounded-[20px]`, `border-white/30`, image `aspect-[287/399]` with title/body **below** image (centered, `45px`/`40px` title, `17px`/`25px` body); removed bottom gradient overlay and `SectionWave`.
- CTA: `17px` semibold, `25px` line-height; “Explore our ” white, “available job positions.” `#13a89e`.

## TW-2026-04-10-68 — Brand Assets section matches Figma `0:1731`

**Change**

- `AboutBrandSection`: left-aligned “Brand Assets” legend; fieldset `#1278bb`, `1px` white border, `20px` radius, `33px` / `40px` padding, inner `990px` max; logo in `11px` white chip (`18px` / `8px` padding); disclaimer centered `16px` / `20px`, “Click” link `#13a89e`; removed extra brochure pill and card drop shadow.
- `aboutBrandAssets`: dropped unused `brochureLabel`.

## TW-2026-04-10-67 — Site header logo: full wordmark `logo-header.png`

**Change**

- `SiteHeader` uses `public/figma/logo-header.png` (683×135) instead of `logo-header-chip.png`; nav grid first column widened to fit wordmark at `h-[48px]` / `md:h-[52px]`; `max-w-[1280px]` on the nav row.

## TW-2026-04-10-66 — About page background: `Background Icons About Page.png`; `blur.png` home-only

**Change**

- `/about-us`: added `AboutPageBackground` — fixed full-viewport `public/figma/about/Background Icons About Page.png` (`opacity-35` + `mix-blend-soft-light` over the body gradient).
- `AboutHero` no longer uses `/figma/exported/blur.png` or `about-hero-doodle-bg.png` (blur remains on `components/home/hero-section.tsx` only).
- Removed unused `SectionWave` import from `app/about-us/page.tsx`.

## TW-2026-04-10-65 — Language meter % from Figma `0:1544` geometry

**Change**

- `aboutLanguages` values recalculated from each row’s fill width ÷ 177.5px track (rounded): 89 / 80 / 89 / 83 / 89 / 89 / 72 / 84. Skills remain 95% (375.25 / 395 from `0:1402`); comment clarified.

## TW-2026-04-10-64 — Language Proficiency fieldset matches Figma `0:1544`

**Change**

- Added `components/about/about-language-proficiency-fieldset.tsx`: `#1278bb` card, `1px #fff` border, `20px` radius, `33px` / `10px` padding, inner `415px` max width; each row is a two-column grid (label | meter) with `16px` Poppins-style label and `10px` horizontal cell padding; track `#eeeeee`, fill `#13a89e`, `2px` bar height, `2px` radius, `20px` teal thumb at fill end (replacing stacked `ProfileCard` + white thumb).
- `about-profile-section` wires the new fieldset under the “Language Proficiency” heading.

## TW-2026-04-10-63 — About Clients: 3 + 2 row layout

**Change**

- `AboutProfileSection` Clients card: first row uses a three-column grid (Label, Artist, Content Creator); second row is a centered two-column grid (Songwriter, Publisher) instead of a single wrapped row.

## TW-2026-04-10-62 — About Skills fieldset matches Figma `0:1402`

**Change**

- Added `components/about/about-skills-fieldset.tsx`: `#1278bb` card, `1px #fff` border, `20px` radius, `33px` / `10px` padding, inner `415px` max width; progress bars `15px` tall, `2px` radius, track `#eeeeee`, fill `#13a89e`, no thumb; label `16px` / `17px` line-height; footer `16px` / `20px` with `13px` / `14px` vertical padding.
- Skill meter values set to **95** each to match Figma bar fill (~375/395).

## TW-2026-04-10-61 — Site header logo from Figma `0:1371`

**Change**

- Exported node `0:1371` (logo chip) to `public/figma/logo-header-chip.png` via MCP and wired `SiteHeader` + About hero to use it.
- Nav grid first column `227px` → `130px` to match asset width; logo displays at `h-[48px]` / `md:h-[52px]` for navbar alignment.

## TW-2026-04-10-60 — About hero: Figma `0:1368` layout + `0:1366` doodle background

**Change**

- Exported Figma image node `0:1366` (inside `0:1364`) to `public/figma/about/about-hero-doodle-bg.png` and layered it over `blur.png` with opacity + `mix-blend-soft-light` so it reads with the global body gradient.
- Rebuilt `AboutHero` to match frame `0:1368`: white 6px-rounded chip with `about-logo-header-exact.png`, left-aligned “Tunewave” / “Company Profile” (35px / 24px), `max-w-[1100px]` row with ~20px gap.

## TW-2026-04-10-59 — About hero background: stop using navbar screenshot asset

**Fix**

- Replaced `about-header.png` (a full nav-bar raster export) with `figma/exported/blur.png` in `components/about/about-hero.tsx`, matching the home hero. The old asset was stretched with `fill` + `object-cover`, producing oversized duplicated nav text and a broken visual stack behind real content.

## TW-2026-04-10-58 — Company (About Us) page from Figma `0:1358`

**Change**

- Added `/about-us` with hero, profile grid (summary, skills, hobbies, mission, clients, languages, colours), brand assets, cultures, locations, and shared contact CTA + footer.
- Centralized copy and metrics in `lib/about-content.ts`; section UI in `components/about/*`.
- Footer “About” column now uses deep links (`#brand-assets`, `#cultures`, `#locations`) plus `/career` and `/blog`.
- Mission block includes narrative copy (Figma frame was an empty placeholder rectangle).

**Assets**

- Reused existing exports under `public/figma/about/` (hero, hobbies, cultures, map, logo, client icon).

## TW-2026-04-10-57 — Footer social glyph fill fixed for visibility

**Fix**

- Updated footer social icon `<path>` fills in `components/site/site-footer.tsx` from `currentColor` to explicit `#1379bb`.
- This resolves blank-looking social circles where glyphs were not painting reliably.

## TW-2026-04-10-56 — Footer social glyphs switched to exact MCP-exported vectors

**Change**

- Pulled exact icon vector geometry from Figma node `0:1228` (via MCP vector exports) and updated `components/site/site-footer.tsx` to use those precise path definitions.
- Updated footer social set to mirror extracted glyph sequence, including the envelope/mail icon for the final button.

## TW-2026-04-10-55 — Footer icons forced visible with explicit SVG sizing

**Fix**

- Updated `components/site/site-footer.tsx` social icon SVGs to use explicit `width`/`height` attributes (`25x25`) instead of utility-only sizing.
- This ensures icon glyphs render reliably inside the circular footer buttons across environments.

## TW-2026-04-10-54 — Footer social icons added to match Figma node `0:1228`

**Change**

- Updated `components/site/site-footer.tsx` social links from text abbreviations (`f`, `ig`, `yt`, etc.) to icon buttons.
- Added 5 circular social icon buttons (`50x50`) with white background and blue glyph color (`#1379bb`) to mirror Figma styling.
- Preserved existing social labels/accessibility via `aria-label`.

## TW-2026-04-10-53 — Corrected contact CTA border alignment

**Fix**

- Updated `components/site/site-cta-button.tsx` (`contact` variant) border placement to center from the button midpoint and apply the intended `x=-3` offset consistently.
- This fixes the visual border misalignment in the Contact US CTA.

## TW-2026-04-10-52 — Contact CTA rebuilt from Figma node `0:1123` using shared button component

**Change**

- Reworked `components/home/cta-section.tsx` structure to match node `0:1123` layout:
  - white rounded container (`1100x127` target footprint)
  - left and right decorative assets (`cta-left.png`, `cta-right.png`)
  - body copy typography aligned to `Poppins 17 / 25`.
- Replaced ad-hoc CTA link button with reusable `SiteCtaButton`.
- Extended `components/site/site-cta-button.tsx` with a new `contact` variant to match the Figma CTA geometry/colors while staying within the shared button component architecture.

## TW-2026-04-10-51 — Emphasized center partner logo size

**Change**

- Updated `components/home/partners-section.tsx` to render the middle partner logo (`index === 1`) larger than side logos.
- Side logos keep previous sizing, while center logo now uses increased max width and intrinsic dimensions for stronger visual emphasis.

## TW-2026-04-10-50 — Fixed platforms marquee stacking with runtime swiper

**Fix**

- Replaced the previous CSS-only marquee track implementation in `components/home/platforms-section.tsx` with `react-fast-marquee` for reliable infinite horizontal movement.
- Added `react-fast-marquee` dependency and set row direction alternation (`left`/`right`) with `autoFill` for seamless looping.
- Verified in browser that logos now move horizontally instead of stacking vertically.

## TW-2026-04-10-49 — Platforms logos now infinite horizontal marquee

**Change**

- Converted `Music Distribution Platforms` rows into seamless looping marquees in `components/home/platforms-section.tsx` by duplicating each row payload and animating the track.
- Added alternating direction per row for visual depth.
- Added marquee styles in `app/globals.css`:
  - `.platform-marquee`
  - `.platform-marquee__track`
  - `.platform-marquee__track--reverse`
  - `@keyframes platform-marquee-scroll`
- Preserved edge-fade behavior and added `prefers-reduced-motion` fallback to disable animation when requested by user system settings.

## TW-2026-04-10-48 — Added top margin above section title blocks

**Change**

- Increased vertical breathing room above section titles by adding top margin to heading wrappers in:
  - `components/home/services-section.tsx`
  - `components/home/why-section.tsx`
  - `components/home/platforms-section.tsx`
  - `components/home/partners-section.tsx`
  - `components/home/faq-section.tsx`
- Applied consistent spacing values: `mt-8` (mobile) and `md:mt-12` (desktop).

## TW-2026-04-10-47 — Removed duplicate section wave renderings

**Fix**

- Cleaned `app/page.tsx` by removing page-level `<SectionWave />` insertions between sections.
- Wave dividers continue to render from each section component itself, resulting in a single `Vector 290` divider per transition.

## TW-2026-04-10-46 — Added edge-fade effect to platform logo rows

**Change**

- Added reusable `.platform-row-fade` mask style in `app/globals.css` using horizontal gradient alpha falloff.
- Applied `.platform-row-fade` to each logo row in `components/home/platforms-section.tsx`.
- This reproduces the Figma behavior where logos at the left/right edges appear subtly faded.

## TW-2026-04-10-45 — Platforms section matched to Figma node `0:835`

**Change**

- Updated `components/home/platforms-section.tsx` layout/typography to better mirror node `0:835`:
  - wider container sizing (`1400` outer / `1300` logo region)
  - heading scale updated to `Square Peg 80` on desktop
  - rows normalized to logo size `136x43` with 6-column distribution on desktop.
- Expanded `lib/home-content.ts` platform data from 15 to 24 logos in a `4 x 6` structure based on Figma row composition.
- Reused existing assets from `public/figma` and `public/figma/exported` for additional platforms (for example: NetEase Cloud Music, LINE Music, Twitch, Peloton, adaptr, imusica, SoundTrack Your Brand).

## TW-2026-04-10-44 — Increased Why section point heading size

**Change**

- Updated the 6 point headings in `components/home/why-section.tsx` from `text-sm` to `text-base` for improved emphasis while preserving existing layout.

## TW-2026-04-10-43 — Why section points rendered without cards

**Change**

- Updated `components/home/why-section.tsx` to remove glass/card styling from the 6 feature points.
- Removed border, background fill, blur, and card padding so the points now render as plain text blocks in the existing two-column layout.

## TW-2026-04-10-42 — What we do card internals aligned to MCP coordinates

**Change**

- Refined `components/home/service-card.tsx` to use per-card coordinate-driven placement from Figma MCP:
  - artwork vertical offset is now data-driven (`imageTop`)
  - title width is now data-driven (`titleWidth`)
  - arrow x-position is now data-driven (`arrowLeft`)
- Added these per-card styling fields in `lib/home-content.ts` based on node-level values from Figma (`0:1162` family), so each card matches the reference component placement more closely.

## TW-2026-04-10-41 — What we do cards aligned to Figma node `0:1146`

**Change**

- Reworked `components/home/services-section.tsx` layout and typography to match Figma structure:
  - section spacing aligned to `top 150 / bottom 80`
  - heading set to `Square Peg 80`
  - subtitle set to `Poppins 24 Medium`
  - cards arranged in `2 / 3 / 2` centered rows within a `1300px` container.
- Rebuilt `components/home/service-card.tsx` card geometry to Figma dimensions:
  - card frame `393x308`
  - white face `387x295` with `18px` radius
  - offset color backing layer at `x=6, y=13` with `22px` radius
  - title style set to `Poppins 24 SemiBold`.
- Added service tone mapping in `lib/home-content.ts` so `Music Promotion` uses the alternate green backing color (`#15a79f`) as in the Figma reference.

## TW-2026-04-10-40 — Removed duplicated divider below hero

**Fix**

- Updated `app/page.tsx` to remove the first `<SectionWave />` directly under `<HeroSection />`.
- This removes the duplicated lower divider line at the hero-to-services transition, keeping a single separator between sections.

## TW-2026-04-10-39 — Section separators switched to provided Vector 290 asset

**Change**

- Updated shared section divider component `components/home/section-wave.tsx` to use the user-provided image:
  - from `/figma/section-divider.svg`
  - to `/figma/Vector 290.png`
- Since homepage section breaks already reuse `<SectionWave />` in `app/page.tsx`, the new divider now appears consistently between sections site-wide.

## TW-2026-04-10-38 — CTA hover interaction + pointer cursor added

**Change**

- Updated shared CTA behavior so both hero and login button variants show interactive hover affordance.
- `components/site/site-cta-button.tsx`:
  - added `cursor-pointer` to both `hero` and `nav` variant button classes.
  - added subtle hero hover lift (`group-hover:-translate-y-0.5`) with transition.
- `app/globals.css`:
  - added `cursor: pointer` and hover transitions to `.nav-cta` layers (`> span`, `::before`, `::after`).
  - added hover lift (`translateY(-2px)`) and slight fill dim (`brightness(0.96)`) for nav/login CTA.

## TW-2026-04-10-37 — Login CTA border thickness matched to hero Apply button

**Change**

- Updated `app/globals.css` `.nav-cta::after` border width from `1px` to `3px`.
- This aligns the login CTA outline thickness with the hero `SiteCtaButton` (`variant="hero"`) border thickness.

## TW-2026-04-10-36 — Hero CTA outline moved in front of fill

**Change**

- Updated hero CTA border layer stacking in `components/site/site-cta-button.tsx`:
  - border span now uses `z-[2]` while white surface remains `z-[1]`.
- This places the outline visually ahead of the white button fill as requested.

## TW-2026-04-10-35 — Hero CTA outline further thickened

**Change**

- Increased hero CTA border stroke in `components/site/site-cta-button.tsx` from `2px` to `3px` (`border-[3px]`) for a clearly broader outline.

## TW-2026-04-10-34 — Hero CTA border thickness increased

**Change**

- Updated `components/site/site-cta-button.tsx` hero variant border layer from `border` to `border-2`.
- This makes the Apply button outline visibly thicker while keeping existing offset and radius geometry.

## TW-2026-04-10-33 — Hero CTA rendering reliability fix

**Fix**

- Updated `SiteCtaButton` hero variant in `components/site/site-cta-button.tsx` to render full button UI with Tailwind utility classes + inline style values.
- Removed dependency on external `.hero-cta*` CSS hooks for the hero variant to avoid fallback-to-plain-text rendering.
- Hero CTA now guarantees:
  - white fill (`fillColor`),
  - centered label placement,
  - visible offset border (`borderColor`),
  while still using the shared `Button` component.

## TW-2026-04-10-32 — Fix client directive parse error in CTA component

**Fix**

- Corrected invalid escaped client directive in `components/site/site-cta-button.tsx`:
  - from `\"use client\";`
  - to `"use client";`
- This resolves the Next.js/Turbopack `Unterminated string constant` build error.

## TW-2026-04-10-31 — CTA now built on UI Button component

**Change**

- Refactored `components/site/site-cta-button.tsx` to use the shared `Button` UI component internally (for both `nav` and `hero` variants).
- Converted CTA navigation to client-side button actions using `useRouter().push(href)`.
- Preserved existing visual styling by keeping variant-specific wrapper classes and CSS variable-driven colors.

## TW-2026-04-10-30 — Fixed hero CTA text alignment and white fill

**Fix**

- Added `variant` support to `SiteCtaButton` (`nav` | `hero`) in `components/site/site-cta-button.tsx`.
- Implemented a dedicated hero CTA structure (`hero-cta`) to match node `0:738` geometry exactly:
  - outer slot `200x61` with top inset `10`
  - surface `200x50` with centered text
  - border layer offset `x=-3`, `y=5`
- Added hero CTA styles in `app/globals.css`:
  - `.hero-cta`, `.hero-cta__surface`, `.hero-cta__border`
- Updated hero usage in `components/home/hero-section.tsx` to `variant="hero"` so text placement is centered and fill color renders white reliably.

## TW-2026-04-10-29 — Hero Apply button switched to reusable CTA component

**Change**

- Replaced inline hero CTA markup in `components/home/hero-section.tsx` with reusable `SiteCtaButton`.
- Applied white fill per request:
  - `fillColor="#ffffff"`
- Kept border/text colors aligned with current hero CTA parity for readability:
  - `borderColor="#1379bb"`
  - `textColor="#13a89e"`
- Preserved hero CTA sizing (`200x61`) via `className`.

## TW-2026-04-10-28 — Nav login CTA extracted as reusable component

**Change**

- Added reusable component `components/site/site-cta-button.tsx`:
  - props: `href`, `label`, `className`
  - optional color overrides: `fillColor`, `borderColor`, `textColor`
- Updated `components/site/site-header.tsx` to use `<SiteCtaButton />` for the nav login CTA.
- Updated `app/globals.css` `.nav-cta` styles to support CSS variable overrides:
  - `--nav-cta-fill`
  - `--nav-cta-border`
  - `--nav-cta-text`
- Preserved existing default visual parity for current header login button.

## TW-2026-04-10-27 — Hero CTA rebuilt from exact Figma node `0:738`

**Source (Figma MCP)**

- `get_node(0:738)`:
  - outer container `200x61` with top padding `10`
  - main pill: `200x50`, corner radius `50`, fill `#ffffff`
  - border layer: `200x50` at offset `x=-3`, `y=5`, radius `25`, stroke `#1379bb`
  - text: `"Apply Now!"`, `Poppins 20 SemiBold`, line-height `50`

**Change**

- Reimplemented hero button in `components/home/hero-section.tsx` with layered structure matching node `0:738`:
  - outer slot dimensions and vertical inset (`pt-[10px]`)
  - white rounded pill text surface
  - offset blue border overlay layer
- Updated CTA text sizing/weight to `20px` semibold and centered with `50px` line-height.

## TW-2026-04-10-26 — Hero “Apply Now” CTA resized/styled to Figma metrics

**Source (Figma MCP)**

- `search_nodes(nodeId: 0:650, query: "Apply")` located CTA text instance `I0:1301;569:38064`.
- `get_node(0:1301)` reports button instance geometry/padding:
  - frame `136x46`
  - padding `top/bottom: 13`, `left/right: 20`
  - text style: `Poppins 17 Regular`, white.

**Change**

- Updated hero CTA in `components/home/hero-section.tsx` to align with the above:
  - `h-[46px]`, `min-w-[136px]`
  - `px-5` and `py-[13px]`
  - `text-[17px] font-normal leading-5`
- Styled with the established Figma CTA palette used across the homepage:
  - fill `#13a89e`
  - border `1px #1178bb`
  - removed heavy shadow (`shadow-none`) for flatter Figma look.

## TW-2026-04-10-25 — Hero lowered further + typography synced to Figma via MCP

**Source (Figma MCP)**

- `get_node(0:703)`:
  - Square Peg, `92px`, line-height `82px`, white.
- `get_node(0:733)`:
  - Poppins Regular, `30px`, line-height `40px`, white.
- `get_node(0:737)`:
  - Poppins Regular, `17px`, line-height `25px`, white.

**Change**

- Increased hero top spacing in `components/home/hero-section.tsx`:
  - `pt-16`, `md:pt-20` (to place the three figures lower on the globe).
- Updated hero typography to match Figma:
  - H1 desktop `md:text-[92px] md:leading-[82px]`
  - Subheading `md:text-[30px] md:leading-[40px]` with regular weight
  - Body copy `text-[17px] leading-[25px]` regular and white

## TW-2026-04-10-24 — Hero top spacing adjusted for globe alignment

**Change**

- Increased hero section top padding in `components/home/hero-section.tsx`:
  - from `pt-4` to `pt-12`
  - added `md:pt-16`
- This shifts the hero stack down so the three artist figures sit on the globe area more closely to the Figma composition.

## TW-2026-04-10-23 — Hero background switched to Figma blur export

**Change**

- Updated `components/home/hero-section.tsx` to use `public/figma/exported/blur.png` as the hero background image layer.
- Removed generated gradient/grid overlays so the hero uses the supplied Figma-derived background asset directly.
- Background image uses `next/image` with `fill`, `object-cover`, and `object-top` for section-level visual alignment.

## TW-2026-04-10-21 — Nav Login CTA aligned to Figma node `0:1352`

**Source**

- figma-mcp-go `get_node` on `0:1352` and nested `0:1357`.
- Key values extracted:
  - outer slot `216x62`
  - CTA visual area `150x50`
  - fill layer `150x40` at `y=10`, fill `#13a89e`, radius `50`
  - border layer `150x40` at `x=-3`, `y=6`, stroke `#1178bb`, radius `25`
  - text `Poppins 17 SemiBold`, white, line-height `40`.

**Change**

- Updated `components/site/site-header.tsx` CTA markup to include `<span>` wrapper for precise text layer control.
- Reworked `.nav-cta` in `app/globals.css` to replicate Figma layered geometry:
  - `::before` = fill layer
  - `::after` = offset border layer
  - `span` = text layer with exact 40px line-height block.

## TW-2026-04-10-20 — `nav-shell` switched to direct background with max width

**Change**

- Updated `app/globals.css` `.nav-shell` to match requested pattern:
  - direct `background-image: url("/figma/navbar-curve.svg")`
  - `background-repeat: no-repeat`
  - `background-position: bottom`
  - `background-size: 100% 50px`
  - `width: 100%`
  - `padding-bottom: 40px`
- Added centered max-width behavior:
  - `max-width: 1440px`
  - `margin-inline: auto`
- Removed previous full-bleed pseudo-element curve layer.

## TW-2026-04-10-19 — Header curve full-bleed background layer

**Fix**

- Reworked header curve rendering in `app/globals.css`:
  - moved curve image from `.nav-shell` background to `.nav-shell::after`.
  - pseudo-element is viewport-wide (`width: 100vw`) and centered with `left: 50%` + `translateX(-50%)`.
  - set explicit curve layer height (`52px`) and matching shell bottom padding to keep layout stable.
- This prevents the curve from appearing constrained and forces full-width rendering under the header.

## TW-2026-04-10-18 — Root cause fix for selected nav text color

**Root cause**

- Generic `.nav-pill:link/:visited/:active` black `!important` rule was overriding selected color.
- Dropdown triggers also had hardcoded `text-black` utility classes.

**Fix**

- Removed generic black `!important` link-state rule from `.nav-pill`.
- Added black `!important` only for idle link states:
  - `.nav-pill--idle:link`, `.nav-pill--idle:visited`, `.nav-pill--idle:active`.
- Kept selected link states pinned to `#1178BB !important`.
- Removed `text-black` overrides from dropdown nav triggers in `components/site/site-header.tsx`.

## TW-2026-04-10-17 — Active nav `:link` specificity fix

**Fix**

- Added explicit selected-link selectors in `app/globals.css` so active state always wins over generic link rules:
  - `.nav-pill--active:link`
  - `.nav-pill--active:visited`
  - `.nav-pill--active:active`
  - `.nav-pill--active:hover`
- All set to `color: #1178bb !important`.

## TW-2026-04-10-16 — Prevent nav text color inheritance

**Fix**

- Strengthened navbar text color rules in `app/globals.css` to avoid inheriting white from global `a { color: inherit; }`:
  - `.nav-pill`, `.nav-pill:link`, `.nav-pill:visited`, `.nav-pill:active` now use `!important`.
  - Hover and selected text colors also use `!important` (`#1178BB`).

## TW-2026-04-10-15 — Active navbar text color set to `#1178BB`

**Change**

- Updated `app/globals.css` active nav item style:
  - `.nav-pill--active { color: #1178bb; }`
- Kept transparent active background and SVG ring styling unchanged.

## TW-2026-04-10-14 — Remove inline Login nav item and force explicit nav link colors

**Change**

- Removed the extra inline `Login` item beside `About` in `components/site/site-header.tsx`.
- Updated `app/globals.css` so nav pill link color is explicit and not inherited:
  - `.nav-pill:link`, `.nav-pill:visited`, `.nav-pill:active` all set to `#000000`.

## TW-2026-04-10-13 — Nav hover text color only

**Change**

- Updated `app/globals.css` hover behavior for non-active nav pills:
  - Hover text color is now `#1178BB`.
  - Hover background remains transparent (no fill).

## TW-2026-04-10-12 — Active pill transparent with black text

**Change**

- Updated `public/figma/nav-selected-sketch.svg` from fill-shape to stroke-only ring:
  - `fill="none"`
  - gradient `stroke` with `stroke-width="2"` and round joins/caps.
- Updated `app/globals.css` active nav state:
  - `.nav-pill--active` background is now `transparent`.
  - Active text remains `#000000`.

## TW-2026-04-10-11 — Active nav pill uses Figma sketch SVG

**Source**

- User-provided Figma-selected ring SVG (95x48, gradient `#1178BB` -> `#15A79F`).

**Change**

- Added `public/figma/nav-selected-sketch.svg`.
- Replaced plain active border in `app/globals.css` with SVG-based active ring:
  - `.nav-pill--active::after` renders the sketch as `background-image`.
  - `background-size: 100% 100%` so each selected item scales with label width while preserving the 48px visual height target.
- Kept active fill/background and typography intact from prior header parity pass.

## TW-2026-04-10-10 — Figma gradient and typography token alignment

**Source**

- figma-mcp-go: `get_node` on `0:681` (homepage content frame), `0:703`, `0:733`, `0:737`.
- MCP extracted text styles:
  - `0:703`: Square Peg, 92px, white.
  - `0:733`: Poppins, 30px, white.
  - `0:737`: Poppins, 17px, line-height 25px, white.
- MCP extracted key fills/strokes used across homepage content: `#1379bb`, `#15a79f`, `#13a89e`, `#ffffff`.

**Change**

- Added `Square Peg` font in `app/layout.tsx` and exposed via `--font-square-peg`.
- Added `--font-display` and `.figma-display` helper in `app/globals.css`.
- Aligned surface gradient tokens to MCP colors:
  - `--color-tw-surface-left: #1379bb`
  - `--color-tw-surface-right: #15a79f`
- Updated hero backdrop to use tokenized linear gradient.
- Updated script-style section headings to use `.figma-display` across hero/services/why/platforms/partners/faq.

**Verification**

- Pending local visual pass requested by user for final parity confirmation.

## TW-2026-04-10-09 — Header background uses `navbar-curve.svg`

**Change**

- Replaced separate curve `<Image>` layer in `components/site/site-header.tsx` with a true CSS background on `.nav-shell`.
- `.nav-shell` now uses:
  - `background-image: url("/figma/navbar-curve.svg")`
  - `background-position: center bottom`
  - `background-size: 100% 50px`
  - `background-repeat: no-repeat`
  - `padding-bottom: 40px` to preserve the curve area.

**Verification**

- `pnpm build` and `pnpm lint` pass.

## TW-2026-04-10-06 — Navbar background set to white

**Change**

- Updated `.nav-shell` to a **white** background (`#ffffff`) with subtle separators.
- Switched nav text/icons and outline pills to dark (`#111827`) so contrast remains clear on white.
- Updated dropdown trigger label/chevron classes in `components/site/site-header.tsx` to dark text.

**Verification**

- `pnpm build` and `pnpm lint` pass.

## TW-2026-04-10-07 — Header matches Figma `0:1312` (HomePage header)

**Source**

- figma-mcp-go: `get_node` on `0:1312` (Frame 1000006570)

**Change**

- Home active pill: `#d9d9d9` fill + `#1178bb` stroke.
- Added right-side CTA button: 150×40, fill `#13a89e`, stroke `#1178bb`, text `#ffffff` 17 Semibold (`.nav-cta`).
- Kept base header background `#ffffff` and nav text black per Figma.

**Verification**

- `pnpm build` and `pnpm lint` pass.

## TW-2026-04-10-08 — Node `0:1312` structural parity pass

**Change**

- Header layout aligned to frame dimensions from MCP:
  - outer row `max-w-[1265px]`, top offset `36px`
  - columns `227px | 780px | 216px` (logo / nav / CTA)
- Center nav now mirrors `0:1330` list structure:
  - Home active pill (`92x46` visual target)
  - What We Do, About, and plain Login item in nav row
- Right CTA isolated to the right frame (`0:1352`) as the only element in that slot.
- Removed logo drop-shadow to match the flat Figma header rendering.

**Verification**

- `pnpm build` and `pnpm lint` pass.

## TW-2026-04-10-05 — Navbar layout + reliable white strokes

**Fixes**

- **Centered nav**: `nav` uses `grid` with `sm:grid-cols-[auto_1fr_auto]` so the link group is centered between logo and Login (flex-1 alone skewed the group when logo/login widths differed).
- **Pill borders**: `.nav-pill--active` / `.nav-login` use explicit `border: 2px solid #ffffff` so base `border-border` on `*` cannot mute outlines.
- **Logo**: `drop-shadow` on header mark for readability on the gradient.
- **Dropdown triggers**: `text-white` added so menu labels stay white on the gradient.

## TW-2026-04-10-04 — Navbar matches user screenshot (gradient + white outline pills)

**Change**

- Restored **gradient** `.nav-shell`, **white** link labels, **active** state = **2px white border** pill (not gray fill), **Login** = same outline treatment; dropdown triggers no longer use `border-0` so pill borders apply. Documented in `lib/figma-home-inventory.md` that composed homepage / screenshot supersedes isolated component nodes when they differ.

## TW-2026-04-10-03 — Navbar from Figma MCP (`0:1330` Nav)

**Source**

- `get_node` on **`0:1330` "Nav"**: labels `#000000` Poppins 18 Regular; Home selection = **`#d9d9d9`** fill (Ellipse 1545); Login instance **`0:1351`** — padding 15×20px, 18 Regular, `#000000` (no stroke on node).

**Implemented**

- `app/globals.css`: `.nav-shell` **white** bar + hairline shadow; `.nav-pill` black 18px; `.nav-pill--active` **#d9d9d9** + medium weight; `.nav-login` matches Component 8 padding (rounded-lg hit target, hover fill).
- `components/site/site-header.tsx`: chevrons forced black to match Figma text color.

**Verification**

- `pnpm build` / `pnpm lint` pass.

## TW-2026-04-10-02 — Navbar: strip background, pill selection, Login

**Implemented**

- `app/globals.css` `@layer components`: `.nav-strip` (gradient bar + light top highlight / shadow), `.nav-pill` / `.nav-pill--idle` / `.nav-pill--active` (rounded-full selected ring via inset box-shadow + fill), `.nav-login` (rounded-full white 2px border, transparent fill, hover fill).
- `components/site/site-header.tsx`: `usePathname()` so Home and dropdown groups get **active** pill when `pathname` matches; Login uses `.nav-login` (removed generic `buttonVariants` outline).

**Verification**

- `pnpm build` and `pnpm lint` pass.

## TW-2026-04-10-01 — App Router foundation + homepage (Figma `0:650`)

**Implemented**

- `app/layout.tsx` with Poppins (`next/font/google`), site metadata, and `app/globals.css` (Tailwind v4, shadcn/tw-animate, Tunewave gradient body + token colors preserved alongside shadcn `:root` variables).
- shadcn/ui (base-nova): Button, DropdownMenu, Accordion; `lib/utils.ts` + `components.json`.
- Homepage composed from `components/site/` (header with dropdowns, footer) and `components/home/` (hero, services, why, platforms, partners, FAQ, CTA). Content centralized in `lib/home-content.ts`.
- Figma inventory notes: `lib/figma-home-inventory.md` (Poppins, teal menu border `#13a89e`, link blue `#3165d6`).

**Verification**

- `pnpm build` and `pnpm lint` pass.
- Manual visual parity: compare localhost to `UI-SS/HomePage.jpg` / Figma screenshots at 1440 / 768 / 390 as follow-up in browser.

**Intentional deviations**

- Social/footer “placeholder” links still point to `#home` where no URLs exist.
- Some routes linked from nav (`/music-promotion`, `/analytics-reporting`, etc.) are not yet implemented as pages.
