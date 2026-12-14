import { useRef, useState } from 'react'
import { useReveal } from '../lib/useReveal'
import { insurance, legal, practice } from '../content'
import { InsuranceIcon, SparkleIcon } from '../components/Icons'
import './Insurance.css'

export default function Insurance() {
  const root = useRef<HTMLElement>(null)
  const [gfeOpen, setGfeOpen] = useState(false)
  useReveal(root)

  return (
    <section ref={root} id="insurance" className="section insurance" aria-labelledby="insurance-title">
      <div className="container insurance-grid">
        <header className="insurance-head">
          <p className="kicker" data-fade>
            <span className="num">vi.</span>
            <span className="rule" />
            Insurance
          </p>
          <h2 id="insurance-title" className="h2" data-split>
            Insurance <em>Accepted</em>
          </h2>
          <div className="insurance-shield" data-draw aria-hidden="true">
            <InsuranceIcon size={120} />
          </div>
        </header>

        <div className="insurance-body">
          <ul className="insurance-list" data-stagger="0.05">
            {insurance.map((name) => (
              <li key={name} className="insurer">
                <span className="insurer-dot" aria-hidden="true" />
                {name}
              </li>
            ))}
          </ul>

          <aside className={`gfe${gfeOpen ? ' is-open' : ''}`} data-fade>
            <h3 className="gfe-head">
              <button
                type="button"
                className="gfe-btn"
                aria-expanded={gfeOpen}
                aria-controls="gfe-panel"
                onClick={() => setGfeOpen((o) => !o)}
              >
                <SparkleIcon size={12} />
                <span className="gfe-title">Good Faith Estimate</span>
                <span className="gfe-toggle" aria-hidden="true" />
              </button>
            </h3>
            <div id="gfe-panel" className="gfe-panel" inert={!gfeOpen}>
              <div className="gfe-copy">
                <p>{legal.goodFaithNotice}</p>
                <p>
                  {legal.goodFaithMore}{' '}
                  <a href={practice.noSurprises} target="_blank" rel="noopener" className="link">
                    cms.gov/nosurprises
                  </a>
                </p>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  )
}
