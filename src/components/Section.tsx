import type { ReactNode } from 'react'
import { useReveal } from '../useReveal'

type Props = {
  className?: string
  ariaLabel?: string
  children: ReactNode
}

/** Scroll bo'yicha ochiladigan bo'lim */
export default function Section({ className = '', ariaLabel, children }: Props) {
  const reveal = useReveal<HTMLElement>()
  return (
    <section
      ref={reveal.ref}
      aria-label={ariaLabel}
      className={`section ${className} ${reveal.className}`.trim()}
    >
      {children}
    </section>
  )
}
