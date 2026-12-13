import { useRef } from 'react'
import { gsap, ScrollTrigger, useGSAP, prefersReducedMotion, PLAY_ONCE } from '../lib/gsap'
import { legal, nav, practice, simplePractice } from '../content'
import { useScrollTo } from '../lib/smooth'
import ContactButton from '../components/ContactButton'
import { MoonPhases } from '../components/Icons'
import './Footer.css'

export default function Footer() {
  const root = useRef<HTMLElement>(null)
  const scrollTo = useScrollTo()

  useGSAP(
    () => {
      if (prefersReducedMotion()) return
      const q = gsap.utils.selector(root)
      let introDone = false
      const orb = q('.footer-glow-orb')
      const breathe = gsap.to(orb, { opacity: 0.72, scaleX: 1.06, duration: 4, ease: 'sine.inOut', repeat: -1, yoyo: true, paused: true })
      gsap.from(orb, {
        autoAlpha: 0,
        yPercent: 30,
        scale: 0.8,
        duration: 1.8,
        ease: 'power3.out',
        scrollTrigger: { trigger: root.current, start: 'top 85%', toggleActions: PLAY_ONCE },
        onComplete: () => {
          introDone = true
          if (inView.isActive) breathe.play()
        },
      })
      const inView = ScrollTrigger.create({
        trigger: root.current,
        start: 'top bottom',
        end: 'bottom top',
        onToggle: (self) => (self.isActive && introDone ? breathe.play() : breathe.pause()),
      })
    },
    { scope: root },
  )

  return (
    <footer ref={root} className="footer">
      <div className="footer-glow" aria-hidden="true">
        <div className="footer-glow-orb" />
      </div>
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand">
            <img src={`${import.meta.env.BASE_URL}images/logomark.svg`} alt="Under the Rose Therapy logo" width="68" height="88" loading="lazy" />
            <div>
              <p className="footer-name">
                {practice.name}, {practice.credential}
              </p>
              <p className="footer-brand-name">Under The Rose Therapy</p>
              <p className="footer-tag">{practice.tagline}</p>
            </div>
            <div className="footer-contact">
              <a href={practice.phoneHref} className="footer-phone link">
                {practice.phone}
              </a>
              <a href={practice.emailHref} className="footer-email link">
                {practice.email}
              </a>
            </div>
          </div>

          <nav className="footer-col" aria-label="Footer">
            <p className="footer-head">Explore</p>
            {nav.map((n) => (
              <a
                key={n.href}
                href={n.href}
                className="footer-link"
                onClick={(e) => {
                  e.preventDefault()
                  scrollTo(n.href)
                }}
              >
                {n.label}
              </a>
            ))}
            <ContactButton className="footer-link">Contact</ContactButton>
          </nav>

          <div className="footer-col">
            <p className="footer-head">Clients</p>
            <a href={simplePractice.portal} className="footer-link" target="_blank" rel="noopener">
              Client Portal
            </a>
            <a href={practice.privacyNotice} className="footer-link" target="_blank" rel="noopener">
              Notice of Privacy Practices
            </a>
            <a href={practice.noSurprises} className="footer-link" target="_blank" rel="noopener">
              No Surprises Act
            </a>
          </div>

          <div className="footer-col">
            <p className="footer-head">Main Location</p>
            <p className="footer-text">{practice.city}</p>
            <p className="footer-text footer-small">{legal.goodFaith}</p>
          </div>
        </div>

        <p className="footer-emergency" role="note">
          {legal.emergency}
        </p>

        <div className="footer-bottom">
          <span>
            © {new Date().getFullYear()} {practice.business}
          </span>
          <MoonPhases />
          <button className="footer-top-btn" onClick={() => scrollTo('#home')}>
            Back to top ↑
          </button>
        </div>
      </div>
    </footer>
  )
}
