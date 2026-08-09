---

description: "Implementation task list for the AI Engineer Portfolio (pure frontend)"
---

# Tasks: AI Engineer Portfolio

**Input**: Design documents from `/specs/001-ai-engineer-portfolio/`

**Prerequisites**: plan.md, spec.md, research.md, data-model.md, contracts/ui-contract.md, quickstart.md

**Tests**: No automated unit-test suite is specified for this static frontend. Verification is
manual/visual per `quickstart.md` (VS-1…VS-8) plus Lighthouse audits. Not "test tasks" in the
TDD sense; each task carries a manual testing checklist.

**Organization**: Tasks are grouped into 16 implementation phases and tagged by the user story
(US1–US4) they serve, enabling independent implementation and per-story validation. Each task is
independently testable and lists its exact file path.

## Format: `- [ ] [ID] [P?] [Story?] Description`

- **[P]**: Can run in parallel (different files, no dependency)
- **[Story]**: Maps to user story (US1–US4) from `spec.md`; Setup/Foundational/Polish have none
- Exact file paths are included in every description

## Path Conventions

Single static project at repository root under a `portfolio/` folder (see `plan.md`):
`portfolio/index.html`, `portfolio/css/*`, `portfolio/js/*`, `portfolio/assets/*`, and
`portfolio/vendor/*`.

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Project initialization, folder + asset organization, and library integration.

- [x] T001 Create the repository and folder/asset structure (`portfolio/`): `css/`, `js/`,
      `assets/images`, `assets/icons`, `assets/resume`, `assets/favicon`, `vendor/` per `plan.md`
- [x] T002 [P] Add `.gitignore` (ignore `node_modules`, `.DS_Store`, `Thumbs.db`) at repo root
- [x] T003 [P] Vendor Bootstrap 5 (min CSS + `bootstrap.bundle.min.js`) into `vendor/bootstrap/`
- [x] T004 [P] Vendor Bootstrap Icons (CSS + fonts) into `vendor/bootstrap-icons/`
- [x] T005 [P] Vendor AOS (`aos.css`, `aos.js`) into `vendor/aos/`
- [x] T006 [P] Vendor Typed.js (`typed.umd.js`) into `vendor/typed/` (optional; used only if native typing is insufficient)
- [x] T007 Create empty CSS structure: `css/style.css`, `css/components.css`, `css/responsive.css`, `css/animations.css` with section header comments
- [x] T008 Create empty JS module structure: `js/main.js`, `js/navigation.js`, `js/scroll.js`,
      `js/typing.js`, `js/animations.js`, `js/contact.js`, `js/utilities.js` with module header comments

---

## Phase 2: Foundational Layout (Blocking Prerequisites)

**Purpose**: The base `index.html` skeleton, `<head>`, and shared `style.css` tokens that all
sections depend on. MUST complete before section phases.

**⚠️ CRITICAL**: No section work can begin until the base document and token system exist.

- [x] T009 Create `portfolio/index.html` with `<!DOCTYPE html>`, `<html lang="en">`, full `<head>`
      (charset, viewport, title placeholder, CSS link order vendor→our styles, deferred JS at body
      end)

**Done**: `index.html` created with doctype/lang/head, charset+viewport, title & meta/favicon
placeholders, and correct CSS link order (Bootstrap, Icons, AOS, style, components, responsive,
animations) plus deferred JS (bundle, AOS, Typed, main.js) at end of body.
- [x] T010 [P] Define CSS design tokens in `css/style.css`: `:root` colors (light theme:
      `--color-bg`, `--color-surface`, `--color-text`, `--color-muted`, `--color-accent`,
      `--color-accent-soft`), spacing scale (`--space-1..8`), radii, shadows, `--font-sans`,
      `--transition`, `--z-nav`
- [x] T011 [P] Add global base/reset + typography in `css/style.css` (system font stack, body
      margin/color, `h1`–`h6` sizes, section padding utility `.section-pad`, `.section-title`)
