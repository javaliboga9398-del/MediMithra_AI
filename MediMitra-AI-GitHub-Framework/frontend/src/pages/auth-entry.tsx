import { useLayoutEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, ArrowRight, LockKeyhole } from 'lucide-react'

export function AuthEntry() {
  const title = useRef<HTMLHeadingElement>(null)
  useLayoutEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
    title.current?.focus({ preventScroll: true })
  }, [])
  return (
    <main className="story-site entry">
      <div>
        <Link to="/#home" className="text-link">
          <ArrowLeft size={18} />
          Back to MediMitra AI
        </Link>
        <article>
          <LockKeyhole size={38} />
          <h1 tabIndex={-1} ref={title}>
            Sign in to MediMitra AI
          </h1>
          <strong>Demo only · Sign-in unavailable</strong>
          <p>
            Account access isn’t connected yet. Explore Ravi’s fictional records without sharing any
            personal information.
          </p>
          <Link className="story-button" to="/#report">
            Explore the sample report <ArrowRight size={18} />
          </Link>
        </article>
      </div>
    </main>
  )
}
