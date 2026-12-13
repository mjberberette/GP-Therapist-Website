import { useRef } from 'react'
import { gsap, SplitText, useGSAP, prefersReducedMotion, PLAY_ONCE } from '../lib/gsap'
import { useReveal } from '../lib/useReveal'
import { about, practice } from '../content'
import ContactButton from '../components/ContactButton'
import Magnetic from '../components/Magnetic'
import Petals from '../components/Petals'
import { ArrowIcon, MailIcon, PhoneIcon, SparkleIcon } from '../components/Icons'
import './Contact.css'

const splitAt = about.closing.lastIndexOf(',')
const lead = about.closing.slice(0, splitAt + 1)
const punch = about.closing.slice(splitAt + 1).trim()

export default function Contact() {
  const root = useRef<HTMLElement>(null)
  useReveal(root)

  useGSAP(
    () => {
      if (prefersReducedMotion()) return
      const q = gsap.utils.selector(root)
      const split = SplitText.create(q('.contact-punch')[0] as HTMLElement, { type: 'chars', mask: 'chars' })
      gsap.from(split.chars, {
        yPercent: 120,
        rotate: 12,
        stagger: 0.04,
        duration: 1.4,
        ease: 'expo.out',
        scrollTrigger: { trigger: q('.contact-punch')[0], start: 'top 85%', toggleActions: PLAY_ONCE },
      })
      gsap.fromTo(
        q('.contact-glow'),
        { scale: 0.6, opacity: 0 },
        {
          scale: 1.1,
          opacity: 1,
          ease: 'none',
          scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'center center', scrub: true },
        },
      )
      return () => split.revert()
    },
    { scope: root },
  )

  return (
    <section ref={root} id="contact" className="section contact" aria-labelledby="contact-title">
      <div className="contact-glow" aria-hidden="true" />
      <Petals className="contact-petals" />
      <div className="container contact-inner">
        <p className="contact-lead" data-split>
          {lead}
        </p>
        <h2 id="contact-title" className="contact-punch display">
          {punch}
        </h2>

        <p className="contact-consult" data-fade>
          <SparkleIcon size={10} /> Free 15 minute consultation <SparkleIcon size={10} />
        </p>

        <div className="contact-actions" data-fade>
          <Magnetic strength={0.25}>
            <a href={practice.phoneHref} className="contact-call" data-cursor="Call">
              <span className="contact-call-icon">
                <PhoneIcon size={18} />
              </span>
              <span className="contact-call-text">
                <span className="contact-call-label">Call me</span>
                <span className="contact-call-num">{practice.phone}</span>
              </span>
            </a>
          </Magnetic>
          <span className="contact-or" aria-hidden="true">
            or
          </span>
          <Magnetic strength={0.25}>
            <ContactButton className="btn btn-primary contact-message">
              <span className="btn-label">Send a message</span>
              <ArrowIcon size={14} />
            </ContactButton>
          </Magnetic>
        </div>

        <a href={practice.emailHref} className="contact-email" data-fade data-cursor="Email">
          <MailIcon size={16} />
          <span>{practice.email}</span>
        </a>
      </div>
    </section>
  )
}
