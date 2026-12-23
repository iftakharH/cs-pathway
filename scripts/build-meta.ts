import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { loadContent } from './lib/load-content'
import {
  DEFAULT_ORIGIN,
  STATIC_ROUTE_META,
  buildMetaTags,
  cheatsheetRouteMeta,
  aiCodingModuleRouteMeta,
  moduleRouteMeta,
  phaseRouteMeta,
  playbookRouteMeta,
  topicRouteMeta,
  topicSlug,
  type RouteMeta,
} from '../src/lib/route-meta'

const dist = join(process.cwd(), 'dist')
const indexPath = join(dist, 'index.html')
const template = readFileSync(indexPath, 'utf8')
const META_PATTERN = / {4}<!-- meta:start -->[\s\S]*?<!-- meta:end -->/

function render(meta: RouteMeta, origin: string): string {
  if (!META_PATTERN.test(template)) {
    throw new Error('dist/index.html is missing the meta:start / meta:end markers')
  }
  return template.replace(META_PATTERN, buildMetaTags(meta, origin))
}

function writeRoute(path: string, html: string) {
  const relative = path === '/' ? 'index.html' : `${path.replace(/^\//, '')}.html`
  const file = join(dist, relative)
  mkdirSync(dirname(file), { recursive: true })
  writeFileSync(file, html, 'utf8')
}

function main() {
  const { content, errors } = loadContent()
  if (!content || errors.length > 0) {
    for (const error of errors) console.error(`error: ${error}`)
    console.error('meta: content did not load, no HTML shells were written')
    process.exit(1)
  }

  const origin = (content.site.deployedUrl || DEFAULT_ORIGIN).replace(/\/$/, '')

  const metas: RouteMeta[] = Object.entries(STATIC_ROUTE_META).map(([path, meta]) => ({
    path,
    ...meta,
  }))
  for (const phase of content.phases) metas.push(phaseRouteMeta(phase))
  for (const module of content.modules) metas.push(moduleRouteMeta(module))
  for (const module of content.aiCoding.modules) metas.push(aiCodingModuleRouteMeta(module))
  for (const entry of content.cheatsheets) metas.push(cheatsheetRouteMeta(entry))
  for (const entry of content.playbook) {
    if (entry.id === 'security') continue
    metas.push(playbookRouteMeta(entry))
  }
  const topics = new Map<string, string>()
  for (const entry of content.cheatsheets) {
    const slug = topicSlug(entry.topic)
    if (!topics.has(slug)) topics.set(slug, entry.topic)
  }
  for (const [slug, topic] of topics) metas.push(topicRouteMeta(slug, topic))

  const unique = new Map<string, RouteMeta>()
  for (const meta of metas) unique.set(meta.path, meta)
  for (const meta of unique.values()) writeRoute(meta.path, render(meta, origin))

  const notFound: RouteMeta = {
    path: '/404',
    title: 'Page not found — cs-pathway',
    description: 'This page is not on the path.',
    noindex: true,
  }
  writeFileSync(join(dist, '404.html'), render(notFound, origin), 'utf8')

  console.log(`meta: wrote ${unique.size} route shells and 404.html`)
}

main()
