import { betterAuth } from 'better-auth'
import { drizzleAdapter } from 'better-auth/adapters/drizzle'
import { db } from './db.js'
import { authSchema } from './auth-schema.js'
import { authSecret, authUrl, emailConfig, isProduction, oauth, trustedOrigins } from './env.js'
import { sendPasswordResetEmail } from './email.js'

const socialProviders = {
  ...(oauth.google ? { google: oauth.google } : {}),
  ...(oauth.github ? { github: oauth.github } : {}),
}

const baseUrl = authUrl.replace(/\/$/, '')

export const auth = betterAuth({
  appName: 'cs-pathway',
  baseURL: authUrl,
  secret: authSecret,
  database: drizzleAdapter(db, {
    provider: 'pg',
    schema: authSchema,
  }),
  emailAndPassword: {
    enabled: true,
    minPasswordLength: 10,
    maxPasswordLength: 128,
    requireEmailVerification: false,
    resetPasswordTokenExpiresIn: 60 * 60,
    revokeSessionsOnPasswordReset: true,
    ...(emailConfig
      ? {
          sendResetPassword: async ({
            user,
            token,
          }: {
            user: { email: string; name?: string | null }
            url: string
            token: string
          }) => {
            const resetUrl = `${baseUrl}/reset-password?token=${encodeURIComponent(token)}`
            try {
              await sendPasswordResetEmail({
                to: user.email,
                name: user.name ?? '',
                url: resetUrl,
              })
            } catch (error) {
              // Keep the public response generic; log the provider failure for the operator.
              console.error('Password reset email failed', error)
            }
          },
        }
      : {}),
  },
  socialProviders,
  trustedOrigins,
  session: {
    expiresIn: 60 * 60 * 24 * 30,
    updateAge: 60 * 60 * 24,
  },
  rateLimit: {
    enabled: true,
    window: 10,
    max: 100,
  },
  advanced: {
    useSecureCookies: isProduction,
    ipAddress: {
      // Vercel sets x-real-ip at the proxy; the dev server overwrites it too.
      ipAddressHeaders: ['x-real-ip'],
    },
  },
})
