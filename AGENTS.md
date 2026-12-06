# AGENTS.md — Engineering & AI Assistant Instructions

This document defines the scope, architectural conventions, privacy boundaries, verification commands, and acceptance criteria for any AI coding assistant or automated reviewer working on this repository.

## 1. Project Scope
- **Deliverable:** Original trilingual (Kazakh `kk`, Russian `ru`, English `en`) static personal website for Arystanbek Zhaparov (3rd-year Information Systems student, KBTU).
- **Deployment Target:** InfinityFree free static hosting (`/htdocs` over HTTPS). No Node.js build pipeline or paid services allowed.
- **Out of Scope:** User authentication, backend database, third-party analytics/trackers, CMS, or publishing restricted academic/personal records.

## 2. Repository Structure & Separation of Concerns
- `htdocs/index.html` — Semantic HTML5 structure only; no inline JS or inline CSS.
- `htdocs/css/styles.css` — All visual styling, responsive grid breakpoints (`720px`, `960px`), light/dark CSS custom properties, and reduced-motion rules.
- `htdocs/js/i18n.js` — Single source of truth for all localized text (`kk`, `ru`, `en`). Every key MUST exist in all three language objects.
- `htdocs/js/main.js` — Strictly DOM-safe interactive behavior (`document.createElement` + `textContent`; NEVER use `innerHTML` with user-supplied or dynamic strings).
- `htdocs/404.html` & `htdocs/.htaccess` — Graceful error handling and HTTPS 301 redirect.

## 3. Strict Privacy & Truthfulness Constraints
- **NEVER** include or generate: National ID (IIN), KBTU Student ID, GPA, course grades, tuition costs, phone number, home address, personal documents, or unconsented third-party teammate names.
- **NEVER** fabricate courses, awards, work experience, or repository metrics.
- Keep `Introduction to Machine Learning`, `Software Engineering`, `Cybersecurity`, and `Basics of Information Systems` labeled strictly as **In Progress (Fall 2026–2027)**; keep `Introduction to Computer Vision` labeled as **Registered / Planned (Spring 2026–2027)**.

## 4. Coding & Accessibility Conventions
- Encoding: UTF-8 everywhere (`<meta charset="UTF-8">`). Verify Kazakh Unicode glyphs (`Ә, Ғ, Қ, Ң, Ө, Ұ, Ү, Һ, І`) and Russian Cyrillic.
- Security: All `target="_blank"` links MUST include `rel="noopener noreferrer"`. Wrap all `localStorage` calls in `try/catch`.
- Accessibility: Maintain `skip-link`, ARIA roles (`banner`, `main`, `contentinfo`, `tablist`, `alert`, `status`), dynamic `<html lang="...">`, and keyboard focus outlines.

## 5. Verification Commands
```bash
# Run automated static, i18n, accessibility, security, and privacy checks
python tests/verify_site.py

# Serve locally for manual desktop/mobile testing
python -m http.server 8000 --directory htdocs
```

## 6. Acceptance Criteria Summary
- `AC-01` to `AC-12` (mapped in `01_Report.pdf`): trilingual switching without context loss, accurate education/courses/projects/plans, mobile & desktop responsiveness (no horizontal scroll at 360px), WCAG essentials, client-side validation in all 3 languages, zero PII leakage, HTTPS enforcement, and working custom 404 page.
