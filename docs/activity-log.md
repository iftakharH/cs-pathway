# Activity log

Running record of product work sessions. Newest first. Dates are local (UTC+6) unless a content
stamp says UTC.

## 2026-12-24 - 0.11.0: AI coding engine track (six modules, five browser labs)

- Owner approved the AI Coding track plan (ARCHITECTURE.md Gate 0) after a product discussion:
  dedicated `/ai-coding` hub beside the five phases, six modules, five deterministic labs, a
  run-record proof, and the six-file harness methodology (AGENTS.md, ARCHITECTURE.md,
  docs/PLANS.md, docs/RELIABILITY.md, docs/SECURITY.md, docs/QUALITY_SCORE.md) taught as module 2.
- Content: new `content/ai-coding.yaml` with six modules (a1-loop, a2-harness, a3-choose,
  a4-orchestrate, a5-review, a6-ship), 30 sourced quiz questions, official resources (agents.md,
  Claude Code memory and subagents, Codex AGENTS.md guide, OpenCode rules, Cursor rules, GitHub
  Copilot instructions, Agent Skills spec, MCP 2026-07-28 spec, Signum harness scaffold),
  proofs with rubrics and whyItMatters. Added editorial claim E2 and primary source record
  src-signum-harness (retrieved 2026-12-23); reused C1, C3, C7, C9, E1.
- Schema and pipeline: ModuleSchema refactored into shared fields; added LabIdSchema,
  AiCodingModuleSchema, AiCodingTrackSchema, AiCodingFileSchema; load-content validates six
  modules, contiguous orders, claims, cheatsheets, playbook ids, prerequisites, free + official
  resources, quiz ids and banned phrases; build-content emits AICODING, manifest.aiCoding,
  sitemap routes, llms.txt section and route shells (217 total).
