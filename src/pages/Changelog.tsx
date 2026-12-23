import { PageHeader } from '@/components/ui/Section'
import { Link } from 'react-router-dom'
import { SourceChip } from '@/components/SourceChip'
import { CONTENT_MANIFEST as manifest } from '@/content/generated/manifest'

const entries = [
  {
    date: '2026-12-24',
    version: '0.11.0',
    title: 'AI coding engine: a six-module track on coding agents with five browser labs',
    changes: [
      'Added the AI coding track beside the five phases: hub at /ai-coding and six modules (a1-loop, a2-harness, a3-choose, a4-orchestrate, a5-review, a6-ship) with 30 sourced quiz questions, official resources, proofs and rubrics. New nav pill "AI coding", footer link, sitemap entries, llms.txt section and 7 new route shells.',
      'Module 2 teaches the six-file harness (AGENTS.md, ARCHITECTURE.md, docs/PLANS.md, docs/RELIABILITY.md, docs/SECURITY.md, docs/QUALITY_SCORE.md) with shared frontmatter; the Six-file harness builder generates all six documents from project facts with TODO prompts, copy and download.',
      'Four more browser labs, deterministic and local with state saved in the browser (state.tools): Loop stepper (six scripted beats), Harness picker (filters the 7 verified records), Orchestration planner (roles, iteration caps, human gates, runbook and run-record template), Diff triage (four scripted diffs with signals and scoring).',
      'Progress, quiz scores, proofs, notes and pins reuse the existing store maps keyed by track module ids; no server, database or paid API change. New editorial claim E2 and primary source record src-signum-harness document the six-file harness.',
      'Docs: ARCHITECTURE.md plan for the track, README section and screenshots, DESIGN.md lab components, AGENTS.md layout, PRODUCT.md counts and activity log.',
    ],
    verified: [
      'npm run verify passes: validation, lint, strict typecheck, 95 unit tests, 27/27 snippets, build writing 217 route shells.',
      'npm run e2e passes 78/78: 66 axe scans (33 routes × 2 schemes, 0 serious/critical), 3 account journeys and 9 journey tests including the AI coding track flow (builder persistence, quiz, proof).',
      'Loop stepper, six-file builder, harness picker, orchestration planner and diff triage inspected at 1440 and 390; no horizontal overflow. Impeccable detector reports advisories only (literal utility font sizes).',
      'New claim E2 is editorial with a primary source record (Signum harness scaffold, retrieved 2026-12-23); check:stale reports no stale claims; check:versions reports 0 behind.',
      'Responsive pass: width sweep 320-1920 across 25 routes with interactive lab states; no horizontal overflow or clipped text; bottom nav now covers the tablet range; hub pills wrap instead of truncating.',
      'Deployed to production and verified: /ai-coding and the six module shells serve their own titles and canonicals, the sitemap lists the hub and modules, llms.txt names the track, the new fonts and OG card are live, and the builder runs in the deployed app with no console errors.',
    ],
    quarantined: [
      'Google and GitHub OAuth remain disabled until provider credentials are configured.',
    ],
    deferred: [
      'DSA, systems and interview-prep modules remain outside the current 31-module path.',
      'Production deploy of 0.11.0 is live from 23 Dec 2026 UTC; later changes to the track will ship in a follow-up release.',
    ],
  },
  {
    date: '2026-12-23',
    version: '0.10.0',
    title: 'The Elbow Console: a full visual rebuild from the owner-picked design direction',
    changes: [
      'Replaced the visual world end to end: pure black ground, hairline panels, a thick lilac elbow framing the home, flat pastel banks (gold, lilac, peach, periwinkle), pill buttons, pill nav segments and capsule badges.',
      'New self-hosted type: Barlow Condensed for display, labels and buttons; Barlow for body reading; system monospace for code and data only. Removed Fraunces, Instrument Sans and the light/dark theme switch ? one committed dark world with print kept white.',
      "Rebuilt the home as an operated console: five phase pills that answer in place with the selected phase's real modules, hours, gate, proof and links; the bottom readout states the real counts inside the 1440x900 first viewport.",
      'Restyled every shared primitive (buttons, badges, chips, panels, inputs, header, footer, mobile nav) and all interior pages through the token system; OG card and favicon redrawn; README screenshots refreshed.',
      'Design docs: PRODUCT.md records the owner design bar (award-calibre craft, reading first, no jargon, 2027 freshness); DESIGN.md rewritten in the official DESIGN.md format with the .impeccable/design.json sidecar.',
    ],
    verified: [
      'npm run verify passes: validation, lint, strict typecheck, 81 unit tests, 27/27 snippets, build writing 210 route shells.',
      'npm run e2e passes 63/63: 52 axe scans (26 routes ? 2 schemes, 0 serious/critical), 3 account journeys and 8 journey tests.',
      'Interactive check: phase pill click and arrow keys swap the detail panel and readout; the active pill is gold (#f0d080) with aria-selected true.',
      'Visual review at 1440x900 (matches the locked sketch), 1280, 1024 and 390: no horizontal overflow; the first viewport includes the readout row.',
      'Impeccable detector on changed files reports no findings; OG card regenerated (1200x630). check:stale and check:versions pass (0 behind).',
    ],
    quarantined: [
      'Google and GitHub OAuth remain disabled until provider credentials are configured.',
      'Image generation for comps remains unavailable (AI Gateway requires a card); the direction round ran code-led with live HTML sketches.',
    ],
    deferred: [
      'DSA, systems and interview-prep modules remain outside the current 31-module path.',
      'Production deploy of 0.10.0 waits for the owner go-ahead.',
    ],
  },
  {
    date: '2026-12-23',
    version: '0.9.0',
    title: 'A calmer, higher-contrast palette and a show/hide password toggle',
    changes: [
      'Refreshed the colour system in both themes: cleaner warm paper, deeper muted ink for long reading, lighter rules, a slightly deeper emerald in light mode and a brighter mint in dark mode. Browser theme colours and the OG card were regenerated to match.',
      'Added a show/hide password toggle to every password field: sign in, sign up, reset password and the account password change. It is a labelled button with an accessible pressed state.',
      'Polished input and button states: hover borders, colour transitions and explicit disabled styling.',
    ],
    verified: [
      'Contrast checked in both themes for ink, muted, faint and accent pairs on bg and surface: every text pair passes AA (muted ink 6.8:1 on light, 8.9:1 in dark).',
      'npm run verify passes (validation, lint, strict typecheck, 81 unit tests, 27/27 snippets, build writing 210 route shells).',
      'npm run e2e passes 63/63 including axe in light and dark; the toggle is covered by a unit test.',
      'Visual check at 1440 and 390 in light and dark on home, module, sign-in, career and plan.',
      'Production 0.9.0 deployed and verified: per-route shells, updated theme colours and og.png live; Lighthouse home 99 and module 100 (Accessibility 100).',
    ],
    deferred: [
      'Inbox receipt of a reset email in a third mail client is not independently verified.',
    ],
    quarantined: [
      'Google and GitHub OAuth remain disabled until provider credentials are configured.',
    ],
  },
  {
    date: '2026-12-22',
    version: '0.8.0',
    title:
      'A launch-ready site: per-page search cards, privacy-first stats, password reset and a career page',
    changes: [
      'Every route now ships its own static HTML shell with title, description, canonical URL, robots and Open Graph / Twitter tags, plus a 1200x630 social card. cleanUrls and a 404 shell replace the single-page fallback.',
      'Added first-party aggregate page counts (UTC day, public path, count only) with POST /api/views, GET /api/stats and a /stats page. No cookies, IP storage or per-user history; paths under 3 views are hidden. Privacy page updated.',
      'Password reset by email now works when EMAIL_FROM and a free Brevo or Resend key are configured; signed-in users can change their password on /account. Forgot and reset pages explain when email reset is off.',
      'Added /career: turn saved proofs into resume Markdown, a five-prompt interview story outline and a synced job-search checklist. Added .ics calendar export to /plan.',
      'Added MIT code licence and CC BY-NC-SA 4.0 content licence, CONTRIBUTING.md, issue templates, docs/email-setup.md, docs/launch.md and docs/activity-log.md.',
      'Refreshed tool stamps: Docker 29.10.2 (built and run on desktop-linux), PyTorch 2.16.0, TypeScript 7.1.2 (repository and all 27 snippets verified with TS 7.1.2).',
      'Updated Vite to 8.4.5 and patched parse5 to clear new dev-server and parser advisories.',
    ],
    verified: [
      'npm run verify passes: validation, lint, strict typecheck, 80 unit tests, 27/27 snippets and a build that writes 210 route shells plus 404.html.',
      'npm run e2e passes 63/63 including 26 routes x light/dark axe scans (52) and 3 account journeys.',
      'npm run test:auth passes against Neon including profile-less state, tombstones and aggregate views/stats.',
      'npm run test:reset passes against both the local API and production with Brevo: the email was accepted, the token reset the password and the old password stopped working.',
      'Production 0.8.0 serves per-route HTML shells with unique titles and canonicals; Lighthouse mobile on production scored 96-100 Performance and 100 Accessibility on the five audited routes.',
      'npm run check:versions reports 0 behind; the rest are current, baseline or manual checks.',
    ],
    quarantined: [
      'Google and GitHub OAuth remain disabled until provider credentials are configured.',
      'Inbox receipt of a reset email in a third mail client is not independently verified.',
    ],
    deferred: [
      'DSA, systems and interview-prep modules remain outside the current 31-module path.',
    ],
  },
  {
    date: '2026-12-16',
    version: '0.7.0',
    title: 'Multi-device merge with deletion tombstones and a ruled secondary-page pass',
    changes: [
      'Notes and pins now record deletion tombstones, so a merge keeps a deletion made on another device instead of resurrecting the old copy.',
      'Browsers linked to an account reconcile both copies on every load with the merge rule and push the result when it differs; push errors are shown instead of being swallowed.',
      'Replaced page-structure cards and eyebrow labels with ruled sections on claims, glossary, sources, playbook, module facts, phase, plan, start, notes, corrections, trends and about. Quiz questions and the proof workflow remain the only card surfaces.',
      'Glossary source links sit on their own line instead of running into the definition.',
      'Migration 0003 adds the tombstones jsonb column to the profile anchor row.',
    ],
    verified: [
      '71 unit tests and 54 Playwright tests pass, including a new multi-device journey: device two edits merge, a deletion reaches the server, and a stale device cannot resurrect the deleted note.',
      'Authorization tests pass against Neon for tombstones and reject unknown tombstone keys with 400.',
      'Visual check at 1440 and 390 for the reworked pages; no horizontal overflow.',
      'Docker Desktop still reported 4.90.0 / engine 29.7.2 during this build, so the Docker stamp stays 29.7.2.',
    ],
    quarantined: [
      'Google and GitHub OAuth remain disabled until provider credentials are configured.',
    ],
    deferred: [
      'Docker 29.10.2 needs a Docker Desktop restart or upgrade on this machine before the image can be rebuilt and stamped.',
    ],
  },
  {
    date: '2026-12-16',
    version: '0.6.0',
    title: 'Safe first-sign-in merge and profile-less sync',
    changes: [
      'First sign-in on a browser with guest progress now offers Merge with account, which keeps both histories and the newest version of each record.',
      'Saved state no longer requires a weekly plan: the profile row is an anchor whose plan fields can be null, so module progress, notes and proofs sync before a plan exists.',
      'hasProgress now counts placement, weekly review, tool state and the streak toggle, so those records are never treated as empty.',
      'Unparseable dates in a state write return 400 instead of a server error.',
      'Re-checked pgvector 1.0.0, scikit-learn 1.10.0, Transformers 5.27.1 and PEFT 0.22.0 against current documentation and moved their stamps.',
      'Removed the remaining Not found eyebrow labels from the module, phase and playbook error pages.',
    ],
    verified: [
      'All 65 unit tests and 53 Playwright tests pass, including a new first-sign-in merge journey and 44 axe scans.',
      'Authorization tests pass against Neon: profile and profile-less state writes, export, cross-user isolation, bad-date 400 and delete.',
      'Lighthouse mobile on production: Performance 97-100 and accessibility 100 on home, module, harnesses, sign-in and verification.',
      'check:links reports 200/200 reachable; check:stale reports no claims past review.',
      'Docker 29.7.2 remains the only version stamp behind (latest 29.10.2); Docker Desktop 4.102.0 is available via winget.',
    ],
    quarantined: [
      'Google and GitHub OAuth remain disabled until provider credentials are configured.',
    ],
    deferred: [
      'Docker 29.10.2 needs a Docker Desktop upgrade before the image can be rebuilt and stamped.',
      'Merge has no deletion tombstones; a record deleted on one side can return from the other copy.',
    ],
  },
  {
    date: '2026-12-06',
    version: '0.5.1',
    title: 'Deep links, review dates and advisory patches',
    changes: [
      'Fixed production deep links: every route now serves the app on a direct visit or refresh instead of returning 404.',
      'Re-checked the Neon Free plan limits against the pricing page updated 2026-12-01; the figures are unchanged and the claim moves to its next review window.',
      'Patched the critical cross-spawn and low minimatch dev advisories.',
      'The weekly check now closes superseded drift reports instead of leaving one open issue per Monday.',
    ],
    verified: [
      'Deep links verified on production against the deployed build; /path, /verification, /module/f-git and /cheatsheets returned 404 before the fix.',
      "npm audit reports 4 moderate dev-only advisories in drizzle-kit's esbuild chain; the cross-spawn critical is resolved.",
      'The full local suite passes: validation, lint, strict typecheck, 60 unit tests, 27/27 snippets and 52/52 e2e including 44 axe scans.',
      'check:links reports 200/200 sources reachable on 6 Dec 2026.',
    ],
    quarantined: [
      'Google and GitHub OAuth remain disabled until provider credentials are configured.',
    ],
    deferred: [
      'The next production deploy of this fix needs an explicit go-ahead because it auto-deploys from main.',
    ],
  },
  {
    date: '2026-11-19',
    version: '0.5.0',
    title: 'A reading-first redesign and an agent-ready library',
    changes: [
      'Rebuilt the dashboard as a ledger and ruled sections instead of six stacked cards. The next proof is now the focal block.',
      'Rebuilt the cheatsheet index as a dense ruled index with title, when-to-use, phase, tags and version stamp in one row.',
      'Refined the cheatsheet detail rail, squared the corners across the UI, and moved page actions below the lede on mobile.',
      'Added `/for-agents`, `llms.txt` and `llms-full.txt`, plus a copyable study brief on every module and cheatsheet.',
      'Added a 2027 readiness cheatsheet and a 2027 lens on the path page.',
      'Built and ran the cheatsheet Dockerfile against a minimal Node app on Docker 29.7.2 and `node:24-alpine`; the container ran non-root and returned the test response.',
    ],
    verified: [
      'The Docker image built and ran successfully on 29.7.2 against a minimal Node app; Docker 29.10.0 remains a review item.',
      'TypeScript 7.0.2 typechecked the repository and snippets; the dev compiler remains 6.0.3 for typescript-eslint compatibility.',
      'PostgreSQL 18.6 matched all seven SQL snippets on Neon; 18.7 remains a baseline review item.',
      'Lighthouse mobile: home 100, module 99, harnesses 100, sign-in 100, verification 100; accessibility 100.',
      'The Vercel preview accepted sign-up, sign-in, state PUT/GET and account deletion.',
    ],
    quarantined: [
      'Google and GitHub OAuth remain disabled until provider credentials are configured.',
    ],
    deferred: [
      'A Vercel production deployment is not promoted. The preview is verified.',
      'The strict protected-route policy is still a product decision; guest dashboard, notes and pins stay local-only.',
    ],
  },
  {
    date: '2026-11-06',
    version: '0.4.0',
    title: 'Accounts, Neon sync and a verified preview deployment',
    changes: [
      'Added email/password accounts with Better Auth 1.7.18, Neon Postgres, Drizzle migrations and a 14-table schema. Google and GitHub are wired but wait for provider credentials.',
      'Added `/signin`, `/signup` and `/account`, with guest-import choices, debounced sync, session management, JSON export and account deletion.',
      'Added a single Express function at `/api/index.ts` with a path-preserving Vercel rewrite, required by the 12-function Hobby limit.',
      'Moved the session check to a small fetch-backed hook, keeping Better Auth out of the initial page bundle (123 KB → 112 KB gzip).',
      'Converted four more cheatsheets to executed snippets: TypeScript generics, TypeScript utility types, Python typing and the retry delay schedule. The library now has 27 executed snippets.',
      'Executed the Antigravity CLI quickstart with agy 1.5.2: a workspace skill and AGENTS.md were discovered in print mode.',
      'Verified TypeScript 7.0.2 against the whole repository and PostgreSQL 18.6 against all seven SQL snippets on Neon. TypeScript stays at 6.0.3 in the dev toolchain because typescript-eslint requires <6.1.',
    ],
    verified: [
      'Preview deployment: `/api/auth/ok`, sign-up, sign-in, session, state PUT/GET and account deletion all passed against the Vercel function and Neon.',
      '`npm run test:auth`: cross-user isolation, export and delete passed.',
      '`npm run e2e`: 49/49 passed, including the account journey and 21 axe routes in two themes.',
      'TypeScript 7.0.2 typechecked the repository and the snippets; PostgreSQL 18.6 matched all seven SQL snippet outputs.',
    ],
    quarantined: [
      'Google and GitHub OAuth are not live. No client IDs or secrets are configured, so no provider login is claimed.',
    ],
    deferred: [
      'Docker 28 stays pinned. Docker 29.7.2 is installed but the daemon was unavailable, so the Dockerfile was not executed.',
      'A production deployment has not run. The preview deployment is verified.',
      'GitHub Actions has not run yet; the repository is being pushed now.',
    ],
  },
  {
    date: '2026-11-06',
    version: '0.3.0',
    title: 'Worldwide funding sources, a public verification page and spaced review',
    changes: [
      'Replaced the accelerator-specific funding arithmetic and single-country programme with worldwide sources: KPMG Venture Pulse for global venture capital and GEM 2025/2026 for entrepreneurship across 53 economies.',
      'Added Antigravity CLI and a verified five-minute setup path for all seven harnesses, including the exact skills, MCP and instruction file locations.',
      'Added `/verification`, a public audit page for claims, sources, harness checks, tool stamps and the commands that reproduce them.',
      'Added a spaced review queue: missed quiz answers return tomorrow, correct answers move further out, and the dashboard shows what is due.',
      'Expanded the axe scan from 10 to 19 routes, including phase, playbook, glossary, sources, trends, verification, dashboard and review.',
    ],
    verified: [
      'Read the KPMG Q3 2026 global Venture Pulse page and the GEM 2025/2026 Global Report on 6 Nov 2026. Only worldwide figures and findings are published.',
      'Read the Antigravity documentation for skills, MCP and rules on 6 Nov 2026, including file locations and the 24 KB per-rule limit.',
      'Replaced the accelerator-specific worked example with an illustrative post-money conversion at a $10M cap, and updated the calculator tests to match.',
    ],
    quarantined: [
      'No country-specific grant amounts or national programme figures are published. A single-country claim would need its own official page and policy-cycle review date.',
    ],
    deferred: [
      'Docker 28 and TypeScript 6.0.3 remain stamped despite newer releases. Re-verify the Dockerfile and the TypeScript snippets before bumping them.',
      'Accounts, OAuth and Neon remain deferred.',
    ],
  },
  {
    date: '2026-11-06',
    version: '0.2.0',
    title: 'Harness verification, version drift and a field-manual rebuild',
    changes: [
      `Replaced the two-entry harness table with six harnesses verified against vendor docs, with filters, exact file paths, limitations and doc links.`,
      'Added `npm run check:versions`, which compares stamped tool versions with npm, PyPI, endoflife.date and GitHub tags. The weekly workflow fails when a non-baseline tool is behind.',
      `Added two harness cheatsheets: a portable SKILL.md and the MCP config shape for each harness. The library is now ${manifest.counts.cheatsheets} entries.`,
      'Rebuilt the public visual system: self-hosted Fraunces and Instrument Sans, a horizontal interactive phase explorer, scrollspy on module pages, ruled layouts instead of card stacks, and no eyebrow labels above headings.',
    ],
    verified: [
      'Read the primary documentation for Claude Code, OpenCode, Cursor, Codex CLI, Gemini CLI and GitHub Copilot on 6 Nov 2026.',
      "Recorded Claude Code's AGENTS.md fallback rule and Google's notice that Gemini CLI was replaced by Antigravity CLI for unpaid and Google One users on 18 June 2026.",
      'Corrected the Drizzle Kit stamp: 0.31.11 is the kit version, not the Drizzle ORM version.',
      'Re-crawled 198 links: 196 reachable; the two OpenAI URLs return 403 to automated clients but are valid in a browser.',
    ],
    quarantined: [
      'Antigravity CLI was not in the matrix at this release. Its primary docs were checked before the 0.3.0 entry.',
    ],
    deferred: [
      'Docker 28 and TypeScript 6.0.3 remain stamped despite newer releases. Re-verify the Dockerfile and the TypeScript snippets before bumping them.',
      'Accounts, OAuth and Neon remain deferred.',
    ],
  },
  {
    date: '2026-11-05',
    version: '0.1.0',
    title: 'First public build',
    changes: [
      'Added 106 atomic cheatsheets across 31 modules, with 15 sourced claims and 13 source records.',
      'Added the placement check, fast-track planner, guest dashboard, quiz runner, proof workflow and notes.',
      'Added the startup tools: dilution, runway, cost-plus pricing, unit economics, interview log, outreach tracker, one-page pitch and 90-day plan.',
      'Added the trust pages: methodology, sources, claim explorer, trends, changelog, corrections, about and privacy.',
    ],
    verified: [
      'Read the DeepLearning.AI skills map, Stack Overflow 2026 survey post, MCP 2026-07-28 specification, MCP Registry page, Agent Skills specification, Neon pricing page, Vercel fair-use page and Better Auth security page on 5 Nov 2026.',
      'Corrected a seed figure: the source attribution number is 93% in the Stack Overflow post, not the 78.7% given in the build brief. The published claim uses 93%.',
      'Resolved the Neon storage conflict from the brief: the pricing page states 1 GB per project and 20 GB per account, last updated 31 Oct 2026.',
      'Published only funding arithmetic that could be checked against a primary document at the time; the worldwide rewrite landed in 0.3.0.',
    ],
    quarantined: [
      'A seed claim about an April 2026 Stack Overflow pulse survey was not verified against the linked post and is not published.',
      'A seed claim about a national startup grant programme and platform was not verified against an official programme page and is not published.',
    ],
    deferred: [
      'Accounts, Neon, Better Auth and OAuth are not enabled in this build. Public content and the guest tracker work without them.',
      'The harness comparison contains only entries whose vendor docs were checked; it is intentionally incomplete.',
      'Email verification and password reset remain out of scope until a free sender is confirmed.',
    ],
  },
]

