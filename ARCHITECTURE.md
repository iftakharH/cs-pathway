# ARCHITECTURE.md — cs-pathway

Status: approved by the owner and built in 0.11.0 (2026-12-24). This file stays as the
architecture map for the **AI Coding track**.

## 1. Current system (what the plan builds on)

- **Stack:** Vite + React 19 + TypeScript (strict), React Router 7, Tailwind v4 with the Elbow
  Console tokens in `src/styles.css`, Express under `/api/*` as one Vercel function, Better Auth
  1.7.18, Neon Postgres via Drizzle, guest state in `localStorage` key `cs-pathway:v1` with
  merge-on-sign-in.
- **Content pipeline:** YAML in `/content` → `scripts/validate.ts` (Zod schemas in
  `src/content/schema.ts` + cross-record checks in `scripts/lib/content-checks.ts`) →
  `scripts/build-content.ts` emits `src/content/generated/*` (MODULES, PHASES, CHEATSHEETS,
  CONTENT_MANIFEST, sitemap, llms.txt) → `vite build` → `scripts/build-meta.ts` writes 210 route
  shells.
- **Path model:** five phases (`F`, `1`, `2`, `3`, `S`), 31 modules; `ModuleSchema` requires
  `phase: PhaseId`. Phase pages, placement, planner and completion all assume `PhaseId`.
- **State:** `GuestState` has free-form `tools: Record<string, unknown>` and per-module maps
  (`progress`, `quizzes`, `proofs`, `notes`, `pins`, `reviews`) that sync as JSON. No DB
  migration is needed to add entries keyed by new module ids or tool keys.
- **Existing agent material to reuse:** module `p1-agents` ("Working with coding agents"),
  `p2-agents` ("Agents, tools and MCP"), 7 verified harness records in `content/harnesses.yaml`,
  claims C1/C3 (2026 Stack Overflow survey), C6–C8 (MCP and Agent Skills specs), E1 (editorial:
  verification is the bottleneck), `/harnesses`, `/playbook/security`, `/for-agents`.

## 2. AI Coding track — the plan

### 2.1 Product

A dedicated specialist track beside the five phases, reachable from the header nav pill
**AI coding** (`/ai-coding`). It teaches a learner to work with coding agents the way a careful
senior engineer does: understand the loop, give the agent a typed project context (the six-file
harness), choose a harness honestly, orchestrate more than one agent without losing control,
review like the work depends on it, and ship one feature with a written run record.

- **Not a phase.** The five-phase path, placement and planner stay untouched. `counts.modules`
  remains 31; the track is reported separately ("6 AI-coding modules").
- **Same rules as the rest of the site:** every factual claim carries a sourced claim; every
  module has a proof and a rubric; no outcome promises; zero cost; no third-party scripts;
  public content works without an account; the Elbow Console world.
- **No console fiction / no jargon:** plain labels, real outputs, no fake "AI chat".

### 2.2 Modules (six, ordered, each with a lab)

| id          | Title                                   | Hours | Lab                  |
| ----------- | --------------------------------------- | ----- | -------------------- |
| `a1-loop`   | How a coding agent works                | 3–5   | Loop stepper         |
| `a2-harness`| The six-file harness (the methodology)  | 4–6   | Six-file builder     |
| `a3-choose` | Choosing a harness without the hype     | 2–4   | Harness picker       |
| `a4-orchestrate` | Orchestrating more than one agent  | 4–6   | Orchestration planner|
| `a5-review` | Review is the real skill                | 3–5   | Diff triage          |
| `a6-ship`   | Ship one feature through the loop (proof) | 4–8 | Run-record template  |

- `a1-loop`: context → plan → tool call → diff → verify → accept/reject; why limits, a test list
  and verification rules change outcomes. Reuses C1, C3.
- `a2-harness`: the six-file harness (AGENTS.md, ARCHITECTURE.md, docs/PLANS.md,
  docs/RELIABILITY.md, docs/SECURITY.md, docs/QUALITY_SCORE.md), one file per agent decision,
  shared frontmatter (`status`, `owner`, `last_reviewed`, `review_cadence`), deterministic
  scaffold vs filled content, freshness (`last_reviewed` beats last edited). New editorial claim
  E2 + resources to the methodology article and its repository.
- `a3-choose`: how to compare harnesses using the verified records: instruction-file names and
  precedence, Skills support, MCP support and config paths, stated limits, active vs legacy.
  Reuses C6, C7, C8 and `content/harnesses.yaml`.
- `a4-orchestrate`: roles (planner, workers, reviewer), handoff contracts (files, inputs,
  expected evidence), parallel fan-out vs sequential, iteration and budget caps, human gates,
  when not to fan out. Builds on `p2-agents`.
