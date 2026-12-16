---
name: julian.pro
description: Personal site of Julian Köhn as a wayfinding system (Leitsystem): signs, arrows, targets, one line.
colors:
  signal: "#ffc800"
  ink: "#111418"
  paper: "#ffffff"
  slate: "#4f5864"
  rule: "#e3e6ea"
  wash: "#f3f4f6"
typography:
  display:
    fontFamily: "Atkinson Hyperlegible Next Variable, Atkinson Hyperlegible Next, system-ui, sans-serif"
    fontSize: "clamp(3.25rem, 10vw, 6rem)"
    fontWeight: 800
    lineHeight: 0.92
    letterSpacing: "-0.04em"
  headline:
    fontFamily: "Atkinson Hyperlegible Next Variable, Atkinson Hyperlegible Next, system-ui, sans-serif"
    fontSize: "clamp(2rem, 4.5vw, 3.25rem)"
    fontWeight: 800
    lineHeight: 1.05
    letterSpacing: "-0.03em"
  title:
    fontFamily: "Atkinson Hyperlegible Next Variable, Atkinson Hyperlegible Next, system-ui, sans-serif"
    fontSize: "clamp(1.25rem, 2.2vw, 1.625rem)"
    fontWeight: 800
    lineHeight: 1.25
    letterSpacing: "-0.015em"
  lead:
    fontFamily: "Atkinson Hyperlegible Next Variable, Atkinson Hyperlegible Next, system-ui, sans-serif"
    fontSize: "clamp(1.125rem, 1.8vw, 1.375rem)"
    fontWeight: 400
    lineHeight: 1.45
  body:
    fontFamily: "Atkinson Hyperlegible Next Variable, Atkinson Hyperlegible Next, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.6
    fontFeature: "\"kern\", \"liga\""
  body-reading:
    fontFamily: "Atkinson Hyperlegible Next Variable, Atkinson Hyperlegible Next, system-ui, sans-serif"
    fontSize: "1.1875rem"
    fontWeight: 400
    lineHeight: 1.7
  label:
    fontFamily: "Atkinson Hyperlegible Next Variable, Atkinson Hyperlegible Next, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 700
    lineHeight: 1.1
  meta:
    fontFamily: "Atkinson Hyperlegible Next Variable, Atkinson Hyperlegible Next, system-ui, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 700
    lineHeight: 1.3
    fontFeature: "\"tnum\""
  code:
    fontFamily: "ui-monospace, SFMono-Regular, Menlo, Consolas, monospace"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.6
rounded:
  tag: "4px"
  sign: "6px"
  node: "999px"
spacing:
  gutter: "clamp(1rem, 4vw, 3rem)"
  container: "78rem"
  measure: "46rem"
  row: "1rem"
  section: "6rem"
  section-lg: "8rem"
components:
  sign-signal:
    backgroundColor: "{colors.signal}"
    textColor: "{colors.ink}"
    rounded: "{rounded.sign}"
    padding: "48px 40px"
  target:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.sign}"
    padding: "8px 14px"
    height: "44px"
  target-hover:
    backgroundColor: "{colors.signal}"
    textColor: "{colors.ink}"
  target-current:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
  target-on-signal:
    backgroundColor: "{colors.signal}"
    textColor: "{colors.ink}"
    rounded: "{rounded.sign}"
    padding: "6px 12px"
    height: "40px"
  target-on-signal-hover:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.signal}"
  board-row:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    typography: "{typography.title}"
    padding: "16px 12px"
  board-row-hover:
    backgroundColor: "{colors.signal}"
    textColor: "{colors.ink}"
  here-tag:
    backgroundColor: "{colors.signal}"
    textColor: "{colors.ink}"
    typography: "{typography.meta}"
    rounded: "{rounded.tag}"
    padding: "5px 10px"
  skip-link:
    backgroundColor: "{colors.signal}"
    textColor: "{colors.ink}"
    rounded: "{rounded.sign}"
    padding: "12px 16px"
---

# Design System: julian.pro

Site copy is German (`lang="de"`); English articles keep `lang="en"` and carry an `EN` tag. Component names in code are German (Schild, Ziel, Tafel, Strecke); this document uses them alongside English.

## Overview

**Creative North Star: "Leitsystem"**

The site is a wayfinding system in the Otl Aicher tradition: airport and railway signage, Munich 1972. Giving direction is Julian's work, so every page is a sign installation. A white ground, ink for everything structural, and one signal yellow that marks the single thing to look at: the page's main sign, or the target under the pointer, the keyboard focus or the current position. Arrows are the only ornament.

Density is low and the scale is large. Hierarchy comes from size and weight in a single typeface, from heavy ink rules and from the one yellow field, never from colour variety, shadow or imagery. Legibility for low-vision readers is the reason the typeface was chosen and the reason the palette is so narrow: WCAG 2.2 AA is the floor on every page.

The world rejects the category layout of a developer portfolio (portrait right, headline left, card grid below) and the dark dev-portfolio look.

