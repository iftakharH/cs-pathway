import { CheckCircle2, RotateCcw, XCircle } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { TRIAGE_CASES, scoreTriage, type TriageVerdict } from '@/lib/labs/diffTriage'
import { isRecord, useLabState } from '@/lib/labs/useLabState'
import { cx } from '@/lib/format'
import { LAB_META } from '@/lib/ai-coding'
import { LabShell } from '@/components/labs/LabShell'

type TriageState = { answers: Record<string, TriageVerdict> }

function isTriageState(value: unknown): value is TriageState {
  if (!isRecord(value) || !isRecord(value.answers)) return false
  return Object.values(value.answers).every(
    (answer) => answer === undefined || answer === 'accept' || answer === 'reject',
  )
}

const EMPTY: TriageState = { answers: {} }

export function DiffTriage() {
  const [state, setState] = useLabState<TriageState>('lab:diff-triage', EMPTY, isTriageState)
  const meta = LAB_META['diff-triage']
  const answered = Object.keys(state.answers).length
  const score = scoreTriage(state.answers)

  function recordAnswer(id: string, verdict: TriageVerdict) {
    if (state.answers[id]) return
    setState({ answers: { ...state.answers, [id]: verdict } })
  }

  return (
    <LabShell title={meta.name} summary={meta.summary}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="readout text-[11px] text-gold">
          {answered} of {TRIAGE_CASES.length} triaged
        </p>
        <Button variant="ghost" size="sm" onClick={() => setState(EMPTY)}>
          <RotateCcw size={14} aria-hidden="true" />
          Start over
        </Button>
      </div>

      <ol className="mt-3 space-y-4">
        {TRIAGE_CASES.map((item, index) => {
          const chosen = state.answers[item.id]
          const correct = chosen === item.verdict
          return (
            <li key={item.id} className="rounded-2xl border border-line p-4">
              <p className="readout text-[11px] text-faint">
                Diff {index + 1} of {TRIAGE_CASES.length}
              </p>
              <h3 className="mt-1 text-xl leading-[1.05]">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                <span className="text-ink">Request:</span> {item.request}
              </p>
              <pre
                tabIndex={0}
                aria-label={`${item.title} diff`}
                className="mono mt-3 max-h-64 overflow-auto whitespace-pre-wrap break-words rounded-2xl bg-surface-2 p-3 text-xs leading-relaxed text-ink"
              >
                {item.diff}
              </pre>

              {!chosen ? (
                <div className="mt-3 flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => recordAnswer(item.id, 'accept')}
                    className="rounded-full bg-gold px-5 py-2 font-display text-sm font-semibold uppercase leading-none tracking-[0.1em] text-black hover:bg-[#ffdd96]"
                  >
                    Accept
                  </button>
                  <button
                    type="button"
                    onClick={() => recordAnswer(item.id, 'reject')}
                    className="rounded-full border border-line-strong px-5 py-2 font-display text-sm font-semibold uppercase leading-none tracking-[0.1em] text-ink hover:border-peach hover:text-peach"
                  >
                    Reject
                  </button>
                </div>
              ) : (
                <div className="mt-3 rounded-2xl border border-line bg-surface-2 p-3">
                  <p className="flex items-center gap-1.5 text-sm font-semibold text-ink">
                    {correct ? (
                      <CheckCircle2 size={15} className="text-gold" aria-hidden="true" />
                    ) : (
                      <XCircle size={15} className="text-peach" aria-hidden="true" />
                    )}
                    {correct ? 'Correct call' : 'Not the call a reviewer should make'} — verdict:{' '}
                    {item.verdict === 'accept' ? 'accept' : 'reject'}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{item.reason}</p>
                  <ul className="mt-3 flex flex-wrap gap-1.5">
                    {item.signals.map((signal) => (
                      <li
                        key={signal.label}
                        className={cx(
                          'rounded-full px-2.5 py-1 font-display text-[12px] font-semibold uppercase leading-none tracking-[0.06em]',
                          signal.present ? 'bg-lilac text-black' : 'border border-line text-faint',
                        )}
                      >
                        {signal.present ? 'Present' : 'Missing'} · {signal.label}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </li>
          )
        })}
      </ol>

      {answered === TRIAGE_CASES.length ? (
        <p className="mt-4 text-lg text-ink">
          You called <span className="text-gold">{score.correct}</span> of {score.total}.
        </p>
      ) : null}

      <p className="mt-4 text-xs leading-relaxed text-faint">
        These four diffs are synthetic examples written for this lab. Your answers are saved in this
        browser and sync when you sign in.
      </p>
    </LabShell>
  )
}