- `a5-review`: diff triage, scope creep, invented dependencies, missing tests, verification
  commands and evals, secrets and permissions, untrusted tool output. Reuses E1 and
  `/playbook/security`.
- `a6-ship`: the proof project — ship one small feature through the loop and submit the run
  record (task, plan, prompts, diffs, verification output, review notes, rubric self-score).

Every module: summary, 3–6 objectives, prerequisites (previous track modules; recommended path
modules as resources), estHours, claimIds, ≥5 sourced quiz questions, ≥2 official resources,
3–6 proof rubric criteria, whyItMatters.

### 2.3 Content model and validation

- New file `content/ai-coding.yaml`:

  ```yaml
  track:
    id: ai-coding
    title: AI coding engine
    lede: ...
    summary: ...
  modules:
    - id: a1-loop
      order: 1
      title: ...
      lab: loop-stepper
      # ModuleSchema fields minus `phase`: summary, objectives, prerequisites, estHours,
      # claimIds, resources, cheatsheetIds, quiz, proof, playbookIds, whyItMatters
  ```

- `src/content/schema.ts`: add `AiCodingModuleSchema` (ModuleSchema shape without `phase`, plus
  `lab: z.enum(['loop-stepper','six-file-builder','harness-picker','orchestration-planner',
  'diff-triage','run-record'])`) and `AiCodingFileSchema`.
- `scripts/validate.ts` + `scripts/lib/content-checks.ts`: exactly 6 modules; ids `a<N>-*`;
  contiguous order 1–6; prerequisites resolve inside the track; every `claimId` exists; quiz
  source URLs are https; resources include at least one official vendor doc; proof rubric 3–6.
- `scripts/build-content.ts`: emit `AICODING` and `AICODING_TRACK` in `src/content/generated/`;
  manifest gains `aiCoding: { modules, moduleIds, quizCount }` (existing `counts` unchanged);
  sitemap adds `/ai-coding` and `/ai-coding/<id>`; `llms.txt` gains an "AI coding" section.
- Claims: reuse C1, C3, C6, C7, C8, E1; add **E2** (kind `editorial`) stating the six-file split
  and its sources, with resources: the ctxt.dev article (retrieved 2026-12-24) and
  `github.com/heurema/signum`. No new observed-data or spec-fact claim without a primary source
  checked against the live docs at build time.

### 2.4 Routes, pages, navigation

- `/ai-coding` — new `src/pages/AiCoding.tsx`: page header (h1 "The AI coding engine"), then the
  world's vertical pill explorer (same anatomy as `PhaseExplorer`: six pills with capsule step
  markers, readout line, selected module detail with lab name, hours, gate, links). Below: a
  **six-files** panel (file path, the question it answers, one-line purpose), a **proof** panel
  describing the run record, and a trust row with SourceChips.
