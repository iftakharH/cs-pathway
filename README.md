# cs-pathway

A source-verified roadmap, tracker and cheatsheet library for CS students heading into 2027.

**Promise:** tell us your level and weekly hours. Get a step-by-step path, cheatsheets tested
in CI, and a proof project at the end of every phase — with a source behind every claim.

- Public content needs no account.
- Every factual claim has a source record, a kind and a review date.
- Every runnable snippet is executed in CI against an expected output.
- No analytics, no tracking cookies, no third-party scripts, no paid tiers.

## Status

This repository contains the **credential-free public core and the complete guest journey**:
placement check → weekly plan → module → quiz → proof → dashboard, plus the cheatsheet library,
startup tools and trust pages.

**Accounts are optional.** Email and password sign-in is live against Neon Postgres; Google and
GitHub appear only when their client IDs and secrets are set. Guests keep progress, notes, proofs
and tools in `localStorage`; a signed-in account syncs the app tables. See [Accounts](#accounts)
for the routes, environment variables and deletion path.

## What is in the build

| Area                | Count                        |
| ------------------- | ---------------------------- |
| Phases              | 5 (F, 1, 2, 3, S)            |
| Modules             | 31                           |
| Quiz questions      | 155, each with a source page |
| Cheatsheets         | 109                          |
| Executable snippets | 27                           |
| Claims              | 14                           |
| Sources             | 12 (all primary)             |
| Harnesses verified  | 7                            |
| Playbook entries    | 4                            |
| Startup tools       | 8                            |

The counts come from `src/content/generated/manifest.ts`, produced by the content build.

Every module and cheatsheet has a **Copy study brief** or **Copy brief for an agent** action. The
content build also writes `/llms.txt` (short index), `/llms-full.txt` (every module and cheatsheet)
and `/sitemap.xml`. `/for-agents` documents four prompts and the rule that an agent is not a
source.

`/verification` is the public audit trail: every claim and review date, every source and retrieval
date, the seven harness checks, the tool stamps, and the commands that reproduce them. `/review`
turns missed quiz answers into a spaced queue: a miss returns tomorrow, and each correct answer
moves the question further out.

## Quick start

Requires Node 22+ and Python 3.11+ (Python is only needed for `npm run test:snippets`).

```bash
npm ci
npm run dev
```

Open `http://localhost:5173`. Public pages need no environment variables. Accounts need a
`.env.local` copied from `.env.example` plus one `npm run db:migrate`; the local API runs on port
3101 and Vite proxies `/api` to it.

## Commands

| Command                  | What it does                                                                              |
| ------------------------ | ----------------------------------------------------------------------------------------- |
| `npm run dev`            | Build content, then start Vite.                                                           |
| `npm run content`        | Validate YAML and generate typed content.                                                 |
| `npm run validate`       | Run the full content rules. Fails on an unsourced claim.                                  |
| `npm run lint`           | ESLint, including React hooks rules.                                                      |
| `npm run typecheck`      | `tsc --noEmit`, strict.                                                                   |
| `npm test`               | Vitest unit and UI tests.                                                                 |
| `npm run test:snippets`  | Execute every `runnable` snippet and compare output.                                      |
| `npm run build`          | Validate, generate, typecheck and build to `dist/`.                                       |
| `npm run e2e`            | Playwright: guest journey, every phase, axe scans.                                        |
| `npm run check:links`    | Fetch every source, resource and quiz URL.                                                |
| `npm run check:stale`    | Fail when a claim is past `reviewAfter`.                                                  |
| `npm run check:versions` | Compare tool stamps with npm, PyPI, endoflife.date and GitHub. `--strict` fails on drift. |
| `npm run verify`         | Lint, types, unit tests, snippets and build in one command.                               |
| `npm run db:generate`    | Generate a Drizzle migration from the auth and app schema.                                |
| `npm run db:migrate`     | Apply pending migrations to the unpooled Neon URL.                                        |
| `npm run test:auth`      | Live sign-up, isolation, export and delete check against Neon.                            |

## Content: how to add a claim, module or cheatsheet

Everything is YAML in `/content`. Generated files in `/src/content/generated` are written by
`npm run content`; never edit them by hand.

### A source and a claim

```yaml
# content/sources.yaml
sources:
  - id: src-example-docs
    title: The page title
    publisher: The organisation
    url: https://example.com/docs/page
    tier: primary
    publishedAt: 2026-11-05
    retrievedAt: 2026-11-05
```

```yaml
# content/claims.yaml
claims:
  - id: C10
    statement: One sentence in your own words, linked to the source.
    kind: spec-fact
    confidence: high
    sourceIds: [src-example-docs]
    scope: What the claim covers
    verifiedAt: 2026-11-05
    reviewAfter: 2027-02-05
```

Rules enforced by `npm run validate`:

- `observed-data` and `spec-fact` need one primary source or two independent secondary sources.
- A community source is never enough on its own.
- A `forecast` needs `forecastBy` and `falsifiedBy`.
- `reviewAfter` must not be before `verifiedAt`.
- Hype phrases are rejected in claims, module summaries and trend copy.
- Every module needs at least one free resource, one official resource, five sourced quiz
  questions and a proof rubric with at least three criteria.
- Every reference to a claim, module, cheatsheet or prerequisite must resolve.

### A cheatsheet

Add an entry to `content/cheatsheets/*.yaml`. For a runnable snippet, declare both the code and
the exact output:

```yaml
snippets:
  - lang: js
    caption: What the snippet proves
    runnable: true
    checked: executed
    expectStdout: '42'
    code: |
      console.log(40 + 2)
```

SQL uses `expectRows: [[1, 'a']]` and runs against an in-process PostgreSQL (PGlite). Anything
that cannot be executed must be `runnable: false`, `checked: docs`, with a link to the exact
documentation section.

### A module

Add a YAML file under `content/modules/`. Required fields include phase, order, objectives,
prerequisites, an editorial hour range, resources, cheatsheet ids, five or more quiz questions
with `sourceUrl`, a proof brief and a rubric. Startup modules also need a `riskNote`.

Content that cannot be verified goes to `content/_quarantine/` with a reason. Nothing is deleted
to hide a mistake; it is moved and dated.

## Trust system

- Every number or specification shown on a page is a claim with a source chip.
- Evidence labels are text plus icon: Observed data, Official docs, Editorial, Forecast.
- A claim past `reviewAfter` shows “Needs re-check” instead of quietly staying authoritative.
- Cheatsheet snippets are either executed in CI or explicitly marked “Checked against docs,
  not executed”.
- The weekly workflow checks links, stale claims and tool versions, then opens a GitHub issue. It
  does not edit content automatically.

Read `/methodology`, `/claims` and `/sources` in the app for the public version.

## Architecture

```
content/                  YAML sources, claims, modules, cheatsheets, playbook, glossary, trends
scripts/                  content build, validator, snippet runner, link and staleness checks
src/content/schema.ts     Zod schemas shared by the build and the app
src/content/generated/    typed content produced by the build
src/lib/                  store, planner, placement, calculators, search helpers
src/components/           design system, code blocks, source drawer, quiz, proof workflow
src/pages/                one lazy-loaded component per route
tests/                    Vitest units and Playwright e2e
docs/maintenance.md       quarterly refresh checklist
```

- React 19 + Vite + TypeScript strict + Tailwind 4 + React Router 7.
- Public pages are static; the app is a client-rendered SPA. All content is compiled into the
  bundle at build time, so a database outage cannot take the public site down.
- Search is client-side (MiniSearch), loaded only when the search dialog opens.
- The guest store is a small `useSyncExternalStore` store persisted to `localStorage`, with a
  hand-written import validator.
- The API is an Express 5 function at `api/index.ts`; `/api/auth/*` is Better Auth and `/api/state`
  is the authenticated sync endpoint. Local development proxies `/api` to port 3101.

## Accounts

Accounts are implemented with Better Auth 1.7.18, Drizzle ORM and Neon Postgres:

- email and password, plus Google/GitHub when the provider credentials are present;
- `/signin`, `/signup` and `/account` with name, hours, target phase, sessions, export and delete;
- `/dashboard`, `/notes` and `/pins` remain usable as guest-local views; server data is only
  reachable with a session. No server endpoint accepts a `userId` from the client.
- on first sign-in, the sync banner offers **Merge with account** (keeps both histories and the
  newest version of each record), or keeping just one copy: the browser or the account. It never
  overwrites both silently.
- notes and pins carry deletion tombstones (`tombstones.notes`, `tombstones.pins`). A newer deletion
  beats an older copy during a merge, so deleting a note or unpinning a sheet on one device does not
  resurrect it from another. These are the only per-record deletes in the UI.
- once this browser is linked to an account, every load reconciles the browser and account copies
  with the same merge rule and pushes the result when it differs. Changes still debounce after a
  choice and flush on tab hide.
- the `profile` row is the account anchor for any saved state. Plan fields stay null when a learner
  has studied without building a weekly plan, so progress is not dropped on sync.

The database has 14 tables: Better Auth's `user`, `session`, `account` and `verification`, plus
`profile`, `module_progress`, `quiz_attempt`, `proof_submission`, `note`, `cheat_pin`,
`flashcard_state`, `tool_state`, `activity` and `weekly_review`. Every app table cascades from
`user.id`; notes are capped at 200 KB per account and each tool state at 100 KB.

Vercel Hobby allows 12 Serverless Functions and its file-based `[...path]` matcher only covers one
segment. The whole API is therefore one function at `api/index.ts`, and
`vercel.json` rewrites `/api/(.*)` to `/api?__path=$1`. `server/app.ts` restores the path before
Express or Better Auth sees it. Do not split this into a function per route on the free plan.

Environment variables (names only; never commit values):

```
DATABASE_URL=            # Neon pooled
DATABASE_URL_UNPOOLED=   # migrations only
BETTER_AUTH_SECRET=      # at least 32 random characters
BETTER_AUTH_URL=         # https://<domain>
GOOGLE_CLIENT_ID=
GOOGLE_CLIENT_SECRET=
GITHUB_CLIENT_ID=
GITHUB_CLIENT_SECRET=
```

OAuth redirect URIs:

```
https://cs-pathway.vercel.app/api/auth/callback/google
https://cs-pathway.vercel.app/api/auth/callback/github
http://localhost:5173/api/auth/callback/google
http://localhost:5173/api/auth/callback/github
```

Run `npm run db:migrate` after changing the schema, and `npm run test:auth` for the live
cross-user authorization check. The auth E2E test is skipped when `DATABASE_URL` is absent.

### Account verification status

Verified on 6 Nov 2026 against the live Neon project:

- email/password sign-up, sign-in, sign-out, state write, export and delete;
- account A cannot read account B's state; B cannot overwrite A;
- deleting an account removes its session, state and attached rows;
- the Playwright account journey passes sign-up ? sync ? sign-out ? sign-in ? delete.

**UNVERIFIED:** Google and GitHub OAuth against real provider credentials, a Vercel production
deployment, and cold-start behaviour on the free Neon plan. The OAuth code path and redirect URIs
are wired, but no client IDs/secrets are set on this deployment.

## Deploy to Vercel Hobby

Vercel Hobby is for **non-commercial personal use only**. Do not add ads, payments, affiliate
links, sponsorship or client work while on this plan.

```bash
npx vercel link
npx vercel --prod
```

- Build command: `npm run build`.
- Output directory: `dist`.
- `vercel.json` adds the SPA rewrite, a strict CSP, HSTS and long-lived caching for hashed assets.
- If the deployed domain is not `cs-pathway.vercel.app`, update `content/site.yaml`,
  `index.html`, `public/robots.txt` and `public/sitemap.xml` (the sitemap is regenerated on the
  next content build).
- No environment variables are required for the public build. Do not add any provider key to the
  client bundle.

### Free-tier limits (checked 5 Nov 2026)

- **Vercel Hobby** — non-commercial personal use only. 100 GB fast data transfer and
  1,000,000 function invocations per month.
  Source: <https://vercel.com/docs/limits/fair-use-guidelines> (updated 2026-09-14).
- **Neon Free** — 100 projects; 1 GB storage per project and 20 GB per account; 100 CU-hours per
  project; 10 branches; scale-to-zero after 5 minutes; 6-hour restore; 5 GB egress per project;
  no card.
  Source: <https://neon.com/pricing> (updated 2026-10-31).

Re-check both pages before launch and record the new date.

## Harness verification

`/harnesses` compares seven agent harnesses: Claude Code, OpenCode, Cursor, Codex CLI, Gemini CLI,
GitHub Copilot and Antigravity CLI. Each row was read from the vendor's own docs on 6 Nov 2026 and
records:

- native, partial or no support for Skills, MCP and `AGENTS.md`;
- the exact file path or config location for each primitive;
- a five-minute setup path with the real commands and file names;
- the limitations that a green checkmark would hide;
- links to the skills, MCP, instruction and pricing pages.

Three findings matter more than the table:

- **Claude Code** reads `AGENTS.md` only as a fallback when no `CLAUDE.md` exists, and direct
  support requires v2.1.277+. The matrix marks it Partial, not Native.
- **Gemini CLI** is marked Legacy. Google says it was replaced by Antigravity CLI for unpaid and
  Google One users on 18 June 2026. The row stays visible for existing setups, with a warning.
- **Antigravity CLI** is now covered as the supported replacement: `.agents/skills/`,
  `.agents/mcp_config.json` and `AGENTS.md`, with the 24 KB per-rule limit and the 20,000-token
  aggregate rule budget named as limitations. Executed on 6 Nov 2026 with `agy` 1.5.2: a workspace
  skill and `AGENTS.md` were discovered in print mode.

`npm run check:versions` compares every stamped tool with its registry. The current result is
13 current, 1 behind, 3 intentional baselines and 42 manual. pgvector 1.0.0, scikit-learn 1.10.0,
Transformers 5.27.1 and PEFT 0.22.0 were re-checked against current documentation on 15 Dec 2026
(UTC). Docker 29.7.2 remains stamped: it built and ran the cheatsheet's multi-stage Dockerfile
against a minimal Node app on `node:24-alpine` on 18 Nov 2026 (UTC), but 29.10.2 is newer and the
local Docker Desktop 4.90.0 ships engine 29.7.2. The stamp moves after the newer engine is installed
and the image is rebuilt. TypeScript snippets are stamped 7.0.2 after the whole repository and every
snippet typechecked with it; the dev compiler stays at 6.0.3 because `typescript-eslint` requires
`<6.1`. PostgreSQL is stamped 18.6 after all seven SQL snippets matched on Neon; 19.0 is newer and
treated as an intentional baseline alongside Node.js 22.21.0 and Python 3.11.15.

## Worldwide startup sources

The startup phase uses worldwide data, not a single national programme or accelerator:

- **KPMG Venture Pulse Q3 2026** reports $170.9 billion of global venture capital investment across
  8,341 deals.
- **GEM 2025/2026** draws on more than 160,000 responses across 53 economies and names access to
  finance and entrepreneurial education as constraints on startups becoming established firms.

Both are linked from `/startup` with a source chip and a retrieval date. The dilution calculator
uses an illustrative post-money conversion, not a named accelerator's terms. Company registration,
tax and payment rules are explicitly left to the official page for the reader's jurisdiction,
because those rules cannot be stated accurately worldwide.

## Verification (16 Dec 2026)

| Check                    | Result                                                                                                                                   |
| ------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------- |
| `npm run validate`       | 31 modules, 109 cheatsheets, 155 questions, 14 claims, 12 sources, 7 harnesses                                                           |
| `npm run lint`           | Pass, 0 warnings                                                                                                                         |
| `npm run typecheck`      | Pass, strict                                                                                                                             |
| `npm test`               | 71 tests pass                                                                                                                            |
| `npm run test:snippets`  | 27/27 executable snippets pass                                                                                                           |
| `npm run build`          | Pass                                                                                                                                     |
| `npm run e2e`            | 54/54 Playwright tests pass (3 account journeys + 7 guest/agent journeys + 44 axe: 22 routes x light/dark)                               |
| axe-core                 | 0 serious/critical on 22 representative routes in both themes                                                                            |
| `npm run test:auth`      | Pass: profile and profile-less writes, tombstones, export, cross-user isolation, bad-date and unknown-tombstone 400, delete against Neon |
| Production               | `cs-pathway.vercel.app` serves deep links and `/api/health`; account flows verified on the Vercel preview and local API                  |
| Lighthouse mobile        | 16 Dec 2026 (0.7.0): Performance 93-100 and accessibility 100 on home, module, harnesses, sign-in and verification                         |
| `npm run check:links`    | 200/200 reachable on 16 Dec 2026                                                                                                         |
| `npm run check:stale`    | No claims past review on 16 Dec 2026                                                                                                     |
| `npm run check:versions` | 13 current, 1 behind, 3 intentional baselines, 42 manual review                                                                          |
| `npm audit`              | 4 moderate dev-only advisories in drizzle-kit's esbuild chain; no runtime dependency reported                                            |

Not verified on that date: Google/GitHub OAuth with real provider credentials. Antigravity CLI was
executed; its workspace skill and `AGENTS.md` were discovered in print mode.

Initial JavaScript is 113 KB gzip (113.2 KB with the merge code). Better Auth loads only on the
sign-in, sign-up and account chunks; the global session check is a small fetch-backed hook.

## Known gaps

- Email/password accounts and Neon sync are live. Google and GitHub OAuth are wired but disabled
  until their client IDs and secrets are set; no provider login has been executed.
- Production is live at `cs-pathway.vercel.app`. Deep links, `/api/health` and the static indexes
  are verified; the full account journey is verified on the Vercel preview and local API, not by
  creating a throwaway account in production.
- Guest `/dashboard`, `/notes` and `/pins` are local-only views. They are not redirected to sign-in;
  a signed-in user still needs a session for server data. If strict route protection is required,
  change the router guards and rewrite the guest e2e tests.
- `check:versions` flags Docker 29.7.2 against 29.10.2. Docker Desktop 4.102.0 is available via
  winget (installed: 4.90.0); the stamp moves after the newer engine is installed and the Dockerfile
  is rebuilt. Every other stamped tool is current or an intentional baseline.
- Gemini CLI is marked legacy and Antigravity CLI is covered for skills, MCP and rules. Feature
  parity across the Antigravity app, CLI and IDE can change; the row records what the docs said on
  6 Nov 2026.
- Email verification and password reset are out of scope until a free sender is confirmed.
- `npm audit` reports 4 moderate dev-only advisories in drizzle-kit's esbuild chain. The critical
  cross-spawn and low minimatch advisories were patched on 6 Dec 2026; no production dependency is
  reported.
- CI and the weekly workflow have run on GitHub. Superseded drift reports are now closed by the
  workflow itself; issue #8 (15 Dec) stays open for the Docker drift. Dependabot is enabled.

## License and ownership

Single-author, non-commercial project by Iftakhar Hossain.
Corrections: <https://github.com/iftakharH>.
