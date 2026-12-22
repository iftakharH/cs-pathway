// @vitest-environment jsdom
import { describe, expect, it } from 'vitest'
import { fireEvent, render, screen } from '@testing-library/react'
import { PasswordInput } from '@/components/ui/Field'

describe('PasswordInput', () => {
  it('starts masked and toggles visibility with an accessible button', () => {
    render(
      <PasswordInput
        id="pw"
        autoComplete="current-password"
        value="s3cret-pass"
        onChange={() => {}}
      />,
    )
    const input = document.querySelector('#pw') as HTMLInputElement
    expect(input.type).toBe('password')

    fireEvent.click(screen.getByRole('button', { name: 'Show password' }))
    expect(input.type).toBe('text')
    expect(screen.getByRole('button', { name: 'Hide password' }).getAttribute('aria-pressed')).toBe(
      'true',
    )

    fireEvent.click(screen.getByRole('button', { name: 'Hide password' }))
    expect(input.type).toBe('password')
    expect(screen.getByRole('button', { name: 'Show password' }).getAttribute('aria-pressed')).toBe(
      'false',
    )
  })
})