**Key Characteristics:**
- White ground, ink structure, one signal yellow per view at rest.
- Outline targets at rest, filled when active.
- Ruled boards (Wegweiser-Tafel) instead of cards.
- Filled pictograms on a 24-unit grid with 45° diagonals.
- One typeface, Atkinson Hyperlegible Next, weights 400/700/800.
- Motion only where it carries meaning; static under reduced motion.

## Colors

A signage palette: paper, ink and a single enamel yellow, with two greys for secondary text and hairlines.

### Primary
- **Signal Yellow** (`signal`): the one main sign per page (the name sign on `/`, the page sign elsewhere), and the state colour for hover, focus and the current position ("Sie sind hier", the current route station). Also text selection and the skip link. Ink sits on it (about 12:1).

### Neutral
- **Ink** (`ink`): all text, all rules (2px and 3px), sign outlines, pictograms, the route line, the focus outline, and the fill of the current page's nav target.
- **Paper** (`paper`): the ground. Also the fill of resting targets.
- **Slate** (`slate`): secondary text, board meta columns, route-line years, footer base line. 7.0:1 on paper, about 6.7:1 on wash. On hover/focus of a board row, slate turns to ink.
- **Hairline** (`rule`): light dividers only: article `hr`, table body rows, inline-code border, the footer base rule. Never for structure that must be seen.
- **Wash** (`wash`): the background band behind the route line (Strecke) and code surfaces. The only tinted surface.

### Named Rules
**The One Field Rule.** At rest, one yellow sign per page. Every other yellow is a response: hover, focus, selection, or the current position. If a second yellow panel appears on a page at rest, something is wrong.

**The Brand Mark Exception.** The logo is the name itself as a yellow sign: "Julian Köhn" in Atkinson Hyperlegible Next 800, converted to outlines, ink on yellow (`src/components/logo.astro`, `public/brand/julian-koehn-wordmark.svg`). It appears in the header at 40px and in the footer at 26px height. The favicon (`public/favicon.svg`, `public/brand/julian-koehn-k.svg`) is the K from the same font on the same plate. It is the only resting yellow besides the main sign. `julian-koehn-wordmark-ink.svg` (yellow on ink) is the alternate for dark contexts.

## Typography

**Display Font:** Atkinson Hyperlegible Next Variable (with system-ui, sans-serif)
**Body Font:** the same family
**Label/Mono Font:** ui-monospace stack, code only

**Character:** one hyperlegible grotesque doing every job. Distinct letterforms (slashed zero, open shapes) serve low-vision readers; heavy 800 weight with tight tracking makes the signs; 400 body keeps reading calm. Loaded via `@fontsource-variable/atkinson-hyperlegible-next`, roman and italic.

### Hierarchy
- **Display** (800, clamp 3.25–6rem, 0.92, -0.04em): the name on the home sign. Page signs use clamp(2.75rem, 8vw, 6rem) / 0.95; long titles (articles, cases) step down to clamp(2rem, 5vw, 3.75rem), max 22ch.
- **Headline** (800, clamp 2–3.25rem, -0.03em): section headings. The home statement heading runs larger (clamp 2.5–4.75rem, max 14ch).
- **Title** (800, clamp 1.25–1.625rem): board row labels, route station names (clamp 1.375–1.75rem), principle titles (1.375rem). Post titles in the board are 700 at 1.1875/1.3125rem.
- **Lead** (400, clamp 1.125–1.375rem, 1.45): the sentence inside a sign, max 44–52ch.
- **Body** (400, 1.0625rem, 1.6): UI text. Base headings are 800, line-height 1.05, -0.02em, balanced.
- **Body reading** (400, 1.1875rem, 1.7): article, case and legal prose in `.prose-jk`, measure 46rem (about 80 characters). Prose h2 1.875rem with a 3px ink rule above, h3 1.375rem, h4 1.125rem.
- **Label** (700, about 1rem, 1.1): target and button text.
- **Meta** (700 or 400, 0.9375rem): dates, reading times, counts, topics.

### Named Rules
**The Size Is Meaning Rule.** Importance is carried by size and weight, not by colour or case. No uppercase labels, no letter-spaced eyebrows.

**The Tabular Column Rule.** Tabular figures (`tnum`) belong to aligned numeric columns: post dates, reading times, route-line years.

## Layout

A single centred container (`spacing.container`, side padding `spacing.gutter`). The home first viewport stacks the yellow sign directly on the direction board, so both read as one installation. Sections are separated by generous vertical space (6rem, 8rem from 640px) and by full-bleed 3px ink rules where a band changes (the wash band of the Strecke, the footer).

Grids are content-driven CSS grid, not card grids. Board rows reflow: on mobile, icon plus stacked label, text and meta; from 768px, one line of icon / label (12–14rem) / text / meta / arrow. The post board puts date and time on one line above the title on mobile and in columns from 640px. Nav targets form a 2-column grid on mobile and a row from 640px. Breakpoints are Tailwind's 640 / 768 / 1024px.

Reading pages hold prose to the 46rem measure.

## Elevation & Depth

