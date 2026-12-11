# Osumare — Real Estate Digital Marketing Landing Page

Frontend implementation of the Osumare Real Estate Digital Marketing landing page, built from the Figma design specification (`DESIGN.md`).

## Tech Stack
- **HTML5**: Semantic landmarks (`<header>`, `<nav>`, `<main>`, `<section>`), accessible heading hierarchy, and explicit image dimensions.
- **CSS3**: Vanilla CSS with `:root` custom properties, Flexbox/Grid, BEM class naming, and mobile-first media queries (`375px`, `768px`, `1024px`/`1440px`).
- **JavaScript**: Minimal vanilla JS (`js/main.js`) for interactive UI behavior (FAQ accordion, testimonial carousel, and contact form validation).

## Folder Structure
```text
.
├── assets/
│   ├── figma/          # Extracted SVG/PNG icons, logos, and composite illustrations
│   └── images/         # 2x Figma section reference exports
├── css/
│   └── styles.css      # Design tokens (:root), CSS reset, and section styles
├── js/
│   └── main.js         # Vanilla JS interactions
├── DESIGN.md           # Extracted Figma colors, typography, spacing, and asset map
├── index.html          # Complete landing page document (Navbar through Footer)
└── background-complete 1.png
```

## Running Locally
Serve the project root with any static HTTP server:

```bash
python -m http.server 8080
```

Then open `http://localhost:8080` in your browser (or use the VS Code **Live Server** extension).
