# Launch kit

Audience: **2027 CS students** who want a practical build path, proof projects and a
source-checked cheat library. Free, non-commercial, on `cs-pathway.vercel.app`.

## Positioning

> For CS students heading into 2027 who collect tutorials without finishing anything,
> **cs-pathway** is a source-verified roadmap and tracker that turns weekly hours into modules,
> quizzes and a proof project per phase. Unlike another link list, every fact has a source and a
> review date, and every runnable snippet runs in CI.

What it is **not**: not a job guarantee, not a degree replacement, not a full CS curriculum
(DSA, systems and interview-prep tracks are clearly marked as future work), no ads, no paid tiers.

## Pre-launch checklist

| Item | Status |
| --- | --- |
| Public content works without an account | Done |
| Email/password accounts, sync, export, delete, merge | Done |
| Signed-in password change | Done |
| Password reset by email | Configured with Brevo (key in Vercel env only); flow verified locally with `npm run test:reset`; active after 0.8.0 deploys |
| Google/GitHub OAuth | Optional; needs client IDs (`docs/oauth-setup.md`) |
| Per-route title, description, canonical, OG/Twitter tags | Done (`scripts/build-meta.ts`) |
| 1200x630 OG image | Done (`public/og.png`, regenerated with `npm run og`) |
| Privacy-friendly aggregate stats + `/stats` | Done |
| Career page: proof-to-resume, job-search checklist | Done |
| Plan calendar export (.ics) | Done |
| License, contributing guide, issue templates | Done |
| README, empty repo description fixed | Done in README; set description/topics on GitHub |
| CI auth tests | Add `DATABASE_URL`, `DATABASE_URL_UNPOOLED`, `BETTER_AUTH_SECRET` secrets (optional, tests skip without them) |
| Version stamps | PyTorch/TypeScript/Docker drift may be flagged by the weekly check; fix or document before launch |
| Custom domain | Not planned; stay on `vercel.app` |

## Launch channels (free)

Posting from the owner's accounts needs the owner's final go-ahead every time.

1. **GitHub** — repository description + topics (`nextjs` no; use `react`, `vite`, `typescript`,
   `education`, `learning`, `cs-students`, `roadmap`, `cheatsheets`), a release tag `v0.8.0`,
   pinned feedback issue.
2. **Show HN** — link to the live site; post the "Show HN: cs-pathway — a source-verified 2027 CS
   roadmap with proof projects" title. Be present in the comments for the first hours.
3. **Reddit** — r/learnprogramming, r/csMajors, r/computerscience, r/cscareerquestions (read each
   community's self-promotion rules first; post as a student sharing a free tool, not as a brand).
4. **University communities** — CS clubs, Discord servers, class group chats. Offer to add a
   proof project or correct a module; ask for feedback rather than asking for upvotes.
5. **LinkedIn / X** — short story: why you built it, one screenshot, one link, one ask
   ("tell me which module is confusing").

## Draft posts

**Show HN**

> I'm a CS student heading into 2027. I kept collecting tutorials and finishing none, so I
> built cs-pathway: a free, source-verified path of 31 modules across 5 phases. Each module has
> 5 sourced quiz questions, a proof project, and trusted cheatsheets (109 entries, 27 snippets
> run in CI). Every factual claim has a primary source and a review date. Public content needs
> no account; accounts are optional for syncing.
>
> It is not a job guarantee and it does not cover everything in CS. It is the practical subset
> I am using, with a proof at the end of every phase. I would value feedback on where the path
> is wrong, too fast or too vague.
>
> https://cs-pathway.vercel.app

**Reddit / LinkedIn short version**

> I built a free 2027 CS study roadmap that is strict about evidence: every claim has a source
> and a review date, every runnable cheatsheet snippet runs in CI, and every phase ends with a
> proof project you can put in a repo. 31 modules, 109 cheatsheets, no account needed to read.
> Looking for feedback from students about what is confusing. https://cs-pathway.vercel.app

## Beta loop before a wide post

1. Ask 10–20 students to take `/start` and finish one module. Watch where they hesitate.
2. Fix the top three comprehension problems and note them in `/changelog`.
3. Publish a short `v0.8.0` release with screenshots.
4. Post on one channel first, wait 48 hours, then adapt for the next.
5. Check `/stats` (aggregate path counts, no personal data) and GitHub issues after each post.
6. Record any correction with its source; never argue away a valid correction.

## What to measure

- `/stats`: views by path (7 and 30 day), top pages, all-time. No cookies, no IP storage.
- GitHub: stars are vanity; **issues, PRs and corrections** are signal.
- Feedback issues: which module was confusing, where people stopped.
- Server-side: `/api/health` uptime and error logs in Vercel (runtime logs kept 1 hour on Hobby).

## Capacity notes (checked 22 Dec 2026)

- Vercel Hobby: non-commercial personal use; 100 GB fast data transfer, 1M function invocations,
  4 active CPU hours, 10 GB fast origin transfer per month; a Hobby project can be paused if it
  exceeds allowances. Public pages are static and cached by the CDN.
- Neon Free: 100 CU-hours/project/month, 1 GB Postgres storage/project (20 GB/account), 5 GB
  public network transfer/project, scale-to-zero after 5 minutes. If compute is suspended, public
  pages still load and account sync shows an error banner.
- `/api/views` writes one small upsert per page view; if that fails, the response is still 204
  and the page is unaffected.
