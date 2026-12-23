# cs-pathway

A source-verified roadmap, tracker and cheatsheet library for **CS students heading into 2027**.

Tell it your level and weekly hours. Get a step-by-step path, cheatsheets tested in CI and a
proof project at the end of every phase — with a source behind every claim.

- **Free and non-commercial.** No ads, no payments, no paid tiers, no sponsorships.
- **Public content needs no account.** Sign in only to sync progress across browsers.
- **Sourced, not vibes.** Every factual claim has a primary source, an evidence kind and a
  review date. A claim past its review date says “Needs re-check”.
- **Tested snippets.** 27 runnable snippets execute in CI against declared expected output.
- **Quiet by design.** No third-party scripts, no tracking cookies, no external fonts. Only
  first-party aggregate page counts (UTC day + path + count, no IP or user id).

Live: <https://cs-pathway.vercel.app> · Launch kit: [`docs/launch.md`](docs/launch.md) ·
Session log: [`docs/activity-log.md`](docs/activity-log.md)

![cs-pathway home page](docs/screenshots/home.png)

## What is in the build

| Area                | Count                                    |
| ------------------- | ---------------------------------------- |
| Phases              | 5 (F, 1, 2, 3, S)                        |
| AI coding track     | 6 modules, 5 browser labs, 1 run-record proof |
| Modules             | 31                                       |
| Quiz questions      | 185 (155 path + 30 AI coding), each sourced |
| Cheatsheets         | 109                                      |
| Executable snippets | 27                                       |
| Claims              | 15                                       |
| Sources             | 13 (all primary)                         |
| Harnesses verified  | 7                                        |
| Playbook entries    | 4                                        |
| Startup tools       | 8                                        |
| Database tables     | 15 (4 auth + 10 app + 1 aggregate views) |

## Features

### A path with proof at every step

- **Placement check** (`/start`): five scenario questions and a self-rating give a starting phase.
- **Weekly plan** (`/plan`): hours per week become a week-by-week schedule that recalculates when
  you finish or skip a module. Export it as an `.ics` calendar file for any calendar app.
- **Modules** (`/module/:id`): objectives, free/official resources, related cheatsheets, five
  sourced quiz questions, a rubric-scored proof project and a note editor.
- **Dashboard** (`/dashboard`): next module, weekly plan, evidence counts and the next proof.
- **Spaced review** (`/review`): missed quiz questions return tomorrow and move out on success.

### A cheatsheet library you can trust

- **109 entries** (`/cheatsheets`) with use case, tags, version stamp and source.
- Copy a snippet, print a page, pin an entry (`/pins`) or copy a **study brief for an agent**.
- Every runnable snippet is executed with Node, Python or PGlite; every other snippet is marked
  “checked against docs, not executed” with the exact source.
- Weekly checks cover links, stale claims and tool versions (`check:links`, `check:stale`,
  `check:versions`).

### AI coding engine

![AI coding engine hub](docs/screenshots/ai-coding.png)

- **`/ai-coding`**: six modules beside the five-phase path, each with sourced quiz questions,
  official resources, a proof and a lab you operate in the browser.
- **The six-file harness** (module 2): AGENTS.md, ARCHITECTURE.md, docs/PLANS.md,
  docs/RELIABILITY.md, docs/SECURITY.md and docs/QUALITY_SCORE.md with shared frontmatter. The
  builder turns your project facts into all six documents with TODO prompts; copy or download
  each file.
- **Four more labs**: Loop stepper (scripted agent session), Harness picker over the verified
  records, Orchestration planner (roles, iteration caps, human gates, runbook and run-record
  template) and Diff triage (four scripted diffs with signals and scoring). All deterministic,
  local, no network or model keys; state lives in the browser and syncs with your account.
- **Run-record proof** (module 6): ship one small feature through the loop and submit the record.

### Career, not just courses

![Career page](docs/screenshots/career.png)

- **`/career`** turns saved proofs into a copy-ready Markdown portfolio block (repo, demo,
  rubric scores, your notes), outlines an interview story with five prompts and keeps a
  job-search checklist in your synced progress.
