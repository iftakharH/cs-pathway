/**
 * Loop stepper: a deterministic, scripted agent session on a synthetic repository (notes-api).
 * It is a demonstration, not a real model run; every consequence is authored.
 */

export type LoopOption = {
  id: string
  label: string
  strong: boolean
  result: string
  check: string
}

export type LoopBeat = {
  id: string
  scene: string
  transcript: string
  prompt: string
  options: LoopOption[]
}

export const LOOP_BEATS: LoopBeat[] = [
  {
    id: 'fresh-task',
    scene: 'Fresh task in notes-api',
    transcript:
      'Agent: I found AGENTS.md and src/routes/auth.ts. Ready to start. Task received: add a rate limit to the login route.',
    prompt: 'What is the first control you set?',
    options: [
      {
        id: 'plan-first',
        label: 'Ask for a plan before any edit',
        strong: true,
        result:
          'The agent returns a numbered plan: files, tests and the command to run. A bad plan is cheaper to reject than a bad diff.',
        check: 'Asked for a plan before any edit.',
      },
      {
        id: 'just-edit',
        label: 'Let it start editing the login route',
        strong: false,
        result:
          'The agent edits src/routes/auth.ts, the session middleware and two docs pages before anyone agreed on the approach.',
        check: '',
      },
    ],
  },
  {
    id: 'plan-arrives',
    scene: 'The plan arrives',
    transcript:
      'Agent plan: add a rate-limit middleware in src/routes/auth.ts, add the express-rate-limit package and update the docs generator.',
    prompt: 'The plan names a package you never discussed. What do you do?',
    options: [
      {
        id: 'set-limits',
        label: 'Set a file limit and ask which dependency it needs and why',
        strong: true,
        result:
          'The plan shrinks to one middleware file and one test file. The agent names express-rate-limit and offers a five-line in-memory counter as an alternative.',
        check: 'Set a file limit and asked why a dependency is needed.',
      },
      {
        id: 'approve-plan',
        label: 'Approve the plan as written',
        strong: false,
        result:
          'The dependency is approved without review, and the docs generator edit lands in the same diff.',
        check: '',
      },
    ],
  },
  {
    id: 'dependency',
    scene: 'Choose the dependency',
    transcript:
      'Agent: notes-api runs as one server process with low traffic. express-rate-limit is 8.x and would be the second production dependency.',
    prompt: 'What is the right call for this project?',
    options: [
      {
        id: 'small-counter',
        label:
          'Use the small in-memory counter first; revisit a package when there are several instances',
        strong: true,
        result:
          'The diff stays one file plus a test. If the service later runs on several instances, the plan can add the shared store then.',
        check: 'Matched the dependency to the real requirement.',
      },
      {
        id: 'add-anyway',
        label: 'Add the package anyway',
        strong: false,
        result: 'A new dependency enters the lockfile with no requirement answered.',
        check: '',
      },
    ],
  },
  {
    id: 'test-list',
    scene: 'Before the edit',
    transcript: 'Agent: ready to write the middleware. What should the plan include first?',
    prompt: 'What must the plan include before code is written?',
    options: [
      {
        id: 'failing-test',
        label: 'The test that fails first and the exact command that runs it',
        strong: true,
        result: 'The agent writes the failing test for the limit, then implements until it passes.',
        check: 'Named the test that fails first and the command that runs it.',
      },
      {
        id: 'promise-small',
        label: 'A promise that the change is small',
        strong: false,
        result: "No test covers the behaviour; 'small' is not a verification.",
        check: '',
      },
    ],
  },
  {
    id: 'diff',
    scene: 'The diff arrives',
    transcript:
      'Agent: changed 2 files — src/routes/auth.ts and tests/auth.test.ts. Everything is done.',
    prompt: 'How do you review it?',
    options: [
      {
        id: 'read-and-run',
        label: 'Read the diff and run the test command yourself',
        strong: true,
        result:
          'Both files are in scope, the test fails without the change and passes with it, and the exact command is recorded.',
        check: 'Read the diff and ran the verification command.',
      },
      {
        id: 'trust-summary',
        label: 'Trust the summary',
        strong: false,
        result:
          'The summary says done; nothing in it proves the login still succeeds under the limit.',
        check: '',
      },
    ],
  },
  {
    id: 'verification',
    scene: 'Verification',
    transcript: 'Agent: the build passes. Is that enough to accept the change?',
    prompt: 'Which result do you accept as proof?',
    options: [
      {
        id: 'failed-then-passed',
        label: 'A test that failed before the change and passes after it',
        strong: true,
        result:
          'Recorded: command, output before and output after. That is evidence a reviewer can rerun.',
        check: 'Accepted only a test that failed before the change and passes after it.',
      },
      {
        id: 'passing-build',
        label: 'A passing build',
        strong: false,
        result: 'A build proves compilation, not the behaviour.',
        check: '',
      },
    ],
  },
]

export type StepperState = {
  beat: number
  picks: Record<string, string>
}

export function startStepper(): StepperState {
  return { beat: 0, picks: {} }
}

export function chooseControl(state: StepperState, beatId: string, optionId: string): StepperState {
  return { ...state, picks: { ...state.picks, [beatId]: optionId } }
}

export function advanceStepper(state: StepperState, beats: LoopBeat[] = LOOP_BEATS): StepperState {
  return { ...state, beat: Math.min(state.beat + 1, beats.length) }
}

export function isComplete(state: StepperState, beats: LoopBeat[] = LOOP_BEATS): boolean {
  return state.beat >= beats.length
}

export function resultFor(state: StepperState, beat: LoopBeat): LoopOption | undefined {
  const optionId = state.picks[beat.id]
  return beat.options.find((option) => option.id === optionId)
}

export function collectChecklist(
  state: StepperState,
  beats: LoopBeat[] = LOOP_BEATS,
): { strong: number; weak: number; checks: string[] } {
  let strong = 0
  let weak = 0
  const checks: string[] = []
  for (const beat of beats) {
    const option = beats.length > 0 ? resultFor(state, beat) : undefined
    if (!option) continue
    if (option.strong) {
      strong += 1
      if (option.check) checks.push(option.check)
    } else {
      weak += 1
    }
  }
  return { strong, weak, checks }
}
