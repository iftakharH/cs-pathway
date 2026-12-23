import { expect, test } from '@playwright/test'

test('guest can place, learn, quiz, submit a proof, pin and keep notes', async ({ page }) => {
  await page.goto('/')
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Stop collecting tutorials')

  await page.getByRole('link', { name: 'Find my starting point' }).first().click()
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Find your first module')

  await page.getByRole('radio', { name: /git rebase origin\/main/ }).check()
  await page.getByRole('radio', { name: /dependency array is missing/ }).check()
  await page.getByRole('radio', { name: /Retrieval recall on a labelled set/ }).check()
  await page.getByRole('radio', { name: /Precision, recall and a majority-class baseline/ }).check()
  await page.getByRole('radio', { name: /They have already paid/ }).check()
  await page.getByRole('button', { name: 'Show my starting point' }).click()

  await expect(page.getByRole('heading', { level: 1 })).toContainText('Start at phase F')
  await page.getByRole('link', { name: /Start “Git: changes you can undo”/ }).click()
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Git: changes you can undo')

  // Answer every quiz question by choosing the first option.
  const quizGroups = page.locator('fieldset').filter({ has: page.getByText(/^Question \d of 5$/) })
  const count = await quizGroups.count()
  expect(count).toBe(5)
  for (let index = 0; index < count; index += 1) {
    await quizGroups.nth(index).getByRole('radio').first().check()
  }
  await expect(page.getByText(/You scored \d\/5/)).toBeVisible()

  // Score the three rubric criteria at level 2 and submit a proof.
  const proof = page.locator('#proof')
  for (const offset of [2, 6, 10]) {
    await proof.getByRole('radio').nth(offset).check()
  }
  await proof.locator('#repo-f-git').fill('https://github.com/example/recovery')
  await proof.getByRole('button', { name: 'Save and mark done' }).click()
  await expect(proof.getByText('You marked this module done.')).toBeVisible()

  await page.goto('/dashboard')
  await expect(page.getByText('Modules with evidence')).toBeVisible()
  await expect(page.getByText('1/31')).toBeVisible()

  await page.goto('/cheatsheet/git-undo')
  await page.getByRole('button', { name: 'Pin git-undo' }).click()
  await page.goto('/pins')
  await expect(page.getByText('Undo a change without losing the wrong thing').first()).toBeVisible()
  await expect(page.getByRole('button', { name: 'Export Markdown' })).toBeEnabled()

  await page.goto('/module/f-git')
  await page.getByLabel('Your note').fill('The reflog saved me after a hard reset.')
  await page.getByRole('button', { name: 'Save note' }).click()
  await expect(page.getByText('Note saved in this browser.')).toBeVisible()
  await page.goto('/notes')
  await expect(page.getByText('The reflog saved me after a hard reset.')).toBeVisible()
})

test('every phase has modules and every module has a proof', async ({ page }) => {
  for (const phase of ['F', '1', '2', '3', 'S']) {
    await page.goto(`/phase/${phase}`)
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
    const moduleLinks = page.locator('a[href^="/module/"]')
    expect(await moduleLinks.count()).toBeGreaterThan(0)
  }

  const modules = ['f-git', 'p1-react', 'p2-rag', 'p3-pytorch', 's1-should-i-start']
  for (const id of modules) {
    await page.goto(`/module/${id}`)
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
    await expect(page.locator('#proof')).toContainText('Score yourself against the rubric')
  }
})

test('cheatsheet search narrows the library and opens an entry', async ({ page }) => {
  await page.goto('/cheatsheets')
  await expect(page.getByText(/\d+ entries/).first()).toBeVisible()
  await page.locator('#cheat-search').fill('rebase')
  await expect(page.getByText('Choose rebase or merge').first()).toBeVisible()
  await page.getByRole('link', { name: 'Choose rebase or merge' }).first().click()
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Choose rebase or merge')
  await expect(
    page
      .getByText('Executed by the snippet test suite on every push.')
      .or(page.getByText('Checked against the official docs, not executed.')),
  ).toBeVisible()
})

test('harness matrix filters and exposes file paths', async ({ page }) => {
  await page.goto('/harnesses')
  const table = page.locator('table')
  await expect(table.getByText('Claude Code')).toBeVisible()
  await expect(table.getByText('Gemini CLI')).toBeVisible()

  await page.getByRole('button', { name: 'Hide legacy' }).click()
  await expect(table.getByText('Gemini CLI')).toHaveCount(0)
  await expect(table.getByText('Codex CLI')).toBeVisible()

  await page.getByRole('button', { name: 'Reset' }).click()
  await table.getByRole('button', { name: /Antigravity CLI/ }).click()
  await expect(page.getByRole('heading', { name: 'Antigravity CLI' })).toBeVisible()
  await expect(page.getByText('Set it up in five minutes')).toBeVisible()
  await expect(page.getByText('.agents/skills/ (also ~/.gemini/config/skills/)')).toBeVisible()
})

