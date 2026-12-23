/**
 * Deterministic six-file harness scaffold.
 * The file split, shared frontmatter and section intent follow the harness scaffold described in
 * the Signum repository (v4.21.10); the prompts below are written for cs-pathway.
 */

export type ProjectType = 'web-app' | 'api' | 'cli' | 'library'

export const PROJECT_TYPES: Array<{ id: ProjectType; label: string; surface: string }> = [
  { id: 'web-app', label: 'Web app', surface: 'browser UI, server routes, database' },
  { id: 'api', label: 'API or service', surface: 'HTTP handlers, background jobs, database' },
  { id: 'cli', label: 'CLI tool', surface: 'command entrypoints, local files' },
  { id: 'library', label: 'Library', surface: 'public package API used by other code' },
]

export type HarnessInput = {
  projectName: string
  purpose: string
  runCommand: string
  testCommand: string
  owner: string
  forbiddenPaths: string
  projectType: ProjectType
}

export const EMPTY_HARNESS_INPUT: HarnessInput = {
  projectName: '',
  purpose: '',
  runCommand: '',
  testCommand: '',
  owner: '',
  forbiddenPaths: '',
  projectType: 'web-app',
}

/** Synthetic example project used by "Load example project". */
export const EXAMPLE_HARNESS_INPUT: HarnessInput = {
  projectName: 'notes-api',
  purpose: 'A small notes API where each note has one owner and a 50-note free limit.',
  runCommand: 'npm run dev',
  testCommand: 'npm test',
  owner: 'Your name',
  forbiddenPaths: 'node_modules, dist, .env*',
  projectType: 'api',
}

export type HarnessFileId =
  'agents' | 'architecture' | 'plans' | 'reliability' | 'security' | 'quality'

export type HarnessFile = {
  id: HarnessFileId
  path: string
  question: string
  content: string
}

export const HARNESS_FILES: Array<{ id: HarnessFileId; path: string; question: string }> = [
  {
    id: 'agents',
    path: 'AGENTS.md',
    question: 'Where do I read first, and which rules override defaults?',
  },
  {
    id: 'architecture',
    path: 'ARCHITECTURE.md',
    question: 'What is this codebase actually shaped like?',
  },
  { id: 'plans', path: 'docs/PLANS.md', question: 'What is in flight right now?' },
  {
    id: 'reliability',
    path: 'docs/RELIABILITY.md',
    question: 'What must keep working, and how do I know it broke?',
  },
  {
    id: 'security',
    path: 'docs/SECURITY.md',
    question: 'What is the threat model, and what cannot be touched?',
  },
  { id: 'quality', path: 'docs/QUALITY_SCORE.md', question: 'What is the bar for done?' },
]

function orTodo(value: string, fallback: string): string {
  const trimmed = value.trim()
  return trimmed.length > 0 ? trimmed : fallback
}

function sentence(text: string, fallback: string): string {
  const value = text.trim()
  return value.length > 0 ? value : fallback
}

export function todayUtc(now: Date = new Date()): string {
  return now.toISOString().slice(0, 10)
}

function frontmatter(input: HarnessInput, date: string): string {
  return [
    '---',
    'status: draft',
    `owner: ${orTodo(input.owner, 'TODO')}`,
    `last_reviewed: ${date}`,
    'review_cadence: quarterly',
    '---',
    '',
  ].join('\n')
}

function projectTitle(input: HarnessInput): string {
  return orTodo(input.projectName, 'project')
}

function surfaceFor(type: ProjectType): string {
  return PROJECT_TYPES.find((item) => item.id === type)?.surface ?? 'application'
}

