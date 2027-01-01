import { useRef, useState } from 'react'
import { X, ChevronRight, FlaskConical, Upload, Check, ArrowDown, ScanLine } from 'lucide-react'
import { labs } from './data'
import { useFrames } from './motion'

import { languages, type Language } from './languages'
import { PrescriptionFold } from './PrescriptionFold'

type Lab = (typeof labs)[number]
function Range({ lab, copy }: { lab: Lab; copy: Language['copy'] }) {
  const [low, high] = lab.range.map(Number)
  const mark = Math.min(98, Math.max(2, 25 + (50 * (Number(lab.result) - low)) / (high - low)))
  return (
    <div className="comparison">
      <div className="scale" aria-hidden="true">
        <span style={{ left: mark + '%' }} />
      </div>
      <strong className={lab.status === 'Within' ? '' : 'outside'}>{copy[lab.status]}</strong>
    </div>
  )
}
type LanguageProps = {
  language: Language
  choose: (language: Language) => void
}
function LanguageSelect({ language, choose }: LanguageProps) {
  return (
    <div className="language-control">
      <label>
        <span>{language.copy.language}</span>
        <select
          value={language.code}
          onChange={(event) => {
            const choice = languages.find((option) => option.code === event.target.value)
            if (choice) choose(choice)
          }}
        >
          {languages.map(({ code, nativeName, englishName }) => (
            <option value={code} key={code}>
              {nativeName}
              {code === 'en' ? '' : ' — ' + englishName}
            </option>
          ))}
        </select>
      </label>
      <small role="status">{language.copy.review}</small>
    </div>
  )
}
export function Details({ lab, language, choose }: LanguageProps & { lab: Lab }) {
  const { copy } = language
  const info = copy.findings[lab.short]
  return (
    <>
      <h2 id="finding-title">
        {copy[lab.short]} · {lab.value}
      </h2>
      <div className="citation">
        R-01 · {copy.page} 1 · {copy.row} {lab.row} — {lab.short} ·{' '}
        <span className="measurement">{lab.value}</span>
        <br />
        {copy.printed} · <span className="measurement">{lab.reference}</span>
      </div>
      <Range lab={lab} copy={copy} />
      <LanguageSelect language={language} choose={choose} />
      <div className="explanation" lang={language.code}>
        {(['meaning', 'possibilities', 'limit', 'question'] as const).map((key) => (
          <div key={key}>
            <strong>{copy[key]}</strong>
            <p>{info[key]}</p>
          </div>
        ))}
      </div>
    </>
  )
}

export function Report() {
  const [selected, pick] = useState(0)
  const [language, choose] = useState<Language>(languages[0])
  const detail = useRef<HTMLDialogElement>(null)
  const lab = labs[selected]
  const { copy } = language
  const info = copy.findings[lab.short]
  const stages = [
    copy.source,
    copy.extract,
    copy.organize,
    copy.compare,
    copy.understand,
    copy.ask,
    copy.read,
  ]
  const { target, frame, setFrame } = useFrames(stages.length, 6)
  function inspect(index: number) {
    pick(index)
    detail.current?.showModal()
    detail.current?.scrollTo(0, 0)
  }
  return (
    <div className="journey">
      <PrescriptionFold />
      <div className="measure paper-grid">
        <section className="prose-block turn">
          <div className="eyeline">A starting point</div>
          <h2>
            What if understanding your health felt <em>simpler?</em>
          </h2>
          <p>
            Ravi starts with one page. In this demo, MediMitra AI links his original report to each
            explanation.
          </p>
          <a className="text-link" href="#report" onClick={() => setFrame(1)}>
            <Upload size={19} /> Simulate report upload <ArrowDown size={17} />
          </a>
        </section>

        <div id="report" lang={language.code} className="track" ref={target}>
          <section className="prose-block held">
            <div className="eyeline">{copy.demo} · R-01</div>
            <h2>
              {copy.heading} <em>{copy.accent}</em>
            </h2>
            <p>
              {
                [
                  copy.open,
                  copy.units,
                  copy.pick,
                  copy.band,
                  info.possibilities,
                  info.limit,
                  copy.select,
                ][frame]
              }
            </p>
            <div className="choices" aria-label={copy.view} role="group">
              <button aria-pressed={frame === 0} onClick={() => setFrame(0)}>
                {copy.original}
              </button>
              <button aria-pressed={frame >= 4} onClick={() => setFrame(6)}>
                {copy.explained}
              </button>
            </div>
            <div className="markers" aria-label={copy.steps} role="group">
              {stages.map((s, i) => (
                <button
                  key={i}
                  aria-label={copy.step + ' ' + (i + 1) + ' ' + s}
                  aria-pressed={frame === i}
                  onClick={() => setFrame(i)}
                />
              ))}
            </div>
            <small>
              0{frame + 1} / 07 · {stages[frame]}
            </small>
            {frame === 6 && <LanguageSelect language={language} choose={choose} />}
          </section>
        </div>
        <div className="paper-rail" lang={language.code}>
          <div className="arrangement">
            <article className="paper" data-frame={frame} aria-label={copy.report}>
              <div className="between">
                <span className="icon-line">
                  <FlaskConical size={21} /> {copy.count}
                </span>
                <small>R-01 · {copy.page} 1</small>
              </div>
              <div className="between paper-meta">
                <span>{copy.patient} 01</span>
                {frame >= 3 ? <Check /> : <ScanLine />}
              </div>
              {frame < 2 && (
                <div className="row-labels">
                  <small>{copy.test}</small>
                  <small>{copy.result}</small>
                  <small>{copy.range}</small>
                </div>
              )}
              <div className={frame >= 2 ? 'organized' : ''}>
                {labs.map((item, i) => (
                  <div key={item.short} className="field">
                    <button
                      aria-haspopup={frame < 2 ? 'dialog' : undefined}
                      aria-pressed={frame >= 2 ? selected === i : undefined}
                      onClick={() => {
                        if (frame < 2) inspect(i)
                        else pick(i)
                      }}
                    >
                      <span>
                        <mark>{copy[item.short]}</mark>{' '}
                        <small>{frame >= 2 ? copy.row + ' ' + item.row : item.short}</small>
                      </span>
                      <strong>{item.value}</strong>
                      <small>
                        <span className={frame < 2 ? 'compact-range' : undefined}>
                          {copy.range}{' '}
                        </span>
                        <span className="measurement">{item.reference}</span>
                      </small>
                    </button>
                  </div>
                ))}
              </div>
              {frame >= 3 && <Range lab={lab} copy={copy} />}
              {frame >= 4 && (
                <p
                  key={frame + lab.name}
                  className="finding-summary"
                  lang={language.code}
                  aria-live="polite"
                >
                  {frame === 5 ? (
                    <>
                      <b>{copy.question}</b>
                      <br />
                      {info.question}
                    </>
                  ) : (
                    info.meaning
                  )}
                </p>
              )}
              <button
                className="text-link"
                aria-haspopup="dialog"
                onClick={() => inspect(selected)}
              >
                {copy.explain.replace('{test}', copy[lab.short].toLowerCase())}{' '}
                <ChevronRight size={18} />
              </button>
            </article>
          </div>
        </div>
      </div>
      <dialog
        className="finding-dialog"
        lang={language.code}
        ref={detail}
        aria-labelledby="finding-title"
      >
        <div className="between">
          <small>{copy.sample}</small>
          <button aria-label={copy.close} onClick={() => detail.current?.close()}>
            <X />
          </button>
        </div>
        <Details lab={lab} language={language} choose={choose} />
      </dialog>
    </div>
  )
}
