import { useEffect, useRef, useState } from 'react'
import { config } from './config'
import { asset } from './asset'
import Intro from './components/Intro'
import Hero from './components/Hero'
import Message from './components/Message'
import Calendar from './components/Calendar'
import Countdown from './components/Countdown'
import Gathering from './components/Gathering'
import Tuyona from './components/Tuyona'
import Rsvp from './components/Rsvp'
import Closing from './components/Closing'
import AudioToggle from './components/AudioToggle'
import Petals from './components/Petals'

export default function App() {
  const [introActive, setIntroActive] = useState(true)
  const [playing, setPlaying] = useState(false)
  const audioRef = useRef<HTMLAudioElement | null>(null)

  // Intro ochiq turganda sahifa scroll qilinmasin
  useEffect(() => {
    document.body.classList.toggle('is-locked', introActive)
    return () => document.body.classList.remove('is-locked')
  }, [introActive])

  // Rangar temasi
  useEffect(() => {
    const root = document.documentElement
    const t = config.theme
    root.style.setProperty('--white', t.white)
    root.style.setProperty('--ivory', t.ivory)
    root.style.setProperty('--ivory-soft', t.ivorySoft)
    root.style.setProperty('--beige', t.beige)
    root.style.setProperty('--gold-soft', t.goldSoft)
    root.style.setProperty('--gold-warm', t.goldWarm)
    root.style.setProperty('--gold-deep', t.goldDeep)
    root.style.setProperty('--ink', t.ink)
  }, [])

  function openInvite() {
    setIntroActive(false)
    const audio = audioRef.current
    if (!audio) return
    // Musiqa faqat foydalanuvchi bosgandan keyin ishga tushadi (brauzer talabi)
    audio.volume = 0.55
    audio.play().then(
      () => setPlaying(true),
      () => setPlaying(false),
    )
  }

  function toggleAudio() {
    const audio = audioRef.current
    if (!audio) return
    if (audio.paused) {
      audio.play().then(
        () => setPlaying(true),
        () => setPlaying(false),
      )
    } else {
      audio.pause()
      setPlaying(false)
    }
  }

  return (
    <>
      <Intro active={introActive} onOpen={openInvite} />

      <main className={`app${introActive ? ' is-intro-active' : ''}`}>
        <Petals />

        <div className="card">
          <span className="corner corner--tl" aria-hidden="true" />
          <span className="corner corner--tr" aria-hidden="true" />
          <span className="corner corner--bl" aria-hidden="true" />
          <span className="corner corner--br" aria-hidden="true" />

          <Hero />
          <Message />
          <Calendar />
          <Countdown />
          <Gathering />
          <Rsvp />
          <Tuyona />
          <Closing />
        </div>
      </main>

      {config.music ? (
        <audio ref={audioRef} src={asset(config.music)} loop preload="auto" />
      ) : null}

      {config.music && !introActive ? (
        <AudioToggle playing={playing} onToggle={toggleAudio} />
      ) : null}
    </>
  )
}
