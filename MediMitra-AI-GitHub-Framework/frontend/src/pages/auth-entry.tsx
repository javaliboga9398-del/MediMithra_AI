import { useLayoutEffect, useRef, useState } from 'react'
import { Link, Outlet, useLocation } from 'react-router-dom'
import { ArrowLeft, ChevronDown, Globe2 } from 'lucide-react'
import { Brand } from '@/components/brand'
import { useLanguage } from '@/i18n/preference'
import { LanguageSelector } from '@/i18n/LanguageSelector'
import { accountCopy } from '@/features/auth/copy'
import type { Journey } from '@/types/account'
import '@/features/auth/account.css'
import { DashboardLayout } from '@/features/dashboard/DashboardLayout'

export function AuthEntry() {
  const [flow, update] = useState<Journey>({})
  const [language] = useLanguage()
  const t = accountCopy[language]
  const { pathname } = useLocation()
  // Returning to an account form ends the previous demo, even via browser history.
  const inSetup = pathname.startsWith('/onboarding/') || pathname.startsWith('/dashboard')
  const [wasInSetup, setWasInSetup] = useState(inSetup)
  if (wasInSetup !== inSetup) {
    setWasInSetup(inSetup)
    if (!inSetup) update({})
  }
  const body = useRef<HTMLDivElement>(null)
  useLayoutEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
    body.current?.querySelector('h1')?.focus({ preventScroll: true })
  }, [pathname])
  if (pathname.startsWith('/dashboard'))
    return (
      <div ref={body}>
        <DashboardLayout>
          <Outlet context={{ flow, update, t }} />
        </DashboardLayout>
      </div>
    )
  return (
    <main className="story-site account" lang={language}>
      <aside className="ac-art">
        <img src="/story/ravi-family.webp" alt="" />
        <Brand href="/" label={t.brand} />
        <div className="ac-motto">
          {t.lead}
          <br />
          <em>{t.accent}</em>
        </div>
      </aside>
      <div className="ac-body">
        <div className="ac-nav">
          <Link to="/">
            <ArrowLeft size={18} />
            {t.home}
          </Link>
          <label>
            <Globe2 size={18} />
            <LanguageSelector label={t.language} />
            <ChevronDown size={16} />
          </label>
        </div>
        <div ref={body} key={pathname} className="ac-page">
          <Outlet context={{ flow, update, t }} />
        </div>
      </div>
    </main>
  )
}
