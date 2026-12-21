import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { PageHeader, Callout } from '@/components/ui/Section'
import { ButtonLink } from '@/components/ui/Button'
import { getCheat, getModule } from '@/lib/content'
import { getPhase } from '@/lib/phases'
import { PLAYBOOK } from '@/content/generated/playbook'
import { STATIC_ROUTE_META } from '@/lib/route-meta'
import { formatDate } from '@/lib/format'

type PageStats = {
  today: string
  todayViews: number
  last7Days: number
  last30Days: number
  allTime: number
  top: Array<{ path: string; views: number }>
  generatedAt: string
}

function labelForPath(path: string): string {
  if (path === '/') return 'Home'
  const fixed = STATIC_ROUTE_META[path]
  if (fixed) return fixed.title.replace(/ — cs-pathway$/, '')

  const moduleMatch = path.match(/^\/module\/([a-z0-9-]+)$/)
  if (moduleMatch?.[1]) return getModule(moduleMatch[1])?.title ?? path

  const cheatMatch = path.match(/^\/cheatsheet\/([a-z0-9-]+)$/)
  if (cheatMatch?.[1]) return getCheat(cheatMatch[1])?.title ?? path

  const phaseMatch = path.match(/^\/phase\/([A-Za-z0-9]+)$/)
  if (phaseMatch?.[1]) {
    const phase = getPhase(phaseMatch[1])
    return phase ? `Phase ${phase.id}: ${phase.name}` : path
  }

  const playbookMatch = path.match(/^\/playbook\/([a-z0-9-]+)$/)
  if (playbookMatch?.[1]) {
    return PLAYBOOK.find((entry) => entry.id === playbookMatch[1])?.task ?? path
  }

  const topicMatch = path.match(/^\/cheatsheets\/([a-z0-9-]+)$/)
  if (topicMatch?.[1]) return `${topicMatch[1].replace(/-/g, ' ')} cheatsheets`

  return path
}

function Stat({ label, value }: { label: string; value: number }) {
  return (
    <div className="border-t border-line pt-3">
      <dt className="text-xs text-faint">{label}</dt>
      <dd className="mono tabular mt-1 text-2xl leading-none text-ink">
        {value.toLocaleString('en-US')}
      </dd>
    </div>
  )
}

export default function Stats() {
  const [stats, setStats] = useState<PageStats | null>(null)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    let active = true
    fetch('/api/stats', { credentials: 'same-origin' })
      .then(async (response) => {
        if (!response.ok) throw new Error('Stats unavailable')
        return (await response.json()) as PageStats
      })
      .then((value) => {
        if (active) setStats(value)
      })
      .catch(() => {
        if (active) setFailed(true)
      })
    return () => {
      active = false
    }
  }, [])

  return (
    <div className="container-page">
      <PageHeader
        title="What people are using"
        lede="First-party aggregate page counts from this server. No cookies, no IP addresses, no per-person history and no third-party scripts. Pages with fewer than three views in a 30-day window are hidden."
        breadcrumb={[{ label: 'Home', to: '/' }, { label: 'Stats' }]}
        actions={
          <ButtonLink to="/privacy" variant="secondary">
            How privacy works
          </ButtonLink>
        }
      />

      {failed ? (
        <div className="py-8">
          <Callout tone="warn" title="Aggregate counts are unavailable right now">
            The database is cold or unreachable. The rest of the site works without it. Try again in
            a minute.
          </Callout>
        </div>
      ) : (
        <div className="py-8">
          <dl className="grid grid-cols-2 gap-x-6 gap-y-4 sm:grid-cols-4">
            <Stat label="Views today (UTC)" value={stats?.todayViews ?? 0} />
            <Stat label="Last 7 days" value={stats?.last7Days ?? 0} />
            <Stat label="Last 30 days" value={stats?.last30Days ?? 0} />
            <Stat label="All time" value={stats?.allTime ?? 0} />
          </dl>

          <section className="mt-10">
            <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-ink pb-2">
              <h2 className="text-2xl">Most visited pages</h2>
              <span className="mono text-[10px] uppercase tracking-wider text-faint">
                Last 30 days
              </span>
            </div>
            {!stats ? (
              <p className="border-b border-line py-4 text-sm text-muted">Loading counts…</p>
            ) : stats.top.length === 0 ? (
              <p className="border-b border-line py-4 text-sm text-muted">
                No public page has reached three views in the last 30 days yet. When people start
                reading, the busiest pages will appear here.
              </p>
            ) : (
              <ol className="border-t border-line">
                {stats.top.map((item, index) => (
                  <li key={item.path} className="border-b border-line">
                    <Link
                      to={item.path}
                      className="flex items-baseline gap-3 py-3 hover:text-accent"
                    >
                      <span className="mono w-5 shrink-0 text-[11px] text-faint">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <span className="min-w-0 flex-1 text-sm font-medium">
                        {labelForPath(item.path)}
                      </span>
                      <span className="mono shrink-0 text-xs text-muted">
                        {item.views.toLocaleString('en-US')} views
                      </span>
                    </Link>
                  </li>
                ))}
              </ol>
            )}
            <p className="mt-4 max-w-[68ch] text-xs leading-relaxed text-faint">
              Counts are stored per UTC day and path only. Automated browsers, account pages and
              password-reset pages are not counted. Each visit adds one count; reloads and
              navigations are separate. {stats ? `Last updated ${formatDate(stats.today)}.` : ''}
            </p>
          </section>
        </div>
      )}
    </div>
  )
}
