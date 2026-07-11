import React from 'react'
import Spinner from './Spinner'


const variants = {
  default: [
    'bg-[var(--primary)] text-white',
    'hover:bg-[var(--primary-dark)]',
    'hover:shadow-[var(--shadow-primary)]',
    'active:scale-[0.97]',
    'transition-all duration-200',
  ].join(' '),

  ai: [
    'bg-gradient-to-r from-[var(--primary)] to-[var(--accent)]',
    'text-white',
    'hover:opacity-90',
    'hover:shadow-[var(--shadow-ai)]',
    'active:scale-[0.97]',
    'transition-all duration-200',
  ].join(' '),

  outline: [
    'bg-transparent text-[var(--primary-light)]',
    'border border-[var(--border-strong)]',
    'hover:bg-[var(--muted)] hover:border-[var(--border-focus)]',
    'active:scale-[0.97]',
    'transition-all duration-200',
  ].join(' '),

  accent: [
    'bg-[var(--accent-muted)] text-[var(--accent)]',
    'border border-[var(--accent-border)]',
    'hover:bg-[rgba(34,211,238,0.18)] hover:border-[rgba(34,211,238,0.45)]',
    'active:scale-[0.97]',
    'transition-fast',
  ].join(' '),

  secondary: [
    'bg-[var(--secondary)] text-[var(--foreground)]',
    'border border-[var(--border-strong)]',
    'hover:bg-[var(--muted)] hover:border-[var(--border-focus)]',
    'active:scale-[0.97]',
    'transition-fast',
  ].join(' '),

  ghost: [
    'bg-transparent text-[var(--muted-foreground)]',
    'hover:bg-[var(--muted)] hover:text-[var(--foreground)]',
    'active:scale-[0.97]',
    'transition-fast',
  ].join(' '),

  destructive: [
    'bg-[var(--destructive)] text-white',
    'hover:opacity-90',
    'hover:shadow-[var(--shadow-destructive)]',
    'active:scale-[0.97]',
    'transition-fast',
  ].join(' '),

  premium: [
    'bg-[var(--premium-muted)] text-[#f9a8d4]',
    'border border-[rgba(236,72,153,0.28)]',
    'hover:bg-[rgba(236,72,153,0.22)] hover:border-[rgba(236,72,153,0.5)]',
    'active:scale-[0.97]',
    'transition-fast',
  ].join(' '),
}

const sizes = {
  sm:      'px-3 py-1.5 text-xs gap-1.5 rounded-[var(--radius-sm)]',
  default: 'px-4 py-2 text-sm gap-2 rounded-[var(--radius-sm)]',
  lg:      'px-6 py-3 text-base gap-2.5 rounded-[var(--radius)]',
  xl:      'px-8 py-4 text-lg gap-3 rounded-[var(--radius)]',
  icon:    'h-9 w-9 p-0 rounded-[var(--radius-sm)]',
}

const Button = ({
  children,
  variant = 'default',
  size = 'default',
  loading = false,
  icon,
  className = '',
  ...props
}) => {
  const resolvedVariant = variants[variant] ?? variants.default
  const resolvedSize    = sizes[size]    ?? sizes.default
  const isDisabled      = loading || props.disabled

  return (
    <button
      aria-busy={loading}
      aria-disabled={isDisabled}
      disabled={isDisabled}
      className={`
        inline-flex items-center justify-center
        font-semibold leading-none
        disabled:opacity-40 disabled:cursor-not-allowed disabled:pointer-events-none
        ${resolvedVariant}
        ${resolvedSize}
        ${className}
      `.trim()}
      {...props}
    >
      {loading ? (
        <>
          <Spinner size="text-current" />
          {children}
        </>
      ) : (
        <>
          {icon }
          {children}
        </>
      )}
    </button>
  )
}

export default Button