# Data Model: AI Engineer Portfolio

Phase 1 output. The site is static (no runtime database); "data" is the curated content
committed into `index.html` (and, where convenient, a small JS array in `content.js`
for repeatable lists such as skill bars and projects). Entities below mirror the spec's
Key Entities and enumerate fields so implementation tasks can fill content consistently
and credibly from the ATS resume.

## Entities

### Profile (Hero & About)
- `name`: string — Muhammad Atif Khan (used in `h1`, `og:title`, copyright).
- `titleRoles[]`: array of strings — the rotating typing lines
  (AI Engineer, ML Engineer, Python Developer, Generative AI Engineer, LLM Engineer).
- `shortIntro`: string — one-liner under the name.
- `summary`: string — professional paragraph (ATS professional summary).
- `photo.src` / `photo.alt` / `photo.width` / `photo.height` — hero image (placeholder
  until candidate-ready).
- `resumeUrl`: relative path to `assets/resume/<name>.pdf` (real file per clarification).
- `identities[]`: About-section identifiers — Computer Science Lecturer, AI Engineer,
  Python Developer, Machine Learning Engineer, Generative AI Developer.

### Project
- `id` / `anchor` (optional), `name`, `shortDescription`,
  `stack` (list of tags), `features` (list of strings),
  `githubUrl` (external link; placeholder-safe until provided).
- Six instances: WhatsApp LangChain AI Agent, Gemini Powered Chatbot, Resume Analyzer,
  YouTube Analytics AI Agent, TikTok Viral Analytics Agent, Loan Analytics Dashboard.

### Skill
- `category` (one of: Programming Languages, AI/ML, Frameworks, Databases, AI Tools,
  Deployment Tools, Soft Skills).
- `name`, `proficiency` (0–100 int driving the Bootstrap progress bar), `order`.

### ExperienceEntry
- `role` = Lecturer Computer Science; `institution` = Government College Peshawar;
  `period` = May 2024 – Present; `responsibilities[]` (bulleted).

### EducationEntry
- `degree` (M.Sc / B.Sc / F.Sc), `field` (Computer Science), `note`/year optional.

### LearningTopic
- `name` — Pydantic AI, CrewAI, LangSmith, Model Context Protocol, Claude Code,
  OpenAI APIs.

### ContactDetails
- `email` (resolves the `mailto:` action), `phone`, `location`,
  `linkedInUrl`, `githubUrl`.

### NavLink
- `label`, `href` (`#about`, `#skills`, …, `#contact`); breeds the sticky navbar and
  footer quick links.

## Relationships (rendering only)
- **About ← Profile.identities** (chips render from profile).
- **Projects ← skills tags**: each project's `stack` tag maps loosely (visual only) to
  Skills categories for consistent look; not enforced at data layer.
- **Contact section + Footer ← ContactDetails / Social links**; "Email Me" button →
  `mailto:<email>` (clarified FR-010).
- **Navbar + Footer quick-nav ← NavLink** (single source of labels/HREF).