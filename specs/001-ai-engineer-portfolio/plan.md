# Implementation Plan: AI Engineer Portfolio

**Branch**: `001-ai-engineer-portfolio` | **Date**: 2026-08-02 | **Spec**: [spec.md](./spec.md)

**Input**: Feature specification from `/specs/001-ai-engineer-portfolio/spec.md`

## Summary

Build a premium, recruiter-friendly, single-page portfolio for Muhammad Atif Khan that
converts his ATS resume into a static, pure-frontend site targeting AI Engineer, ML
Engineer, Python Developer, and Generative AI roles. Implemented as one `index.html`
(no framework), styled with an external CSS layer (design tokens, layout, components,
responsive, animation), and progressive-enhancement JavaScript (navigation, smooth
scroll, active-state, typing effect, AOS scroll animations, contact affordances). The
page is structured top-down: Hero, About, Skills, Projects, Experience, Education,
Current Learning, Contact, Footer, behind a sticky nav. Output is a static folder
deployable to GitHub Pages or Netlify with Lighthouse >90 across the four axes.

## Technical Context

**Language/Version**: HTML5, CSS3, JavaScript ES6+ (modern evergreen only)

**Primary Dependencies**: Bootstrap 5 (CSS/JS bundle), Bootstrap Icons, AOS
(Animate On Scroll). Optional: Typed.js (typing effect).

**Storage**: N/A — no backend, no database, no build step. All content is static
markup and assets committed to the repo.

**Testing**: Manual/UAT per `quickstart.md` plus Lighthouse audits (Performance,
Accessibility, SEO, Best Practices ≥ 90).

**Target Platform**: Static web — desktop, laptop, tablet, mobile (modern evergreen
browsers: Chrome, Edge, Firefox, Safari).

**Project Type**: Static one-page website (frontend-only application)

**Performance Goals**: Lighthouse ≥ 90 on Performance, Accessibility, SEO, Best
Practices; near-instant interactive load for small asset payload.

**Constraints**: Pure frontend only; MUST NOT use React/Next/Vue/Angular/Tailwind/TS/
jQuery/Node/backend frameworks; subtle animations only; resume-faithful content.

**Scale/Scope**: Single page, ~10 sections, 6 project cards, 3 experience/education
timelines — scope fixed by spec FR-001…FR-014.

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

Constitution gates derived from `.specify/memory/constitution.md`:

1. **Pure Frontend, Mandatory Stack** — MUST use only HTML5/CSS3/JS/ES6+/Bootstrap 5/
   Bootstrap Icons/AOS; MUST NOT use React/Next/Vue/Angular/Tailwind/TS/jQuery/Node.
   → **PASS** (planned stack conforms).
2. **Resume-Faithful, Single-Page Scope** — single page; content from ATS resume; no
   invented achievements; no backend/admin/CMS/blog.
   → **PASS** (single `index.html`; content sourced from resume; no backend).
3. **Premium, Minimal, Mobile-First Design** — clean, modern, professional, mobile-first.
   → **PASS** (design system + responsive strategy below).
4. **Performance, Accessibility, SEO** — Lighthouse 90+, semantic + heading hierarchy +
   alt text + keyboard; meta/OG per Constitution. → **PASS** (devices/SEO/a11y strategy below).
5. **Maintainable, Reusable, Future-Ready** — external CSS/JS only, no inline, reusable
   classes, clean structure, future additions (dark mode, more projects, backend contact,
   blog) without redesign. → **PASS** (tokens + CSS variables + module JS make dark
   mode and additions non-breaking; see Future-Ready).

All gates pass; no Complexity Tracking violations are required.

## Project Structure

### Documentation (this feature)

```text
specs/001-ai-engineer-portfolio/
├── plan.md              # This file (/speckit-plan output)
├── research.md          # Phase 0 output
├── data-model.md        # Phase 1 output (content entities and skills)
├── quickstart.md        # Phase 1 output (validation guide)
├── contracts/           # Phase 1 output (DOM/section contract + content contract)
└── tasks.md             # Phase 2 output (/speckit-tasks - NOT created by /speckit-plan)
```

### Source Code (repository root — Option 1: Single static project)

