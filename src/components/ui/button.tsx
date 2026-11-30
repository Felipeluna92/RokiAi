import * as React from 'react'
import { cn } from '@/lib/utils'

// Roki Sites: `roki` é a única cor de ação; `outline` é o "quiet" (contorno `line`).
const variants = {
  default: 'bg-roki text-on-roki hover:bg-roki-hover',
  outline: 'border border-line bg-surface-raised text-ink hover:border-roki hover:text-roki',
  ghost: 'text-ink-muted hover:bg-roki-soft hover:text-roki',
  destructive: 'bg-danger text-white hover:opacity-90 dark:text-surface',
  // verde do WhatsApp mantido: é o sinal que o cliente reconhece para "abrir o WhatsApp"
  whatsapp: 'bg-[#128c4a] text-white hover:bg-[#0f773f]',
} as const

const sizes = {
  default: 'h-10 px-4 text-sm',
  sm: 'h-8 px-3 text-xs',
  lg: 'h-11 px-6 text-base',
  icon: 'h-9 w-9 rounded-full',
} as const

export type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: keyof typeof variants
  size?: keyof typeof sizes
}

export function Button({ className, variant = 'default', size = 'default', type = 'button', ...props }: ButtonProps) {
  return (
    <button
      type={type}
      className={cn(
        'inline-flex items-center justify-center gap-2 rounded-md font-semibold whitespace-nowrap transition-colors disabled:pointer-events-none disabled:opacity-50',
        variants[variant],
        sizes[size],
        className,
      )}
      {...props}
    />
  )
}

export function buttonClass(variant: keyof typeof variants = 'default', size: keyof typeof sizes = 'default', className?: string) {
  return cn(
    'inline-flex items-center justify-center gap-2 rounded-md font-semibold whitespace-nowrap transition-colors',
    variants[variant],
    sizes[size],
    className,
  )
}
