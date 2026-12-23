import { useState } from 'react'
import { ArrowLeft, ArrowRight, Bot, Clock3, ExternalLink, ShieldCheck } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import { PageHeader } from '@/components/ui/Section'
import { Button, ButtonLink } from '@/components/ui/Button'
import { EvidenceBadge, StaleBadge, StatusBadge } from '@/components/ui/Badge'
import { SourceChip } from '@/components/SourceChip'
import { Quiz } from '@/components/Quiz'
import { ProofWorkflow } from '@/components/ProofWorkflow'
import { NoteEditor } from '@/components/NoteEditor'
import { InlineText } from '@/components/InlineText'
import { LoopStepper } from '@/components/labs/LoopStepper'
import { SixFileBuilder } from '@/components/labs/SixFileBuilder'
import { HarnessPicker } from '@/components/labs/HarnessPicker'
import { OrchestrationPlanner } from '@/components/labs/OrchestrationPlanner'
import { DiffTriage } from '@/components/labs/DiffTriage'
import { RunRecordLab } from '@/components/labs/RunRecordLab'
import {
  LAB_META,
  getAiCodingModule,
  nextAiCodingModule,
  previousAiCodingModule,
} from '@/lib/ai-coding'
import { getClaim, isStale } from '@/lib/claims'
import { getModule } from '@/lib/content'
import { formatDate, formatHours } from '@/lib/format'
import { setModuleStatus, useGuestState } from '@/lib/store'
import { useActiveSection } from '@/lib/useActiveSection'
import { aiCodingModuleRouteMeta } from '@/lib/route-meta'
import { usePageMeta } from '@/lib/usePageMeta'
import type { AiCodingModule, Claim, LabId } from '@/content/schema'

const SECTION_IDS = ['objectives', 'why', 'resources', 'lab', 'quiz', 'proof', 'notes'] as const

function LabFor({ lab }: { lab: LabId }) {
  switch (lab) {
    case 'loop-stepper':
      return <LoopStepper />
    case 'six-file-builder':
      return <SixFileBuilder />
    case 'harness-picker':
      return <HarnessPicker />
    case 'orchestration-planner':
      return <OrchestrationPlanner />
    case 'diff-triage':
      return <DiffTriage />
    case 'run-record':
      return <RunRecordLab />
  }
}

export default function AiCodingModulePage() {
  const { id } = useParams()
  const module = getAiCodingModule(id)
  const state = useGuestState()
  const activeSection = useActiveSection(SECTION_IDS)
  const [briefCopied, setBriefCopied] = useState(false)
  usePageMeta(
    module
      ? aiCodingModuleRouteMeta(module)
      : {
          path: `/ai-coding/${id ?? ''}`,
          title: 'Module not found — cs-pathway',
          description: 'That AI coding module does not exist. Browse the six modules to find one.',
          noindex: true,
        },
  )

  if (!module) {
    return (
      <div className="container-page py-20">
        <h1 className="text-3xl">That module does not exist.</h1>
        <p className="mt-2 text-muted">Browse the AI coding track to find one that does.</p>
        <div className="mt-6">
          <ButtonLink to="/ai-coding">Back to AI coding</ButtonLink>
        </div>
      </div>
    )
  }

  return (
    <AiCodingModuleView
      module={module}
      activeSection={activeSection}
      briefCopied={briefCopied}
      setBriefCopied={setBriefCopied}
      status={state.progress[module.id]?.status}
    />
  )
}