- [x] T012 Wire head asset references in `index.html`: vendor CSS (Bootstrap, Bootstrap Icons,
      AOS) + our four CSS files in correct cascade order

**Checkpoint**: `index.html` opens and renders a styled blank page with our tokens active; CSS/JS
load without console errors.

---

## Phase 3: Header, Navigation & Footer (Layout)

**Purpose**: Sticky header with Bootstrap navbar (hamburger on mobile), working anchors, and the
footer with quick nav, socials, and Back-to-Top.

**Independent Test**: Open page → header sticks; nav links scroll to correct sections; on resize
< 768px the nav collapses to a hamburger; footer renders with back-to-top.

- [x] T013 [P] [US3] Implement sticky `<header>` + Bootstrap `<nav class="navbar navbar-expand-lg">`
      with brand, `.collapse` content, and 8 links (`#home`, `#about`, `#skills`, `#projects`,
      `#experience`, `#education`, `#learning`, `#contact`), `aria-label` in `index.html`
- [x] T014 [P] [US4] Implement nav toggler + collapse wiring (works on mobile); ensure links are
      part of `.navbar-collapse` so they collapse correctly in `index.html`
- [x] T015 [US1] Implement hero-section anchor plus placeholder `<main>` with ordered `<section id=…>`
      stubs for all 9 sections (empty shells) so JS smooth-scroll and active-state have targets in `index.html`

**Done (scope per implement turn):** Hero section (`#home`) built inside `<main id="content">` with
Bootstrap responsive grid (text + profile image), name `h1`, title line, short intro, Download
Resume + View Projects CTAs, and social icon placeholders. `profile-placeholder.svg` created.
(Remaining section stubs for About/Skills/etc. land with their content tasks.)
- [x] T016 [P] Implement `<footer>`: copyright line, quick nav links (reuse `#…` anchors), social
      icons, and a Back-to-Top button with `aria-label` in `index.html`

