# Project Rules: Osumare Landing Page
- Stack: Semantic HTML5, vanilla CSS3 (Flexbox/Grid + CSS custom properties), minimal vanilla JS. No frameworks or CSS libraries.
- Validation: All HTML and CSS must pass W3C validation with zero errors.
- Styling: Mobile-first media queries (768px tablet, 1024px/1280px desktop). Use clean BEM class names (e.g., .hero__title, .nav__link).
- Performance: Use WebP/SVG from assets/, include explicit width and height on <img> tags, and add loading="lazy" to all images below the hero fold.
- Accessibility: Single <h1>, logical heading order, descriptive alt text (alt="" for decorative icons), aria-label on icon buttons, visible :focus-visible states, and WCAG AA contrast.
- Code hygiene: Write concise, human-readable code. Do not add explanatory AI comments or unused CSS rules.