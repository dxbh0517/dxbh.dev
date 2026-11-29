---
name: dxbh.dev
description: Open-source work of dxbh, with a 90s TV look in soft pastel cels.
colors:
  paper: "oklch(26% 0.035 280)"
  paper-2: "oklch(31% 0.04 280)"
  paper-3: "oklch(20.5% 0.03 280)"
  ink: "oklch(96% 0.015 85)"
  ink-2: "oklch(89% 0.02 85)"
  muted: "oklch(81% 0.025 280)"
  rule: "oklch(42% 0.045 280)"
  rule-2: "oklch(54% 0.05 280)"
  cel-orange: "oklch(83% 0.095 55)"
  cel-ink: "oklch(25% 0.04 45)"
  cel-pink: "oklch(84% 0.085 355)"
  cel-teal: "oklch(86% 0.07 190)"
  sun: "oklch(94% 0.05 90)"
  subtitle: "oklch(92% 0.11 102)"
  subtitle-edge: "oklch(15% 0.02 280)"
  focus: "oklch(91% 0.11 100)"
  brand-tile: "#5598f9"
  brand-ink: "#111825"
typography:
  display:
    fontFamily: "Dela Gothic One, Arial Black, sans-serif"
    fontSize: "clamp(2.75rem, 5vw + 1rem, 5.25rem)"
    fontWeight: 400
    lineHeight: 1.08
    letterSpacing: "-0.01em"
  section:
    fontFamily: "Dela Gothic One, Arial Black, sans-serif"
    fontSize: "clamp(2rem, 2.5vw + 1rem, 3.5rem)"
    fontWeight: 400
    lineHeight: 1.05
    letterSpacing: "-0.01em"
  body:
    fontFamily: "Zen Kaku Gothic New, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.55
    letterSpacing: "0em"
  subtitle:
    fontFamily: "Zen Kaku Gothic New, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 700
    lineHeight: 1.4
    letterSpacing: "0em"
  osd:
    fontFamily: "VT323, ui-monospace, monospace"
    fontSize: "1.25rem"
    fontWeight: 400
    lineHeight: 1.2
    letterSpacing: "0em"
  osd-small:
    fontFamily: "VT323, ui-monospace, monospace"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.2
    letterSpacing: "0em"
  osd-crt:
    fontFamily: "VT323, ui-monospace, monospace"
    fontSize: "1.375rem"
    fontWeight: 400
    lineHeight: 1.2
    letterSpacing: "0em"
  osd-corner:
    fontFamily: "VT323, ui-monospace, monospace"
    fontSize: "1.5rem"
    fontWeight: 400
    lineHeight: 1
    letterSpacing: "0em"
  command:
    fontFamily: "VT323, ui-monospace, monospace"
    fontSize: "clamp(1.25rem, 0.6vw + 1.05rem, 1.625rem)"
    fontWeight: 400
    lineHeight: 1.3
    letterSpacing: "0em"
  numeral:
    fontFamily: "VT323, ui-monospace, monospace"
    fontSize: "3.25rem"
    fontWeight: 400
    lineHeight: 0.85
    letterSpacing: "0em"
  crt-kicker:
    fontFamily: "Dela Gothic One, Arial Black, sans-serif"
    fontSize: "clamp(1.25rem, 1vw + 0.75rem, 1.75rem)"
    fontWeight: 400
    lineHeight: 1
    letterSpacing: "0em"
  crt-title:
    fontFamily: "Dela Gothic One, Arial Black, sans-serif"
    fontSize: "clamp(2.25rem, 3vw + 1rem, 3.75rem)"
    fontWeight: 400
    lineHeight: 1
    letterSpacing: "0em"
  display-phone:
    fontFamily: "Dela Gothic One, Arial Black, sans-serif"
    fontSize: "clamp(2.25rem, 9vw, 2.75rem)"
    fontWeight: 400
    lineHeight: 1.08
    letterSpacing: "-0.01em"
rounded:
  hairline: "2px"
  control: "8px"
  chip: "6px"
  card: "14px"
  crt-phone: "18px"
  crt: "28px"
spacing:
  2xs: "4px"
  xs: "8px"
  sm: "12px"
  md: "16px"
  lg: "24px"
  xl: "40px"
  2xl: "64px"
  3xl: "96px"
  section: "120px"
components:
  button-primary:
    backgroundColor: "{colors.cel-orange}"
    textColor: "{colors.cel-ink}"
    rounded: "{rounded.control}"
    height: "48px"
    padding: "0 24px"
  button-primary-hover:
    backgroundColor: "{colors.sun}"
    textColor: "{colors.cel-ink}"
  button-quiet:
    backgroundColor: "{colors.paper-2}"
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
    height: "48px"
    padding: "0 24px"
  tab-selected:
    backgroundColor: "{colors.cel-orange}"
    textColor: "{colors.cel-ink}"
    rounded: "{rounded.control}"
    height: "40px"
  part-chip:
    backgroundColor: "{colors.paper-3}"
    textColor: "{colors.cel-teal}"
    typography: "{typography.osd}"
    rounded: "{rounded.chip}"
    height: "32px"
    padding: "4px 12px"
  origin-card-head:
    textColor: "{colors.cel-ink}"
    typography: "{typography.section}"
    padding: "40px 24px 24px"
---

# DESIGN.md

## Overview

A list of open-source releases with a 90s TV look: a muted dusk-indigo ground, flat pastel cel colours with hard edges, a CRT title card for the newest release, VCR-style readouts for dates and figures, and short yellow captions with a dark outline. The look is visual only. The copy is plain English and makes no reference to anime, episodes or broadcasting: no "episode", "now showing", "previously on", "next time" or "aired", and AniList appears only inside the real package name `better-auth-anilist`. Minimal: one idea per screen, about 80 words a screen, nothing drawn.

