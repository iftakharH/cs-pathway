---
name: cs-pathway
description: A source-verified roadmap, tracker and cheatsheet library for CS students heading into 2027.
colors:
  bg: '#050505'
  surface: '#0d0d0c'
  surface-2: '#151513'
  ink: '#f4f1ea'
  muted: '#b7b1c4'
  faint: '#938da6'
  line: '#232322'
  line-strong: '#3b3b39'
  gold: '#f0d080'
  lilac: '#c9b8f0'
  peach: '#f0b8a0'
  periwinkle: '#b8c8f0'
  accent-soft: '#241f12'
  danger: '#ff8f7e'
typography:
  display:
    fontFamily: "Barlow Condensed, 'Arial Narrow', ui-sans-serif, Arial, sans-serif"
    fontSize: 'clamp(2.5rem, 5.2vw, 3.9rem)'
    fontWeight: 700
    lineHeight: 0.95
    letterSpacing: '0.005em'
  headline:
    fontFamily: "Barlow Condensed, 'Arial Narrow', ui-sans-serif, Arial, sans-serif"
    fontSize: '2.25rem'
    fontWeight: 700
    lineHeight: 1.04
    letterSpacing: '0.012em'
  title:
    fontFamily: "Barlow Condensed, 'Arial Narrow', ui-sans-serif, Arial, sans-serif"
    fontSize: '1.25rem'
    fontWeight: 700
    lineHeight: 1.05
  body:
    fontFamily: "Barlow, ui-sans-serif, system-ui, -apple-system, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif"
    fontSize: '1rem'
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Barlow Condensed, 'Arial Narrow', ui-sans-serif, Arial, sans-serif"
    fontSize: '0.8125rem'
    fontWeight: 600
    lineHeight: 1.4
    letterSpacing: '0.14em'
  mono:
    fontFamily: "ui-monospace, 'SF Mono', 'Cascadia Code', 'JetBrains Mono', Menlo, Consolas, monospace"
    fontSize: '0.75rem'
    fontWeight: 400
    lineHeight: 1.5
rounded:
  pill: '999px'
  panel: '1.5rem'
  control: '1rem'
spacing:
  xs: '0.5rem'
  sm: '0.75rem'
  md: '1.25rem'
  lg: '2rem'
  xl: '3.5rem'
components:
  button-primary:
    backgroundColor: '{colors.gold}'
    textColor: '{colors.bg}'
    rounded: '{rounded.pill}'
    padding: '0 1.5rem'
    height: '3.25rem'
    typography: '{typography.label}'
  button-primary-hover:
    backgroundColor: '#ffdd96'
    textColor: '{colors.bg}'
  button-secondary:
    backgroundColor: 'transparent'
    textColor: '{colors.ink}'
    rounded: '{rounded.pill}'
    padding: '0 1.25rem'
    height: '2.75rem'
  button-ghost:
    backgroundColor: 'transparent'
    textColor: '{colors.ink}'
    rounded: '{rounded.pill}'
  nav-pill-active:
    backgroundColor: '{colors.gold}'
    textColor: '{colors.bg}'
    rounded: '{rounded.pill}'
    padding: '0 1rem'
    height: '2.5rem'
  nav-pill:
    backgroundColor: 'transparent'
    textColor: '{colors.lilac}'
    rounded: '{rounded.pill}'
    padding: '0 1rem'
    height: '2.5rem'
  phase-pill-active:
    backgroundColor: '{colors.gold}'
    textColor: '{colors.bg}'
    rounded: '{rounded.pill}'
  panel:
    backgroundColor: '{colors.surface}'
    textColor: '{colors.ink}'
    rounded: '{rounded.panel}'
    padding: '1rem'
  input:
    backgroundColor: '{colors.surface}'
    textColor: '{colors.ink}'
    rounded: '{rounded.control}'
    padding: '0 0.75rem'
    height: '2.75rem'
---

# Design System: cs-pathway

## Overview

**Creative North Star: "The Elbow Console"**

