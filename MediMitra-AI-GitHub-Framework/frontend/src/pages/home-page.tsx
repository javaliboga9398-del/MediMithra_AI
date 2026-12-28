import { useEffect, useState } from 'react'
import { ArrowRight, CheckCircle2, CircleAlert, ShieldCheck } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { createHealthService } from '@/services/api'
import { ApiError } from '@/services/api/types'

export function HomePage() {
  const [status, setStatus] = useState<'loading' | 'success' | 'error'>('loading')
  const [message, setMessage] = useState('Checking the local demo service…')

  useEffect(() => {
    createHealthService()
      .check()
      .then((result) => {
        setStatus('success')
        setMessage(result.message)
      })
      .catch((error: unknown) => {
        setStatus('error')
        setMessage(error instanceof ApiError ? error.message : 'The demo service is unavailable.')
      })
  }, [])

  return (
    <section className="mx-auto grid min-h-[calc(100vh-73px)] max-w-6xl items-center gap-10 px-5 py-14 sm:px-8 lg:grid-cols-[1.15fr_0.85fr]">
      <div>
        <p className="mb-4 inline-flex items-center gap-2 rounded-full bg-teal-100 px-3 py-1 text-sm font-semibold text-teal-900">
          <ShieldCheck aria-hidden="true" className="h-4 w-4" /> Foundation milestone M01
        </p>
        <h1 className="max-w-3xl text-4xl font-bold tracking-tight text-slate-950 sm:text-6xl">
          Clearer healthcare support, built with care.
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">
          MediMitra AI is under development. This accessible foundation uses synthetic demo data
          while the reviewed healthcare contracts and product experience take shape.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button size="lg" onClick={() => document.getElementById('foundation-status')?.focus()}>
            View foundation status <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </Button>
          <Button
            size="lg"
            variant="outline"
            onClick={() => window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' })}
          >
            Learn about the demo
          </Button>
        </div>
      </div>
      <Card
        className="overflow-hidden border-teal-100 bg-white shadow-xl shadow-teal-950/5"
        id="foundation-status"
        tabIndex={-1}
      >
        <CardHeader className="bg-teal-900 text-white">
          <CardTitle className="text-white">Foundation status</CardTitle>
          <CardDescription className="text-teal-100">
            A small, deterministic service boundary is ready for reviewed API integration.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-5 pt-6">
          <div className="flex items-start gap-3" role="status" aria-live="polite">
            {status === 'success' ? (
              <CheckCircle2
                className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600"
                aria-hidden="true"
              />
            ) : status === 'error' ? (
              <CircleAlert className="mt-0.5 h-5 w-5 shrink-0 text-rose-600" aria-hidden="true" />
            ) : (
              <span
                className="mt-1 h-4 w-4 shrink-0 animate-pulse rounded-full bg-amber-500"
                aria-hidden="true"
              />
            )}
            <div>
              <p className="font-semibold text-slate-900">
                {status === 'success'
                  ? 'Mock service online'
                  : status === 'error'
                    ? 'Mock service error'
                    : 'Checking mock service'}
              </p>
              <p className="mt-1 text-sm leading-6 text-slate-600">{message}</p>
            </div>
          </div>
          <ul className="space-y-3 border-t border-slate-100 pt-5 text-sm text-slate-700">
            <li>✓ Responsive layout and keyboard-visible focus</li>
            <li>✓ Mock-first service boundary with typed errors</li>
            <li>✓ Tailwind v4 and shadcn-ready aliases</li>
            <li>✓ No patient data or production claims</li>
          </ul>
        </CardContent>
      </Card>
    </section>
  )
}
