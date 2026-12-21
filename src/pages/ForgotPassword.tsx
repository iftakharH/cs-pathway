import { useState } from 'react'
import { Link } from 'react-router-dom'
import { CheckCircle2 } from 'lucide-react'
import { PageHeader, Callout } from '@/components/ui/Section'
import { Button } from '@/components/ui/Button'
import { Field, TextInput } from '@/components/ui/Field'
import { authClient } from '@/lib/auth-client'
import { useAuthConfig } from '@/lib/useAuthConfig'

export default function ForgotPassword() {
  const config = useAuthConfig()
  const [email, setEmail] = useState('')
  const [busy, setBusy] = useState(false)
  const [sent, setSent] = useState(false)
  const [error, setError] = useState('')

  async function submit(event: React.FormEvent) {
    event.preventDefault()
    setBusy(true)
    setError('')
    const result = await authClient.requestPasswordReset({ email })
    setBusy(false)
    if (result.error) {
      setError(result.error.message ?? 'Could not request a reset link. Try again.')
      return
    }
    setSent(true)
  }

  return (
    <div className="container-page max-w-2xl">
      <PageHeader
        title="Reset your password"
        lede="Enter the email on your account. If it matches an account, a single-use link arrives that expires in one hour."
        breadcrumb={[{ label: 'Home', to: '/' }, { label: 'Reset password' }]}
      />

      {config && !config.emailReset ? (
        <div className="mt-6">
          <Callout tone="warn" title="Email reset is not configured on this deployment">
            No email sender is connected here, so reset links cannot be sent. Sign in with Google or
            GitHub if those buttons appear on the sign-in page, or use a password manager.
          </Callout>
          <p className="mt-4 text-sm">
            <Link to="/signin" className="font-medium text-accent link-underline">
              Back to sign in
            </Link>
          </p>
        </div>
      ) : sent ? (
        <div className="mt-6 border-y border-line py-6" role="status">
          <p className="flex items-start gap-2 text-sm leading-relaxed text-ink">
            <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-accent" aria-hidden="true" />
            <span>
              If that email has an account, a reset link is on its way. It works once and expires in
              one hour. Check your spam folder too.
            </span>
          </p>
          <p className="mt-4 text-sm text-muted">
            <Link to="/signin" className="font-medium text-accent link-underline">
              Back to sign in
            </Link>
          </p>
        </div>
      ) : (
        <form onSubmit={submit} className="mt-6 space-y-4 border-y border-line py-6">
          <Field label="Email" htmlFor="forgot-email">
            <TextInput
              id="forgot-email"
              type="email"
              autoComplete="email"
              required
              value={email}
              onChange={(event) => setEmail(event.target.value)}
            />
          </Field>
          {error ? (
            <p role="alert" className="text-sm font-medium text-danger">
              {error}
            </p>
          ) : null}
          <Button type="submit" disabled={busy}>
            {busy ? 'Sending…' : 'Send reset link'}
          </Button>
        </form>
      )}

      <p className="py-5 text-sm text-muted">
        Remembered it?{' '}
        <Link to="/signin" className="font-medium text-accent">
          Sign in
        </Link>
        .
      </p>
    </div>
  )
}
