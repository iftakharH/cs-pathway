import { Suspense, lazy, useEffect, useRef, useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import {
  BookOpen,
  Bot,
  CalendarDays,
  ExternalLink,
  Map,
  Pin,
  Search,
  ShieldCheck,
  UserRound,
} from 'lucide-react'
import { ButtonLink } from '@/components/ui/Button'
import { SyncBridge } from '@/components/SyncBridge'
import { useSession } from '@/lib/session'
import { site } from '@/lib/site'
import { cx } from '@/lib/format'
import { applyRouteMeta, staticMetaFor } from '@/lib/usePageMeta'

const SearchDialog = lazy(() => import('@/components/SearchDialog'))

const primaryNav = [
  { to: '/path', label: 'Path' },
  { to: '/cheatsheets', label: 'Cheatsheets' },
  { to: '/startup', label: 'Startup' },
  { to: '/playbook', label: 'Playbook' },
  { to: '/ai-coding', label: 'AI coding' },
]

const trustPrefixes = [
  '/methodology',
  '/verification',
  '/sources',
  '/claims',
  '/trends',
  '/changelog',
  '/corrections',
  '/harnesses',
]

function isTrustRoute(pathname: string) {
  return trustPrefixes.some((prefix) => pathname.startsWith(prefix))
}

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior })
  }, [pathname])
  return null
}

function RouteHead() {
  const { pathname } = useLocation()
  useEffect(() => {
    // Dynamic pages (module, cheatsheet, phase, playbook) apply their own metadata.
    const meta = staticMetaFor(pathname)
    if (meta) applyRouteMeta(meta)
  }, [pathname])
  return null
}

const PRIVATE_PREFIXES = [
  '/api',
  '/account',
  '/signin',
  '/signup',
  '/forgot-password',
  '/reset-password',
]

function ViewTracker() {
  const { pathname } = useLocation()
  const lastSent = useRef('')
  useEffect(() => {
    if (typeof navigator !== 'undefined' && navigator.webdriver) return
    if (PRIVATE_PREFIXES.some((prefix) => pathname.startsWith(prefix))) return
    if (lastSent.current === pathname) return
    lastSent.current = pathname
    fetch('/api/views', {
      method: 'POST',
      credentials: 'same-origin',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ path: pathname }),
      keepalive: true,
    }).catch(() => undefined)
  }, [pathname])
  return null
}

const navPill =
  'inline-flex min-h-10 items-center whitespace-nowrap rounded-full px-3 font-display text-sm font-semibold uppercase leading-none tracking-[0.12em] xl:px-4'

function Header({ onOpenSearch }: { onOpenSearch: () => void }) {
  const { pathname } = useLocation()
  const session = useSession()

  return (
    <header className="no-print sticky top-0 z-40 border-b border-line bg-bg">
      <div className="mx-auto flex h-16 w-full max-w-[110rem] items-center justify-between gap-3 px-5 lg:gap-2 lg:px-6 xl:gap-3 xl:px-11">
        <Link
          to="/"
          className="shrink-0 font-display text-[1.75rem] font-bold leading-none tracking-[0.02em]"
          aria-label="cs-pathway home"
        >
          cs<span className="text-gold">/</span>pathway
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex xl:gap-1.5">
          {primaryNav.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                cx(
                  navPill,
                  isActive
                    ? 'bg-gold text-black'
                    : 'border border-line text-lilac hover:border-lilac hover:text-ink',
                )
              }
            >
              {item.label}
            </NavLink>
          ))}
          <NavLink
            to="/methodology"
            className={cx(
              navPill,
              isTrustRoute(pathname)
                ? 'bg-gold text-black'
                : 'border border-line text-lilac hover:border-lilac hover:text-ink',
            )}
          >
            Trust
          </NavLink>
        </nav>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={onOpenSearch}
            className="inline-flex h-10 items-center gap-2 rounded-full border border-line px-3.5 text-sm text-muted hover:border-lilac hover:text-ink"
            aria-label="Search"
          >
            <Search size={16} aria-hidden="true" />
            <span className="hidden sm:inline">Search</span>
            <kbd className="mono hidden border-l border-line pl-2 text-[10px] text-faint sm:inline">
              /
            </kbd>
          </button>
          <div className="ml-1 hidden md:block">
            <ButtonLink to={session.data ? '/account' : '/signin'} variant="secondary" size="sm">
              {session.data ? 'Account' : 'Sign in'}
            </ButtonLink>
          </div>
        </div>
      </div>
    </header>
  )
}

