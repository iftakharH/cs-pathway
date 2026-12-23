export type TaskType = 'feature' | 'bugfix' | 'refactor' | 'migration' | 'docs'
export type Risk = 'low' | 'medium' | 'high'
export type Areas = 'one' | 'few' | 'many'

export type PlannerInput = {
  task: TaskType
  risk: Risk
  areas: Areas
  parallel: boolean
}

export const PLANNER_DEFAULT: PlannerInput = {
  task: 'feature',
  risk: 'medium',
  areas: 'few',
  parallel: false,
}

export const TASK_TYPES: Array<{ id: TaskType; label: string }> = [
  { id: 'feature', label: 'Feature' },
  { id: 'bugfix', label: 'Bug fix' },
  { id: 'refactor', label: 'Refactor' },
  { id: 'migration', label: 'Migration' },
  { id: 'docs', label: 'Docs' },
]

export const RISK_LEVELS: Array<{ id: Risk; label: string }> = [
  { id: 'low', label: 'Low' },
  { id: 'medium', label: 'Medium' },
  { id: 'high', label: 'High' },
]

export const AREA_COUNTS: Array<{ id: Areas; label: string }> = [
  { id: 'one', label: '1 file area' },
  { id: 'few', label: '2–4 files' },
  { id: 'many', label: '5+ files' },
]

export type Role = { name: string; job: string; boundary: string }

export type OrchestrationPlan = {
  split: boolean
  parallel: boolean
  roles: Role[]
  iterationCap: number
  capNote: string
  gates: string[]
  runbook: string
  recordTemplate: string
}

const TASK_LABEL: Record<TaskType, string> = {
  feature: 'Feature',
  bugfix: 'Bug fix',
  refactor: 'Refactor',
  migration: 'Migration',
  docs: 'Docs',
}

const RISK_LABEL: Record<Risk, string> = { low: 'Low', medium: 'Medium', high: 'High' }

export const RUN_RECORD_TEMPLATE = `# Run record — <feature>

## Request
- Goal (one user-visible outcome):
- Constraints: file limit, dependency rule, API limits
- Verification command:

## Plan
- Approved on: <date> by: <name>
- Steps and the files each step touches:

## Prompts
- Goal, constraints and test list sent to the agent:

## Diffs
- Files changed:
- Rejected suggestions and why:

## Verification
- Command:
- Output before the change (failing test):
- Output after the change:

## Review
- Decision: accept / reject / request a smaller change
- Reason:
- Next time:
`

export function buildPlan(input: PlannerInput): OrchestrationPlan {
  const split = input.parallel && input.areas !== 'one'
  const workerCount = !split ? 1 : input.areas === 'many' ? 3 : 2
  const iterationCap = input.risk === 'low' ? 3 : input.risk === 'medium' ? 2 : 1

  const roles: Role[] = [
    {
      name: 'Planner',
      job: 'Turns the request into a numbered plan: steps, tests, verification command and risks.',
      boundary: 'Reads files only. Writes no code.',
    },
  ]
  if (split) {
    for (let index = 1; index <= workerCount; index += 1) {
      roles.push({
        name: `Worker ${index}`,
        job: `Implements work area ${index} from the approved plan, one step at a time.`,
        boundary: 'May edit only the files its step names. No shared config, no new dependencies.',
      })
    }
  } else {
    roles.push({
      name: 'Worker',
      job: 'Implements the approved plan one step at a time in this session.',
      boundary: 'May edit only the files the plan names.',
    })
  }
  roles.push({
    name: 'Reviewer',
    job: 'Reads the diff against the plan, runs the verification command and accepts or rejects with a reason.',
    boundary: 'Edits nothing; may send the change back once with a written reason.',
  })
  if (input.risk === 'high') {
    roles.push({
      name: 'Security reviewer',
      job: 'Checks auth, data, secrets and external inputs touched by the change.',
      boundary: 'Reads the diff and configuration only.',
    })
  }

  const gates: string[] = [
    'A human approves the plan before any edit starts.',
    'The reviewer runs the verification command; the worker output alone is not enough.',
    'No merge without a written accept or reject reason.',
  ]
  if (input.risk === 'high') {
    gates.push('Security review before merge for auth, data, secrets or external input changes.')
    gates.push('No auto-merge: a human merges the change.')
  }
  if (split) {
    gates.push('Merge workers in plan order, one file boundary at a time.')
  }

  const capNote =
    input.risk === 'high'
      ? 'High risk: one attempt per worker, then a human takes over the step.'
      : input.risk === 'medium'
        ? 'Medium risk: two attempts per worker, then the reviewer sees the stuck state.'
        : 'Low risk: three attempts per worker before escalating to the reviewer.'

  const handoff = [
    'Read AGENTS.md and the files listed for your step only.',
    'Files you may edit: <list from the plan>',
    'Inputs: <plan step, test list>',
    'Return: diff summary, verification command output, open questions.',
    'Stop and ask if a file outside your boundary must change.',
  ]

  const runbook = [
    `# Runbook — ${TASK_LABEL[input.task]} (${RISK_LABEL[input.risk].toLowerCase()} risk)`,
    '',
    input.parallel && !split
      ? 'Parallel was requested but the change lives in one file area: keep it on one worker and one plan.'
      : split
        ? `Split into ${workerCount} worker${workerCount === 1 ? '' : 's'} with disjoint file boundaries.`
        : 'Keep this task with one worker: one plan, one diff, one review.',
    '',
    '## Roles',
    ...roles.map((role) => `- **${role.name}** — ${role.job} ${role.boundary}`),
    '',
    '## Caps',
    `- Iteration cap: ${iterationCap} attempt${iterationCap === 1 ? '' : 's'} per worker. ${capNote}`,
    '',
    '## Gates',
    ...gates.map((gate) => `- ${gate}`),
    '',
    '## Handoff contract (paste into each worker prompt)',
    ...handoff.map((line) => `- ${line}`),
    '',
    '## Stop conditions',
    '- A worker needs a file outside its boundary.',
    '- The iteration cap is reached.',
    '- The verification command fails twice in a row.',
    '- A new dependency or secret is required.',
    '',
    '## Run record',
    'Copy the run-record template below into the repository and fill it as you go.',
    '',
  ].join('\n')

  return {
    split,
    parallel: input.parallel,
    roles,
    iterationCap,
    capNote,
    gates,
    runbook,
    recordTemplate: RUN_RECORD_TEMPLATE,
  }
}
