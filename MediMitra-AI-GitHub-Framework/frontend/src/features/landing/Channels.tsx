import { useEffect, useRef, useState } from 'react'
import {
  Phone,
  LockKeyhole,
  FileText,
  Bell,
  Paperclip,
  Mic,
  CheckCheck,
  HeartPulse,
  Pause,
  Play,
  ShieldCheck,
} from 'lucide-react'
import { useFrames } from './motion'
import { labs } from './data'
import { verified } from './instructions'

const channels = ['Web app', 'WhatsApp', 'AI phone call']
function Dashboard() {
  return (
    <div className="device dashboard">
      <div className="between screen-top">
        <b className="icon-line">
          <HeartPulse />
          MediMitra AI
        </b>
        <small>Web app</small>
      </div>
      <div className="screen-body">
        <small>Dashboard concept · Synthetic data</small>
        <h3>Welcome, Ravi</h3>
        <div className="record">
          <FileText />
          <div>
            <b>Blood count · R-01</b>
            <small>Hemoglobin · Page 1, row 01</small>
          </div>
          <strong>{labs[0].value}</strong>
        </div>
        <div className="record">
          <Bell />
          <div>
            <b>{verified[1].period} reminder</b>
            <small>{verified[1].name} · Verified</small>
          </div>
          <strong>{verified[1].time}</strong>
        </div>
        <div className="icon-line hold">
          <ShieldCheck size={19} />
          Example E needs review
        </div>
      </div>
    </div>
  )
}
function Chat() {
  return (
    <div className="device business">
      <div className="chat-head">
        <HeartPulse />
        <div>
          <b>MediMitra AI</b>
          <small>WhatsApp · Business chat demo</small>
        </div>
      </div>
      <div className="bubbles">
        <small>Simulated preview</small>
        <div>
          Can you explain my report?
          <small>
            13:04 <CheckCheck size={17} />
          </small>
        </div>
        <div>
          I can help explain your uploaded report. Please verify your identity and give permission
          before I access your records.<small>13:05</small>
        </div>
        <div>
          Identity and consent confirmed in this example.
          <small>
            13:06 <CheckCheck size={17} />
          </small>
        </div>
        <div>
          R-01 lists hemoglobin at {labs[0].value} in row 01.<small>13:07</small>
        </div>
      </div>
      <div className="composer" aria-hidden="true">
        <Paperclip size={18} />
        Message
        <Mic size={19} />
      </div>
    </div>
  )
}
function Call() {
  const host = useRef<HTMLDivElement>(null)
  const [paused, pause] = useState(false)
  const [visible, show] = useState(false)
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => show(entry.isIntersecting))
    observer.observe(host.current!)
    return () => observer.disconnect()
  }, [])
  return (
    <div className="device call" ref={host}>
      <Phone size={32} />
      <strong>AI phone call</strong>
      <small>Simulated preview · No microphone</small>
      <div aria-hidden="true" className="wave" data-active={visible && !paused}>
        {Array.from({ length: 34 }, (_, i) => (
          <b
            key={i}
            style={{
              height: 12 + Math.abs(Math.sin(i * 0.85) * Math.sin(i * 0.23)) * 48,
              animationDelay: -(i % 7) * 0.077 + 's',
            }}
          />
        ))}
      </div>
      <small>After identity and consent checks</small>
      <p>“Where is my hemoglobin result?”</p>
      <div>“Page 1, row 01 of R-01. It reads {labs[0].value}.”</div>
      <button className="story-button" onClick={() => pause(!paused)}>
        {paused ? <Play size={17} /> : <Pause size={17} />}
        {paused ? 'Resume preview' : 'Pause preview'}
      </button>
    </div>
  )
}
export function Channels() {
  const { target, frame, setFrame } = useFrames(channels.length)
  return (
    <div id="channels" className="track" ref={target}>
      <section className="measure spread held">
        <div>
          <div className="eyeline">Simulated channels</div>
          <h2>
            Care should be accessible <em>beyond an app.</em>
          </h2>
          <p>
            Ravi can look for a result online, ask in a chat or listen by phone. These previews show
            how each option could work.
          </p>
          <div className="choices" role="group" aria-label="Communication channel">
            {channels.map((name, i) => (
              <button key={name} aria-pressed={i === frame} onClick={() => setFrame(i)}>
                {name}
              </button>
            ))}
          </div>
          <small className="icon-line mt-5">
            <LockKeyhole size={18} />
            Identity and consent required. No live services.
          </small>
        </div>
        <div className="channel-preview" aria-live="polite">
          {frame === 0 ? <Dashboard /> : frame === 1 ? <Chat /> : <Call />}
        </div>
      </section>
    </div>
  )
}
