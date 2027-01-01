import { useState } from 'react'
import { FileText, Pill, Files, ArrowDown } from 'lucide-react'
import { labs } from './data'
import { pending, verified } from './instructions'
const types = [
  {
    label: 'Laboratory',
    icon: FileText,
    title: 'Blood count · R-01',
    examples:
      'Ravi’s blood count is interactive. Glucose, thyroid, liver and kidney tests are other examples for future support.',
  },
  {
    label: 'Prescriptions',
    icon: Pill,
    title: 'Two prescriptions · 01 and 02',
    examples:
      'The example keeps each instruction with the slip it came from. Only times already marked as verified enter the day plan.',
  },
  {
    label: 'Other Records',
    icon: Files,
    title: 'Other document types',
    examples: 'These formats are ideas for future support. No records are processed here.',
  },
]
export function Documents() {
  const [selected, choose] = useState(types[0].label)
  const index = Math.max(
    0,
    types.findIndex((t) => t.label === selected),
  )
  const category = types[index]
  return (
    <section className="measure spread" id="documents">
      <div>
        <div className="eyeline">Document explorer</div>
        <h2>
          One folder. <em>Different questions.</em>
        </h2>
        <p>
          Ravi wants to understand a blood test and check the times on two prescriptions. Which page
          holds the answer?
        </p>
        <div className="doc-options" role="group" aria-label="Document type">
          {types.map(({ label, icon: Icon }, i) => (
            <button key={label} aria-pressed={i === index} onClick={() => choose(label)}>
              <Icon size={19} />
              {label}
            </button>
          ))}
        </div>
      </div>
      <article className="document" aria-live="polite" key={index}>
        <div className="eyeline">{index === 2 ? 'Future capabilities' : 'Synthetic example'}</div>
        <h3>{category.title}</h3>
        <p>{category.examples}</p>
        {index === 0 && (
          <>
            <strong>Hemoglobin · Row 01</strong>
            <p>
              {labs[0].value} · {labs[0].status} the listed range of {labs[0].reference}. This
              comparison cannot establish a cause.
            </p>
            <a className="text-link" href="#report">
              Explore the report
            </a>
          </>
        )}
        {index === 1 && (
          <>
            <strong>Slip 01 · {verified[0].name}</strong>
            <p>
              {verified[0].period} · {verified[0].time} · Verified
            </p>
            <strong>Both slips · {pending[0].name}</strong>
            <p>
              Possible overlap. A clinician must clarify the instructions before a reminder can be
              scheduled.
            </p>
            <a className="text-link" href="#schedule">
              Review prescriptions <ArrowDown size={18} />
            </a>
          </>
        )}
        {index === 2 && (
          <ul>
            <li>ECG interpretation reports</li>
            <li>Discharge summaries</li>
            <li>Pathology reports</li>
          </ul>
        )}
      </article>
    </section>
  )
}
