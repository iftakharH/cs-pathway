import { describe, expect, it } from 'vitest'
import { loadContent } from '../scripts/lib/load-content'
import { HARNESSES } from '../src/content/generated/harnesses'
import {
  buildSixFileHarness,
  EXAMPLE_HARNESS_INPUT,
  HARNESS_FILES,
  EMPTY_HARNESS_INPUT,
  harnessFileName,
  todayUtc,
} from '../src/lib/labs/sixFileHarness'
import {
  LOOP_BEATS,
  advanceStepper,
  chooseControl,
  collectChecklist,
  isComplete,
  startStepper,
} from '../src/lib/labs/loopStepper'
import { pickHarnesses, DEFAULT_NEEDS, type PickerNeeds } from '../src/lib/labs/harnessPicker'
import {
  buildPlan,
  RUN_RECORD_TEMPLATE,
  type PlannerInput,
} from '../src/lib/labs/orchestrationPlanner'
import { TRIAGE_CASES, scoreTriage } from '../src/lib/labs/diffTriage'

const { content, errors } = loadContent()

describe('AI coding track content', () => {
  it('loads without validation errors and has six ordered modules', () => {
    expect(errors).toEqual([])
    expect(content?.aiCoding.modules).toHaveLength(6)
    expect(content?.aiCoding.modules.map((module) => module.order)).toEqual([1, 2, 3, 4, 5, 6])
    expect(content?.aiCoding.track.id).toBe('ai-coding')
  })

  it('gives every track module sourced questions, official resources and a proof', () => {
    for (const module of content?.aiCoding.modules ?? []) {
      expect(module.quiz.length, module.id).toBeGreaterThanOrEqual(5)
      expect(
        module.resources.some((resource) => resource.officialVendor),
        module.id,
      ).toBe(true)
      expect(module.proof.rubric.length, module.id).toBeGreaterThanOrEqual(3)
      expect(module.objectives.length, module.id).toBeGreaterThanOrEqual(3)
      for (const question of module.quiz) {
        expect(question.answerIndex).toBeLessThan(question.choices.length)
        expect(question.sourceUrl.startsWith('https://')).toBe(true)
      }
    }
  })

  it('adds the editorial six-file harness claim with a primary source record', () => {
    const claim = content?.claims.find((item) => item.id === 'E2')
    expect(claim?.kind).toBe('editorial')
    expect(claim?.sourceIds).toContain('src-signum-harness')
    const source = content?.sources.find((item) => item.id === 'src-signum-harness')
    expect(source?.tier).toBe('primary')
  })
})

describe('six-file harness builder', () => {
  it('generates the six files with shared frontmatter and the project facts', () => {
    const files = buildSixFileHarness(EXAMPLE_HARNESS_INPUT, new Date('2026-12-24T00:00:00Z'))
    expect(files.map((file) => file.path)).toEqual(HARNESS_FILES.map((file) => file.path))
    for (const file of files) {
      expect(
        file.content.startsWith(
          '---\nstatus: draft\nowner: Your name\nlast_reviewed: 2026-12-24\nreview_cadence: quarterly\n---\n',
        ),
      ).toBe(true)
    }
    const agents = files.find((file) => file.id === 'agents')
    expect(agents?.content).toContain('notes-api')
    expect(agents?.content).toContain('npm test')
    expect(agents?.content).toContain('node_modules, dist, .env*')
    const architecture = files.find((file) => file.id === 'architecture')
    expect(architecture?.content).toContain('# notes-api — Architecture')
  })

  it('leaves TODO prompts when facts are missing', () => {
    const files = buildSixFileHarness(EMPTY_HARNESS_INPUT, new Date('2026-12-24T00:00:00Z'))
    const agents = files.find((file) => file.id === 'agents')
    expect(agents?.content).toContain('owner: TODO')
    expect(agents?.content).toContain('TODO: the command that starts the project')
    expect(agents?.content).toContain('TODO: the command that runs the checks')
    const security = files.find((file) => file.id === 'security')
    expect(security?.content).toContain(
      'TODO: list generated files, credentials and production config',
    )
  })

  it('names files for download and formats the UTC date', () => {
    expect(harnessFileName('AGENTS.md')).toBe('AGENTS.md')
    expect(harnessFileName('docs/PLANS.md')).toBe('PLANS.md')
    expect(todayUtc(new Date('2026-12-24T23:59:00Z'))).toBe('2026-12-24')
  })
})

