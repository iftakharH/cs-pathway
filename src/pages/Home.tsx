import { ArrowRight, Check } from 'lucide-react'
import { Link } from 'react-router-dom'
import { ButtonLink } from '@/components/ui/Button'
import { CodeBlock } from '@/components/CodeBlock'
import { SourceChip } from '@/components/SourceChip'
import { PhaseExplorer } from '@/components/PhaseExplorer'
import { CONTENT_MANIFEST as manifest } from '@/content/generated/manifest'
import { TRENDS as trends } from '@/content/generated/trends'
import { featuredCheat } from '@/lib/catalog'
import { cx, formatDate } from '@/lib/format'

const pillars = [
  {
    tone: 'bg-peach',
    title: 'Start where you are',
    body: 'A placement check sets your first module. A planner turns weekly hours into a week-by-week schedule and recalculates as you finish.',
    to: '/start',
    label: 'Take the check',
  },
  {
    tone: 'bg-lilac',
    title: 'Count proof, not views',
    body: 'Phase progress counts quizzes and submitted proofs. Every module ends with a brief and a rubric you score yourself against.',
    to: '/dashboard',
    label: 'See the dashboard',
  },
  {
    tone: 'bg-peri',
    title: 'Use it on the job',
    body: 'One task per entry, one to three snippets, a version stamp and a link to the exact docs section. Copy it, print it, pin it.',
    to: '/cheatsheets',
    label: 'Open the library',
  },
]

