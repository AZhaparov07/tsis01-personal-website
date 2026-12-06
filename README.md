# Arystanbek Zhaparov — Personal Academic & Engineering Portfolio (TSIS #01)

A documented, trilingual (**Kazakh, Russian, English**), responsive personal website built for **CSCI2208 Software Engineering — Teacher-Supervised Individual Study #01** at **Kazakh-British Technical University (KBTU)**.

## Live Hosting & Deployment Target
- **Hosting Provider:** InfinityFree (Free tier, HTTPS-enabled subdomain)
- **Web Root Directory:** `htdocs/` (upload all contents of `htdocs/` directly into InfinityFree's `/htdocs` folder)
- **Authentication:** None (intentionally public static portfolio; zero private documents or grades stored)

## Architecture & Repository Map
```text
02_Source/
├── htdocs/                     # Production static bundle uploaded to InfinityFree /htdocs
│   ├── index.html              # Semantic HTML5 single-page layout with ARIA landmarks
│   ├── 404.html                # Trilingual custom 404 fallback page
│   ├── .htaccess               # HTTPS 301 redirect, UTF-8 charset, ErrorDocument 404, security headers
│   ├── css/
│   │   └── styles.css          # Modular responsive CSS3 design system (light/dark themes, reduced motion)
│   ├── js/
│   │   ├── i18n.js             # Separated trilingual content dictionary (kk / ru / en)
│   │   └── main.js             # XSS-safe DOM rendering (textContent), i18n, filtering, validation
│   └── assets/
│       ├── favicon.svg         # Original AZ monogram vector icon
│       └── img/profile.jpg     # EXIF-stripped, compressed 480x480 portrait photo
├── docs/
│   ├── diagrams/               # Editable UML & sitemap sources (Mermaid .mmd & PlantUML .puml)
│   └── visuals/                # Rendered wireframes (desktop & mobile) and UML diagrams (PNG)
├── tests/
│   └── verify_site.py          # Automated verification suite (i18n parity, UTF-8, a11y, privacy, size)
├── AGENTS.md                   # AI coding agent instructions, conventions, scope & acceptance criteria
├── LICENSE                     # MIT License (original code)
├── git_init_history.bat        # Windows helper to create structured Git commit history & v1.0.0 tag
├── git_init_history.sh         # macOS/Linux helper to create structured Git commit history & v1.0.0 tag
└── README.md                   # This file
```

## Key Features
- **Complete Trilingual Support (KZ / RU / EN):** Instant client-side switching from the sticky header on desktop and mobile; updates `<html lang>`, `<title>`, `<meta name="description">`, ARIA labels, alt texts, navigation, coursework, projects, form validation messages, and privacy statement.
- **Privacy by Design:** Zero tracking cookies, zero external CDNs/fonts (zero third-party IP leaks), EXIF metadata stripped from portrait photo, and strict exclusion of sensitive personal data (no IIN, Student ID, GPA, grades, phone number, or home address).
- **Accessible & Responsive:** Semantic HTML5 landmarks, skip-to-content link, keyboard navigation (Escape closes mobile drawer), high-contrast light/dark themes, and `prefers-reduced-motion` support.
- **Zero-Server Safe Inquiry Form:** Client-side input validation in all three languages with localized error states and safe copy-to-clipboard output (plus visible fallback if Clipboard API is restricted).

## Running Locally
No build step or external packages are required:
```bash
cd htdocs
python -m http.server 8000
# Open http://localhost:8000
```

## Running Automated Verification Tests
```bash
python tests/verify_site.py
```

## Reused Components & Licensing
| Component / Asset | Source / Author | License | Usage |
| :--- | :--- | :--- | :--- |
| HTML5, CSS3, JS (`index.html`, `404.html`, `styles.css`, `i18n.js`, `main.js`) | Original code (Arystanbek Zhaparov, assisted via AI workflow) | MIT License | Core website |
| Portrait photo (`profile.jpg`) | Original personal photograph of author (EXIF stripped) | All rights reserved by author | Hero avatar |
| Favicon (`favicon.svg`) & inline UI icons | Original minimalist SVG paths | MIT License | Favicon, theme/menu/social icons |
| System font stack | OS native sans-serif & monospace fonts | OS built-in (no external CDN) | Typography |
