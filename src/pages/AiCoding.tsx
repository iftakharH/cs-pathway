import { useState } from 'react'
import { ArrowRight, CheckCircle2 } from 'lucide-react'
import { Link } from 'react-router-dom'
import { PageHeader } from '@/components/ui/Section'
import { ButtonLink } from '@/components/ui/Button'
import { SourceChip } from '@/components/SourceChip'
import { aiCodingModules, aiCodingTrack, LAB_META, getAiCodingModule } from '@/lib/ai-coding'
import { HARNESS_FILES } from '@/lib/labs/sixFileHarness'
import { useGuestState } from '@/lib/store'
import { cx, formatHours, plural } from '@/lib/format'

const baseTone: Record<number, string> = {
  1: 'bg-peach text-black',
  2: 'bg-lilac text-black',
  3: 'bg-peri text-black',
  4: 'bg-peach text-black',
  5: 'bg-lilac text-black',
}

const FILE_PURPOSE: Record<string, string> = {
  'AGENTS.md': 'The map: commands, boundaries and links to the other five files.',
  'ARCHITECTURE.md': 'Components, critical flows, data and known risks.',
  'docs/PLANS.md': 'What is in flight, what is next, what is out of scope.',
  'docs/RELIABILITY.md': 'Critical journeys, service levels, failure modes and recovery.',
  'docs/SECURITY.md': 'Trust boundaries, sensitive data and review triggers.',
  'docs/QUALITY_SCORE.md': 'The definition of done, quality dimensions and review policy.',
}

export default function AiCoding() {
  const state = useGuestState()
  const [activeId, setActiveId] = useState<string>(() => {
    const inProgress = aiCodingModules.find(
      (module) => state.progress[module.id]?.status === 'in_progress',
    )
    return inProgress?.id ?? aiCodingModules[0]?.id ?? ''
  })
  const active = getAiCodingModule(activeId) ?? aiCodingModules[0]
  const first = aiCodingModules[0]

  return (
    <div className="container-page">
      <PageHeader
        title={aiCodingTrack.title}
        lede={aiCodingTrack.lede}
        breadcrumb={[{ label: 'Home', to: '/' }, { label: 'AI coding' }]}
        actions={
          <>
            {first ? (
              <ButtonLink to={`/ai-coding/${first.id}`} size="sm">
                Start module {first.order}
                <ArrowRight size={14} aria-hidden="true" />
              </ButtonLink>
            ) : null}
            <ButtonLink to="/harnesses" variant="secondary" size="sm">
              Harness records
            </ButtonLink>
          </>
        }
      />

      <div className="grid gap-6 py-8 xl:grid-cols-[1.05fr_0.95fr] xl:items-start">
        {active ? (
          <section aria-label="The six modules" className="console-panel min-w-0 p-3 sm:p-4">
            <p className="eyebrow text-gold">The six modules</p>
            <div className="mt-2 flex flex-col gap-2">
              {aiCodingModules.map((module) => {
                const selected = module.id === active.id
                const tone =
                  baseTone[module.order] ?? 'border border-line-strong bg-surface-2 text-muted'
                return (
                  <button
                    key={module.id}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => setActiveId(module.id)}
                    className={cx(
                      'phase-pill flex w-full items-center gap-3 rounded-full py-1.5 pl-1.5 pr-4 text-left',
                      selected ? 'bg-gold text-black' : tone,
                    )}
                  >
                    <span className="inline-flex h-7 min-w-8 shrink-0 items-center justify-center rounded-full bg-black px-2.5 font-display text-[15px] font-bold leading-none text-ink">
                      {module.order}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block font-display text-base font-semibold uppercase leading-[1.05] tracking-[0.04em]">
                        {module.title}
                      </span>
                      <span className="mt-1 block font-display text-xs font-semibold uppercase leading-none tracking-[0.08em] opacity-75">
                        {LAB_META[module.lab].name}
                      </span>
                    </span>
                    <span className="hidden shrink-0 font-display text-xs font-semibold uppercase leading-none tracking-[0.08em] opacity-80 sm:inline">
                      {formatHours(module.estHours.min, module.estHours.max)}
                    </span>
                  </button>
                )
              })}
            </div>

            <p className="mono mt-3 text-xs tracking-[0.04em] text-peach">
              {active.order} — {LAB_META[active.lab].name} ·{' '}
              {formatHours(active.estHours.min, active.estHours.max)} ·{' '}
              {plural(active.quiz.length, 'question')}
            </p>

            <div className="mt-3 border-t border-line pt-3">
              <h2 className="text-2xl leading-none">{active.title}</h2>
              <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted">{active.summary}</p>
              <ul className="mt-3 grid gap-1.5">
                {active.objectives.slice(0, 3).map((objective) => (
                  <li key={objective} className="flex items-start gap-2 text-sm text-muted">
                    <CheckCircle2
                      size={14}
                      className="mt-0.5 shrink-0 text-gold"
                      aria-hidden="true"
                    />
                    {objective}
                  </li>
                ))}
              </ul>
              <p className="mt-3 text-xs leading-relaxed text-faint">
                Lab: {LAB_META[active.lab].summary}
              </p>
              <div className="mt-3 flex flex-wrap items-center gap-4">
                <Link
                  to={`/ai-coding/${active.id}`}
                  className="inline-flex items-center gap-1.5 font-display text-sm font-semibold uppercase tracking-[0.12em] text-gold"
                >
                  Open module {active.order}
                  <ArrowRight size={14} aria-hidden="true" />
                </Link>
                <span className="text-xs text-faint">Proof: {active.proof.title}</span>
              </div>
            </div>
          </section>
        ) : null}

        <div className="flex min-w-0 flex-col gap-6">
          <section className="console-panel p-4 sm:p-5">
            <h2 className="text-2xl leading-none">The six files</h2>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted">
              One file per question a coding agent asks before it edits. The builder in module 2
              scaffolds all six for your project, with shared frontmatter and TODO prompts.
            </p>
            <ul className="mt-4 border-t border-line">
              {HARNESS_FILES.map((file) => (
                <li key={file.id} className="border-b border-line py-2.5">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                    <span className="mono text-xs text-ink">{file.path}</span>
                    <span className="text-xs text-lilac">{file.question}</span>
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-faint">
                    {FILE_PURPOSE[file.path]}
                  </p>
                </li>
              ))}
            </ul>
            <p className="mt-3 text-xs leading-relaxed text-faint">
              Frontmatter on every file: status, owner, last_reviewed, review_cadence.{' '}
              <span className="inline-flex align-baseline">
                <SourceChip claimId="E2" />
              </span>
            </p>
          </section>

          <section className="console-panel p-4 sm:p-5">
            <h2 className="text-2xl leading-none">The proof is a run record</h2>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted">
              Every module ends with a proof. For this track it is one small feature shipped through
              the loop — with the request, plan, prompts, diffs, verification output and review
              decisions kept in a run record file next to the code.
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-4">
              <ButtonLink to="/ai-coding/a6-ship" variant="secondary" size="sm">
                Open the proof module
                <ArrowRight size={14} aria-hidden="true" />
              </ButtonLink>
              <p className="text-xs leading-relaxed text-faint">
                Grounded in the 2026 survey ({' '}
                <span className="inline-flex align-baseline">
                  <SourceChip claimId="C3" />
                </span>{' '}
                ) and the six-file harness ({' '}
                <span className="inline-flex align-baseline">
                  <SourceChip claimId="E2" />
                </span>{' '}
                ).
              </p>
            </div>
          </section>
        </div>
      </div>
    </div>
  )
}
