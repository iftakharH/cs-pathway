# Maintenance

A weekly automated check, a monthly content pass and a quarterly deep refresh.

## Every push (CI)

- `npm run validate` — claims, sources, references, quiz shape and trust rules.
- `npm run lint`, `npm run typecheck`, `npm test`, `npm run test:snippets`.
- `npm run build` — also writes 210 route HTML shells plus `404.html` (`scripts/build-meta.ts`).
- `npm run e2e` — guest, account, career and agent journeys plus axe on 26 routes in both themes.
  Account journeys run when repository secrets `DATABASE_URL` and `BETTER_AUTH_SECRET` exist;
  otherwise they skip cleanly.

## Every week (weekly-content-check workflow)

- `npm run check:links` — re-crawl every source, resource and quiz URL.
- `npm run check:stale` — report claims past `reviewAfter`.
- `npm run check:versions -- --strict` — fail when a non-baseline tool stamp is behind its registry.
- Opens one dated issue with the outcome and closes older “Content check failed” issues itself.
  As of 22 Dec 2026 the check was clean: 0 behind; current stamps, 3 intentional baselines and
  41-42 manual checks (pgvector registry lookup is intermittent).

## Every month

1. Check `/stats` for which pages people use and which need clearer copy.
2. Read new GitHub issues and corrections; reply with the source you checked.
3. Confirm Neon storage/compute usage stays inside the Free plan (100 CU-hours/project/month,
   1 GB storage/project, 20 GB/account; limits checked 22 Dec 2026).
4. Check Vercel usage (Hobby: 100 GB fast data transfer, 1M function invocations, 4 active CPU
   hours, 10 GB origin transfer per month) and watch for any pause notice.
5. Run `npm run test:reset` (needs the local API and email provider key) to check password reset.

## Every quarter (manual)

1. Re-read each source in `content/sources.yaml`. Update `retrievedAt` only after reading.
2. Re-check survey figures, plan limits and prices. Update the claim text and `reviewAfter`.
3. Re-check cheatsheet tool versions. If the upstream release changed a command, update the
   entry, `tool.version` and `verifiedOn` (UTC date). Re-run `npm run test:snippets`; for a
   TypeScript bump, run the repo and snippets with that compiler (`TS_TSC=/path/to/tsc`).
4. Re-test sign-up, sign-in, password change, state write, export and delete on production or a
   Vercel preview. Keep the API as one function at `api/index.ts` (Hobby allows 12 functions and
   its file matcher only covers one path segment). The `/api?__path=...` rewrite is intentional.
5. Re-check the harness table against vendor docs for the current version. Add a row only when
   the docs were read. For Antigravity, re-check the skills, MCP and rules pages together, then run
   one workspace skill and one AGENTS.md check with `agy`.
6. Re-check the worldwide funding sources (`src-kpmg-venture-pulse`, `src-gem-2026`) and replace
   the quarterly KPMG figure with the latest completed quarter. Do not add a single-country
   programme without its own official page and policy-cycle review date.
7. Read the quarantine folder. Restore an item only with a new source record.
8. Add a dated changelog entry for every change that affects what a page claims.
9. Re-run Lighthouse mobile on the five public routes and record the range in README.
10. Confirm Vercel Hobby is still non-commercial, and that Neon Free limits still match N1.
11. Check `npm audit`. At 22 Dec 2026 there are 4 moderate dev-only advisories in drizzle-kit's
    esbuild chain; no runtime dependency is reported. Do not downgrade drizzle-kit to clear them.
12. If the OG card or tagline changes, edit `scripts/og-card.html` or `src/lib/route-meta.ts` and
    run `npm run og` / `npm run build`.

## If a source dies

- A 404 on a source: mark the claim `reviewAfter` today, add a changelog entry, and replace the
  source or remove the claim from every page that uses it.
- A 403 to bots but a working page in a browser: record it in the README; do not silently remove
  the URL.
- Never delete a review date or backdate a verification; note what changed.

## Auth and email

- Google and GitHub remain disabled until the steps in `docs/oauth-setup.md` are completed. Do
  not claim a provider login without a real redirect and a session on `/account`.
- Password reset email remains off until `EMAIL_FROM` plus `BREVO_API_KEY` or `RESEND_API_KEY`
  is set. Setup and testing steps: `docs/email-setup.md`. Never commit keys.
- Changing a password from `/account` always works for email/password users and revokes other
  sessions.

## Measurement

- `page_view_daily` holds only UTC day, public path and count. Never add IP addresses, cookies,
  user ids or per-visit rows. If aggregation changes, update `/privacy`, `/stats`, `AGENTS.md`
  and the verify script in `scripts/test-auth.ts`.
