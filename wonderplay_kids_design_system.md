---
name: "WonderPlay Kids"
description: "A cheerful, tactile toy-like design system for children aged 4 to 9 featuring soft 24px+ rounded corners, chunky 3D pressable buttons, pastel-bright colors on a soft cream canvas, and bold rounded typography."
---

## Overview

WonderPlay Kids is a playful, tactile game hub crafted for young learners aged 4 to 9. Every surface feels like a physical wooden or soft-touch toy: oversized 24px+ rounded corners, chunky 3D-style pressable buttons with solid bottom ledges, warm pastel-bright accents against a gentle soft cream background, and expressive cartoon mascots that cheer kids on. Visual hierarchy relies on clear iconography, generous touch targets, and minimal, bold text so early readers can navigate independently with joy.

## Colors

The palette pairs a warm soft cream canvas (`#FFF8F4`) with vibrant, accessible sky blue (`primary`), coral pink (`secondary`), mint green (`tertiary`), and sunny yellow (`sunny`) accents. Deeper tonal steps provide crisp WCAG AA contrast for text and form the chunky 3D bottom-shadow ledges on buttons and cards.

```yaml
colors:
  primary: "#00628C"
  on-primary: "#FFFFFF"
  primary-container: "#057CAF"
  on-primary-container: "#FCFCFF"
  primary-30: "#004C6D"
  primary-70: "#5CB4EA"
  primary-90: "#C8E6FF"
  primary-95: "#E5F2FF"
  secondary: "#AD2E3F"
  on-secondary: "#FFFFFF"
  secondary-container: "#FE6A77"
  on-secondary-container: "#6C001A"
  secondary-30: "#8C132A"
  secondary-80: "#FFB3B5"
  secondary-90: "#FFDADA"
  secondary-95: "#FFEDEC"
  tertiary: "#006A44"
  on-tertiary: "#FFFFFF"
  tertiary-container: "#008557"
  on-tertiary-container: "#F6FFF6"
  tertiary-30: "#005234"
  tertiary-70: "#2BC284"
  tertiary-90: "#71FCB8"
  tertiary-95: "#BFFFD9"
  sunny: "#755B00"
  on-sunny: "#FFFFFF"
  sunny-container: "#FFE08E"
  on-sunny-container: "#241A00"
  sunny-60: "#B18C00"
  sunny-80: "#EEC138"
  sunny-95: "#FFEFCE"
  error: "#BA1A1A"
  on-error: "#FFFFFF"
  error-container: "#FFDAD6"
  on-error-container: "#93000A"
  background: "#FFF8F4"
  on-background: "#221A12"
  surface: "#FFF8F4"
  surface-dim: "#E7D7C9"
  surface-bright: "#FFF8F4"
  surface-container-lowest: "#FFFFFF"
  surface-container-low: "#FFF1E5"
  surface-container: "#FBEBDD"
  surface-container-high: "#F5E6D7"
  surface-container-highest: "#EFE0D2"
  on-surface: "#221A12"
  surface-variant: "#DBE3EC"
  on-surface-variant: "#3F484F"
  outline: "#6F7880"
  outline-variant: "#BFC7D0"
  inverse-surface: "#382F25"
  inverse-on-surface: "#FEEEE0"
  inverse-primary: "#87CEFF"
  shadow: "#000000"
  scrim: "#000000"
```

## Typography

**Fredoka** anchors all headlines, game titles, scores, and chunky button labels with friendly rounded terminals. **Nunito** supports short prompts, timer labels, and helper cues with high x-height legibility for young readers. **Sono** handles tabular numbers in timers and score counters.

