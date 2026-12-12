import { useEffect, type ReactNode } from 'react'
import { simplePractice } from '../content'

declare global {
  interface Window {
    spWidgetAutoBind?: () => void
  }
}

function bindWidget() {
  if (window.spWidgetAutoBind) return window.spWidgetAutoBind()
  if (document.querySelector(`script[src="${simplePractice.script}"]`)) return
  const script = document.createElement('script')
  script.src = simplePractice.script
  script.async = true
  document.head.appendChild(script)
}

export default function ContactButton({
  className = 'btn btn-primary',
  onClick,
  children,
}: {
  className?: string
  onClick?: () => void
  children: ReactNode
}) {
  useEffect(bindWidget, [])

  return (
    <a
      href={simplePractice.href}
      target="_blank"
      rel="noopener"
      className={className}
      onClickCapture={onClick}
      data-spwidget-scope-id={simplePractice.scopeId}
      data-spwidget-scope-uri={simplePractice.scopeUri}
      data-spwidget-application-id={simplePractice.applicationId}
      data-spwidget-channel="embedded_widget"
      data-spwidget-type="Contact form"
      data-spwidget-contact=""
      data-spwidget-scope-global=""
      data-spwidget-autobind=""
    >
      {children}
    </a>
  )
}
