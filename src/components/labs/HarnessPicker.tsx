import { ExternalLink } from 'lucide-react'
import { HARNESSES } from '@/content/generated/harnesses'
import {
  DEFAULT_NEEDS,
  PICKER_QUESTIONS,
  pickHarnesses,
  type PickerNeeds,
} from '@/lib/labs/harnessPicker'
import { isRecord, useLabState } from '@/lib/labs/useLabState'
import { cx } from '@/lib/format'
import { LAB_META } from '@/lib/ai-coding'
import { LabShell } from '@/components/labs/LabShell'

type PickerState = { needs: PickerNeeds }

function isPickerState(value: unknown): value is PickerState {
  if (!isRecord(value) || !isRecord(value.needs)) return false
  const needs = value.needs
  return (
    typeof needs.agentsMd === 'boolean' &&
    typeof needs.skills === 'boolean' &&
    typeof needs.mcp === 'boolean'
  )
}

export function HarnessPicker() {
  const [state, setState] = useLabState<PickerState>(
    'lab:harness-picker',
    { needs: DEFAULT_NEEDS },
    isPickerState,
  )
  const meta = LAB_META['harness-picker']
  const { matched, others } = pickHarnesses(HARNESSES, state.needs)

  function toggle(key: keyof PickerNeeds) {
    setState({ needs: { ...state.needs, [key]: !state.needs[key] } })
  }

  return (
    <LabShell title={meta.name} summary={meta.summary}>
      <fieldset>
        <legend className="readout text-[11px] text-faint">What does your project need?</legend>
        <div className="mt-2 flex flex-col gap-2">
          {PICKER_QUESTIONS.map((question) => {
            const on = state.needs[question.key]
            return (
              <button
                key={question.key}
                type="button"
                aria-pressed={on}
                onClick={() => toggle(question.key)}
                className={cx(
                  'w-full rounded-2xl border px-4 py-3 text-left',
                  on
                    ? 'border-gold bg-gold text-black'
                    : 'border-line bg-transparent text-ink hover:border-lilac hover:text-lilac',
                )}
              >
                <span className="block text-sm font-semibold">{question.label}</span>
                <span className={cx('mt-0.5 block text-xs', on ? 'text-black/75' : 'text-faint')}>
                  {question.detail}
                </span>
              </button>
            )
          })}
        </div>
      </fieldset>

      <h3 className="mt-5 text-xl leading-none">
        Shortlist <span className="text-gold">{matched.length}</span>
      </h3>
      <ul className="mt-3 space-y-3">
        {matched.map((harness) => (
          <li key={harness.id} className="rounded-2xl border border-line p-4">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <p className="font-display text-xl font-bold leading-none">{harness.name}</p>
              <p className="readout text-[11px] text-faint">{harness.vendor}</p>
            </div>
            <dl className="mt-3 grid grid-cols-1 gap-1.5 text-xs sm:grid-cols-[7rem_1fr]">
              <dt className="text-faint">Agents file</dt>
              <dd className="mono min-w-0 break-words text-ink">
                {harness.agentsFile ?? 'see docs'}
              </dd>
              <dt className="text-faint">Skills path</dt>
              <dd className="mono min-w-0 break-words text-ink">
                {harness.skillsPath ?? 'see docs'}
              </dd>
              <dt className="text-faint">MCP config</dt>
              <dd className="mono min-w-0 break-words text-ink">
                {harness.mcpConfig ?? 'see docs'}
              </dd>
            </dl>
            {harness.limitations?.[0] ? (
              <p className="mt-3 text-xs leading-relaxed text-peach">
                Stated limit: {harness.limitations[0]}
              </p>
            ) : null}
            <div className="mt-3 flex flex-wrap gap-3 text-xs">
              {harness.agentsMdUrl ? (
                <DocLink href={harness.agentsMdUrl} label="Rules docs" />
              ) : null}
              {harness.skillsUrl ? <DocLink href={harness.skillsUrl} label="Skills docs" /> : null}
              {harness.mcpUrl ? <DocLink href={harness.mcpUrl} label="MCP docs" /> : null}
              <DocLink href={harness.url} label="Overview" />
            </div>
          </li>
        ))}
        {matched.length === 0 ? (
          <li className="rounded-2xl border border-line p-4 text-sm text-muted">
            No active harness has all of those natively. Turn one requirement off or read the gaps
            below.
          </li>
        ) : null}
      </ul>

      {others.length > 0 ? (
        <div className="mt-5">
          <h3 className="text-base leading-none text-muted">Not on the shortlist</h3>
          <ul className="mt-2 border-t border-line">
            {others.map(({ harness, gaps }) => (
              <li
                key={harness.id}
                className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 border-b border-line py-2 text-xs"
              >
                <span className="text-ink">{harness.name}</span>
                <span className="text-faint">{gaps.join(' · ')}</span>
              </li>
            ))}
          </ul>
        </div>
      ) : null}

      <p className="mt-4 text-xs leading-relaxed text-faint">
        Read from the verified harness records (checked 6 Nov 2026) with the doc links each record
        cites. Nothing here is ranked or scored.
      </p>
    </LabShell>
  )
}

function DocLink({ href, label }: { href: string; label: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer noopener"
      className="inline-flex items-center gap-1 font-medium text-gold underline decoration-line-strong underline-offset-4"
    >
      {label}
      <ExternalLink size={11} aria-hidden="true" />
    </a>
  )
}
