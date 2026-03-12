# Wedding Website — Design Specification
**Project:** Neofytos & Tatiana Wedding Website
**For:** Claude Code implementation
**Stack:** Single-file HTML + CSS + Vanilla JS
**Hosting:** Netlify (static)

---

## 1. Project Overview

A mobile-first, single-page wedding website for Neofytos & Tatiana. Guests will use it to get all event information and upload photos directly to the couple's Google Drive. The tone is **modern and minimal** — refined, quiet luxury. Nothing flashy. Every element earns its place.

---

## 2. Aesthetic Direction

### Concept: "Quiet Luxury Minimal"
Think high-end editorial — lots of white space, precise typography, restrained palette, subtle motion. The site should feel like a beautifully printed wedding invitation brought to life on screen. Clean lines, no gradients, no shadows except the most subtle.

### Color Palette
```
--white:       #FFFFFF
--off-white:   #F8F6F3   (page background)
--light-gray:  #EFEFED   (section dividers, card backgrounds)
--mid-gray:    #9A9A96   (secondary text, captions)
--dark:        #1A1A18   (primary text, headings)
--accent:      #8B7355   (warm taupe/bronze — used sparingly for highlights, icons, active states)
--accent-light:#F0EBE3   (tinted backgrounds on hover/active)
```

### Typography
- **Display / Hero font:** `Cormorant Garamond` (Google Fonts) — weight 300 & 400, italic variant for names
- **Body / UI font:** `DM Sans` (Google Fonts) — weight 300 & 400
- **Never use:** Inter, Roboto, Arial, system fonts

### Type Scale (mobile-first, rem)
```
Hero names:        3.2rem / line-height 1.0 / letter-spacing -0.02em / Cormorant italic
Section headings:  1.1rem / letter-spacing 0.25em / uppercase / DM Sans 300
Body text:         0.95rem / line-height 1.75 / DM Sans 300
Captions/labels:   0.72rem / letter-spacing 0.15em / uppercase / mid-gray
Timeline time:     1.8rem / Cormorant 300
```

### Motion & Animation
- **Page load:** staggered fade-up on all sections (each section animates in with `opacity: 0 → 1` + `translateY(20px → 0)`, 0.6s ease, staggered 150ms apart)
- **Nav links:** underline slide-in on hover (CSS only)
- **Scroll reveal:** sections animate in as user scrolls — use IntersectionObserver
- **Photo upload button:** gentle scale on hover (transform: scale(1.02))
- **No bouncing, no spinning loaders, no parallax** — keep motion subtle and purposeful

---

## 3. Layout & Structure

### Single Page Architecture
One `index.html` file. Smooth scroll between sections via anchor links. Sticky minimal nav at top.

### Navigation
```
Fixed top bar, height 56px
Background: rgba(248, 246, 243, 0.92), backdrop-filter: blur(12px)
Left: "N & T" in Cormorant italic, accent color, ~1.3rem
Right: nav links — "Our Day" | "Schedule" | "Gallery" | "Photos"
Mobile: hamburger menu → full-screen overlay nav
Border-bottom: 1px solid #EFEFED
```

### Sections (in order)
1. Hero
2. Our Day (Date & Venue)
3. Schedule
4. Our Story (Gallery)
5. Photo Upload
6. Footer

---

## 4. Section Specifications

### Section 1 — Hero
```
Full viewport height (100svh)
Background: --off-white
Center-aligned, vertical flex

Content (top to bottom):
  - Small label: "WE'RE GETTING MARRIED" — caption style, mid-gray
  - Names: "Neofytos & Tatiana" — Cormorant italic, 3.2rem, dark
  - Thin horizontal rule: width 40px, 1px, accent color, centered
  - Date: TBD by couple — DM Sans 300, mid-gray, 0.9rem, letter-spacing 0.2em
  - Scroll indicator: small downward chevron, accent color, subtle fade pulse animation

No background image — pure typography. The restraint is the statement.
```

### Section 2 — Our Day (Date & Venue)
```
Background: --white
Padding: 80px 24px
Max-width: 560px, centered

Layout: two stacked blocks separated by a thin 1px accent line

Block 1 — Date:
  Label: "THE DATE"
  Value: [Wedding date — to be filled by couple]

Block 2 — Venue:
  Label: "THE VENUE"
  Value: "Anamnisis Hall"
  Sub: "52 Michail Georgiou Street, Athienou, Larnaca 7600, Cyprus"
  Link: "View on Maps →" (opens Google Maps, accent color, underline on hover)
  Website: "anamnisis.eu →" (opens in new tab)
```

