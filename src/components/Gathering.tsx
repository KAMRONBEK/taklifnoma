import { config } from '../config'
import Section from './Section'

/** Marosim manzili va xaritaga havola */
export default function Gathering() {
  const { labels } = config

  return (
    <Section className="gathering" ariaLabel={labels.gatheringLabel}>
      <p className="gathering__lead">{labels.gatheringLabel}</p>

      <h2 className="gathering__venue">{config.venue}</h2>
      <p className="gathering__city">{config.city}</p>

      <p className="gathering__time">
        <span className="gathering__time-small">soat</span> {config.time}
      </p>

      <address className="gathering__address">
        {config.addressLines.map((line, i) => (
          <span key={i}>{line}</span>
        ))}
      </address>

      <a
        className="button"
        href={config.mapLink}
        target="_blank"
        rel="noreferrer noopener"
      >
        <svg viewBox="0 0 24 24" aria-hidden="true" className="button__icon">
          <path
            d="M12 2a7 7 0 0 0-7 7c0 5.25 7 13 7 13s7-7.75 7-13a7 7 0 0 0-7-7Zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5Z"
            fill="currentColor"
          />
        </svg>
        {labels.gatheringMapButton}
      </a>
    </Section>
  )
}
