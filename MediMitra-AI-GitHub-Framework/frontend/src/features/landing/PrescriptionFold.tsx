import { FileText } from 'lucide-react'
import { slips } from './instructions'

export function PrescriptionFold() {
  return (
    <div id="story" className="track">
      <section className="measure spread held">
        <div className="prose-block">
          <div className="eyeline">Ravi’s story · Fictional demo</div>
          <h2>
            When medical information becomes <em>overwhelming.</em>
          </h2>
          <p>
            Ravi comes home with a blood test and two prescriptions. The same medicine appears
            twice, with no clear time.
          </p>
          <blockquote>“What does hemoglobin mean? And which slip do I follow?”</blockquote>
        </div>
        <div className="fold-stage">
          <article aria-label="Synthetic prescription 01" className="fold-sheet">
            <div className="fold-panel fold-top">
              <div className="face">
                <div className="between">
                  <strong className="icon-line">
                    <FileText />
                    MediMitra AI
                  </strong>
                  <small>℞ 01</small>
                </div>
                <h3>Prescription</h3>
                <small>Ravi · Doctor 1 · Synthetic example</small>
              </div>
              <div className="reverse" aria-hidden="true">
                <span>℞</span> Prescription 01
              </div>
            </div>
            <div className="fold-panel fold-middle">
              <div className="face">
                {slips
                  .filter((s) => s.source === '01')
                  .map((s) => (
                    <div key={s.name} className="written">
                      <b>{s.name}</b>
                      <span>{s.period}</span>
                      <span>{s.time ?? '?'}</span>
                    </div>
                  ))}
              </div>
            </div>
            <div className="fold-panel fold-bottom">
              <div className="face">
                <b>One timing to check</b>
                <span>
                  “Later” also needs a check against slip 02. No reminder until a clinician
                  confirms.
                </span>
                <small>Page 1 of 1 · Demo only</small>
              </div>
              <div className="reverse" aria-hidden="true" />
            </div>
          </article>
        </div>
      </section>
    </div>
  )
}
