import * as React from 'react'
import { cn } from '@/lib/utils'

// Selos Roki: fundo suave + texto forte, sempre com palavra.
const tones = {
  gray: 'bg-line/60 text-ink-muted',
  green: 'bg-success-soft text-success',
  yellow: 'bg-warning-soft text-warning',
  red: 'bg-danger-soft text-danger',
  blue: 'bg-roki-soft text-roki',
  violet: 'bg-sky-soft text-roki',
} as const

export type Tone = keyof typeof tones

export function Badge({ tone = 'gray', className, ...props }: React.HTMLAttributes<HTMLSpanElement> & { tone?: Tone }) {
  return (
    <span
      className={cn('inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-semibold whitespace-nowrap', tones[tone], className)}
      {...props}
    />
  )
}
