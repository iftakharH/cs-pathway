import { gte, sql } from 'drizzle-orm'
import { db } from './db.js'
import { pageViewDaily } from './app-schema.js'

export async function recordView(path: string, now = new Date()): Promise<void> {
  const day = now.toISOString().slice(0, 10)
  await db
    .insert(pageViewDaily)
    .values({ day, path, count: 1 })
    .onConflictDoUpdate({
      target: [pageViewDaily.day, pageViewDaily.path],
      set: { count: sql`${pageViewDaily.count} + 1` },
    })
}

export type PageStats = {
  today: string
  todayViews: number
  last7Days: number
  last30Days: number
  allTime: number
  top: Array<{ path: string; views: number }>
  generatedAt: string
}

function isoDaysAgo(now: Date, days: number): string {
  const date = new Date(now)
  date.setUTCDate(date.getUTCDate() - days)
  return date.toISOString().slice(0, 10)
}

export async function getPageStats(now = new Date()): Promise<PageStats> {
  const today = now.toISOString().slice(0, 10)
  const start7 = isoDaysAgo(now, 6)
  const start30 = isoDaysAgo(now, 29)

  const [rows, [allTimeRow]] = await Promise.all([
    db
      .select({ day: pageViewDaily.day, path: pageViewDaily.path, count: pageViewDaily.count })
      .from(pageViewDaily)
      .where(gte(pageViewDaily.day, start30)),
    db
      .select({ total: sql<number>`coalesce(sum(${pageViewDaily.count}), 0)::int` })
      .from(pageViewDaily),
  ])

  let todayViews = 0
  let last7Days = 0
  let last30Days = 0
  const byPath = new Map<string, number>()
  for (const row of rows) {
    last30Days += row.count
    if (row.day === today) todayViews += row.count
    if (row.day >= start7) last7Days += row.count
    byPath.set(row.path, (byPath.get(row.path) ?? 0) + row.count)
  }

  // Paths with fewer than 3 views in the window are hidden (aggregate privacy threshold).
  const top = [...byPath.entries()]
    .filter(([, views]) => views >= 3)
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .slice(0, 10)
    .map(([path, views]) => ({ path, views }))

  return {
    today,
    todayViews,
    last7Days,
    last30Days,
    allTime: Number(allTimeRow?.total ?? 0),
    top,
    generatedAt: now.toISOString(),
  }
}
