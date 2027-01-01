import { useRef } from 'react'
import { Play, X } from 'lucide-react'
import { introduction } from './introductionMedia'

export function Introduction() {
  const dialog = useRef<HTMLDialogElement>(null)
  const trigger = useRef<HTMLButtonElement>(null)
  const video = useRef<HTMLVideoElement>(null)
  function pauseFilm() {
    video.current?.pause()
  }
  return (
    <>
      <button
        className="watch"
        aria-haspopup="dialog"
        ref={trigger}
        onClick={() => {
          dialog.current?.showModal()
          if (video.current) video.current.preload = 'metadata'
        }}
      >
        <Play size={17} fill="currentColor" />
        View Demo
      </button>
      <dialog
        className="intro"
        ref={dialog}
        aria-labelledby="intro-heading"
        onCancel={pauseFilm}
        onClose={() => {
          pauseFilm()
          trigger.current?.focus({ preventScroll: true })
        }}
      >
        <div className="between">
          <h2 id="intro-heading">
            From Confusion <em>to Clarity</em>
          </h2>
          <button
            aria-label="Close introduction"
            onClick={() => {
              pauseFilm()
              dialog.current?.close()
            }}
          >
            <X />
          </button>
        </div>

        <video
          ref={video}
          aria-label="MediMitra AI introduction"
          preload="none"
          controls
          playsInline
          src={introduction.src}
          poster={introduction.poster}
        >
          <track kind="captions" srcLang="en" label="English" src={introduction.captions} />
        </video>
        <details>
          <summary>Transcript · 42 seconds · Silent film</summary>
          <p>
            Ravi comes home with a blood count and two prescriptions. What does hemoglobin mean? Why
            does Example E appear twice? One slip just says “Later”.
          </p>
          <p>
            He opens the MediMitra AI concept on his phone. Row 01 of synthetic report R-01 shows
            hemoglobin at 10.2 g/dL, below this lab’s range of 12.0–15.5 g/dL. Hemoglobin carries
            oxygen in red blood cells. The result alone cannot explain the cause. Ravi can ask his
            doctor whether he needs further tests.
          </p>
          <p>
            Only verified times become reminders. Example E stays on hold for clinician review. A
            simulated reminder appears for Example B at 13:00. Acknowledging it doesn’t record a
            dose.
          </p>
          <p>
            Ravi smiles as he looks at his phone. From Confusion to Clarity. MediMitra AI.
            Understand your health. Manage your care. Stay informed.
          </p>
        </details>
      </dialog>
    </>
  )
}
