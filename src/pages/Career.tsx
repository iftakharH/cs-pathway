import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Check, Copy, ShieldCheck } from 'lucide-react'
import { PageHeader, Callout } from '@/components/ui/Section'
import { Button, ButtonLink } from '@/components/ui/Button'
import { getModule } from '@/lib/content'
import { dueReviewItems, setToolState, useGuestState, type ProofRecord } from '@/lib/store'
import { formatDate } from '@/lib/format'

type ProofModule = NonNullable<ReturnType<typeof getModule>>

const CHECKLIST = [
  {
    id: 'projects',
    label: 'Three proof projects are public, each with a README and a working demo where possible.',
  },
  {
    id: 'resume',
    label: 'My resume has one line per proof: what I built, the stack and how I verified it.',
  },
  {
    id: 'targets',
    label: 'I listed 20 target roles or teams and one reason each fits me.',
  },
  {
    id: 'feedback',
    label: 'I asked three people who know my work for honest feedback on my portfolio.',
  },
  {
    id: 'stories',
    label: 'I rehearsed three project stories using the five prompts on this page.',
  },
  {
    id: 'mock',
    label: 'I finished one mock interview and wrote down the questions I missed.',
  },
  {
    id: 'review',
    label: 'I cleared my spaced-review queue for this week.',
  },
  {
    id: 'tracker',
    label: 'I track every application and follow up after one week.',
  },
]

const STORY_PROMPTS = [
  ['Context', 'What was the problem, who had it, and what constraint made it hard?'],
  ['Decision', 'What did you choose, what did you reject, and why?'],
  ['Evidence', 'Which tests, measurements or failure reports show that it works?'],
  ['Review', 'What would you change if you had another week? Name a real limitation.'],
  ['Ownership', 'Which part did you build or verify yourself, and what did you delegate?'],
]

function proofMarkdown(module: ProofModule, proof: ProofRecord): string {
  const lines = [
    `### ${module.title}`,
    `- Proof: ${module.proof.title}`,
    `- Completed: ${formatDate(proof.createdAt.slice(0, 10))}`,
    `- Repo: ${proof.repoUrl}`,
  ]
  if (proof.demoUrl.trim()) lines.push(`- Demo: ${proof.demoUrl.trim()}`)
  if (proof.notes.trim()) lines.push(`- Notes: ${proof.notes.trim()}`)
  const scores = module.proof.rubric
    .map((criterion) => {
      const score = proof.selfRubric[criterion.criterion]
      return `  - ${criterion.criterion}: ${score === undefined ? 'not scored' : `${score}/3`}`
    })
    .join('\n')
  lines.push('- Self-assessment:', scores)
  return lines.join('\n')
}

function downloadText(filename: string, text: string, type: string) {
  const blob = new Blob([text], { type })
  const url = URL.createObjectURL(blob)
  const anchor = document.createElement('a')
  anchor.href = url
  anchor.download = filename
  anchor.click()
  URL.revokeObjectURL(url)
}

