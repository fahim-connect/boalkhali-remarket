# BOALKHALI REMARKET — DESIGN SYSTEM & VISUAL IDENTITY SPECIFICATION

---

## 1. Brand Identity & Color Philosophy

The color palette is grounded in the natural landscape of Boalkhali: the lush greenery of the Karnaphuli riverbanks, rich agricultural fields, and the earthy warmth of local community bazaars. Every hue serves a defined communicative role.

```
+-------------------------------------------------------------------------+
|                         COLOR SYSTEM OVERVIEW                           |
|                                                                         |
|  [ Primary Forest Green ]       [ Leaf Green (Action) ]  [ Warm White ] |
|  #114232 (Brand & Headings)     #16A34A (Buttons & Badges)  #FBFBF9     |
|                                                                         |
|  [ Charcoal Black (Body) ]     [ Warm Slate (Borders) ]  [ Accent Gold] |
|  #1E293B (Readable Content)     #E2E8F0 (Subtle dividers) #D97706 (Exch)|
+-------------------------------------------------------------------------+
```

### A. Primary Brand Palette
- **Deep Forest Green (`#114232` / Tailwind `emerald-950` adjusted):**
  - *Usage:* Primary brand logo, header accents, high-priority headings, footer background.
  - *Psychology:* Represents stability, trustworthiness, nature, local rootedness.
  - *Accessibility:* Contrast ratio with pure white = **12.4:1** (Exceeds WCAG AAA).
- **Fresh Leaf Green (`#16A34A` / Tailwind `green-600`):**
  - *Usage:* Primary Call-to-Action buttons ("পণ্য বিক্রি করুন", "খুঁজুন"), active state toggles, success indicators.
  - *Psychology:* Actionable, encouraging, friendly, positive momentum.
  - *Accessibility:* Contrast ratio on dark forest green or pure white meets WCAG AA standards.

### B. Canvas & Surface Palette
- **Warm White Background (`#FBFBF9` / Tailwind `stone-50` customized):**
  - *Usage:* Main application canvas. Softer on the eyes than harsh sterile blue-white `#FFFFFF`, particularly under direct sunlight on budget phone screens.
- **Pure White Cards (`#FFFFFF`):**
  - *Usage:* Product cards, search containers, dialog surfaces.
- **Muted Surface Gray (`#F3F4F1` / Tailwind `stone-100`):**
  - *Usage:* Input backgrounds, category card pills, subtle chip backgrounds.

### C. Typography & Neutral Palette
- **Primary Text — Dark Charcoal (`#1E293B` / Tailwind `slate-800`):**
  - *Usage:* All body copy, titles, product labels. Superior readability and softer than stark `#000000`.
- **Secondary Text — Slate Charcoal (`#475569` / Tailwind `slate-600`):**
  - *Usage:* Subtitles, timestamps, location labels, secondary metadata.
- **Border & Separator Tone (`#E2E8F0` / Tailwind `slate-200`):**
  - *Usage:* Crisp 1px card borders, dividing rules, input outlines.

### D. Semantic Listing Badges & State Colors
Each listing type has a persistent, unmistakable visual badge to avoid confusing buyers:
1. **বিক্রি (For Sale):**
   - Background: `#ECFDF5` (`emerald-50`), Text: `#065F46` (`emerald-800`), Border: `#A7F3D0` (`emerald-200`).
2. **বিনিময় (Exchange / Barter):**
   - Background: `#FFFBEB` (`amber-50`), Text: `#92400E` (`amber-800`), Border: `#FDE68A` (`amber-200`).
3. **বিনামূল্যে (Free Giveaway):**
   - Background: `#EFF6FF` (`blue-50`), Text: `#1E40AF` (`blue-800`), Border: `#BFDBFE` (`blue-200`).
4. **অবস্থা (Condition Tags):**
   - *নতুন (New):* Vibrant teal tag.
   - *ভালো (Good):* Slate tag.
   - *চলনসই (Fair / Usable):* Warm stone tag.

---

## 2. Typography System

### Font Families
- **Primary Bengali Font:** `Hind Siliguri` (Google Fonts) with secondary fallback to `Noto Sans Bengali`.
  - *Why Hind Siliguri:* Open counters, clear matra/vowel markers, robust horizontal balancing, exceptional legibility at small sizes on low-PPI mobile screens.
- **Primary English & Numeral Font:** `Inter` (or system `sans-serif`) paired cleanly with Hind Siliguri.
- **Bengali Numerals:** Supported directly (e.g., ৳৫০০, ৳১,২০০, বিনামূল্যে).

```css
font-family: 'Hind Siliguri', 'Noto Sans Bengali', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
```

### Typographic Scale & Hierarchy
Bengali script requires **10–15% more vertical line-height** than Latin scripts to ensure vowel diacritics (হ্রস্ব-ই কার, দীর্ঘ-উ কার, র-ফলা, ইত্যাদি) are never clipped or crowded.

| Token | Size | Line Height | Weight | Typical Application |
| :--- | :--- | :--- | :--- | :--- |
| `display-1` | 32px (2.0rem) | 1.35 | Bold (700) | Homepage Hero Headline |
| `display-2` | 24px (1.5rem) | 1.4 | SemiBold (600) | Section Titles, Major Modals |
| `heading-3` | 20px (1.25rem) | 1.45 | SemiBold (600) | Card Titles, Category Headers |
| `body-large`| 18px (1.125rem)| 1.6 | Medium (500) | Prominent Prices, Hero Subheadings |
| `body-base` | 16px (1.0rem) | 1.6 | Regular (400) / Medium (500) | Default Body Text, Form Inputs, Card Content |
| `body-small`| 14px (0.875rem)| 1.5 | Regular (400) / Medium (500) | Location tags, timestamps, secondary badges |
| `caption`   | 13px (0.8125rem)| 1.4 | Medium (500) | Footnotes, helper captions (strict minimum) |

