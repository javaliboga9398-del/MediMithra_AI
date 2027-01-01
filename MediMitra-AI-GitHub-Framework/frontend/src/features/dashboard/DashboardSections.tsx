import { Link } from 'react-router-dom'
import { ArrowUpRight, FileText, Check, Clock3 } from 'lucide-react'
import { Card } from '@/components/ui/card'
import type { DashboardOverview } from '@/types/dashboard'
import type { DashboardCopy } from './copy'

export function Documents({
  data,
  t,
  date,
}: {
  data: DashboardOverview
  t: DashboardCopy
  date: (value: string) => string
}) {
  return (
    <Card className="db-panel db-documents">
      <div className="db-panel-heading">
        <h2>{t.documentsTitle}</h2>
        <Link className="db-text-link" to="/dashboard/reports">
          {t.allDocuments}
          <ArrowUpRight size={16} />
        </Link>
      </div>
      <ul>
        {data.documents.map((item) => (
          <li key={item.id}>
            <div className="db-document-icon">
              <FileText size={23} />
            </div>
            <div className="db-document-name">
              <strong>
                {t[item.category]} <bdi>{item.id}</bdi>
              </strong>
              <span>
                <span className="db-sr">{t.category} </span>
                {t[item.category]} · <span className="db-sr">{t.date} </span>
                <time dateTime={item.uploadedAt}>{date(item.uploadedAt)}</time>
              </span>
            </div>
            <span className={'db-badge db-status-' + item.status}>{t[item.status]}</span>
            <Link to="/dashboard/reports" aria-label={t.view + ' ' + item.id}>
              <ArrowUpRight size={20} />
              <span className="db-sr">{t.view}</span>
            </Link>
          </li>
        ))}
      </ul>
    </Card>
  )
}
export function Medications({ data, t }: { data: DashboardOverview; t: DashboardCopy }) {
  return (
    <Card className="db-panel db-medications">
      <div className="db-panel-heading">
        <h2>{t.today}</h2>
        <Link className="db-text-link" to="/dashboard/medications">
          {t.schedule}
          <ArrowUpRight size={16} />
        </Link>
      </div>
      <p className="db-small">{t.reminderSafety}</p>
      <ul>
        {data.medications.map((item) => (
          <li key={item.id} data-verified={item.verified}>
            <span className="db-dose-time">
              {item.verified ? <time>{item.time}</time> : <Clock3 size={20} />}
            </span>
            <div className="db-dose-name">
              <strong>{item.label}</strong>
              <span>
                {item.verified ? t.verified : t.noReminder} · {t.source} {item.sources.join(', ')}
              </span>
            </div>
            <span className={'db-badge db-status-' + item.status}>
              {item.status === 'acknowledged' && <Check size={14} />} {t[item.status]}
            </span>
          </li>
        ))}
      </ul>
    </Card>
  )
}
export function Activity({ data, t }: { data: DashboardOverview; t: DashboardCopy }) {
  return (
    <Card className="db-panel db-activity">
      <h2>{t.activity}</h2>
      <ol>
        {data.activity.map((item) => (
          <li key={item.id}>
            <span className="db-activity-dot" />
            <div>
              <strong>{t[item.kind]}</strong>
              <span>{item.reference}</span>
            </div>
            <time>{item.time}</time>
          </li>
        ))}
      </ol>
    </Card>
  )
}
