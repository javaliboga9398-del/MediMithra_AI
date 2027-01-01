import { useEffect, useRef, type ReactNode } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import {
  LayoutDashboard,
  Files,
  Pill,
  MessageCircle,
  History,
  HeartHandshake,
  Settings,
  Menu,
  X,
  LogOut,
  Globe2,
  ArrowUpRight,
  Leaf,
} from 'lucide-react'
import { Brand } from '@/components/brand'
import { LanguageSelector } from '@/i18n/LanguageSelector'
import { useLanguage } from '@/i18n/preference'
import { accountCopy } from '@/features/auth/copy'
import { dashboardCopy } from './copy'
import { dashboardNavigation } from './navigation'
import './dashboard.css'
const icons = [LayoutDashboard, Files, Pill, MessageCircle, History, HeartHandshake, Settings]
export function DashboardLayout({ children }: { children: ReactNode }) {
  const [language] = useLanguage(),
    t = dashboardCopy[language],
    a = accountCopy[language]
  const { pathname } = useLocation()
  const drawer = useRef<HTMLDialogElement>(null),
    toggle = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    drawer.current?.close('navigate')
  }, [pathname])
  function links() {
    return (
      <nav aria-label={t.navigation}>
        {dashboardNavigation.map(({ key, path }, i) => {
          const Icon = icons[i]
          return (
            <NavLink key={key} to={path} end>
              <Icon size={21} />
              <span>{t[key]}</span>
              {key === 'dashboard' ? null : <ArrowUpRight size={15} className="db-nav-arrow" />}
            </NavLink>
          )
        })}
      </nav>
    )
  }
  function sidebar() {
    return (
      <>
        <Brand href="/" label={a.brand} />
        <div className="db-side-label">{a.demo}</div>
        {links()}
        <div className="db-side-bottom">
          <Leaf size={27} />
          <p>{t.demoNotice}</p>
          <Link to="/">
            <LogOut size={19} />
            {a.exit}
          </Link>
        </div>
      </>
    )
  }
  return (
    <div className="story-site db" lang={language}>
      <a className="db-skip" href="#dashboard-content">
        {t.skip}
      </a>
      <aside className="db-sidebar" aria-label={t.navigation}>
        {sidebar()}
      </aside>
      <div className="db-shell">
        <header className="db-header">
          <button
            type="button"
            className="db-menu"
            ref={toggle}
            aria-label={t.menu}
            aria-haspopup="dialog"
            onClick={() => {
              if (drawer.current) drawer.current.returnValue = ''
              drawer.current?.showModal()
            }}
          >
            <Menu />
          </button>
          <span className="db-location">
            <LayoutDashboard size={18} />
            {t[dashboardNavigation.find((item) => item.path === pathname)?.key ?? 'dashboard']}
          </span>
          <label className="db-language">
            <Globe2 size={18} />
            <LanguageSelector label={a.language} />
          </label>
          <div className="db-avatar" aria-hidden="true">
            <Leaf size={20} />
          </div>
        </header>
        <main id="dashboard-content" tabIndex={-1}>
          {children}
        </main>
        <footer className="db-footer">
          <span>{a.demo} · MediMitra AI</span>
          <Link to="/">
            {a.home}
            <ArrowUpRight size={15} />
          </Link>
        </footer>
      </div>
      <dialog
        className="db-drawer"
        ref={drawer}
        aria-label={t.navigation}
        onClick={(e) => {
          if (e.target === e.currentTarget) drawer.current?.close()
        }}
        onClose={() => {
          if (drawer.current?.returnValue === 'navigate')
            document.querySelector<HTMLElement>('#dashboard-content h1')?.focus()
          else toggle.current?.focus()
        }}
      >
        <div className="db-drawer-body">
          <button
            type="button"
            className="db-drawer-close"
            aria-label={t.close}
            onClick={() => drawer.current?.close()}
          >
            <X />
          </button>
          {sidebar()}
        </div>
      </dialog>
    </div>
  )
}
