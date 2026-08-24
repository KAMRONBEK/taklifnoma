import { config } from '../config'
import Section from './Section'

/** Taklif matni */
export default function Message() {
  return (
    <Section className="message" ariaLabel="Taklif matni">
      <span className="ornament" aria-hidden="true" />
      <div className="message__body">
        {config.message.map((line, i) => (
          <p className="message__line" key={i}>
            {line}
          </p>
        ))}
      </div>
      <span className="ornament ornament--flip" aria-hidden="true" />
    </Section>
  )
}
