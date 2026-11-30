# Component contracts and accessibility notes

This document describes the TypeScript props and expected visual states. Components are intentionally small; design tokens are provided by `app/globals.css`.

| Component | TypeScript props / interface | States | Accessibility notes |
|---|---|---|---|
| Layout / root shell | `RootLayout({ children: React.ReactNode })` | Static shell; route-level loading/error | Skip-to-content link, `header` / `main` / `footer` landmarks, one main landmark, global reduced-motion CSS and route announcement. |
| Header | No public props | Default, sticky, mobile menu open/closed, hover, focus | Semantic navigation landmark, menu button exposes `aria-expanded` and `aria-controls`, buttons have accessible labels, all links keyboard-reachable. |
| Footer | No public props | Default, link hover/focus | Contact methods are labelled text links; legal and cookie-preference links are visible. External links use `noopener noreferrer`. |
| Hero | No public props | Static; no loading or hover interaction | One H1, clear proposition, local image with functional alt text, image dimensions and LCP priority. CTA order is consistent. |
| HeroBadge | `children?: React.ReactNode` | Static badge | Text is visible; icons are decorative and marked `aria-hidden`. |
| AppStoreButtons | `{ compact?: boolean }` | Default/compact, hover, focus | Each external store link has a meaningful `aria-label`, opens safely in a new tab and includes `rel="noopener noreferrer"`. |
| Section | `children`, `tone?: "default" \| "soft" \| "dark" \| "brand"`, `spacing?: "sm" \| "md" \| "lg"`, HTML section attributes | Default and tone/spacing variants | Uses a real `<section>`; callers provide an accessible heading and label when needed. |
| Container | `children`, HTML div attributes | Static responsive width | Layout-only wrapper; no semantics are implied. |
| Stack | `children`, HTML div attributes | Static | Layout-only wrapper. |
| Grid | `children`, `columns?: 2 \| 3 \| 4`, HTML div attributes | 2/3/4 column responsive layouts | Content order remains DOM order; mobile collapses to one column. |
| Button | `children`, `variant?: primary \| secondary \| ghost`, `size?: sm \| md \| lg`, plus native button or anchor props; button form supports `loading?: boolean` | Default, hover, focus, active, disabled, loading | Native button for actions, Next Link for internal navigation, `aria-busy` and disabled state while loading. Avoid icon-only button children without a label. |
| Input | `label`, `id`, native input props, `error?`, `hint?` | Default, focus, invalid/error, disabled via native prop | Persistent `<label>`, `aria-invalid`, `aria-describedby` for messages. |
| Textarea | `label`, `id`, native textarea props, `error?`, `hint?` | Default, focus, invalid/error, disabled via native prop | Persistent label and described error/hint; keyboard-resizable. |
| Select | `label`, `id`, `children`, native select props, `error?`, `hint?` | Default, focus, invalid/error, disabled via native prop | Native keyboard-accessible select with persistent label and message association. |
| Checkbox | `label`, `id`, native input props, `error?` | Checked/unchecked, focus, invalid/error, disabled | Native checkbox with adjacent visible label. |
| Radio | `label`, `id`, `name`, native input props | Checked/unchecked, focus, disabled | Native radio uses a shared `name` and visible label. |
| Card | `children`, HTML div attributes | Default; optional caller-defined hover | Generic grouping surface, not interactive by itself. Interactive cards should contain a semantic link or button. |
| ProductCard | `title`, `description`, `tag`, `icon`, `href`, `terms` | Default, hover/focus on internal link | Article heading hierarchy; the action is a normal link, not a clickable div. |
| Testimonial | `quote`, `name`, `detail?` | Static | Uses `figure`, `blockquote` and `figcaption`; no unsupported star/rating markup. |
| Stat | `value`, `label`, `note?` | Static | Values and labels are text; do not use for unverified user metrics. |
| FAQAccordion | `{ items: FAQItem[] }`; each item has `question` and `answer` | Closed/open, focus; no disabled/loading/error state | Native `<details>` / `<summary>` supports keyboard activation and avoids a custom accordion state machine. |
| CookieConsent | No public props; uses ConsentProvider | Unseen banner, visible banner, preferences open, saved state | Non-modal region, labelled heading, explicit accept/reject/preferences choices, always-active necessary category and native checkboxes. No optional script loads before consent. |
| AnalyticsProvider | No public props; reads consent context and env IDs | Disabled by default, analytics consent, marketing consent | Not a visual control; scripts use `afterInteractive` or `lazyOnload` and are absent until matching consent is granted. |
| ThemeToggle | No public props | Light/dark, hover/focus | Icon-only button has dynamic accessible name; state stored locally; theme applied to the root document. |
| MotionProvider | `{ children }` | Reduced-motion on/off | Uses `prefers-reduced-motion`; global CSS disables transitions/animations. No motion dependency is shipped. |
| RouteAnnouncer | No public props | Announces route title on path change | `aria-live="polite"`, `aria-atomic`; focuses main content without forcing scroll. |
| PageIntro | `eyebrow`, `title`, `description`, `children?` | Static | One H1 on each route; clear heading hierarchy. |
| LegalSummary | `title`, `updated`, `intro`, `sections: { heading, body }[]` | Static | Semantically grouped sections; interim legal content is explicitly marked for legal review. |

## State coverage policy

- Buttons: hover/focus/active/disabled/loading.
- Fields: idle/focus/invalid/disabled, with a visible label and field-level hint/error.
- Navigation: desktop default and mobile expanded/collapsed.
- Cookie controls: unknown preference, preference editor, saved preference; reject optional scripts by default.
- Accordions: collapsed/expanded using native HTML semantics.
- Static content components: no invented loading/error/disabled state where no interaction exists.
