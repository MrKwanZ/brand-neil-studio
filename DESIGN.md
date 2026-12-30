---
name: Brand Neil Studio
description: Warm editorial studio site with cream canvas, ink type, and stadium-radius surfaces.
colors:
  canvas: "oklch(0.953 0.006 75)"
  ink: "oklch(0.205 0.004 75)"
  lifted: "oklch(0.985 0.003 80)"
  sand: "oklch(0.94 0.01 78)"
  muted: "oklch(0.93 0.008 78)"
  muted-ink: "oklch(0.51 0.004 75)"
  secondary: "oklch(0.94 0.008 78)"
  surface: "oklch(1 0 0)"
  arc: "oklch(0.7 0.16 45)"
  clay: "oklch(0.45 0.11 42)"
  live: "oklch(0.62 0.17 145)"
  soon: "oklch(0.72 0.16 55)"
  destructive: "oklch(0.55 0.19 27)"
  destructive-ink: "oklch(0.98 0.01 86)"
  border: "oklch(0.86 0.01 78)"
typography:
  display:
    fontFamily: "Sofia Sans, ui-sans-serif, system-ui, sans-serif"
    fontSize: "3.75rem"
    fontWeight: 500
    lineHeight: 1
    letterSpacing: "-0.02em"
  headline:
    fontFamily: "Sofia Sans, ui-sans-serif, system-ui, sans-serif"
    fontSize: "3rem"
    fontWeight: 500
    lineHeight: 1
    letterSpacing: "-0.02em"
  title:
    fontFamily: "Sofia Sans, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 500
    lineHeight: "2rem"
    letterSpacing: "-0.02em"
  body:
    fontFamily: "Sofia Sans, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 450
    lineHeight: "1.5rem"
    letterSpacing: "0em"
  label:
    fontFamily: "Sofia Sans, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 700
    lineHeight: "1.25rem"
    letterSpacing: "0.04em"
  button:
    fontFamily: "Sofia Sans, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 500
    lineHeight: "1.5rem"
    letterSpacing: "-0.02em"
rounded:
  control: "20px"
  chip: "24px"
  stadium: "40px"
  pill: "999px"
  circle: "50%"
spacing:
  xs: "8px"
  sm: "16px"
  md: "24px"
  lg: "32px"
  xl: "48px"
  section: "64px"
  section-lg: "96px"
components:
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.canvas}"
    typography: "{typography.button}"
    rounded: "{rounded.control}"
    padding: "8px 24px"
    height: "44px"
  button-primary-hover:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.canvas}"
  button-secondary:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.control}"
    padding: "8px 24px"
    height: "44px"
  button-secondary-hover:
    backgroundColor: "{colors.sand}"
    textColor: "{colors.ink}"
  button-text:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.button}"
    height: "44px"
  field:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.pill}"
    padding: "12px 20px"
    height: "44px"
  eyebrow:
    textColor: "{colors.ink}"
    typography: "{typography.label}"
  card:
    backgroundColor: "{colors.lifted}"
    textColor: "{colors.ink}"
    rounded: "{rounded.stadium}"
    padding: "24px"
  nav:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "8px 20px"
---

# Design System: Brand Neil Studio

## Overview

**Creative North Star: "The Warm Editorial Studio"**

Brand Neil Studio is an adapted editorial system: a warm putty canvas, ink type, and stadium-radius surfaces. The live CSS keeps canvas, ink, and arc in OKLCH, and reserves white for the floating nav, form fields, and small raised chips. Sofia Sans is the only typeface. Headlines sit at weight 500 with -2% tracking; body copy sits at weight 450.

The incumbent Mastercard-inspired write-up remains the qualitative ancestor in `.impeccable/design-full.md`. This file records the system the code actually ships: cream surfaces, 20px controls, 40px media and cards, circular service portraits, and a thin arc stroke between those portraits on large screens.

