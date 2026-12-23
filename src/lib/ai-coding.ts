import { AICODING } from '@/content/generated/aicoding'
import type { AiCodingModule, AiCodingTrack, LabId } from '@/content/schema'

export const aiCodingTrack: AiCodingTrack = AICODING.track
export const aiCodingModules: AiCodingModule[] = AICODING.modules

const byId = new Map(aiCodingModules.map((module) => [module.id, module]))

export function getAiCodingModule(id: string | undefined): AiCodingModule | undefined {
  return id ? byId.get(id) : undefined
}

export function nextAiCodingModule(id: string): AiCodingModule | undefined {
  const index = aiCodingModules.findIndex((module) => module.id === id)
  return index >= 0 ? aiCodingModules[index + 1] : undefined
}

export function previousAiCodingModule(id: string): AiCodingModule | undefined {
  const index = aiCodingModules.findIndex((module) => module.id === id)
  return index > 0 ? aiCodingModules[index - 1] : undefined
}

export const LAB_META: Record<LabId, { name: string; summary: string }> = {
  'loop-stepper': {
    name: 'Loop stepper',
    summary:
      'Step through a scripted agent session on a synthetic repository and choose the controls that keep it reviewable.',
  },
  'six-file-builder': {
    name: 'Six-file harness builder',
    summary:
      'Turn your project facts into the six harness documents with shared frontmatter; copy or download each file.',
  },
  'harness-picker': {
    name: 'Harness picker',
    summary:
      'Answer three questions and shortlist harnesses from the verified records, with vendor doc links and stated limits.',
  },
  'orchestration-planner': {
    name: 'Orchestration planner',
    summary:
      'Turn a task, its risk and its work areas into a runbook with roles, an iteration cap, human gates and a run-record template.',
  },
  'diff-triage': {
    name: 'Diff triage',
    summary:
      'Accept or reject four synthetic agent diffs and see which signals decided the verdict.',
  },
  'run-record': {
    name: 'Run record template',
    summary:
      'Copy the run-record template to document the proof project: request, plan, prompts, diffs, verification and review.',
  },
}
