import { config } from 'dotenv'
import { Pool } from 'pg'

config({ path: '.env.local' })
config()

const base = (process.env.RESET_TEST_API_URL ?? 'http://127.0.0.1:3101').replace(/\/$/, '')
const origin = process.env.RESET_TEST_ORIGIN ?? process.env.BETTER_AUTH_URL ?? 'http://localhost:5173'
const databaseUrl = process.env.DATABASE_URL

if (!databaseUrl) {
  console.error('test:reset needs DATABASE_URL in .env.local')
  process.exit(1)
}

function parseFrom(raw: string | undefined): string | null {
  if (!raw) return null
  const match = raw.match(/<([^>]+)>/)
  return (match?.[1] ?? raw).trim()
}

function testRecipient(): string {
  if (process.env.RESET_TEST_EMAIL) return process.env.RESET_TEST_EMAIL
  const from = parseFrom(process.env.EMAIL_FROM)
  if (!from || !from.includes('@')) {
    throw new Error('Set EMAIL_FROM or RESET_TEST_EMAIL so the test can pick a recipient.')
  }
  const [local, domain] = from.split('@')
  return `${local}+cs-pathway-reset-${Date.now()}@${domain}`
}

async function authPost(path: string, body: unknown): Promise<Response> {
  return fetch(`${base}/api/auth${path}`, {
    method: 'POST',
    headers: { 'content-type': 'application/json', origin },
    body: JSON.stringify(body),
  })
}

function assert(condition: unknown, message: string): asserts condition {
  if (!condition) throw new Error(message)
}

const email = testRecipient()
const oldPassword = `old-${Date.now()}-correct-horse`
const newPassword = `new-${Date.now()}-correct-horse`
const pool = new Pool({ connectionString: databaseUrl })
let userId: string | null = null

try {
  const configResponse = await fetch(`${base}/api/config`)
  const configBody = (await configResponse.json()) as { emailReset?: boolean }
  assert(configBody.emailReset, 'Email reset is not configured (set EMAIL_FROM + provider key and restart the API).')

  const signUp = await authPost('/sign-up/email', {
    name: 'Reset Flow Test',
    email,
    password: oldPassword,
  })
  assert(signUp.ok, `sign-up failed with ${signUp.status}`)

  const userRow = await pool.query<{ id: string }>('select id from "user" where email = $1', [email])
  userId = userRow.rows[0]?.id ?? null
  assert(userId, 'test user was not created')

  const requestReset = await authPost('/request-password-reset', { email })
  assert(requestReset.ok, `request-password-reset failed with ${requestReset.status}`)

  const tokenRow = await pool.query<{ identifier: string }>(
    `select identifier from verification
     where value = $1 and identifier like 'reset-password:%'
     order by created_at desc limit 1`,
    [userId],
  )
  const identifier = tokenRow.rows[0]?.identifier
  assert(identifier, 'no reset token was stored (email sending may have failed; check API logs)')
  const token = identifier.slice('reset-password:'.length)

  const reset = await authPost('/reset-password', { newPassword, token })
  assert(reset.ok, `reset-password failed with ${reset.status}`)

  const signInNew = await authPost('/sign-in/email', { email, password: newPassword })
  assert(signInNew.ok, `sign-in with the new password failed with ${signInNew.status}`)

  const signInOld = await authPost('/sign-in/email', { email, password: oldPassword })
  assert(!signInOld.ok, 'old password still works after reset')

  console.log('reset: request accepted, token stored, new password works, old password rejected')
  console.log(`reset: a test email was sent to ${email.replace(/(.{2}).+(@.+)/, '$1...$2')}`)
} finally {
  if (userId) {
    await pool.query('delete from verification where value = $1', [userId]).catch(() => undefined)
    await pool.query('delete from "user" where id = $1', [userId]).catch(() => undefined)
  }
  await pool.end()
}