- No job, salary or interview promises. It is a checklist and a writing tool, not a placement
  service.

### Accounts that stay optional

- **Better Auth 1.7.18** with the Drizzle adapter on **Neon Postgres**.
- Email + password (scrypt hashes, database sessions, rate limits, origin/CSRF checks), plus
  Google and GitHub when their client IDs are configured.
- Password change on `/account`; **password reset by email** switches on when a free sender
  (Brevo or Resend) is configured. See [`docs/email-setup.md`](docs/email-setup.md).
- Guests keep progress in `localStorage`. On first sign-in the banner offers **Merge with
  account** (newest version of each record, both histories kept) or one-copy choices.
- Notes and pins carry **deletion tombstones**, and synced browsers reconcile on every load, so
  a deletion on one device beats an older copy on another.
- Save state works with or without a weekly plan; `profile` is an anchor row with nullable plan
  fields. Export JSON and delete the whole account from `/account`.
- Storage caps: notes 5,000 characters each and 200 KB per account; tool state 100 KB each;
  activity trimmed to 200 records.

### Trust and verification

- **`/verification`** lists every claim, source, harness check and tool version stamp with dates.
- **`/methodology`** explains evidence labels, review windows and what the build rejects.
- **`/claims`** and **`/sources`** expose every statement and primary source record.
- **`/harnesses`** compares seven coding-agent harnesses against vendor docs.

### Built for agents too

- **`/for-agents`** has bounded prompts for planning, quizzing, reviewing a proof and checking a
  claim. Every module and cheatsheet has a **copy study brief** button.
- Build generates **`/llms.txt`** (short index), **`/llms-full.txt`** (all modules and
  cheatsheets) and **`/sitemap.xml`**.

### Privacy-friendly measurement

- **`/stats`** shows first-party aggregate page counts: views today (UTC), 7 days, 30 days and
  all time, plus the most visited public pages (paths under 3 views are hidden).
- `page_view_daily` stores only UTC date, path and count. No cookies, IP addresses, fingerprints,
  user ids or per-visit rows. Automated browsers and account/reset pages are not counted.
- `POST /api/views` validates against known routes; `GET /api/stats` is cached for 60 seconds.
  The privacy page (`/privacy`) and `AGENTS.md` document the limits.

### Search-ready and shareable

- Every route gets its own static HTML shell at build time with title, description, canonical,
  robots and Open Graph/Twitter tags (`scripts/build-meta.ts`). Private pages are `noindex`.
- One 1200x630 social card (`public/og.png`, source `scripts/og-card.html`, rebuild with
  `npm run og`).
- `cleanUrls` serves `/module/f-git` from `dist/module/f-git.html`; `dist/404.html` renders the
  in-app not-found page. Client navigation updates the head via `src/lib/usePageMeta.ts`.

## Quick start

Requires **Node 22+** and **Python 3.11+** (Python is only used for `npm run test:snippets`).

```bash
npm ci
npm run dev
```

Open `http://localhost:5173`. Vite proxies `/api` to the local API on port 3101. If another
project already uses 5173, Vite picks the next port; local trusted origins include 5173, 5174
and 4173, so keep the port in that set when testing sign-in.

Public pages need no environment variables. Accounts need `.env.local` copied from
`.env.example` plus one `npm run db:migrate`. Database migrations use the unpooled URL; the app
uses the pooled URL.

## Screenshots

| Module with proof workflow                  | Weekly plan and calendar export         |
| ------------------------------------------- | --------------------------------------- |
| ![Module page](docs/screenshots/module.png) | ![Plan page](docs/screenshots/plan.png) |

| AI coding engine hub                            | Six-file harness builder                                  |
| ----------------------------------------------- | --------------------------------------------------------- |
| ![AI coding hub](docs/screenshots/ai-coding.png) | ![Six-file builder](docs/screenshots/ai-coding-builder.png) |

## Architecture

