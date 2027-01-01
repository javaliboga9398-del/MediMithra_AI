import { useEffect, useRef, useState, type FormEvent } from 'react'
import {
  ArrowRight,
  Eye,
  EyeOff,
  UserRound,
  Mail,
  LockKeyhole,
  LoaderCircle,
  FlaskConical,
  CircleCheck,
} from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { accountService, sample } from '@/services/mock/account'
import type { AccountFailure } from '@/services/api/account'
import { interpolate } from '@/i18n/interpolate'
import { useJourney } from './flow'
import { validate, type Errors, type Field, type FormKind } from './validation'

function AccountField({
  field,
  error,
  kind,
}: {
  field: Field
  error: Errors[Field]
  kind: FormKind
}) {
  const { t } = useJourney()
  const [visible, toggle] = useState(false)
  const secret = field === 'password' || field === 'confirmation'
  const Icon = secret ? LockKeyhole : field === 'contact' ? Mail : UserRound
  const hint =
    field === 'contact'
      ? t.contactHint
      : field === 'password' && kind === 'register'
        ? t.weak
        : null
  const visibility =
    field === 'confirmation' ? (visible ? t.hideAgain : t.showAgain) : visible ? t.hide : t.show
  return (
    <div className="ac-field">
      <div className="ac-inline">
        <label htmlFor={field}>{t[field]}</label>
        {field === 'password' && kind === 'login' && (
          <Link to="/auth/forgot-password">{t.forgot}</Link>
        )}
      </div>
      <div className="ac-input">
        <Icon size={19} aria-hidden="true" />
        <Input
          id={field}
          required
          autoComplete="off"
          spellCheck={false}
          autoCapitalize={field === 'fullName' ? 'words' : 'none'}
          type={secret && !visible ? 'password' : 'text'}
          aria-invalid={!!error}
          aria-describedby={error || hint ? field + '-info' : undefined}
        />
        {secret && (
          <button type="button" aria-label={visibility} onClick={() => toggle(!visible)}>
            {visible ? <EyeOff size={20} /> : <Eye size={20} />}
          </button>
        )}
      </div>
      {(hint || error) && (
        <small aria-live="polite" className={error ? 'ac-error' : ''} id={field + '-info'}>
          {error ? t[error] : hint}
        </small>
      )}
    </div>
  )
}

const inputs: Record<FormKind, Field[]> = {
  login: ['contact', 'password'],
  register: ['fullName', 'contact', 'password', 'confirmation'],
  recovery: ['contact'],
}
export function AccountForm({ kind }: { kind: FormKind }) {
  const { t, update } = useJourney()
  const navigate = useNavigate()
  const [errors, setErrors] = useState<Errors>({})
  const [problem, fail] = useState<AccountFailure>()
  const [busy, setBusy] = useState(false)
  const [done, finish] = useState(false)
  const active = useRef(false)
  const title = useRef<HTMLHeadingElement>(null)
  useEffect(() => {
    active.current = true
    return () => {
      active.current = false
    }
  }, [])
  useEffect(() => {
    if (done) title.current?.focus()
  }, [done])
  const login = kind === 'login',
    register = kind === 'register'
  async function run(form?: HTMLFormElement) {
    if (busy) return
    // Unnamed fields keep credentials out of native URL serialization.
    const input = (key: Field) => form?.elements.namedItem(key) as HTMLInputElement | null
    const value = (key: Field) => input(key)?.value ?? ''
    const fields = {
      contact: value('contact').trim(),
      password: value('password'),
      fullName: value('fullName').trim(),
      confirmation: value('confirmation'),
    }
    const issues: Errors = form ? validate(kind, fields) : {}
    setErrors(issues)
    fail(undefined)
    const first = inputs[kind].find((key) => issues[key])
    if (first) {
      input(first)?.focus()
      return
    }
    setBusy(true)
    try {
      const { contact, password, fullName } = fields
      const result = await (!form
        ? accountService.demo()
        : login
          ? accountService.login({ contact, password })
          : register
            ? accountService.register({ fullName, contact, password })
            : accountService.recover(contact))
      if (!active.current) return
      if (!result.ok) {
        fail(result.reason)
        return
      }
      form?.reset()
      if ('identity' in result) {
        update({ identity: result.identity })
        void navigate('/onboarding/role')
      } else finish(true)
    } catch {
      if (active.current) fail('offline')
    } finally {
      if (active.current) setBusy(false)
    }
  }
  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    void run(e.currentTarget)
  }
  const action = login ? t.signIn : register ? t.signUp : t.recover
  return (
    <>
      <div className="ac-label">
        <FlaskConical size={16} />
        {t.demo}
      </div>
      {done ? (
        <>
          <CircleCheck className="ac-success" size={42} />
          <h1 tabIndex={-1} ref={title}>
            {t.recovered}
          </h1>
          <p role="status">{t.unsent}</p>
        </>
      ) : (
        <>
          <h1 tabIndex={-1}>{t[kind]}</h1>
          <p>{login ? t.caution : register ? t.registerIntro : t.recoveryIntro}</p>
          <form
            noValidate
            method="post"
            autoComplete="off"
            onSubmit={submit}
            aria-busy={busy}
            onInput={(e) => {
              const key = (e.target as HTMLInputElement).id as Field
              if (errors[key]) setErrors({ ...errors, [key]: undefined })
              fail(undefined)
            }}
          >
            <fieldset disabled={busy}>
              {inputs[kind].map((field) => (
                <AccountField key={field} field={field} error={errors[field]} kind={kind} />
              ))}
              {problem && (
                <div role="alert" className="ac-alert">
                  {t[problem]}
                </div>
              )}
              <Button className="ac-primary" type="submit">
                {busy ? (
                  <>
                    <LoaderCircle className="ac-spin" size={18} />
                    {t.busy}
                  </>
                ) : (
                  <>
                    {action}
                    <ArrowRight size={19} />
                  </>
                )}
              </Button>
            </fieldset>
          </form>
          {login && (
            <>
              <div className="ac-or">{t.or}</div>
              <Button
                className="ac-secondary"
                variant="outline"
                disabled={busy}
                onClick={() => void run()}
              >
                <UserRound size={19} />
                {t.access}
              </Button>
              <details className="ac-examples">
                <summary>{t.examples}</summary>
                <div>
                  <bdi>{sample.contact}</bdi> · <bdi>{sample.password}</bdi>
                </div>
                <div>{interpolate(t.networkHint, { contact: sample.offline })}</div>
              </details>
            </>
          )}
        </>
      )}
      <div className="ac-switch">
        {login ? t.newHere : register ? t.already : ''}{' '}
        <Link to={login ? '/auth/register' : '/auth/login'}>
          {login ? t.register : register ? t.signIn : t.backLogin}
        </Link>
      </div>

      {login && (
        <Link className="ac-report" to="/#report">
          {t.sample}
          <ArrowRight size={16} />
        </Link>
      )}
    </>
  )
}