describe('loop stepper', () => {
  it('walks all six beats and collects strong controls only', () => {
    let state = startStepper()
    for (const beat of LOOP_BEATS) {
      state = chooseControl(state, beat.id, beat.options.find((option) => option.strong)!.id)
      state = advanceStepper(state)
    }
    expect(isComplete(state)).toBe(true)
    const summary = collectChecklist(state)
    expect(summary.strong).toBe(LOOP_BEATS.length)
    expect(summary.weak).toBe(0)
    expect(summary.checks).toHaveLength(LOOP_BEATS.length)
  })

  it('records weak choices without adding checklist lines', () => {
    const beat = LOOP_BEATS[0]!
    const weak = beat.options.find((option) => !option.strong)!
    let state = chooseControl(startStepper(), beat.id, weak.id)
    state = advanceStepper(state)
    expect(state.beat).toBe(1)
    const summary = collectChecklist(state)
    expect(summary.strong).toBe(0)
    expect(summary.weak).toBe(1)
    expect(summary.checks).toEqual([])
  })
})

describe('harness picker', () => {
  it('shortlists active harnesses with native agents.md, skills and mcp', () => {
    const { matched, others } = pickHarnesses(HARNESSES, DEFAULT_NEEDS)
    const names = matched.map((harness) => harness.name)
    expect(names).toContain('OpenCode')
    expect(names).toContain('Cursor')
    expect(names).toContain('Codex CLI')
    expect(names).not.toContain('Claude Code')
    expect(names).not.toContain('Gemini CLI')
    const claude = others.find((item) => item.harness.name === 'Claude Code')
    expect(claude?.gaps).toEqual(['AGENTS.md is partial'])
    const gemini = others.find((item) => item.harness.name === 'Gemini CLI')
    expect(gemini?.gaps).toContain('marked legacy')
  })

  it('returns every active harness when no requirement is selected', () => {
    const needs: PickerNeeds = { agentsMd: false, skills: false, mcp: false }
    const { matched } = pickHarnesses(HARNESSES, needs)
    expect(matched.map((harness) => harness.name)).toContain('Claude Code')
    expect(matched.map((harness) => harness.name)).not.toContain('Gemini CLI')
  })
})

describe('orchestration planner', () => {
  const base: PlannerInput = { task: 'feature', risk: 'medium', areas: 'few', parallel: false }

  it('keeps a single worker when parallel is off or the change is one area', () => {
    const single = buildPlan(base)
    expect(single.split).toBe(false)
    expect(single.roles.map((role) => role.name)).toEqual(['Planner', 'Worker', 'Reviewer'])
    const oneArea = buildPlan({ ...base, parallel: true, areas: 'one' })
    expect(oneArea.split).toBe(false)
    expect(oneArea.runbook).toContain('keep it on one worker')
  })

  it('splits into bounded workers and adds gates for high risk', () => {
    const plan = buildPlan({ task: 'migration', risk: 'high', areas: 'many', parallel: true })
    expect(plan.split).toBe(true)
    expect(plan.roles.filter((role) => role.name.startsWith('Worker'))).toHaveLength(3)
    expect(plan.roles.some((role) => role.name === 'Security reviewer')).toBe(true)
    expect(plan.iterationCap).toBe(1)
    expect(plan.gates).toContain('No auto-merge: a human merges the change.')
    expect(plan.runbook).toContain('# Runbook — Migration (high risk)')
    expect(plan.recordTemplate).toBe(RUN_RECORD_TEMPLATE)
  })
})

describe('diff triage', () => {
  it('has four cases with verdicts, reasons and signals', () => {
    expect(TRIAGE_CASES).toHaveLength(4)
    for (const item of TRIAGE_CASES) {
      expect(item.signals).toHaveLength(3)
      expect(item.reason.length).toBeGreaterThan(20)
    }
  })

  it('scores answers against the expected verdicts', () => {
    const perfect = Object.fromEntries(TRIAGE_CASES.map((item) => [item.id, item.verdict]))
    expect(scoreTriage(perfect)).toEqual({ correct: 4, total: 4 })
    const reversed = Object.fromEntries(
      TRIAGE_CASES.map((item) => [item.id, item.verdict === 'accept' ? 'reject' : 'accept']),
    ) as Record<string, 'accept' | 'reject'>
    expect(scoreTriage(reversed)).toEqual({ correct: 0, total: 4 })
  })
})
