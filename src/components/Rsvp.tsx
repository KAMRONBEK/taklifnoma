import { config } from '../config'
import Section from './Section'

/** Tashrifni tasdiqlash */
export default function Rsvp() {
  const rsvp = config.rsvp
  if (!rsvp) return null

  return (
    <Section className="rsvp" ariaLabel={rsvp.title}>
      <h2 className="rsvp__title">{rsvp.title}</h2>
      <p className="rsvp__description">{rsvp.description}</p>

      <a className="button" href={rsvp.link} target="_blank" rel="noreferrer noopener">
        {rsvp.buttonLabel}
      </a>

      <a className="rsvp__phone" href={rsvp.phoneLink}>
        {rsvp.phoneLabel}
      </a>
    </Section>
  )
}
