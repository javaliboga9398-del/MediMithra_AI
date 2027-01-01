import { useState } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import {
  ArrowRight,
  HeartHandshake,
  UserRound,
  ShieldCheck,
  CircleCheck,
  LayoutDashboard,
  FlaskConical,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { recordConsent, type Role, type DemoIdentity, type Preferences } from '@/types/account'
import { useJourney } from './flow'

type Step = 'role' | 'consent' | 'welcome' | 'preview'
function Progress({ step }: { step: Step }) {
  const { t } = useJourney()
  const index = step === 'role' ? 0 : step === 'consent' ? 1 : 2
  return (
    <ol className="ac-progress" aria-label={t.progress}>
      {[t.yourRole, t.privacy, t.ready].map((name, i) => (
        <li
          key={i}
          aria-current={index === i ? 'step' : undefined}
          className={i <= index ? 'ac-reached' : ''}
        >
          {i + 1}. {name}
        </li>
      ))}
    </ol>
  )
}

function RoleSelection() {
  const { flow, t, update } = useJourney()
  const navigate = useNavigate()
  return (
    <>
      <h1 tabIndex={-1} id="role-title">
        {t.role}
      </h1>
      <p>{t.roleIntro}</p>
      {flow.identity?.id === 'demo-new' && <p className="ac-note">{t.registered}</p>}
      <form
        onSubmit={(e) => {
          e.preventDefault()
          if (flow.role) void navigate('/onboarding/consent')
        }}
      >
        <fieldset aria-labelledby="role-title">
          {(['patient', 'caregiver'] as const).map((role) => {
            const Icon = role === 'patient' ? UserRound : HeartHandshake
            return (
              <label className="ac-role" key={role}>
                <Icon size={28} />
                <span>
                  <strong>{t[role]}</strong>
                  {role === 'patient' ? t.patientIntro : t.caregiverIntro}
                </span>
                <input
                  type="radio"
                  name="role"
                  value={role}
                  checked={flow.role === role}
                  onChange={() => update({ identity: flow.identity, role })}
                />
              </label>
            )
          })}
        </fieldset>
        <div className="ac-caution">
          <ShieldCheck size={20} />
          {t.accessNote}
        </div>
        <Button className="ac-primary" disabled={!flow.role}>
          {t.next}
          <ArrowRight size={19} />
        </Button>
      </form>
      <Link className="ac-report" to="/auth/login">
        {t.backLogin}
      </Link>
    </>
  )
}

function Consent({ identity, role }: { identity: DemoIdentity; role: Role }) {
  const { flow, t, update } = useJourney()
  const navigate = useNavigate()
  const [ack, setAck] = useState(!!flow.consent)
  const [choices, setChoices] = useState<Preferences>({
    documents: !!flow.consent?.documents,
    whatsapp: !!flow.consent?.whatsapp,
    phone: !!flow.consent?.phone,
  })
  return (
    <>
      <h1 tabIndex={-1}>{t.consent}</h1>
      <p>{t.notice}</p>
      <p>{t.safety}</p>
      <p>{t.accessNote}</p>
      <form
        onChange={() => {
          if (flow.consent) update({ identity, role })
        }}
        onSubmit={(e) => {
          e.preventDefault()
          if (!ack) return
          update({ identity, role, consent: recordConsent(identity, role, choices) })
          void navigate('/onboarding/welcome')
        }}
      >
        <label className="ac-check ac-ack">
          <input
            type="checkbox"
            required
            checked={ack}
            onChange={(e) => setAck(e.target.checked)}
          />
          {t.requiredNotice}
        </label>
        <fieldset>
          <legend>{t.options}</legend>
          <p>{t.protection}</p>
          {(['documents', 'whatsapp', 'phone'] as const).map((key) => (
            <label key={key} className="ac-check">
              <input
                type="checkbox"
                checked={choices[key]}
                onChange={(e) => setChoices({ ...choices, [key]: e.target.checked })}
              />
              {t[key]}
            </label>
          ))}
        </fieldset>
        <p className="ac-note">{t.policies}</p>
        <Button className="ac-primary" disabled={!ack}>
          {t.next}
          <ArrowRight size={19} />
        </Button>
      </form>
      <div className="ac-inline">
        <Link to="/onboarding/role">{t.back}</Link>
        <Link to="/">{t.decline}</Link>
      </div>
    </>
  )
}

function Welcome({ role, preview }: { role: Role; preview: boolean }) {
  const { t } = useJourney()
  const Icon = preview ? LayoutDashboard : CircleCheck
  return (
    <>
      <Icon size={48} className="ac-success" />
      <h1 tabIndex={-1}>{preview ? t.preview : t.welcome}</h1>
      <p>{preview ? t.future : t.welcomeIntro}</p>
      <div className="ac-summary">
        <strong>{t[role]}</strong>
        {role === 'caregiver' ? t.accessNote : t.patientNext}
      </div>
      {preview ? (
        <>
          <Link className="ac-primary" to="/#report">
            {t.sample}
            <ArrowRight size={19} />
          </Link>
          <Link className="ac-report" to="/#reminder">
            {t.reminders}
          </Link>
        </>
      ) : (
        <Link className="ac-primary" to="/onboarding/dashboard-preview">
          {t.dashboard}
          <ArrowRight size={19} />
        </Link>
      )}
      <div className="ac-inline">
        <Link to="/onboarding/consent">{t.review}</Link>
        <Link to="/">{t.exit}</Link>
      </div>
    </>
  )
}

// These redirects only sequence the demo. No private data or privileges are involved.
export function Onboarding({ step }: { step: Step }) {
  const {
    flow: { identity, role, consent },
    t,
  } = useJourney()
  if (!identity) return <Navigate to="/auth/login" replace />
  if (step !== 'role' && !role) return <Navigate to="/onboarding/role" replace />
  const end = step === 'welcome' || step === 'preview'
  if (end && !consent) return <Navigate to="/onboarding/consent" replace />
  return (
    <>
      <div className="ac-label">
        <FlaskConical size={16} />
        {t.demo}
      </div>
      <Progress step={step} />
      {step === 'role' && <RoleSelection />}
      {step === 'consent' && role && <Consent identity={identity} role={role} />}
      {end && role && <Welcome role={role} preview={step === 'preview'} />}
    </>
  )
}
