import { useState } from 'react'
import { ChevronsLeftRight, FileText, Clock3, MessageCircle } from 'lucide-react'
import { labs } from './data'
import { verified } from './instructions'

const changes = [
  {
    icon: FileText,
    before: 'Loose papers and unfamiliar terms',
    after:
      'R-01, row 01 links hemoglobin to its explanation and original value of ' +
      labs[0].value +
      '.',
  },
  {
    icon: Clock3,
    before: 'Two prescriptions with unclear times',
    after:
      'A verified ' +
      verified[1].time +
      ' reminder for Example B. Example E waits for a clinician.',
  },
  {
    icon: MessageCircle,
    before: 'Unsure what to ask the doctor',
    after: 'A question to take to the appointment and options for help by web, WhatsApp or phone.',
  },
]
export function Comparison() {
  const [split, set] = useState(30)
  return (
    <section id="compare" className="soft">
      <div className="measure spread">
        <div className="wipe" data-endpoint={split === 0 || split === 100}>
          <img
            src="/story/ravi-black-phone.webp"
            loading="lazy"
            alt="After, Ravi smiles gently as he looks at his phone."
          />
          <img
            className="scattered"
            loading="lazy"
            style={{ clipPath: 'inset(0 ' + (100 - split) + '% 0 0)' }}
            src="/story/ravi-home.webp"
            alt="Before, Ravi searches through papers on his table."
          />
          {split > 0 && <span className="before-tag">Before</span>}
          {split < 100 && <span className="after-tag">After</span>}
          <div aria-hidden="true" className="divider" style={{ left: split + '%' }}>
            <ChevronsLeftRight size={22} />
          </div>
          <input
            type="range"
            min="0"
            max="100"
            value={split}
            aria-label="Compare Ravi’s paperwork before and after MediMitra AI"
            aria-valuetext={split + '% before, ' + (100 - split) + '% after'}
            onChange={(e) => set(Number(e.target.value))}
          />
        </div>
        <div>
          <div className="eyeline">Ravi’s day · Interactive comparison</div>
          <h2>
            From Confusion <em>to Clarity</em>
          </h2>
          <p>
            Same results, same prescriptions. What changes is how Ravi finds the information he
            needs.
          </p>
          <div className="choices" role="group" aria-label="Compare views">
            {[100, 0].map((n, i) => (
              <button key={n} aria-pressed={split === n} onClick={() => set(n)}>
                {['Before', 'After'][i]}
              </button>
            ))}
          </div>
          {changes.map(({ icon: Icon, before, after }) => (
            <div className="change" key={before}>
              <Icon aria-hidden="true" />
              <div>
                <strong>{before}</strong>
                <p>{after}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
