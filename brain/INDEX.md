# Tunewave website — knowledge index

1. [CHANGELOG.md](./CHANGELOG.md) — implementation log and deviations

2. Shared marketing primitives (2026-04): `components/site/service-hero.tsx` (470px service heroes), `components/site/related-faq-section.tsx` (white-page Related FAQ accordion).

3. **Responsive (2026-04):** Header uses mobile menu below `xl`; `body` uses `overflow-x-hidden`; home marketing headings scale down on small screens; service cards are width-fluid within `max-w-[393px]`.

4. **Motion (2026-04):** `app/template.tsx` + `.tw-site-page-enter` in `globals.css`; mobile sheet/fullscreen overlays use CSS transitions; `.tw-ease-brand` easing utility.
5. **Framer Motion rollout (2026-04):** `components/site/motion-effects.tsx` (`RevealSection`, `ParallaxY`), hero/service hero parallax, section reveal wrappers across all routes.

5. **Footer links (2026-04):** `components/site/site-footer.tsx` now points all footer entries to valid routes/anchors; `app/blog/page.tsx` added for About > Blog.

