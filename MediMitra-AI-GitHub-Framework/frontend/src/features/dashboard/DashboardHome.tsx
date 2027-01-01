import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Files,
  CalendarDays,
  Clock3,
  ShieldCheck,
  Bell,
  ArrowUpRight,
  Upload,
  MessageCircle,
  FileText,
  ScanLine,
  FileCheck2,
  ArrowRight,
  LoaderCircle,
  TriangleAlert,
  Inbox,
  Check,
  Leaf,
} from 'lucide-react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { useLanguage } from '@/i18n/preference'
import { interpolate } from '@/i18n/interpolate'
import { dashboardService } from '@/services/mock/dashboard'
import { updateReminder } from '@/services/mock/dashboard-data'
import type { DashboardOverview, DemoScenario } from '@/types/dashboard'
import { dashboardCopy, type DashboardCopy } from './copy'
import { Documents, Medications, Activity } from './DashboardSections'

type View =
  | { status: 'loading' }
  | { status: 'error'; reason: 'offline' | 'unconfigured' }
  | { status: 'success'; data: DashboardOverview }
export function DashboardHome() {
  const [language] = useLanguage(),
    t = dashboardCopy[language]
  const [scenario, setScenario] = useState<DemoScenario>('sample')
  const [attempt, retry] = useState(0)
  const [view, setView] = useState<View>({ status: 'loading' })
  const [notice, setNotice] = useState<'received' | 'deferredNotice'>()
  useEffect(() => {
    const controller = new AbortController()
    void dashboardService
      .load(scenario, controller.signal)
      .then((result) => {
        if (controller.signal.aborted) return
        setView(
          result.ok
            ? { status: 'success', data: result.data }
            : { status: 'error', reason: result.reason },
        )
      })
      .catch(() => {
        if (!controller.signal.aborted) setView({ status: 'error', reason: 'offline' })
      })
    return () => controller.abort()
  }, [scenario, attempt])
  function selectScenario(value: DemoScenario) {
    setView({ status: 'loading' })
    setNotice(undefined)
    setScenario(value)
    retry((n) => n + 1)
  }
  function changeReminder(id: string, status: 'acknowledged' | 'deferred') {
    setView((v) =>
      v.status === 'success' ? { ...v, data: updateReminder(v.data, id, status) } : v,
    )
    setNotice(status === 'acknowledged' ? 'received' : 'deferredNotice')
  }
  const data = view.status === 'success' ? view.data : null
  const date = (value: string) =>
    new Intl.DateTimeFormat(language, {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      timeZone: 'UTC',
      numberingSystem: 'latn',
    }).format(new Date(value + 'T12:00:00Z'))
  const count = data?.medications.filter((m) => m.verified && m.status === 'upcoming').length ?? 0
  const next = data?.medications.find((m) => m.verified && m.status === 'upcoming')
  return (
    <>
      <div className="db-heading">
        <div>
          <span className="db-eyebrow">
            <Leaf size={16} />
            {t.demoProfile}
          </span>
          <h1 tabIndex={-1}>
            {data ? interpolate(t.greeting, { name: data.patient.name }) : t.dashboard}
          </h1>
          <p>{t.intro}</p>
        </div>
        {data && (
          <div className="db-day">
            <CalendarDays size={23} />
            <span>
              {t.day}
              <strong>
                <time dateTime={data.demoDay}>{date(data.demoDay)}</time>
              </strong>
            </span>
          </div>
        )}
      </div>
      <div className="db-notice">
        <ShieldCheck size={19} />
        {t.demoNotice}
      </div>
      <details className="db-scenarios">
        <summary>{t.scenarios}</summary>
        <label>
          {t.scenarios}
          <select value={scenario} onChange={(e) => selectScenario(e.target.value as DemoScenario)}>
            <option value="sample">{t.sampleState}</option>
            <option value="empty">{t.emptyState}</option>
            <option value="error">{t.errorState}</option>
          </select>
        </label>
      </details>
      <div className="db-announcement" role="status">
        {notice ? t[notice] : ''}
      </div>
      {view.status === 'loading' ? (
        <Card className="db-panel db-state" role="status">
          <LoaderCircle size={32} className="db-spinner" />
          <h2>{t.loading}</h2>
        </Card>
      ) : view.status === 'error' ? (
        <Card className="db-panel db-state">
          <TriangleAlert size={36} />
          <div role="alert">
            <h2>{view.reason === 'unconfigured' ? t.unconfigured : t.error}</h2>
          </div>
          <Button onClick={() => selectScenario('sample')}>{t.retry}</Button>
        </Card>
      ) : (
        data && (
          <>
            <section className="db-stats" aria-label={t.overview}>
              {(
                [
                  [t.recentReports, data.documents.length, Files],
                  [
                    t.verifiedSchedules,
                    data.medications.filter((m) => m.verified).length,
                    ShieldCheck,
                  ],
                  [t.upcomingReminders, count, Bell],
                  [t.reviewItems, data.reviews.length, FileCheck2],
                ] as const
              ).map(([label, value, Icon], i) => (
                <Card key={i} className="db-stat">
                  <div>
                    <Icon size={21} />
                    <ArrowUpRight size={15} />
                  </div>
                  <strong>{value}</strong>
                  <span>{label}</span>
                </Card>
              ))}
            </section>
            <QuickActions t={t} />
            {data.documents.length === 0 && data.medications.length === 0 ? (
              <Card className="db-panel db-state">
                <Inbox size={44} />
                <h2>{t.empty}</h2>
                <p>{t.emptyBody}</p>
                <Button onClick={() => selectScenario('sample')}>{t.restore}</Button>
              </Card>
            ) : (
              <div className="db-content-grid">
                <div className="db-left">
                  <Documents data={data} t={t} date={date} />
                  <Medications data={data} t={t} />
                  <Activity data={data} t={t} />
                </div>
                <aside className="db-right" aria-label={t.upcomingReminders}>
                  {next && next.verified && (
                    <Card className="db-panel db-next">
                      <div className="db-section-label">
                        <Bell size={18} />
                        {t.upcomingReminders}
                      </div>
                      <time className="db-time">{next.time}</time>
                      <h2>{next.label}</h2>
                      <span className="db-badge">
                        <ShieldCheck size={15} />
                        {t.verified}
                      </span>
                      <p>
                        {t.source} {next.sources.join(', ')}
                      </p>
                      <Button onClick={() => changeReminder(next.id, 'acknowledged')}>
                        <Check size={18} />
                        {t.acknowledge}
                      </Button>
                      <Button variant="outline" onClick={() => changeReminder(next.id, 'deferred')}>
                        {t.defer}
                      </Button>
                      <p className="db-small">{t.reminderSafety}</p>
                    </Card>
                  )}
                  {data.reviews.map((item) => (
                    <Card className="db-panel db-review" key={item.id}>
                      <div className="db-section-label">
                        <ScanLine size={20} />
                        {t.needsReview}
                      </div>
                      <h2>{t.reviewTitle}</h2>
                      <strong>{item.medicine}</strong>
                      <p>{t.reviewBody}</p>
                      <span className="db-small">
                        {t.source} {item.sources.join(', ')}
                      </span>
                      <Link className="db-text-link" to="/dashboard/medications">
                        {t.reviewAction}
                        <ArrowRight size={17} />
                      </Link>
                    </Card>
                  ))}
                </aside>
              </div>
            )}
          </>
        )
      )}
    </>
  )
}
function QuickActions({ t }: { t: DashboardCopy }) {
  return (
    <section className="db-quick">
      <h2>{t.quick}</h2>
      <div>
        {(
          [
            [t.upload, 'reports', Upload],
            [t.allDocuments, 'reports', FileText],
            [t.schedule, 'medications', Clock3],
            [t.ask, 'assistant', MessageCircle],
          ] as const
        ).map(([label, path, Icon], i) => (
          <Link key={i} to={'/dashboard/' + path}>
            <Icon size={22} />
            <span>{label}</span>
            <ArrowUpRight size={16} />
          </Link>
        ))}
      </div>
    </section>
  )
}
