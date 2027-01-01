import { useState } from 'react'
import { LockKeyhole, Contact, Stethoscope } from 'lucide-react'
import { useFrames } from './motion'
import { agents } from './agents'

export function NetworkDemo() {
  const { target, frame } = useFrames(agents.length)
  const [selected, select] = useState<number | null>(null)
  const [preview, peek] = useState<number | null>(null)
  const current = preview ?? selected ?? frame
  const agent = agents[current]
  return (
    <div className="night track" id="agents" ref={target}>
      <section className="measure spread held">
        <div>
          <div className="eyeline">Six AI agents · Concept demo</div>
          <h2>
            One request. <em>Six agents.</em>
          </h2>
          <p>
            The Orchestrator directs five specialists. Select an agent to keep its details open.
          </p>
          <div className="role-panel" aria-live="polite" aria-atomic="true">
            <div key={current}>
              <h3>
                <agent.icon />
                {agent.name} Agent
              </h3>
              <p>{agent.purpose}</p>
              <dl>
                <div>
                  <dt>Input</dt>
                  <dd>{agent.input}</dd>
                </div>
                <div>
                  <dt>Role</dt>
                  <dd>{agent.task}</dd>
                </div>
              </dl>
              <div className={'icon-line gate ' + (current === 3 ? 'flag' : '')}>
                <Stethoscope size={20} />
                {agent.limit}
              </div>
            </div>
          </div>
          {selected === null ? (
            <span className="following">Following the story</span>
          ) : (
            <button
              className="text-link"
              onClick={() => {
                select(null)
                peek(null)
              }}
            >
              Return to story sequence
            </button>
          )}
        </div>
        <div
          className="network"
          role="group"
          aria-label="Agent roles"
          data-preview={preview !== null}
        >
          <svg aria-hidden="true" viewBox="0 0 100 100">
            {[
              [50, 11],
              [83, 38],
              [73, 81],
              [27, 81],
              [17, 38],
            ].map(([x, y], i) => (
              <line
                className={current === i + 1 ? 'lit' : ''}
                key={x}
                x1="50"
                y1="50"
                x2={x}
                y2={y}
              />
            ))}
          </svg>
          {agents.map(({ name, icon: Icon }, i) => (
            <button
              key={name}
              aria-pressed={i === (selected ?? frame)}
              data-current={i === current}
              aria-label={name + ' Agent'}
              onClick={() => {
                select(i)
                peek(null)
                if (window.matchMedia('(max-width:959px)').matches) {
                  requestAnimationFrame(() =>
                    target.current
                      ?.querySelector('.role-panel')
                      ?.scrollIntoView({ block: 'nearest' }),
                  )
                }
              }}
              onFocus={(e) => {
                if (e.target.matches(':focus-visible')) peek(i)
              }}
              onBlur={() => peek(null)}
              onPointerMove={(event) => {
                if (
                  event.pointerType === 'mouse' &&
                  (event.movementX || event.movementY) &&
                  window.matchMedia('(hover: hover) and (pointer:fine)').matches
                )
                  peek(i)
              }}
              onPointerLeave={() => peek(null)}
            >
              <Icon />
              {name} Agent
            </button>
          ))}
        </div>
      </section>
    </div>
  )
}

export function Family() {
  const [share, allow] = useState(false)
  return (
    <section id="care" className="soft">
      <div className="measure spread">
        <div>
          <div className="eyeline">Ravi’s care circle · Demo</div>
          <h2>
            You don’t have to manage <em>everything alone.</em>
          </h2>
          <p>
            Ravi’s daughter agrees to help. He can let her see the verified schedule while keeping
            his report private.
          </p>
        </div>
        <div className="permissions">
          <strong className="icon-line">
            <Contact />
            Daughter · Caregiver
          </strong>
          <p aria-live="polite">
            {share
              ? 'Verified schedule visible to his daughter in this demo.'
              : 'No caregiver access.'}
          </p>
          <button className="story-button" aria-pressed={share} onClick={() => allow(!share)}>
            {share ? 'Revoke access' : 'Share schedule in demo'}
          </button>
          <hr />
          <strong className="icon-line">
            <Stethoscope />
            Doctor · Review requested in demo
          </strong>
          <p>Example E stays off the schedule until the clinician clarifies it.</p>
          <small className="icon-line">
            <LockKeyhole size={17} />
            R-01 · Private to Ravi
          </small>
        </div>
      </div>
    </section>
  )
}
