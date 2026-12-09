# CaseLink — Marketing Website

> Read this top-to-bottom before making any change. Then read the imported
> Next.js notes at the bottom.

## What this is

Marketing site for **CaseLink**, a HIPAA-compliant dental referral and
collaboration network for general dentists, specialists, and office
managers. Founder: Nick Campbell (Co-Founder, CEO). Based in Washington, DC.

- Marketing site (this repo): https://www.caselink.net
- Product (separate app): https://app.caselink.net
- Brand voice: calm, polished, traditional. **No em dashes, no ellipses, no
  semicolons in prose, no SaaS clichés, no emojis.** Always write the brand
  as `CaseLink` (capital C, capital L, no space).

## Tech stack

- **Next.js 16** (App Router, Turbopack). NOT the Next.js you may remember
  from training data. Read `@AGENTS.md` and the in-repo docs at
  `node_modules/next/dist/docs/` before writing routing or layout code.
- **React 19** + **TypeScript 5**.
- **Tailwind 4** via `@tailwindcss/postcss`. Tokens live in
  `app/globals.css` under `@theme`. Most actual styling is hand-written
  CSS with semantic class names (`.hero`, `.demo-stepper`, `.who-card`),
  not utility classes. Don't replace the semantic classes with Tailwind.
- **Self-hosted Satoshi** font family via `next/font/local` (10 weights
  in `public/fonts/`).