```yaml
typography:
  display-lg:
    fontFamily: "Fredoka"
    fontSize: 48px
    fontWeight: 700
    lineHeight: 56px
    letterSpacing: -0.5px
  display-lg-mobile:
    fontFamily: "Fredoka"
    fontSize: 32px
    fontWeight: 700
    lineHeight: 38px
    letterSpacing: -0.25px
  headline-lg:
    fontFamily: "Fredoka"
    fontSize: 36px
    fontWeight: 700
    lineHeight: 42px
    letterSpacing: -0.25px
  headline-lg-mobile:
    fontFamily: "Fredoka"
    fontSize: 28px
    fontWeight: 700
    lineHeight: 34px
    letterSpacing: 0px
  headline-md:
    fontFamily: "Fredoka"
    fontSize: 28px
    fontWeight: 600
    lineHeight: 34px
    letterSpacing: 0px
  title-lg:
    fontFamily: "Fredoka"
    fontSize: 24px
    fontWeight: 600
    lineHeight: 30px
    letterSpacing: 0px
  title-md:
    fontFamily: "Fredoka"
    fontSize: 20px
    fontWeight: 600
    lineHeight: 26px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Nunito"
    fontSize: 18px
    fontWeight: 700
    lineHeight: 26px
    letterSpacing: 0px
  body-md:
    fontFamily: "Nunito"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Fredoka"
    fontSize: 20px
    fontWeight: 700
    lineHeight: 24px
    letterSpacing: 0.2px
  label-md:
    fontFamily: "Nunito"
    fontSize: 15px
    fontWeight: 800
    lineHeight: 20px
    letterSpacing: 0.2px
  label-sm:
    fontFamily: "Nunito"
    fontSize: 13px
    fontWeight: 700
    lineHeight: 18px
    letterSpacing: 0.3px
```

## Layout & Spacing

Desktop web layouts center content inside a comfortable 1200px max-width stage with generous breathing room around a single focal point. An 8px base spacing grid ensures every card, HUD bar, and oversized touch target aligns cleanly.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section: 48px
  page-margin: 24px
```

## Elevation & Depth

Depth is **tactile and toy-like** rather than glassy or blurred. Primary cards and pressable buttons sit on thick, solid bottom-ledge borders (`border-b-8` or `border-b-[6px]`) using deeper tonal steps (such as `border-primary-30`, `border-secondary-30`, `border-tertiary-30`, or `border-surface-dim`) paired with crisp `border-2` or `border-4` outlines. Pressing a button translates it downward (`active:translate-y-1`) while reducing its bottom ledge, mimicking a physical arcade button. No `backdrop-blur` or dark drop-shadow blobs are used.

## Shapes

Every interactive container, card, and button uses generous, pillowy rounded corners (`24px` and `32px`) so nothing feels sharp. Pills and circular icon buttons use `rounded-full`.

```yaml
rounded:
  sm: 12px
  DEFAULT: 16px
  md: 20px
  lg: 24px
  xl: 32px
  2xl: 40px
  full: 9999px
```

## Motion & Micro-interaction

Micro-interactions feel bouncy, joyful, and responsive. Buttons compress snappily on press, correct puzzle tiles or quiz answers pop with a celebratory bounce and sparkle, and stars twinkle gently to reward progress. All animations use `transform` and `opacity` only and respect `prefers-reduced-motion`.

```yaml
motion:
  button-press:
    duration: 120ms
    delay: 0ms
    timingFunction: cubic-bezier(0.34, 1.56, 0.64, 1)
  card-bounce:
    duration: 300ms
    delay: 0ms
    timingFunction: cubic-bezier(0.34, 1.56, 0.64, 1)
  star-twinkle:
    duration: 1600ms
    delay: 0ms
    timingFunction: ease-in-out
  surface-enter:
    duration: 280ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-exit:
    duration: 180ms
    delay: 0ms
    timingFunction: cubic-bezier(0.3, 0, 1, 1)
```

## Voice & Content Strategy

- **Tone of voice:** Warm, encouraging, and ultra-concise ("Play!", "Start Puzzle!", "Great Job!"). Never use complex sentences, technical jargon, or discouraging failure messages.
- **Capitalisation:** Friendly Title Case for game names and primary buttons; short Sentence Case for quiz facts.
- **Action labels:** Direct, exciting verb phrases ("Play!", "Start Puzzle!", "Peek Image", "Play Again").
- **Numbers:** Tabular figures (`tabular-nums`) for timers, step scores, and streak multipliers so numbers never jitter as they count.

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Badge** → `@components/badge.html` — `badge-numeric`, `badge-dot`
- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Modal** → `@components/modal.html` — `modal-standard`, `modal-alert`, `modal-drawer`