```text
portfolio/
├── index.html               # Single page: all 10 sections + head SEO meta
├── css/
│   ├── style.css             # Global, variables/tokens, typography, base
│   ├── components.css        # Cards, buttons, timeline, progress bars, navbar
│   ├── responsive.css        # Breakpoint overrides (mobile-first)
│   └── animations.css        # AOS tuning + hover/typing/transition helpers
├── js/
│   ├── main.js               # Entry: init modules on DOMContentLoaded
│   ├── navigation.js         # Navbar toggle, active-section highlight
│   ├── scroll.js             # Smooth scroll + Back-to-Top visibility
│   ├── typing.js             # Hero typing effect (Typed.js or native)
│   ├── animations.js         # AOS init + reduced-motion guard
│   ├── contact.js            # Contact affordances (mailto wiring)
│   └── utilities.js          # DOM helpers, throttle, format small utils
├── assets/
│   ├── images/               # hero-photo.jpg (placeholder), og-image.jpg
│   ├── icons/                # (optional) custom SVG icons if needed
│   ├── resume/              # resume.pdf (candidate-provided, real file)
│   └── favicon/              # favicon.ico + SVG/apple-touch icon
├── vendor/                    # Bootstrap 5 & Bootstrap Icons & AOS (& Typed)
│   ├── bootstrap/css/bootstrap.min.css
│   ├── bootstrap/js/bootstrap.bundle.min.js
│   ├── bootstrap-icons/font/bootstrap-icons.css + fonts/
│   ├── aos/css/aos.css
│   ├── aos/js/aos.js
│   └── typed/typed.umd.js    # optional; only if native typing not used
├── robots.txt
├── sitemap.xml
└── 404.html                  # lightweight 404 for hosting hygiene
```

**Structure Decision**: Single static project at repository root. Chosen because the
project is a pure one-page frontend (Constitution mandates no backend/build tooling).
Bundling NOT used (@no minification/steps in CI); vendor CSS/JS referenced via
`vendor/` and production files provided minified directly. This keeps deployment to
GitHub Pages/Netlify as a plain file copy.

## 4. HTML Architecture (semantic sections)

`index.html` is one document; each section is a landmark with a single `id` matching a
nav link. Heading discipline: one `h1` (Hero name) only, one `h2` per section
intro-line, `h3` for sub-blocks/cards.

```text
<!DOCTYPE html><html lang="en">
<head>
  meta charset + viewport; title; description; OG; favicon links;
  preconnect(cdn-ext resource hints where relevant); link vendor CSS; link our css/
</head>
<body>
  <header>            Sticky nav: <nav class="navbar"> brand + .collapse toggler
                      + links: About, Skills, Projects, Experience, Education,
                      Current Learning, Contact  (Home = brand). Bootstrap + AOS.
  </header>
  <main>
    <section#home>    HERO: name (h1), typed title line, summary, 2 CTAs
                      (Download Resume → assets/resume/xxx.pdf; View Projects →
                      #projects), social icons, profile photo placeholder)
    <section#about>   JOURNEY: roles (Lecturer, AI Engineer, Python Dev, ML, GenAI);
                      short paragraphs + feature chips.
    <section#skills>  Categories as Bootstrap cards + Bootstrap progress bars;
                      7 groups (Programming, AI/ML, Frameworks, Databases,
                      AI Tools, Deployment, Soft).
    <section#projects> 6 project cards (name, blurb, stack, features, GitHub btn);
                      hover lift; AOS fade-up.
    <section#experience>  Timeline: Lecturer CS, Govt College Peshawar, May 2024 – Present; responsibilities bulleted.
    <section#education>   Timeline cards: M.Sc, B.Sc, F.Sc CS.
    <section#learning>    Current Learning chips: Pydantic AI, CrewAI, LangSmith,
                      MCP, Claude Code, OpenAI APIs.
    <section#contact>  Contact rows (email, phone, location, LinkedIn, GitHub) +
                      button "Email Me" → mailto: (clarified action).
    <footer>          copyright, quick nav, social icons, Back-to-Top button.
  </main>
</body></html>
```

Nav link IDs map to section ids (`#about`, `#skills`, …). Header is `position: sticky`.
ARIA: `aria-label="Main navigation"`, active link `aria-current="page"` toggled by JS
(spring active highlight).

## 5. CSS Architecture

