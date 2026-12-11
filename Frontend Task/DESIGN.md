# Design System — Osumare Real Estate Digital Marketing

Source: Figma file [`AtTJluoSkyLIP4MiUEqcbQ`](https://www.figma.com/design/AtTJluoSkyLIP4MiUEqcbQ/Untitled?node-id=0-1&t=672XLn2hOfPzopPd-1) (`Page 1`, node `0:1`) and reference exports in `assets/images/`.

---

## 1. Exact Hex Colors

### Backgrounds & Surfaces
| Token | Hex / Value | Usage |
| :--- | :--- | :--- |
| `--color-bg-white` | `#FFFFFF` | Page canvas, service cards, insight cards, testimonial card, contact form card |
| `--color-bg-section` | `#F9F9F9` | Services section background, "We Are Expert" visual container, video poster fallback |
| `--color-bg-form-section` | `#FEFEFE` | Contact form section background |
| `--color-bg-input` | `#FCFCFC` | Form inputs and textarea background |
| `--color-bg-icon` | `#F5F5F5` | Circular icon badges (`52px` & `190px`) |
| `--color-bg-placeholder` | `#D9D9D9` | Avatar fallback circle |
| `--color-overlay-dark` | `#0000003D` (`rgba(0, 0, 0, 0.24)`) | Video thumbnail dark overlay |

### Primary & Accent
| Token | Hex / Value | Usage |
| :--- | :--- | :--- |
| `--color-primary` | `#0078FF` | Primary CTA buttons, hero highlight (`Real Estate Success`), active FAQ header, quote icon, `2px` ring stroke |
| `--color-primary-hover` | `#0066DB` | Primary button hover state |
| `--color-accent-coral` | `#FF725E` | Ambient blurred glow ellipse (Testimonials/FAQ & Contact sections) |
| `--color-accent-sky` | `#409AFF` | Ambient blurred glow ellipse (Testimonials/FAQ, Contact, Footer) |
| `--color-accent-soft-blue` | `#80BBFF` | Hero ambient blurred glow ellipse (`Ellipse 190`) |

### Text Shades
| Token | Hex | Usage |
| :--- | :--- | :--- |
| `--color-text-heading` | `#000C1A` | H1, H2, H3, card titles, navbar outline button, footer headings & copyright |
| `--color-text-black` | `#010103` | Testimonial author, quote copy, default FAQ question & chevron |
| `--color-text-body` | `#333333` | Subheadings, lead paragraphs, card descriptions, footer nav & contact text |
| `--color-text-muted` | `#706F7B` | Expanded FAQ answer copy |
| `--color-text-label` | `#0F1407` | Contact form field labels |
| `--color-text-placeholder` | `#A9B1BB` | Contact form input placeholders |
| `--color-white` | `#FFFFFF` | Primary button text, active FAQ text/icon, chalkboard overlay text |

### Borders & Gradients
| Token | Value | Usage |
| :--- | :--- | :--- |
| `--color-border-subtle` | `#EFEFEF` | `1px solid` border on insight cards (`Frame 10`) |
| `--color-border-input` | `#C7C7C7` | `1px solid` border on form inputs (`Frame 241`) |
| `--color-border-primary` | `#0078FF` | `2px solid` accent stroke & input focus border |
| `--gradient-section-fade` | `linear-gradient(180deg, #FFFFFF00 0%, #F9F9F9 100%)` | Testimonials & FAQ section background |
| `--gradient-pill` | `linear-gradient(180deg, #006FED 0%, #B2D6FF 100%)` | Glassmorphic pill gradient |
| `--gradient-footer` | `linear-gradient(253.9deg, rgba(0, 111, 237, 0.12) 18.01%, rgba(178, 214, 255, 0.12) 90.03%)` | Footer card background (`Frame 884`) |

---

## 2. Google Fonts & Responsive Type Scale

### Google Fonts `<link>` Tags
```html
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link
  href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&family=Lato:wght@900&family=Montserrat:wght@500;600;700;800&family=Open+Sans:wght@400;600&family=Poppins:wght@600;700&display=swap"
  rel="stylesheet"
/>
```

### Google Fonts CSS `@import`
```css
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&family=Lato:wght@900&family=Montserrat:wght@500;600;700;800&family=Open+Sans:wght@400;600&family=Poppins:wght@600;700&display=swap');
```

### Type Scale Across Breakpoints (Desktop 1440px / Tablet 768px / Mobile 375px)
| Element | Family | Weight | Mobile (`375px`) | Tablet (`768px`) | Desktop (`1440px`) |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Hero `<h1>` | `Montserrat` | `500` / `700` | `28px` / `38px` | `38px` / `54px` | `48px` / `72px` |
| Section `<h2>` | `Montserrat` | `700` / `800` | `24px` / `34px` | `28px` / `40px` | `32px` / `48px` |
| Subheading `<h3>` (Split / Feature) | `Montserrat` | `700` | `20px` / `28px` | `22px` / `34px` | `24px` / `48px` |
| Insight Card `<h3>` | `Poppins` | `600` | `18px` / `24px` | `20px` / `26px` | `24px` / `31.2px` |
| Service Card `<h3>` | `Montserrat` | `700` | `16px` / `20px` | `18px` / `22.5px` | `18px` / `22.5px` |
| Lead / Subtitle / Quote | `Open Sans` | `400` | `16px` / `24px` | `20px` / `30px` | `24px` / `36px` |
| Body / FAQ Answer / Footer Info | `Open Sans` | `400` | `14px` / `22px` | `15px` / `23px` | `16px` / `24px` |
| Service Card Body | `Open Sans` | `400` | `14px` / `20px` | `14px` / `20px` | `14px` / `20px` |
| Insight Card Body | `Inter` | `400` (`-0.02em`) | `14px` / `21px` | `15px` / `22px` | `16px` / `24px` |
| Form Label | `Inter` | `600` | `14px` / `20px` | `16px` / `24px` | `16px` / `24px` |
| Form Input / Placeholder | `Inter` | `400` | `14px` / `24px` | `16px` / `28px` | `16px` / `28px` |
| Large Button (`Get started`) | `Montserrat` | `700` | `18px` / `24px` | `20px` / `26px` | `24px` / `30px` |
| Medium Button / FAQ Question | `Montserrat` | `600` | `16px` / `24px` | `18px` / `28px` | `18px` / `28px` |
| Nav Outline Button (`Contact us`) | `Inter` | `700` | `14px` / `20px` | `16px` / `24px` | `16px` / `24px` |

---

## 3. Layout, Spacing, Radii & Shadows

### Container & Grid Geometry
- **Artboard Width:** `1440px`
- **Container Max-Width:** `1280px` (`80px` horizontal gutter at `1440px`, `32px` at `768px`, `16px` at `375px`)
- **Hero Text Container:** `899px`
- **FAQ Inner Width:** `800px` (`240px` horizontal padding inside `1280px`)
- **Contact Form Card Max-Width:** `904px`
- **Testimonial Card Max-Width:** `1117px`

### Section Vertical Padding & Gaps
- **Navbar Height:** `108px` (`padding: 8px 80px` desktop)
- **Services Section Padding:** `91px 81px` (desktop), `64px 32px` (tablet), `48px 16px` (mobile)
- **Testimonials & FAQ Padding:** `83px 0 102px` (desktop)
- **Contact Section Padding:** `143px 0 100px` (desktop)
- **Section-to-Section Vertical Gaps:** `64px` (paired headings/grids), `96px` (pre-footer), `160px` (standard desktop sections), `208px`–`232px` (hero/services transitions)
- **Grid Gaps:**
  - Services 4×2 Grid: `32px 30px` (row × column)
  - 2×2 Feature Grids: `64px 35px` (row × column)
  - Insight Cards Stack: `16px`
  - Contact Form Columns: `32px`
  - Footer Columns: `80px`

### Border Radii
- `--radius-sm`: `4px` (form inputs, white logo box)
- `--radius-md`: `8px` (service cards, social icons)
- `--radius-faq-bottom`: `0 0 8px 8px` (FAQ accordion container)
- `--radius-lg`: `16px` (insight cards, testimonial card, video container, contact form card)
- `--radius-pill`: `32px` (buttons, "We Are Expert" container, footer card, social circles)

### Box Shadows
- `--shadow-service-card`: `-3px 4px 16px 0px rgba(0, 0, 0, 0.04)`
- `--shadow-feature-card`: `-2px 4px 32px 0px rgba(235, 235, 235, 0.6)`
- `--shadow-testimonial`: `0px 20px 40px 0px rgba(0, 0, 0, 0.08)`
- `--shadow-faq-active`: `0px 10px 15px 0px rgba(0, 120, 255, 0.35)`
- `--shadow-faq-box`: `0px 10px 15px 0px rgba(0, 0, 0, 0.1)`
- `--shadow-form`: `0px 10px 44px 0px rgba(0, 0, 0, 0.1)`
- `--shadow-btn-hover`: `2px 9px 11px rgba(0, 120, 255, 0.32)`

---

## 4. Asset Inventory & Section Mapping

> **Note:** `assets/icons/` does not exist in this workspace. All section reference exports are in `assets/images/`, and extracted vector/raster UI assets are in `assets/figma/`.

### `assets/images/` (2× Reference Exports)
| File | Dimensions | Mapped Section |
| :--- | :--- | :--- |
| `image.png` | `2880 × 216` | Navbar reference (`Osumare` logo + `Contact us` button) |
| `image copy.png` | `1798 × 568` | Hero headline, subtitle & `Get started` CTA |
| `image copy 2.png` | `1593 × 1077` | Hero illustration (`We Need Marketing` house & sign) |
| `image copy 3.png` | `2560 × 975` | Real Estate-Focused Digital Mastery section |
| `image copy 4.png` | `2880 × 1994` | Our Service Offerings (8-card grid) |
| `image copy 5.png` | `2628 × 1816` | Navigating Real Estate's Digital Landscape |
| `image copy 6.png` | `2560 × 1144` | Driving Property Inquiries to Conversions (Split Hero) |
| `image copy 7.png` | `2560 × 2204` | Driving Property Inquiries to Conversions (2×2 Grid) |
| `image copy 8.png` | `2560 × 2204` | Our Expertise in Action (2×2 Grid) |
| `image copy 9.png` | `2880 × 2562` | Your Peace of Mind + Testimonials section |
| `image copy 10.png` | `2880 × 4958` | Testimonials + FAQ + Contact Form overview |
| `image copy 11.png` | `2880 × 3438` | Contact Form + Footer overview |
| `image copy 12.png` | `2880 × 1800` | Connect with Our Digital Marketing Experts (Form) |
| `image copy 13.png` | `2560 × 1426` | Footer (`Frame 454`) |

### Root & `assets/figma/` (Extracted Production Assets)
| Asset Path | Mapped Section |
| :--- | :--- |
| `background-complete 1.png` | Hero city skyline background |
| `assets/figma/osumare-logo.png` | Navbar & Footer brand logo |
| `assets/figma/arrow-0.svg` … `arrow-6.svg` | Mastery section (`directing-the-arrow-up/cuate` composite) |
| `assets/figma/service-1.svg` … `service-8.svg` | Services section 8 card icons |
| `assets/figma/insight-1.svg` … `insight-4.svg` | Insights section 4 card icons |
| `assets/figma/we-are-expert.svg` | Insights section right-side illustration |
| `assets/figma/house-bg.svg`, `house-clouds.svg`, `house-main.svg`, `house-glass.svg` | Conversions split-hero illustration |
| `assets/figma/conv-1.png` … `conv-4.png` | Conversions 2×2 grid badges |
| `assets/figma/exp-1.png`, `exp-2.png`, `exp-3.png`, `exp-4a.png`, `exp-4b.png` | Expertise in Action 2×2 grid badges |
| `assets/figma/tabish-video.png`, `tabish-avatar-1.png`, `tabish-avatar-2.png`, `play-circle.svg`, `scroll-prev.svg`, `scroll-next.svg` | Testimonials video card & carousel controls |
| `assets/figma/social-x.svg`, `social-fb.svg`, `social-yt.svg`, `social-pin.svg`, `social-wa.svg`, `social-ig.svg`, `icon-mail.svg`, `icon-phone.svg` | Footer social & contact icons |
