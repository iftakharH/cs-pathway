// @vitest-environment jsdom
import { beforeEach, describe, expect, it } from 'vitest'
import {
  EMPTY_STATE,
  dueReviewItems,
  exportGuestJson,
  getSnapshot,
  hasProgress,
  importGuestJson,
  mergeGuestStates,
  recordQuiz,
  recordReviewAnswer,
  resetGuestData,
  saveNote,
  setPlacement,
  setProfile,
  togglePin,
  type GuestState,
} from '@/lib/store'

beforeEach(() => {
  resetGuestData()
  window.localStorage.clear()
})

describe('guest store', () => {
  it('saves a profile and persists it', () => {
    setProfile(12, '2')
    expect(getSnapshot().profile?.hoursPerWeek).toBe(12)
    expect(getSnapshot().profile?.targetPhase).toBe('2')
    const raw = window.localStorage.getItem('cs-pathway:v1')
    expect(raw).not.toBeNull()
    expect(JSON.parse(raw ?? '{}').profile.hoursPerWeek).toBe(12)
  })

  it('clamps hours into the allowed range', () => {
    setProfile(0, 'F')
    expect(getSnapshot().profile?.hoursPerWeek).toBe(1)
    setProfile(1000, 'F')
    expect(getSnapshot().profile?.hoursPerWeek).toBe(80)
  })

  it('round-trips an export through import', () => {
    setProfile(9, 'S')
    setPlacement({
      ratings: { F: 1, '1': 1, '2': 1, '3': 1, S: 1 },
      answers: { 'scenario-git': 0 },
      recommendedPhase: 'F',
      completedAt: new Date().toISOString(),
    })
    const exported = exportGuestJson()
    resetGuestData()
    expect(getSnapshot().profile).toBeNull()
    const result = importGuestJson(exported)
    expect(result.ok).toBe(true)
    expect(getSnapshot().profile?.hoursPerWeek).toBe(9)
    expect(getSnapshot().placement?.recommendedPhase).toBe('F')
  })

  it('rejects an invalid export without destroying current data', () => {
    setProfile(7, '1')
    const result = importGuestJson('{"version":2,"profile":null}')
    expect(result.ok).toBe(false)
    expect(getSnapshot().profile?.hoursPerWeek).toBe(7)
  })

  it('rejects malformed JSON', () => {
    const result = importGuestJson('not json')
    expect(result.ok).toBe(false)
    expect(result.error).toContain('not valid JSON')
  })

  it('adds missing collections from older exports', () => {
    setProfile(5, 'F')
    const data = JSON.parse(exportGuestJson()) as Record<string, unknown>
    delete data.proofs
    delete data.quizzes
    const result = importGuestJson(JSON.stringify(data))
    expect(result.ok).toBe(true)
    expect(getSnapshot().proofs).toEqual({})
    expect(getSnapshot().quizzes).toEqual({})
  })

  it('enforces the note length cap', () => {
    const tooLong = 'a'.repeat(5001)
    const rejected = saveNote('module:f-git', tooLong)
    expect(rejected.ok).toBe(false)
    expect(rejected.error).toContain('5,000')

    const accepted = saveNote('module:f-git', 'A useful note about rebasing.')
    expect(accepted.ok).toBe(true)
    expect(getSnapshot().notes['module:f-git']?.body).toContain('rebasing')
  })

  it('deletes a note when saved empty', () => {
    saveNote('module:f-git', 'temporary')
    saveNote('module:f-git', '   ')
    expect(getSnapshot().notes['module:f-git']).toBeUndefined()
  })

  it('toggles a pin and records activity', () => {
    togglePin('git-undo')
    expect(getSnapshot().pins['git-undo']).toBeDefined()
    expect(getSnapshot().activity[0]?.kind).toBe('cheat:pinned')
    togglePin('git-undo')
    expect(getSnapshot().pins['git-undo']).toBeUndefined()
  })

  it('records a quiz and moves an untouched module to in progress', () => {
    recordQuiz('f-git', 4, 5, [0, 1, 2, 0, 1])
    expect(getSnapshot().quizzes['f-git']?.score).toBe(4)
    expect(getSnapshot().progress['f-git']?.status).toBe('in_progress')
  })

  it('does not downgrade a done module when a quiz is retaken', () => {
    recordQuiz('f-git', 5, 5, [])
    const store = getSnapshot()
    expect(store.progress['f-git']?.status).toBe('in_progress')
    expect(EMPTY_STATE.profile).toBeNull()
  })

  it('schedules only the missed quiz questions for review', () => {
    recordQuiz(
      'f-git',
      1,
      2,
      [0, 1],
      [
        { id: 'f-git-q1', answerIndex: 0 },
        { id: 'f-git-q2', answerIndex: 0 },
      ],
    )
    const reviews = getSnapshot().reviews
    expect(reviews['f-git-q1']).toBeUndefined()
    expect(reviews['f-git-q2']?.box).toBe(0)
    expect(reviews['f-git-q2']?.misses).toBe(1)
    expect(dueReviewItems(getSnapshot(), '2099-01-01')).toHaveLength(1)
  })

  it('moves a correct review further out and resets a miss', () => {
    recordQuiz('f-git', 0, 1, [1], [{ id: 'f-git-q1', answerIndex: 0 }])
    recordReviewAnswer('f-git-q1', true)
    expect(getSnapshot().reviews['f-git-q1']?.box).toBe(1)

    recordReviewAnswer('f-git-q1', false)
    const reset = getSnapshot().reviews['f-git-q1']
    expect(reset?.box).toBe(0)
    expect(reset?.misses).toBe(2)
    expect(reset?.lastReviewedAt).toMatch(/^\d{4}-\d{2}-\d{2}$/)
  })
})

