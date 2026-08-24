import { config } from '../config'
import { asset } from '../asset'

/** Bosh rasm va juftlik ismi */
export default function Hero() {
  const { labels } = config

  return (
    <header className="hero">
      <p className="hero__kicker">{labels.heroKicker}</p>

      <div className="hero__frame">
        <span className="corner corner--tl" aria-hidden="true" />
        <span className="corner corner--tr" aria-hidden="true" />
        <span className="corner corner--bl" aria-hidden="true" />
        <span className="corner corner--br" aria-hidden="true" />
        <img
          className="hero__photo"
          src={asset(config.coverImage)}
          alt={`${config.groom} va ${config.bride}`}
          loading="eager"
        />
      </div>

      <h1 className="hero__names">
        <span>{config.groom}</span>
        <span className="hero__amp">&</span>
        <span>{config.bride}</span>
      </h1>

      <p className="hero__date">
        {config.weddingDateText}
        <span className="hero__dot" aria-hidden="true">•</span>
        {config.time}
      </p>

      <div className="scroll-cue" aria-hidden="true">
        <span>{labels.scrollCue[0]}</span>
        <span>{labels.scrollCue[1]}</span>
        <span className="scroll-cue__arrow" />
      </div>
    </header>
  )
}
