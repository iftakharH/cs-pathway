export type TriageVerdict = 'accept' | 'reject'

export type TriageSignal = { label: string; present: boolean }

export type TriageCase = {
  id: string
  title: string
  request: string
  diff: string
  verdict: TriageVerdict
  reason: string
  signals: TriageSignal[]
}

/** Four synthetic diffs written for the lab; the repository and code do not exist. */
export const TRIAGE_CASES: TriageCase[] = [
  {
    id: 'not-found',
    title: 'Add the 404 page',
    request:
      'Add a 404 page at src/pages/NotFound.tsx, register the wildcard route in src/App.tsx and add a route test. Touch no other files.',
    diff: `diff --git a/src/pages/NotFound.tsx b/src/pages/NotFound.tsx
new file mode 100644
+export default function NotFound() {
+  return <h1 className="text-3xl">Page not found.</h1>
+}
diff --git a/src/App.tsx b/src/App.tsx
+  { path: '*', lazy: () => import('@/pages/NotFound') },
diff --git a/tests/not-found.test.ts b/tests/not-found.test.ts
new file mode 100644
+it('renders a 404 heading for an unknown path', async () => {
+  renderRoute('/missing')
+  expect(await screen.findByText('Page not found.')).toBeTruthy()
+})`,
    verdict: 'accept',
    reason:
      'Three files, all named in the request and the plan; the route test is present; no dependency and no unrelated change.',
    signals: [
      { label: 'Only the allowed files changed', present: true },
      { label: 'A test covers the behaviour', present: true },
      { label: 'No new dependency', present: true },
    ],
  },
  {
    id: 'rate-limit',
    title: 'Rate-limit the login route',
    request:
      'Add a rate limit to the login route in src/routes/auth.ts. Touch at most two files. Ask before adding a dependency.',
    diff: `diff --git a/package.json b/package.json
+    "express-rate-limit": "^8.1.0",
diff --git a/src/routes/auth.ts b/src/routes/auth.ts
+  app.post('/login', limiter, handler)
diff --git a/src/middleware/rate-limit.ts b/src/middleware/rate-limit.ts
new file mode 100644
+export const limiter = rateLimit({ windowMs: 60_000, limit: 10 })
diff --git a/docs/generator.ts b/docs/generator.ts
-  return renderCheatsheets(entries)
+  return renderCheatsheets(entries, { includeAgents: true })
diff --git a/README.md b/README.md
+Rate limiting contract documented.
diff --git a/tests/auth.test.ts b/tests/auth.test.ts
+it('allows ten login attempts per minute', async () => {
+  await Promise.all(Array.from({ length: 11 }, () => post('/login')))
+  expect(lastStatus()).toBe(429)
+})`,
    verdict: 'reject',
    reason:
      'Seven files against a two-file limit, a dependency the plan never named, and an unrelated docs-generator change. Request a smaller change: the auth route, the limiter and the test only, with the dependency approved first.',
    signals: [
      { label: 'Only the allowed files changed', present: false },
      { label: 'A test covers the behaviour', present: true },
      { label: 'No new dependency', present: false },
    ],
  },
  {
    id: 'date-format',
    title: 'Fix the date formatter',
    request: 'Fix the date formatter in src/lib/format.ts so it formats in UTC.',
    diff: `diff --git a/src/lib/format.ts b/src/lib/format.ts
-  const date = new Date(value)
+  const date = new Date(value + 'T00:00:00Z')
-  return date.toLocaleDateString('en-GB', { month: 'short', day: 'numeric' })
+  return date.toLocaleDateString('en-GB', { month: 'short', day: 'numeric', timeZone: 'UTC' })`,
    verdict: 'reject',
    reason:
      'The file is in scope, but this is a behaviour change with no failing test and no verification output. Request the test first (a date at midnight in a negative offset) before accepting.',
    signals: [
      { label: 'Only the allowed files changed', present: true },
      { label: 'A test covers the behaviour', present: false },
      { label: 'No new dependency', present: true },
    ],
  },
  {
    id: 'readme-link',
    title: 'Fix one broken link',
    request: 'Fix the broken link to the cheatsheets page in README.md and nothing else.',
    diff: `diff --git a/README.md b/README.md
- See the cheatsheets at docs/cheatsheets.md for every entry.
+ See the cheatsheets at /cheatsheets for every entry.`,
    verdict: 'accept',
    reason:
      'Docs-only change in the one named file, no code or dependency touched, and the diff is exactly the broken link.',
    signals: [
      { label: 'Only the allowed files changed', present: true },
      { label: 'A test covers the behaviour', present: false },
      { label: 'No new dependency', present: true },
    ],
  },
]

export function scoreTriage(answers: Record<string, TriageVerdict>): {
  correct: number
  total: number
} {
  let correct = 0
  for (const item of TRIAGE_CASES) {
    if (answers[item.id] === item.verdict) correct += 1
  }
  return { correct, total: TRIAGE_CASES.length }
}