function MobileNav() {
  const items = [
    { to: '/path', label: 'Path', Icon: Map },
    { to: '/ai-coding', label: 'AI coding', Icon: Bot },
    { to: '/cheatsheets', label: 'Sheets', Icon: BookOpen },
    { to: '/dashboard', label: 'Plan', Icon: CalendarDays },
    { to: '/pins', label: 'Saved', Icon: Pin },
    { to: '/account', label: 'Account', Icon: UserRound },
  ]
  return (
    <nav
      aria-label="Primary mobile"
      className="no-print fixed inset-x-0 bottom-0 z-40 border-t border-line bg-surface pb-[env(safe-area-inset-bottom)] lg:hidden"
    >
      <ul className="grid grid-cols-6">
        {items.map((item) => (
          <li key={item.to}>
            <NavLink
              to={item.to}
              className={({ isActive }) =>
                cx(
                  'flex min-h-14 flex-col items-center justify-center gap-1 whitespace-nowrap font-display text-[10px] font-semibold uppercase leading-none tracking-[0.06em]',
                  isActive ? 'text-gold' : 'text-muted',
                )
              }
            >
              <item.Icon size={19} aria-hidden="true" />
              {item.label}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  )
}

function Footer() {
  return (
    <footer className="no-print mt-20 border-t border-line pb-24 pt-12 lg:pb-12">
      <div className="container-page">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <p className="font-display text-2xl font-bold leading-none tracking-[0.02em]">
              cs<span className="text-gold">/</span>pathway
            </p>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-muted">{site.tagline}</p>
            <p className="readout mt-4 text-[11px] text-faint">
              Non-commercial · no ads
              <br />
              No tracking scripts · no paid tiers
            </p>
          </div>

          <FooterColumn
            title="Learn"
            links={[
              { label: 'The path', to: '/path' },
              { label: 'AI coding', to: '/ai-coding' },
              { label: 'Cheatsheets', to: '/cheatsheets' },
              { label: 'Startup phase', to: '/startup' },
              { label: 'Startup tools', to: '/tools' },
              { label: 'Review due', to: '/review' },
              { label: 'Career', to: '/career' },
              { label: 'For agents', to: '/for-agents' },
              { label: 'Playbook', to: '/playbook' },
              { label: 'Glossary', to: '/glossary' },
            ]}
          />
          <FooterColumn
            title="Trust"
            links={[
              { label: 'Methodology', to: '/methodology' },
              { label: 'Verification', to: '/verification' },
              { label: 'Sources', to: '/sources' },
              { label: 'Claim explorer', to: '/claims' },
              { label: '2027 trends', to: '/trends' },
              { label: 'Changelog', to: '/changelog' },
              { label: 'Corrections', to: '/corrections' },
              { label: 'Site stats', to: '/stats' },
            ]}
          />
          <FooterColumn
            title="Project"
            links={[
              { label: 'Sign in', to: '/signin' },
              { label: 'Account', to: '/account' },
              { label: 'About', to: '/about' },
              { label: 'Privacy', to: '/privacy' },
              { label: 'Harnesses', to: '/harnesses' },
              { label: 'Agent safety', to: '/playbook/security' },
            ]}
          />
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-line pt-5 text-xs text-faint sm:flex-row sm:items-center sm:justify-between">
          <p>
            Built by{' '}
            <a
              href={site.ownerUrl}
              target="_blank"
              rel="noreferrer noopener"
              className="link-underline text-muted"
            >
              {site.ownerName}
            </a>
            . Started {new Date(`${site.founded}T00:00:00`).getFullYear()}.
          </p>
          <p className="inline-flex items-center gap-1.5">
            <ShieldCheck size={13} aria-hidden="true" />
            Public content stays public. Progress can be saved without an account.
          </p>
          <a
            href={site.contactUrl}
            target="_blank"
            rel="noreferrer noopener"
            className="inline-flex items-center gap-1 link-underline text-muted"
          >
            Report a correction
            <ExternalLink size={11} aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  )
}

function FooterColumn({
  title,
  links,
}: {
  title: string
  links: Array<{ label: string; to: string }>
}) {
  return (
    <div>
      <h2 className="mb-3 font-display text-sm font-semibold tracking-[0.16em] text-gold">
        {title}
      </h2>
      <ul className="space-y-2">
        {links.map((link) => (
          <li key={link.to}>
            <Link to={link.to} className="text-sm text-muted hover:text-ink">
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}

function PageFallback() {
  return (
    <div className="container-page py-16">
      <div className="skeleton h-4 w-28" />
      <div className="skeleton mt-5 h-10 w-3/4 max-w-xl" />
      <div className="skeleton mt-3 h-4 w-2/3 max-w-lg" />
      <div className="mt-10 grid gap-4 sm:grid-cols-2">
        <div className="skeleton h-32" />
        <div className="skeleton h-32" />
      </div>
    </div>
  )
}

export function Layout() {
  const [searchOpen, setSearchOpen] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      const target = event.target as HTMLElement | null
      const typing =
        target?.tagName === 'INPUT' ||
        target?.tagName === 'TEXTAREA' ||
        target?.tagName === 'SELECT' ||
        target?.isContentEditable
      const isSlash = event.key === '/' && !typing
      const isCommandK = (event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k'
      if (isSlash || isCommandK) {
        event.preventDefault()
        setSearchOpen(true)
      }
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [])

  return (
    <div className="flex min-h-screen flex-col">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-sm focus:bg-surface focus:px-4 focus:py-2 focus:text-sm focus:text-ink focus:shadow-lg"
      >
        Skip to content
      </a>
      <ScrollToTop />
      <RouteHead />
      <ViewTracker />
      <Header onOpenSearch={() => setSearchOpen(true)} />
      <SyncBridge />
      <main id="main" className="flex-1 pb-24 lg:pb-0">
        <Suspense fallback={<PageFallback />}>
          <div key={pathname}>
            <Outlet />
          </div>
        </Suspense>
      </main>
      <Footer />
      <MobileNav />
      {searchOpen ? (
        <Suspense fallback={null}>
          <SearchDialog onClose={() => setSearchOpen(false)} />
        </Suspense>
      ) : null}
    </div>
  )
}
