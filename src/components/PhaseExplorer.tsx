import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, CheckCircle2, Clock3, Circle } from 'lucide-react'
import type { PhaseId } from '@/content/schema'
import { moduleSummaries, phaseHours, phaseModules } from '@/lib/catalog'
import { phases, getPhase } from '@/lib/phases'
import { phaseCompletion } from '@/lib/planner'
import { useGuestState } from '@/lib/store'
import { cx, formatHours, plural } from '@/lib/format'

const shortName: Record<PhaseId, string> = {
  F: 'Foundations',
  '1': 'Full-stack',
  '2': 'AI engineer',
  '3': 'ML engineer',
  S: 'Startup',
}

// Base fill per phase pill; the selected pill turns gold. Black text on every pastel.
const baseTone: Record<PhaseId, string> = {
  F: 'bg-lilac text-black',
  '1': 'bg-peach text-black',
  '2': 'bg-lilac text-black',
  '3': 'bg-peri text-black',
  S: 'border border-line-strong bg-surface-2 text-muted',
}

export function PhaseExplorer() {
  const state = useGuestState()
  const [activeId, setActiveId] = useState<PhaseId>(() => state.placement?.recommendedPhase ?? 'F')
  const phase = getPhase(activeId)
  const modules = phaseModules(activeId)
  const hours = phaseHours(activeId)
  const progress = phaseCompletion(moduleSummaries, state.progress, state.quizzes, activeId)

  function select(id: PhaseId, focus = false) {
    setActiveId(id)
    if (focus) document.getElementById(`phase-tab-${id}`)?.focus()
  }

  function onTabKey(event: React.KeyboardEvent<HTMLButtonElement>, index: number) {
    let targetIndex: number | null = null
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
      targetIndex = (index + 1) % phases.length
    } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
      targetIndex = (index - 1 + phases.length) % phases.length
    } else if (event.key === 'Home') {
      targetIndex = 0
    } else if (event.key === 'End') {
      targetIndex = phases.length - 1
    }
    if (targetIndex === null) return
    event.preventDefault()
    const target = phases[targetIndex]
    if (target) select(target.id, true)
  }

  return (
    <section aria-label="The path, phase by phase" className="console-panel min-w-0 p-3 sm:p-4">
      <p className="eyebrow text-gold">The five phases</p>

      <div
        role="tablist"
        aria-label="Phases"
        aria-orientation="vertical"
        className="mt-2 flex flex-col gap-2"
      >
        {phases.map((item, index) => {
          const isActive = item.id === activeId
          return (
            <button
              key={item.id}
              id={`phase-tab-${item.id}`}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-controls={`phase-panel-${item.id}`}
              tabIndex={isActive ? 0 : -1}
              onClick={() => select(item.id)}
              onKeyDown={(event) => onTabKey(event, index)}
              className={cx(
                'phase-pill flex w-full items-center gap-3 rounded-full py-1.5 pl-1.5 pr-4 text-left',
                isActive ? 'bg-gold text-black' : baseTone[item.id],
              )}
            >
              <span className="inline-flex h-7 min-w-8 shrink-0 items-center justify-center rounded-full bg-black px-2.5 font-display text-[15px] font-bold leading-none text-ink">
                {item.id}
              </span>
              <span className="flex-1 truncate font-display text-base font-semibold uppercase leading-none tracking-[0.04em]">
                {shortName[item.id]}
              </span>
              <span className="font-display text-xs font-semibold uppercase leading-none tracking-[0.08em] opacity-80">
                {plural(phaseModules(item.id).length, 'module')}
              </span>
            </button>
          )
        })}
      </div>

      <p className="mono mt-3 text-xs tracking-[0.04em] text-peach">
        {activeId} — {modules.length} modules · {formatHours(hours.min, hours.max)} ·{' '}
        {progress.done}/{progress.total} done
      </p>

      {phase ? (
        <div
          key={phase.id}
          id={`phase-panel-${phase.id}`}
          role="tabpanel"
          aria-labelledby={`phase-tab-${phase.id}`}
          className="mt-3 border-t border-line pt-3"
        >
          <div className="flex items-start justify-between gap-4">
            <div>
              <h2 className="text-2xl leading-none">{phase.name}</h2>
              <p className="mt-2 max-w-md text-sm leading-relaxed text-muted">
                {phase.description}
              </p>
            </div>
            <span
              className="font-display text-5xl font-bold leading-none text-lilac"
              aria-hidden="true"
            >
              {phase.id}
            </span>
          </div>

          <div className="mt-3 grid gap-4 sm:grid-cols-2">
            <div>
              <p className="readout text-[11px] text-faint">The gate</p>
              <p className="mt-1 text-sm leading-snug text-muted">{phase.gate}</p>
            </div>
            <div>
              <p className="readout text-[11px] text-faint">What you leave with</p>
              <p className="mt-1 text-sm leading-snug text-muted">{phase.proofSummary}</p>
            </div>
          </div>

          <ul className="mt-3 border-t border-line">
            {modules.slice(0, 3).map((module) => {
              const status = state.progress[module.id]?.status
              const done = status === 'done' || status === 'proof_submitted'
              return (
                <li key={module.id} className="border-b border-line">
                  <Link to={`/module/${module.id}`} className="group flex items-center gap-3 py-2">
                    {done ? (
                      <CheckCircle2 size={14} className="shrink-0 text-gold" aria-hidden="true" />
                    ) : status === 'in_progress' ? (
                      <Clock3 size={14} className="shrink-0 text-peach" aria-hidden="true" />
                    ) : (
                      <Circle size={14} className="shrink-0 text-faint" aria-hidden="true" />
                    )}
                    <span className="min-w-0 flex-1 text-sm leading-snug text-muted group-hover:text-ink">
                      {module.title}
                    </span>
                    <span className="mono shrink-0 text-[10px] text-faint">
                      {module.estHours.min}–{module.estHours.max} h
                    </span>
                  </Link>
                </li>
              )
            })}
          </ul>

          <div className="mt-3 flex flex-wrap items-center gap-4">
            <Link
              to={`/phase/${phase.id}`}
              className="inline-flex items-center gap-1.5 font-display text-sm font-semibold uppercase tracking-[0.12em] text-gold"
            >
              Open phase {phase.id}
              <ArrowRight size={14} aria-hidden="true" />
            </Link>
            <Link
              to="/plan"
              className="text-sm text-muted underline decoration-line-strong underline-offset-4 hover:text-ink"
            >
              Put it in a weekly plan
            </Link>
          </div>
        </div>
      ) : null}
    </section>
  )
}
