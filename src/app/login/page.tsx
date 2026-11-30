import { Logo } from '@/components/nav'
import Link from 'next/link'
import { LoginForm } from './login-form'

export const metadata = { title: 'Entrar · RokiAi' }

export default function LoginPage() {
  return (
    <main className="flex min-h-dvh items-center justify-center p-4">
      <div className="w-full max-w-sm rounded-lg border border-line bg-surface-raised p-8">
        <div className="mb-8"><Logo className="h-9" /></div>
        <h1 className="mb-1 font-display text-4xl font-normal text-ink">Seu <em className="text-roki">painel</em>.</h1>
        <p className="mb-6 text-sm text-ink-muted">Entre para acessar seu painel.</p>
        <LoginForm />
        <p className="mt-4 text-center text-sm text-ink-muted">
          Primeiro acesso?{' '}
          <Link href="/cadastro" className="underline">
            Criar conta
          </Link>
        </p>
      </div>
    </main>
  )
}