- Labs (deterministic, client-side, no network or model keys; state in state.tools, synced):
  Loop stepper (6 scripted beats, strong/weak controls, checklist), Six-file harness builder
  (six files with frontmatter and TODO prompts, tabs, copy, download, example project),
  Harness picker (filters the 7 verified harness records by native agentsMd/skills/mcp, shows
  config paths, limitations and doc links), Orchestration planner (roles, iteration cap, gates,
  handoff contract, runbook + run-record template), Diff triage (4 synthetic diffs with signals
  and scoring), Run record template lab. Pure logic in src/lib/labs/*, components in
  src/components/labs/*, LabShell + useLabState hook.
- Pages and registration: src/pages/AiCoding.tsx (pill explorer over the six modules, six-files
  panel, proof panel) and src/pages/AiCodingModule.tsx (Module-style reading page with lab,
  quiz, proof, notes, prev/next, study brief); routes in App.tsx; header nav pill "AI coding"
  and footer link; route-meta static entry + aiCodingModuleRouteMeta; build-meta shells;
  server/view-paths allowlist. Quiz and ProofWorkflow props loosened to Pick types so track
  modules reuse them unchanged.
- Fixes found by tests: axe scrollable-region-focusable on scrollable pre blocks (added
  tabIndex=0 + aria-label on every lab output pre); journey test updated to select the module
  pill before opening the detail link.
- Verified: `npm run verify` passes (validate, lint, typecheck, 95 unit tests, 27/27 snippets,
  build 217 route shells); `npx playwright test` 78/78 (66 axe scans across 33 routes × 2
  schemes, 0 serious/critical; 3 account journeys; 9 journey tests including the AI coding
  flow). Local dev server running at http://localhost:5173/ai-coding for owner testing.
- Responsive pass after owner review: hub pills now wrap their full titles on phones (hours
  hidden below sm, still in the readout line); hub two-column layout starts at xl so the
  1024-1279 range is one column; Six-file builder field grid and Harness picker definition grid
  use explicit grid-cols-1 (no implicit-track blowout at 320px); builder and planner action
  buttons wrap; header pills get whitespace-nowrap with tighter lg padding/gaps; the mobile
  bottom nav now stays visible through the tablet range (768-1023) instead of hiding at 768,
  with main/footer padding moved to lg. Sweep at 320-1920 on 25 routes: 0 overflows, 0 clipped
  elements; npm run verify and npx playwright test 78/78 still pass.
- Discoverability pass after owner feedback ("finding ai-coding in tablet and mobile view is
  tough"): the mobile/tablet bottom nav now carries AI coding as its second item (6 columns,
  tighter label tracking, still fits at 320px); home gets a console-panel entry under the hero
  ("Working with coding agents? Start with the AI coding engine." + Open AI coding pill); the
  Path page's 2027 lens row links to /ai-coding; the Harnesses page header links to the harness
  picker lab (module 3). Fixed a few em-dash/multiplication-sign characters that the shell had
  turned into literal "?" in Home.tsx, Changelog.tsx, activity log, DESIGN.md and PRODUCT.md.
  Re-verified: npm run verify passes; npx playwright test 77/78 with the 2-minute Neon
  multi-device account test timing out once and passing on rerun.
- 0.11.0 (with the Elbow Console 0.10.0 commits ahead of it) pushed with owner approval
  (`c34895c`, then `d4a3373`) and deployed through the Vercel GitHub integration. The first
  production build failed on the UTC runner: claim E2 carried `verifiedAt: 2026-12-24` (local
  UTC+6 date), which the validator rejects as in the future; re-stamped E2, `src-signum-harness`
  and the 21 resource checks to 2026-12-23 UTC in `d4a3373` and the next deployment went Ready
  (`cs-pathway-hslhzmqeo`).
- Verified production: `/ai-coding` and module shells serve their own titles and canonicals,
  sitemap lists `/ai-coding` plus 6 module URLs, `llms.txt` names the track, `og.png` 200 (55 KB),
  Barlow fonts 200, `/api/config` unchanged (`{"google":false,"github":false,"emailReset":true}`),
  `/changelog` 200. Browser smoke on production: home shows the Elbow Console headline and Barlow
  loads; hub → Open module 2 → Load example project generates the six files with frontmatter and
  tabs switch (RELIABILITY.md shows Critical user journeys); no console or page errors.

## 2026-12-23 - 0.10.0: The Elbow Console visual world (design rebuild)

- Ran the Impeccable redesign flow: PRODUCT.md written, direction roll opened as a live decision
  page, re-rolled three times on owner feedback (too static, too retro, too poster-like, too
  timid; award-calibre, reading first, no beige). Image generation was unavailable (AI Gateway
  requires a card), so every round ran code-led with live HTML sketches and prompt sidecars.
- Owner locked **The Elbow Console** (`pop-culture-shelf-elbow-panel-console`, bolder hand,
  seed:c062541a3272ab39): flat pastel pills on pure black, thick lilac elbow as the frame,
  condensed uppercase display, pill controls, instant flat colour swaps. Direction contract
  recorded in the surface brief; `.impeccable/config.json` buildPath set to code.
- Rebuilt the design system in `src/styles.css`: Elbow Console tokens (bg #050505, surface
  #0d0d0c, ink #f4f1ea, gold #f0d080, lilac #c9b8f0, peach #f0b8a0, peri #b8c8f0), Barlow
  Condensed + Barlow self-hosted in `public/fonts` (OFL texts added, Fraunces and Instrument
  Sans removed), single committed dark world (theme toggle and theme-init removed; print stays
  white; `--radius-sm` remapped to 1rem, panels 1.5rem, pills 999px).
- Rebuilt the home first viewport to match the locked sketch: lilac elbow sweep, uppercase two-
  colour headline, gold pill CTA + lilac underlined link, and a "The five phases" panel of five
  pastel pills (black capsule letter, name, module count; active gold) that answer in place with
  the selected phase's real readout, description, gate, proof, first three modules and links.
  Bottom readout row with real counts sits inside 1440x900. No console jargon anywhere.
- Restyled all shared primitives and shell: Button (pill variants, instant swaps), Badge
  (pastel evidence pills, capsule phase badge), Section (progress bar), SourceChip, Field
  (PasswordInput toggle kept), PhaseExplorer, Layout (pill nav with gold active segment, solid
  black header, mobile nav, footer) and all interior pages through the tokens.
- Home rebuilt in the world: pillars panels, cheatsheet preview panel, trust panel, trends rows,
  lilac startup bank panel, final CTA. Favicon and `scripts/og-card.html` redrawn; `npm run og`
  regenerated `public/og.png` (1200x630). README screenshots refreshed.
- Docs: DESIGN.md rewritten to the DESIGN.md spec format (frontmatter tokens + canonical
  sections) with `.impeccable/design.json` sidecar (8 components, colour ramps, narrative);
  PRODUCT.md records the owner design bar (no jargon, 2027 freshness, reading first); Changelog
  page and package.json bumped to 0.10.0.
- Freshness check for the 2027 launch: `npm run check:stale` reports no claims past review date
  as of 2026-12-23; `npm run check:versions` reports 14 current, 0 behind.
- Verified: `npm run verify` passes (validate, lint, typecheck, 81 unit tests, 27/27 snippets,
  build with 210 route shells); `npm run e2e` 63/63 (52 axe scans 0 serious/critical, 3 auth
  journeys, 8 journey tests); phase pill click + keyboard verified; screenshots inspected at
  1440, 1280, 1024 and 390; `impeccable detect` on changed files returned no findings.
- Finish review and DESIGN.md pass were run inline using the degraded reviewer/documenter
  references (no shipped reviewer agent in this harness); disclosed in the report.
- Not deployed: production remains on 0.9.0 until the owner approves a push and deploy.

## 2026-12-23 — Design polish: palette refresh and password visibility

- Colour system refined in both themes: cleaner warm paper (#f7f6f1 / #0b0f0e), deeper muted ink
  (#4d5954 light, #a9b3ad dark) for long reading, lighter rules, a deeper emerald in light mode
  (#0d5f4c) and a brighter mint in dark (#5ed0b1). Browser theme colours and the OG card updated.
- Every text pair re-measured with a WCAG script: muted ink 6.8:1 on light paper, 8.9:1 in dark;
  all ink/muted/faint/accent pairs pass AA on bg and surface.
- Added `PasswordInput` (show/hide toggle, accessible pressed state) and used it on sign in, sign
  up, reset and the account password change; covered by a unit test.
- Input and button states polished: hover borders, colour transitions, disabled styling.
- Docs: DESIGN.md colour table updated; og.png regenerated; screenshots refreshed.
- 0.9.0 pushed with owner approval (through 20ab067; CI run 51178465703 green) and deployed.
- Verified production after deploy: `/api/config` unchanged, module shell serves its own title and
  canonical, theme colours live, `/og.png` and `/stats` return 200. Lighthouse mobile on production:
  home 99, module 100, Accessibility 100. Follow-up docs commit `3d72c0b` chain recorded the deploy.

## 2026-12-23 — Email reset connected and verified

- Brevo API key received from the owner; stored only in `.env.local` and as hidden Vercel env vars
  (`EMAIL_FROM`, `BREVO_API_KEY`) for Production and Preview. Never printed in logs or committed.
- Brevo account probe (API): verified sender active, free plan, 300 emails/day send limit.
- Added `scripts/test-reset.ts` (`npm run test:reset`): creates a throwaway account through the
  local API, requests a reset, reads the single-use token from the verification table, resets the
  password, proves the old password fails, and deletes the account. Passed 23 Dec 2026; Brevo
  accepted the email (no send failure in API logs). Test mail goes to a plus-alias of the verified
  sender.
- Verified the UI states on the local site: `/signin` shows "Forgot password?", `/forgot-password`
  shows the form (no longer "not configured"), and `/reset-password?token=bogus` shows the
  invalid-or-expired message.
- Port 5173 became free; local `.env.local` `BETTER_AUTH_URL` points to `http://localhost:5173`
  again and both dev servers are running there for owner testing (API on 3101).
- Note for the owner: the Brevo key was pasted in chat. Rotate it in Brevo if that transcript is
  ever shared with anyone else; update `.env.local` and Vercel afterwards.
- GitHub repo description/topics could not be edited from here (`gh repo edit` returned 403 with the
  current token). Set them manually in repository settings; suggested topics are in `docs/launch.md`.
- Pushed 0.8.0 to `main` (through `6e2f278`) with owner approval. CI run 51159712446 passed; Vercel
  deployed production. Verified production: `/api/config` reports `emailReset: true`, `/module/f-git`
  and `/career` serve their own title and canonical shells, `/forgot-password` is `noindex`,
  `/og.png` and `/sitemap.xml` return 200.
- `npm run test:reset` against production passed (RESET_TEST_API_URL=https://cs-pathway.vercel.app):
  Brevo accepted the reset email, the new password worked and the old one was rejected; the throwaway
  account was deleted.
- Lighthouse mobile on production 0.8.0: home 99, module 100, harnesses 100, sign-in 96,
  verification 99-100 (one initial verification run scored 89 under load; retested twice).
  Accessibility 100 on all five.

## 2026-12-22 — Public launch readiness (0.8.0)

Owner decisions for this session:

- Audience: **2027 CS students**.
- Domain: stay on `cs-pathway.vercel.app`.
- Cost: free only; no paid services, no credit card.
- Measurement: allow **first-party aggregate page counts** (no cookies, no IP storage, no
  per-user history, no third-party scripts).
- Licence: code MIT, original content CC BY-NC-SA 4.0.
- Launch channels: prepare for free channels; posting still needs a final go-ahead.
- Owner tests the local site before any push.

### Completed

- [x] **Auth explained and password recovery built.** Stack is Better Auth 1.7.18 + Drizzle on
      Neon; email/password live; OAuth optional. Added signed-in password change on `/account`,
      `/forgot-password`, `/reset-password` (also `/reset-password/:token`), and a provider-neutral
      email sender in `server/email.ts` supporting **Brevo Free** (recommended, no domain needed)
      and **Resend Free** (needs a domain) through plain `fetch`. Config exposes `emailReset`;
      UI hides the link and explains when no sender is configured. Setup guide:
      `docs/email-setup.md`.
- [x] **Per-page SEO and sharing.** Shared metadata in `src/lib/route-meta.ts`; client head
      updates in `src/lib/usePageMeta.ts`; post-build shell generator `scripts/build-meta.ts`
      writes 210 HTML shells plus `404.html`; `vercel.json` uses `cleanUrls` and a reset-token
      rewrite; `index.html` has a full OG/Twitter block; OG card `public/og.png` generated from
      `scripts/og-card.html` via `npm run og`.
- [x] **Privacy-friendly aggregate measurement.** Migration `0004` adds `page_view_daily`
      (day, path, count). `POST /api/views` validates against known routes; `GET /api/stats` is
      cached 60s; `/stats` shows totals and top pages (paths under 3 views hidden). Client tracker
      skips automated browsers and private pages. Privacy page, AGENTS.md and maintenance docs
      updated.
- [x] **Career layer.** New `/career` page: proof-to-resume Markdown builder from saved proofs,
      five interview story prompts, synced job-search checklist, evidence sidebar and a clear
      no-outcome-promise callout. Added `.ics` calendar export to `/plan` (`src/lib/ics.ts`).
- [x] **Licences and repo hygiene.** `LICENSE` (MIT), `content/LICENSE` (CC BY-NC-SA 4.0),
      `CONTRIBUTING.md`, `.github/ISSUE_TEMPLATE/correction.yml` and `feedback.yml`,
      `docs/email-setup.md`, `docs/launch.md`, this activity log.
- [x] **Version drift cleared.** Docker Desktop updated to 4.103.0 / engine 29.10.2; the exact
      cheatsheet multi-stage Dockerfile built and ran on `node:24-alpine` as non-root and returned
      `docker-check-ok` (stamp 29.10.2, 21 Dec UTC). PyTorch 2.16.0 docs re-checked; stamps moved.
      TypeScript 7.1.2 typechecked the repository and all 27 snippets (via `TS_TSC`) and stamps
      moved. `check:versions`: 0 behind (current stamps, 3 baselines, 41-42 manual).
- [x] **Tests.** 80 unit tests (new: route metadata, view path validation, ICS), 63 e2e (new:
      career checklist + route metadata, 4 new axe routes, auth test now proves password change),
      test:auth extended with `/api/config`, `/api/views` and `/api/stats`.
- [x] **Security patch.** New advisories flagged Vite 8.3.5 (critical dev-server issue) and transitive
      parse5 (high); updated to Vite 8.4.5 and patched parse5. Audit is back to 4 moderate dev-only
      advisories in drizzle-kit's esbuild chain.
- [x] **README rewritten** with screenshots, features, architecture, env vars, commands,
      verification table, deploy steps, launch links and licences.
- [x] **Local server running for owner testing** (Vite on 5174 because another project uses
      5173; API on 3101). Not pushed; production remains at 0.7.0 until the owner tests and
      approves a push.

### Not verified / needs owner

- Password-reset email sending has not been executed against Brevo/Resend (no provider key yet).
- Google/GitHub OAuth sign-in still needs client IDs/secrets.
- 0.8.0 is not deployed; Lighthouse was last measured on 0.7.0 (16 Dec 2026: 93-100 Performance,
  100 Accessibility).
- GitHub repository description/topics still to be set from the owner account.

## Earlier sessions (summarised)

- **2026-12-16** — 0.6.0: first-sign-in merge, profile-less sync fix, 2027 stamps, Lighthouse.
- **2026-12-16** — 0.7.0: deletion tombstones, multi-device reconciliation, ruled secondary pages.
- **2026-12-06** — 0.5.1: SPA fallback for production deep links, Neon claim re-check, advisory
  patches, weekly issue dedupe.
- **2026-11-19** — 0.5.0: agent index (`/for-agents`, `llms.txt`), study briefs, 2027 readiness
  layer, visual system pass, Docker 29.7.2 build.
