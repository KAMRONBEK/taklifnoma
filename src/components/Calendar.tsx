import { config } from '../config'
import Section from './Section'

/** ISO satridan yil/oy/kunni to'g'ridan-to'g'ri oladi (vaqt mintaqasi surilmasligi uchun) */
function weddingParts() {
  const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(config.weddingDateISO)
  if (!m) return { year: 2026, month: 1, day: 1 }
  return { year: Number(m[1]), month: Number(m[2]), day: Number(m[3]) }
}

/** Dushanbadan boshlanadigan oy kalendari */
function buildGrid(year: number, month: number) {
  const first = new Date(Date.UTC(year, month - 1, 1))
  const daysInMonth = new Date(Date.UTC(year, month, 0)).getUTCDate()
  // getUTCDay(): 0 = yakshanba -> dushanbadan boshlash uchun siljitamiz
  const leading = (first.getUTCDay() + 6) % 7

  const cells: (number | null)[] = []
  for (let i = 0; i < leading; i++) cells.push(null)
  for (let d = 1; d <= daysInMonth; d++) cells.push(d)
  while (cells.length % 7 !== 0) cells.push(null)
  return cells
}

export default function Calendar() {
  const { labels } = config
  const { year, month, day } = weddingParts()
  const cells = buildGrid(year, month)
  const monthName = labels.calendarMonths[month - 1]

  return (
    <Section className="calendar" ariaLabel="To'y sanasi">
      <h2 className="calendar__title">
        {monthName}, {year}
      </h2>

      <div className="calendar__card">
        <div className="calendar__grid" role="grid">
          {labels.calendarWeekdays.map((w) => (
            <span className="calendar__weekday" key={w} role="columnheader">
              {w}
            </span>
          ))}
          {cells.map((d, i) => (
            <span
              key={i}
              role="gridcell"
              className={`calendar__day${d === day ? ' is-active' : ''}${d === null ? ' is-empty' : ''}`}
              aria-current={d === day ? 'date' : undefined}
            >
              {d ?? ''}
            </span>
          ))}
        </div>
      </div>

      <p className="calendar__footer">
        {day}-{monthName.toLowerCase()} {year} — {labels.calendarFooterEvent} — {config.time}
      </p>
    </Section>
  )
}