**Key Characteristics:**
- Warm canvas (`oklch(0.953 0.006 75)`) is the page background; white is a reserved surface, not the canvas.
- One family, Sofia Sans, with weight 450 for body and 500 for headlines.
- Radius language is 20px controls, 40px stadium frames, full pills, and perfect circles.
- Primary actions are ink pills; secondary actions are white outlined pills.
- Elevation is atmospheric: a faint nav shadow and a wide lift shadow, never a hard drop.

## Colors

The palette is warm, low-chroma stone with one carroty arc accent and two status hues.

### Primary
- **Ink** (`oklch(0.205 0.004 75)`): Headlines, body text, primary button fill, footer surface, and focus rings.

### Secondary
- **Arc** (`oklch(0.7 0.16 45)`): Accent, eyebrow dots, and the service-orbit stroke. The same value is stored as both `--accent` and `--arc`.
- **Clay** (`oklch(0.45 0.11 42)`): Location line on the hero and period labels on experience cards.

### Tertiary
- **Live** (`oklch(0.62 0.17 145)`): Live and open-source availability dots.
- **Soon** (`oklch(0.72 0.16 55)`): Coming-soon availability dots.
- **Destructive** (`oklch(0.55 0.19 27)`): Form error text and invalid field borders.

### Neutral
- **Canvas** (`oklch(0.953 0.006 75)`): Page background and primary-button text.
- **Lifted** (`oklch(0.985 0.003 80)`): Cards, popovers, and lifted sections.
- **Sand** (`oklch(0.94 0.01 78)`): Alternate section bands, image wells, and secondary-button hover.
- **Muted** (`oklch(0.93 0.008 78)`): Quiet fills.
- **Muted Ink** (`oklch(0.51 0.004 75)`): Secondary copy and inactive nav links.
- **Surface** (`oklch(1 0 0)`): Floating nav, form fields, and secondary button fills.
- **Border** (`oklch(0.86 0.01 78)`): Hairline borders on cards and icon tiles.
- **Secondary fill** (`oklch(0.94 0.008 78)`): Tokenized secondary surface, close to sand.

### Named Rules
**The Reserved White Rule.** White (`oklch(1 0 0)`) is for the floating nav, form fields, and secondary button fills. The page canvas stays warm cream.

**The One Arc Rule.** Arc orange marks attention: eyebrow dots, the service orbit, and the accent token. It is not a marketing-button fill.

## Typography

**Display / Body / Label Font:** Sofia Sans, with `ui-sans-serif, system-ui, sans-serif` fallback. Loaded as `--font-sofia` and mapped to `--font-sans`.

Sofia Sans carries every role. Contrast comes from scale, weight, and tracking, not from a second family.

### Hierarchy
- **Display** (500, 3.75rem / 60px at large screens, line-height 1, -0.02em): Home hero headline. Smaller viewports step down through 2.25rem and 3rem.
- **Headline** (500, 2.25rem to 3rem, line-height 1 to 2.5rem, -0.02em): Section titles such as Services, Projects, and Start a conversation.
- **Title** (500, 1.5rem, 2rem, -0.02em): Card and project titles.
- **Body** (450, 1rem, 1.5rem): Default reading text. Muted body uses Muted Ink.
- **Label** (700, 0.875rem, 1.25rem, 0.04em, uppercase): Eyebrow labels with a 6px status dot.
- **Button** (500, 1rem, 1.5rem, -0.02em): Primary and text actions. Secondary buttons use weight 450.

### Named Rules
**The 450 Body Rule.** Body copy stays at weight 450. Replacing it with 400 flattens the reading tone.

**The One Family Rule.** Do not add a serif, script, or second display face.

## Layout

Content sits in a centered column with a max width of 75rem (`max-w-300`) and horizontal padding of 24px, rising to 48px from the medium breakpoint. Page sections use 64px vertical padding, 96px from the medium breakpoint. The header is fixed, so the main column starts with 96px top padding, 112px from the medium breakpoint.

The spacing rhythm follows an 8px base: 8, 16, 24, 32, 48, 64, 96. Cards commonly use 24px padding, 32px from the medium breakpoint. Two-column layouts appear from the large breakpoint; project archives use a two-column grid from the medium breakpoint.

