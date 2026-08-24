import { useEffect, useState } from 'react'
import { config } from '../config'
import Section from './Section'

function remaining(iso: string) {
  const total = Math.max(Date.parse(iso) - Date.now(), 0)
  const s = Math.floor(total / 1000)
  return {
    days: Math.floor(s / 86400),
    hours: Math.floor((s % 86400) / 3600),
    minutes: Math.floor((s % 3600) / 60),
    seconds: s % 60,
  }
}

const pad = (n: number) => String(n).padStart(2, '0')

/** KUN / SOAT / DAQIQA / SONIYA taymeri */
export default function Countdown() {
  const { labels } = config
  const [left, setLeft] = useState(() => remaining(config.weddingDateISO))

  useEffect(() => {
    const id = window.setInterval(() => setLeft(remaining(config.weddingDateISO)), 1000)
    return () => window.clearInterval(id)
  }, [])

  const values = [left.days, left.hours, left.minutes, left.seconds]

  return (
    <Section className="countdown" ariaLabel="To'y boshlanishigacha qolgan vaqt">
      <h2 className="countdown__title">
        <span>{labels.countdownTitle[0]}</span>
        <span>{labels.countdownTitle[1]}</span>
      </h2>

      <div className="countdown__grid" aria-live="polite">
        {values.map((v, i) => (
          <div className="countdown__item" key={labels.countdownItems[i]}>
            <span className="countdown__value">{i === 0 ? v : pad(v)}</span>
            <span className="countdown__label">{labels.countdownItems[i]}</span>
          </div>
        ))}
      </div>
    </Section>
  )
}
