# Contributing

This is a free, non-commercial study project for 2027 CS students. Corrections, clearer
explanations and better primary sources are welcome.

## Report a correction or idea

Open an issue using the templates in `.github/ISSUE_TEMPLATE/`:

- **Correction**: a fact, snippet or link is wrong. Include the page URL, the source URL that
  contradicts it, and the exact wording you dispute. Public sources only; do not send personal
  data or credentials.
- **Feedback**: something was confusing, broken, slow or inaccessible.

Security problems in the accounts or API: do not open a public issue with exploit details.
Use the GitHub profile contact on `/about` or `/corrections`.

## Ways to help

- Fix a typo, broken link or unclear sentence.
- Re-check a tool version stamp against the current official documentation.
- Add a quiz source or improve a proof rubric so it is measurable.
- Improve accessibility, keyboard behaviour or mobile layout.
- Suggest a free, primary source for an existing claim that is weak or dates quickly.

## Content rules

All of these are enforced by `npm run validate`:

- Every factual statement is a claim with at least one primary source, or two independent
  secondary sources. A community source is never sufficient alone.
- No invented statistics, salaries, funding amounts, quotes, testimonials or dates.
- Forecasts name the forecaster and state what would prove them wrong.
- No hype words such as "guaranteed", "10x", "secret" or "get hired in N days".
- Paraphrase sources. Quotes stay under 15 words and are attributed.
- No placeholders, lorem ipsum or filler.
- A cheatsheet tool stamp moves only after the entry is re-read against the new docs and any
  runnable snippets are re-run.
- Dates in `verifiedAt` and `verifiedOn` use UTC (`YYYY-MM-DD`).
- `GET` pages stay public and readable without an account.

## Local workflow

```bash
npm ci
npm run dev          # web on :5173, API on :3101
npm run verify       # validate, lint, typecheck, unit tests, snippets, build
npm run e2e          # Playwright + axe
npm run test:auth    # account journeys against the database (needs .env.local)
```

1. Open an issue or check an existing one.
2. Edit content under `/content` (never edit `src/content/generated/*`).
3. Add or update unit tests when behaviour changes.
4. Run `npm run verify` and `npm run e2e`.
5. Open a pull request describing what changed and why, with source links for factual edits.

## Design rules

See `DESIGN.md`. The visual world is warm paper, ruled layouts and one authored motion. No
large card stacks, no eyebrow labels above headings, no gradient text or decorative glow.
New pages follow the same container, type scale and focus styles. Every new route must pass
axe in light and dark mode and update its page metadata.

## Code rules

- TypeScript strict, ESM, async/await, no `any`, no `@ts-ignore`.
- Never accept a `userId` from the client. Every query filters on the session user.
- Public pages and content stay static; do not add a dependency on the database to render them.
- No third-party scripts, tracking cookies or paid services. First-party aggregate page counts
  (path + UTC day + count, no IP or user id) are the only measurement allowed.
- New environment variables go in `.env.example` with names only, never values.

## Licence

By contributing, you agree that code contributions are released under the MIT Licence and
content contributions are released under CC BY-NC-SA 4.0 (see `content/LICENSE`). You confirm
you wrote the contribution or have the right to submit it.
