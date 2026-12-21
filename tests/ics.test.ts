import { describe, expect, it } from 'vitest'
import { buildPlanIcs } from '@/lib/ics'
import type { Plan } from '@/lib/planner'

const plan: Plan = {
  weeks: [
    {
      index: 1,
      startDate: '2026-12-22',
      hours: 8,
      modules: [
        {
          hours: 8,
          module: {
            id: 'f-git',
            phase: 'F',
            order: 1,
            title: 'Git, changes; and undo',
            estHours: { min: 6, max: 9 },
          },
        },
      ],
    },
    {
      index: 2,
      startDate: '2026-12-29',
      hours: 5,
      modules: [
        {
          hours: 5,
          module: {
            id: 'f-terminal',
            phase: 'F',
            order: 2,
            title: 'Terminal: files, pipes and processes',
            estHours: { min: 4, max: 6 },
          },
        },
      ],
    },
  ],
  totalHours: 13,
  moduleCount: 2,
  minWeeks: 2,
  maxWeeks: 2,
  empty: false,
}

describe('buildPlanIcs', () => {
  const ics = buildPlanIcs(plan, { now: new Date('2026-12-22T10:00:00.000Z') })

  it('creates one all-day event per plan week', () => {
    expect(ics).toContain('BEGIN:VCALENDAR')
    expect(ics).toContain('END:VCALENDAR')
    expect(ics.match(/BEGIN:VEVENT/g)).toHaveLength(2)
    expect(ics).toContain('DTSTART;VALUE=DATE:20261222')
    expect(ics).toContain('DTEND;VALUE=DATE:20261223')
    expect(ics).toContain('DTSTART;VALUE=DATE:20261229')
    expect(ics).toContain('DTSTAMP:20261222T100000Z')
    expect(ics).toContain('UID:week-1-20261222@cs-pathway.vercel.app')
  })

  it('escapes text values and keeps every line within 75 characters', () => {
    const unfolded = ics.replace(/\r\n /g, '')
    expect(unfolded).toContain('SUMMARY:Study: Git\\, changes\\; and undo')
    expect(unfolded).toContain('https://cs-pathway.vercel.app/module/f-git')
    for (const line of ics.split('\r\n')) {
      expect(line.length).toBeLessThanOrEqual(75)
    }
  })
})
