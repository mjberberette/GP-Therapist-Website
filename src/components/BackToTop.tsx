import { useEffect, useState } from 'react'
import { useScrollTo } from '../lib/smooth'
import { RoseIcon } from './Icons'
import './BackToTop.css'

const RING = 'Back to top  ·  Back to top  ·  '

export default function BackToTop() {
  const [show, setShow] = useState(false)
  const scrollTo = useScrollTo()

  useEffect(() => {
    const onScroll = () => {
      const story = document.querySelector<HTMLElement>('.story')
      const after = story?.nextElementSibling as HTMLElement | null
      const anchor = after ?? story
      const revealAt = anchor
        ? anchor.offsetTop + anchor.offsetHeight - window.innerHeight * 0.15
        : window.innerHeight * 1.4
      const atEnd = window.scrollY + window.innerHeight > document.documentElement.scrollHeight - 160
      setShow(window.scrollY > revealAt && !atEnd)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  return (
    <button
      type="button"
      className={`to-top${show ? ' is-visible' : ''}`}
      aria-label="Back to top"
      tabIndex={show ? 0 : -1}
      onClick={() => scrollTo('#home')}
    >
      <svg className="to-top-frame" viewBox="0 0 100 100" aria-hidden="true">
        <circle cx="50" cy="50" r="48" />
        <circle cx="50" cy="50" r="30.5" />
      </svg>
      <svg className="to-top-ring" viewBox="0 0 100 100" aria-hidden="true">
        <defs>
          <path id="to-top-circle" d="M50,50 m-38,0 a38,38 0 1,1 76,0 a38,38 0 1,1 -76,0" />
        </defs>
        <text>
          <textPath href="#to-top-circle" textLength="238">
            {RING}
          </textPath>
        </text>
      </svg>
      <RoseIcon size={28} className="to-top-rose" />
    </button>
  )
}
