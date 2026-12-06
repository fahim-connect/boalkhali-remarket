# BOALKHALI REMARKET — RESPONSIVE & ACCESSIBILITY UX GUIDELINES

---

## 1. Responsive Breakpoints & Device Targets

The primary user device in Boalkhali is an **entry-level or mid-range Android smartphone** (screens ranging from 360px to 412px in width, often with lower pixel density and running on mobile data).

```
+-------------------------------------------------------------------------+
| BREAKPOINT MATRIX                                                       |
|                                                                         |
| xs (< 380px)   : Ultra-compact Android (e.g., Symphony, Walton, itel)   |
| sm (380px-640px): Standard Modern Smartphones (Redmi, Samsung Galaxy A)|
| md (768px)     : Tablets & Landscape Handhelds                          |
| lg (1024px)    : Small Laptops / Chromebooks                            |
| xl (1280px+)   : Standard Desktop Displays                              |
+-------------------------------------------------------------------------+
```

### Responsive Design Rules
1. **Single-Column by Default on Mobile (< 640px):**
   - Inputs, buttons, and detailed specifications span 100% of the viewport minus margins (16px padding on either side).
   - Category navigation uses an intuitive horizontal scroll with snap alignment or a 4-column compact icon grid.
2. **Fluid Typography:**
   - Text scales gently between mobile and desktop so headlines remain impactful without triggering awkward hyphenation or wrapping in Bengali.
3. **No Horizontal Overflow (Zero Scroll-X):**
   - Strict CSS guard: `overflow-x: hidden` on viewport roots, container max-widths strictly enforced.
4. **Ergonomic Bottom Navigation on Mobile:**
   - Primary mobile navigation lives in the lower 60px thumb zone, ensuring single-handed operation while holding a phone in a crowded bazaar or public transport (tempo / CNG).

---

## 2. Touch Targets & Ergonomics

| Element Type | Minimum Target Size | Recommended Spacing | Rationale |
| :--- | :--- | :--- | :--- |
| Primary CTA Button | 48px height | 12px vertical gap | Prevents accidental taps, comfortable for larger or working hands. |
| Navigation Icons | 44px × 44px tap zone | 8px margin | Meets iOS/Android Human Interface accessibility standards. |
| Category Chip | 40px height | 8px horizontal gap | Easy thumb selection while horizontally swiping. |
| Form Input Fields | 48px height | 16px bottom margin | Generous surface for easy focusing without keyboard overlap. |
| Card Touch Target | Entire card surface clickable | 16px grid gap | Prevents missed clicks; whole card leads to listing details. |

---

## 3. Accessibility & WCAG 2.1 AA Standards

### A. Color Contrast Compliance
Every text and interactive element must strictly satisfy or exceed WCAG 2.1 AA standards:
- **Dark Charcoal (`#1E293B`) on Warm White (`#FBFBF9`):** Contrast ratio **13.2:1** (AAA Compliant).
- **Deep Forest Green (`#114232`) on White (`#FFFFFF`):** Contrast ratio **12.4:1** (AAA Compliant).
- **Fresh Leaf Green (`#16A34A`) on Pure White (`#FFFFFF`):** Contrast ratio **4.53:1** (AA Compliant for standard text, AAA for large text).
- **White (`#FFFFFF`) on Forest Green (`#114232`):** Contrast ratio **12.4:1** (AAA Compliant).
- **Warning / Badges:** Amber text (`#92400E`) on Amber background (`#FFFBEB`) yields **7.1:1** contrast.

### B. Bengali Font Legibility & Diacritics Protection
- **Line Heights:** Minimum `1.5` to `1.6` for all body text to prevent vertical clipping of Bengali vowel markers (উ-কার, ই-কার, রেফ, ইত্যাদি).
- **Font Rendering:** `text-rendering: optimizeLegibility; -webkit-font-smoothing: antialiased;` to keep Bengali glyphs crisp.
- **Font Sizing:** Absolute floor of 13px for captions; default body text is 16px.

### C. Screen Reader & Keyboard Navigation
- **Semantic HTML5:** Strict usage of `<main>`, `<nav>`, `<header>`, `<footer>`, `<section>`, `<article>`, `<button>`.
- **Visible Focus States:** Persistent 2px emerald focus outlines (`outline: 2px solid #16A34A; outline-offset: 2px;`) on all focusable elements when navigating via keyboard.
- **Form Labels & ARIA:** Every input possesses a visible `<label>` or explicit `aria-label` in descriptive Bengali.

---

## 4. Low-Bandwidth & Low-End Device Optimizations

Many Boalkhali residents browse over congested 3G/4G cellular networks or fluctuating local Wi-Fi. The platform is architected for instant loading:

### A. Network & Asset Budgets
1. **Critical JavaScript Budget:** Initial page JS load must remain under **85 KB gzipped**.
2. **Next-Gen Image Formats:** All product and UI images served in modern `WebP` or `AVIF` formats with aggressive compression.
3. **Responsive Image Sizing:** `sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"` to avoid serving desktop-resolution imagery to budget smartphones.
4. **Zero Heavy External Libraries:**
   - No Framer Motion or heavy physics animation libraries.
   - No jQuery, Lodash, or bulky carousel plugins.
   - Clean native CSS transitions and Tailwind utility classes only.

### B. Font Loading Strategy
- Self-host Google Fonts (`Hind Siliguri`) via Next.js `@next/font/google` to eliminate third-party DNS lookups and avoid FOUT (Flash of Unstyled Text).
- Implement `font-display: swap` with system fallback (`sans-serif`, `SolaimanLipi`, `Vrinda`) so text renders instantly before font download finishes.

### C. Graceful Degradation & Loading States
- **Skeleton Loaders:** Content cards render subtle pulsating gray placeholders during network fetch so users perceive immediate responsiveness.
- **Empty States:** When a search returns no items in a specific union, offer immediate helpful actions (e.g., "সকল ইউনিয়নের বিজ্ঞাপন দেখুন" or "আপনার পণ্যটির বিজ্ঞাপন দিন").
- **Offline / Flaky Connection Alerts:** Graceful, friendly Bengali toast notifications if connectivity drops.
