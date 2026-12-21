import { useState } from 'react'
import { Link, useParams, useSearchParams } from 'react-router-dom'
import { PageHeader } from '@/components/ui/Section'
import { Button, ButtonLink } from '@/components/ui/Button'
import { Field, TextInput } from '@/components/ui/Field'
import { authClient } from '@/lib/auth-client'

export default function ResetPassword() {
  const params = useParams()
  const [query] = useSearchParams()
  const token = params.token ?? query.get('token') ?? ''
  const [password, setPassword] = useState('')
  const [confirm, setConfirm] = useState('')
  const [busy, setBusy] = useState(false)
  const [done, setDone] = useState(false)
  const [error, setError] = useState('')

  async function submit(event: React.FormEvent) {
    event.preventDefault()
    if (password !== confirm) {
      setError('The two passwords do not match.')
      return
    }
    setBusy(true)
    setError('')
    const result = await authClient.resetPassword({ newPassword: password, token })
    setBusy(false)
    if (result.error) {
      const message = result.error.message ?? ''
      setError(
        /token|invalid|expired/i.test(message)
          ? 'That reset link is invalid or expired. Request a new one.'
          : message || 'Could not reset the password. Try again.',
      )
      return
    }
    setDone(true)
  }

  return (
    <div className="container-page max-w-2xl">
      <PageHeader
        title="Choose a new password"
        lede="Pick something at least 10 characters long. Using the link signs out your other sessions."
        breadcrumb={[{ label: 'Home', to: '/' }, { label: 'Choose a new password' }]}
      />

      {!token ? (
        <div className="mt-6 border-y border-line py-6">
          <p className="text-sm leading-relaxed text-muted">
            This reset link is incomplete. Request a fresh one from the sign-in page.
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            <ButtonLink to="/forgot-password">Request a reset link</ButtonLink>
            <ButtonLink to="/signin" variant="secondary">
              Back to sign in
            </ButtonLink>
          </div>
        </div>
      ) : done ? (
        <div className="mt-6 border-y border-line py-6" role="status">
          <p className="text-sm leading-relaxed text-ink">
            Your password has been changed and other sessions were signed out. Sign in with the new
            password.
          </p>
          <div className="mt-4">
            <ButtonLink to="/signin">Go to sign in</ButtonLink>
          </div>
        </div>
      ) : (
        <form onSubmit={submit} className="mt-6 space-y-4 border-y border-line py-6">
          <Field
            label="New password"
            htmlFor="reset-password"
            hint="At least 10 characters. A passphrase is easier to remember than a short password."
          >
            <TextInput
              id="reset-password"
              type="password"
              autoComplete="new-password"
              required
              minLength={10}
              maxLength={128}
              value={password}
              onChange={(event) => setPassword(event.target.value)}
            />
          </Field>
          <Field label="Confirm new password" htmlFor="reset-confirm">
            <TextInput
              id="reset-confirm"
              type="password"
              autoComplete="new-password"
              required
              minLength={10}
              maxLength={128}
              value={confirm}
              onChange={(event) => setConfirm(event.target.value)}
            />
          </Field>
          {error ? (
            <p role="alert" className="text-sm font-medium text-danger">
              {error}
            </p>
          ) : null}
          <Button type="submit" disabled={busy}>
            {busy ? 'Saving…' : 'Set new password'}
          </Button>
        </form>
      )}

      <p className="py-5 text-sm text-muted">
        Need another link?{' '}
        <Link to="/forgot-password" className="font-medium text-accent">
          Request a new one
        </Link>
        .
      </p>
    </div>
  )
}