The site is a black instrument panel that answers when you press it. Its structure comes from a
pill-cornered wall console: a pure black ground, a thick lilac elbow sweeping the top-left corner
as the only layout frame, flat pastel blocks for every control, and condensed uppercase lettering
that names each block. Nothing is painted as texture or shaded to pretend depth — the whole surface
is flat colour, and state changes are instant colour swaps.

The console is a structure, never fiction. The owner's standing rule applies everywhere: no jargon
and no invented codes — every label says what the learner needs to know or do, and every number is
a real product count (modules, hours, questions, sources). Reading stays central: body copy is
Barlow at 16px+ on #050505, muted ink holds 8:1 contrast, and long headings set in condensed
uppercase never touch running prose.

**Key Characteristics:**

- Pure black ground with hairline #232322 panels; depth comes from tone, never shadow.
- Flat pastel blocks — gold, lilac, peach, periwinkle — carry structure, not decoration.
- One giant elbowed corner frame on the home hero (a slim left-edge band on mobile).
- Condensed uppercase display and labels; sentence-case Barlow body; monospace for data only.
- Interactive by construction: phase pills, nav pills and chips are buttons that change state
  in place.
- Single committed world: no theme switch, no light mode, no third-party scripts.

## Colors

A committed four-bank pastel palette on black: gold is the action colour, lilac/peach/periwinkle
are structural banks, black is the field.

### Primary

