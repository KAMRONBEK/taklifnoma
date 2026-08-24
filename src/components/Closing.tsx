import { config } from '../config'
import Section from './Section'

/** Imzo va yakuniy so'z */
export default function Closing() {
  return (
    <Section className="closing" ariaLabel="Imzo">
      <span className="ornament" aria-hidden="true" />
      <p className="closing__signature">{config.signature}</p>
      <p className="closing__subtext">{config.signatureSubtext}</p>
    </Section>
  )
}
