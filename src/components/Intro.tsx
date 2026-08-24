import { config } from '../config'
import { asset } from '../asset'

type Props = {
  active: boolean
  onOpen: () => void
}

/** Sahifa ochilishidagi monogramma ekrani */
export default function Intro({ active, onOpen }: Props) {
  const { labels, initials } = config

  return (
    <div className={`intro${active ? '' : ' is-hidden'}`} aria-hidden={!active}>
      <div className="intro__clouds" aria-hidden="true">
        <span className="intro__cloud intro__cloud--a" />
        <span className="intro__cloud intro__cloud--b" />
        <span className="intro__cloud intro__cloud--c" />
      </div>

      <div className="intro__inner">
        <p className="intro__kicker">{labels.introKicker}</p>

        {config.silhouette ? (
          <img
            className="intro__couple"
            src={asset(config.silhouette)}
            alt=""
            aria-hidden="true"
          />
        ) : null}

        <div className="intro__monogram" aria-hidden="true">
          <span className="intro__letter">{initials[0]}</span>
          <span className="intro__amp">&</span>
          <span className="intro__letter">{initials[1]}</span>
        </div>

        <p className="intro__names">
          {config.groom} <span className="intro__names-amp">&</span> {config.bride}
        </p>
        <p className="intro__date">{config.weddingDateText}</p>

        <button type="button" className="intro__button" onClick={onOpen}>
          {labels.introButton}
        </button>
      </div>
    </div>
  )
}