*Strict Rule:* **Never use font sizes below 13px anywhere in the interface.**

---

## 3. Spacing, Elevation & Corner Radii

### Spatial Scale (8-Point Grid)
- `space-1` (4px): Micro spacing (icon-to-text gaps)
- `space-2` (8px): Compact element padding, tag gaps
- `space-3` (12px): Standard form element vertical padding
- `space-4` (16px): Card internal padding on mobile, standard grid gap
- `space-6` (24px): Card internal padding on desktop, section item separation
- `space-8` (32px): Desktop grid gutters
- `space-12` (48px): Section vertical spacing (mobile)
- `space-16` (64px): Section vertical spacing (desktop)

### Corner Radii
- `rounded-sm` (6px): Small badges and tags.
- `rounded-md` (10px): Form inputs, standard buttons.
- `rounded-lg` (14px): Product cards, category cards.
- `rounded-xl` (20px): Hero search card, modal dialogs.
- `rounded-full`: Pill buttons, avatar chips, floating action buttons.

### Elevation & Shadows
We avoid heavy, dark, dramatic drop-shadows. Instead, we use soft ambient elevation paired with a subtle slate border for tactile clarity:
- **Card Default:** `border border-slate-200/80 shadow-[0_2px_4px_rgba(0,0,0,0.04)]`
- **Card Hover / Focused:** `border-emerald-600/40 shadow-[0_8px_16px_rgba(17,66,50,0.08)] -translate-y-0.5 transition-all`
- **Search Hero Floating Bar:** `shadow-[0_10px_25px_-5px_rgba(17,66,50,0.12)] border border-slate-200`

---

## 4. Reusable Component Specifications

### A. Buttons
All buttons strictly honor the **minimum 48px touch target height** on mobile devices.

1. **Primary Button (`.btn-primary`):**
   - Background: `#114232` (Forest Green) with hover `#165A44`, text: `#FFFFFF`.
   - Use: Main conversion actions ("পণ্য বিক্রি করুন", "অনুসন্ধান করুন").
   - State: Prominent focus ring (`ring-2 ring-emerald-500 ring-offset-2`).
2. **Secondary Action Button (`.btn-action`):**
   - Background: `#16A34A` (Fresh Green) with hover `#15803D`, text: `#FFFFFF`.
   - Use: Contact seller ("সরাসরি কল করুন", "মেসেজ পাঠান").
3. **Outline / Neutral Button (`.btn-outline`):**
   - Background: `#FFFFFF`, border: `1.5px solid #CBD5E1`, text: `#1E293B`, hover: `#F8FAFC`.
   - Use: Filters, secondary navigation, view details.
4. **Ghost / Text Button (`.btn-ghost`):**
   - Transparent background, padding: `8px 12px`, text: `#114232`, hover: `#F0FDF4`.
   - Use: "সবগুলো দেখুন", language toggle, back navigation.

### B. Product Card Component (`ProductCard`)
Designed for instantaneous scanning by users of varying literacy:

```
+------------------------------------------+
| [ Image (4:3 aspect ratio)             ] |
|   [Badge: বিক্রি / বিনিময় / বিনামূল্যে]  |
|   [Heart / Bookmark button]              |
+------------------------------------------+
| ৳ ১,২০০ (or "বিনিময়" / "বিনামূল্যে")     |
| স্যামসাং গ্যালাক্সি A12 (৬৪ জিবি)       |
|                                          |
| [অবস্থা: খুব ভালো]                       |
| [Pin Icon] শাকপুরা চৌমুহনী, বোয়ালখালী     |
| [Clock Icon] ২ ঘণ্টা আগে                  |
+------------------------------------------+
```

Key Product Card Rules:
- **Image:** 4:3 aspect ratio, `object-cover`, with subtle placeholder when loading.
- **Price Hierarchy:** Price is displayed first or in large, bold green/charcoal typography. Free items feature a distinctive soft blue badge reading **"বিনামূল্যে (উপহার)"**.
- **Location Integrity:** The Union / village name is always rendered with a visible location pin icon (`MapPin`) to reinforce geographic proximity.
- **Listing Type Chip:** Anchored at the top-left of the image for zero visual confusion.

### C. Category Pill / Card (`CategoryCard`)
- Square or rounded-pill aspect on mobile for comfortable horizontal scrolling or 4-column grid.
- Features a high-contrast, universally recognizable vector icon (smartphone, sofa, book, shirt, wrench, bicycle).
- Bold Bengali text directly underneath the icon.

### D. Search & Filter Bar
- Large input field with clear search icon (`Search`).
- Text prompt: `"কী খুঁজছেন? (যেমন: মোবাইল, বাইসাইকেল, খাট...)"`.
- Integrated Union/Location picker dropdown (`"বোয়ালখালীর সকল এলাকা"`).
- Large tactile submit button (`"পণ্য খুঁজুন"`).

---

## 5. Micro-interactions & Tactile Feedback

- **No Hover-Only Triggers:** All functionality is accessible via standard click or tap.
- **Tactile Active Press:** On touch or click, buttons provide subtle scale feedback (`active:scale-[0.98] transition-transform`).
- **Focus Rings:** High-contrast 2px emerald focus outlines on all interactive elements for keyboard and accessibility navigation.
- **Reduced Motion:** Fully complies with `prefers-reduced-motion: reduce` by disabling transitions and animations.
