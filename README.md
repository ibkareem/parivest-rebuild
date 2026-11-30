# PariVest website rebuild

A mobile-first App Router rebuild for PariVest Technologies Limited. It uses Next.js 16, TypeScript strict mode, Tailwind CSS v4 tokens, `next/font`, `next/image`, native accessible disclosures and consent-gated third-party scripts.

> **Important launch note:** This project is a production-oriented frontend foundation, not legal or regulatory approval. The content is grounded in the uploaded legacy source and the publicly visible PariVest site as reviewed on 29 November 2026. Verify every current product term, rate, company/licence statement, custody statement, insurance reference, privacy statement, app-store listing and logo permission before going live.

## Run locally

Requirements: Node.js 20.9 or newer.

```bash
npm install
cp .env.example .env.local
npm run dev
```

Production checks:

```bash
npm run typecheck
npm run lint
npm run build
npm run start
```

The project uses Next.js 16.4.6 as the current stable line when this package was prepared. Next.js 16 is Active LTS; Next.js 15 is Maintenance LTS. Tailwind v4 follows the official PostCSS plugin setup. See the official [Next.js support policy](https://nextjs.org/support-policy) and [Tailwind + Next.js installation guide](https://tailwindcss.com/docs/installation/framework-guides/nextjs).

---

## A. Performance plan

The numeric targets below are **release acceptance targets**, not a Lighthouse result claimed by this source bundle. Run Lighthouse against the deployed production build on the requested Moto G4 / Slow 4G profile and record the actual scores before launch.

| Target | Implementation strategy |
|---|---|
| Lighthouse mobile performance ≥95 | Server-rendered App Router pages, minimal client islands, no component library, no animation framework and no carousel. Verify production with Lighthouse CI and regressions on each release. |
| LCP <2.0s on 4G | The homepage hero is a local 29 KB WebP, has explicit intrinsic dimensions, uses `priority`, and declares responsive `sizes`. The hero is server-rendered; no third-party code is needed to paint it. |
| CLS <0.05 | `next/font` self-hosts font assets with swap and fallback metrics; images have intrinsic dimensions; cards reserve space; cookie consent appears only after hydration as an overlay and does not push page content. |
| INP <200ms | No animation library, no scroll-driven JS, no carousel, no client-rendered product catalogue and no large form framework. Client components are limited to menu/theme/consent/analytics. Measure with field data after release. |
| First-load JS <180 KB gzipped | Static pages/components render on the server. The client bundle is restricted to stateful navigation, theme and consent. Lucide icons tree-shake per import. Third-party tags are absent until consent. Check bundle analyzer before release. |
| Font payload <120 KB | Inter and Manrope are loaded with `next/font/google`, Latin subset and swap. Next downloads the selected font files at build time and serves them from the app origin. Verify generated subsets and total WOFF2 payload in the production build. |
| AVIF/WebP image delivery | `next/image` is used for the hero image; the source is a locally generated WebP. `next.config.ts` prefers AVIF then WebP. Add approved local photography with intrinsic dimensions and `sizes` rather than remote hotlinks. |
| No layout shift from third parties | Analytics and marketing scripts are not mounted before consent. Tawk is `lazyOnload`; consent banner is fixed-position and never reserves document flow. No ad slots are included. |
| Third-party scripts do not block rendering | GA4 / GTM and marketing tags are mounted only after the relevant consent category, using `afterInteractive`; Tawk uses `lazyOnload`. Leave IDs blank until the company approves vendors and categories. |

### Performance verification before release

1. Run `npm run build` and serve via `npm run start`; do not use dev-mode Lighthouse scores.
2. Run Lighthouse on the homepage and product page at 375 px / Moto G4 / Slow 4G, with cache disabled for the cold run.
3. Record LCP, CLS, INP/TBT, total transferred bytes, JS gzip bytes and font bytes.
4. Inspect the hero `sizes` behaviour and generated AVIF/WebP response in the network panel.
5. Add Lighthouse CI thresholds and a bundle-size check to CI. The 95 score is a target to prove with measurements, not a promise made from source inspection alone.

## B. Sitemap and content outline

There are seven top-level navigation groups. Legal pages are children of Help; Download is a CTA destination rather than a competing navigation item.

| Top-level page | Route | Content outline and reason |
|---|---|---|
| Home | `/` | Product proposition, four product routes, 3-step journey, trust explanation, real customer quote excerpts, FAQs and app CTA. The home page answers what PariVest is and what the next step is. |
| Products | `/products` | Separate cards for FI UK Real Estate, Fixed Income NGN, Flexi-Save and Target Saver, plus term/risk notes. A dedicated page is needed because investment and savings have different liquidity and currency characteristics. |
| How it works | `/how-it-works` | Account creation, KYC, product review, wallet funding and plan tracking. Reduces uncertainty before download. |
| About | `/about` | Company description and the company identifiers currently published by PariVest. Provides a clear legal-entity reference without pretending company registration equals investment authorisation. |
| Trust & Security | `/security` | Current published fund-holding and registration statements, risk information, data-security wording and due-diligence prompts. Separates verifiable facts from claims needing documentation. |
| Help | `/faq`, `/contact`, `/legal/privacy`, `/legal/terms`, `/legal/cookies` | Self-service answers, support contact routes and distinct legal documents. Legal content is flagged for counsel review rather than presented as approved legal advice. |
| Download | `/download` | Direct iOS / Android links and the existing smart-link. The mobile CTA is prominent but not duplicated in every viewport. |

## C. Design system

### Tokens

`app/globals.css` defines the Tailwind v4 `@theme` layer and semantic CSS variables. Light and dark themes swap the same semantic tokens through `html[data-theme]`.

| Token | Light | Dark |
|---|---|---|
| Primary / hover | PariVest green `#40BE37` / `#2F9E2A` | Soft green `#75D66B` / `#91E388` |
| Surface | `#FFFFFF` | `#101A17` |
| Surface alt | `#F4F7F0` | `#17241E` |
| Text | `#10231B` | `#EDF5EF` |
| Muted | `#5A6C62` | `#A9B9AD` |
| Border | `#DCE5DC` | `#314238` |
| Success / warning / danger | `#176B3A` / `#956000` / `#B42318` | `#8FDFA5` / `#F1C66E` / `#FF9E94` |

Typography is Inter for UI/body and Manrope for display headlines. Scale is token-based with six named levels available through Tailwind's defaults plus clamp-based page/hero display headings. Spacing uses Tailwind's 4 px base. Radius is 8 / 14 / 22 px (with pill controls); shadows use three reusable levels (`--pv-shadow-sm`, `--pv-shadow-md`, `--pv-shadow-lg`). Illustration style is restrained flat editorial vector artwork; no stock-photo clichés or unlicensed partner marks are bundled.

### Theme behaviour

The page applies a stored theme or the OS preference before hydration using `next/script` with `beforeInteractive`; the toggle persists explicit user choice. Both palettes use semantic variables, including surfaces, text, borders, state colours, forms, menus and the footer. Reduced-motion preferences are respected globally.

## D. Component architecture and file tree

```text
app/
  layout.tsx                 Root metadata, fonts, providers, JSON-LD, shell
  page.tsx                   Conversion-focused homepage
  globals.css                Tailwind v4 tokens + responsive components
  how-it-works/page.tsx
  products/page.tsx
  about/page.tsx
  security/page.tsx
  faq/page.tsx
  contact/page.tsx
  download/page.tsx
  legal/{privacy,terms,cookies}/page.tsx
  error.tsx                  Helpful error state
  loading.tsx                Lightweight loading shell
  not-found.tsx              Helpful 404
  robots.ts
  sitemap.ts
components/
  Header.tsx
  Footer.tsx
  Hero.tsx
  HeroBadge.tsx
  AppStoreButtons.tsx
  AnalyticsProvider.tsx
  CookieConsent.tsx
  ThemeToggle.tsx
  RouteAnnouncer.tsx
  MobileAppBar.tsx
  FAQAccordion.tsx
  Testimonial.tsx
  Stat.tsx
  PageIntro.tsx
  LegalSummary.tsx
  JsonLd.tsx
  providers/{ConsentProvider,ThemeProvider,MotionProvider,CookiePreferencesButton}.tsx
  sections/ProductCard.tsx
  ui/{Button,Card,Container,Field,Grid,Section,Stack}.tsx
lib/{analytics,content,metadata}.ts
public/{images/hero-investment.webp,og/parivest-og.png,favicon.svg}
docs/{COMPONENTS,LAUNCH_CHECKLIST}.md
```

See [`docs/COMPONENTS.md`](docs/COMPONENTS.md) for the prop contracts, state treatment and accessibility notes. `components/ui/Field.tsx` includes labelled Input, Textarea, Select, Checkbox and Radio primitives with error and hint support. No external form submission endpoint was present in the source, so the contact page uses verified support channels rather than a form that would silently discard submissions.

---

## E. Implementation notes

The required core files are included in full in this project:

- `app/layout.tsx`
- `app/page.tsx`
- `components/Header.tsx`
- `components/Footer.tsx`
- `components/Hero.tsx`
- `components/HeroBadge.tsx`
- `components/AppStoreButtons.tsx`
- `components/CookieConsent.tsx`
- `components/AnalyticsProvider.tsx`
- `lib/analytics.ts`

All pages use the Next.js Metadata API, canonical URLs, Open Graph and Twitter metadata. `robots.ts` and `sitemap.ts` are generated by the App Router. JSON-LD includes Organization and FinancialService site-wide, FAQPage on FAQ surfaces, BreadcrumbList on inner pages and Product records on the products page.

### Analytics setup

Copy `.env.example` to `.env.local`. Configure only the providers that have been contractually approved. Analytics consent gates GA4 / GTM. Marketing consent gates Meta, X and Snap pixels and Tawk. The provider uses `afterInteractive` for analytics/marketing scripts and `lazyOnload` for Tawk. With all IDs blank, no vendor scripts load.

### Content and risk controls

- No user-count / AUM / “number one” claim was included because no current, verifiable metric was supplied.
- Historical rates from the old source were not displayed as current offers. Rates, fees and terms are directed to the live app / current plan documents.
- Testimonials are short excerpts from the current PariVest website, not represented as independently verified ratings.
- Company identifiers and the fund-holding statement are attributed to the current website and explicitly need legal/compliance validation.
- The legacy ZIP did not contain any public images or partner logo files. The redesign uses original local vector artwork converted to WebP and text references instead of fabricating logos or implying new endorsements.
- Legal routes are clearly marked as publication frameworks requiring counsel-approved documents. Do not publish them as the final privacy notice or terms without replacing/approving their contents.

## F. What changed and why

| Area | Previous source | Rebuild |
|---|---|---|
| Framework | Legacy Pages Router JavaScript components | Next.js App Router + strict TypeScript |
| Styling | Mixed utility classes and hard-coded colour values | Tailwind v4 semantic design tokens and light/dark themes |
| Navigation | Multi-level menus and route-specific theme changes | Smaller sticky header, focused nav, mobile disclosure menu and persistent theme toggle |
| Hero | Large slogan and image path whose asset was not present in the ZIP | Specific product explanation, clear app/product actions, original locally bundled WebP art and risk note |
| Product content | Historical “up to” rate claims in source config | Currency, term and access characteristics with explicit live-term verification; no unsupported rate promises |
| Trust | Broad security/“protect capital” wording | Named published fund-holding statement, company identifiers, and verification prompts that distinguish facts from assumptions |
| Tracking | Facebook and Twitter pixel helper files | Consent-aware analytics provider; tags remain unloaded before the appropriate consent choice |
| Accessibility | No visible central accessibility system in the provided source | Skip link, landmarks, focus rings, route announcement, native details/summary FAQ, labelled form primitives, reduced-motion support |
| SEO | Page-specific title/description component | Metadata API, canonical links, OG/Twitter cards, JSON-LD, sitemap and robots |
| Assets | Source referenced `/homepage/...` and `/investment/...` but the ZIP contained no assets | Original local artwork, dimensions and WebP delivery path; no broken source paths |

## G. Next sprint

1. Legal/compliance sign-off: verify CAC, cooperative licence scope, all SEC-related claims, custodian mandate, property ownership/structure, insurer, insurance wording and each product's actual agreement.
2. Content validation: load current rates, FX conversion mechanics, fees, minimums, payout dates, withdrawal rules and plan-availability states from an approved content/API source.
3. Replace the interim legal summaries with the complete counsel-approved privacy notice, terms, cookie inventory, risk disclosures and complaints procedure.
4. Confirm and legally approve partner logos, customer quotes, imagery and any user-count/AUM metrics. Add a dated evidence source for each public-facing metric.
5. Wire a support/contact form to an approved backend endpoint with server-side validation, abuse protection, privacy retention and a clear submission receipt.
6. Verify app deep links and store listing availability on real iOS and Android devices; test fallback behaviour for desktop and unsupported browsers.
7. Configure analytics vendor IDs, map each tag to a consent category, test opt-out behaviour and complete an NDPR/GDPR review of the consent experience.
8. Enforce a nonce-based Content Security Policy after all required Next.js and vendor origins are known. The included `Content-Security-Policy-Report-Only` is a starting observation policy, not a final enforced policy.
9. Add Playwright journeys for navigation, cookie choices, theme persistence, app-store routes, FAQ keyboard use and 404 recovery.
10. Run Lighthouse CI, axe/WCAG 2.2 AA checks, keyboard-only testing and a screen-reader pass; fix measured findings before switching DNS.

## Risks & tradeoffs

- **No performance score is fabricated.** The architecture is designed to meet the stated budget, but real scores depend on production hosting, DNS, cache headers, font output and device/network measurements.
- **No old rate table is promoted.** This reduces short-term conversion punch but avoids advertising stale or unapproved financial terms.
- **No invented social proof.** The source ZIP contained no verified user count, AUM, ratings evidence or logo assets. Quotes and current company references are shown carefully; stronger proof needs evidence and brand approvals.
- **Legal routes are frameworks pending review.** It is safer to clearly flag missing approvals than to silently imply that an incomplete summary is a legally complete disclosure.
- **No Framer Motion or carousel.** Small decorative motion was sacrificed to reduce JavaScript and interaction cost; the layout remains expressive through typography, illustration and composition.
- **No working contact form without a backend.** A visibly functional form that cannot submit would be misleading. The site offers direct support channels until an endpoint is configured.