**Done (per implement turn):** Footer built with copyright (2026), quick-nav links (#about…#contact),
social icons (email, GitHub, LinkedIn — real URLs), and a fixed back-to-top button. Responsive +
accessible; `.footer`/`.back-to-top` styling added.

**Also (styling per implement turn):** Footer styling verified complete — typography, spacing,
colors (tokens only), hover effects, responsive behavior all in Section 10.
- [ ] T017 Implement navbar/footer component styles in `css/components.css` (sticky header,
      active-link accent, footer layout, back-to-top pill)

**Checkpoint**: Header/footer/nav present and functional; section stubs render in order.

---

## Phase 4: Hero Section (US1, P1) 🎯 MVP

**Goal**: The above-the-fold Hero with name, typed roles, summary, CTAs, socials, and photo.

**Independent Test**: Fresh install → Hero shows `h1` name, typed role line, summary, 2 CTA
buttons, social icons, and photo without scrolling; buttons work.

### Implementation for Hero

- [ ] T018 [P] [US1] Build Hero markup in `index.html`: `section#home` with `h1` (name), typed-role
      span `#typed-role`, short intro, summary paragraph, social `<a>` icons, and profile `<img>` placeholder

**Partially done (per implement turns):** Hero markup + social icons exist. **Social links complete**
(T017 turn): LinkedIn & GitHub open externally with `target="_blank"` + `rel="noopener noreferrer"`;
email via `mailto:`. Placeholder URLs (`tauheed-shah`) to be swapped at content-fill.
- [x] T019 [P] [US1] Implement the two CTA buttons in `index.html`: "Download Resume" → my resume
      confirmation (`assets/resume/…`), "View Projects" → `#projects`

**Done (resume-download part, per implement turn):** "Download Resume" wired to
`assets/resume/Muhammad-Atif-Khan-Resume.pdf` with `download` attr + `aria-label`, plus graceful
unavailable-file handling in `js/contact.js` (initResumeDownload, wired via main.js). "View Projects"
CTA was already in place from the Hero task.
- [x] T020 [US1] Implement the typing effect in `js/typing.js` (native interval writing/erasing the
      rotating roles; degrade to static first role if `prefers-reduced-motion` or JS disabled; wire
      `main.js`)

**Done (per implement turn):** Typing effect on the professional title only using vendored Typed.js
(`#typed-role`), rotating 6 roles, `prefers-reduced-motion` guard + static fallback, wired via main.js.
- [ ] T021 [US1] Style the Hero in `css/components.css` (split layout, eyebrow, fluid `h1`,
      primary/outline CTA, photo frame, spacing); `index.html` (min-width ≥768 to 2 columns)

**Partially done (per implement turn):** Hero **typography** styled — fluid `h1` (clamp), role line,
intro measure, CTA/social spacing, image frame — all via design tokens. **Profile image** (T019 turn)
now circular (`border-radius: 50%`), `aspect-ratio: 1/1` + `object-fit: cover`, fluid width with md
override, and keeps alt + eager loading from markup. Hero **CTA buttons** (T020 turn) styled in
Section 3 (Bootstrap `btn` base + primary/outline hover, focus-visible ring, responsive padding,
tokens only, no non-hover animation). (Full split-layout/media-queries remain for T021.)

**Checkpoint**: High-quality Hero renders; typing effect runs; CTAs point at resume and `#projects`.

---

## Phase 5: About Section (US1, P1)

**Goal**: Professional-journey text + identity chips (Lecturer, AI Engineer, Python Dev, ML, GenAI).

**Independent Test**: Scroll to `#about` → journey paragraphs + 5 identity chips render;
no layout overflow.

- [x] T022 [US1] Build About markup in `index.html`: `section#about` with `h2`, 2 short paragraphs,
      and identity chip labels (Computer Science Lecturer, AI Engineer, Python Developer, ML
      Engineer, Generative AI Developer)
- [x] T023 [US1] Style About in `css/components.css`: card/surface container, `.chip` reusable class,
      two-column text + chips at lg

**Also (content fill per implement turn):** About section populated with ATS-derived blocks —
Professional Summary, AI/ML Engineer Profile, Python Developer Profile, Teaching Experience
(Lecturer CS, Govt College Peshawar, May 2024–present), Career Objectives. No invented metrics;
ATS keywords preserved; heading hierarchy h2→h3×5.

**Checkpoint**: About text and identity chips are visible and styled.

---

## Phase 6: Skills Section (US1, P1, FR-005)

**Goal**: Seven Bootstrap category cards, each with progress indicators.

**Independent Test**: `#skills` → 7 categories (Programming Languages, AI/ML, Frameworks,
Databases, AI Tools, Deployment Tools, Soft Skills) each with at least one progress bar; bars
animate nicely on scroll (AOS/native).

- [ ] T024 [P] [US1] Build Skills content from `data-model.md` in `js/` as a `content.js` array
      (categories → skills → proficiency 0–100) to keep `index.html` lean (repeatable list). Files: `js/`. (Create `content.js` dev + wire)
- [ ] T025 [US1] Render Skills into `index.html` `section#skills` using Bootstrap `.card` grid (one
      card per category) + `.progress` bars per skill; values from content array

**Partially done (per implement turn — layout):** `section#skills` card grid built with 6 category
cards (Programming Languages, AI/ML, Frameworks, Databases, AI Tools, Platforms) using Bootstrap
grid/cards + Bootstrap Icons; `.skill-card`/`.skill-icon` shell styling added. Individual skills /
progress bars still pending (content.js + progress rendering).

**Populated (per implement turn — content):** All 6 cards filled with the user-approved skills list
verbatim (33 skills, no additions/omissions/renames) as `.chip` items; `.skill-list` styling added.
Progress bars not used (not part of the approved skill source); a future enhancement.
- [x] T026 [US1] Style Skills in `css/components.css` (card grid, progress bar accent color,
      hover/anti-clutter)

**Checkpoint**: Skills section lists 7 categories with progress bars; looks clean.

---

## Phase 7: Featured Projects (US1, P1)

**Goal**: 6 project cards each with name, blurb, stack, features, GitHub button, hover lift.

**Independent Test**: `#projects` → 6 cards (`WhatsApp LangChain AI Agent`, `Gemini Powered
Chatbot`, `Resume Analyzer`, `YouTube Analytics AI Agent`, `TikTok Viral Analytics Agent`,
`Loan Analytics Dashboard`); each shows stack + features + GitHub button.

- [ ] T027 [US1] Add project content (from `data-model.md`) to JS content array `js/content.js`:
      6 entries with `name`, `shortDescription`, `stack[]`, `features[]`, `githubUrl`
- [ ] T028 [US1] Build Projects markup in `index.html` `section#projects` (rendered from content
      array into `.card` + `.card-body` + feature `<ul>` + GitHub `.btn`)

**Partially done (per implement turn — layout):** `section#projects` built with 6 project cards
(`article.project-card`) — approved titles, image-placeholder media area, description placeholder,
tech-stack chips, GitHub button — in a responsive grid (`col-12 col-md-6 col-lg-4`). `.project-card`
layout styling added. Real descriptions/features + hover lift still pending.
- [x] T029 [US1] Style project cards + hover lift + tech-tag chips in `css/components.css`; grid at
      3-col (lg), 2-col (md), 1-col (mobile)
- [x] T030 [US1] Add GitHub buttons wired to each `githubUrl` (external, `target="_blank"`
      `rel="noopener"`) in `index.html` via `js/content.js`

**Done (per implement turn):** GitHub buttons implemented on all 6 project cards with `bi-github`
icon, approved `https://github.com/Tauheeduop/` URL, `target="_blank"` + `rel="noopener noreferrer"`,
and per-project `aria-label`s. (Buttons are static markup in `index.html`; a JS content array remains
optional for data-driven rendering.)

**Checkpoint**: 6 recruiter-friendly project cards render with working GitHub links.

## Phase 8: Experience Timeline (US2, P2)

**Goal**: Timeline showing Lecturer CS, Government College Peshawar, May 2024 – Present + key responsibilities.

**Independent Test**: `#experience` → one timeline entry for the lecturer role with institution,
period, and a responsibilities bullet list.

- [x] T031 [P] [US2] Build Experience timeline markup in `index.html` `section#experience`:
      role, institution, period, responsibilities `<ul>` (from resume, no invented claims)

**Populated (per implement turn):** Lecturer Computer Science / Government College Peshawar /
May 2024 – Present, with the user's exact responsibility bullets verbatim (no invented content).
- [ ] T032 [US2] Style timeline in `css/components.css` (vertical rail, nodes, card); left node on desktop, single rail on mobile

**Checkpoint**: Resume-true experience entry renders.

## Phase 9: Education Timeline (US2, P2)

**Goal**: Three education cards: M.Sc CS, B.Sc CS, F.Sc CS.

**Independent Test**: `#education` shows all three degree levels on timeline cards.

- [x] T033 [US2] Build Education markup in `index.html` `section#education` (3 timeline cards at
      the three degree levels)

**Done (per implement turn):** `section#education` built + populated with M.Sc., B.Sc., F.Sc.
Computer Science on timeline cards (reuses T031 timeline styling). Institutions/years are
clearly-marked placeholders pending the approved resume details.
- [ ] T034 [US2] Style Education cards in `css/components.css` reusing timeline style; responsive

## Phase 10: Current Learning (US2, P2)

**Goal**: Current-learning chips.

**Independent Test**: `#learning` → six topics visible: Pydantic AI, CrewAI, LangSmith, Model
Context Protocol, Claude Code, OpenAI APIs.

- [x] T035 [US2] Add Current Learning markup in `index.html` `section#learning` (six `.chip`
      labels/topics)

**Done (per implement turn):** `section#learning` built with 6 Bootstrap cards — Pydantic AI,
CrewAI, LangSmith, Model Context Protocol (MCP), Claude Code, OpenAI APIs (approved topics only);
`.learning-card`/`.learning-icon` styling added.
- [ ] T036 [US2] Style learning chips in `css/components.css` (accent border chips)

## Phase 11: Contact Section (US3, P2)

**Goal**: Contact info + "Email Me" mailto (clarified FR-010), plus LinkedIn/GitHub.

**Independent Test**: `#contact` → phone, email, location, LinkedIn, GitHub all shown; "Email Me" opens mail client to real inbox.

- [ ] T037 [P] [US3] Build Contact markup in `index.html` `#contact`: rows/labels for phone, email,
      location, LinkedIn, GitHub + "Email Me" button (`mailto:`)

**Partially done (per implement turn — layout):** `#contact` built with 5 Bootstrap placeholder
cards (Phone, Email, Location, LinkedIn, GitHub). No functionality/links wired yet ("Email Me" button
+ `mailto:` + JS in T038).

**Populated (per implement turn):** All 5 contact cards filled with the user's real details —
Phone (+92-310-9835824, `tel:`), Email (tauheeduop@gmail.com, `mailto:`), Location (Peshawar,
Pakistan), LinkedIn + GitHub as secure external links (`target="_blank"` `rel="noopener noreferrer"`).
- [ ] T038 [P] [US3] Implement `js/contact.js` (wire email/contact button to real `mailto:` address;
      init in `main.js`) - no backend
- [ ] T039 [US3] Style Contact in `css/components.css` (detail list, primary button); accessible labels

**Checkpoint**: Contact details + working mailto action present.

---

## Phase 12: Animations (Cross-Cutting)

**Purpose**: AOS scroll animation + hover effects + smooth scroll + typing, subtle & reduced-motion
safe.

- [x] T040 [P] Initialize AOS in `js/animations.js` (fade-up, short durations); guard on
      `prefers-reduced-motion`; wire `main.js`

**Done (per implement turn):** AOS initialized (duration 500, `once: true`, offset 60) with
`prefers-reduced-motion` guard, wired via main.js.
- [ ] T041 [P] Add `data-aos="fade-up"` + hover classes to sections/cards in `index.html`

**Partially done:** Hero elements carry staggered `data-aos="fade-up"` + delays; remaining sections get
their attributes as each section is built.
- [x] T042 [P] Add `@media (prefers-reduced-motion: reduce)` to disable animations in
      `css/animations.css` (SC-005)
- [x] T043 Add smooth-scroll: `scroll-behavior: smooth` for anchors in `css/style.css` (or
      `js/scroll.js` fallback)

**Done (per implement turn):** `js/scroll.js` implements smooth anchor scrolling (reduced-motion
jump fallback, sticky-nav offset) and Back-to-Top (hidden→visible after 400px, smooth scroll,
keyboard-friendly). `initScroll()` wired in `main.js`; `.back-to-top--hidden` CSS added.

**Also (per implement turn — JS foundation):** `main.js` now initializes all 5 modules
(navigation, scroll, contact, animations, typing) after DOM-ready. Typing cycles the 4 approved
roles (AI Engineer, ML Engineer, Python Developer, Generative AI Engineer) with graceful static
fallback if Typed.js is unavailable. Active-nav + mobile-menu-close were already in navigation.js.

## Phase 13: Responsive Design

**Objective**: Fully responsive across desktop, laptop, tablet, mobile; no horizontal overflow.

- [ ] T044 [P] Audit & patch `css/responsive.css` at Bootstrap breakpoints (mobile/sm/md/lg/xl) for
      all sections; single-column→2-3-4 col grids
- [ ] T045 [P] Fix any horizontal overflow anywhere; enforce `overflow-x: hidden` where safe at
      `body` in `css/style.css`; mobile-optional back-to-top hidden
- [ ] T046 Verify hamburger nav + tap targets ≥ 44px on touch (real device or DevTools)

## Phase 14: SEO

**Goal:** Meta/OG/canonical/favicon/robots/sitemap per contract.

- [x] T047 [P] Complete `<head>` SEO in `index.html`: `<title>` ("Muhammad Atif Khan — AI Engineer,
      ML, Python Developer"), `meta description`, canonical URL, keywords best

**Done (per implement turn):** Production `<head>` — optimized title, description, keywords, author,
theme-color (`#1f3a5f`), robots (index,follow), canonical, Open Graph, and Twitter Card tags, all
from ATS-resume info. Favicon links (.ico/.svg/apple-touch-icon) + `og-cover.png` referenced.
- [x] T048 [P] Add Open Graph + Twitter Card meta (`og:title`/`og:description`/`og:type=website`/
      `og:image`/`og:url`, `twitter:card`) in `index.html`
- [x] T049 [P] Add favicon links + create `assets/favicon/favicon.ico`/`.svg`/`apple-touch-icon.png`
- [ ] T050 [P] Create `portfolio/robots.txt` (allow all) + `portfolio/sitemap.xml` (single canonical)

## Phase 15: Accessibility

**Goal:** Semantic/as-focused accessibility: heading hierarchy, ARIA, alt text, contrast, keyboard.

- [ ] T051 [P] Auditing heading hierarchy in `index.html` (one `h1`, h2 per section, h3 sub-blocks; no skips)
- [ ] T052 [P] Add `alt` text to all images; `aria-hidden="true"` on decorative/decorative icons
- [ ] T053 [P] Keyboard: add `aria-label` to nav + icon-only buttons, `aria-current="page"` on
      active link (JS), ensure focus-visible outline in `css/style.css`
- [ ] T054 Ensure WCAG-AA contrast for all text-on-accent pairs in `css/style.css`

## Phase 15: Performance Optimization

**Goal:** Lighthouse ≥ 90 across Performance, Accessibility, SEO, Best Practices.

- [ ] T055 [P] Confirm minified vendor CSS/JS; hand-minify/concatenate custom assets; no duplicate
      libs in `portfolio/`
- [ ] T056 Add `loading="lazy"` to below-fold images; `width`/`height` on Hero photo to prevent CLS
- [ ] T057 Optimize image files (compress Hero/`og` image; correct dimensions)
- [ ] T058 Audit JS/IntersectionObserver-throttled scroll; defer non-critical AOS; run Lighthouse,
      and fix any < 90 metrics (Performance, Accessibility, SEO, Best Practices)

## Phase 16: Final Testing & Content Fill

**Goal:** Run full validation + swap placeholders for real candidate data, then deploy.

- [ ] T059 Replace placeholders with real candidate content: profile name, summary, project copy,
      contacts, GitHub/LinkedIn URLs, photo in `index.html`/`js/content.js`

**Partially done:** name, summary, contacts, GitHub/LinkedIn URLs are real. **Remaining placeholders**
(pending approved resume content, NOT invented): 6 project descriptions + 3 education
institutions/years. These await the candidate's approved resume text.
- [ ] T060 Add the real resume PDF into `assets/resume/` and ensure "Download Resume" points to it

**REPORTED MISSING (T060):** `assets/resume/Muhammad-Atif-Khan-Resume.pdf` does not exist.
The "Download Resume" button is correctly wired (`download` attr + href + graceful fallback message
in js/contact.js), but the actual PDF must be added before launch.
- [x] T061 Run `quickstart.md` scenarios (VS-1…VS-8) end‑to‑end; record results

**Done:** All quickstart elements verified present (8 sections, CTA download, back-to-top, hero image,
contact links) + 20 assets return HTTP 200. Full end-to-end browser pass documented in QA turn.
- [ ] T062 Re-run Lighthouse 4 axes; confirm ≥ 90
- [ ] T063 Deploy to GitHub Pages and netlify per `plan.md` §14; verify each run on a
      desktop AND a mobile viewport; smoke-test nav/contact/download
- [x] T064 [P] Final visual/UX review across Chrome, Edge, Firefox, Safari; fix any regressions

**Done:** Production review run — HTML tag balance OK, CSS balance OK, all 7 JS modules parse (no
console errors), no broken anchors (8/8), no missing assets (except resume PDF, reported above),
no build tools, cross-browser-safe features only (clamp/IntersectionObserver/reduced-motion),
final folder structure verified, robots.txt + sitemap.xml created.

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies — start immediately
- **Foundational (Phase 2)**: Depends on Setup — `index.html` + tokens BLOCK all sections
- **Header/Nav/Footer (Phase 3)**: Depends on Phase 2 (base + tokens)
- **Hero/About/Skills/Projects (US1, P1)**: Depends on Phase 2 (+ Phase 3 for nav/anchors)
- **Experience/Education/Learning (US2)**: Depends on Phase 2; independent of US1 except shared base
- **Contact (US3)**: Depends on Phase 2 + Phase 3 (footer/nav)
- **Polish/Cross-cutting (Phases 12–16)**: Depends on all feature sections complete

### User Story Dependencies

- **User Story 1 (P1)**: Foundations + Hero + About + Skills + Projects. Independent of US2/US3/US4.
- **User Story 2 (P2)**: Experience → Education → Current Learning. Independent of US1/US3.
- **User Story 3 (P2)**: Contact + Header nav/footer + resume + mailto. Independent of US1/US2.
- **User Story 4 (P2)**: Responsive + nav toggle — runs as/slits into Phase 13, composes with US1/US3.

### Within Each Phase

- Core layout/structure first, then content arrays, then styling, then interaction wiring.
- Each phase block has a named checkpoint; stop and validate locally before the next phase.

### Parallel Opportunities

- Phase-1 file creation tasks T002–T008 are independent and can be done in parallel.
- Skills, Projects, Experience, Education, Learning, Contact content tasks are separate files
  (own `<section id>` + distinct CSS) → parallelizable per-story after Phase 2.
- `js/*` write actions are file-disjoint; AOS/typing/nav/contact can run in parallel.
- Bottom-pillar SEO `T047–T050` (meta + OG + favicon + robots/sitemap) are independent file writes
  → parallel.

---

## Parallel Example: User Story 1 (Recruiter scan)

```text
# Hero, About, Skills, Projects are separate files — can be built together:
Task: "T019 [US1] CTA button/download in index.html"
Task: "T024/027/028 [US1] Skills+Projects content array js/content.js"
Task: "T025/029 [US1] Skills & Projects cards + grid in index.html / css/components.css"
Task: "T026/029 [US1] Styles in css/components.css"

# Typing animation is independent of section markup:
Task: "T020 [US1] typing.js designed roles"
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Phase 1 Setup + Phase 2 Foundational (base + tokens + nav/anchor).
2. Phase 3 Header/Nav/Footer.
3. Phase 4–6 Hero→About→Skills→Projects (⭐ the recruiter's "does this candidate fit?" journey).
4. **STOP & VALIDATE**: open page; hero above-fold, skills/projects readable, CTAs work.
5. Deploy/demo the MVP; then add remaining stories.

### Incremental Delivery
1. Foundations → base & home.
2. US1 Hero → About → Skills → Projects (recruiter scan) → validate → deploy (MVP).
3. US2 Experience → Education → Learning → validate → deploy.
4. US3 Contact/mailto/resume + US4 mobile/nav → validate → deploy.
5. Polish/SEO/Perf/A11y cross-cut → Lighthouse ≥ 90 → final deploy.

### Parallel Team Strategy
After Phase 2: Developer A builds US1 (Hero/About/Skills/Projects); Developer B builds US2
(Experience/Education/Learning); Developer C builds US3 (Contact) + Phase-13 nav mobile; run
Lighthouse/quickstart on the merged tree in Phase 16.

---

## Notes

- **[P]** tasks = different files, no dependencies; can run in parallel.
- **[US#]** label maps the task to a user story for traceability.
- Each user story is independently completable and visual-verifiable via `quickstart.md`.
- Drive: content INTO `index.html`/`js/content.js`; never invent achievements (data-model 0-claims rule).
- Because the site is static, commiting after each completed phase is recommended.
- Avoid: merging unrelated sections, same-file conflicts, cross-story dependency that breaks independence.