- **Third-party widgets**:
  - **Calendly** — popup only (no floating badge since 2026-10-27), opened
    by `BookCallButton`. Script mounted in `components/Calendly.tsx`.
    Loaded from `assets.calendly.com`.
  - **CaseLink live chat** — LeadConnector (GoHighLevel/Ignite) chat widget
    `6ae0d9536118072e0e2c589f`, loaded in `app/layout.tsx` (lazyOnload), so
    every page and any future page gets it automatically. The static
    `public/tips.html` does not use the layout and carries its own copy of
    the script tag (its slide hotkeys skip keys typed inside the chat). Any
    new static HTML page in `public/` needs the same tags added by hand.
    `public/chat-widget-setup.js` loads just before the widget on both:
    it clears the widget's chat-thread localStorage key so every page load
    or refresh starts a fresh chat (client-side navigation keeps it), and
    injects a one-time scale-in + logo spin (and a logo spin on hover in
    place of the widget's brightness flash) into the launcher's shadow
    root (off under prefers-reduced-motion). It also points the widget's
    reply sound at `public/chat-sound.mp3` ("bubble up", generated
    in-house, so no licensing) and hides the "Powered by Ignite Creative"
    footer line. Other sound options live in
    `../crm-bot/sound-options/`.
    Answered by the "CaseLink Intro Booking Bot" in the CRM, which books
    intro calls on Nick's CRM calendar. Appearance is managed in the CRM
    (Sites → Chat Widget), not in this repo. CSP allows widgets/services/
    stcdn.leadconnectorhq.com, services.msgsndr.com, fonts.bunny.net and
    challenges.cloudflare.com (Turnstile) for it.
  - **Web3Forms** — contact form submission target. Access key currently
    inlined in `components/contact/ContactForm.tsx`. POSTs to
    `api.web3forms.com/submit`. Optional override via
    `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY` env var.

## Repo layout

```
app/
  layout.tsx              Root layout: Satoshi font, metadata, JSON-LD,
                          Nav/Footer/RevealInit/Calendly, GA4 gtag
  page.tsx                Home — composed from components/home/*
  about/page.tsx          About (per-page metadata + canonical)
  contact/page.tsx        Contact (per-page metadata + canonical)
  privacy/page.tsx        Privacy policy (hero + TOC + sections)
  terms/page.tsx          Terms of Service (same treatment; pending
                          Nick's legal review)
  resources/page.tsx      Blog index: full-bleed hero + category filter
                          tabs + card grid. In the top nav and footer
                          since 2026-10-31 (commit e930478).
  resources/[slug]/       Article template, LOCKED 2026-10-30 (see
                          "Article template" below): lit ground + glass
                          panels, callout/step cards, stat strip, lens
                          pull-quote, feature image, figures, slider,
                          FAQ accordion, BlogPosting + FAQPage JSON-LD,
                          per-article og:image from the card thumbnail.
  dental-referral-platform-dc/  SEO geo landing page (footer-linked)
  pricing/page.tsx        Pricing page (reuses home Pricing cards, per-plan
                          Offer JSON-LD, pricing FAQs). Nav + footer link here.
  faqs/page.tsx           FAQ hub, content in lib/faqs.ts, FAQPage JSON-LD
                          generated from the same list the page renders.
  investors/, investors-v2/     Live investor brief + advisor-feedback
                          rebuild draft (v2 has draft-note callouts
                          awaiting Nick's content; pick one, delete other)
  login/, signup/,        Stubbed app shells. Not real auth.
  dashboard/              Disallowed in robots.txt.
  not-found.tsx           Custom animated 404 (broken-referral metaphor)
  sitemap.ts              Generates /sitemap.xml (includes articles)
  robots.ts               Generates /robots.txt — explicitly allows major
                          AI crawlers (GPTBot, ClaudeBot, Perplexity, etc.)

content/resources/*.md    Article prose bodies (rendered via react-markdown)
lib/faqs.ts               FAQ hub content (grouped). Restates facts already on
                          the site only. Pricing group also feeds /pricing.
lib/breadcrumbs.ts        BreadcrumbList JSON-LD builder. Every inner page
                          renders <Breadcrumbs trail=... /> (schema only, no
                          visible bar). Add it to any new page.
lib/resources.ts          Article catalog: metadata, categories, key stats,
                          FAQs, layout recipes, thumbnails + alt text
lib/resourceBody.ts       Loads content/resources/<slug>.md at build time
components/resources/     ArticleBody, ResourceCard/Stats/Figure/PullQuote/
                          Slider, ResourceLibrary (filter tabs)
public/resources/         Article images (<slug>-card/-side/-wide.jpg)
  icon.svg                Favicon (CaseLink mark with brand gradient)
  opengraph-image.png     1200x630 social preview
  twitter-image.png       Same
  globals.css             ~1500 lines. Bulk of styling. Mobile
                          breakpoints at 1100, 900, 640, 420.

components/
  Nav.tsx, Footer.tsx     Shared chrome. Both client components.
  Calendly.tsx            Mounts the Calendly badge widget once on load.
  BookCallButton.tsx      Wraps Calendly.initPopupWidget for inline buttons.
  RevealInit.tsx          Scroll-reveal observer. Re-runs on pathname change.
  icons.tsx               All SVG icons. Add new ones here.
  home/                   Section components for the home page.
  about/                  Timeline, DcMap, MarketStat.
  contact/                ContactForm (client, posts to Web3Forms).

lib/
  urls.ts                 LOGIN_URL and SIGNUP_URL constants pointing at
                          app.caselink.net. Use these, do not hardcode.

public/
  fonts/                  Satoshi OTF files (10).
  logo-primary.svg        Full color lockup (icon + wordmark).
  logo-primary-white.svg  White-on-dark variant.
  logo-mark.svg           Square color mark only.
  logo-mark-white.svg     White square mark.
  portrait.png            Nick — transparent PNG, 555x800.
  portrait-signature.jpg  Small Nick avatar for the About story.
  llms.txt                AI-friendly summary read by LLM crawlers.

next.config.ts            Security headers (HSTS, X-Frame-Options, CSP, etc.)
```

## Deployment

- **GitHub repo**: `CaseLink-Inc/caselink-web` (transferred from a
  personal account on 2026-05-14 — GitHub repo-redirect is in place).
- **Vercel**: the `caselink-web` project under the CaseLink Vercel team
  (logged in as `support@caselink.net`). Auto-deploys on every push to
  `main`. Branch deploys get preview URLs.
- **Custom domains**: `caselink.net`, `www.caselink.net`,
  `caselink-web.vercel.app`. The Vercel domain works as a fallback.
- **Env vars on Vercel** (Settings → Environment Variables):
  - `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY` (optional override — code has a
    safe default fallback so the form works even without it).

To ship a change:

```bash
git add -A && git commit -m "..." && git push
```

Vercel picks it up in ~30 seconds.

## Article template — LOCKED (2026-10-30)

The `/resources/[slug]` layout is signed off. Every new article uses it as
is. Colour may vary per piece; the structure may not.

- **Lit ground, then glass.** `.res-article::before` lays soft blue and
  mint washes behind the whole article, masked to fade out over its last
  tenth so it never ends on a line. Every panel above it is genuinely
  translucent (`--res-glass`, 60→40% white, 26px backdrop blur,
  `--res-glass-rim`). Glass over a flat ground is just a white box, which
  is what this replaced — don't reintroduce opaque cards here.
- **No section has its own ground.** The head and the body share the one
  glow. A second background anywhere inside the article shows as a hard
  horizontal seam.
- **Callouts and steps are the same card.** A markdown paragraph opening
  in `**bold**` becomes `.res-point`; an ordered list becomes
  `.res-steps`. Both are a two-column grid, marker and text, `align-items:
  center`. The marker is a flat frosted 64px disc — icon for callouts,
  numeral for steps. It centres on the CARD, never on the first line:
  a 64px disc cannot sit level with a 26px line of type.
- **Icons come from `layout.pointIcons`** in `lib/resources.ts`, one slug
  per callout in document order, names from `public/ds/icons`.
- **Type**: first paragraph 19px, `h2` 31px, card titles 19px Medium,
  body 16px. Bold is only ever a UI number.
- **Stat strip** breaks the 760px reading measure to 960px — at reading
  width three cards come out at 240px and long values wrap. Cards rise
  and stagger in on scroll via the shared `.reveal` observer.
- **Pull-quote** is two crossing lenses under a sheet of glass with the
  line on top (`ResourcePullQuote` wraps its text so it paints above the
  pseudo-element). Never a tinted box with a bar down the side.
- **Feature image** is the card thumbnail at the reading width, both
  edges on the text column.
- **Charts, graphs and diagrams are welcome** where an article has real
  numbers or a process to show (the benchmarks piece and its funnel are
  the obvious first case). Build them to the same rules: glass over the
  lit ground, palette colours only, Medium not Bold, no drop shadows.
  They replace `ResourceFigure` placeholders rather than sitting beside
  them.

## Coding conventions

- **Server components by default.** Only mark `"use client"` when the
  component needs browser APIs, state, or hooks like `usePathname`.
- **Routing**: file-based via App Router. Read `next/dist/docs/01-app/`
  before adding routes or layouts.
- **Styling**:
  - Write semantic class names that mirror the ones in `globals.css`.
    Don't introduce parallel Tailwind utility-only styling.
  - Mobile breakpoints in this exact order: `1100px`, `900px`, `640px`,
    `420px`. Add mobile-only fixes inside the appropriate media query
    block, NOT to base styles. Desktop view is live and must not regress.
  - Verify both desktop and mobile widths before pushing visual changes.
- **Images**: use `next/image` with explicit `width`/`height` matching the
  source aspect. CSS handles final display size.
- **Image alt text**: ALWAYS write descriptive alt text for every content
  image at the time it is added (resource card thumbnails, article wide/side
  figures, the `/resources` hero, etc.), for SEO and accessibility. Never ship
  a content image without it. Purely decorative images use `alt=""`. This is a
  standing instruction — do it automatically, do not ask each time.
- **Article images workflow (USER-MANDATED — keep it exactly this simple)**:
  the user drops correctly-sized JPGs into
  `/Users/kasu/Desktop/CaseLink/Blog article routines/Image temp/`, renamed
  `<article-slug> <placeholder-name>.jpg`, and states the exact filenames in
  chat. Read ONLY those exact files from that folder. Never search other
  directories, never guess at files, never resize (the user sizes them).
  Flow: user gives article link + filenames → inspect dimensions to map each
  to its slot (card 800x450, side 800x600, wide 1600x700, hero 2400x1400) →
  copy to `public/resources/<slug>-<slot>.jpg` → set `thumbnail`/`thumbnailAlt`
  or figure `src`/`alt` in `lib/resources.ts` → write alt text → build → push.
  Nothing else.
- **GP plan is "free", never "permanently free"**: no "forever",
  "permanently" or "for life" anywhere (site, articles, chat bot). GPs may
  be charged in future (user, 2026-10-28). Same rule in the blog facts file
  and the bot prompt.
- **Never name competing referral platforms** (PepCare, Refera, NexHealth,
  Adit, or any direct competitor) anywhere on the site or in articles. No
  comparisons, no citing their stats. Research/benchmark sources (DentistryIQ,
  Kelton, Levin Group) and PMS names in "works alongside" framing are fine.
  Same rule lives in the blog routine's facts file.
- **Page titles**: the root layout template appends `· CaseLink`. Per-page
  titles must NOT include the brand again — either plain (`"Resources"`) or,
  when the title intentionally embeds the brand, use
  `title: { absolute: "..." }`. A site-wide doubled-brand bug shipped once;
  don't reintroduce it.
- **External links**: use `<a>` with `target="_blank" rel="noopener
  noreferrer"`. Internal navigation uses `next/link`.
- **CTAs to the product**: import from `lib/urls.ts`, never hardcode.
- **Brand mentions**: always `CaseLink`. The displayed email is
  `support@CaseLink.net` (mailto href keeps lowercase for compatibility).

## Recent significant changes (most recent first)

- **Home testimonials** (2026-12-09): `components/home/Testimonials.tsx`
  between ROI and Pricing. Two verbatim quotes (Northern Virginia
  Orthodontics, Costa Dentistry), never edited, no invented names or
  ratings. Cards are the locked `.cl-glass` as is, straight on the light
  ground with NO artwork or gradient panel behind them (user rejected the
  satin curve as a repeat of /contact, E02 satin steps as the same satin
  family and pixelated when stretched, and a G1 Seamless panel because it
  pulled focus off the words). Glass is the one accent: plain-ink
  headline, closing lines flat blue-deep, a blue-to-white rule above each
  logo. Second card follows the first in on scroll, hover lifts the card
  and draws the rule out. Logos in `public/testimonials/` are ink on
  transparent (the originals were black on white and showed a white box).
  Styles are in `components/home/testimonials.css`, imported by the
  component, because the long-running dev server stopped reloading
  globals.css. Add a third quote as one more entry in the array.
- **PageSpeed round 3** (2026-11-30): mobile was 86 with LCP 3.3-3.8s, the
  hero image waiting ~1.2s to paint after it had downloaded. Calendly's
  widget.css was a render-blocking stylesheet on a third-party origin in
  every page's critical path; components/Calendly.tsx now loads its CSS and
  JS on demand (BookCallButton warms it on hover, focus or touch). Do not put
  <link rel="stylesheet"> to another origin back in the layout. Satoshi is
  `preload: false`: five preloads were sharing bandwidth with the critical
  stylesheet, and without them each page fetches only the faces it renders.
- **PageSpeed round 2** (2026-11-30): third-party scripts moved off the
  critical path. GA4 and the LeadConnector tracker are `lazyOnload`; the
  chat widget is injected by an inline loader in app/layout.tsx on the first
  scroll, tap, key or mouse move, or 5 s after load (it brought ~120 KB of
  scripts, Ionic CSS and a Poppins font from fonts.bunny.net). Nothing may
  call the widget before it exists. globals.css lost 387 rules and 16
  keyframes for classes no longer in the code (old demo, messaging,
  analytics, network and hero mockups); built CSS 40.1 to 33.7 KB gzip, with
  a computed-style diff of 22 pages at 1280 and 390 px showing zero changes.
  Classes built in template strings (roi-stat--, pin--, res-tiles--,
  res-figure-side-) look unused to a text search; keep them. Left on
  purpose: experimental.inlineCss (Next sends the CSS twice, so ~90 KB more
  HTML per page), the orbit z-index and beam stroke-dashoffset animations
  (unscored, and they are the design), Next's built-in polyfills (14 KiB,
  not configurable), and the tracker's unminified file (LeadConnector's).
