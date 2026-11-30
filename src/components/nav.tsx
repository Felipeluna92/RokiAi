'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'
import { LayoutDashboard, Search, Users, Receipt, Briefcase, Settings, MoreHorizontal, LogOut, Sparkles } from 'lucide-react'
import { cn } from '@/lib/utils'
import { signOut } from '@/app/login/actions'

const MAIN = [
  { href: '/', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/prospectar', label: 'Prospectar', icon: Search },
  { href: '/leads', label: 'Leads', icon: Users },
  { href: '/cobrancas', label: 'Cobranças', icon: Receipt },
]
const MORE = [
  { href: '/clientes', label: 'Clientes', icon: Briefcase },
  { href: '/sites', label: 'Gerador de sites', icon: Sparkles },
  { href: '/configuracoes', label: 'Configurações', icon: Settings },
]

function isActive(path: string, href: string) {
  return href === '/' ? path === '/' : path === href || path.startsWith(`${href}/`)
}

export function Logo({ className = 'h-8' }: { className?: string }) {
  return (
    <>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/brand/roki-lockup.svg" alt="Roki Sites" className={cn(className, 'w-auto dark:hidden')} />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/brand/roki-lockup-white.svg" alt="Roki Sites" className={cn(className, 'hidden w-auto dark:block')} />
    </>
  )
}

export function SideNav() {
  const path = usePathname()
  return (
    <nav aria-label="Menu lateral" className="sticky top-0 hidden h-dvh w-60 shrink-0 flex-col gap-1 border-r border-line bg-surface-raised p-4 md:flex">
      <div className="mb-6 px-2 pt-2">
        <Logo />
      </div>
      {[...MAIN.slice(0, 3), MORE[0], MAIN[3], MORE[1], MORE[2]].map(({ href, label, icon: Icon }) => (
        <Link
          key={href}
          href={href}
          className={cn(
            'flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium text-ink-muted hover:bg-roki-soft hover:text-roki',
            isActive(path, href) && 'bg-roki-soft text-roki',
          )}
        >
          <Icon className="h-4 w-4" /> {label}
        </Link>
      ))}
      <form action={signOut} className="mt-auto">
        <button className="flex w-full items-center gap-3 rounded-md px-3 py-2 text-sm text-ink-muted hover:bg-roki-soft hover:text-roki">
          <LogOut className="h-4 w-4" /> Sair
        </button>
      </form>
    </nav>
  )
}

export function BottomNav() {
  const path = usePathname()
  const [open, setOpen] = useState(false)
  const item = 'flex flex-1 flex-col items-center gap-0.5 py-2 text-[11px] font-semibold'
  return (
    <>
      {open && (
        <div className="fixed inset-0 z-40 bg-[#0e2240]/30 md:hidden" onClick={() => setOpen(false)}>
          <div className="absolute right-2 bottom-20 w-56 rounded-md border border-line bg-surface-raised p-2 shadow-[0_8px_24px_-6px_#1e5bc624,0_2px_6px_#0e22400f]" onClick={(e) => e.stopPropagation()}>
            {MORE.map(({ href, label, icon: Icon }) => (
              <Link key={href} href={href} onClick={() => setOpen(false)} className="flex items-center gap-3 rounded-md px-3 py-2.5 text-sm text-ink hover:bg-roki-soft hover:text-roki">
                <Icon className="h-4 w-4" /> {label}
              </Link>
            ))}
            <form action={signOut}>
              <button className="flex w-full items-center gap-3 rounded-md px-3 py-2.5 text-sm text-ink-muted hover:bg-roki-soft hover:text-roki">
                <LogOut className="h-4 w-4" /> Sair
              </button>
            </form>
          </div>
        </div>
      )}
      <nav aria-label="Principal" className="fixed inset-x-0 bottom-0 z-40 flex border-t border-line bg-surface-raised pb-[env(safe-area-inset-bottom)] md:hidden">
        {MAIN.map(({ href, label, icon: Icon }) => (
          <Link key={href} href={href} className={cn(item, isActive(path, href) ? 'text-roki' : 'text-ink-muted')}>
            <Icon className="h-5 w-5" /> {label}
          </Link>
        ))}
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          className={cn(item, MORE.some((m) => isActive(path, m.href)) ? 'text-roki' : 'text-ink-muted')}
        >
          <MoreHorizontal className="h-5 w-5" /> Mais
        </button>
      </nav>
    </>
  )
}
