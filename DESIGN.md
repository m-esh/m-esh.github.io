# Design

## Theme

Dark only (`html.dark`, `color-scheme: dark`). Near-black cool canvas, light cool-gray ink. Light-mode tokens exist in `:root` but are not exposed; the dark surface is identity.

## Color

OKLCH tokens in `src/app/globals.css`, mapped to Tailwind v4 utilities via `@theme inline`.

| Token | Value (dark) | Role |
|---|---|---|
| `--background` | `oklch(0.12 0.01 280)` | Page canvas (near-black) |
| `--foreground` | `oklch(0.96 0.015 230)` | Ink |
| `--card` | `oklch(0.20 0.015 265)` | Raised surfaces |
| `--primary` | `oklch(0.72 0.25 345)` | Pink accent: CTAs, selection, active states, and the light on the hero ring |
| `--muted-foreground` | `oklch(0.68 0.035 250)` | Secondary text (7.1:1 on canvas) |
| `--border` | `oklch(1 0 0 / 12%)` | All borders, usually at `/60` |
| `--glass-*` | see file | Backdrop-blur surfaces |

Strategy: **Restrained.** One pink accent, everything else neutral. Only the accent carries colour; no second hue, no gradient text, no coloured glows.

**Contrast floor:** body and secondary text must clear WCAG AA (4.5:1). `text-muted-foreground` is 7.1:1 on the canvas; opacity-reduced variants of it (`/70`, `/60`) fall to 3.9:1 and 3.1:1, so they are not used for text.

## Typography

| Slot | Family | Usage |
|---|---|---|
| Display (`font-display`) | Bricolage Grotesque | h1/h2, hero name, intro screen |
| Body (`font-sans`) | Space Grotesk | Everything else |

Two families: display carries the headings, sans carries everything else. Dates and years are sans with `tabular-nums`, not mono. Meta is joined with commas, not middle dots. Hero line: fluid `clamp(2.5rem, 6.4vw, 4.25rem)`, one colour.

## Motion

One easing curve and three durations, defined as tokens in `globals.css` and referenced everywhere:

```
--ease-out: cubic-bezier(0.16, 1, 0.3, 1)
--motion-fast: 0.18s   /* hover/active feedback */
--motion-base: 0.32s   /* state changes, colour, small transforms */
--motion-slow: 0.6s    /* entrances */
```

Every animation must be purposeful (orientation, feedback, continuity, emphasis) and must prefer `transform`/`opacity`.

### Fail-visible rule (important)

**Content is never gated on JavaScript.** What that means here:

- Scroll reveals are gone. Sections are simply there; a fade-up on every section read as a template and twice shipped blank content.
- `IntroScreen` previously rendered its overlay during SSR. Without JS it stayed up forever and the site looked blank. It now starts closed and is opened by a layout effect (client-only), plus a hard failsafe timer and dismiss-on-input.

Verify with JS disabled before shipping changes to the intro or the hero.

## Project presentation

Projects are **not** a grid of identical cards. They are open rows on the shared
container grid, separated by hairlines, and each one's composition is chosen by
what its images have to show (`composition` in `src/data/profile.ts`):

| Value | Used for | Why |
|---|---|---|
| `pair` | Drone, Chopstick Ring | Two views the object needs: aircraft + controller; open + folded |
| `single` | FRC | One competition photograph |
| `plate` | Kalimbinator | A CAD render on a white ground, contained rather than cropped |

Rules that hold across all of them: titles and captions sit **outside** the
image, never over it; every shot carries a caption saying what to notice; tools
are one understated text line, not a row of outlined badges; there is no
enclosing card. A shot may override its framing with `ratio` — the FRC photo is
`3/2` because a 16/9 crop framed the field rail and pushed the robot out of
shot.

Only real assets are used. Where a project has no photograph of the finished
build, the gap is reported rather than filled.

## Components