describe('hasProgress', () => {
  it('counts tool state, placement and questions even without a profile', () => {
    expect(hasProgress(EMPTY_STATE)).toBe(false)
    expect(hasProgress({ ...EMPTY_STATE, tools: { runway: { months: 8 } } })).toBe(true)
    expect(
      hasProgress({
        ...EMPTY_STATE,
        review: { shipped: '', blocked: '', next: '', updatedAt: '2026-12-01' },
      }),
    ).toBe(true)
  })
})

describe('mergeGuestStates', () => {
  const t1 = '2026-12-01T10:00:00.000Z'
  const t2 = '2026-12-02T10:00:00.000Z'
  const t3 = '2026-12-03T10:00:00.000Z'

  function state(patch: Partial<GuestState>): GuestState {
    return { ...EMPTY_STATE, ...patch }
  }

  it('keeps the newest progress and unions notes and pins', () => {
    const server = state({
      progress: { 'f-git': { status: 'in_progress', updatedAt: t1 } },
      notes: {
        'module:f-git': { body: 'server copy', updatedAt: t1 },
        'module:p1-node': { body: 'server only', updatedAt: t1 },
      },
      pins: { 'git-undo': t1 },
    })
    const local = state({
      progress: {
        'f-git': { status: 'done', updatedAt: t2 },
        'p1-react': { status: 'in_progress', updatedAt: t2 },
      },
      notes: {
        'module:f-git': { body: 'browser copy', updatedAt: t2 },
        'module:p1-react': { body: 'browser only', updatedAt: t2 },
      },
      pins: { 'git-undo': t2, 'mcp-server': t2 },
    })

    const merged = mergeGuestStates(server, t1, local)
    expect(merged.progress['f-git']?.status).toBe('done')
    expect(merged.progress['p1-react']?.status).toBe('in_progress')
    expect(merged.notes['module:f-git']?.body).toBe('browser copy')
    expect(merged.notes['module:p1-node']?.body).toBe('server only')
    expect(merged.notes['module:p1-react']?.body).toBe('browser only')
    expect(Object.keys(merged.pins).sort()).toEqual(['git-undo', 'mcp-server'])
  })

  it('keeps the server copy for conflicts when the account is newer', () => {
    const server = state({
      notes: { 'module:f-git': { body: 'account wins', updatedAt: t3 } },
      profile: { hoursPerWeek: 6, targetPhase: '1', startedAt: t1 },
      tools: { runway: { months: 6 } },
    })
    const local = state({
      notes: {
        'module:f-git': { body: 'stale browser copy', updatedAt: t1 },
        'module:p1-node': { body: 'local only', updatedAt: t1 },
      },
      profile: { hoursPerWeek: 12, targetPhase: '2', startedAt: t1 },
      tools: { runway: { months: 2 }, pricing: { seats: 20 } },
    })

    const merged = mergeGuestStates(server, t3, local)
    expect(merged.notes['module:f-git']?.body).toBe('account wins')
    expect(merged.notes['module:p1-node']?.body).toBe('local only')
    expect(merged.profile?.hoursPerWeek).toBe(6)
    expect(merged.tools).toEqual({ runway: { months: 6 }, pricing: { seats: 20 } })
  })

  it('takes the newer browser profile when the browser copy is newer', () => {
    const server = state({ profile: { hoursPerWeek: 6, targetPhase: '1', startedAt: t1 } })
    const local = state({
      profile: { hoursPerWeek: 10, targetPhase: '2', startedAt: t2 },
      progress: { 'f-git': { status: 'done', updatedAt: t3 } },
    })
    expect(mergeGuestStates(server, t1, local).profile?.hoursPerWeek).toBe(10)
  })

  it('deduplicates activity and keeps the newest 200 entries', () => {
    const server = state({ activity: [{ at: t2, kind: 'note:saved', refId: 'module:f-git' }] })
    const local = state({
      activity: [
        { at: t3, kind: 'quiz:completed', refId: 'f-git' },
        { at: t2, kind: 'note:saved', refId: 'module:f-git' },
      ],
    })
    const merged = mergeGuestStates(server, t1, local)
    expect(merged.activity).toHaveLength(2)
    expect(merged.activity[0]?.at).toBe(t3)
  })

  it('keeps a newer browser deletion instead of resurrecting the server note or pin', () => {
    const server = state({
      notes: { 'module:f-git': { body: 'old note', updatedAt: t1 } },
      pins: { 'git-undo': t1 },
    })
    const local = state({
      tombstones: { notes: { 'module:f-git': t2 }, pins: { 'git-undo': t2 } },
    })
    const merged = mergeGuestStates(server, t1, local)
    expect(merged.notes['module:f-git']).toBeUndefined()
    expect(merged.pins['git-undo']).toBeUndefined()
    expect(merged.tombstones.notes['module:f-git']).toBe(t2)
    expect(merged.tombstones.pins['git-undo']).toBe(t2)
  })

  it('lets a newer note or pin beat an older tombstone', () => {
    const server = state({
      notes: { 'module:f-git': { body: 'new note', updatedAt: t3 } },
      pins: { 'git-undo': t3 },
    })
    const local = state({
      tombstones: { notes: { 'module:f-git': t1 }, pins: { 'git-undo': t1 } },
    })
    const merged = mergeGuestStates(server, t3, local)
    expect(merged.notes['module:f-git']?.body).toBe('new note')
    expect(merged.pins['git-undo']).toBe(t3)
    expect(merged.tombstones.notes['module:f-git']).toBeUndefined()
    expect(merged.tombstones.pins['git-undo']).toBeUndefined()
  })

  it('propagates a newer server deletion without dropping unrelated local records', () => {
    const server = state({
      tombstones: { notes: { 'module:f-git': t3 }, pins: {} },
    })
    const local = state({
      notes: { 'module:f-git': { body: 'stale note', updatedAt: t1 } },
      pins: { 'git-undo': t1 },
    })
    const merged = mergeGuestStates(server, t3, local)
    expect(merged.notes['module:f-git']).toBeUndefined()
    expect(merged.pins['git-undo']).toBe(t1)
  })
})