```
Browser (React 19 + Vite 8 + React Router 7 + Tailwind 4, strict TypeScript)
   │  static content from YAML at build time; localStorage guest state
   │  /api/*  →  Vercel rewrite  →  api/index.ts (one Express 5 function)
   ▼
Express app
   ├─ /api/auth/*   Better Auth 1.7.18 (Drizzle adapter, sessions in Postgres)
   ├─ /api/state    authenticated sync (GET, PUT, summary) + export/delete
   ├─ /api/config   which auth/email options this deployment has
   ├─ /api/views    aggregate page count upsert (public, no PII)
   ├─ /api/stats    cached aggregate totals + top pages
   └─ /api/health
   ▼
Neon Postgres (pooled DATABASE_URL; migrations use unpooled URL)
   ├─ auth tables: user, session, account, verification
   ├─ app tables: profile, module_progress, quiz_attempt, proof_submission,
   │  note, cheat_pin, flashcard_state, tool_state, activity, weekly_review
   └─ page_view_daily (day, path, count)
```

- One Vercel function (`api/index.ts`) fits the Hobby limit of 12 functions; `vercel.json`
  rewrites `/api/(.*)` to `/api?__path=$1` and `server/app.ts` restores the path.
- Content lives in YAML under `/content`; `scripts/build-content.ts` validates and writes typed
  modules to `src/content/generated/` (never edit generated files by hand).
- `scripts/build-meta.ts` runs after `vite build` and writes per-route HTML shells plus
  `404.html` using metadata from `src/lib/route-meta.ts`.
- Email uses plain `fetch` to Brevo or Resend — no SDK dependency.

## Project structure

```
content/              YAML content: site, phases, sources, claims, modules, cheatsheets,
                      playbook, harnesses, glossary, trends; content/LICENSE
docs/                 oauth-setup, email-setup, launch kit, maintenance, activity-log, screenshots
drizzle/              SQL migrations and snapshots
scripts/              build-content, build-meta, build-og, validate, test-snippets,
                      check-links, check-stale, check-versions, test-auth
server/               Express app, auth, email, state store/schema, views/stats, db/env
api/index.ts          Vercel function entry
src/pages/            one file per route, lazy-loaded
src/components/       shared UI, layout, sync bridge, quiz, proof workflow, search
src/lib/              store, planner, ics, route-meta, usePageMeta, useAuthConfig, api, content
src/content/          Zod schemas + generated typed content
tests/                Vitest unit/UI tests and Playwright e2e (journeys + axe)
public/               fonts, favicon, og.png, robots.txt, generated sitemap/llms files
```

## Commands

| Command                  | What it does                                                             |
| ------------------------ | ------------------------------------------------------------------------ |
| `npm run dev`            | Build content, start API on 3101 and Vite web app                        |
| `npm run content`        | Validate YAML and generate typed content + sitemap + llms.txt files      |
| `npm run validate`       | Full content and trust rules; fails on unsourced claims or banned copy   |
| `npm run lint`           | ESLint including React hooks rules                                       |
| `npm run typecheck`      | `tsc --noEmit`, strict                                                   |
| `npm test`               | Vitest unit and UI tests                                                 |
| `npm run test:snippets`  | Execute every runnable snippet and compare expected output               |
| `npm run build`          | Validate, generate, typecheck, `vite build`, then write meta HTML shells |
| `npm run og`             | Re-render `public/og.png` from `scripts/og-card.html` (needs Chromium)   |
| `npm run verify`         | validate + lint + typecheck + test + snippets + build                    |
| `npm run e2e`            | Playwright: guest, account, phase, agent, career journeys + axe scans    |
| `npm run test:auth`      | Account, authorization, tombstone and views/stats tests against Neon     |
| `npm run test:reset`     | Email-reset flow: request link, consume token, sign in with new password |
| `npm run check:links`    | Fetch every source, resource and quiz URL                                |
| `npm run check:stale`    | Fail when a claim is past `reviewAfter`                                  |
| `npm run check:versions` | Compare tool stamps with registries                                      |
| `npm run db:generate`    | Generate a Drizzle migration from schema changes                         |
| `npm run db:migrate`     | Apply migrations to the unpooled database URL                            |

## Environment variables

Names only; values never belong in git. See `.env.example`.