export default function Home() {
  const counts = manifest.counts
  const sample = featuredCheat

  return (
    <>
      <section className="home-hero border-b border-line">
        <div className="hero-elbow" aria-hidden="true" />
        <div className="home-console">
          <div className="min-w-0">
            <h1 className="max-w-[17ch] font-display text-[clamp(2.5rem,5.2vw,3.9rem)] font-bold uppercase leading-[0.95] tracking-[0.005em]">
              Stop collecting tutorials.{' '}
              <span className="text-gold">Start proving you can build.</span>
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
              {counts.modules} modules across five phases. Every claim carries a source and a review
              date; every cheatsheet snippet is executed in CI; every phase ends in a proof you can
              show.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
              <ButtonLink to="/start" size="lg">
                Find my starting point
                <ArrowRight size={17} aria-hidden="true" />
              </ButtonLink>
              <Link
                to="/cheatsheets"
                className="font-display text-sm font-semibold uppercase tracking-[0.14em] text-lilac underline underline-offset-4 hover:text-ink"
              >
                Browse cheatsheets
              </Link>
            </div>
            <p className="mt-4 text-xs text-faint">
              3 minutes · no account · progress saved in this browser
            </p>
          </div>

          <PhaseExplorer />
        </div>

        <div className="home-readout">
          <p className="readout text-faint">
            <b className="font-semibold text-gold">{counts.modules}</b> modules ·{' '}
            <b className="font-semibold text-gold">{counts.cheatsheets}</b> cheatsheets ·{' '}
            <b className="font-semibold text-gold">{manifest.quizCount}</b> sourced questions
          </p>
          <p className="readout text-faint">Pick a phase — its details update in place</p>
        </div>
      </section>

      <section className="container-page pt-8">
        <div className="console-panel flex flex-col gap-5 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
          <div className="min-w-0">
            <span
              className="mb-3 inline-block h-1.5 w-10 rounded-full bg-lilac"
              aria-hidden="true"
            />
            <h2 className="max-w-[24ch] text-2xl leading-[1.05] sm:text-3xl">
              Working with coding agents? Start with the AI coding engine.
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted">
              Six modules on the agent loop, the six-file harness, choosing a harness, orchestrating
              more than one agent and reviewing the diff — with five browser labs and a run-record
              proof.
            </p>
          </div>
          <ButtonLink to="/ai-coding" size="md" className="shrink-0 self-start sm:self-auto">
            Open AI coding
            <ArrowRight size={15} aria-hidden="true" />
          </ButtonLink>
        </div>
      </section>

      <section className="container-page py-14 sm:py-16">
        <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14">
          <h2 className="max-w-[15ch] text-3xl leading-[1.05] sm:text-4xl">
            A roadmap, a tracker and a library that agree with each other.
          </h2>
          <div className="grid gap-4 sm:grid-cols-3">
            {pillars.map((pillar) => (
              <div key={pillar.title} className="console-panel flex flex-col p-5">
                <span
                  className={cx('mb-4 inline-block h-1.5 w-10 rounded-full', pillar.tone)}
                  aria-hidden="true"
                />
                <h3 className="text-xl leading-[1.05]">{pillar.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{pillar.body}</p>
                <Link
                  to={pillar.to}
                  className="mt-4 inline-flex items-center gap-1 self-start font-display text-sm font-semibold uppercase tracking-[0.12em] text-gold"
                >
                  {pillar.label}
                  <ArrowRight size={14} aria-hidden="true" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-line">
        <div className="container-page grid gap-10 py-12 lg:grid-cols-[0.8fr_1.2fr] lg:items-start lg:gap-14">
          <div className="min-w-0">
            <h2 className="max-w-[12ch] text-3xl leading-[1.05] sm:text-4xl">
              Specific enough to use on a bad day.
            </h2>
            <p className="mt-4 max-w-md text-[0.9375rem] leading-relaxed text-muted">
              No essays. Each entry answers one question: when you need to do this, run that. The
              code is short, the gotchas are real, and the source link points at the docs section
              the entry was checked against.
            </p>
            <ul className="mt-6 space-y-2.5">
              {[
                'Version-stamped and dated',
                'Copy button on every snippet',
                'Runnable examples executed in CI',
                'Print-friendly, A4, two columns',
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-muted">
                  <Check size={15} className="mt-1 shrink-0 text-gold" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
            <div className="mt-7">
              <ButtonLink to={`/cheatsheet/${sample.id}`} variant="secondary">
                Open this entry
                <ArrowRight size={15} aria-hidden="true" />
              </ButtonLink>
            </div>
          </div>

          <div className="console-panel min-w-0 p-5">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <div className="min-w-0">
                <h3 className="text-xl leading-[1.05]">{sample.title}</h3>
                <p className="eyebrow mt-1.5 text-lilac">{sample.topic}</p>
              </div>
              <span className="mono rounded-full border border-line px-2.5 py-1 text-[10px] text-muted">
                {sample.tool.name} {sample.tool.version}
              </span>
            </div>
            <p className="mt-3 text-sm text-muted">{sample.whenToUse}</p>
            <div className="mt-4">
              <CodeBlock
                code={sample.snippets[0]?.code ?? ''}
                lang={sample.snippets[0]?.lang ?? 'bash'}
                caption={sample.snippets[0]?.caption}
                compact
              />
            </div>
            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="text-faint">Checked {formatDate(sample.tool.verifiedOn)}</span>
              <a
                href={sample.sourceUrl}
                target="_blank"
                rel="noreferrer noopener"
                className="font-display font-semibold uppercase tracking-[0.12em] text-gold underline decoration-line-strong underline-offset-4"
              >
                Official docs
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="container-page py-14 sm:py-16">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <div>
            <h2 className="max-w-[14ch] text-3xl leading-[1.05] sm:text-5xl">
              If we cannot link it, it is not here.
            </h2>
            <p className="mt-5 max-w-xl text-[0.9375rem] leading-relaxed text-muted">
              Every statistic and specification is a claim with a source record. The build fails
              when a claim has no primary source. Forecasts are labelled as forecasts, and claims
              past their review date show a warning instead of quietly staying up.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <ButtonLink to="/methodology" variant="secondary" size="sm">
                Read the methodology
              </ButtonLink>
              <ButtonLink to="/sources" variant="ghost" size="sm">
                See the sources
              </ButtonLink>
            </div>
          </div>

          <div className="console-panel p-5">
            <p className="text-base leading-relaxed text-ink">
              SQL passed HTML/CSS as the second most-used language in the 2026 Stack Overflow
              survey.
              <span className="ml-1.5 inline-flex align-baseline">
                <SourceChip claimId="C5" />
              </span>
            </p>
            <dl className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
              {[
                ['Observed data', 'Survey, dataset'],
                ['Official docs', 'Spec, pricing'],
                ['Editorial', 'Opinion, labelled'],
              ].map(([label, note]) => (
                <div key={label} className="border-t border-line pt-2">
                  <dt className="readout text-[11px] text-ink">{label}</dt>
                  <dd className="mt-0.5 text-[11px] text-faint">{note}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-5 text-xs leading-relaxed text-faint">
              {counts.claims} claims across {counts.sources} sources. No analytics, no tracking
              cookies, no third-party scripts.
            </p>
          </div>
        </div>
      </section>

      <section className="border-y border-line">
        <div className="container-page py-12 sm:py-16">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="text-3xl leading-[1.05] sm:text-4xl">
                What changed, and what is still uncertain
              </h2>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted">
                Three levels: observed in 2026, emerging, and forecast. A forecast is published only
                when a named institution made it and said what would prove it wrong.
              </p>
            </div>
            <ButtonLink to="/trends" variant="secondary" size="sm">
              Read the trends
            </ButtonLink>
          </div>

          <div className="mt-8">
            {trends.slice(0, 3).map((trend) => (
              <article
                key={trend.id}
                className="grid gap-3 border-t border-line py-5 md:grid-cols-[8rem_1fr]"
              >
                <p className="eyebrow text-gold">
                  {trend.level === 'observed' ? 'Observed' : 'Emerging'}
                </p>
                <div>
                  <h3 className="text-lg leading-[1.1]">{trend.title}</h3>
                  <p className="mt-1.5 max-w-3xl text-sm leading-relaxed text-muted">
                    {trend.body}
                  </p>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {trend.claimIds.map((id) => (
                      <SourceChip key={id} claimId={id} />
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="container-page py-14">
        <div className="rounded-[1.75rem] bg-lilac p-7 text-black sm:p-10">
          <div className="grid gap-8 lg:grid-cols-[1.3fr_0.7fr] lg:items-center">
            <div>
              <h2 className="max-w-[20ch] text-3xl leading-[1.02] sm:text-5xl">
                The goal is not to finish a path. It is to build something people use.
              </h2>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-black/80">
                The startup phase turns the skills into a process: talk to customers, ship a small
                product, price it, and understand the money. Every module states one honest risk.
                Nothing here promises an outcome.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
              <Link
                to="/startup"
                className="inline-flex min-h-12 items-center justify-center rounded-full bg-black px-6 font-display text-sm font-semibold uppercase tracking-[0.1em] text-ink hover:bg-[#1f1f1e]"
              >
                Explore the startup phase
              </Link>
              <Link
                to="/tools"
                className="inline-flex min-h-11 items-center justify-center rounded-full border-2 border-black px-5 font-display text-sm font-semibold uppercase tracking-[0.1em] text-black hover:bg-black hover:text-lilac"
              >
                Open the tools
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="container-page py-14">
        <div className="flex flex-col items-start justify-between gap-6 border-t border-line pt-6 sm:flex-row sm:items-center">
          <div>
            <h2 className="max-w-[22ch] text-2xl leading-[1.05] sm:text-3xl">
              Three minutes now. One proof in a few weeks.
            </h2>
            <p className="mt-2 max-w-lg text-sm text-muted">
              You do not need an account to start. Progress saves in this browser, and you can
              export it whenever you want.
            </p>
          </div>
          <ButtonLink to="/start" size="lg">
            Find my starting point
            <ArrowRight size={17} aria-hidden="true" />
          </ButtonLink>
        </div>
      </section>
    </>
  )
}