describe('deletion tombstones', () => {
  it('records a tombstone when a note is deleted and clears it when rewritten', () => {
    saveNote('module:f-git', 'keep this')
    saveNote('module:f-git', '')
    expect(getSnapshot().notes['module:f-git']).toBeUndefined()
    expect(getSnapshot().tombstones.notes['module:f-git']).toBeDefined()
    saveNote('module:f-git', 'back again')
    expect(getSnapshot().tombstones.notes['module:f-git']).toBeUndefined()
  })

  it('records a tombstone when a pin is removed and clears it when pinned again', () => {
    togglePin('git-undo')
    togglePin('git-undo')
    expect(getSnapshot().pins['git-undo']).toBeUndefined()
    expect(getSnapshot().tombstones.pins['git-undo']).toBeDefined()
    togglePin('git-undo')
    expect(getSnapshot().tombstones.pins['git-undo']).toBeUndefined()
  })

  it('imports an older export without tombstones', () => {
    setProfile(7, '1')
    const data = JSON.parse(exportGuestJson()) as Record<string, unknown>
    delete data.tombstones
    data.notes = { 'module:f-git': { body: 'old export', updatedAt: '2026-11-01T00:00:00.000Z' } }
    resetGuestData()
    expect(importGuestJson(JSON.stringify(data)).ok).toBe(true)
    expect(getSnapshot().tombstones).toEqual({ notes: {}, pins: {} })
    expect(getSnapshot().notes['module:f-git']?.body).toBe('old export')
  })
})