### Section 3 — Schedule
```
Background: --off-white
Padding: 80px 24px
Max-width: 560px, centered

Section label: "THE DAY"

Timeline — vertical list, left-aligned
Each item:
  - Time (Cormorant 300, 1.8rem, dark)
  - Title (DM Sans 400, 0.85rem, uppercase, letter-spacing 0.2em, dark)
  - Description (DM Sans 300, 0.88rem, mid-gray)
  - Left border: 1px solid --light-gray (full height of item)
  - Dot on left border: 6px circle, accent color

Timeline items:
┌─────────────────────────────────────────────────────┐
│ 15:00   GROOM'S PREPARATION                         │
│         The groom gets ready surrounded by his      │
│         closest family and friends                  │
├─────────────────────────────────────────────────────┤
│ 16:30   BRIDE'S PREPARATION                         │
│         The bride gets ready — hair, makeup,        │
│         and the final beautiful details             │
├─────────────────────────────────────────────────────┤
│ 18:00   THE CEREMONY                                │
│         Church ceremony — join us as Neofytos       │
│         and Tatiana exchange their vows             │
├─────────────────────────────────────────────────────┤
│ 20:00   WELCOME & BUFFET                            │
│         Doors open at Anamnisis Hall. Enjoy         │
│         the buffet, drinks, and good company        │
├─────────────────────────────────────────────────────┤
│ 21:30   FIRST DANCE & CELEBRATION                   │
│         The first dance begins — and then the       │
│         party. Dance with us until the night ends   │
└─────────────────────────────────────────────────────┘
```

### Section 4 — Our Story (Gallery)
```
Background: --white
Padding: 80px 24px

Section label: "OUR STORY"
Subtitle: "A few of our favourite moments together"
(DM Sans 300, mid-gray, centered, max-width 340px)

Photo grid layout:
  Desktop: asymmetric 2-column masonry-style grid
  Mobile: single column, full width

Photo placeholders:
  - Use <div class="photo-placeholder"> with aspect-ratio set
  - Background: --light-gray
  - Centered icon: simple camera outline SVG, mid-gray
  - Caption: "Add your photo here" — caption style
  - Couple will replace placeholder divs with <img> tags

Photo slot sizes (create variety):
  Slot 1: aspect-ratio 4/5  (portrait)
  Slot 2: aspect-ratio 3/2  (landscape)
  Slot 3: aspect-ratio 1/1  (square)
  Slot 4: aspect-ratio 4/5  (portrait)
  Slot 5: aspect-ratio 3/2  (landscape)
  Slot 6: aspect-ratio 1/1  (square)

All photos: border-radius 4px, object-fit: cover
Hover: subtle scale(1.02) with overflow hidden on container
```

### Section 5 — Photo Upload
```
Background: --off-white
Padding: 80px 24px
Max-width: 480px, centered

Section label: "SHARE YOUR PHOTOS"
Heading: "Capture the moment"
Body: "No app, no login. Just scan, select your photos, and share them with us. Every photo goes directly to our private collection."

Upload card:
  Background: --white
  Border: 1px solid --light-gray
  Border-radius: 8px
  Padding: 40px 32px
  Box-shadow: none (flat, minimal)

  Contents:
    - Drop zone (dashed border 1px --light-gray, border-radius 6px)
      - Camera icon (SVG, accent color, 28px)
      - "Tap to select photos" — DM Sans 400, 0.9rem
      - "or drag and drop" — mid-gray, 0.78rem
      - Accepts: image/*, video/*
      - Multiple files: yes

    - Preview grid: appears after selection
      (auto-fill grid, 72px cells, gap 8px, rounded corners)

    - Name input:
      Label: "YOUR NAME (OPTIONAL)"
      Placeholder: "e.g. Maria & Giorgos"
      Style: borderless bottom-border only, 1px --light-gray
      Focus: border-color changes to accent

    - Upload button:
      Text: "SEND TO NEOFYTOS & TATIANA"
      Style: full width, background --dark, color --white
      Font: DM Sans 400, 0.78rem, letter-spacing 0.2em
      Height: 48px, border-radius 4px
      Hover: background --accent
      Disabled state: opacity 0.4

    - Progress bar (hidden until upload starts):
      Height: 2px, background --light-gray
      Fill: --accent, transition width

    - Success state (replaces form):
      Icon: checkmark (SVG, accent color)
      Heading: "Thank you!"
      Body: "Your photos are on their way to us."
      Button: "Upload More" (resets form)

Google Apps Script integration:
  - Endpoint stored in JS constant: UPLOAD_ENDPOINT
  - Default value: "" (empty string — Claude Code leaves this blank)
  - If empty, show demo success without real upload
  - Files sent as base64 JSON POST, one at a time
  - Payload: { fileName, mimeType, data, guestName }
```

