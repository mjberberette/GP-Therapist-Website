import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { practice } from '../content'
import ContactButton from './ContactButton'
import { ArrowIcon, PhoneIcon } from './Icons'
import './MobileDock.css'

export default function MobileDock() {
  const [show, setShow] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      const nearBottom = window.innerHeight + window.scrollY > document.body.scrollHeight - 600
      const story = document.querySelector<HTMLElement>('.story')
      const pastStory = story ? story.offsetTop + story.offsetHeight - window.innerHeight * 0.5 : window.innerHeight * 0.8
      setShow(window.scrollY > pastStory && !nearBottom)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="dock"
          initial={{ y: 120, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 120, opacity: 0 }}
          transition={{ type: 'spring', stiffness: 260, damping: 28 }}
        >
          <ContactButton className="dock-contact">
            <span>Contact me</span>
            <ArrowIcon size={13} />
          </ContactButton>
          <a href={practice.phoneHref} className="dock-call" aria-label={`Call ${practice.phone}`}>
            <PhoneIcon size={17} />
            <span>Call</span>
          </a>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
