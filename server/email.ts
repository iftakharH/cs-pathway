import { emailConfig } from './env.js'

type ResetEmail = {
  to: string
  name: string
  url: string
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

function resetEmail(name: string, url: string) {
  const greeting = name.trim() ? `Hi ${name.trim()},` : 'Hi,'
  const text = [
    greeting,
    '',
    'Use this link within the next hour to choose a new password for cs-pathway:',
    url,
    '',
    'If you did not ask for a password reset, ignore this email. Nothing changes.',
    'The link works once and signs out your other sessions when used.',
    '',
    'cs-pathway is a free, non-commercial study project. Do not reply to this email.',
  ].join('\n')
  const safeName = escapeHtml(greeting)
  const safeUrl = escapeHtml(url)
  const html = [
    '<div style="font-family: Georgia, serif; color: #14181a; line-height: 1.6; max-width: 560px;">',
    `<p>${safeName}</p>`,
    '<p>Use the link below within the next hour to choose a new password for cs-pathway:</p>',
    `<p><a href="${safeUrl}" style="color: #0e6552;">Choose a new password</a></p>`,
    `<p style="font-size: 13px; color: #56615c; word-break: break-all;">${safeUrl}</p>`,
    '<p>If you did not ask for a password reset, ignore this email. Nothing changes.</p>',
    '<p>The link works once and signs out your other sessions when used.</p>',
    '<p style="font-size: 13px; color: #56615c;">cs-pathway is a free, non-commercial study project. Do not reply to this email.</p>',
    '</div>',
  ].join('')
  return {
    subject: 'Reset your cs-pathway password',
    text,
    html,
  }
}

/**
 * Send a transactional email through the configured free provider.
 * Brevo: https://api.brevo.com/v3/smtp/email (sender must be verified in Brevo).
 * Resend: https://api.resend.com/emails (sending domain must be verified in Resend).
 */
export async function sendPasswordResetEmail({ to, name, url }: ResetEmail): Promise<void> {
  if (!emailConfig) throw new Error('Email is not configured for this deployment.')
  const message = resetEmail(name, url)

  if (emailConfig.provider === 'brevo') {
    const response = await fetch('https://api.brevo.com/v3/smtp/email', {
      method: 'POST',
      headers: {
        accept: 'application/json',
        'api-key': emailConfig.apiKey,
        'content-type': 'application/json',
      },
      body: JSON.stringify({
        sender: { name: emailConfig.fromName, email: emailConfig.fromEmail },
        to: [{ email: to, name: name || undefined }],
        subject: message.subject,
        textContent: message.text,
        htmlContent: message.html,
      }),
    })
    if (!response.ok) {
      throw new Error(`Brevo rejected the password reset email (${response.status}).`)
    }
    return
  }

  const response = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      authorization: `Bearer ${emailConfig.apiKey}`,
      'content-type': 'application/json',
    },
    body: JSON.stringify({
      from: `${emailConfig.fromName} <${emailConfig.fromEmail}>`,
      to: [to],
      subject: message.subject,
      text: message.text,
      html: message.html,
    }),
  })
  if (!response.ok) {
    throw new Error(`Resend rejected the password reset email (${response.status}).`)
  }
}