- **PageSpeed mobile fixes** (2026-11-30): mobile LCP was 7.4s with a
  1.2s render delay, because ten Satoshi OTF faces (~500 KB) were preloaded
  ahead of the hero. Now five WOFF2 faces (~134 KB): Regular, Italic (for
  article <em>), Medium, Bold, Black (weight-800 headings). Light and the
  other italics are gone; do not re-add faces without a CSS use. Page
  content sits in `<main id="main">` in app/layout.tsx (so no page may render
  its own <main>; the dashboard stub's is a div). public/chat-widget-setup.js
  sets alt on the LeadConnector launcher image. public/llms.txt links are
  markdown `[name](url)`, which Lighthouse's llms-txt audit requires.
- **20-point SEO checklist audit** (2026-11-30): heading order fixed so
  every indexable page goes H1 -> H2 -> H3 with no skips (footer column
  titles h5 -> h2, contact info h4 -> h3 and form h3 -> h2, stat/timeline/
  slider/Related h4 -> h3, `/resources` cards render h2 via
  `ResourceCard headingLevel={2}`, "More from the library" h3 -> h2). CSS
  selectors were moved with the tags, so nothing changes visually. Keep
  this order when adding sections. Meta descriptions on core pages trimmed
  to 160 chars or less (Google cuts longer ones). `/login`, `/signup`,
  `/dashboard` stubs now `noindex` with self canonicals. The PNG inside
  `logo-primary.svg`, `logo-primary-white.svg` and `logo-mark.svg` was
  re-encoded as a 192/512px WebP: nav logo 136 KB -> 6 KB, mark 310 KB ->
  10 KB, same look. Article publisher logo in BlogPosting JSON-LD now
  points at `/logo-square-512.png`. Image alt audit: every `<img>` has an
  alt attribute (empty only on decorative art). Internal links: 0 broken.
- **Endo referrer-churn article + article data blocks** (2026-11-12):
  `why-gps-stop-referring-to-endodontists` (Specialists), drafted from the
  J Endod 2026 abstract (Karia, Hong and Kim) plus the 2026 AAE referral
  survey. New insert kinds in `lib/resources.ts`: `compare`, `cards`
  (numbered or icon tiles), `bars`, `versus`, `meter`, `video` (YouTube via
  youtube-nocookie.com, now allowed in CSP `frame-src`). Components in
  `components/resources/ResourceCompare|ResourceDataViz|ResourceVideo.tsx`.
  Any insert can take `slot: "name"` instead of `before: N`, and a markdown
  paragraph that is only `{{name}}` renders those inserts in place. A
  catalog entry with `draft: true` renders in dev only (noindex, not in the
  list or sitemap, 404 in production).
- **"Referral management" wording pass** (2026-10-28): ChatGPT left CaseLink
  out for "dental referral management platform for dentists and specialists
  to refer to each other" (it was #1 for "referral software for
  specialists"). Research: "referral management" is the phrase most rivals
  put in titles, and CaseLink only used "platform"/"software". Changes:
  home title/description/hero kicker/keywords/SoftwareApplication now say
  "dental referral management" alongside "platform" (keep BOTH phrases,
  user decision). Organization areaServed is now the US (DC focus stays on
  the geo page). New pages: `/dental-referral-management` (pillar),
  `/referral-software/general-dentists`, `/referral-software/dso` (static
  routes beside `[specialty]`, footer-linked, sitemap, llms.txt). New
  article `paperless-dental-referrals`. Hub has 9 cards. New FAQs in
  `lib/faqs.ts` and the home FAQ. `llms.txt` gained an "Also described as"
  synonym line and a "CaseLink fits when" line. Article metaTitles now end
  in "· CaseLink". **Encryption wording: say "encrypted in transit and at
  rest", never "end-to-end"** unless Nick or Blaze confirms true E2E. The
  DSO page may only restate the DSO plan facts (team permissions,
  multi-location analytics, API access, success manager, custom annual).
- **"Permanently free" removed** (2026-10-28): 9 spots now say "free".
- **Chat widget: fresh chat on refresh + launcher spin-in** (2026-10-27):
  `public/chat-widget-setup.js`, see Third-party widgets.
- **Live chat widget** (2026-10-27): CRM chat widget added site-wide (see
  Third-party widgets). Floating Calendly badge removed because it sat in
  the same bottom-right corner and the bot now books calls. Inline
  "Book a call" buttons still open Calendly. CSP extended for the widget's
  hosts (verified zero violations loading and opening the chat). Privacy
  §6 gained a "Live chat" cookie bullet and the effective date moved to
  27 October 2026. Shipped first on a preview branch for review.
- **Security pass** (2026-10-26): Next.js 16.2.6 -> 16.4.3 (npm audit had
  critical unauthenticated-RCE advisories, now 0 vulnerabilities).
  Public pitch deck `public/caselink-deck-0a5e6b362c.pdf` removed (its URL
  was advertised in robots.txt). Investor pages' deck buttons now open a
  "pitch deck request" email to Nick. Added `/.well-known/security.txt`
  pointing to support@caselink.net and /security#disclosure (expires
  2027-10-26, renew before then). PHP2Shell (Oct 2026 PHP RCE): website,
  app front end (S3/CloudFront), and GoHighLevel tracker don't run PHP.
  Blaze confirmed on Slack the app backend does not use PHP. Run
  `npm audit --omit=dev` before each deploy and patch criticals promptly.
