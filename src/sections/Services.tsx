import { useRef } from 'react'
import { useReveal } from '../lib/useReveal'
import { services } from '../content'
import { iconMap } from '../components/Icons'
import './Services.css'

const numerals = ['I', 'II', 'III', 'IV', 'V', 'VI']

export default function Services() {
  const root = useRef<HTMLElement>(null)
  useReveal(root)

  return (
    <section ref={root} id="services" className="section services" aria-labelledby="services-title">
      <div className="container">
        <header className="section-head services-head">
          <p className="kicker" data-fade>
            <span className="num">iii.</span>
            <span className="rule" />
            Services
          </p>
          <h2 id="services-title" className="h2" data-split>
            Helping people <em>navigate:</em>
          </h2>
        </header>

        <ul className="services-groups" data-stagger="0.08">
          {services.groups.map((group, i) => {
            const Icon = iconMap[group.icon]
            return (
              <li key={group.title} className="sgroup">
                <div className="sgroup-top">
                  <span className="sgroup-num">{numerals[i]}</span>
                  <Icon size={34} className="sgroup-icon" />
                </div>
                <h3 className="sgroup-title">{group.title}</h3>
                <ul className="sgroup-items">
                  {group.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
