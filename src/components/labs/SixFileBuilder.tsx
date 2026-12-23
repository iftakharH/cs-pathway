import { useMemo, useState } from 'react'
import { Check, Copy, Download, Sparkles } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { Field, TextInput } from '@/components/ui/Field'
import {
  EMPTY_HARNESS_INPUT,
  EXAMPLE_HARNESS_INPUT,
  HARNESS_FILES,
  PROJECT_TYPES,
  buildSixFileHarness,
  harnessFileName,
  type HarnessFileId,
  type HarnessInput,
} from '@/lib/labs/sixFileHarness'
import { copyText, downloadText } from '@/lib/labs/copy'
import { isRecord, useLabState } from '@/lib/labs/useLabState'
import { cx } from '@/lib/format'
import { LAB_META } from '@/lib/ai-coding'
import { LabShell } from '@/components/labs/LabShell'

function isHarnessInput(value: unknown): value is HarnessInput {
  if (!isRecord(value)) return false
  return (
    typeof value.projectName === 'string' &&
    typeof value.purpose === 'string' &&
    typeof value.runCommand === 'string' &&
    typeof value.testCommand === 'string' &&
    typeof value.owner === 'string' &&
    typeof value.forbiddenPaths === 'string' &&
    typeof value.projectType === 'string' &&
    PROJECT_TYPES.some((type) => type.id === value.projectType)
  )
}

export function SixFileBuilder() {
  const [input, setInput] = useLabState<HarnessInput>(
    'lab:six-file-builder',
    EMPTY_HARNESS_INPUT,
    isHarnessInput,
  )
  const [activeId, setActiveId] = useState<HarnessFileId>('agents')
  const [copied, setCopied] = useState<string | null>(null)
  const meta = LAB_META['six-file-builder']
  const files = useMemo(() => buildSixFileHarness(input), [input])
  const active = files.find((file) => file.id === activeId) ?? files[0]

  function set<K extends keyof HarnessInput>(key: K, value: HarnessInput[K]) {
    setInput({ ...input, [key]: value })
  }

  async function onCopy() {
    if (!active) return
    const ok = await copyText(active.content)
    if (!ok) return
    setCopied(active.id)
    window.setTimeout(() => setCopied(null), 2000)
  }

  if (!active) return null

  return (
    <LabShell title={meta.name} summary={meta.summary}>
      <div className="flex flex-wrap items-center gap-2">
        <Button
          variant="secondary"
          size="sm"
          onClick={() => {
            setInput(EXAMPLE_HARNESS_INPUT)
            setActiveId('agents')
          }}
        >
          <Sparkles size={14} aria-hidden="true" />
          Load example project
        </Button>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => {
            setInput(EMPTY_HARNESS_INPUT)
            setActiveId('agents')
          }}
        >
          Clear
        </Button>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
        <Field label="Project name" htmlFor="harness-name">
          <TextInput
            id="harness-name"
            value={input.projectName}
            onChange={(event) => set('projectName', event.target.value)}
            placeholder="notes-api"
            maxLength={60}
          />
        </Field>
        <Field label="Purpose in one sentence" htmlFor="harness-purpose">
          <TextInput
            id="harness-purpose"
            value={input.purpose}
            onChange={(event) => set('purpose', event.target.value)}
            placeholder="What it does and who uses it"
            maxLength={200}
          />
        </Field>
        <Field label="Run command" htmlFor="harness-run">
          <TextInput
            id="harness-run"
            value={input.runCommand}
            onChange={(event) => set('runCommand', event.target.value)}
            placeholder="npm run dev"
            maxLength={80}
          />
        </Field>
        <Field label="Test command" htmlFor="harness-test">
          <TextInput
            id="harness-test"
            value={input.testCommand}
            onChange={(event) => set('testCommand', event.target.value)}
            placeholder="npm test"
            maxLength={80}
          />
        </Field>
        <Field label="Owner" htmlFor="harness-owner">
          <TextInput
            id="harness-owner"
            value={input.owner}
            onChange={(event) => set('owner', event.target.value)}
            placeholder="Your name or team"
            maxLength={60}
          />
        </Field>
        <Field label="Forbidden paths" htmlFor="harness-forbidden">
          <TextInput
            id="harness-forbidden"
            value={input.forbiddenPaths}
            onChange={(event) => set('forbiddenPaths', event.target.value)}
            placeholder="node_modules, dist, .env*"
            maxLength={120}
          />
        </Field>
      </div>

      <div className="mt-4">
        <p className="readout text-[11px] text-faint">Project type</p>
        <div className="mt-2 flex flex-wrap gap-2">
          {PROJECT_TYPES.map((type) => {
            const selected = input.projectType === type.id
            return (
              <button
                key={type.id}
                type="button"
                aria-pressed={selected}
                onClick={() => set('projectType', type.id)}
                className={cx(
                  'rounded-full px-4 py-2 font-display text-sm font-semibold uppercase leading-none tracking-[0.08em]',
                  selected
                    ? 'bg-gold text-black'
                    : 'border border-line text-muted hover:border-lilac hover:text-ink',
                )}
              >
                {type.label}
              </button>
            )
          })}
        </div>
      </div>

      <div className="mt-5">
        <div role="tablist" aria-label="Generated harness files" className="flex flex-wrap gap-2">
          {HARNESS_FILES.map((file) => {
            const selected = file.id === activeId
            return (
              <button
                key={file.id}
                id={`harness-tab-${file.id}`}
                type="button"
                role="tab"
                aria-selected={selected}
                aria-controls="harness-panel"
                onClick={() => setActiveId(file.id)}
                className={cx(
                  'rounded-full px-3 py-1.5 font-display text-[13px] font-semibold uppercase leading-none tracking-[0.08em]',
                  selected
                    ? 'bg-gold text-black'
                    : 'border border-line text-muted hover:border-lilac hover:text-ink',
                )}
              >
                {harnessFileName(file.path)}
              </button>
            )
          })}
        </div>

        <div
          id="harness-panel"
          role="tabpanel"
          aria-labelledby={`harness-tab-${active.id}`}
          className="mt-3"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="min-w-0 text-xs text-lilac">
              <span className="mono text-ink">{active.path}</span> — {active.question}
            </p>
            <div className="flex flex-wrap items-center gap-1.5">
              <Button variant="secondary" size="sm" onClick={onCopy}>
                {copied === active.id ? (
                  <Check size={14} aria-hidden="true" />
                ) : (
                  <Copy size={14} aria-hidden="true" />
                )}
                {copied === active.id ? 'Copied' : 'Copy file'}
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => downloadText(harnessFileName(active.path), active.content)}
              >
                <Download size={14} aria-hidden="true" />
                Download .md
              </Button>
            </div>
          </div>
          <pre
            tabIndex={0}
            aria-label={`${active.path} generated file`}
            className="mono mt-2 max-h-[28rem] overflow-auto whitespace-pre-wrap break-words rounded-2xl border border-line bg-surface-2 p-4 text-xs leading-relaxed text-ink"
          >
            {active.content}
          </pre>
        </div>
      </div>

      <p className="mt-3 text-xs leading-relaxed text-faint">
        Every file starts as a draft with TODO prompts — fill only what you can answer truthfully.
        Your inputs are saved in this browser and sync when you sign in.
      </p>
    </LabShell>
  )
}
