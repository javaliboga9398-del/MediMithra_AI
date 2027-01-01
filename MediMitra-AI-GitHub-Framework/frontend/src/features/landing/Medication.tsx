import { useState } from 'react'
import {
  Bell,
  CircleAlert,
  CheckCheck,
  RotateCcw,
  Sun,
  Sunrise,
  Sunset,
  Moon,
  ArrowRight,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { prescriptions, slips, verified, pending } from './instructions'
import { useFrames } from './motion'

const icons = [Sunrise, Sun, Sunset, Moon]
const steps = ['Prescriptions', 'Extract', 'Verify', 'Day plan']
function Slips({ stage }: { stage: number }) {
  return (
    <div key={stage} className="prescriptions">
      {prescriptions.map(({ id, author }) => (
        <article className="rx-slip" key={id}>
          <strong>
            ℞ {id} · {author}
          </strong>
          {slips
            .filter((s) => s.source === id)
            .map((s) => (
              <div key={s.name} className={!s.verified && stage === 2 ? 'hold' : ''}>
                <b>{s.name}</b>
                <span>
                  {stage === 2 && !s.verified
                    ? s.issue
                    : stage === 0
                      ? [s.period, s.time].filter(Boolean).join(' ') || '—'
                      : (s.time ?? 'No clear time')}
                </span>
                {stage === 2 && s.verified && <small>Verified</small>}
              </div>
            ))}
        </article>
      ))}
    </div>
  )
}
export function Schedule() {
  const { target, frame, setFrame } = useFrames(3 + verified.length, 3)
  const stage = Math.min(frame, 3)
  const slot = Math.max(0, frame - 3)
  const moment = verified[slot]
  const Icon = icons[slot]
  return (
    <div id="schedule" className="sand track" ref={target}>
      <section className="measure spread held">
        <div>
          <div className="eyeline">Ravi’s prescriptions · Synthetic</div>
          <h2>
            Two prescriptions. <em>One daily routine.</em>
          </h2>
          <p>
            {
              [
                'After reviewing R-01, Ravi opens the two slips from his doctors. Which times can he rely on?',
                'Each label stays with its written time and source. “Later” gives Ravi no specific time to follow.',
                'Four times are marked verified in the example. Both doctors listed Example E. A clinician must check for overlap.',
                'Only the four verified instructions reach the schedule. Select a time to see which slip it came from.',
              ][stage]
            }
          </p>
          <div className="med-steps" role="group" aria-label="Prescription steps">
            {steps.map((label, i) => (
              <button key={label} onClick={() => setFrame(i)} aria-pressed={stage === i}>
                <span>0{i + 1}</span>
                {label}
              </button>
            ))}
          </div>
          <div className="icon-line hold">
            <CircleAlert className="shrink-0" />
            Example E · Pending verification. Possible overlap and missing time. No reminder.
          </div>
          {stage === 3 ? (
            <a href="#reminder" className="text-link">
              Try the afternoon reminder <ArrowRight size={18} />
            </a>
          ) : (
            <button className="text-link" onClick={() => setFrame(stage + 1)}>
              {['Extract instructions', 'Check verification', 'See verified schedule'][stage]}{' '}
              <ArrowRight size={18} />
            </button>
          )}
        </div>
        {stage < 3 ? (
          <Slips stage={stage} />
        ) : (
          <div className="day">
            <div className="clock" aria-hidden="true">
              <Icon size={40} />
              <div style={{ transform: 'translateY(-' + slot * 100 + '%)' }}>
                {verified.map((s) => (
                  <div key={s.name}>{s.time}</div>
                ))}
              </div>
            </div>
            <div role="group" aria-label="Verified example schedule">
              {verified.map((s, i) => (
                <button key={s.name} aria-pressed={i === slot} onClick={() => setFrame(i + 3)}>
                  <b>{s.time}</b>
                  {s.period}
                  <strong>{s.name}</strong>
                </button>
              ))}
            </div>
            <p aria-live="polite" className="icon-line">
              <CheckCheck />
              {moment.name} · Verified on slip {moment.source}
            </p>
          </div>
        )}
      </section>
    </div>
  )
}
const alert = verified.find((item) => item.period === 'Afternoon')
type Response = 'Due now' | 'Acknowledged' | 'Deferred'
export function Reminder() {
  const [status, respond] = useState<Response>('Due now')
  const [history, record] = useState<Response[]>([])
  function reply(value: Response) {
    respond(value)
    if (value !== 'Due now') record((old) => [...old, value])
  }
  return (
    <section id="reminder" className="measure spread">
      <img
        className="portrait"
        loading="lazy"
        src="/story/ravi-phone.webp"
        alt="Ravi checks his phone beside the organized file at home."
        width="1254"
        height="1254"
      />
      <div>
        <div className="eyeline">Simulated reminder</div>
        <h2>
          At one o’clock, <em>a gentle reminder.</em>
        </h2>
        {alert ? (
          <div className="phone">
            <div className="between">
              <strong className="icon-line">
                <Bell size={19} />
                MediMitra AI
              </strong>
              <b>{alert.time}</b>
            </div>
            <p>
              <strong>{alert.name}</strong> · {alert.period} · Slip {alert.source}
            </p>
            <div role="status">
              {status}
              {status === 'Acknowledged'
                ? '. No dose recorded.'
                : status === 'Deferred'
                  ? '. No notification will be sent.'
                  : ''}
            </div>
            <div className="actions">
              {status === 'Due now' ? (
                <>
                  <Button onClick={() => reply('Acknowledged')}>Acknowledge</Button>
                  <Button variant="outline" onClick={() => reply('Deferred')}>
                    Remind me later
                  </Button>
                </>
              ) : (
                <Button variant="outline" onClick={() => reply('Due now')}>
                  <RotateCcw size={16} />
                  Replay reminder
                </Button>
              )}
            </div>
          </div>
        ) : (
          <p>No verified afternoon reminder.</p>
        )}
        <small>
          Acknowledging means Ravi saw the notice. It does not confirm he took medicine.
        </small>
        <div className="history">
          <strong>Reminder history · Demo</strong>
          {alert &&
            history.map((value, i) => (
              <div key={i}>
                {alert.time} · {alert.name}
                <b>{value}</b>
              </div>
            ))}
          {verified
            .filter((item) => item.period === 'Evening' || item.period === 'Bedtime')
            .map((item) => (
              <div key={item.name}>
                {item.time} · {item.name}
                <b>Upcoming</b>
              </div>
            ))}
          {[...new Set(pending.map((item) => item.name))].map((name) => (
            <div key={name}>
              {name}
              <b>Pending verification</b>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
