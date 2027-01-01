import { Navigate, useLocation, Link } from 'react-router-dom'
import { ArrowLeft, ArrowUpRight, Sparkles } from 'lucide-react'
import { useLanguage } from '@/i18n/preference'
import { accountCopy } from '@/features/auth/copy'
import { useJourney } from '@/features/auth/flow'
import { Card } from '@/components/ui/card'
import { dashboardCopy } from './copy'
import { dashboardNavigation } from './navigation'
import { DashboardHome } from './DashboardHome'

export function DashboardPage() {
  const { flow } = useJourney()
  const { pathname } = useLocation()
  const [language] = useLanguage(),
    t = dashboardCopy[language]
  if (!flow.identity) return <Navigate to="/auth/login" replace />
  if (!flow.role) return <Navigate to="/onboarding/role" replace />
  if (!flow.consent) return <Navigate to="/onboarding/consent" replace />
  const entry = dashboardNavigation.find((item) => item.path === pathname)
  if (!entry) return <Navigate to="/dashboard" replace />
  if (entry.key === 'dashboard' && flow.role === 'patient') return <DashboardHome />
  const key = entry.key
  return (
    <div className="db-preview">
      <span className="db-eyebrow">{t.preview}</span>
      <h1 tabIndex={-1}>{t[key]}</h1>
      <Card className="db-panel">
        <Sparkles size={38} />
        <h2>{t.preview}</h2>
        <p>
          {flow.role === 'caregiver' || key === 'caregivers'
            ? t.caregiverBody
            : key === 'assistant'
              ? t.assistantBody
              : key === 'profile'
                ? t.profileBody
                : t.previewBody}
        </p>
        <p>{t.demoNotice}</p>
        <Link
          className="db-primary"
          to={flow.role === 'caregiver' ? '/onboarding/role' : '/dashboard'}
        >
          <ArrowLeft size={18} />
          {flow.role === 'caregiver' ? accountCopy[language].yourRole : t.back}
        </Link>
        <Link className="db-text-link" to="/#report">
          {t.allDocuments}
          <ArrowUpRight size={17} />
        </Link>
      </Card>
    </div>
  )
}