- **Tokens/Variables** (`:root`): `--color-bg`,`--color-surface`,`--color-text`,
  `--color-muted`,`--color-accent`,`--color-accent-soft`,`--radius`,`--shadow`,
  `--font-sans`, `--font-serif`(optional accent), spacing scale `--space-1…--space-8`,
  `--z-nav`,`--transition`. Tokens in `style.css` are the single place to change theme
  (future dark mode = an override set of tokens) — architecture-ready.
- **Typography**: system font stack first (`-apple-system, Segoe UI, Roboto…`) for
  performance; optional accent display font loaded locally (no render-blocking).
  `clamp()` fluid type for headings.
- **Colors**: light theme (clarified default) — soft page background, dark-elegant
  accents; contrast-checked pairs against WCAG-AA.
- **Layout**: Bootstrap grid (containers/rows/cols) for section scaffolding; custom
  flex/grid for Hero split, skill categories, timeline, project grid.
- **Utilities**: minimal project utilities (` .section-pad`, `.section-title`,
  `.chip`, `.timeline-line`) as reusable classes; prefer Bootstrap utilities where present.
- **Components**: BORDERential classes scoped to `.navbar`, `.project-card`,
  `.skill-bar`, `.timeline`, `.btn-hero`, `.social-link`.
- **Responsive**: in `layout.css` — mobile-first `min-width` media queries at Bootstrap
  breakpoints (see §8).
- **Animations**: `animations.css` — AOS edge/helper overrides, `@media
  (prefers-reduced-motion)` to strip transitions, hover lift/slide-up, transition vars.

To avoid inline styles (Constitution), all presentational styling lives in these
external sheets; utilities applied via class names only.

## 6. JavaScript Architecture

Pure ES6+ modules (IIFE or simple ES modules), all defer-loaded after DOM, grouped by
concern. No jQuery.

- **main.js** — bootstrap exec of module inits when `DOMContentLoaded`; single entry point.
- **navigation.js** — toggle/collapse helper, `.active`/`aria-current` update on scroll
  (`scrollspy`-like), sticky header shadow on scroll.
- **scroll.js** — smooth scroll for anchor links (CSS `scroll-behavior: smooth` + JS
  fallback), Back-to-Top visibility.
- **typing.js** — Hero typed effect (either small native interval or Typed.js) - degrade
  gracefully if `prefers-reduced-motion` or JS disabled.
- **animations.js** — initialize AOS (subtle durations/offsets), respect reduced-motion,
  no-op if AOS assets or JS absent.
- **contact.js** — wire "Email Me"/contact button to `mailto:` to real inbox; simple
  (e.g., clipboard or link) affordances; no backend.
- **utilities.js** — `$`, `$$`, `onScroll`/throttle wrapper, `format` small helpers.

All scroll-based behaviors use throttled scroll listeners or IntersectionObserver for
performance. No jQuery; no inline event handlers in HTML (Constitution).

## 7. Bootstrap Strategy

- **Grid**: `.container` + `.row`/`.col-*` with responsive breakpoints for all section
  scaffolds; one consistent content width.
- **Cards**: `.card` + `.card-body` reused for skills categories and project cards,
  customized via component overrides (shadow/radius tokens) — no duplicate structure.
- **Navbar**: Bootstrap's `.navbar` + `.navbar-toggler` / `.collapse` for the
  responsive (hamburger) nav; brand as Home.
- **Buttons**: `.btn` + `.btn-primary`/`.btn-outline-primary` (mapped to tokens) for
  CTAs and social/GitHub actions; consistent size/spacing classes.
- **Utilities**: spacing, flex, text, display utilities to keep custom CSS minimal
  and DRY.
- **Bootstrap Icons**: `<i class="bi bi-...">` for social links, contact glyphs,
  feature marks, GitHub, copyright accents — consistent, scalable, no image assets.
- Bootstrap bundle JS loaded once for collapse behavior; our JS builds on top.

## 8. Asset Management

- **Images**: `assets/images/` — `profile.jpg` (or an SVG placeholder) referenced from
  Hero with `width`/`height` set and descriptive `alt`; project thumbnail placeholders
  optional; all raster sized appropriately (no huge source).
- **Resume**: `assets/resume/<name>.pdf` — the candidate's real PDF (per clarification);
  button points here; final file swapped before launch.
