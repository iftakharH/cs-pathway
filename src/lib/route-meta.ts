export const DEFAULT_ORIGIN = 'https://cs-pathway.vercel.app'

export type RouteMeta = {
  path: string
  title: string
  description: string
  noindex?: boolean
}

type StaticMeta = {
  title: string
  description: string
  noindex?: boolean
}

/**
 * Metadata for every static route. Shared by the post-build HTML shell writer and the
 * client-side head updater so search engines and SPA navigation see the same values.
 */
export const STATIC_ROUTE_META: Record<string, StaticMeta> = {
  '/': {
    title: 'cs-pathway — a source-verified path into software and AI',
    description:
      'Tell us your level and weekly hours. Get a step-by-step 2027 path with sourced claims, tested cheatsheets and proof projects.',
  },
  '/start': {
    title: 'Find your starting point — cs-pathway',
    description:
      'Five scenario questions and a self-rating place you at the right phase of the 2027 computer-science roadmap.',
  },
  '/ai-coding': {
    title: 'AI coding engine ? cs-pathway',
    description:
      'Six modules on working with coding agents: the loop, the six-file harness, choosing a harness, orchestrating more than one agent, review and a run-record proof.',
  },
  '/path': {
    title: 'The 2027 CS path — cs-pathway',
    description:
      'Five phases, 31 modules and a proof project at the end of every phase: foundations, full-stack, AI engineering, ML and startup.',
  },
  '/plan': {
    title: 'Weekly study plan — cs-pathway',
    description:
      'Turn weekly hours into a week-by-week plan with sourced modules, proof projects and a calendar export.',
  },
  '/cheatsheets': {
    title: 'Cheatsheets — cs-pathway',
    description:
      '109 source-checked cheatsheets for Git, HTTP, SQL, TypeScript, LLM APIs, retrieval, evals and more. Copy, print or pin.',
  },
  '/startup': {
    title: 'Startup phase — cs-pathway',
    description:
      'Validate an idea, talk to users, price a product and read worldwide startup data with sources.',
  },
  '/tools': {
    title: 'Startup tools — cs-pathway',
    description:
      'Free calculators for runway, pricing, dilution, outreach and a 90-day plan, with editorial assumptions stated.',
  },
  '/glossary': {
    title: 'Glossary — cs-pathway',
    description:
      'Plain-language definitions for the engineering, AI and startup terms used across the path.',
  },
  '/playbook': {
    title: 'Agent playbook — cs-pathway',
    description:
      'Tasks, prompts, verification checklists and pitfalls for using coding agents like a senior engineer.',
  },
  '/playbook/security': {
    title: 'Agent security checklist — cs-pathway',
    description:
      'Rules for giving an AI agent credentials, tools and approvals without exposing data or money.',
  },
  '/harnesses': {
    title: 'Agent harnesses — cs-pathway',
    description:
      'Seven coding-agent harnesses checked against vendor documentation, with exact config paths and limitations.',
  },
  '/trends': {
    title: '2027 trends — cs-pathway',
    description:
      'What changed in developer and AI work, with evidence, confidence and what would prove each forecast wrong.',
  },
  '/claims': {
    title: 'Claim explorer — cs-pathway',
    description:
      'Every factual statement on the site with its source, evidence kind, confidence and review date.',
  },
  '/sources': {
    title: 'Sources — cs-pathway',
    description:
      'The primary source records behind every claim, with publisher, tier and retrieval date.',
  },
  '/methodology': {
    title: 'Methodology — cs-pathway',
    description: 'How claims are graded, sourced and re-checked, and what the build rejects.',
  },
  '/verification': {
    title: 'Verification — cs-pathway',
    description: 'Claims, sources, harness checks and tool version stamps with dates and evidence.',
  },
  '/for-agents': {
    title: 'For agents — cs-pathway',
    description:
      'Prompts and rules for using this library with an AI agent, plus llms.txt and a copyable study brief.',
  },
  '/career': {
    title: 'Career — cs-pathway',
    description:
      'Turn proof projects into resume lines, portfolio entries and interview stories, with a job-search checklist.',
  },
  '/stats': {
    title: 'Site stats — cs-pathway',
    description:
      'First-party aggregate page views for cs-pathway. No cookies, no IP addresses and no per-person history.',
  },
  '/changelog': {
    title: 'Changelog — cs-pathway',
    description:
      'Dated changes to the path, sources, tools and design, including what is still uncertain.',
  },
  '/corrections': {
    title: 'Corrections — cs-pathway',
    description:
      'How to report a wrong claim or broken instruction and how corrections are recorded.',
  },
  '/about': {
    title: 'About — cs-pathway',
    description:
      'Why cs-pathway exists, how it is built, what it does not do, and who pays for it (nobody).',
  },
  '/privacy': {
    title: 'Privacy — cs-pathway',
    description:
      'What cs-pathway stores, what stays in your browser, aggregate page counts and how to export or delete everything.',
  },
  '/dashboard': {
    title: 'Dashboard — cs-pathway',
    description: 'Your next module, weekly plan and proof progress.',
    noindex: true,
  },
  '/pins': {
    title: 'Pinned cheatsheets — cs-pathway',
    description: 'Your pinned cheatsheets.',
    noindex: true,
  },
  '/notes': {
    title: 'Notes — cs-pathway',
    description: 'Your module and cheatsheet notes.',
    noindex: true,
  },
  '/review': {
    title: 'Review due — cs-pathway',
    description: 'Questions to revisit from your spaced review queue.',
    noindex: true,
  },
  '/signin': {
    title: 'Sign in — cs-pathway',
    description: 'Sign in to sync your progress across browsers.',
    noindex: true,
  },
  '/signup': {
    title: 'Create an account — cs-pathway',
    description: 'Create a free account to sync your progress across browsers.',
    noindex: true,
  },
  '/account': {
    title: 'Account — cs-pathway',
    description: 'Manage your profile, password, saved data and sessions.',
    noindex: true,
  },
  '/forgot-password': {
    title: 'Reset your password — cs-pathway',
    description: 'Request a single-use password reset link by email.',
    noindex: true,
  },
  '/reset-password': {
    title: 'Choose a new password — cs-pathway',
    description: 'Set a new password for your cs-pathway account.',
    noindex: true,
  },
}

