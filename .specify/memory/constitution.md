<!--
Sync Impact Report
- Version change: (template/uninitialized) -> 1.0.0
- Modified principles: N/A (initial fill)
- Added sections: Core Principles (5), Technology & Scope Constraint, Content & Section Standards, Governance
- Removed sections: N/A
- Deferred TODOs: none (ratification date = today, 2026-08-02)
-->
# AI Engineer Portfolio Constitution

This constitution governs the development of a premium, recruiter-friendly one-page
portfolio website. It converts the author's ATS resume into a modern, interactive,
and visually impressive single-page site targeting international AI Engineer, Machine
Learning Engineer, Python Developer, and Generative AI roles.

## Core Principles

### I. Pure Frontend, Mandatory Stack
The website MUST be a static frontend built exclusively with HTML5, CSS3, and
JavaScript (ES6+). Bootstrap 5, Bootstrap Icons, and AOS (Animate On Scroll) are the
only required libraries. React, Next.js, Vue, Angular, Tailwind CSS, TypeScript,
jQuery, and Node.js MUST NOT be used. The project MUST remain a pure frontend website.

### II. Resume-Faithful, Single-Page Scope
The site MUST be a single-page website developed from the ATS resume. Every claim,
metric, and achievement MUST be traceable to the resume — do NOT invent achievements or
numbers. There MUST be no admin panel, backend, database, authentication, CMS, or blog.
Scope follows YAGNI: unlock no unnecessary complexity.

### III. Premium, Minimal Design
The UI MUST be clean, modern, elegant, professional, premium, and technology-inspired.
MUST minimize visual clutter with proper spacing and typography. Visuals MUST be
mobile-first and support desktop, laptop, tablet, and mobile screen sizes.

### IV. Performance, Accessibility, and SEO
The site MUST load fast with optimized assets and minimal JavaScript. It MUST meet a
target Lighthouse score above 90. All pages MUST use semantic HTML, a clear heading
hierarchy, alt text on images, and keyboard-navigable interactions. SEO MUST include a
meta title, meta description, and Open Graph tags under a correct heading structure.

### V. Maintainable, Reusable, Future-Ready
All styling and scripting MUST live in external CSS and JavaScript files — no inline
CSS or inline JavaScript. Reusable CSS classes and Bootstrap components MUST be used,
with a clean folder structure and readable, DRY code. The architecture MUST allow future
additions (dark mode, more projects, a backend contact form, a blog) without a major
redesign.

## Technology & Scope Constraint

**Allowed stack (mandatory):** HTML5, CSS3, JavaScript (ES6+), Bootstrap 5, Bootstrap Icons,
AOS.

**Forbidden:** React, Next.js, Vue, Angular, Tailwind CSS, TypeScript, jQuery, Node.js —
and any framework or backend/build tool that breaks the pure-frontend constraint.

**Scope boundary:** single page only. No admin, backend, database, authentication, CMS, or blog.
Any future backend feature (e.g., a working contact form) MUST first be scoped through the
Spec Kit workflow before any backend code is introduced.

## Content & Section Standards

The one-page layout MUST contain, in order: Hero, About Me, Skills, Featured Projects,
Professional Experience, Education, Current Learning, Contact, and Footer.

Content MUST emphasize: AI Engineering, Machine Learning, Generative AI, LangChain,
LangGraph, FastAPI, Python, teaching experience, and AI projects. Experience MUST be
professional and presented directly from the resume. Emphasis MUST be recruiter-friendly
and demonstrate engineering competence. Each section MUST have one `<h1>/<h2>` in correct
hierarchy; headings SHALL NOT jump levels.

## Animation Principles

Animations MUST be subtle and purposeful. Allowed: fade in, slide up, gentle hover
effects, smooth scroll. Excessive or decorative animations MUST NOT be added. AOS
MUST be used with conservative durations and delays, and MUST be disabled on
motion-reduced preferences where possible.

## Governance

This constitution supersedes all other ad hoc practices for this project. Amendments
MUST be documented, approved, and versioned in this file. Every change MUST bump
the version per semantic versioning (MAJOR for principle removals/redefinitions,
MINOR for added principles/sections, PATCH for clarifications). Compliance is verified
during feature planning, implementation, and review; any code that violates a MUST
principle MUST be corrected before merge. Use the feature rigor files (spec.md,
plan.md, tasks.md) for runtime development guidance.

**Version**: 1.0.0 | **Ratified**: 2026-08-02 | **Last Amended**: 2026-08-02