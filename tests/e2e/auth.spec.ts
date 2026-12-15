import { test, expect } from '@playwright/test'
import { Pool } from 'pg'

const hasDatabase = Boolean(process.env.DATABASE_URL)
const email = `e2e-auth-${Date.now()}@example.com`
const mergeEmail = `e2e-merge-${Date.now()}@example.com`
const password = 'correct-horse-battery-staple'

test.describe('accounts', () => {
  test.skip(!hasDatabase, 'Requires DATABASE_URL and the local API')

  test.afterAll(async () => {
    if (!hasDatabase) return
    const pool = new Pool({ connectionString: process.env.DATABASE_URL })
    await pool
      .query('delete from "user" where email in ($1, $2)', [email, mergeEmail])
      .catch(() => undefined)
    await pool.end()
  })

  test('sign up, sync, sign out, sign in and delete', async ({ page }) => {
    await page.goto('/signup')
    await page.locator('#signup-name').fill('E2E Account')
    await page.locator('#signup-email').fill(email)
    await page.locator('#signup-password').fill(password)
    await page.locator('#signup-confirm').fill(password)
    await page.getByRole('button', { name: 'Create account' }).click()
    await expect(page).toHaveURL(/\/dashboard/)

    await page.goto('/account')
    await expect(page.getByText(`Signed in as ${email}`)).toBeVisible()
    await page.locator('#account-hours').fill('8')
    await page.getByRole('button', { name: 'Save plan' }).click()
    await page.getByRole('button', { name: 'Save this browser to account' }).click()
    await expect(page.getByText(/data is now saved to your account/)).toBeVisible({
      timeout: 25_000,
    })

    await page.getByRole('button', { name: 'Sign out', exact: true }).click()
    await expect(page).toHaveURL('http://127.0.0.1:4173/')

    await page.goto('/signin')
    await page.locator('#signin-email').fill(email)
    await page.locator('#signin-password').fill(password)
    await page.getByRole('button', { name: 'Sign in', exact: true }).click()
    await expect(page).toHaveURL(/\/dashboard/)

    await page.goto('/account')
    await expect(page.getByText('Your account has a saved state.')).toBeVisible()
    await page.locator('#account-delete').fill('delete')
    await page.getByRole('button', { name: 'Delete my account' }).click()
    await expect(page).toHaveURL('http://127.0.0.1:4173/')
  })

  test('first sign-in merges browser and account data without losing either copy', async ({
    page,
  }) => {
    await page.goto('/signup')
    await page.locator('#signup-name').fill('E2E Merge')
    await page.locator('#signup-email').fill(mergeEmail)
    await page.locator('#signup-password').fill(password)
    await page.locator('#signup-confirm').fill(password)
    await page.getByRole('button', { name: 'Create account' }).click()
    await expect(page).toHaveURL(/\/dashboard/)

    // Build an account copy with a plan and a note on the older key.
    await page.goto('/account')
    await page.locator('#account-hours').fill('8')
    await page.getByRole('button', { name: 'Save plan' }).click()
    await page.goto('/module/f-git')
    await page.getByLabel('Your note').fill('Account copy of the git note.')
    await page.getByRole('button', { name: 'Save note' }).click()
    await expect(page.getByText('Note saved in this browser.')).toBeVisible()
    await page.goto('/account')
    await page.getByRole('button', { name: 'Save this browser to account' }).click()
    await expect(page.getByText(/data is now saved to your account/)).toBeVisible({
      timeout: 25_000,
    })

    await page.getByRole('button', { name: 'Sign out', exact: true }).click()
    await expect(page).toHaveURL('http://127.0.0.1:4173/')

    // Replace the browser with a guest copy: newer shared note, progress and a browser-only note.
    const guest = {
      version: 1,
      profile: null,
      placement: null,
      progress: {
        'p1-node': { status: 'in_progress', updatedAt: new Date().toISOString() },
      },
      quizzes: {},
      notes: {
        'module:f-git': {
          body: 'Browser copy of the git note (newer).',
          updatedAt: new Date(Date.now() + 2000).toISOString(),
        },
        'module:p1-node': {
          body: 'Browser-only note about Node streams.',
          updatedAt: new Date(Date.now() + 2000).toISOString(),
        },
      },
      proofs: {},
      pins: {},
      tools: {},
      review: null,
      streakEnabled: false,
      activity: [],
      reviews: {},
    }
    await page.evaluate((state) => {
      window.localStorage.clear()
      window.localStorage.setItem('cs-pathway:v1', JSON.stringify(state))
    }, guest)

    await page.goto('/signin')
    await page.locator('#signin-email').fill(mergeEmail)
    await page.locator('#signin-password').fill(password)
    await page.getByRole('button', { name: 'Sign in', exact: true }).click()
    await expect(page).toHaveURL(/\/dashboard/)

    await expect(page.getByText('This account already has saved data')).toBeVisible()
    await page.getByRole('button', { name: 'Merge with account' }).click()
    await expect(page.getByText('This account already has saved data')).toHaveCount(0, {
      timeout: 25_000,
    })

    const server = await page.evaluate(async () => {
      const response = await fetch('/api/state', { credentials: 'same-origin' })
      return (await response.json()) as {
        state: {
          profile: { hoursPerWeek: number } | null
          progress: Record<string, { status: string }>
          notes: Record<string, { body: string }>
        }
      }
    })
    expect(server.state.profile?.hoursPerWeek).toBe(8)
    expect(server.state.progress['p1-node']?.status).toBe('in_progress')
    expect(server.state.notes['module:f-git']?.body).toBe('Browser copy of the git note (newer).')
    expect(server.state.notes['module:p1-node']?.body).toBe('Browser-only note about Node streams.')

    await page.goto('/notes')
    await expect(page.getByText('Browser copy of the git note (newer).')).toBeVisible()
    await expect(page.getByText('Browser-only note about Node streams.')).toBeVisible()

    await page.goto('/account')
    await page.locator('#account-delete').fill('delete')
    await page.getByRole('button', { name: 'Delete my account' }).click()
    await expect(page).toHaveURL('http://127.0.0.1:4173/')
  })
})