| Name                    | Required | Purpose                                                   |
| ----------------------- | -------- | --------------------------------------------------------- |
| `DATABASE_URL`          | Yes      | Neon pooled connection string used by the API             |
| `DATABASE_URL_UNPOOLED` | Migrate  | Direct connection for `drizzle-kit migrate`               |
| `BETTER_AUTH_SECRET`    | Yes      | Random string, at least 32 characters                     |
| `BETTER_AUTH_URL`       | Yes      | Public origin, e.g. `https://cs-pathway.vercel.app`       |
| `GOOGLE_CLIENT_ID`      | Optional | Google OAuth client id (shows button when both set)       |
| `GOOGLE_CLIENT_SECRET`  | Optional | Google OAuth client secret                                |
| `GITHUB_CLIENT_ID`      | Optional | GitHub OAuth client id                                    |
| `GITHUB_CLIENT_SECRET`  | Optional | GitHub OAuth client secret                                |
| `EMAIL_FROM`            | Optional | `cs-pathway <you@example.com>` for password reset         |
| `BREVO_API_KEY`         | Optional | Brevo transactional key (recommended while on vercel.app) |
| `RESEND_API_KEY`        | Optional | Resend key (requires a verified sending domain)           |

OAuth setup: [`docs/oauth-setup.md`](docs/oauth-setup.md). Email reset:
[`docs/email-setup.md`](docs/email-setup.md).

## Content rules

All enforced by `npm run validate`:

- Every factual claim is a record with at least one primary source, or two independent
  secondary sources. Community sources never stand alone.
- Forecasts name the forecaster and state what would prove them wrong.
- A claim past `reviewAfter` renders “Needs re-check” and stays visible.
- No invented statistics, quotes, salaries, funding amounts or dates. No hype phrases.
- Snippets marked `runnable: true` must pass `npm run test:snippets`.
- Tool stamps move only after re-reading the official docs and re-running any snippets. Dates in
  content use UTC (`verifiedAt`, `verifiedOn`). `TS_TSC=/path/to/tsc` lets you execute TypeScript
  snippets with a different compiler version without changing the dev toolchain.
- Startup funding content uses worldwide sources and figures only.

To add a route: add the page + `src/App.tsx` entry, add metadata to `STATIC_ROUTE_META` in
`src/lib/route-meta.ts` (use `noindex: true` for private pages), add it to the sitemap list in
`scripts/build-content.ts` if public, and add it to `tests/e2e/accessibility.spec.ts`.

## Accounts and privacy

- Auth: Better Auth 1.7.18, email + password; optional Google/GitHub OAuth; password change is
  on `/account`; reset email uses a single-use token valid for one hour and revokes other
  sessions.
- Sync: authenticated endpoints never accept a `userId` from the client. Merge keeps the newer
  record per key; notes and pins carry tombstones so deletions propagate. Account deletion
  removes every attached row in the same request.
- Privacy: `/privacy` lists every stored record, the aggregate page counts and what is not
  collected. No third-party scripts, tracking cookies or external fonts. Only the session
  cookie is set.

## Deploy to Vercel Hobby

The project is already linked to a Vercel Hobby project (non-commercial personal use only).

1. Push to `main` (or open a PR for a preview deployment). Build command: `npm run build`.
2. Set the environment variables above in Vercel for Production (and Preview if you want
   accounts there). `BETTER_AUTH_URL` must match the deployment origin.
3. Apply schema changes from your machine against Neon: `npm run db:migrate` (uses
   `DATABASE_URL_UNPOOLED`).
4. `vercel.json` adds security headers (CSP, HSTS, nosniff, frame deny, permissions policy),
   immutable caching for `/assets/*`, `cleanUrls`, the API rewrite and the reset-token rewrite.
5. Never commit `.env.local` or any key.

Free-tier limits checked on 22 Dec 2026 (re-check before quoting):

- **Vercel Hobby**: 100 GB fast data transfer, 1M function invocations, 4 active CPU hours and
  10 GB fast origin transfer per month; runtime logs kept 1 hour; a team can be paused if it
  exceeds allowances; non-commercial personal use only.