- **SiteHeader**: fixed; transparent until 24px scroll, then `bg-background/90` + border + blur. The background is opaque enough on its own — nav legibility must not depend on `backdrop-filter`, which can be absent (unsupported, or `prefers-reduced-transparency`).
- **OrbitalTimeline**: the signature interaction. A `tablist`/`tab`/`tabpanel` with roving tabindex, arrow/Home/End keys, and the panel wired via `aria-labelledby`. Rotates continuously while on screen, and pauses on hover/focus so a node never drifts out from under the pointer. Below `sm`, node labels are dropped (seven of them collide) and prev/next buttons plus the active role name sit under the ring. The panel renders plainly — no enter animation gating opacity — so switching roles is instant.
- **Project cards**: solid `bg-card/60`, not glass (nothing sits behind them, so a backdrop-filter cost blur work for no visible frost). Every image carries a definite aspect ratio; `aspect-auto` once let a portrait photo stretch the featured card to 692px. A project whose subject isn't legible from one photo can supply `image2`, rendered as two tall panes side by side — the source photos are portrait, so vertical panes crop far less than letterbox bands. `fit: "contain"` frames a CAD render as a padded plate instead of letting its white ground bleed to the card edge.
- **RingModel** (hero): the real Chopstick Ring in 3D, in place of an abstract shape. `scripts/chopstick-ring-model.py` builds `public/models/chopstick-ring.glb` from the dimensions on the CAD sheets, with the hinge at the origin so folding is one rotation. three.js loads on demand in `ring-scene.ts` and draws only while something moves. It unfolds once when first seen; after that it moves only when dragged, folded, or turned with the arrow keys. `touch-pan-y` leaves vertical swipes to the page. Without WebGL or JS, `chopstick-ring.webp` stands in: recapture it if the model, lights or resting angle change.
- **PartsModel** (Chopstick Ring page): the same model taken apart, in place of the labelled render. Every part opens its CAD sheet from the model or from the links under it. Pin and bushing follow sheets 5 and 6.
- **CaseFigure / CaseCaption**: the only caption style in the case studies. Rounded media on the page background, a medium title and a muted sentence under it. No grey caption boxes, no icons.
- **Case study layout**: every block, title included, uses `max-w-6xl` and starts on the same left edge. Section headings name something only that project has ("One house, eleven enemies"), never "The idea" or "And more". Pages end on their last real fact, not a summary paragraph.
- **Contact**: left-aligned under a `SectionHeading` like every other section.
- **Certifications**: plain rows separated by hairlines (name, issuer, year), black belt first. No cards or icons.
- **Buttons**: rounded-full; primary = solid pink. Press feedback is `scale(0.97)` at `--motion-fast`. Touch targets are at least 44px.
- **Focus**: every interactive element carries `.focus-ring` (or the equivalent in `Button`). Nav links, cards, orbit nodes and social links all show a visible ring.

## Copy rules

- `profile.blurb` is the **meta description only** (needs location + field for search, under ~160 chars). `profile.heroLine` is what renders in the hero: name, grade, city, and what I build, in one sentence. About does not repeat it.
- Homepage card descriptions name the object and its distinctive feature. Electronics detail, exact musical passages and part counts live in the case study, not the card.
- Claims stay inside what the material shows. The drone page separates **Demonstrated** (lift-off, live channel input) from the unproven goal of reliable gesture flight, and says which parts were built versus integrated off the shelf.

## Long titles

`text-balance` split "Gesture-Controlled Drone" after the hyphen, since a hyphen is a break opportunity. The compound is wrapped in `whitespace-normal sm:whitespace-nowrap`: held together from `sm` up where it fits, allowed to break below that — a plain `whitespace-nowrap` overflowed a 390px screen. Check any new hyphenated title the same way.

## Spacing & Layout

`max-w-6xl` container, `px-6 lg:px-8`. Sections `py-20 sm:py-24` with `scroll-mt-20` so the fixed header never covers a heading. Prose capped at `max-w-2xl`/`max-w-3xl`. Radius scale from `--radius: 0.5rem`; cards use `rounded-xl`.

**`scroll-margin` is the single source of truth for anchor landings.** `useScrollTo` passes no offset to Lenis, because Lenis already honours `scroll-mt-*`; the two together applied the header clearance twice and dropped every section ~150px down the viewport. With one source, a JS-driven nav click and a plain `#hash` load both land at 80px — verified equal.

Nav items are real `<a href="#...">` anchors. A plain left click is intercepted for smooth scroll and a history entry; modified clicks and middle clicks fall through to the browser.

Homepage order: Hero → Projects → About → Experience & Leadership → Certifications → Contact.

## CSS gotchas

- **Do not hand-write vendor prefixes.** Writing `backdrop-filter` followed by `-webkit-backdrop-filter` made Lightning CSS treat the pair as duplicates and keep only the prefixed one, silently removing the blur from every glass surface in Chromium. Write the standard property only; the build adds prefixes for the configured targets.
- Arbitrary `shadow-[...]` values containing `rgba(...)` did not compose through Tailwind v4's shadow variables; use the built-in `shadow-*` scale.

## Metadata

`metadataBase` is `https://mrdad.ca` (see `siteUrl` in `src/data/profile.ts`). The social preview is a real `public/og.png`, not Next's `opengraph-image.tsx` route, because that convention emits an extensionless file that GitHub Pages serves as `application/octet-stream` — a Content-Type several scrapers reject. Case studies set their own canonical and preview through `projectMetadata` (`src/lib/project-metadata.ts`), with images in `public/og/`. Regenerate `og.png` if the name, tagline or accent colour changes.
