# Email and password reset

Checked on 22 December 2026. No paid service is required.

## What auth the project uses

- **Better Auth 1.7.18** with the Drizzle adapter on **Neon Postgres** (`pg`, pooled connection).
- **Email + password** is live: passwords are hashed with scrypt, sessions live in the database,
  cookies are `Secure` in production, and Better Auth's rate limits plus origin checks are on.
- **Google and GitHub OAuth** are wired in `server/auth.ts` and appear on `/signin` and `/signup`
  only when their client IDs and secrets are set. See `docs/oauth-setup.md`.
- **Change password** works on `/account` for signed-in email/password users. It revokes the
  other sessions.
- **Password reset by email** is implemented and switches on when one email provider is
  configured. Without it, `/signin` says reset is not configured and hides the link.

## Free email sender: recommendation

| Provider | Free tier (checked 22 Dec 2026) | Needs a domain? | Fit here |
| --- | --- | --- | --- |
| **Brevo** | Free forever plan, no credit card required | No — verify a sender email address | **Recommended** while the site is on `cs-pathway.vercel.app` |
| Resend | 3,000 emails/month, 100/day | Yes — a verified sending domain | Good later if a custom domain is added |
| Gmail SMTP | Personal account limits | No | Fragile for transactional mail; not recommended |

Brevo wins because the site has no custom domain yet. You create a free account, add a sender
email you control (`Senders`), click the confirmation link, and create a transactional API key.
You do **not** need marketing contacts, a newsletter or a paid plan. Check the current daily
limit in the Brevo dashboard before a large launch.

## Enable Brevo password reset

1. Create a Brevo account (free, no card) at <https://www.brevo.com>.
2. Under **Senders, Domains & Dedicated IPs**, add the email address you will send from and
   confirm the verification email. A `From` address that looks like the project helps deliverability.
3. Create an API key (transactional / SMTP key) with send permission.
4. Add these environment variables locally (`.env.local`) and in Vercel for Production:

   ```bash
   EMAIL_FROM="cs-pathway <your-verified-sender@example.com>"
   BREVO_API_KEY=xkeysib-...
   ```

   Leave `RESEND_API_KEY` unset. Never commit these values.
5. Restart `npm run dev` (or redeploy on Vercel). `GET /api/config` now returns
   `"emailReset": true`, and `/signin` shows **Forgot password?**.
6. Test: open `/forgot-password`, enter an account email, follow the link, set a new password,
   then sign in. The link expires in one hour, works once, and revokes other sessions.

## Resend instead (needs a domain)

Set `EMAIL_FROM` and `RESEND_API_KEY` and leave `BREVO_API_KEY` unset. Add the domain in
Resend and configure its DNS records (SPF, DKIM, DMARC) before sending to real users.

## Current deployment status (23 Dec 2026)

- Brevo Free is connected: verified sender active, free plan showing **300 emails/day**.
- `EMAIL_FROM` and `BREVO_API_KEY` are stored as hidden env vars in Vercel for Production and
  Preview, and in the untracked local `.env.local`. No key is in git.
- The full flow was verified locally on 23 Dec 2026 with `npm run test:reset`: sign-up, request
  reset, Brevo accepted the email, reset token stored, new password works, old password rejected,
  test account deleted. Inbox delivery to a third mail client is not independently checked.
- `npm run test:reset` sends one real test email and cleans up its account. Use
  `RESET_TEST_EMAIL` to choose the recipient; by default it uses a plus-alias of the `EMAIL_FROM`
  address. Do not run it in CI.

## What sends, and what does not

- Only password-reset email is sent. There is no verification email, no newsletter, no
  marketing email and no reminder email.
- The reset response is always generic ("If that email has an account…") so it does not reveal
  whether an address is registered.
- `server/email.ts` uses plain `fetch` to the provider API: no new dependency, no SDK.
- If the provider rejects a send, the error is logged on the server and the user still sees the
  generic response. Check the provider dashboard and runtime logs if reset mail stops arriving.
- Privacy: the email address is sent to the provider only to deliver the reset link. The
  `/privacy` page describes this.

## Still optional

- **Google and GitHub OAuth**: free, no email sending needed, gives password-free sign-in.
  Setup checklist: `docs/oauth-setup.md`.
- **Email verification**: not enabled. It needs a second transactional email and a decision
  about what to do when an account is unverified, so it is deferred.