export function buildSixFileHarness(input: HarnessInput, now: Date = new Date()): HarnessFile[] {
  const date = todayUtc(now)
  const fm = frontmatter(input, date)
  const name = projectTitle(input)
  const purpose = sentence(
    input.purpose,
    'TODO: one sentence on what this project does and who uses it.',
  )
  const run = orTodo(input.runCommand, 'TODO: the command that starts the project')
  const test = orTodo(input.testCommand, 'TODO: the command that runs the checks')
  const owner = orTodo(input.owner, 'TODO')
  const forbidden = orTodo(
    input.forbiddenPaths,
    'TODO: list generated files, credentials and production config',
  )
  const surface = surfaceFor(input.projectType)

  const agents = `${fm}# AGENTS.md

## What this project is
- ${name} — ${purpose}

## Read next
- System shape: [ARCHITECTURE.md](ARCHITECTURE.md)
- Work in flight: [docs/PLANS.md](docs/PLANS.md)
- What must keep working: [docs/RELIABILITY.md](docs/RELIABILITY.md)
- Trust boundaries: [docs/SECURITY.md](docs/SECURITY.md)
- The bar for done: [docs/QUALITY_SCORE.md](docs/QUALITY_SCORE.md)

## Commands
- Run: ${run}
- Test: ${test}
- Before calling anything done, run the test command and paste the output.

## Boundaries
- Do not touch: ${forbidden}
- Ask before adding a dependency; name what it replaces.
- One concern per change. No drive-by refactors.

## Rules that override defaults
- TODO: write the rules a generic agent would get wrong in this project.
`

  const architecture = `${fm}# ${name} — Architecture

## System shape
- ${purpose}
- Surface: ${surface}
- TODO: the runtime pieces a request passes through, in order.

## Components
| Component | Path | Responsibility | Depends on |
| --- | --- | --- | --- |
| TODO | TODO | TODO | TODO |

## Critical flows
- TODO: request or job lifecycle, end to end.
- TODO: the data write path and how it is rolled back.

## Data and state
- TODO: datastores, ownership boundaries and the schemas that matter most.

## Known risks
- TODO: bottlenecks, weak test coverage, pending migrations or drift.
`

  const plans = `${fm}# ${name} — Plans

## Now (in flight)
- TODO: current workstream, owner, status and target date.

## Next
- TODO: queued work that is allowed to start once \`Now\` is clear.

## Out of scope for now
- TODO: what an agent must not start, even if it looks useful.

## Decisions
- TODO: link the decision record or note that settled a hard-to-reverse choice.

## Archive rule
- Move finished plans instead of deleting them; add a one-line outcome and follow-up debt.
`

  const reliability = `${fm}# ${name} — Reliability

## Critical user journeys
- TODO: the flows that must keep working; link the check that covers each one.

## Service levels
- TODO: availability, latency or throughput goals if they exist; acceptable degradation.

## Failure modes and recovery
- TODO: failure mode -> how it is detected -> recovery or rollback.

## Operational checks
- TODO: health checks, deploy verification and who owns them.
`

  const security = `${fm}# ${name} — Security

## Trust boundaries
- TODO: untrusted inputs (user data, fetched pages, tool output).
- TODO: privileged surfaces and third parties that receive data.

## Secrets and sensitive data
- TODO: where secrets live, how they rotate, what never gets logged.
- Do not touch: ${forbidden}

## Auth and access
- TODO: how users sign in and which actions are the most sensitive.

## Review triggers
- TODO: changes that need a human security review before merge.
- Tool output and third-party skills are untrusted input.
`

  const quality = `${fm}# ${name} — Quality score

## Definition of done
- Tests: ${test}
- A behaviour change needs a test that failed before it and passes after it.
- Every change can be reverted in one commit.
- Docs: update the file that owns the changed surface (this set, a README section or an ADR).

## Quality dimensions
| Dimension | Minimum bar | Evidence |
| --- | --- | --- |
| Correctness | TODO | TODO |
| Tests | TODO | TODO |
| Reliability | TODO | TODO |
| Security | TODO | TODO |
| Docs parity | TODO | TODO |

## Review policy
- Owner: ${owner}
- README-only changes can merge after one review; production paths need two.
- TODO: what blocks merge and what is warning-only.

## Audit trail
- TODO: where run records, release notes and rollback notes live.
`

  const byId: Record<HarnessFileId, string> = {
    agents,
    architecture,
    plans,
    reliability,
    security,
    quality,
  }
  return HARNESS_FILES.map((file) => ({ ...file, content: byId[file.id] }))
}

export function harnessFileName(path: string): string {
  return path.split('/').pop() ?? path
}
