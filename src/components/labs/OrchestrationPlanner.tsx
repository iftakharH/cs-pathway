import { useMemo, useState } from 'react'
import { Check, Copy, Download } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import {
  AREA_COUNTS,
  PLANNER_DEFAULT,
  RISK_LEVELS,
  TASK_TYPES,
  buildPlan,
  type Areas,
  type PlannerInput,
  type Risk,
  type TaskType,
} from '@/lib/labs/orchestrationPlanner'
import { copyText, downloadText } from '@/lib/labs/copy'
import { isRecord, useLabState } from '@/lib/labs/useLabState'
import { cx } from '@/lib/format'
import { LAB_META } from '@/lib/ai-coding'
import { LabShell } from '@/components/labs/LabShell'

function isPlannerInput(value: unknown): value is PlannerInput {
  if (!isRecord(value)) return false
  return (
    TASK_TYPES.some((task) => task.id === value.task) &&
    RISK_LEVELS.some((risk) => risk.id === value.risk) &&
    AREA_COUNTS.some((area) => area.id === value.areas) &&
    typeof value.parallel === 'boolean'
  )
}

export function OrchestrationPlanner() {
  const [input, setInput] = useLabState<PlannerInput>(
    'lab:orchestration-planner',
    PLANNER_DEFAULT,
    isPlannerInput,
  )
  const [tab, setTab] = useState<'runbook' | 'record'>('runbook')
  const [copied, setCopied] = useState<string | null>(null)
  const meta = LAB_META['orchestration-planner']
  const plan = useMemo(() => buildPlan(input), [input])
  const output = tab === 'runbook' ? plan.runbook : plan.recordTemplate
  const filename = tab === 'runbook' ? 'runbook.md' : 'run-record.md'

  async function onCopy() {
    const ok = await copyText(output)
    if (!ok) return
    setCopied(tab)
    window.setTimeout(() => setCopied(null), 2000)
  }

  return (
    <LabShell title={meta.name} summary={meta.summary}>
      <div className="grid gap-3 sm:grid-cols-3">
        <PillGroup
          label="Task"
          options={TASK_TYPES}
          value={input.task}
          onChange={(task: TaskType) => setInput({ ...input, task })}
        />
        <PillGroup
          label="Risk"
          options={RISK_LEVELS}
          value={input.risk}
          onChange={(risk: Risk) => setInput({ ...input, risk })}
        />
        <PillGroup
          label="Work areas"
          options={AREA_COUNTS}
          value={input.areas}
          onChange={(areas: Areas) => setInput({ ...input, areas })}
        />
      </div>

      <div className="mt-4">
        <button
          type="button"
          aria-pressed={input.parallel}
          onClick={() => setInput({ ...input, parallel: !input.parallel })}
          className={cx(
            'w-full rounded-2xl border px-4 py-3 text-left text-sm leading-snug',
            input.parallel
              ? 'border-lilac bg-lilac text-black'
              : 'border-line text-ink hover:border-lilac hover:text-lilac',
          )}
        >
          Split across parallel workers
          <span className={cx('block text-xs', input.parallel ? 'text-black/75' : 'text-faint')}>
            Only useful when work areas are independent; one area always stays with one worker.
          </span>
        </button>
      </div>

      <div className="mt-4 rounded-2xl border border-line p-4">
        <p className="readout text-[11px] text-gold">
          {plan.split ? `${plan.roles.length} roles · split` : '1 worker · single plan'}
        </p>
        <ul className="mt-3 space-y-2">
          {plan.roles.map((role) => (
            <li key={role.name} className="text-sm leading-relaxed">
              <span className="font-semibold text-ink">{role.name}</span>{' '}
              <span className="text-muted">{role.job}</span>
            </li>
          ))}
        </ul>
        <p className="mt-3 text-xs leading-relaxed text-peach">
          Iteration cap: {plan.iterationCap} · {plan.capNote}
        </p>
        <ul className="mt-2 list-disc space-y-1 pl-4 text-xs leading-relaxed text-muted">
          {plan.gates.map((gate) => (
            <li key={gate}>{gate}</li>
          ))}
        </ul>
      </div>

      <div className="mt-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Planner output">
            {(
              [
                ['runbook', 'Runbook'],
                ['record', 'Run record template'],
              ] as const
            ).map(([id, label]) => (
              <button
                key={id}
                type="button"
                role="tab"
                aria-selected={tab === id}
                onClick={() => setTab(id)}
                className={cx(
                  'rounded-full px-3 py-1.5 font-display text-[13px] font-semibold uppercase leading-none tracking-[0.08em]',
                  tab === id
                    ? 'bg-gold text-black'
                    : 'border border-line text-muted hover:border-lilac hover:text-ink',
                )}
              >
                {label}
              </button>
            ))}
          </div>
          <div className="flex flex-wrap items-center gap-1.5">
            <Button variant="secondary" size="sm" onClick={onCopy}>
              {copied === tab ? (
                <Check size={14} aria-hidden="true" />
              ) : (
                <Copy size={14} aria-hidden="true" />
              )}
              {copied === tab ? 'Copied' : 'Copy'}
            </Button>
            <Button variant="ghost" size="sm" onClick={() => downloadText(filename, output)}>
              <Download size={14} aria-hidden="true" />
              Download .md
            </Button>
          </div>
        </div>
        <pre
          tabIndex={0}
          aria-label={tab === 'runbook' ? 'Generated runbook' : 'Run record template'}
          className="mono mt-2 max-h-[26rem] overflow-auto whitespace-pre-wrap break-words rounded-2xl border border-line bg-surface-2 p-4 text-xs leading-relaxed text-ink"
        >
          {output}
        </pre>
      </div>
    </LabShell>
  )
}

function PillGroup<T extends string>({
  label,
  options,
  value,
  onChange,
}: {
  label: string
  options: Array<{ id: T; label: string }>
  value: T
  onChange: (next: T) => void
}) {
  return (
    <div>
      <p className="readout text-[11px] text-faint">{label}</p>
      <div className="mt-2 flex flex-wrap gap-1.5">
        {options.map((option) => {
          const selected = option.id === value
          return (
            <button
              key={option.id}
              type="button"
              aria-pressed={selected}
              onClick={() => onChange(option.id)}
              className={cx(
                'rounded-full px-3 py-1.5 font-display text-[13px] font-semibold uppercase leading-none tracking-[0.06em]',
                selected
                  ? 'bg-gold text-black'
                  : 'border border-line text-muted hover:border-lilac hover:text-ink',
              )}
            >
              {option.label}
            </button>
          )
        })}
      </div>
    </div>
  )
}
