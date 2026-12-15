import { useEffect, useRef, useState } from 'react'
import { CloudDownload, CloudUpload, GitMerge, Loader2 } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { useSession } from '@/lib/session'
import { fetchServerState, pushServerState } from '@/lib/api'
import {
  getSnapshot,
  hasProgress,
  mergeGuestStates,
  replaceGuestState,
  subscribe,
  type GuestState,
} from '@/lib/store'

const FLAG_PREFIX = 'cs-pathway:sync:'

function flagKey(userId: string) {
  return `${FLAG_PREFIX}${userId}`
}

export function setSyncEnabled(userId: string, enabled: boolean) {
  if (enabled) window.localStorage.setItem(flagKey(userId), 'on')
  else window.localStorage.removeItem(flagKey(userId))
}

function isSyncEnabled(userId: string) {
  return window.localStorage.getItem(flagKey(userId)) === 'on'
}

type Status = 'idle' | 'checking' | 'choice' | 'ready' | 'error'

export function SyncBridge() {
  const session = useSession()
  const userId = session.data?.user.id ?? null
  const [status, setStatus] = useState<Status>('idle')
  const [serverUpdatedAt, setServerUpdatedAt] = useState<string | null>(null)
  const [serverState, setServerState] = useState<GuestState | null>(null)
  const [error, setError] = useState('')
  const [busy, setBusy] = useState('')
  const [revision, setRevision] = useState(0)
  const pending = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    if (!userId) {
      queueMicrotask(() => {
        setStatus('idle')
        setServerState(null)
      })
      return
    }

    let cancelled = false
    queueMicrotask(() => {
      setStatus('checking')
      setError('')
    })

    fetchServerState()
      .then((server) => {
        if (cancelled) return
        setServerUpdatedAt(server.updatedAt)
        setServerState(server.state)
        const local = getSnapshot()
        const localHasData = hasProgress(local)

        if (!server.updatedAt) {
          if (!localHasData) {
            setSyncEnabled(userId, true)
            setStatus('ready')
          } else {
            setStatus('choice')
          }
          return
        }

        if (!localHasData) {
          replaceGuestState(server.state)
          setSyncEnabled(userId, true)
          setStatus('ready')
          return
        }

        if (isSyncEnabled(userId)) {
          // This browser is linked to the account, so reconcile instead of letting
          // either side overwrite the other. Deletions carry tombstones.
          const merged = mergeGuestStates(server.state, server.updatedAt, local)
          if (!replaceGuestState(merged)) {
            setError('The account data could not be read.')
            setStatus('error')
            return
          }
          if (JSON.stringify(merged) !== JSON.stringify(server.state)) {
            pushServerState(merged)
              .then((result) => {
                if (!cancelled) setServerUpdatedAt(result.updatedAt)
              })
              .catch(() => {
                if (!cancelled) {
                  setError('Could not save the merged change. It stays in this browser.')
                }
              })
          }
          setStatus('ready')
          return
        }

        setStatus('choice')
      })
      .catch((cause) => {
        if (cancelled) return
        setError(cause instanceof Error ? cause.message : 'Could not reach the sync service.')
        setStatus('error')
      })

    return () => {
      cancelled = true
    }
  }, [userId, revision])

  useEffect(() => {
    const onChange = () => setRevision((value) => value + 1)
    window.addEventListener('cs-pathway:sync', onChange)
    return () => window.removeEventListener('cs-pathway:sync', onChange)
  }, [])

  useEffect(() => {
    if (!userId || status !== 'ready') return
    const unsubscribe = subscribe(() => {
      if (pending.current) clearTimeout(pending.current)
      pending.current = setTimeout(() => {
        pending.current = null
        pushServerState(getSnapshot()).catch(() => {
          setError('Could not save the latest change. It stays in this browser.')
        })
      }, 900)
    })

    function flush() {
      if (!pending.current) return
      clearTimeout(pending.current)
      pending.current = null
      fetch('/api/state', {
        method: 'PUT',
        credentials: 'same-origin',
        keepalive: true,
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ state: getSnapshot() }),
      }).catch(() => undefined)
    }

    function onVisibility() {
      if (document.visibilityState === 'hidden') flush()
    }

    document.addEventListener('visibilitychange', onVisibility)
    return () => {
      unsubscribe()
      document.removeEventListener('visibilitychange', onVisibility)
      if (pending.current) clearTimeout(pending.current)
    }
  }, [status, userId])

  if (!userId || status === 'idle' || status === 'checking') return null

  if (status === 'error') {
    return (
      <div className="no-print border-b border-warn/40 bg-warn-soft/60">
        <div className="container-page py-2 text-xs text-ink">
          {error} Your work is still saved in this browser.
        </div>
      </div>
    )
  }

  if (status === 'choice') {
    const local = getSnapshot()
    const hasServer = Boolean(serverUpdatedAt)
    const accountId = userId

    async function mergeWithAccount() {
      if (!serverState) return
      setBusy('merge')
      setError('')
      try {
        const merged = mergeGuestStates(serverState, serverUpdatedAt, local)
        if (!replaceGuestState(merged)) {
          setError('The account data could not be read.')
          return
        }
        const result = await pushServerState(merged)
        setSyncEnabled(accountId, true)
        setServerUpdatedAt(result.updatedAt)
        setStatus('ready')
      } catch (cause) {
        setError(
          cause instanceof Error ? cause.message : 'Could not merge this browser with the account.',
        )
      } finally {
        setBusy('')
      }
    }

    return (
      <div className="no-print border-b border-accent/30 bg-accent-soft">
        <div className="container-page flex flex-wrap items-center justify-between gap-3 py-3">
          <div className="min-w-0">
            <p className="text-sm font-medium text-ink">
              {hasServer
                ? 'This account already has saved data'
                : 'Save this browser\u2019s progress?'}
            </p>
            <p className="mt-0.5 max-w-2xl text-xs leading-relaxed text-muted">
              {hasServer
                ? 'Merge keeps both histories and the newest version of each record. Or keep just one copy: loading the account replaces this browser, and uploading replaces the account.'
                : 'You are signed in. Save your modules, notes and proof records to the account.'}
            </p>
            {error ? (
              <p role="alert" className="mt-1 text-xs font-medium text-danger">
                {error}
              </p>
            ) : null}
          </div>
          <div className="flex flex-wrap gap-2">
            {hasServer ? (
              <>
                <Button size="sm" disabled={busy !== ''} onClick={mergeWithAccount}>
                  {busy === 'merge' ? (
                    <Loader2 size={14} className="animate-spin" aria-hidden="true" />
                  ) : (
                    <GitMerge size={14} aria-hidden="true" />
                  )}
                  Merge with account
                </Button>
                <Button
                  size="sm"
                  variant="secondary"
                  disabled={busy !== ''}
                  onClick={() => {
                    if (!serverState) return
                    setBusy('load')
                    const ok = replaceGuestState(serverState)
                    setBusy('')
                    if (!ok) {
                      setError('The account data could not be read.')
                      return
                    }
                    setSyncEnabled(accountId, true)
                    setStatus('ready')
                  }}
                >
                  <CloudDownload size={14} aria-hidden="true" />
                  Use account only
                </Button>
              </>
            ) : null}
            <Button
              size="sm"
              variant={hasServer ? 'secondary' : undefined}
              disabled={busy !== ''}
              onClick={async () => {
                setBusy('upload')
                try {
                  await pushServerState(local)
                  setSyncEnabled(accountId, true)
                  setStatus('ready')
                  setServerUpdatedAt(new Date().toISOString())
                } catch (cause) {
                  setError(
                    cause instanceof Error ? cause.message : 'Could not upload this browser.',
                  )
                } finally {
                  setBusy('')
                }
              }}
            >
              {busy === 'upload' ? (
                <Loader2 size={14} className="animate-spin" aria-hidden="true" />
              ) : (
                <CloudUpload size={14} aria-hidden="true" />
              )}
              {hasServer ? 'Use browser only' : 'Import my progress'}
            </Button>
          </div>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="no-print border-b border-warn/40 bg-warn-soft/60">
        <div className="container-page py-2 text-xs text-ink">
          {error} Your work is still saved in this browser.
        </div>
      </div>
    )
  }

  return null
}