- **Specialty pages + buyer's guide + FHIR refresh** (2026-10-08):
  `/referral-software` hub (ItemList JSON-LD, footer link "For
  specialists") and five pages at `/referral-software/<slug>`
  (endodontists, orthodontists, periodontists, oral-surgeons,
  prosthodontists) from `lib/specialties.ts`, with Service + FAQPage
  JSON-LD and cross-links. Specialty "what a referral includes" lists are
  general clinical guidance, not CaseLink features. Never claim specific
  file-type support (CBCT etc). New article
  `how-to-choose-dental-referral-software` (Software, 8-point checklist,
  no competitor names). FHIR article refreshed: comment period closed,
  CMS-0062-P still proposed with no final rule as of 2026-10-08 (checked
  on the CMS rule page). Re-check for a final rule periodically and update.
- **Domain reputation: inherited "Pornography" rating** (2026-10-08): a
  dental office's FortiGuard firewall blocked caselink.net as
  Pornography during Nick's onboarding visit. Cause: the domain dates to
  2001 and a previous owner ran a Chinese adult-spam page on it (Wayback
  snapshot April 2024). Filter vendors rated it then and never rechecked.
  Re-rating submitted by user to Fortinet + several others (Talos, Palo
  Alto, Symantec, Trellix, BrightCloud as available). Forcepoint and
  Zscaler lookups were not accessible. Family DNS filters (Cloudflare
  1.1.1.3, OpenDNS FamilyShield, CleanBrowsing, AdGuard, Quad9) tested
  clean. If another office is blocked: ask their IT to allowlist
  `caselink.net` + `app.caselink.net`, then submit a re-rating to that
  firewall vendor. Category to request: Information Technology.
  **Fortinet re-rating confirmed fixed by user on 2026-10-22.** G2/Capterra/
  GetApp/Software Advice listing copy updated by user the same week.
- **FAQ answers link to articles** (2026-09-28): `guide` slug on six
  entries in `lib/faqs.ts`, rendered by `components/FaqAccordion.tsx` as
  "Read the guide: <title>" on /faqs and /pricing. Gives Google an
  internal path into the articles (5 had never been crawled) while the
  Resources nav/footer link stays Nick's call. Search Console 404s for
  `email.mail.caselink.net` and `url8401.caselink.net` are SendGrid email
  link-tracking subdomains, not site pages. Ignore them.
- **IndexNow** (2026-09-28): key file `public/68179138f4e85021dc604240ea7c71fb.txt`
  and `scripts/indexnow.mjs`. Run `npm run indexnow` after any deploy that
  adds or changes pages. It pings Bing (and other IndexNow engines) with
  every URL in the live sitemap. Added because Bing had not indexed the
  site while ChatGPT (via OAI-SearchBot) already cited CaseLink.
- **AI-visibility pass** (2026-09-28): new `/pricing` and `/faqs`
  (27 Q&As, 6 groups) pages, both in sitemap + llms.txt + footer, nav
  Pricing now points to `/pricing`. BreadcrumbList JSON-LD on every
  inner page via `components/Breadcrumbs.tsx`. Home H1 gained a small
  keyword line ("Dental referral platform for GPs and specialists")
  above the unchanged slogan (`.hero-kicker`). llms.txt now lists
  pricing, FAQs, security, subprocessors. **BAA policy decided: signed
  on signup with EVERY practice** (user, 2026-09-28). Marketing copy
  (DC page, 3 article FAQs) aligned. Nick confirmed every practice
  must sign the BAA, so `/terms` section 5 was updated to match.
  Vercel apex redirect `caselink.net` -> `www` switched from 307 to
  308 (permanent) in project Settings -> Domains, verified 2026-09-28.
- **Terms of Service at `/terms`** (2026-06-12): full ToS mirroring the
  privacy page treatment (Legal hero, 16-section TOC, contact card).
  Covers not-a-PMS/no-medical-advice service definition, free-GP/paid
  specialist billing, PHI + BAA precedence, acceptable use, liability
  cap (12 months of fees, $100 floor), Virginia law/Arlington venue.
  Footer-linked, sitemap, llms.txt. **Awaiting Nick's legal review.**
  Same commit fixed a site-wide doubled-title bug ("· CaseLink ·
  CaseLink") — see the title convention above.
- **SEO ranking push** (2026-06-11, after "dental referral platform in
  dc" returned no CaseLink on any page): geo landing page at
  `/dental-referral-platform-dc` (Service + FAQPage JSON-LD, reuses the
  home Network map, footer-linked, sitemap 0.8); homepage title changed
  from the bare tagline to "CaseLink · Dental Referral Platform for GPs
  & Specialists" + keyworded meta description; listings submitted to
  Capterra/G2/Software Advice (user); GBP article posts drafted (user
  posted 3+); local press pitch drafted for Nick. Root cause of not
  ranking: ~3-week-old domain + no page contained the query words.
- **DMARC `p=quarantine` live** (2026-06-11, verified on all four IONOS
  nameservers). Audit of 24 aggregate reports (Google/Microsoft/Yahoo,
  May 20–Jun 4): 150/150 DMARC pass, zero failures, no spoofing.
  `p=reject` is optional hardening, deliberately deprioritized — flip
  same-day if a spoof ever appears in reports.
- **Automated blog-draft routine (LOCAL, not in the cloud Routines
  tab)**: launchd job `com.caselink.blogwriter` runs Tue+Thu 12:05
  Asia/Colombo, headless `claude -p`. Files in
  `~/Desktop/CaseLink/Blog article routines/` (writer-agent + facts +
  routine docs, runner script, `articles/` output, `logs/`). Rotates 4
  content pillars (problem→fit, tips, why-digitize, policy radar),
  600–900 words, byline "CaseLink Team", never invents CaseLink
  metrics, never names competitors. Saves draft + gate-check, fires a
  macOS notification, reveals in Finder. Drafts are for review — NOT
  auto-published. Mac must be awake at fire time.
- **Google Analytics 4 installed** (`G-L5HM3LDBHB`, gtag via
  next/script in the root layout). CSP extended for googletagmanager +
  google-analytics domains. Privacy policy cookie section names GA4.
  Verified collecting.
- **Resources section (blog) built** at `/resources` + 6 articles —
  hidden from nav/footer at first, back in the top nav and footer since
  2026-10-31 (commit `e930478`). Gapstars-style index:
  full-bleed dark hero (photo drops into `.res-hero-img`, placeholder
  gradient until then) + category filter tabs. Articles: markdown
  bodies in `content/resources/`, catalog in `lib/resources.ts`,
  per-article layout recipes so no two read alike (stats strip
  position varies; inserts: pull-quotes, side/wide figures, card
  slider). Per-article og:image = card thumbnail (WhatsApp previews).
  Live articles: how-to-stop-losing-dental-referrals,
  free-dental-referral-software-for-general-dentists,
  dental-referral-conversion-rate-benchmarks,
  how-endodontists-track-and-manage-incoming-referrals,
  automate-dental-referral-follow-up,
  cms-0062-p-fhir-dental-authorization (Policy category, June 15
  comment deadline — needs a refresh after). Image status (2026-10-30):
  all 8 cards carry a distinct photo with alt text. Body figures: FHIR
  ✓side+wide, endodontists ✓side, automate ✓wide, how-to-stop ✓side.
  free-gp and conversion had empty figure placeholders in the body and
  those inserts were deleted rather than left waiting on an image —
  conversion shows the stage funnel there instead. Only the /resources
  hero photo is still pending. The removed 7th article (Dentrix) has a temporary
  redirect in next.config.ts — republish + drop redirect when the
  integration ships; original source in ~/Downloads/Web articles/.
- **Competitor mentions stripped from articles** (2026-06-10): PepCare
  and Refera name-drops/stats removed from automate + conversion
  articles and the catalog. Standing don't (see conventions).
- **Investor brief v2 draft at `/investors-v2`** (advisor-feedback
  rebuild; noindex like the original): value-prop hero, new problem/
  built/market/why-Nick sections, visible trajectory assumptions,
  merged round+funds panel, "Confidential" dropped. Seven loud amber
  draft-note callouts await Nick's content (bio + LinkedIn, pilot mix,
  Casagrande testimonial, product screenshot, assumption numbers,
  market-figure verification). Same session fixed the advisor's "$0,000
  placeholder" finding on BOTH investor pages: the animated counters
  rendered 0 in every screenshot/PDF; they now render real values
  statically. Decide v1 vs v2, then delete the loser.
- **Investor snapshot at `/investors`** (unlisted, fully rebuilt): six
  cohesive panels — Hero / The round / Today / Three-year trajectory /
  Where it goes / Contact — plus a sticky top nav and a confidential
  footer. The 12-section pitch-deck-style version is gone. Page is
  light-theme only, Satoshi-only (no monospaced font), with subtle
  ambient gradient meshes alternating across sections instead of
  flat-white. Panel chrome is unified across all sections: 1px border,
  20px radius, soft drop shadow, header bar with a section number pill
  + sentence-case title + optional status badge (Open / Live / meta).
  Every panel has a mouse-follow blue radial spotlight on hover (sets
  `--mx` / `--my` CSS vars, see `<Panel>` in `InvestorsContent.tsx`).
  Top nav: sticky, transparent, real `logo-primary.svg` lockup on
  left, small "caselink.net" home link, light-touch translucent-white
  "Talk to Nick" pill on the right with a thin rotating conic-gradient
  outline (`@property --inv-angle` keyframe). All "Talk to Nick" CTAs
  page-wide route to Calendly via `BookCallButton`; mailto fallback
  only on the Pitch-deck request. Hero is centred: live `● 12
  practices live in the DMV` pill, tight headline `$500,000 pre-seed.
  $4M cap. V1 shipped. Round open.`, lede, two CTAs. Hero has a 60px
  grid overlay (5% alpha, masked radial). The round is a 4-tile grid
  (Valuation cap, Discount, Equity at cap, Year 3 ARR), no big $500K
  headline (that lives in the hero), 1px hairline accent on hover.
  Today wears a "live activity" strip at the top — `ReferralJourney`
  SVG component (GP → CaseLink hub → Specialist with a small triangle
  that travels under the hub on a 6s loop, fill colour shifts blue →
  mint → green; the hub centre is a generous white circle with the
  CaseLink mark inside and one outer rotating dashed orbital ring;
  the live revenue counter ticks $0 → $2,500 in sync). Below that,
  4 metric cells with unified typography (icon + big number + label +
  caption — no sparklines, no dots, no progress rings). The plan
  panel shows a 3-bar ARR chart (`AnimatedBar` grows on scroll, bars
  flex into available chart height) over the full metrics table; ARR
  row is bold blue but no longer has a gradient tint. Where it goes
  is a 3-column flow viz on desktop ($500K source on the left, two
  thin dashed gradient pipes with small `r=2.5` dot particles
  travelling left-to-right via `preserveAspectRatio="xMidYMid meet"`,
  two destination cards stacked on the right). Year 1 targets are
  card rows with brand-tinted icons and same-size number + unit
  ($610K not $610<small>K</small>). Contact: two-column on desktop —
  Nick's portrait (`object-position: center top` so the head doesn't
  crop) inside a circular frame with two counter-rotating dashed
  orbital rings, plus a 4-button grid (Book a call → Calendly,
  Platform → app.caselink.net, Website → /, Pitch deck → mailto), and
  a direct contact strip (email · phone) with no underlines. Page
  hides marketing Nav and Footer via `body[data-inv-page="true"]`
  set in `useEffect`. Metadata `robots: { index: false, follow: false,
  nocache: true }` plus matching googleBot directives. Not in nav,
  footer, sitemap, robots.ts, or llms.txt. Components:
  `app/investors/page.tsx` (server, metadata) +
  `components/investors/InvestorsContent.tsx` (client, ~600 lines
  with Counter / AnimatedBar / CircleProgress / PracticeDots / Panel
  / useMouseFollow inline helpers) + `components/investors/Refer
  ralJourney.tsx`. CSS in `globals.css` under the `.inv-*` namespace
  with 1100 / 900 / 640 responsive blocks (panel grids reflow to 2x2
  and then 1-col, the Where flow SVG hides on mobile and is replaced
  with a thin downward fade-line, hero CTAs go full-width). Heavily
  iterated through ~10 visual rebuilds — current state is the result
  of feedback "remove decorative shapes / no animated section breakers
  / consistent panel chrome / mouse-follow spotlight / unified
  typography in Today / thin hover lines / triangle passes under the
  hub / dots not eggs / no underlines on contact links".
- **Mobile LCP fix**: PageSpeed measured mobile LCP at 5.0s on the home
  page (desktop was 1.0s / Performance 97). Root cause was the chain
  of hero entrance animations — h1 line rise, sub fadeUp, CTA fadeUp,
  meta fadeUp, hero-visual fadeUp with 0.3 to 0.7s delays and 0.9 to
  1.2s durations — stalling the largest paint on mobile CPU. Fix at
  the bottom of `globals.css`: `@media (max-width:900px)` disables
  those entrance animations and freezes the four infinite blob drift
  animations (`animation:none; transform:none; opacity:1`). Desktop
  experience unchanged (animations still active above 900px viewport).
  Also added a `@media (prefers-reduced-motion: reduce)` block as
  baseline accessibility — any user with reduced motion preference
  gets near-instant transitions across the site.
- **AEO + SEO pass (home page)**: home page now renders four JSON-LD
  blocks in the server HTML — Organization and WebSite from the root
  layout, plus SoftwareApplication and FAQPage scoped to the home page
  itself. SoftwareApplication declares `applicationCategory:
  BusinessApplication`, `operatingSystem: Web`, an AggregateOffer
  spanning the free GP plan and the $299/month specialist plan, and a
  featureList. FAQPage mirrors the visible accordion at
  `components/home/Faq.tsx` (six Q&As covering HIPAA, fax/email
  comparison, pricing, free GP plan, attachable clinical info, BAA).
  The accordion uses native `<details>`/`<summary>` so every answer is
  in the DOM without JS interaction. `public/llms.txt` refreshed to
  add `/privacy` to Key pages and to reflect the verified Arlington VA
  headquarters address. Phone number kept in llms.txt by design for
  consistency with the contact page and Organization JSON-LD.
- **Privacy policy page** at `/privacy`. Server component with per-page
  metadata + canonical, hero (eyebrow + h1 + lead + effective date),
  TOC card with 14 anchored sections, body sections with full legal
  copy, and a contact card at the bottom listing the Arlington office.
  Styles added to `globals.css` under the `.privacy-*` namespace.
  Footer in `components/Footer.tsx` now exposes the link in the More
  pages column. `app/sitemap.ts` lists `/privacy` at priority 0.3.
  Cookie section (§6) names hCaptcha and Calendly explicitly so the
  disclosure matches what the site actually loads.
- **Google Business Profile**: created and verified on 2026-05-18.
  Listed as **CaseLink, Inc.**, category "Software company", at 124 S
  Wise St, Arlington, VA 22204. Hours: open 24 hours. CID
  `12643817021776002590`. Direct Maps URL:
  `https://www.google.com/maps?cid=12643817021776002590`. Profile
  strength reads "Looks good!" in the dashboard. Phone number not yet
  added — pending follow-up to surface `+1 (703) 554-3449` on the GBP
  so mobile users can tap-to-call from the Maps card. Verified-but-new
  listings rank near zero for unbranded local queries; branded
  searches (e.g. `CaseLink`) surface the knowledge panel already.
- **Search Console + Bing Webmaster Tools**: `sitemap.xml` submitted to
  both on 2026-05-18.
- **Contact form spam protection**: hCaptcha wired into the contact
  form via Web3Forms's hosted widget (no external site key needed).
  Submissions without a solved `h-captcha-response` token are blocked
  both client-side (clear inline error) and at the Web3Forms layer.
  CSP in `next.config.ts` extended to allow `hcaptcha.com`,
  `*.hcaptcha.com`, and `web3forms.com` for script, style, frame, and
  connect sources. Dashboard toggle confirmed on 2026-05-18.
- **DMARC first-day report (2026-05-18)**: Microsoft Outlook aggregate
  report observed 2 messages from `em110.caselink.net` (SendGrid
  relay) → `nvorthodontics.com` with `header_from: caselink.net`. DKIM
  signs cleanly with selector `s1` against `caselink.net` and aligns,
  so DMARC PASSES end-to-end despite SPF alignment failing under
  strict mode (envelope is a subdomain). The product app is using
  SendGrid for transactional referral notifications — not Google
  Workspace. Tightening to `p=quarantine` is safe on this evidence
  because DKIM alignment is the load-bearing signal. If DKIM ever
  breaks, consider flipping `aspf=s` to `aspf=r` so the SendGrid
  subdomain counts as aligned for SPF too.
- **Email auth live**: SPF (`v=spf1 include:_spf.google.com ~all`), DKIM
  (2048-bit key at `google._domainkey.caselink.net`, activated in Google
  Admin 2026-05-18 — first test email returned `DKIM: PASS with domain
  caselink.net`), and DMARC at `_dmarc.caselink.net` in monitor mode
  (`p=none` with strict alignment, aggregate + forensic reports to
  `support@caselink.net`) all in place as of 2026-05-18. Tighten to
  `p=quarantine` then `p=reject` after 2 to 4 weeks of clean reports.
- **SEO + AIO + Security pass**: added `app/sitemap.ts`, `app/robots.ts`,
  `public/llms.txt`, JSON-LD Organization + WebSite schemas in the root
  layout, per-page metadata + canonicals for About and Contact, full
  security headers + CSP in `next.config.ts`.
- **Branded 404** (`/not-found.tsx`): animated SVG of two practice pins
  trying to reach each other through a broken middle.
- **OpenGraph image** added: `app/opengraph-image.png` (1200x630).
- **Mobile refinements**: bumped hero H1 to 48/40, unified all section
  H2s at 32/28 across breakpoints, asymmetric CTA padding to balance
  visible whitespace, dialled back hero blob opacities for headline
  readability, switched Trust ring positioning from offset-based to
  `inset`-based so they stay concentric at every shield size, hid
  Calendly badge on mobile (in-content Book a call buttons replace it),
  stacked the Product Tour Messages tab, drawer closes on every tap.
- **Calendly integration**: badge widget + popup, with a reusable
  `<BookCallButton>` for inline CTAs. Replaced the old "Get in touch"
  About CTA with a Calendly-bound "Book a call".
- **Contact form**: switched from FormSubmit (had activation issues) to
  Web3Forms. Now reliably delivers to `support@caselink.net`. From-name
  reads "CaseLink", Reply-To set to the submitter's email.
- **Brand assets**: official CaseLink Primary lockup wired into the nav,
  footer, demo-mockup sidebar, and dashboard sidebar. Satoshi replaces
  Plus Jakarta Sans across the entire site.
- **Footer redesign**: dark, three-column with brand + social icons
  (Facebook, Instagram, LinkedIn — real CaseLink URLs wired up), Pages,
  More pages, centered copyright.
- **Repo transfer**: moved from `sdkchamara/caselink-web` to
  `CaseLink-Inc/caselink-web`. Vercel re-linked, deployments uninterrupted.

## In progress / pending

### Scheduled / time-gated

- **DMARC tightening — `p=quarantine` LIVE as of 2026-06-11** (verified
  on all four IONOS authoritative nameservers). Basis: full
  aggregate-report audit on 2026-06-10 (24 reports from Google,
  Microsoft, and Yahoo covering May 20 to June 4): 150 messages, 150
  DMARC passes, zero failures. Google Workspace mail passes aligned
  DKIM + SPF; SendGrid (`em110.caselink.net`) passes via aligned DKIM
  (selector `s1`) as designed. No spoofing observed. Optional last
  step: flip `quarantine` → `reject` (same TXT, one word). User
  deprioritized it — no deadline; flip same-day if spoofing ever shows
  up in the weekly reports. Verify with
  `dig +short TXT _dmarc.caselink.net`.
- **FHIR article: watch for the final rule**: refreshed 2026-10-08 (comment
  period closed, still proposed). When CMS publishes the CMS-0062-P final
  rule, update the article, its FAQs, and the keyStats.

### Open items

- **Security follow-ups (user)**: two-practice access test in the Blaze
  app (practice A must not open practice B's referrals); 2FA on every admin
  account (Google Workspace, Vercel, GitHub, Blaze, GoHighLevel, G2, IONOS);
  IONOS domain transfer lock; DMARC `p=quarantine` -> `p=reject`; Vercel
  Firewall (Bot Protection + OWASP managed rules) in the dashboard.
- **Remaining article images**: only the `/resources` hero photo. Every
  article card has a real photo as of 2026-10-30. Endodontists has no
  wide slot configured (intentional). Optionally sharper 1200x630
  social images per article later.
- **Cross-linking pass**: Resources is public (nav + footer since
  2026-10-31), so the parked pass is unblocked: contextual links from home
  sections into matching articles.
- **Terms of Service legal review**: `/terms` is live but Nick should
  have counsel check governing law/venue (Virginia/Arlington), the
  liability cap, and the jury-trial waiver.
- **Investor brief: pick v1 or v2**: `/investors-v2` awaits Nick's
  content (bio + LinkedIn, pilot mix, Casagrande testimonial, product
  screenshot, trajectory assumptions, market-figure check). When
  finalized, delete the losing page.
- **Wednesday advisor meeting**: Nick asked for a recurring Wednesday
  morning meeting during the advisor-feedback session; never set up
  (needs time + invitees, then create via Google Calendar).
- **Dentrix article republish** when the integration ships: re-add
  catalog entry + body (source in `~/Downloads/Web articles/`), remove
  the temporary redirect in `next.config.ts`.
- **SEO follow-through** (mostly user actions): confirm
  Capterra/G2/Software Advice listings went live, keep posting GBP
  updates (~1 article/week), send the press pitch, ask pilot practices
  for backlinks, watch Search Console impressions.
- **Customer testimonials with `Review` JSON-LD**: the home section is
  live (2026-12-09) but has no ratings, and Google shows no stars for
  self-serving reviews on a business's own site, so no markup was added.
- **Blog routine → cloud** (optional): the local launchd job only runs
  when the Mac is awake; move to a cloud Routine once the routine
  files live in a git repo.
- **Investor page polish items** (low priority, awaiting feedback):
  Laura's real photo (currently LC initials avatar — replaced by an
  inline JSX swap on `InvestorsContent.tsx`); real backer SVG/PNG
  logos (currently text spans `nxtMOVE / NEWHOLD / VISA / KASU /
  Blaze Technologies` in the older versions, now removed from the
  6-section snapshot — re-add if Nick wants logos back); Google
  Business Profile phone number is intentionally not added because
  the public number attracts robocaller spam (user decision).

### Decisions made this session worth remembering

- **Public phone policy**: number is kept on the marketing contact
  page and in the Organization JSON-LD, but intentionally NOT added
  to the Google Business Profile (mass-scraped, drives robocaller
  spam). Same number is in `llms.txt` by design for consistency.
- **DMARC `rua` inbox**: aggregate reports go to `support@caselink.net`
  by design. If the volume becomes annoying, three options for Nick:
  (1) Gmail filter to skip-inbox + label "DMARC", (2) free dashboard
  like dmarcian.com or dmarc.postmarkapp.com, (3) move `rua` to a
  dedicated `dmarc@caselink.net` alias via an IONOS DNS edit.
- **Investor page metaphor**: each section is one substantial PANEL
  with consistent chrome (header bar with number / title / status),
  NOT a scatter of decorative cards. Mouse-follow spotlight on every
  panel for live feel. Light theme everywhere, no dark sections,
  Satoshi only (the spec at `/Users/kasu/Downloads/CaseLink_Investor_
  Snapshot_Content.md` was the source of truth — re-read it before
  making structural changes).
- **Top-nav CTA on `/investors`**: light-touch translucent-white pill
  with thin rotating conic-gradient outline, NOT a heavy gradient
  body. The user explicitly rejected the heavy variant.
- **Where-it-goes flow viz**: must be small perfect dots (r=2.5 / r=2)
  using `preserveAspectRatio="xMidYMid meet"`, NEVER stretched
  ellipses. Lines are thin (1.5-2px dashed), NEVER thick blocks.
- **Today hub centre**: must be a generous white circle with the real
  `/logo-mark.svg` inside, with breathing room. NOT a dark sphere
  with "CL" text. The traveling triangle must pass UNDER the hub
  (hub is drawn LAST in SVG order).
- **Blog voice guardrails** live in
  `~/Desktop/CaseLink/Blog article routines/caselink-facts.md` (single
  source of product truth for articles: never invent a CaseLink
  metric, not a PMS, no patient scheduling, HIPAA broad posture only,
  byline "CaseLink Team", no competitor names).

## Don'ts

- **Don't break desktop while fixing mobile.** Scope mobile changes
  inside `@media (max-width: ...)` blocks. Verify both widths.
- **Don't regress brand voice.** No em dashes, no ellipses, no
  semicolons in prose, no SaaS clichés, no emojis.
- **Don't reintroduce Plus Jakarta Sans.** Satoshi is the brand font.
- **Don't add dead links** (Careers, Press, Privacy unless built, BAA
  template).
- **Don't replace the semantic CSS classes** in `globals.css` with
  Tailwind utility classes. The design system lives there.
- **Don't name competing referral platforms** anywhere (see conventions).
- **Don't complicate the article-image workflow** — exact files from the
  Image temp folder only, no searching, no resizing (see conventions).

---

@AGENTS.md