- **Action Gold** (`#f0d080`): primary buttons, the active nav pill, the selected phase pill,
  links and numeric readouts. Always paired with black text (#050505), never white.
- **Deep Gold** (`#241f12`, accent-soft): soft container for warning-tone callouts.

### Secondary

- **Elbow Lilac** (`#c9b8f0`): the hero elbow, secondary links ("Browse cheatsheets"), inactive nav
  pill text, one phase pill, evidence "Observed data" badges, the startup-phase bank panel.
- **Shell Peach** (`#f0b8a0`): the first-phase pill tone when inactive, the phase readout line,
  "Needs re-check" and "In progress" states.
- **Rail Periwinkle** (`#b8c8f0`): the ML-engineer pill tone, "Official docs" badges, pillar markers.

### Neutral

- **Panel Black** (`#050505`): page ground, active pill text.
- **Panel Surface** (`#0d0d0c`): panels and cards.
- **Panel Raised** (`#151513`): inset wells, code blocks, secondary surfaces.
- **Chalk White** (`#f4f1ea`): body and heading ink.
- **Lilac Grey** (`#b7b1c4`): secondary copy, muted labels.
- **Faint Violet** (`#938da6`): timestamps, tertiary hints (6:1 on black).
- **Hairline** (`#232322`) and **Hairline Strong** (`#3b3b39`): borders and dividers.
- **Signal Coral** (`#ff8f7e`): destructive actions and errors only.

### Named Rules

**The Flat Pastel Rule.** Colour is applied as flat fills on black. No gradients, no glow, no
shadows, no colour-only state: a control's state is its fill and its text, swapped instantly.

**The Four Banks Rule.** Gold is reserved for the active segment and the primary action; lilac,
peach and periwinkle carry structure and grouping. Never put white text on a pastel fill — pastel
blocks take black ink.

**The Plain Labels Rule.** The console look never licenses console words. No invented codes, no
"system", "channel" or "routine" vocabulary, no fake readouts — only real labels a learner needs
and real numbers from the content manifest.

## Typography

**Display Font:** Barlow Condensed (self-hosted, weights 500-800; fallback 'Arial Narrow', sans)
**Body Font:** Barlow (self-hosted, weights 400-700; system sans fallback)
**Label/Mono Font:** system monospace stack for code and measurement only

**Character:** Industrial sign-painter caps over a plain, readable grotesque. The condensed face
gives the world its wall-panel voice; Barlow keeps long module pages comfortable to read.

### Hierarchy

- **Display** (700, `clamp(2.5rem, 5.2vw, 3.9rem)`, 0.95 line-height, uppercase): the home
  headline, split into white and gold clauses.
- **Headline** (700, 2.25rem down to 1.5rem, 1.04 line-height, uppercase): page titles and
  section headings.
- **Title** (700, 1.25rem, 1.05): card and panel headings, module rows.
- **Body** (400, 1rem, 1.6 line-height): paragraphs, max 65-75ch; module links and small copy at
  0.875rem.
- **Label** (600, 0.8125rem, 0.14em tracking, uppercase): buttons, nav pills, eyebrows, readouts.
- **Mono** (400, 0.75rem): code blocks, phase readout line, counts and timestamps.

### Named Rules

**The Condensed Shout Rule.** Headings, nav and buttons are condensed uppercase; body copy and
paragraphs are always sentence case in Barlow. Never set running text in uppercase condensed.

**The Real Numbers Rule.** Monospace and tabular numerals are used only for code, data readouts
and dates — never as a costume for "technical" decoration.

## Layout

- The page container is 78rem maximum with 1.25rem inline padding (2rem from 768px).
- The header is full-width (max 110rem) with 1.25rem padding (2.75rem from md), a lowercase
  `cs/pathway` wordmark, a row of pill nav segments from 1024px, a search pill and Sign in pill.
- The home hero is the console: from 1280px it is a two-column grid (1.15fr / 0.85fr) with a left
  offset of `clamp(24rem, 30vw, 27rem)` so the headline clears the lilac elbow; from 1024-1279px
  it is one column with 24rem left clearance; below 1024px a single column starting 1.75rem from
  the left edge, with the elbow reduced to a band along the left edge.
- The bottom readout row sits inside the 1440x900 first viewport: real counts left, plain hint right.
- Interior pages use the page header pattern: breadcrumb, title, lede, actions; then full-width
  panels or ruled rows. The path page reuses the same vertical pill explorer.
- Mobile keeps a fixed bottom navigation of five icon-plus-label items; content reserves bottom
  padding for it.
- Spacing rhythm: 1.25rem-2rem inside groups, 3.5rem between sections; more space above a heading
  than below.

## Elevation & Depth

There are no shadows anywhere in the system. Depth is tonal: `#050505` ground, `#0d0d0c` panels,
`#151513` inset wells, separated by 1px `#232322` hairlines. The header and mobile nav are solid
black, not translucent. The only large-scale depth cue is the lilac elbow drawn as a real border
band on the hero.

**The Flat-By-Default Rule.** Nothing floats, blurs or glows. If a thing needs to stand out, it
changes fill or weight — never a shadow or backdrop blur.

## Shapes

- Pill controls carry a full radius (999px): buttons, nav segments, phase pills, chips, badges.
- Panels and cards carry a soft panel radius (1.5rem); inputs and `rounded-sm` utilities resolve
  to 1rem so form controls sit between pill and panel.
- Phase letters sit in black capsule badges inside their pills.
- The elbow is a thick rounded border sweep: desktop 560x1080px box with 170px border and 220px
  radius (top-left corner only, right/bottom transparent); at 1024px it clears 24rem of content;
  below 1024px a 44px band with 100px radius hugging the left edge.
- The startup-phase section is a full lilac panel (1.75rem radius) with black ink and black pills.

## Components

### Buttons

- **Shape:** full pill (999px), uppercase Barlow Condensed 600, 0.1em tracking, min-height 44px
  (sm/md) to 52px (lg).
- **Primary:** gold fill, black text and icons; hover brightens to `#ffdd96`; active goes to
  `#fff0c9`; disabled drops to 50% opacity. On the lilac bank panel, a black pill with white text.
- **Secondary:** transparent fill with a 1px `#3b3b39` border and white text; hover swaps border
  and text to lilac; active fills `#151513`.
- **Ghost:** white text, `#151513` hover fill.
- **Danger:** coral fill with black text.
- **Focus:** 2px gold outline with 2px offset; transitions are instant (no easing).

### Phase pills (the signature explorer)

The home panel "The five phases" and the /path page share one vertical tablist of five pill
buttons, each with a black capsule letter badge, the phase name and its real module count.
Inactive tones: periwinkle, peach, lilac, periwinkle, and an outlined dark Startup pill; the
selected pill turns gold and follows arrow/Home/End keys (roving tabindex). Below the list, a
peach monospace readout line states the selected phase's modules, hours and done count, then
the detail panel shows the phase description, gate, leave-with proof, first three modules and
two links. Pressing a pill swaps all of it in place with no transition.

### Chips and badges

- Evidence badges are pastel pills with black text and an icon: lilac for Observed data,
  periwinkle for Official docs, gold for Forecast, outlined for Editorial; "Needs re-check" is a
  peach pill with a warning triangle.
- Source chips are small outlined pills showing a book icon and claim ID; hover turns gold.
- Tier badges are outlined condensed uppercase pills.

### Cards and containers

- **Corner style:** panel radius 1.5rem.
- **Background:** `#0d0d0c` on `#050505`; no shadows; 1px hairline border.
- **Internal padding:** 1rem-1.5rem; the three home pillars and trust panel use the panel with a
  40x6px pastel dash marker (peach, lilac, periwinkle) above their titles.
- Code blocks stay on the raised well; the home cheatsheet preview wraps a CodeBlock inside a panel.

### Inputs and fields

- Surface fill with 1px hairline border, 1rem radius, min-height 44px, placeholder in faint
  violet; hover strengthens the border; focus shows a 1px gold ring in addition to the global
  focus outline. Password fields keep the show/hide toggle (PasswordInput).

### Navigation

- Desktop: pill segments in a row; active route is a gold pill with black text, others are
  outlined with lilac text turning white on hover. Trust routes highlight the Trust pill.
- Mobile: fixed bottom bar with five icon-and-label items in condensed uppercase; active is gold.
- Footer: four columns of links under gold condensed headings, wordmark and non-commercial line
  left, owner/correction row at the bottom.

### Labs (AI coding track)

- Each lab is a `console-panel` with a condensed h2, a one-line summary and the readout line
  "Runs in this browser ? nothing is sent anywhere".
- Controls are pills: gold = selected or active, outlined = idle, peach = a weaker choice,
  lilac = a highlighted option. Rows are 1.5rem panels; no shadows or gradients.
- Monospace outputs (generated files, runbooks, diffs) sit in a raised `#151513` well with a
  1.5rem radius; every scrollable `<pre>` is focusable (`tabIndex=0`) with an aria-label.
- Copy actions confirm inline ("Copied") for 2 seconds; downloads use a Blob link.

### Sharing card

`public/og.png` (1200x630) is generated from `scripts/og-card.html` in the same world: black
ground, lilac elbow, condensed headline in white and gold, pastel phase pills, readout strip.

## Do's and Don'ts

### Do:

- **Do** keep the ground pure black (#050505) and let flat pastel fills carry every control.
- **Do** put black text on pastel fills; put gold on black for links, active states and counts.
- **Do** keep every number real and every label plain — no console fiction, no invented codes.
- **Do** use the pill radius for anything pressable and 1.5rem panels for grouping.
- **Do** keep state changes instant flat swaps; no easing, no entrance animation on controls.
- **Do** keep body copy in Barlow sentence case at 16px+ with muted ink at 8:1 contrast.
- **Do** use the elbow as the one frame on the hero (left band on mobile); never add more frames.
- **Do** keep condensed uppercase for headings, nav, buttons and labels only.

### Don't:

- **Don't** add gradients, glows, shadows, glass or backdrop blur — the world is flat.
- **Don't** use white text on lilac, peach, periwinkle or gold fills (contrast fails).
- **Don't** put a kicker or eyebrow label above a heading; the heading carries its own weight.
- **Don't** use gold for large fills: gold is the active segment or primary action only.
- **Don't** set paragraphs in Barlow Condensed or all caps.
- **Don't** bring back a light theme; the world is one committed dark surface (print stays white).
- **Don't** invent technical-sounding labels, codes or "system" words to dress the console.
