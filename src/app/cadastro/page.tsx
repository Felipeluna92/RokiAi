import { Logo } from '@/components/nav'
import Link from 'next/link'
import { SignUpForm } from './signup-form'

export const metadata = { title: 'Criar conta · RokiAi' }

export default function SignUpPage() {
  return (
    <main className="flex min-h-dvh items-center justify-center p-4">
      <div className="w-full max-w-sm rounded-lg border border-line bg-surface-raised p-8">
        <div className="mb-8"><Logo className="h-9" /></div>
        <h1 className="mb-1 font-display text-4xl font-normal text-ink">Criar <em className="text-roki">conta</em>.</h1>
        <p className="mb-6 text-sm text-ink-muted">Somente e-mails autorizados podem se cadastrar.</p>
        <SignUpForm />
        <p className="mt-4 text-center text-sm text-ink-muted">
          Já tem conta?{' '}
          <Link href="/login" className="underline">
            Entrar
          </Link>
        </p>
      </div>
    </main>
  )
}