- **Neon Free** (pricing page updated 1 Dec 2026): 100 CU-hours/project/month, 1 GB Postgres
  storage/project (20 GB/account), 5 GB public network transfer/project, 10 branches, scale to
  zero after 5 minutes. If compute is suspended, public pages still load; sync shows an error.

## Verification (23 Dec 2026 — 0.8.0, deployed)

| Check                     | Result                                                                                                                                                                          |
| ------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `npm run validate`        | 31 modules, 109 cheatsheets, 155 questions, 14 claims, 12 sources, 7 harnesses                                                                                                  |
| `npm run lint`            | Pass, 0 warnings                                                                                                                                                                |
| `npm run typecheck`       | Pass, strict (also passes with TypeScript 7.1.2)                                                                                                                                |
| `npm test`                | 95 tests pass                                                                                                                                                                   |
| `npm run test:snippets`   | 27/27 pass locally; also 27/27 with TypeScript 7.1.2 via `TS_TSC`                                                                                                               |
| `npm run build`           | Pass; writes 217 route HTML shells + `404.html`; initial JS 115 KB gzip                                                                                                         |
| `npm run e2e`             | 78/78 pass: 3 account journeys, 9 guest/agent journeys, 66 axe scans (33 routes x 2 themes)                                                                                     |
| axe-core                  | 0 serious/critical on 33 routes in both schemes                                                                                                                               |
| `npm run test:auth`       | Pass against Neon: profile/profile-less writes, tombstones, views/stats, isolation, delete                                                                                      |
| `npm run test:reset`      | Pass on local API and production (23 Dec 2026): Brevo accepted the reset email, token stored, new password worked, old password rejected, test account deleted |
| Production 0.8.0          | Per-route HTML shells served at clean URLs with own title/canonical; private pages `noindex`; `/api/config` reports `emailReset: true`; `/og.png` and `/sitemap.xml` live |
| `npm run check:links`     | 200/200 reachable on 22 Dec 2026                                                                                                                                                |
| `npm run check:stale`     | No claims past review on 22 Dec 2026                                                                                                                                            |
| `npm run check:versions`  | 0 behind; 14-15 current, 3 baselines, 41-42 manual (pgvector lookup is intermittent)                                                                                            |
| `npm run test:auth` stats | `POST /api/views` increments `/about`; invalid paths return 204 without a write                                                                                                 |
| Docker                    | 29.10.2 built and ran the cheatsheet multi-stage Dockerfile against a minimal Node app, non-root, returned `docker-check-ok`                                                    |
| Lighthouse mobile         | 23 Dec 2026 (0.8.0 production): Performance 96-100 and Accessibility 100 on home, module, harnesses, sign-in and verification (verification first scored 89 under load, retries 99 and 100) |
| `npm audit`               | 4 moderate dev-only advisories in drizzle-kit’s esbuild chain; no runtime dependency reported                                                                                   |

Not verified yet: inbox receipt of the reset email in a third-party mail client (Brevo accepted
local and production sends and the full reset flow passed on both), Google/GitHub OAuth sign-in
(no client credentials), and TypeScript 7.1.2 as the repo dev compiler (stays 6.0.3 for
`typescript-eslint` compatibility).

## Launch and next steps

- Launch kit with positioning, channels, draft posts and beta loop: [`docs/launch.md`](docs/launch.md).
- Known gaps and next work: DSA/systems/interview-prep modules, OAuth credentials, and the
  GitHub repository description/topics (set manually; the current token cannot edit them).
- Session-by-session work log: [`docs/activity-log.md`](docs/activity-log.md).

## Contributing

Corrections, clearer explanations and better primary sources are welcome. See
[`CONTRIBUTING.md`](CONTRIBUTING.md) and the GitHub issue templates.

## Licence and ownership

Single-author, non-commercial project by Iftakhar Hossain.

- **Code**: MIT Licence — [`LICENSE`](LICENSE).
- **Original written content** (modules, cheatsheets, claims compilation, page copy, docs):
  CC BY-NC-SA 4.0 — [`content/LICENSE`](content/LICENSE). Commercial reuse needs written
  permission.
- Third-party names, linked documentation and quoted sources remain under their own terms.
- Corrections: <https://github.com/iftakharH>.