Source of truth: `app/tokens.css` (tokens) and `app/site.css` (the page). Product truth: `PRODUCT.md`. Every fact lives in `app/content.ts`.

## Colors

- **Ground in three steps:** `paper` for the page, `paper-2` one step up for panels and rows, `paper-3` the deepest for the CRT bezel, command wells, chips and the footer.
- **Pastel, not saturated:** every cel sits at chroma 0.1 or below and lightness 83% or above; the ground is a low-chroma indigo. Keep new colours in that range.
- **Cel paint:** `cel-orange` is the one primary action and the title-card cel; `cel-teal` and `cel-pink` paint the origin cards and carry figures (teal). Cels are flat fills split hard; a gradient is only ever a hard stop between two cels, never a blend.
- **Caption:** `subtitle` yellow with a 1px `subtitle-edge` outline, for each release's short kind ("A component registry") and the footer's "In progress" label only.
- **The mark** keeps its own `brand-tile` and `brand-ink`.
- Text on cels uses `cel-ink`. Measured contrast: muted on paper-2 7.6:1, cel-ink on cel-orange 8:1.

## Typography

- **Dela Gothic One** for the headline, section heads, the title card and app names: one weight, sentence case, never tracked.
- **Zen Kaku Gothic New** for body (400), labels (500) and buttons and subtitles (700).
- **VT323** is the VCR display: release dates, counts, versions, registry ids and install commands. Never a label, a head or a button.
- "Open-source" is kept on one line (`.nowrap`); heads use `text-wrap: balance`.

## Layout

One container (1440px max, 64px gutters; 24px under 60rem, 16px under 40rem). Order: hero (headline and two actions, ui.dxbh.dev and skills.dxbh.dev, beside the CRT), "Releases" (release rows), "Install one in a line", "Where the parts came from" (three origin cards), footer ("In progress"). One section gap of 120px between sections. Release rows are a four-column grid (numeral, body, facts, links) that collapses to two columns under 60rem and one under 40rem. Origin cards go one per row under 60rem.

## Elevation & Depth

No shadows. Depth is the three ground steps and hairline rules. The sticky nav is a translucent layer (`backdrop-filter: blur(12px) saturate(1.2)` over 88% paper) whose bottom edge appears only once content scrolls under it (scroll-driven animation). Declare `-webkit-backdrop-filter` before `backdrop-filter`, or the CSS minifier drops the standard one. Under reduced transparency or more contrast the nav is solid.

## Motion

Scroll choreography runs on GSAP 3 with ScrollTrigger (`app/scroll-motion.tsx`), inside `gsap.matchMedia("(prefers-reduced-motion: no-preference)")`. Section heads, release rows, origin cards, the install panel and the closing statement rise 24 to 40px and fade in once as they enter (`power3.out`, 0.6 to 0.7s; rows and cards stagger 0.08 to 0.12s). The CRT drifts up 36px and scales to 0.97 as the hero scrolls away, scrubbed to the scroll position so it reverses at any point. Transform and opacity only. Hidden states are set from script only, so with scripting off or under reduced motion every element is where it belongs. The CRT subtitle's fade on load is the one non-scroll moment.

## Shapes

Controls 8px, chips 6px, cards 14px, the CRT bezel 28px (18px on phones) with a 10px `paper-3` frame. The CRT screen carries its own scanlines (a `::after` overlay, hidden under more contrast); no other surface is textured.

## Components

- **CRT title card:** "dxbh.dev" and the release date in the corners, "Latest release" and the release name on the orange cel, the release's real figures on the indigo cel, its kind as a caption at the bottom. The subtitle fades in 0.5s after load (the page's one authored moment; static under reduced motion).
- **Release row:** the release date in VT323 (year small, month.day large, in orange), name linked to the repo, its kind as a yellow caption, a one-line description, facts in teal (counts, version), links (GitHub first, then any docs or npm).
- **Packages:** a release that publishes several packages (better-auth-plugins) lists each on a `paper-3` well: the package name linked to npm, its version in teal, and one short line.
- **Read more:** a native `<details>` under each release with the fuller explanation (and each part's full description). The chevron is an inline SVG that rotates; the body fades in from `@starting-style`. Closed bodies are `display: none` so they stay out of layout. Keep the visible text of a release to its name, subtitle, one line and its parts; everything longer goes inside Read more.
- **Install:** a tablist (arrow, Home and End keys) over a command well. Copy cross-fades its label; on clipboard failure it selects the command and says so in a live region.
- **Origin card:** a cel head (orange, teal or pink) with the app name and host, then a line and the parts it gave, each a chip linking to its docs page, registry file or npm package.
- **Buttons and tabs:** press feedback on pointer-down (`scale(0.97)` in 60ms), `touch-action: manipulation`, a 3px yellow focus ring that appears instantly.

## Do's and Don'ts

- Do keep the copy plain: no anime, episode or broadcast wording anywhere (episode, now showing, previously on, next time, aired, see you next time). The TV look is visual only.
- Do keep every word English. No Japanese text, kana or kanji.
- Do carry the look in material only: OSD readouts, captions, cels, the CRT.
- Don't draw scenes (no CSS suns, skylines or characters); type on flat cels only.
- Don't blend colours or add glows; cels are flat and hard-edged.
- Don't use VT323 for labels, heads or buttons.
- Don't invent numbers; every figure comes from a public repo or npm via `app/content.ts`.
- Only open-source work appears. Freelance and client work never does.
