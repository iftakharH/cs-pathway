import { useState } from 'react'
import { Check, Copy, Download } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { RUN_RECORD_TEMPLATE } from '@/lib/labs/orchestrationPlanner'
import { copyText, downloadText } from '@/lib/labs/copy'
import { LAB_META } from '@/lib/ai-coding'
import { LabShell } from '@/components/labs/LabShell'

export function RunRecordLab() {
  const meta = LAB_META['run-record']
  const [copied, setCopied] = useState(false)

  async function onCopy() {
    const ok = await copyText(RUN_RECORD_TEMPLATE)
    if (!ok) return
    setCopied(true)
    window.setTimeout(() => setCopied(false), 2000)
  }

  return (
    <LabShell title={meta.name} summary={meta.summary}>
      <div className="flex flex-wrap gap-2">
        <Button variant="secondary" size="sm" onClick={onCopy}>
          {copied ? <Check size={14} aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}
          {copied ? 'Copied' : 'Copy template'}
        </Button>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => downloadText('run-record.md', RUN_RECORD_TEMPLATE)}
        >
          <Download size={14} aria-hidden="true" />
          Download .md
        </Button>
      </div>
      <pre
        tabIndex={0}
        aria-label="Run record template"
        className="mono mt-3 max-h-[26rem] overflow-auto whitespace-pre-wrap break-words rounded-2xl border border-line bg-surface-2 p-4 text-xs leading-relaxed text-ink"
      >
        {RUN_RECORD_TEMPLATE}
      </pre>
      <p className="mt-3 text-xs leading-relaxed text-faint">
        Save the filled record in your repository next to the code it describes, then submit the
        proof below with the repository link.
      </p>
    </LabShell>
  )
}
