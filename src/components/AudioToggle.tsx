import { config } from '../config'

type Props = {
  playing: boolean
  onToggle: () => void
}

/** Musiqa tugmasi (o'ng pastda suzib turadi) */
export default function AudioToggle({ playing, onToggle }: Props) {
  const { labels } = config
  const title = playing ? labels.audioOn : labels.audioOff

  return (
    <button
      type="button"
      className={`audio-toggle${playing ? ' is-on' : ''}`}
      onClick={onToggle}
      aria-label={title}
      title={title}
    >
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path
          d="M4 9v6h4l5 4V5L8 9H4Z"
          fill="currentColor"
        />
        {playing ? (
          <>
            <path d="M16 8.5a5 5 0 0 1 0 7" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            <path d="M18.5 6a8.5 8.5 0 0 1 0 12" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          </>
        ) : (
          <path d="M16.5 9.5l5 5m0-5l-5 5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        )}
      </svg>
    </button>
  )
}