Flat. There are no elevation shadows. Depth is replaced by rules and fills: a 3px ink rule opens a board or section, 2px ink rules separate rows, and state is shown by filling with yellow or ink. The one `box-shadow` in the build is a zero-offset double ring (paper 4px, ink 8px) around the current route station, drawing an interchange node, not a lift.

### Named Rules
**The Enamel Rule.** Signs are flat enamel panels. Nothing floats, nothing casts a shadow.

## Shapes

Small, consistent corners: 6px on signs, targets, the skip link, code blocks and prose images; 4px on small tags (EN tag, "Sie sind hier", inline code); full round only for route-line stops. Board rows and sections are square. Outlines are 2px ink (`--border-sign`); structural rules are 3px.

Pictograms are filled shapes on a 24-unit grid, diagonals at 45°, arrowheads at 90°, in `currentColor`, always `aria-hidden` with the meaning in adjacent text. The logo does not use pictogram grammar: it is set type, so it reads as a name, not as a sign to follow.

## Components

### Targets (Ziele)
The site's buttons and links-as-signs. Outline at rest, filled when active.
- **Shape:** 6px corners, 2px ink outline, min-height 2.75rem (44px).
- **Rest:** paper fill, ink text, 700 weight, optional 18–20px pictogram.
- **Hover:** fills signal yellow (160ms, `--ease-out`).
- **Current page** (`aria-current="page"`): ink fill, paper text; hover does not change it.
- **On the yellow sign:** transparent fill, 2.5rem high; hover fills ink with yellow text.
- **Topic variant:** 2.5rem high, 0.9375rem, count at 400 weight.

### Signs (Schilder)
- **Signal sign:** the one yellow panel per page, 6px corners, padding scaling from 1.25rem/2rem to 3.5rem. Carries the h1, a lead, optional 64px pictogram and on `/` a 176px diagonal arrow.
- **Outline sign** (`.sign`): 2px ink outline, 6px corners, paper fill, for secondary panels (About, tooling).

### Direction board (Wegweiser-Tafel)
The signature component. A list opened by a 3px ink rule, rows separated by 2px ink rules. Each row is one link: pictogram, label, explanation, meta, arrow. Hover and focus fill the whole row yellow and turn slate meta to ink; the arrow advances 0.3rem (diagonal arrows move up and right) over 220ms. Focus uses the 3px ink outline inset by 3px. The post board is the same component with date / title / topics / reading time.

### Route line (Strecke)
The career as a timetable line: years right-aligned in a tabular column, an 8px ink line, 1.75rem stops with a 6px ink ring, station names at 800. The current station (`aria-current="step"`) has a yellow node with the interchange ring and a yellow "Sie sind hier" tag. Sub-items are marked by short 4px ink branch ticks. The line draws once, segment by segment (260ms linear each), only when motion is allowed, the browser is not automated (`navigator.webdriver`), and the route starts below the fold. Otherwise it renders complete.

### Navigation
The wordmark sign on the left, targets with pictograms on the right. Footer: a 3px ink rule, "Eine E-Mail genügt." at headline scale, columns of underline-on-hover links that also fill yellow.

### FAQ
Native `details` between ink rules; summary fills yellow on hover; a 3px plus mark rotates to a minus (200ms).

### Reading prose
Links underlined 2px in ink, filled yellow on hover; external links carry a masked diagonal-arrow pictogram. Square list markers in ink. Code blocks on paper with a 2px ink outline, highlighted by the own Shiki theme `src/styles/code-theme.json`: ink text, keywords purple bold, strings green, numbers magenta, functions and keys blue, types brown, comments slate italic; every colour at least 7:1 on white. Tables ruled, header with a 2px ink rule.

### Client logos
All logos are set in ink through a CSS mask, so third-party colours never enter the palette.

### Focus
Global: 3px solid ink outline, 3px offset, 2px corner. Visible on every interactive element, including on yellow.

## Do's and Don'ts

### Do:
- **Do** keep one yellow sign per page at rest; let yellow answer hover, focus and "you are here".
- **Do** build lists of destinations as ruled boards (3px top, 2px row rules) whose rows fill yellow on hover and focus.
- **Do** draw new pictograms filled on the 24 grid with 45° diagonals and 90° arrowheads, `aria-hidden`, with text beside them.
- **Do** use outline targets at rest, ink-filled for the current page.
- **Do** keep the 3px ink focus outline on every interactive element.
- **Do** hold reading text to the 46rem measure at 1.1875rem / 1.7.
- **Do** gate motion on `prefers-reduced-motion: no-preference` and render the finished state by default.

### Don't:
- **Don't** add a second typeface, uppercase eyebrows or letter-spaced kickers.
- **Don't** use shadows for elevation or cards with rounded shadows; depth is rules and fills.
- **Don't** introduce colours beyond the six tokens; third-party logos go through the ink mask.
- **Don't** use yellow for decoration, borders or text on white; yellow on white fails non-text contrast.
- **Don't** use text glyphs (→, ↗) or icon fonts in place of the pictogram set.
- **Don't** convey meaning through colour or motion alone.