export default function Changelog() {
  return (
    <div className="container-page">
      <PageHeader
        title="What changed, including what was removed"
        lede="Newest first. A correction keeps the old statement visible instead of quietly rewriting it; a quarantined item says why it is not published."
        breadcrumb={[{ label: 'Home', to: '/' }, { label: 'Changelog' }]}
        actions={
          <Link to="/corrections" className="text-sm font-medium text-accent link-underline">
            Corrections
          </Link>
        }
      />

      <div className="space-y-8 py-8">
        {entries.map((entry) => (
          <article key={`${entry.date}-${entry.version}`} className="border-t border-ink pt-5">
            <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-line pb-3">
              <div>
                <p className="text-xs text-faint">{entry.date}</p>
                <h2 className="mt-1 text-2xl">{entry.title}</h2>
              </div>
              <span className="mono text-[10px] uppercase tracking-wider text-faint">
                v{entry.version}
              </span>
            </div>

            <div className="mt-4 grid gap-6 lg:grid-cols-2">
              <div>
                <h3 className="mb-2 text-xs font-semibold text-ink">Added</h3>
                <ul className="space-y-2 text-sm leading-relaxed text-muted">
                  {entry.changes.map((change) => (
                    <li key={change}>— {change}</li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="mb-2 text-xs font-semibold text-ink">Verified</h3>
                <ul className="space-y-2 text-sm leading-relaxed text-muted">
                  {entry.verified.map((item) => (
                    <li key={item}>— {item}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-5 grid gap-6 lg:grid-cols-2">
              <div>
                <h3 className="mb-2 text-xs font-semibold text-ink">Quarantined</h3>
                <ul className="space-y-2 text-sm leading-relaxed text-muted">
                  {entry.quarantined.map((item) => (
                    <li key={item}>— {item}</li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="mb-2 text-xs font-semibold text-ink">Deferred</h3>
                <ul className="space-y-2 text-sm leading-relaxed text-muted">
                  {entry.deferred.map((item) => (
                    <li key={item}>— {item}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-line pt-3 text-xs text-faint">
              <span>Hosting noted:</span>
              <SourceChip claimId="V1" />
              <SourceChip claimId="N1" />
            </div>
          </article>
        ))}
      </div>
    </div>
  )
}