- **Icons**: Bootstrap Icons (fonts loaded via `vendor`); no extra raster icons needed.
- **Favicon**: `assets/favicon/` with `favicon.ico`, `favicon.svg`, `apple-touch-icon`.
  Linked in `head` (Constitution SEO).
- `vendor/` holds Bootstrap, Bootstrap Icons, AOS (and optional Typed) so the repo is
  self-contained, no CDN runtime dependency (works offline/static).

## 9. Responsive Strategy (mobile-first)

Bootstrap5 breakpoints change `layout.css` — single-column stack default; progressively
grid at larger sizes.

| Breakpoint | Range      | Behavior |
|------------|-----------|----------|
| Mobile     | <576px | Single-column; hamburger nav; hero stacks; cards/1col; contact row stack; timeline single rail |
| (sm)       | ≥576px  | Slightly larger hero text; skill cards 1–2 col |
| Tablet (md)| ≥768px  | Two-col grids for projects/skills; nav collapses to burger by default via Bootstrap `.collapse` |
| Laptop (lg)| ≥768px  | Nav expands full; skills/projects 3-col; hero 2-col (text + photo) |
| Desktop (xl/xxl) | ≥1200px | Comfortable max-width container; timeline wide; 3-4 col grids |

Layout must reflow with no horizontal overflow (SC-002). Tap targets ≥ 44px on touch.

## 10. Animation Strategy (subtle only)

- **AOS**: applied to section intro and cards/blocks with conservative
  `data-aos="fade-up"` / `data-aos-duration="500"` and small offsets; used for Hero
  optional (or fade-in-on-load).
- **Scroll / nav**: `scroll-behavior: smooth` for anchor links; Back-to-Top fade-in
  on scroll.
- **Hover**: gentle card lift + shadow transition on `.project-card`; button color
  shift; skill bar an shrink-in on scroll (via AOS or native).
- **Typing**: Hero role typed effect (native or Typed.js) with blinking caret;
  progressive — no typing if reduced-motion or JS off.
- **Reduce**: `@media (prefers-reduced-motion: reduce)` disables
  animations/transitions (Constitution & SC-005). Fade/slide/typing only; no
  scroll-jack, no particle, no overview.

## 8. Performance Strategy

- **Minified**: ship minified vendor CSS/JS (Bootstrap bundle.min, etc.); keep custom
  CSS/JS lean, concatenated/minified before deploy (manual; no build).
- **Optimized images**: provide compressed, correctly-sized JPG/WebP; set explicit
  dimensions to avoid CLS; `loading="lazy"` on below-fold images (Hero photo eager);
  `width`/`height`/`alt`.
- **Minimal JS**: only the modules above; vendor bundle once; no duplicate libs.
- **DOM efficiency**: IntersectionObserver/throttled scroll; avoid layout thrash;
  cache `querySelector`s; defer non-critical script (AOS) until idle.
- **Lighthouse 90+** on Performance, Accessibility, Best Practices, SEO — validated in
  `quickstart.md`.

## 9. SEO Strategy

- **Semantic HTML**: correct elements (`<header><nav><main><section><footer><h1..h6>`,
  landmarks); single `h1`.
- **Meta**: descriptive, keyword-aligned `<title>` (Muhammad Atif Khan — AI Engineer,
  LLM Engineer, Python Developer); `<meta name="description">`; canonical URL.
- **Open Graph**: `og:title`, `og:description`, `og:type`, `og:image`, `og:url` + Twitter
  cards; image at `assets/images/og-cover.png`.
- **Favicon** links (per §8).
- **robots.txt** — allow indexing; **sitemap.xml** — single canonical URL.
- **Image alt text**; heading hierarchy; descriptive anchor text for GHA/GitHub.

## 10. Accessibility Strategy

- **Semantic**: correct landmarks + heading outline (h1→h2→h3); no heading-skips.
- **Keyboard**: full tab-order; focusable nav toggle and buttons; focus-visible
  outlines; Back-to-Top focusable; skip-to-content link.
- **ARIA**: `aria-label` on nav, icon-only buttons; `aria-current="page"` active nav;
  `aria-live` for typing status (optional); proper roles for timeline.