test('review queue reschedules a missed question', async ({ page }) => {
  await page.addInitScript(() => {
    const state = {
      version: 1,
      profile: null,
      placement: null,
      progress: {},
      quizzes: {},
      notes: {},
      proofs: {},
      pins: {},
      tools: {},
      review: null,
      streakEnabled: false,
      activity: [],
      reviews: {
        'f-git-q1': {
          questionId: 'f-git-q1',
          moduleId: 'f-git',
          box: 0,
          dueAt: '2026-01-01',
          lastReviewedAt: null,
          misses: 1,
        },
      },
    }
    window.localStorage.setItem('cs-pathway:v1', JSON.stringify(state))
  })

  await page.goto('/review')
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Review what you missed')
  await page.getByRole('radio', { name: /^git init$/ }).check()
  await expect(page.getByText('This answer is scheduled from today.')).toBeVisible()

  const stored = await page.evaluate(() =>
    JSON.parse(window.localStorage.getItem('cs-pathway:v1') ?? '{}'),
  )
  expect(stored.reviews['f-git-q1'].box).toBe(1)
  expect(stored.reviews['f-git-q1'].lastReviewedAt).toMatch(/^\d{4}-\d{2}-\d{2}$/)
})

test('startup tools calculate and persist', async ({ page }) => {
  await page.goto('/tools?tool=dilution')
  await expect(page.getByText('5%', { exact: true })).toBeVisible()
  await page.locator('#dilution-investment').fill('100000')
  await expect(page.getByText('1%', { exact: true })).toBeVisible()

  await page.getByRole('button', { name: 'Pricing' }).click()
  await expect(page.getByText('$40')).toBeVisible()
  await expect(page.getByText('70%', { exact: true }).last()).toBeVisible()

  await page.getByRole('button', { name: 'Interview log' }).click()
  await page.locator('#interview-person').fill('Ada')
  await page.locator('#interview-problem').fill('Loses track of invoices')
  await page.getByRole('button', { name: 'Add conversation' }).click()
  await expect(page.getByText('Loses track of invoices')).toBeVisible()
})

test('agent page exposes the machine index and a copyable study brief', async ({
  page,
  context,
}) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write'])
  await page.goto('/for-agents')
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Use an agent')
  await expect(page.getByRole('link', { name: /llms\.txt/ }).first()).toBeVisible()

  await page.goto('/module/f-git')
  await page.getByRole('button', { name: 'Copy study brief' }).click()
  await expect(page.getByRole('button', { name: 'Brief copied' })).toBeVisible()
  const brief = await page.evaluate(() => navigator.clipboard.readText())
  expect(brief).toContain('Quiz me one question at a time')
  expect(brief).toContain('git-scm.com/book')
})

test('career checklist persists and route metadata updates on navigation', async ({ page }) => {
  await page.goto('/module/f-git')
  await expect(page).toHaveTitle(/Git: changes you can undo/)
  const canonical = page.locator('link[rel="canonical"]')
  await expect(canonical).toHaveAttribute('href', 'https://cs-pathway.vercel.app/module/f-git')

  await page.goto('/career')
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Turn proof into a career')
  const firstItem = page.getByRole('checkbox').first()
  await firstItem.check()
  await page.reload()
  await expect(page.getByRole('checkbox').first()).toBeChecked()
  await expect(page).toHaveTitle(/Career/)
})

test('ai coding track: the six-file builder persists and the proof saves', async ({ page }) => {
  await page.goto('/')
  await page.getByRole('link', { name: 'AI coding' }).first().click()
  await expect(page.getByRole('heading', { level: 1 })).toContainText('AI coding engine')
  await page
    .getByRole('button', { name: /The six-file harness/ })
    .first()
    .click()
  await expect(page.getByRole('link', { name: /Open module 2/ })).toBeVisible()

  await page.getByRole('link', { name: /Open module 2/ }).click()
  await expect(page.getByRole('heading', { level: 1 })).toContainText('The six-file harness')

  await page.getByRole('button', { name: 'Load example project' }).click()
  await page.getByRole('tab', { name: 'RELIABILITY.md' }).click()
  await expect(page.locator('#harness-panel pre')).toContainText('Critical user journeys')
  await page.getByRole('tab', { name: 'AGENTS.md' }).click()
  await page.getByLabel('Project name').fill('my-notes')
  await expect(page.locator('#harness-panel pre')).toContainText('my-notes')
  await page.reload()
  await expect(page.getByLabel('Project name')).toHaveValue('my-notes')
  await expect(page.locator('#harness-panel pre')).toContainText('my-notes')

  const quizGroups = page.locator('#quiz fieldset').filter({ hasText: /Question \d of 5/ })
  const count = await quizGroups.count()
  expect(count).toBe(5)
  for (let index = 0; index < count; index += 1) {
    await quizGroups.nth(index).getByRole('radio').first().check()
  }
  await expect(page.getByText(/You scored \d\/5/)).toBeVisible()

  const proof = page.locator('#proof')
  const radios = proof.getByRole('radio')
  const total = await radios.count()
  for (let index = 0; index < total; index += 4) {
    await radios.nth(index + 2).check()
  }
  await proof.locator('#repo-a2-harness').fill('https://github.com/example/harness')
  await proof.getByRole('button', { name: 'Save and mark done' }).click()
  await expect(proof.getByText('You marked this module done.')).toBeVisible()

  await page.reload()
  await expect(page.getByRole('heading', { level: 1 })).toContainText('The six-file harness')
  await expect(page.locator('#proof').getByText('You marked this module done.')).toBeVisible()
})
