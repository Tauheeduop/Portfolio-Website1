# UI / DOM Contract — AI Engineer Portfolio

Phase 1 output. This contract defines the fixed, testable surface of the single-page
application so implementation and acceptance are unambiguous. It is a *markup contract*
(static content), not a runtime API.

## 1. Page identity

- `index.html` is the only page. `lang="en"`. One `h1` (profile name in Hero); one
  `h2` per section; `h3` for sub-blocks/cards. No heading-level skips (a11y/HSEO).

## 2. Sections (order & ids)

| Section | `id` | Content |
|---------|------|---------|
| Hero | `home` | name, typed roles, intro, summary, CTAs, socials, photo |
| About | `about` | journey text + identity chips |
| Skills | `skills` | 7 category cards w/ progress bars |
| Projects | `projects` | 6 project cards + GitHub buttons |
| Experience | `experience` | timeline (Lecturer CS, Govt College Peshawar) |
| Education | `education` | 3 timeline cards (M.Sc/B.Sc/F.Sc) |
| Current Learning | `learning` | 6 learning chips |
| Contact | `contact` | email/phone/location/LinkedIn/GitHub + "Email Me" |
| Footer | (footer) | copyright, quick nav, socials, Back-to-Top |

Top-level `<main>`, `<header>`, `<nav>`, `<footer>` landmarks. Sticky header.

## 3. Link / action contract (acceptance-testable)

- **Nav links** `→<#about|#skills|#projects|#experience|#education|#learning|#contact>`:
  smooth-scroll; active link gets `aria-current="page"` at the section in view.
- **"Download Resume"** → `assets/resume/<name>.pdf` (real file; must download as PDF).
- **"View Projects"** → `#projects`.
- **Project GitHub buttons** → external `https://github.com/...` (real URLs).
- **Social icons (Hero/Footer)** → `mailto:`, LinkedIn, GitHub, phone — reachable,
  appropriate target/rel.
- **"Email Me" / Contact button** → `mailto:<email>` (requires local mail client; opens
  pre-addressed) — resolves clarified contact action.
- **Back-to-Top** → scrolls to top; visible after scroll > threshold.

## 4. Accessibility contract

- All icon-only elements carry `aria-label`; decorative glyphs `aria-hidden="true"`.
- Alternate text on the hero photo & any project images.
- Nav toggle operable by keyboard; focus-visible outlines present.
- `prefers-reduced-motion: reduce` disables animations/transitions (SC-005).

## 5. Content contract source

- Content fields per `../data-model.md`; values come from the ATS resume
  (Constitution: no invented achievements). Placeholders remain marked `TODO(ASSET)` on
  the single domain: photo, resume PDF name, GitHub/social URLs, real email/phone/location —
  replaced at step 13 of the plan.

## 6. SEO contract

- `<title>`, `<meta name="description">`, canonical, Open Graph (`og:title`,
  `og:description`, `og:type=website`, `og:image`, `og:url`) + Twitter cards;
  `favicon` links; `robots.txt` (allow); `sitemap.xml` (single canonical URL).

## 7. No-go (Cons res)

- No React/Next/Vue/Angular/Tailwind/TS/jQuery/Node — reject at review.
- No inline `style=`/inline `on*=` handlers; no backend side effects.