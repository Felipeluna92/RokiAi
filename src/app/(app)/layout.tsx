import { BottomNav, Logo, SideNav } from '@/components/nav'
import { requireUser } from '@/lib/auth'
import { ensureDefaults } from '@/lib/defaults'

export default async function AppLayout({ children }: LayoutProps<'/'>) {
  const { supabase } = await requireUser()
  await ensureDefaults(supabase)
  return (
    <div className="flex min-h-dvh">
      <SideNav />
      <main className="min-w-0 flex-1 px-4 pt-4 pb-24 md:px-10 md:pt-10 md:pb-10">
        <div className="mb-5 md:hidden">
          <Logo className="h-7" />
        </div>
        <div className="mx-auto max-w-6xl">{children}</div>
      </main>
      <BottomNav />
    </div>
  )
}