## Elevation & Depth

Most surfaces sit directly on the canvas. Two shadows exist.

### Shadow Vocabulary
- **Nav** (`0 4px 24px rgb(0 0 0 / 4%)`): Floating header pill.
- **Lift** (`0 24px 48px rgb(0 0 0 / 8%)`): Hero media, project cards, and gallery frames.

### Named Rules
**The Soft Halo Rule.** Elevation uses a wide, low-opacity shadow. Hard, tight drops are outside this system.

## Shapes

The radius scale skips the 8–12px middle. Controls use 20px (`--radius`, `--radius-sm` through `--radius-lg`). `--radius-xl` is 24px. Stadium frames, cards, and media use 40px. Navigation, fields, and availability chips use a full pill. Service and project portraits use a perfect circle.

Borders are 1px Border on quiet tiles, 1.5px Ink on buttons, and 1px Ink at 45% opacity on fields.

## Components

### Buttons
Ink primary, white outlined secondary, and underline-on-hover text actions. All three keep a 44px minimum height.

- **Primary:** Ink fill, Canvas text, 20px radius, 8px 24px padding, 1.5px Ink border. Hover opacity 0.92. Active scale 0.98. Disabled opacity 0.5.
- **Secondary:** Surface fill, Ink text, 20px radius, 1.5px Ink border, weight 450. Hover fill Sand. Active scale 0.98. Disabled opacity 0.5.
- **Text:** No fill. Hover underline with 4px offset.
- **Focus:** 2px Ink outline with 2px offset on links, buttons, and fields.

### Chips
Eyebrow labels are uppercase 14px / 700 / +4% tracking, preceded by a 6px circle. Arc is the default dot; Live and Soon color the availability marks. Project archive cards place that mark in a Surface pill.

### Cards / Containers
Project, experience, process, and contact cards use Lifted fill, 40px radius, and 24px padding. Archive project cards add the Lift shadow and a 16/10 image well on Sand. Service portraits are 224px circles, 256px from the medium breakpoint, cropped with `object-cover`.

### Inputs / Fields
Fields are full-width pills: Surface fill, 12px 20px padding, 44px minimum height, 1px Ink border at 45% opacity, no shadow. Invalid fields switch the border to Destructive. Labels are 14px / 500. Textareas keep the same field treatment with a 20px radius.

### Navigation
The header is a floating Surface pill, 80% opacity, with a light blur, Nav shadow, and 16px top offset (24px from the medium breakpoint). Desktop links are 16px / 500; the current section is Ink, others are Muted Ink. The contact action is a compact primary button. Below the medium breakpoint the pill collapses to portrait, menu, and a 48px circular menu button; the open menu is a full-screen Canvas overlay.

### Footer
The footer is an Ink band with Canvas text. Column headers are 12px / 700 / uppercase / +4% tracking at 60% white. Links are 14px / 450. A 1px white divider at 30% opacity separates the copyright row.

### Signature Component
Service portraits sit on circular Sand wells. On large screens a 1.5px Arc path draws between the three portrait centers. The orbit is hidden below the large breakpoint.

## Do's and Don'ts

### Do:
- **Do** use Canvas (`oklch(0.953 0.006 75)`) as the default page background.
- **Do** set headlines in Sofia Sans weight 500 with -0.02em tracking.
- **Do** keep body copy at weight 450.
- **Do** use 20px radius on primary and secondary buttons, and 40px radius on stadium cards and media.
- **Do** float the nav as a Surface pill below the top of the viewport.
- **Do** pair eyebrow labels with a 6px status dot.
- **Do** keep primary CTAs as Ink pills with Canvas text.

### Don't:
- **Don't** use white as the page background.
- **Don't** introduce a second typeface.
- **Don't** use Arc as a marketing-button fill.
- **Don't** round stadium media or cards at 8–16px.
- **Don't** drop hard, tight shadows; keep the Nav and Lift vocabulary.
- **Don't** use uppercase above the 14px eyebrow scale.
- **Don't** omit the eyebrow status dot.
