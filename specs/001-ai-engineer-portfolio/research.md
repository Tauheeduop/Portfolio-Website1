# Research: AI Engineer Portfolio

Phase 0 output — consolidates technology/design decisions. No external research was
needed beyond standard practice because the Constitution (mandatory stack) and the
spec/clarifications fixed every high-impact decision. These entries record the
Decision/Rationale/Alternatives for traceability.

## Decision R1 — Bootstrap 5 as primary layout/component system

- **Decision**: Adopt Bootstrap 5 (CSS + `bootstrap.bundle.min.js`) as the component/
  grid system, kept in a self-contained `vendor/` folder.
- **Rationale**: Constitution mandates Bootstrap 5; native grid, cards, navbar (with
  hamburger collapse), utilities, and consistent component behavior reduce custom CSS
  and meet the "Bootstrap components + reusable classes" principle. Self-hosting via
  `vendor/` avoids runtime CDN dependence (works offline/static).
- **Alternatives considered**: CDN link (rejected: external runtime dependency and
  extra FOUC risk); writing all CSS from scratch (rejected: duplicates Bootstrap, more
  code to maintain).

## Decision | External layered CSS, no inline styles

- **Decision:** Four external sheets — `style.css` (tokens/global/base),
  `components.css`, `responsive.css`, `animations.css`.
- **Rationale:** Constitution prohibits inline CSS and demands reusable classes and a
  clean, future-ready structure. CSS variables (tokens) give a single edit point for
  theming, enabling a later dark-mode override without a redesign.
- **Alternatives considered:** Single monolithic sheet (rejected: harder to maintain);
  CSS-in-JS / preprocessor build (rejected: no build allowed, CSS3 only).

## Decision — Typing effect: native-first with optional Typed.js

- **Decision:** Build a small native interval-based typing effect for the Hero, with a
  graceful no-op path; treat Typed.js (vendored) as an optional upgrade only if native
  proves visually inadequate.
- **Rationale:** The Constitution lists Typed.js as optional "only if justified"; the
  spec (FR-003) requires a typing effect. A ~20-line native implementation satisfies the
  requirement, adds negligible payload, and honors `prefers-reduced-motion`.
- **Alternatives considered:** AOS "typing" wrapper (rejected: unnecessary abstraction);
  Always loading Typed.js (rejected: extra ~30 KB for a trivial effect).

## Decision — AOS for scroll animations, `prefers-reduced-motion` respected

- **Decision:** Use AOS with conservative `data-aos="fade-up"`, short durations, and a
  global override to disable all animation under `prefers-reduced-motion`.
- **Rationale:** Constitution/Hspecs require subtle, progressive, accessible scroll
  animations while keeping Lighthouse >90. AOS is the mandated library; honoring
  reduced-motion meets SC-005 and section/section animation principles.
- **Alternatives considered:** Custom IntersectionObserver animation (rejected: more
  code than necessary, AOS mandated); heavy per-element animate (rejected: violates
  subtle-only rule).

## Decision — Static hosting on GitHub Pages / Netlify, no build step

- **Decision:** Ship a plain static folder deployable by feed with no build command.
- **Rationale:** With no bundle/no backend and vendored libs, the site is a single copy.
  Both hosts serve `index.html`/`robots.txt`/`sitemap.xml` with zero configuration.
- **Alternatives considered:** A bundler (vite/webpack) (rejected: violates pure-frontend
  and adds toolchain); a backend CI pipeline (rejected: outside Constitution scope).

## Browser matrix — modern evergreen only

- Target Chrome, Edge, Firefox, Safari (latest 2 versions). CSS `clamp`, smooth-scroll,
  `IntersectionObserver` are safe here; no build transpilation.