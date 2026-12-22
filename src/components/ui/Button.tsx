import type { ButtonHTMLAttributes, ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { cx } from '@/lib/format'

type Variant = 'primary' | 'secondary' | 'ghost' | 'danger'
type Size = 'sm' | 'md' | 'lg'

const base =
  'inline-flex items-center justify-center gap-2 rounded-full font-display font-semibold uppercase leading-none tracking-[0.1em] ' +
  'disabled:cursor-not-allowed disabled:opacity-50 whitespace-nowrap'

const variants: Record<Variant, string> = {
  // Flat colour swaps, no easing: the press turns the block brighter at once.
  primary: 'bg-gold text-black hover:bg-[#ffdd96] active:bg-[#fff0c9]',
  secondary:
    'border border-line-strong bg-transparent text-ink hover:border-lilac hover:text-lilac active:bg-surface-2',
  ghost: 'text-ink hover:bg-surface-2',
  danger: 'bg-danger text-black hover:bg-[#ffb0a3]',
}

const sizes: Record<Size, string> = {
  sm: 'min-h-11 px-4 text-[0.8125rem]',
  md: 'min-h-11 px-5 text-sm',
  lg: 'min-h-13 px-6 text-base',
}

export function Button({
  variant = 'primary',
  size = 'md',
  className,
  children,
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: Variant; size?: Size }) {
  return (
    <button className={cx(base, variants[variant], sizes[size], className)} {...props}>
      {children}
    </button>
  )
}

export function ButtonLink({
  to,
  variant = 'primary',
  size = 'md',
  className,
  children,
  external,
  ariaLabel,
}: {
  to: string
  variant?: Variant
  size?: Size
  className?: string
  children: ReactNode
  external?: boolean
  ariaLabel?: string
}) {
  if (external) {
    return (
      <a
        href={to}
        target="_blank"
        rel="noreferrer noopener"
        className={cx(base, variants[variant], sizes[size], className)}
        aria-label={ariaLabel}
      >
        {children}
      </a>
    )
  }
  return (
    <Link
      to={to}
      className={cx(base, variants[variant], sizes[size], className)}
      aria-label={ariaLabel}
    >
      {children}
    </Link>
  )
}

export function TextLink({
  to,
  children,
  className,
  external,
}: {
  to: string
  children: ReactNode
  className?: string
  external?: boolean
}) {
  if (external) {
    return (
      <a
        href={to}
        target="_blank"
        rel="noreferrer noopener"
        className={cx('link-underline', className)}
      >
        {children}
      </a>
    )
  }
  return (
    <Link to={to} className={cx('link-underline', className)}>
      {children}
    </Link>
  )
}
