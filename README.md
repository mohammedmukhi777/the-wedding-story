# The Wedding Story

Build a single-page luxury wedding invitation microsite in Next.js (App Router), Tailwind, and Framer Motion. Match the attached screenshots closely: paper-texture ivory background, wide-tracked display serif, thin line-art ornaments, sage and muted rose accents.

FONTS: Cormorant Garamond for display, Jost for small-caps labels. Letter-spacing 0.2em+ on all caps text.

PALETTE: paper #F7F3EA, ink #2E2A26, sage #7C8B6B, rose #C98F86. Paper grain via a fixed SVG feTurbulence overlay at 4% opacity, pointer-events-none.

BORDER: a repeating SVG floral strip pinned along the top edge of the viewport, background-repeat repeat-x, with a gradient fade into the paper below it. Strip color changes per active section.

STRUCTURE (hash-routed sections, one per viewport):

1. `#gate` — full screen. Centered couple initials "NH" in large display serif over the date "12·12·2026". Below, a small "tap to open" label. A floral wreath SVG sits behind the initials, hidden with stroke-dasharray until clicked.

2. On gate click: the wreath strokes draw in over 1.2s, initials scale up slightly, then after 400ms the page smooth-scrolls to `#hero`.

3. `#hero` — couple illustration, names, wedding date, and a bouncing down-chevron button that scrolls to `#sangeet`.

4. `#sangeet`, `#wedding-rituals`, `#wedding`, `#reception` — each with a hanging ornament border, a line-art event icon, event title, time, venue name and address, and a "GET DIRECTIONS" outlined pill linking to a Google Maps URL. Accent color differs per section.

5. Sticky bottom date bar: THU 10 / FRI 11 / SAT 12 / SUN 13 pills. Clicking a pill scrolls to that section and marks it active. Active pill gets a filled state.

6. Footer with a thank-you line and a small monogram.

ANIMATION:

- Reveals via Framer Motion `whileInView`, once only, `translateY(24px)` + opacity, 0.6s ease-out, viewport margin -15%.

- Falling petals: a canvas layer, ~25 petals on mobile / 45 on desktop, randomized x, delay, duration, rotation, drift. Cap at 60fps with requestAnimationFrame and pause when the tab is hidden.

- All animation on transform and opacity only.

MOBILE FIRST: design for 390px width, scale up with breakpoints. No horizontal overflow at any width. Tap targets minimum 44px. Test at 360, 390, 768, 1440.

ACCESSIBILITY + QUALITY: semantic landmarks, alt text on images, visible focus rings, `aria-live` on the date change, honor `prefers-reduced-motion` by disabling petals and smooth scroll. Zero console errors, no hydration mismatch, no layout shift.

CONSTRAINTS: no database, no RSVP backend, no extra npm packages beyond framer-motion and lucide-react. Static content in a single data file so it is easy to edit. Make it production-quality and responsive, not a wireframe.

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/20b9a034-6bda-40e3-a079-86038e6816c5).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