function AiCodingModuleView({
  module,
  activeSection,
  briefCopied,
  setBriefCopied,
  status,
}: {
  module: AiCodingModule
  activeSection: string | null
  briefCopied: boolean
  setBriefCopied: (value: boolean) => void
  status: string | undefined
}) {
  const claims = module.claimIds
    .map((claimId) => getClaim(claimId))
    .filter((claim): claim is Claim => Boolean(claim))
  const previous = previousAiCodingModule(module.id)
  const next = nextAiCodingModule(module.id)
  const lab = LAB_META[module.lab]

  async function copyStudyBrief() {
    const rubric = module.proof.rubric.flatMap((criterion) => [
      `- ${criterion.criterion}`,
      ...Object.entries(criterion.levels).map(([level, text]) => `  ${level}: ${text}`),
    ])
    const brief = [
      `# ${module.title}`,
      '',
      module.summary,
      '',
      `Track: AI coding engine · module ${module.order} of 6`,
      '',
      '## Objectives',
      ...module.objectives.map((objective) => `- ${objective}`),
      '',
      '## Resources',
      ...module.resources.map(
        (resource) => `- ${resource.title} (${resource.publisher}): ${resource.url}`,
      ),
      '',
      '## Quiz questions',
      ...module.quiz.map((question, index) => `${index + 1}. ${question.question}`),
      '',
      `## Proof: ${module.proof.title}`,
      module.proof.brief,
      '',
      '### Rubric',
      ...rubric,
      '',
      'Quiz me one question at a time. Use only these questions and the linked sources.',
      'Do not reveal an answer before I answer. Do not add a fact that is not on this page.',
    ].join('\n')

    try {
      await navigator.clipboard.writeText(brief)
      setBriefCopied(true)
      window.setTimeout(() => setBriefCopied(false), 2200)
    } catch {
      setBriefCopied(false)
    }
  }

  return (
    <div className="container-page">
      <PageHeader
        title={module.title}
        lede={module.summary}
        breadcrumb={[
          { label: 'Home', to: '/' },
          { label: 'AI coding', to: '/ai-coding' },
          { label: module.title },
        ]}
        actions={
          <>
            <StatusBadge status={status} />
            <Button variant="ghost" size="sm" onClick={copyStudyBrief}>
              <Bot size={14} aria-hidden="true" />
              {briefCopied ? 'Brief copied' : 'Copy study brief'}
            </Button>
            <Button
              variant={status === 'in_progress' ? 'secondary' : 'primary'}
              size="sm"
              onClick={() => setModuleStatus(module.id, 'in_progress')}
            >
              <Clock3 size={14} aria-hidden="true" />
              {status === 'in_progress'
                ? 'Continue'
                : status === 'done' || status === 'proof_submitted'
                  ? 'Reopen module'
                  : 'Start module'}
            </Button>
          </>
        }
      />

      <div className="grid gap-10 py-8 lg:grid-cols-[minmax(0,1fr)_16rem]">
        <div className="min-w-0 space-y-10">
          <section id="objectives" className="scroll-mt-24">
            <h2 className="mb-3 text-xl">What you will be able to do</h2>
            <ul className="grid gap-0 sm:grid-cols-2 sm:gap-x-8">
              {module.objectives.map((objective) => (
                <li
                  key={objective}
                  className="flex items-start gap-2 border-t border-line py-2.5 text-sm leading-relaxed text-muted"
                >
                  <span className="mono mt-0.5 shrink-0 text-[10px] text-gold">→</span>
                  <span>
                    <InlineText text={objective} />
                  </span>
                </li>
              ))}
            </ul>
          </section>

          <section id="why" className="scroll-mt-24">
            <h2 className="mb-3 text-xl">Why this matters</h2>
            <p className="max-w-2xl text-sm leading-relaxed text-muted">{module.whyItMatters}</p>
            {claims.length > 0 ? (
              <div className="mt-4 border-t border-line">
                {claims.map((claim) => (
                  <div key={claim.id} className="border-b border-line py-4">
                    <div className="flex flex-wrap items-center gap-2">
                      <EvidenceBadge kind={claim.kind} />
                      {isStale(claim) ? <StaleBadge /> : null}
                      <span className="mono text-[10px] text-faint">
                        checked {formatDate(claim.verifiedAt)}
                      </span>
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-ink">
                      {claim.statement}{' '}
                      <span className="inline-flex align-baseline">
                        <SourceChip claimId={claim.id} />
                      </span>
                    </p>
                  </div>
                ))}
              </div>
            ) : null}
          </section>

          <section id="resources" className="scroll-mt-24">
            <h2 className="mb-1 text-xl">Resources</h2>
            <p className="mb-3 text-sm text-muted">
              Two or more options, at least one free and one from the official vendor. Prices and
              availability were checked on the date shown.
            </p>
            <ul className="border-t border-line">
              {module.resources.map((resource) => (
                <li key={resource.url} className="border-b border-line py-4">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div className="min-w-0">
                      <a
                        href={resource.url}
                        target="_blank"
                        rel="noreferrer noopener"
                        className="inline-flex items-center gap-1.5 text-sm font-medium text-ink hover:text-gold"
                      >
                        {resource.title}
                        <ExternalLink size={12} aria-hidden="true" />
                      </a>
                      <p className="text-xs text-muted">{resource.publisher}</p>
                    </div>
                    <div className="flex shrink-0 flex-wrap gap-1.5">
                      <span className="readout rounded-full border border-line bg-surface-2 px-2.5 py-1 text-[10px] text-muted">
                        {resource.price}
                      </span>
                      {resource.officialVendor ? (
                        <span className="readout inline-flex items-center gap-1 rounded-full border border-line bg-surface-2 px-2.5 py-1 text-[10px] text-muted">
                          <ShieldCheck size={10} aria-hidden="true" />
                          Official
                        </span>
                      ) : null}
                    </div>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{resource.why}</p>
                  <p className="mono mt-2 text-[10px] text-faint">
                    {resource.format} · checked {formatDate(resource.lastVerifiedAt)}
                  </p>
                </li>
              ))}
            </ul>
          </section>

          <section id="lab" className="scroll-mt-24">
            <LabFor lab={module.lab} />
          </section>

          <section id="quiz" className="scroll-mt-24 border-t border-line pt-8">
            <Quiz module={module} />
          </section>

          <section id="proof" className="scroll-mt-24 border-t border-line pt-8">
            <ProofWorkflow module={module} />
          </section>

          <section id="notes" className="scroll-mt-24 border-t border-line pt-8">
            <NoteEditor
              key={module.id}
              storageKey={`ai-coding:${module.id}`}
              title="Notes for this module"
              description="Write the thing you want to remember in six months. Notes stay in this browser."
              placeholder="The part that surprised me was…"
            />
          </section>

          <nav
            className="flex items-center justify-between gap-4 border-t border-line pt-6"
            aria-label="Module navigation"
          >
            {previous ? (
              <Link
                to={`/ai-coding/${previous.id}`}
                className="inline-flex items-center gap-2 text-sm text-muted hover:text-ink"
              >
                <ArrowLeft size={15} aria-hidden="true" />
                {previous.title}
              </Link>
            ) : (
              <span />
            )}
            {next ? (
              <Link
                to={`/ai-coding/${next.id}`}
                className="inline-flex items-center gap-2 text-right text-sm text-muted hover:text-ink"
              >
                {next.title}
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
            ) : null}
          </nav>
        </div>

        <aside className="space-y-4 lg:sticky lg:top-24 lg:self-start">
          <div className="border-t border-ink pt-3">
            <p className="mb-2 text-xs font-semibold text-ink">Module facts</p>
            <dl className="space-y-2 text-xs">
              <div className="flex justify-between gap-2">
                <dt className="text-faint">Estimate</dt>
                <dd className="mono text-ink">
                  {formatHours(module.estHours.min, module.estHours.max)}
                </dd>
              </div>
              <div className="flex justify-between gap-2">
                <dt className="text-faint">Quiz</dt>
                <dd className="mono text-ink">{module.quiz.length} questions</dd>
              </div>
              <div className="flex justify-between gap-2">
                <dt className="text-faint">Proof rubric</dt>
                <dd className="mono text-ink">{module.proof.rubric.length} criteria</dd>
              </div>
              <div className="flex justify-between gap-2">
                <dt className="text-faint">Lab</dt>
                <dd className="text-right text-ink">{lab.name}</dd>
              </div>
              <div className="flex justify-between gap-2">
                <dt className="text-faint">Track</dt>
                <dd className="text-right text-ink">AI coding · {module.order}/6</dd>
              </div>
            </dl>
            <p className="mono mt-3 border-t border-line pt-2 text-[9px] uppercase leading-relaxed tracking-wider text-faint">
              Time is an editorial estimate, not a promise.
            </p>
          </div>

          <nav aria-label="On this page" className="border-t border-line pt-3">
            <p className="mb-2 text-xs font-semibold text-ink">On this page</p>
            <ul className="space-y-1.5 text-sm">
              {[
                ['objectives', 'Objectives'],
                ['why', 'Why it matters'],
                ['resources', 'Resources'],
                ['lab', 'Lab'],
                ['quiz', 'Quiz'],
                ['proof', 'Proof'],
                ['notes', 'Notes'],
              ].map(([anchor, label]) => {
                const isActive = activeSection === anchor
                return (
                  <li key={anchor}>
                    <a
                      href={`#${anchor}`}
                      aria-current={isActive ? 'location' : undefined}
                      className={
                        isActive
                          ? 'inline-flex items-center gap-2 font-medium text-gold'
                          : 'inline-flex items-center gap-2 text-muted hover:text-gold'
                      }
                    >
                      <span
                        className={
                          isActive
                            ? 'h-1.5 w-1.5 rounded-full bg-gold'
                            : 'h-1.5 w-1.5 rounded-full bg-line-strong'
                        }
                        aria-hidden="true"
                      />
                      {label}
                    </a>
                  </li>
                )
              })}
            </ul>
          </nav>

          {module.prerequisites.length > 0 ? (
            <div className="border-t border-line pt-3">
              <p className="mb-2 text-xs font-semibold text-ink">Builds on</p>
              <ul className="space-y-1 text-xs text-muted">
                {module.prerequisites.map((prerequisiteId) => {
                  const trackModule = getAiCodingModule(prerequisiteId)
                  if (trackModule) {
                    return (
                      <li key={prerequisiteId}>
                        <Link to={`/ai-coding/${trackModule.id}`} className="link-underline">
                          {trackModule.title}
                        </Link>
                      </li>
                    )
                  }
                  const pathModule = getModule(prerequisiteId)
                  return pathModule ? (
                    <li key={prerequisiteId}>
                      <Link to={`/module/${pathModule.id}`} className="link-underline">
                        {pathModule.title}
                      </Link>
                    </li>
                  ) : null
                })}
              </ul>
            </div>
          ) : null}
        </aside>
      </div>
    </div>
  )
}