- `/ai-coding/:id` — new `src/pages/AiCodingModule.tsx`: same reading layout as `Module.tsx`
  (breadcrumb Home › AI coding › title, meta line, "What you will be able to do", "Why it
  matters", sourced claims, resources, the lab, quiz, proof workflow, notes, previous/next).
  Reuses `Quiz`, `ProofWorkflow`, `NoteEditor`, `SourceChip`, `CodeBlock`, `Badge`, `Section`.
- New shared components under `src/components/labs/`: `LabShell` (title, description, reset,
  "runs in your browser — nothing is sent") and one component per lab.
- Nav: header pill **AI coding** between Playbook and Trust, active on `/ai-coding`; mobile
  bottom nav and the five-phase path untouched. Footer "Learn" column + cross-links from
  `/phase/2`, `/harnesses` and `/for-agents`.
- Registration checklist (from `AGENTS.md`): `src/App.tsx` routes; `src/lib/route-meta.ts`
  entries (`/ai-coding` static, module meta dynamic via `usePageMeta`); `server/view-paths.ts`
  allowlist; sitemap in `scripts/build-content.ts`; `tests/e2e/accessibility.spec.ts` adds the
  hub and six modules.

### 2.5 Labs — deterministic, client-side, zero cost

All labs are pure client-side React: no network calls, no API keys, no new dependencies
(downloads use `Blob`, copying uses the existing clipboard fallback). Each story is written as
synthetic demonstration data and labelled as an example. Inputs and results persist in
`state.tools['lab:<id>']` (guests: localStorage; signed in: existing sync).

| Lab                    | Inputs → output                                                                                          |
| ---------------------- | -------------------------------------------------------------------------------------------------------- |
| Loop stepper (`a1`)    | Scripted 6-beat transcript ("add a rate limit to the login route"); at each beat the learner picks the next control (set file limit, ask for a test list, verify before accept) and sees the deterministic consequence; output: a checklist. |
| Six-file builder (`a2`) | Project name, purpose, run/test command, owner, forbidden paths, project type (web app / API / CLI / library) → six Markdown documents with frontmatter (`status: draft`, `owner`, `last_reviewed` = today UTC, `review_cadence: quarterly`) and typed TODO prompts per section; tabs per file, copy, download `.md`; "Load an example project" (synthetic). |
| Harness picker (`a3`)  | Three questions (need native AGENTS.md / need Skills / need MCP) → shortlist filtered from `HARNESSES` by schema fields (`agentsMd`, `skills`, `mcp`, `status !== legacy`), showing each harness's agents file, config paths, doc links and limitations verbatim from the record. |
| Orchestration planner (`a4`) | Task type, risk, work areas, parallel allowed → roles, iteration cap, human gates, handoff contract and a copyable Markdown runbook + run-record template. |
| Diff triage (`a5`)     | Four scripted diffs (synthetic): accept or reject each against checks (only allowed files, tests included, no unannounced dependency, matches the ask); shows the verdict and why; score persisted. |
| Run record (`a6`)      | A run-record template produced by the planner or copied from the module; the proof is submitted through `ProofWorkflow` (repo URL, demo URL, rubric self-score, notes). |

Unit-tested pure functions live in `src/lib/labs/` (`sixFileHarness.ts`, `loopStepper.ts`,
`harnessPicker.ts`, `orchestrationPlanner.ts`, `diffTriage.ts`); React components only render and
persist.

### 2.6 Progress and proof

Track modules reuse `state.progress`, `state.quizzes`, `state.proofs`, `state.notes`,
`state.pins`, `state.reviews` keyed by track module id (`a1-loop`…). Existing phase completion
ignores ids outside its phase; no schema, API or database change is needed. `/dashboard` gains a
small "AI coding" ledger row derived from the same state (read-only count), or is left as is if
the ledger layout has no room — decide at build time from the render.

### 2.7 Server and data

- No new endpoints, tables, environment variables or paid services. `POST /api/views` starts
  counting `/ai-coding` paths once they are added to `server/view-paths.ts`.
- State sync already accepts `tools` JSON; cap check verified at build time.

### 2.8 Design

- Elbow Console only: pills, hairline panels, flat pastels, Barlow Condensed labels, instant
  swaps. Hub reuses the phase-explorer anatomy; labs are panels with pill controls, readout
  lines and `CodeBlock` for generated Markdown; no new fonts, colours or shadows. New visual
  primitives, if any, get recorded in `DESIGN.md` at finish (the documenter pass).

### 2.9 Testing and quality gates

- Unit (`npm test`): six-file generator (6 docs, frontmatter, section prompts, example),
  loop-stepper transitions, planner output, picker filter, triage scoring, content checks
  (6 modules, claims exist, lab ids match).
- E2E (`npm run e2e`): accessibility spec adds `/ai-coding` + 6 module routes (14 new axe runs,
  light and dark); journey spec adds the track flow: hub → module 2 → fill the builder → copy
  feedback → reload persists; quiz and proof submission for a track module.
- `npm run verify`, `npm run e2e`, visual review at 1440×900, 1280, 1024 and 390, `impeccable
  detect`, refreshed screenshots.
- Docs: README (track section + screenshots), AGENTS.md layout (new content file, labs dir,
  pages), DESIGN.md (lab components), Changelog page + version **0.11.0**, activity log,
  `PRODUCT.md` purpose update.

### 2.10 Build order

1. **Content and schema:** `content/ai-coding.yaml` (6 real modules, sourced quizzes, proofs,
   resources), schema, validator, claim E2, manifest/sitemap/llms generation. Gate: `npm run
   validate` green.
2. **Pages:** hub + module page + registration (routes, meta, view paths, nav, footer,
   cross-links), labs mounted as they land.
3. **Labs and logic (in order):** six-file builder, orchestration planner, loop stepper, diff
   triage, harness picker — each with unit tests.
4. **Finish:** e2e + axe, visual pass, docs, 0.11.0 changelog, activity log, commit.

Approval gates: this document (Gate 0); before pushing/deploying (as always). No deploy without
an explicit go-ahead.

### 2.11 Non-goals

- No hosted model playground, no live inference, no API keys in the browser.
- No simulated "many agents" animation that pretends to be a real run — the planner produces a
  runbook, not theatre.
- No job/salary outcome promises; no new paid services; no new npm dependencies for v1.

## 3. Open decisions (defaults chosen, owner can override)

1. **Methodology naming:** call it "the six-file harness" and credit the source article and
   repository as resources (editorial claim E2). Default: yes.
2. **Mobile nav:** the bottom bar keeps its five items; `/ai-coding` is reached from the header
   pill at ≥1024px, the footer and cross-links. Default: yes.
3. **Lab persistence:** all lab inputs/results live in `state.tools` under `lab:<id>` and sync
   with the account. Default: yes.
4. **Version:** release as 0.11.0 when complete. Default: yes.
