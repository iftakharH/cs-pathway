import { CONTENT_MANIFEST } from '../src/content/generated/manifest.js'

const moduleIds: Set<string> = new Set(CONTENT_MANIFEST.moduleIds)
const aiCodingIds: Set<string> = new Set(CONTENT_MANIFEST.aiCoding.moduleIds)
const cheatIds: Set<string> = new Set(CONTENT_MANIFEST.cheatIds)
const playbookIds: Set<string> = new Set(CONTENT_MANIFEST.playbookIds)
const topicSlugs: Set<string> = new Set(CONTENT_MANIFEST.topicSlugs)
const phaseIds = new Set(['F', '1', '2', '3', 'S'])

// Pages worth counting. Auth, account and reset pages are excluded on purpose.
const STATIC_PATHS = new Set([
  '/',
  '/start',
  '/path',
  '/ai-coding',
  '/plan',
  '/cheatsheets',
  '/startup',
  '/tools',
  '/glossary',
  '/playbook',
  '/playbook/security',
  '/harnesses',
  '/trends',
  '/claims',
  '/sources',
  '/methodology',
  '/verification',
  '/for-agents',
  '/career',
  '/stats',
  '/changelog',
  '/corrections',
  '/about',
  '/privacy',
  '/dashboard',
  '/pins',
  '/notes',
  '/review',
])

/** Return a canonical public path that the site knows about, or null. */
export function normaliseViewPath(raw: unknown): string | null {
  if (typeof raw !== 'string') return null
  let path = raw.trim()
  if (!path.startsWith('/') || path.length > 160) return null
  const cut = path.search(/[?#]/)
  if (cut >= 0) path = path.slice(0, cut)
  if (path.length > 1) path = path.replace(/\/+$/, '')
  if (STATIC_PATHS.has(path)) return path

  const moduleMatch = path.match(/^\/module\/([a-z0-9-]+)$/)
  if (moduleMatch?.[1] && moduleIds.has(moduleMatch[1])) return path

  const aiCodingMatch = path.match(/^\/ai-coding\/([a-z0-9-]+)$/)
  if (aiCodingMatch?.[1] && aiCodingIds.has(aiCodingMatch[1])) return path

  const cheatMatch = path.match(/^\/cheatsheet\/([a-z0-9-]+)$/)
  if (cheatMatch?.[1] && cheatIds.has(cheatMatch[1])) return path

  const phaseMatch = path.match(/^\/phase\/([A-Za-z0-9]+)$/)
  if (phaseMatch?.[1] && phaseIds.has(phaseMatch[1])) return path

  const playbookMatch = path.match(/^\/playbook\/([a-z0-9-]+)$/)
  if (playbookMatch?.[1] && playbookIds.has(playbookMatch[1])) return path

  const topicMatch = path.match(/^\/cheatsheets\/([a-z0-9-]+)$/)
  if (topicMatch?.[1] && topicSlugs.has(topicMatch[1])) return path

  return null
}