export default function Career() {
  const state = useGuestState()
  const [copied, setCopied] = useState(false)

  const savedChecklist = state.tools['career-checklist']
  const checklist =
    savedChecklist && typeof savedChecklist === 'object' && !Array.isArray(savedChecklist)
      ? (savedChecklist as Record<string, boolean>)
      : {}
  const doneCount = CHECKLIST.filter((item) => checklist[item.id]).length

  const proofs = Object.entries(state.proofs).flatMap(([moduleId, proof]) => {
    const module = getModule(moduleId)
    return module ? [{ module, proof }] : []
  })
  const evidenceCount = Object.values(state.progress).filter(
    (item) => item.status === 'done' || item.status === 'proof_submitted',
  ).length
  const dueReviews = dueReviewItems(state).length

  const portfolio = [
    '# Proof portfolio',
    '',
    'Built from the proofs saved in cs-pathway. Edit each block into your own voice before using it.',
    '',
    ...proofs.map(({ module, proof }) => `${proofMarkdown(module, proof)}\n`),
  ].join('\n')

  async function copyPortfolio() {
    try {
      await navigator.clipboard.writeText(portfolio)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2000)
    } catch {
      setCopied(false)
    }
  }

  function toggleCheck(id: string) {
    setToolState('career-checklist', { ...checklist, [id]: !checklist[id] })
  }

  return (
    <div className="container-page">
      <PageHeader
        title="Turn proof into a career you can show"
        lede="No job or salary promises. What you can do here: turn each finished proof into a resume block, a portfolio README and an interview story, then run a job search like a checklist instead of a mood."
        breadcrumb={[{ label: 'Home', to: '/' }, { label: 'Career' }]}
        actions={
          <ButtonLink to="/path" variant="secondary">
            Open the path
          </ButtonLink>
        }
      />

      <div className="grid gap-10 py-8 lg:grid-cols-[minmax(0,1fr)_18rem] lg:gap-14">
        <div className="min-w-0 space-y-10">
          <section>
            <div className="flex flex-wrap items-end justify-between gap-3 border-b border-ink pb-2">
              <h2 className="text-2xl">1. Proof to resume blocks</h2>
              {proofs.length > 0 ? (
                <span className="mono text-[10px] uppercase tracking-wider text-faint">
                  {proofs.length} proof{proofs.length === 1 ? '' : 's'} saved
                </span>
              ) : null}
            </div>

            {proofs.length === 0 ? (
              <div className="border-b border-line py-6">
                <p className="max-w-[68ch] text-sm leading-relaxed text-muted">
                  Nothing yet. Finish a module proof (repo link, rubric scores and a short note
                  about what you built) and it appears here as a copy-ready block for your resume or
                  portfolio README.
                </p>
                <div className="mt-4">
                  <ButtonLink to="/path">Start with the first module</ButtonLink>
                </div>
              </div>
            ) : (
              <>
                <div className="flex flex-wrap items-center gap-2 border-b border-line py-4">
                  <Button size="sm" onClick={copyPortfolio}>
                    {copied ? (
                      <Check size={14} aria-hidden="true" />
                    ) : (
                      <Copy size={14} aria-hidden="true" />
                    )}
                    {copied ? 'Copied' : 'Copy all as Markdown'}
                  </Button>
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={() =>
                      downloadText('proof-portfolio.md', portfolio, 'text/markdown;charset=utf-8')
                    }
                  >
                    Download .md
                  </Button>
                  <p className="text-xs text-faint">
                    Uses the repos, notes and rubric scores saved in this browser or account.
                  </p>
                </div>
                <ul className="border-b border-line">
                  {proofs.map(({ module, proof }) => (
                    <li key={module.id} className="border-b border-line py-5 last:border-0">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <h3 className="text-lg">
                          <Link to={`/module/${module.id}#proof`} className="hover:text-accent">
                            {module.title}
                          </Link>
                        </h3>
                        <span className="mono text-[10px] text-faint">
                          {formatDate(proof.createdAt.slice(0, 10))}
                        </span>
                      </div>
                      <p className="mt-1 text-sm text-muted">{module.proof.title}</p>
                      {proof.notes.trim() ? (
                        <p className="mt-3 max-w-[68ch] whitespace-pre-wrap text-sm leading-relaxed text-ink">
                          {proof.notes}
                        </p>
                      ) : (
                        <p className="mt-3 text-sm text-muted">
                          Add a short note on the module proof to describe what you built and what
                          was hard.{' '}
                          <Link
                            to={`/module/${module.id}#proof`}
                            className="font-medium text-accent link-underline"
                          >
                            Edit the proof
                          </Link>
                        </p>
                      )}
                      <pre className="mt-3 max-w-full overflow-x-auto border-l-2 border-accent bg-surface-2/60 px-3 py-2.5 text-xs leading-relaxed text-ink">
                        {proofMarkdown(module, proof)}
                      </pre>
                    </li>
                  ))}
                </ul>
              </>
            )}
          </section>

          <section>
            <h2 className="border-b border-ink pb-2 text-2xl">2. Tell the story in five prompts</h2>
            <p className="mt-3 max-w-[68ch] text-sm leading-relaxed text-muted">
              Interviewers rarely need a feature tour. They are checking whether you can explain a
              decision, show evidence and admit a limitation. Write one paragraph per prompt for
              each proof, then say it out loud once.
            </p>
            <ol className="mt-4 border-t border-line">
              {STORY_PROMPTS.map(([label, body]) => (
                <li key={label} className="border-b border-line py-3">
                  <p className="text-sm font-medium text-ink">{label}</p>
                  <p className="mt-0.5 max-w-[68ch] text-sm leading-relaxed text-muted">{body}</p>
                </li>
              ))}
            </ol>
          </section>

          <section>
            <div className="flex flex-wrap items-end justify-between gap-2 border-b border-ink pb-2">
              <h2 className="text-2xl">3. Job-search checklist</h2>
              <span className="mono text-[10px] uppercase tracking-wider text-faint">
                {doneCount} of {CHECKLIST.length} done
              </span>
            </div>
            <p className="mt-3 max-w-[68ch] text-sm leading-relaxed text-muted">
              Saved in your progress, so it syncs with an account and survives a refresh. Tick
              honestly; a half-true checklist does not help.
            </p>
            <ul className="mt-4 border-t border-line">
              {CHECKLIST.map((item) => (
                <li key={item.id} className="border-b border-line">
                  <label className="flex min-h-11 cursor-pointer items-start gap-3 py-3 text-sm leading-relaxed">
                    <input
                      type="checkbox"
                      checked={Boolean(checklist[item.id])}
                      onChange={() => toggleCheck(item.id)}
                      className="mt-1 h-4 w-4 shrink-0 accent-[var(--accent)]"
                    />
                    <span className={checklist[item.id] ? 'text-muted line-through' : 'text-ink'}>
                      {item.label}
                    </span>
                  </label>
                </li>
              ))}
            </ul>
          </section>
        </div>

        <aside className="space-y-5 lg:sticky lg:top-24 lg:self-start">
          <div className="border-t border-ink pt-3">
            <h2 className="mb-3 text-xs font-semibold text-ink">Your evidence</h2>
            <dl className="space-y-2 text-sm">
              <div className="flex justify-between gap-2">
                <dt className="text-muted">Modules with evidence</dt>
                <dd className="mono text-ink">{evidenceCount}/31</dd>
              </div>
              <div className="flex justify-between gap-2">
                <dt className="text-muted">Proofs saved</dt>
                <dd className="mono text-ink">{proofs.length}</dd>
              </div>
              <div className="flex justify-between gap-2">
                <dt className="text-muted">Reviews due</dt>
                <dd className="mono text-ink">{dueReviews}</dd>
              </div>
            </dl>
            <div className="mt-3 flex flex-col gap-1 text-sm">
              <Link
                to="/dashboard"
                className="inline-flex items-center gap-1 font-medium text-accent"
              >
                Open dashboard
                <ArrowRight size={13} aria-hidden="true" />
              </Link>
              <Link to="/review" className="inline-flex items-center gap-1 font-medium text-accent">
                Clear due reviews
                <ArrowRight size={13} aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="border-t border-line pt-3">
            <h2 className="mb-2 text-xs font-semibold text-ink">Keep using the path</h2>
            <p className="text-xs leading-relaxed text-muted">
              Need another proof project? Pick the next unfinished module. Want to use an agent for
              research or review? The playbook has prompts and safety rules.
            </p>
            <div className="mt-2 flex flex-col gap-1 text-sm">
              <Link to="/path" className="inline-flex items-center gap-1 font-medium text-accent">
                Browse the path
                <ArrowRight size={13} aria-hidden="true" />
              </Link>
              <Link
                to="/playbook"
                className="inline-flex items-center gap-1 font-medium text-accent"
              >
                Agent playbook
                <ArrowRight size={13} aria-hidden="true" />
              </Link>
              <Link
                to="/for-agents"
                className="inline-flex items-center gap-1 font-medium text-accent"
              >
                Study with an agent
                <ArrowRight size={13} aria-hidden="true" />
              </Link>
            </div>
          </div>

          <Callout tone="warn" title="No outcome promise">
            This page is editorial guidance, not a placement service. It cannot promise a job, an
            internship, a salary or an interview. Employers and markets decide those.
          </Callout>

          <p className="flex items-start gap-2 border-t border-line pt-3 text-xs leading-relaxed text-muted">
            <ShieldCheck size={14} className="mt-0.5 shrink-0 text-accent" aria-hidden="true" />
            Every proof asks for a repo and how you verified it. If you cannot show evidence yet, go
            back to the module and build the smallest version.
          </p>
        </aside>
      </div>
    </div>
  )
}
