import { describe, expect, it } from 'vitest'
import { buildMetaTags, canonicalUrl, moduleRouteMeta, STATIC_ROUTE_META } from '@/lib/route-meta'
import { CONTENT_MANIFEST } from '@/content/generated/manifest'
import { normaliseViewPath } from '../server/view-paths'

describe('route metadata', () => {
  it('marks private routes noindex and content routes indexable', () => {
    expect(STATIC_ROUTE_META['/']?.noindex).toBeFalsy()
    expect(STATIC_ROUTE_META['/career']?.noindex).toBeFalsy()
    expect(STATIC_ROUTE_META['/account']?.noindex).toBe(true)
    expect(STATIC_ROUTE_META['/reset-password']?.noindex).toBe(true)
    expect(STATIC_ROUTE_META['/forgot-password']?.noindex).toBe(true)
  })

  it('builds canonical, social and robots tags for a route', () => {
    const meta = moduleRouteMeta({
      id: 'f-git',
      title: 'Git: changes you can undo',
      summary: 'Learn undo.',
    })
    const html = buildMetaTags(meta)
    expect(html).toContain('<title>Git: changes you can undo — cs-pathway</title>')
    expect(html).toContain('rel="canonical" href="https://cs-pathway.vercel.app/module/f-git"')
    expect(html).toContain('property="og:image" content="https://cs-pathway.vercel.app/og.png"')
    expect(html).toContain('name="twitter:card" content="summary_large_image"')
    expect(html).toContain('name="robots" content="index,follow"')
  })

  it('adds noindex to private route tags', () => {
    const html = buildMetaTags({ path: '/account', ...STATIC_ROUTE_META['/account']! })
    expect(html).toContain('name="robots" content="noindex, nofollow"')
  })

  it('truncates long descriptions to roughly 160 characters', () => {
    const meta = moduleRouteMeta({
      id: 'f-git',
      title: 'Git',
      summary: 'word '.repeat(80),
    })
    expect(meta.description.length).toBeLessThanOrEqual(160)
    expect(meta.description.endsWith('…')).toBe(true)
  })

  it('escapes html entities and supports a custom origin', () => {
    const html = buildMetaTags(
      { path: '/x', title: 'A & B <C>', description: 'Quote "test"' },
      'https://example.test',
    )
    expect(html).toContain('<title>A &amp; B &lt;C&gt;</title>')
    expect(html).toContain('content="Quote &quot;test&quot;"')
    expect(html).toContain('rel="canonical" href="https://example.test/x"')
    expect(canonicalUrl('/', 'https://example.test')).toBe('https://example.test/')
  })
})

describe('view path validation', () => {
  const topic = CONTENT_MANIFEST.topicSlugs[0]!

  it('accepts known page types and strips queries and trailing slashes', () => {
    expect(normaliseViewPath('/')).toBe('/')
    expect(normaliseViewPath('/career')).toBe('/career')
    expect(normaliseViewPath('/module/f-git?ref=hn')).toBe('/module/f-git')
    expect(normaliseViewPath('/module/f-git/')).toBe('/module/f-git')
    expect(normaliseViewPath('/cheatsheet/git-undo#start')).toBe('/cheatsheet/git-undo')
    expect(normaliseViewPath('/phase/F')).toBe('/phase/F')
    expect(normaliseViewPath('/playbook/pb-plan-feature')).toBe('/playbook/pb-plan-feature')
    expect(normaliseViewPath(`/cheatsheets/${topic}`)).toBe(`/cheatsheets/${topic}`)
  })

  it('rejects private pages, unknown ids and malformed input', () => {
    expect(normaliseViewPath('/account')).toBeNull()
    expect(normaliseViewPath('/signin')).toBeNull()
    expect(normaliseViewPath('/reset-password?token=secret')).toBeNull()
    expect(normaliseViewPath('/module/does-not-exist')).toBeNull()
    expect(normaliseViewPath('/cheatsheet/does-not-exist')).toBeNull()
    expect(normaliseViewPath('/phase/9')).toBeNull()
    expect(normaliseViewPath('/api/health')).toBeNull()
    expect(normaliseViewPath('https://example.com/path')).toBeNull()
    expect(normaliseViewPath('')).toBeNull()
    expect(normaliseViewPath(null)).toBeNull()
    expect(normaliseViewPath({ path: '/path' })).toBeNull()
  })
})
