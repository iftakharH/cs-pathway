import { useEffect } from 'react'
import { STATIC_ROUTE_META, canonicalUrl, type RouteMeta } from './route-meta'

function setMeta(id: string, value: string) {
  const element = document.getElementById(id)
  if (element instanceof HTMLMetaElement) element.content = value
}

function setLink(id: string, href: string) {
  const element = document.getElementById(id)
  if (element instanceof HTMLLinkElement) element.href = href
}

/** Update the document head for client-side navigation. */
export function applyRouteMeta(meta: RouteMeta): void {
  document.title = meta.title
  setMeta('meta-description', meta.description)
  setLink('meta-canonical', canonicalUrl(meta.path))
  setMeta('meta-robots', meta.noindex ? 'noindex, nofollow' : 'index,follow')
  setMeta('meta-og-title', meta.title)
  setMeta('meta-og-description', meta.description)
  setMeta('meta-og-url', canonicalUrl(meta.path))
  setMeta('meta-twitter-title', meta.title)
  setMeta('meta-twitter-description', meta.description)
}

/** Static metadata for known routes; dynamic pages call usePageMeta with their own data. */
export function staticMetaFor(pathname: string): RouteMeta | null {
  const clean = pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname

  if (clean.startsWith('/reset-password')) {
    const base = STATIC_ROUTE_META['/reset-password']
    return base ? { path: clean, ...base } : null
  }

  if (clean.startsWith('/cheatsheets/')) {
    const base = STATIC_ROUTE_META['/cheatsheets']
    return base ? { path: clean, ...base } : null
  }

  const found = STATIC_ROUTE_META[clean]
  return found ? { path: clean, ...found } : null
}

/** Apply metadata for pages whose title or description comes from content data. */
export function usePageMeta(meta: RouteMeta | null | undefined): void {
  const title = meta?.title
  const description = meta?.description
  const path = meta?.path
  const noindex = meta?.noindex === true

  useEffect(() => {
    if (!title || !description || !path) return
    applyRouteMeta({ path, title, description, noindex })
  }, [title, description, path, noindex])
}
