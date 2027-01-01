import { Brand } from '@/components/brand'
import { Documents } from './Documents'
import { useRef, useState, useLayoutEffect } from 'react'
import { ArrowDown, ArrowRight, ArrowUpRight, Menu, X, ArrowUp, BookOpen } from 'lucide-react'
import { useStoryMotion } from './motion'
import { Report } from './Report'
import { Link } from 'react-router-dom'
import { Introduction } from './Introduction'
import { Channels } from './Channels'
import { Comparison } from './Reading'
import { Schedule, Reminder } from './Medication'
import { NetworkDemo, Family } from './Network'
import '@fontsource-variable/dm-sans'
import '@fontsource-variable/newsreader'
import '@fontsource-variable/newsreader/wght-italic.css'
import '@fontsource/noto-sans-telugu/telugu-400.css'
import './story.css'
import './report.css'
import './scenes.css'
import './interactions.css'

const links = [
  ['report', 'How It Works'],
  ['schedule', 'Medicines'],
  ['agents', 'AI Agents'],
  ['care', 'Care Circle'],
]
const demos = [
  ['report', 'Explain a report'],
  ['documents', 'Explore documents'],
  ['compare', 'Before and after'],
  ['schedule', 'Organize medicines'],
  ['reminder', 'Try a reminder'],
  ['channels', 'Explore channels'],
]
export function LandingPage() {
  const root = useRef<HTMLDivElement>(null)
  const dialog = useRef<HTMLDialogElement>(null)
  const menu = useRef<HTMLButtonElement>(null)
  const [open, setOpen] = useState(false)
  useStoryMotion(root)
  useLayoutEffect(() => {
    const id = window.location.hash.slice(1)
    if (id) document.getElementById(id)?.scrollIntoView({ behavior: 'instant' })
  }, [])
  return (
    <div ref={root} className="story-site" id="home" lang="en">
      <div className="cursor-blush" aria-hidden="true" />
      <a className="skip" href="#story">
        Skip to Ravi’s story
      </a>
      <header
        className="mast"
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false)
        }}
        onKeyDown={(e) => {
          if (e.key === 'Escape') {
            setOpen(false)
            menu.current?.focus()
          }
        }}
        onClick={(e) => {
          if ((e.target as Element).closest('a')) setOpen(false)
        }}
      >
        <div className="measure between">
          <Brand />
          <nav id="main-menu" aria-label="Story chapters" className={open ? 'expanded' : ''}>
            {links.map(([id, title]) => (
              <a key={id} href={'#' + id}>
                {title}
              </a>
            ))}
          </nav>
          <Link to="/auth/login" className="story-button">
            Try Demo <ArrowUpRight size={18} />
          </Link>
          <button
            ref={menu}
            className="hamburger"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="main-menu"
            onClick={() => {
              setOpen(!open)
              if (!open)
                requestAnimationFrame(() =>
                  root.current?.querySelector<HTMLAnchorElement>('#main-menu a')?.focus(),
                )
            }}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </header>
      <dialog aria-labelledby="demo-title" ref={dialog}>
        <div className="between">
          <small>Interactive demo · Synthetic data</small>
          <button aria-label="Close" onClick={() => dialog.current?.close()}>
            <X />
          </button>
        </div>
        <h2 id="demo-title">Explore MediMitra</h2>
        {demos.map(([id, title]) => (
          <a key={id} href={'#' + id} className="between" onClick={() => dialog.current?.close()}>
            {title}
            <ArrowUpRight size={18} />
          </a>
        ))}
      </dialog>
      <main>
        <section className="panorama opening">
          <img
            fetchPriority="high"
            src="/story/ravi-home.webp"
            alt="Ravi, a fictional older Indian man, studies his lab papers at home in the morning light."
          />
          <div className="measure">
            <div className="opening-copy">
              <div className="eyeline">From confusion to clarity</div>
              <h1>
                Healthcare
                <br />
                shouldn’t be
                <br />
                <em>
                  a puzzle.
                  <svg viewBox="0 0 345 25" aria-hidden="true" preserveAspectRatio="none">
                    <path fill="var(--sky)" d="M2 19Q165 -8 326 10L344 14Q166 4 4 23Z" />
                  </svg>
                </em>
              </h1>
              <p>
                Understand medical reports, organize your medicines and get support in your
                language.
              </p>
              <div className="actions">
                <Link to="/auth/login" className="story-button">
                  Explore MediMitra <ArrowRight size={19} />
                </Link>
                <Introduction />
              </div>
            </div>
            <a className="scroll" href="#story">
              <span>
                <ArrowDown size={18} />
              </span>
              Scroll to explore
            </a>
          </div>
        </section>
        <Report />
        <Documents />
        <Comparison />
        <Schedule />
        <Reminder />
        <NetworkDemo />
        <Channels />
        <Family />
        <section className="panorama ending">
          <img
            src="/story/ravi-family.webp"
            alt="Ravi and his daughter smile over his phone, the papers now together in one folder."
            loading="lazy"
          />
          <div className="measure">
            <div className="opening-copy">
              <div className="icon-line">
                <BookOpen size={20} /> R-01 · Saved in the demo
              </div>
              <h2>
                From confusion
                <br />
                to <em>clarity.</em>
              </h2>
              <p>Understand your health. Manage your care. Stay informed.</p>
              <div className="actions">
                <button className="story-button" onClick={() => dialog.current?.showModal()}>
                  Experience MediMitra AI <ArrowUpRight size={17} />
                </button>
                <a className="text-link" href="#schedule">
                  Explore Features
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>
      <footer className="finale">
        <div className="curtain" aria-hidden="true">
          <div />
        </div>
        <div className="measure">
          <div className="between">
            <Brand />
            <a className="icon-line" href="#home">
              Back to top <ArrowUp size={17} />
            </a>
          </div>
          <h2>
            Understand your health.
            <br />
            <em>Manage your care.</em>
          </h2>
          <p>
            Explore Ravi’s report in eight languages, check the source and see how a verified
            reminder fits into his day.
          </p>
          <nav aria-label="Demos">
            <Link className="story-button" to="/auth/login">
              Try Demo <ArrowUpRight size={18} />
            </Link>
            {demos.map(([id, title]) => (
              <a href={'#' + id} key={id}>
                {title}
              </a>
            ))}
            <a href="/foundation">Development status</a>
          </nav>
          <small>
            Ravi and all records are fictional. Patient and family images are AI-generated. No live
            services are connected. Clinical decisions belong to qualified professionals. For urgent
            symptoms, contact local emergency services immediately.
          </small>
        </div>
      </footer>
    </div>
  )
}
