import type { Plan } from './planner'

type IcsOptions = {
  origin?: string
  calendarName?: string
  now?: Date
}

function escapeText(value: string): string {
  return value
    .replace(/\\/g, '\\\\')
    .replace(/;/g, '\\;')
    .replace(/,/g, '\\,')
    .replace(/\r?\n/g, '\\n')
}

function foldLine(line: string): string {
  if (line.length <= 73) return line
  const parts: string[] = []
  let rest = line
  while (rest.length > 73) {
    parts.push(rest.slice(0, 73))
    rest = ` ${rest.slice(73)}`
  }
  parts.push(rest)
  return parts.join('\r\n')
}

function compactDate(date: string): string {
  return date.replace(/-/g, '')
}

function nextDay(date: string): string {
  const parsed = new Date(`${date}T00:00:00Z`)
  if (Number.isNaN(parsed.getTime())) return date
  parsed.setUTCDate(parsed.getUTCDate() + 1)
  return parsed.toISOString().slice(0, 10)
}

function dtstamp(now: Date): string {
  return `${now
    .toISOString()
    .replace(/[-:]/g, '')
    .replace(/\.\d{3}Z$/, 'Z')}`
}

/**
 * Build an RFC 5545 calendar with one all-day event per plan week.
 * Dates are floating dates (no timezone) because a study week is a local calendar block.
 */
export function buildPlanIcs(plan: Plan, options: IcsOptions = {}): string {
  const origin = (options.origin ?? 'https://cs-pathway.vercel.app').replace(/\/$/, '')
  const calendarName = options.calendarName ?? 'cs-pathway study plan'
  const stamp = dtstamp(options.now ?? new Date())

  const lines: string[] = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//cs-pathway//Study plan//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    `X-WR-CALNAME:${escapeText(calendarName)}`,
  ]

  for (const week of plan.weeks) {
    const titles = week.modules.map((item) => item.module.title)
    const summary =
      titles.length === 1
        ? `Study: ${titles[0]}`
        : `Study week ${week.index}: ${titles.length} modules`
    const description = [
      `Week ${week.index} - ${week.hours} h planned`,
      ...week.modules.map(
        ({ module, hours }) =>
          `- ${module.title} (${hours.toFixed(1)} h) ${origin}/module/${module.id}`,
      ),
      '',
      'Editorial estimates, not a promise. Re-plan on the site whenever your weeks change.',
    ].join('\n')
    const url = `${origin}/plan`
    lines.push(
      'BEGIN:VEVENT',
      `UID:week-${week.index}-${compactDate(week.startDate)}@cs-pathway.vercel.app`,
      `DTSTAMP:${stamp}`,
      `DTSTART;VALUE=DATE:${compactDate(week.startDate)}`,
      `DTEND;VALUE=DATE:${compactDate(nextDay(week.startDate))}`,
      `SUMMARY:${escapeText(summary)}`,
      `DESCRIPTION:${escapeText(description)}`,
      `URL:${url}`,
      'TRANSP:TRANSPARENT',
      'END:VEVENT',
    )
  }

  lines.push('END:VCALENDAR')
  return `${lines.map(foldLine).join('\r\n')}\r\n`
}