### Section 6 — Footer
```
Background: --dark
Color: mid-gray (on dark bg)
Padding: 40px 24px
Text-align: center

Content:
  "Neofytos & Tatiana" — Cormorant italic, --white, 1.4rem
  [Wedding date] — caption style, mid-gray
  "Made with love · Cyprus"
  
  Venue link: "Anamnisis Hall →" — mid-gray, hover: --white
```

---

## 5. Mobile Specifications

```
Breakpoint: 768px
Base font-size: 16px

Mobile-specific:
  - Nav: hamburger icon (3 lines, 20px) → full-screen overlay
    Overlay: background --dark, links in Cormorant italic, 2.2rem, centered
    Close: × top right
  - Hero names: scale down to 2.4rem
  - All sections: padding 60px 20px
  - Schedule timeline: left padding reduced
  - Gallery: single column
  - Upload card: padding 28px 20px
  - All tap targets: minimum 44px height
  - Smooth scroll: scroll-behavior: smooth on html
  - No hover effects on touch (use @media (hover: hover))
```

---

## 6. Performance & Accessibility

```
- Single HTML file, no build tools, no frameworks
- Google Fonts loaded via <link> preconnect + stylesheet
- Images: lazy loading (loading="lazy") on all gallery images
- Alt text: meaningful descriptions on all images
- Semantic HTML: <header>, <main>, <section>, <footer>, <nav>
- Section IDs: #home, #our-day, #schedule, #story, #photos
- ARIA labels on interactive elements
- Color contrast: all text meets WCAG AA minimum
- Focus styles: visible outline on all focusable elements (accent color)
- No autoplay audio/video
```

---

## 7. File Structure

```
/
├── index.html          ← entire site (HTML + CSS + JS inline)
└── README.md           ← deployment instructions
```

Everything in one file. CSS in `<style>` tags in `<head>`. JS in `<script>` tag before `</body>`.

---

## 8. Google Apps Script Integration

Claude Code should leave `UPLOAD_ENDPOINT = ""` as a placeholder. The couple will:
1. Create a Google Apps Script Web App (instructions in README)
2. Paste the Web App URL into the constant in index.html

The upload function should:
- Convert each file to base64 using FileReader
- POST to UPLOAD_ENDPOINT as JSON
- Handle one file at a time, update progress bar
- Show success state when all files are uploaded
- Gracefully handle errors (show friendly error message)

---

## 9. What Claude Code Should NOT Do

- Do not choose a wedding date — leave as `[DATE]` placeholder
- Do not add stock photos — gallery uses placeholder divs only
- Do not add music or autoplay anything
- Do not use any CSS frameworks (no Tailwind, no Bootstrap)
- Do not use any JS libraries (no jQuery, no GSAP)
- Do not split into multiple files
- Do not add cookie banners or analytics
- Do not add social media links unless asked

---

## 10. Prompting Instructions for Claude Code

When starting a Claude Code session, use this prompt:

```
Read design-spec.md carefully before writing any code.

Build a single-file wedding website (index.html) for Neofytos & Tatiana 
following every detail in the spec exactly. The site has 6 sections: 
Hero, Our Day, Schedule, Our Story (photo placeholders), Photo Upload, Footer.

Key requirements:
- Mobile-first, single HTML file, no frameworks, no libraries
- Fonts: Cormorant Garamond + DM Sans from Google Fonts
- Color palette exactly as defined in the spec
- Scroll reveal animations using IntersectionObserver
- Full photo upload feature with base64 POST to UPLOAD_ENDPOINT (leave blank)
- Hamburger menu for mobile
- All placeholder content uses [DATE] for the wedding date

After building, also create a README.md with:
- How to replace [DATE] and add photos to the gallery
- How to set up Google Apps Script and fill in UPLOAD_ENDPOINT
- How to deploy to Netlify in 3 steps
- How to connect a custom domain from Namecheap
```
