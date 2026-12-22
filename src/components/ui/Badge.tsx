import {
  AlertTriangle,
  BarChart3,
  CircleCheck,
  Clock,
  FileText,
  PenLine,
  TrendingUp,
} from 'lucide-react'
import type { ClaimKind, Module, PhaseId, SourceTier } from '@/content/schema'
import { cx } from '@/lib/format'

const phaseNames: Record<PhaseId, string> = {
  F: 'Foundations',
  '1': 'Full-stack',
  '2': 'AI engineer',
  '3': 'ML engineer',
  S: 'Startup',
}

export function PhaseBadge({ phase, showName = false }: { phase: PhaseId; showName?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2">
      <span className="inline-flex h-6 min-w-6 items-center justify-center rounded-full bg-lilac px-2 font-display text-[13px] font-bold leading-none text-black">
        {phase}
      </span>
      {showName ? <span className="text-sm text-muted">{phaseNames[phase]}</span> : null}
    </span>
  )
}

const evidenceStyles: Record<ClaimKind, { label: string; className: string }> = {
  'observed-data': {
    label: 'Observed data',
    className: 'border-transparent bg-lilac text-black',
  },
  'spec-fact': {
    label: 'Official docs',
    className: 'border-transparent bg-peri text-black',
  },
  editorial: {
    label: 'Editorial',
    className: 'border-line bg-transparent text-muted',
  },
  forecast: {
    label: 'Forecast — not data',
    className: 'border-transparent bg-gold text-black',
  },
}

export function EvidenceBadge({ kind }: { kind: ClaimKind }) {
  const style = evidenceStyles[kind]
  const Icon =
    kind === 'observed-data'
      ? BarChart3
      : kind === 'spec-fact'
        ? FileText
        : kind === 'forecast'
          ? TrendingUp
          : PenLine
  return (
    <span
      className={cx(
        'inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-display text-[12px] font-semibold uppercase tracking-[0.08em] leading-none',
        style.className,
      )}
    >
      <Icon size={12} aria-hidden="true" />
      {style.label}
    </span>
  )
}

export function StaleBadge() {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border-transparent bg-peach px-2.5 py-1 font-display text-[12px] font-semibold uppercase tracking-[0.08em] leading-none text-black">
      <AlertTriangle size={12} aria-hidden="true" />
      Needs re-check
    </span>
  )
}

export function TierBadge({ tier }: { tier: SourceTier }) {
  const label =
    tier === 'primary'
      ? 'Primary source'
      : tier === 'secondary'
        ? 'Secondary source'
        : 'Community source'
  return (
    <span className="inline-flex items-center rounded-full border border-line bg-surface-2 px-2.5 py-1 font-display text-[11px] font-semibold uppercase tracking-[0.12em] leading-none text-muted">
      {label}
    </span>
  )
}

const notStarted = { label: 'Not started', className: 'text-faint', Icon: Clock }

const statusStyles: Record<string, { label: string; className: string; Icon: typeof CircleCheck }> =
  {
    done: { label: 'Done', className: 'text-gold', Icon: CircleCheck },
    proof_submitted: { label: 'Proof submitted', className: 'text-gold', Icon: CircleCheck },
    in_progress: { label: 'In progress', className: 'text-peach', Icon: Clock },
    skipped: { label: 'Skipped', className: 'text-faint', Icon: Clock },
    'not-started': notStarted,
  }

export function StatusBadge({ status }: { status?: string }) {
  const style = (status ? statusStyles[status] : undefined) ?? notStarted
  const Icon = style.Icon
  return (
    <span className={cx('inline-flex items-center gap-1.5 text-xs font-medium', style.className)}>
      <Icon size={13} aria-hidden="true" />
      {style.label}
    </span>
  )
}

export function ModuleMeta({ module }: { module: Module }) {
  return (
    <span className="mono inline-flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-faint">
      <span>
        {module.estHours.min}–{module.estHours.max} h
      </span>
      <span aria-hidden="true">·</span>
      <span>{module.quiz.length} questions</span>
      <span aria-hidden="true">·</span>
      <span>{module.cheatsheetIds.length} sheets</span>
    </span>
  )
}