- **Alt text** on all images; `aria-hidden="true"` on decorative/icon glyphs.
- **Contrast**: color pairs WCAG AA; no text on low-contrast accent.
- **Reduced motion** respected (SC-5).

## 9. Browser Compatibility

Support modern evergreen: **Chrome, Edge, Firefox, Safari** (latest 2 versions).
- Use widely-supported ES6+ (no bleeding-edge); CSS `clamp`, `scroll-behavior`,
  IntersectionObserver are safe in modern browsers.
- Vendor-free (no build), but tested static in all four before/after deploy.
- iOS-safe: no fixed-100vh traps; `env(safe-area-inset)` padding in nav.

## 14. Deployment Strategy

Static-output-ready for both hosts (both are static CMS-free hybrids; no special build):

- **Manual/plain**: build a `dist/` folder (copy minified files) → drag-and-drop or push.
- **GitHub Pages**:
  - Repo → Settings → Pages → Source: Deploy from branch `main`, folder `/root` (or
    `/docs`) — point endpoint to the root of the static site.
  - Add CNAME if custom domain later.
- **Netlify**:
  - Import/Clean project; Build command: (none — static) `Publish directory:` `./`
    (or `dist/`); no environment needed wiring; deploy.
- Both support `robots.txt`/`sitemap.xml` no configuration.

Provide both deployment modes in quickstart's Validation with commands (manual copy)
since no build system is present.

## 15. Implementation Roadmap (sequence)

1. **Setup & scaffold** — create folder structure, `git init`, `.gitignore`, copy
   vendor libs (Bootstrap, Icons, AOS, optional Typed); stub `index.html` + CSS/JS files.
2. **Head/SEO + base layout**: meta tags, favicons, OG, `robots.txt`, `sitemap.xml`;  B to.
3. **Nav & Hero**: Bootstrap navbar + collapse; hero with name/role/typing/CTA/socials/pic.
4. **About + Skills**: about text/chips; skill category cards + progress bars.
5. **Projects**: 6 project cards (content= ATS resume; GitHub links placeholder-safe);
   hover animation + AOS.
6. **Experience + Education + Current learning**: timeline components; education cards;
   learning chips.
7. **Contact + Footer**: contact rows, "Email Me" mailto; footer with quick nav/socials,
   Back-to-Top.
8. **JS wiring**: navigation active-state; smooth scroll; typing; animations; contact.
9. **Animations + reduced motion**: AOS init + prefers-reduced-motion overrides.
10. **Responsive polish**: test breakpoints all 4 classes; fix any overflow.
11. **Accessibility pass**: keyboard, focus, ARIA, contrast, heading scan.
12. **Performance**: minify, lazy-load, CLS check; run Lighthouse (all). Fix to ≥90.
13. **Content fill**: replace placeholders with candidate's real `photo`, `resume.pdf`,
    GitHub/social/LinkedIn/phone/email/location.
14. **Deploy**: GitHub Pages + Netlify (per §14); verify live (device-agnostic).
15. **Acceptance**: run `quickstart.md` scenarios (US1-4, SC-1..6) and re- Lighthouse.

## Complexity Tracking

> No Constitution-check violations. Empty (nothing to justify).

## Assumptions & Dependencies (inherited from spec)

- Real resume PDF, GitHub URLs, social/LinkedIn/contact/location supplied by the
  candidate at step 13 (spec Assumptions + clarifications).
- Static hosting (GitHub Pages/Netlify) is available; no server requirements.

## Phase 0/1 Artifacts

- `research.md` — technology/design-decisions (below: Bootstrap-not-CDN,
  external-CSS strategy, native-vs-Typed, AOS config, hosting fit).
- `data-model.md` — content entity definitions (Profile, Project, Skill, Experience,
  Education, Learning Topic, Contact, Nav) and their field mapping from the resume; no
  runtime data (static content in HTML/optional JS data array).
- `contracts/` — the static-content contract (HTML section IDs, entity field→markup
  mapping, mailto + link contracts for CTA/GitHub/social) so tasks-can-fill content
  consistently. Lightweight (an application contract, not a code API).
- `quickstart.md` — run validation: open page, verify sections/detail, click CTAs,
  keyboard/nav, responsive widths, Lighthouse ≥ 90, reduced-motion, offline/JS-off safety.