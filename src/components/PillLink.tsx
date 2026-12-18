import type { ButtonHTMLAttributes, ComponentProps, ReactNode } from 'react'

export type PillVariant = 'primary' | 'secondary' | 'solid'
type PillSize = 'md' | 'lg'

const base =
  'inline-flex items-center justify-center gap-2 rounded-full font-medium leading-none whitespace-nowrap cursor-pointer select-none forced-colors:border transition active:scale-[0.97]'

const variants: Record<PillVariant, string> = {
  primary:
    'bg-linear-to-r from-accent-from to-accent-to text-on-accent shadow-lg shadow-black/20 hover:brightness-110',
  secondary: 'glass text-fg hover:bg-hover',
  solid: 'bg-fg text-bg hover:opacity-90',
}

const sizes: Record<PillSize, string> = {
  md: 'min-h-touch px-5 text-[15px]',
  lg: 'min-h-14 px-8 text-base',
}

function pillClasses(variant: PillVariant, size: PillSize = 'md', extra = ''): string {
  return `${base} ${variants[variant]} ${sizes[size]} ${extra}`.trim()
}

interface PillProps {
  variant?: PillVariant
  size?: PillSize
  children: ReactNode
}

export function PillLink({
  variant = 'primary',
  size = 'md',
  className = '',
  ...props
}: PillProps & ComponentProps<'a'>) {
  return <a className={pillClasses(variant, size, className)} {...props} />
}

export function PillButton({
  variant = 'primary',
  size = 'md',
  className = '',
  type = 'button',
  ...props
}: PillProps & ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button type={type} className={pillClasses(variant, size, className)} {...props} />
  )
}
