# Homepage Figma inventory — file `XUmkcq5wEiMXPb3rY5Mfbt`, node `0:650`

`get_node` on `0:650` returns a large artboard; key extracted facts:

- **Nav bar (shipped homepage)**: **Gradient** strip (`--color-tw-surface-left` → `--color-tw-surface-right`), **white** nav text, **Home** selected + **Login** = **white 2px outline** pill (`rounded-full`), transparent fill. (Isolated component node `0:1330` in the file can show a light variant; **composed homepage / screenshot** is the visual source of truth for the live site.)
- **Typography**: Primary UI text uses **Poppins** Regular (e.g. nav/dropdown 16–18px; link color in menu `#3165d6`).
- **Nav dropdown “What We Do”** (nested instances include `0:653` trigger, list `0:654`, items `0:656`–`0:668`): Music Distribution, Rights Management, Music Promotion, Analytics & Reporting, Music Publishing, Music Investment, CMS Services (label in export may read “MCN Services” — site copy uses **CMS Services**).
- **Component mapping** (code):

| Area | Component file |
|------|------------------|
| Header + nav + wave | `components/site/site-header.tsx` |
| Hero | `components/home/hero-section.tsx` |
| What we do / services | `components/home/services-section.tsx`, `service-card.tsx` |
| Why Tunewave | `components/home/why-section.tsx` |
| Platforms | `components/home/platforms-section.tsx` |
| Partners | `components/home/partners-section.tsx` |
| FAQ | `components/home/faq-section.tsx` |
| CTA | `components/home/cta-section.tsx` |
| Footer | `components/site/site-footer.tsx` |

- **Assets**: Raster paths under `public/figma/` per `lib/home-content.ts`.
