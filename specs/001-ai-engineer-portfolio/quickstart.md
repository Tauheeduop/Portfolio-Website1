# Quickstart / Validation Guide — AI Engineer Portfolio

Phase 1 output. Runnable validation scenarios proving the feature works end-to-end.
No implementation code here — how to *run* and *verify* the site. Contract details live
in `contracts/ui-contract.md`; data mapping in `data-model.md`.

## Prerequisites

- Static build of `portfolio/` complete per `plan.md` roadmap steps 1–13 (folder +
  index.html + CSS/JS + vendored libs + real assets).
- A modern evergreen browser (Chrome, Edge, Firefox, Safari).
- For Lighthouse: a local static server. No server package is installed; use any simple
  static host:
  - `python -m http.server 8000` (from the `portfolio/` folder), or
  - open `portfolio/index.html` directly via `file://` for quick visual smoke tests.

## Setup / run

```bash
# From the repository root
cd portfolio
python -m http.server 8000        # serves at http://localhost:8000
```

Then open `http://localhost:8000`.

## Validation scenarios

### VS-1 — Page loads & sections present (US1/US4)
1. Open the page. **Expect**: `h1` name is visible in the Hero above the fold; all 9
   required sections (`home`, `about`, `skills`, `projects`, `experience`, `education`,
   `learning`, `contact`, footer) exist in order in the DOM.
2. **Expect**: sticky nav is present; collapsing to a hamburger menu at widths < 768px.

### VS-2 — Contact / CTA actions (US3, clar FR-010)
1. Click **"Download Resume"** → a real `.pdf` downloads.
2. Click **"View Projects"** → page smooth-scrolls to `#projects`.
3. Click **"Email Me"** (Contact) → default mail client opens addressed to your inbox.
4. Click a **project GitHub button** → external repo opens (real URL).

### VS-3 — Navigation & active state
- Click each nav link → smooth-scrolls to its section; the section in view marks its
  nav link `aria-current="page"`. Back-to-Top appears on scroll and returns to top.

### VS-4 — Content completeness (recruiter scan)
- Skills: 7 categories present with progress bars.
- Projects: 6 cards each with name, description, stack, features, GitHub button.
- Experience: Lecturer CS / Govt College Peshawar / May 2024 – Present + responsibilities.
- Education: M.Sc, B.Sc, F.Sc. Current learning: Pydantic AI, CrewAI, LangSmith,
  Model Context Protocol, Claude Code, OpenAI APIs.

### VS-5 — Responsiveness (vs4)
- Resize to desktop / laptop / tablet / mobile. **Expect** no horizontal overflow;
  grids reflow (1-col → 2-3-4 col); tap targets ≥ 44px; hamburger nav works.

### VS-6 — Accessibility & motion (SC-002/005)
- Keyboard-only: Tab through nav toggle/buttons/links — full order, visible focus.
- DevTools → emulate `prefers-reduced-motion: reduce` → **Expect** animations disabled,
  all content still readable.

### VS-7 — Performance/SEO (SC-003)
Run Lighthouse (local server):
1. DevTools → Audits → generate report →
   **Expect** Performance, Accessibility, SEO, Best-Practices each **≥ 90**.
2. **SEO smoke:** `<title>`, meta description, canonical, OG/Twitter, favicon link,
   `robots.txt`, `sitemap.xml` all present and valid.

### VS-8 — Offline / no-JS safety
- Refresh with JavaScripts disabled → page still renders all content (typing/AOS are
  progressive only); nav links (anchors) still jump to sections.

## Bug / acceptance note

Accept when — every scenario here passes, Lighthouse ≥ 90 on the four axes, no inline
styles/handlers, and no forbidden framework stack present (`ui-contract.md` No-go).