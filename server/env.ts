import { config } from 'dotenv'

// Local development only. Vercel injects the same names at runtime.
config({ path: '.env.local' })
config()

export const isProduction = process.env.NODE_ENV === 'production'

export const authUrl = process.env.BETTER_AUTH_URL ?? 'http://localhost:5173'

export const trustedOrigins = (() => {
  const origins = new Set([
    authUrl,
    'http://localhost:5173',
    'http://127.0.0.1:5173',
    'http://localhost:4173',
    'http://127.0.0.1:4173',
    'http://localhost:5174',
    'http://127.0.0.1:5174',
  ])
  if (process.env.VERCEL_URL) origins.add(`https://${process.env.VERCEL_URL}`)
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) {
    origins.add(`https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`)
  }
  return [...origins]
})()

export function requireEnv(name: string): string {
  const value = process.env[name]
  if (!value) throw new Error(`${name} is not set`)
  return value
}

export const databaseUrl = requireEnv('DATABASE_URL')
export const databaseUrlUnpooled = process.env.DATABASE_URL_UNPOOLED ?? databaseUrl
export const authSecret = requireEnv('BETTER_AUTH_SECRET')

if (authSecret.length < 32) {
  throw new Error('BETTER_AUTH_SECRET must be at least 32 characters')
}

export const oauth = {
  google:
    process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET
      ? { clientId: process.env.GOOGLE_CLIENT_ID, clientSecret: process.env.GOOGLE_CLIENT_SECRET }
      : null,
  github:
    process.env.GITHUB_CLIENT_ID && process.env.GITHUB_CLIENT_SECRET
      ? { clientId: process.env.GITHUB_CLIENT_ID, clientSecret: process.env.GITHUB_CLIENT_SECRET }
      : null,
}

type EmailConfig =
  | { provider: 'brevo'; apiKey: string; fromName: string; fromEmail: string }
  | { provider: 'resend'; apiKey: string; fromName: string; fromEmail: string }

function parseFrom(raw: string): { name: string; email: string } | null {
  const trimmed = raw.trim()
  const match = trimmed.match(/^(.+?)\s*<([^>]+)>$/)
  const email = (match?.[2] ?? trimmed).trim()
  if (!email || !email.includes('@')) return null
  const name = (match?.[1] ?? 'cs-pathway').trim().replace(/^"|"$/g, '')
  return { name: name || 'cs-pathway', email }
}

/**
 * Password-reset email is optional. Set EMAIL_FROM plus either BREVO_API_KEY or RESEND_API_KEY.
 * Brevo works with a verified sender address; Resend needs a verified domain.
 */
export const emailConfig: EmailConfig | null = (() => {
  const from = parseFrom(process.env.EMAIL_FROM ?? '')
  if (!from) return null
  if (process.env.BREVO_API_KEY) {
    return {
      provider: 'brevo',
      apiKey: process.env.BREVO_API_KEY,
      fromName: from.name,
      fromEmail: from.email,
    }
  }
  if (process.env.RESEND_API_KEY) {
    return {
      provider: 'resend',
      apiKey: process.env.RESEND_API_KEY,
      fromName: from.name,
      fromEmail: from.email,
    }
  }
  return null
})()