function truncate(text: string, max = 160): string {
  const clean = text.replace(/\s+/g, ' ').trim()
  if (clean.length <= max) return clean
  const cut = clean.slice(0, max - 1)
  const lastSpace = cut.lastIndexOf(' ')
  return `${(lastSpace > 80 ? cut.slice(0, lastSpace) : cut).trimEnd()}…`
}

export function moduleRouteMeta(module: { id: string; title: string; summary: string }): RouteMeta {
  return {
    path: `/module/${module.id}`,
    title: `${module.title} — cs-pathway`,
    description: truncate(module.summary),
  }
}

export function aiCodingModuleRouteMeta(module: {
  id: string
  title: string
  summary: string
}): RouteMeta {
  return {
    path: `/ai-coding/${module.id}`,
    title: `${module.title} ? cs-pathway`,
    description: truncate(module.summary),
  }
}

export function cheatsheetRouteMeta(entry: {
  id: string
  title: string
  whenToUse: string
}): RouteMeta {
  return {
    path: `/cheatsheet/${entry.id}`,
    title: `${entry.title} — cs-pathway`,
    description: truncate(entry.whenToUse),
  }
}

export function phaseRouteMeta(phase: {
  id: string
  name: string
  description: string
}): RouteMeta {
  return {
    path: `/phase/${phase.id}`,
    title: `Phase ${phase.id}: ${phase.name} — cs-pathway`,
    description: truncate(phase.description),
  }
}

export function playbookRouteMeta(entry: { id: string; task: string; summary: string }): RouteMeta {
  return {
    path: `/playbook/${entry.id}`,
    title: `${entry.task} — cs-pathway`,
    description: truncate(entry.summary),
  }
}

export function topicRouteMeta(slug: string, topic: string): RouteMeta {
  return {
    path: `/cheatsheets/${slug}`,
    title: `${topic} cheatsheets — cs-pathway`,
    description: truncate(
      `Source-checked ${topic} cheatsheets with tested snippets, notes and version stamps.`,
    ),
  }
}

export function topicSlug(value: string): string {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

export function canonicalUrl(path: string, origin = DEFAULT_ORIGIN): string {
  const base = origin.replace(/\/$/, '')
  return path === '/' ? `${base}/` : `${base}${path}`
}

/** The full meta block written between the meta:start / meta:end markers in index.html. */
export function buildMetaTags(meta: RouteMeta, origin = DEFAULT_ORIGIN): string {
  const url = canonicalUrl(meta.path, origin)
  const image = `${origin.replace(/\/$/, '')}/og.png`
  const robots = meta.noindex ? 'noindex, nofollow' : 'index,follow'
  const title = escapeHtml(meta.title)
  const description = escapeHtml(meta.description)
  return [
    '    <!-- meta:start -->',
    `    <title>${title}</title>`,
    `    <meta id="meta-description" name="description" content="${description}" />`,
    `    <link id="meta-canonical" rel="canonical" href="${escapeHtml(url)}" />`,
    `    <meta id="meta-robots" name="robots" content="${robots}" />`,
    '    <meta property="og:type" content="website" />',
    '    <meta property="og:site_name" content="cs-pathway" />',
    `    <meta id="meta-og-title" property="og:title" content="${title}" />`,
    `    <meta id="meta-og-description" property="og:description" content="${description}" />`,
    `    <meta id="meta-og-url" property="og:url" content="${escapeHtml(url)}" />`,
    `    <meta property="og:image" content="${escapeHtml(image)}" />`,
    '    <meta property="og:image:width" content="1200" />',
    '    <meta property="og:image:height" content="630" />',
    '    <meta property="og:image:alt" content="cs-pathway — stop collecting tutorials, start proving you can build" />',
    '    <meta name="twitter:card" content="summary_large_image" />',
    `    <meta id="meta-twitter-title" name="twitter:title" content="${title}" />`,
    `    <meta id="meta-twitter-description" name="twitter:description" content="${description}" />`,
    `    <meta name="twitter:image" content="${escapeHtml(image)}" />`,
    '    <!-- meta:end -->',
  ].join('\n')
}
