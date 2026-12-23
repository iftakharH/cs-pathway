# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Primary: CS students heading into 2027 — university students and self-taught learners picking a
practical software/AI skill path, studying a few hours a week alongside coursework, and needing
proof of ability they can show. Secondary (confirmed by usage, not the original brief): self-taught
career switchers using the same path.

## Product Purpose

cs-pathway turns "collecting tutorials" into "proving you can build": a five-phase roadmap
(Foundations → Full-stack → AI engineer → ML engineer → Startup), 31 modules with sourced quiz
questions, 109 cheatsheets whose runnable snippets execute in CI, and a rubric-scored proof
project per module. Beside the five phases sits the **AI coding engine** track (/ai-coding): six
modules on working with coding agents (the loop, the six-file harness, harness choice,
orchestration, review, a run-record proof) with five deterministic browser labs. A placement
check sets the starting phase; a planner turns weekly hours into a schedule; a spaced review
queue resurfaces missed questions. Success = a learner finishing
modules with real, verifiable proof (repo + demo + self-assessment).

## Positioning

Every factual claim carries a primary source and a review date, and every runnable cheatsheet
snippet is executed against an expected output in CI. A neighbouring roadmap site could copy the
module list; it could not truthfully copy the evidence chain (claims + sources + executed
snippets + public verification pages) or the proof-rubric workflow.

## Operating Context

- Read on laptop and phone; long reading sessions for modules; quick lookup sessions for
  cheatsheets; print use for cheatsheets (print stylesheet exists).
- Accounts are optional: guests work in localStorage; signing in syncs to Neon Postgres with
  merge-on-conflict and deletion tombstones.
- Interactions: placement quiz, plan sliders, module quizzes, proof submission (repo/demo/rubric),
  copy-to-clipboard study briefs, pins, notes, weekly review, spaced-review answering.
- Free, non-commercial: no ads, no payments, no third-party scripts. Aggregate first-party page
  counts only (no cookies/IP storage).
- Deployed on Vercel Hobby at cs-pathway.vercel.app; one Express function; static per-route HTML
  shells.

## Capabilities and Constraints

- Constraints: Vercel Hobby non-commercial; Neon Free; zero cost; no email marketing; password
  reset via Brevo free tier (configured); OAuth wired but disabled until credentials exist.
- Content rules: no invented statistics/quotes; forecasts labelled; hype words rejected by build;
  every fact needs a source; UTC dates on stamps.
- Explicitly undecided product facts: none currently blocking design work.

## Brand Commitments

- **Design bar (owner, 23 Dec 2026):** award-calibre (Awwwards-type) craft; the site is a reading
  product first, so readability stays central; mechanics themselves should be interactive (the
  visitor acts and it responds), never a themed costume over a generic homepage; modern 2027 feel,
  not retro; committed colour and type — no beige, no timid palettes.

- **No jargon (owner, 23 Dec 2026):** no console fiction, invented codes or decorative labels
  anywhere; every label says what the learner needs to know or do, and useful detail with
  references to explore comes first.

- **2027 launch (owner, 23 Dec 2026):** everything stays current for the 2027 launch — run
  check:stale and check:versions before shipping; no copy or stamp may read as outdated.

- Name: **cs-pathway**, wordmark rendered as `cs`/`/``pathway` (slash in accent colour).
- Voice: honest, evidence-first, never promises jobs, salaries, funding or admission; says what is
  uncertain. Controls name their action ("Save this browser to account").
- Owner: Iftakhar Hossain (single-author, non-commercial). Code MIT, original content
  CC BY-NC-SA 4.0.

## Evidence on Hand

- 31 path modules + 6 AI-coding modules / 109 cheatsheets / 185 sourced questions / 15 claims /
  13 primary sources / 7 verified harness records — all in `/content` YAML, public.
- `/verification` audit trail; executed-snippet results in CI; Lighthouse 93-100 mobile,
  Accessibility 100 on audited routes.
- No testimonials, user counts or outcome statistics exist yet; nothing of the kind may be
  fabricated. `/stats` aggregate page counts are the only usage signal.

## Product Principles

1. Evidence over vibes: every claim traceable; uncertainty shown, never hidden.
2. Proof over consumption: a phase advances by submitted proof, not by pages read.
3. Guest-first: the public library works with no account and survives a cold database.
4. Calm honesty in copy; the interface states limits and next actions plainly.
5. Free and quiet: no growth tricks, no tracking, no dark patterns.

## Accessibility & Inclusion

- axe: 0 serious/critical on 26 routes in light and dark; keyboard focus visible; 44px touch
  targets; text+icon evidence labels (never colour alone); reduced-motion respected.
- English-only today; reading-level aimed at students, plain-language errors.
