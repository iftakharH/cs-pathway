import type { ReactNode } from 'react'

export function LabShell({
  title,
  summary,
  children,
}: {
  title: string
  summary?: string
  children: ReactNode
}) {
  return (
    <section className="console-panel p-4 sm:p-5" aria-label={title}>
      <h2 className="text-2xl leading-none">{title}</h2>
      {summary ? (
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted">{summary}</p>
      ) : null}
      <p className="readout mt-2 text-[11px] text-faint">
        Runs in this browser · nothing is sent anywhere
      </p>
      <div className="mt-4">{children}</div>
    </section>
  )
}
