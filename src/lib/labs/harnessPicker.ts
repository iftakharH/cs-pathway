import type { Harness } from '@/content/schema'

export type PickerNeeds = {
  /** The project rules must be read from AGENTS.md (native support). */
  agentsMd: boolean
  /** The harness should support Agent Skills folders natively. */
  skills: boolean
  /** The harness should connect MCP servers natively. */
  mcp: boolean
}

export const DEFAULT_NEEDS: PickerNeeds = { agentsMd: true, skills: true, mcp: true }

export const PICKER_QUESTIONS: Array<{ key: keyof PickerNeeds; label: string; detail: string }> = [
  {
    key: 'agentsMd',
    label: 'Rules from AGENTS.md',
    detail: 'The harness reads AGENTS.md natively, not only through a different file name.',
  },
  {
    key: 'skills',
    label: 'Skills (SKILL.md folders)',
    detail: 'The harness supports Agent Skills folders natively.',
  },
  {
    key: 'mcp',
    label: 'MCP tool connections',
    detail: 'The harness connects MCP servers natively.',
  },
]

const REQUIREMENTS: Array<{
  key: keyof PickerNeeds
  field: 'agentsMd' | 'skills' | 'mcp'
  label: string
}> = [
  { key: 'agentsMd', field: 'agentsMd', label: 'AGENTS.md' },
  { key: 'skills', field: 'skills', label: 'Skills' },
  { key: 'mcp', field: 'mcp', label: 'MCP' },
]

export type PickedHarness = {
  harness: Harness
  /** Why this harness did not make the shortlist. */
  gaps: string[]
}

/**
 * Filter the verified harness records by the learner's needs. Nothing is ranked or invented:
 * a harness matches when every requested capability is native and it is not marked legacy.
 */
export function pickHarnesses(
  harnesses: Harness[],
  needs: PickerNeeds,
): { matched: Harness[]; others: PickedHarness[] } {
  const matched: Harness[] = []
  const others: PickedHarness[] = []
  for (const harness of harnesses) {
    const gaps: string[] = []
    for (const requirement of REQUIREMENTS) {
      if (!needs[requirement.key]) continue
      const value = harness[requirement.field]
      if (value !== 'native') {
        gaps.push(`${requirement.label} is ${value}`)
      }
    }
    if (harness.status === 'legacy') gaps.push('marked legacy')
    if (gaps.length === 0) matched.push(harness)
    else others.push({ harness, gaps })
  }
  return { matched, others }
}
