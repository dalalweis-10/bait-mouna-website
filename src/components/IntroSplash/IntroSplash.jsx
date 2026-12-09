import { useEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'
import './IntroSplash.css'

const seenKey = 'namliya_intro_seen'
const recording = null

export default function IntroSplash() {
  const { key, state } = useLocation()
  const entryKey = state?.showNamliyaIntro ? seenKey + ':login:' + key : seenKey
  return <IntroSplashScreen key={entryKey} entryKey={entryKey} />
}

function IntroSplashScreen({ entryKey }) {
  const [phase, setPhase] = useState(() => {
    try {
      return sessionStorage.getItem(entryKey) ? 'done' : 'starting'
    } catch {
      return 'starting'
    }
  })
  const dialogRef = useRef(null)
  const audioRef = useRef(null)
  const visible = phase !== 'done'

  useEffect(() => {
    if (!visible) return
    const dialog = dialogRef.current
    const audio = audioRef.current
    const overflow = document.body.style.overflow
    if (audioRef.current) audioRef.current.playbackRate = 1.95
    dialog.showModal()
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const logoHoldTimer = window.setTimeout(
      () => setPhase((current) => current === 'done' ? current : 'opening'),
      reducedMotion ? 1800 : 3300
    )
    if (audio) void audio.play().catch(() => {})
    document.body.style.overflow = 'hidden'
    try {
      sessionStorage.setItem(entryKey, 'seen')
    } catch {
      // The intro still works when storage is disabled.
    }
    return () => {
      window.clearTimeout(logoHoldTimer)
      audio?.pause()
      dialog.close()
      document.body.style.overflow = overflow
    }
  }, [visible, entryKey])

  useEffect(() => {
    if (phase === 'starting') {
      const timer = window.setTimeout(() => setPhase('opening'), 6000)
      return () => window.clearTimeout(timer)
    }
    if (phase === 'opening') {
      audioRef.current?.pause()
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      const timer = window.setTimeout(() => setPhase('done'), reduced ? 0 : 800)
      return () => window.clearTimeout(timer)
    }
  }, [phase])

  if (!visible) return null


  return (
    <dialog ref={dialogRef}
      onClick={() => {
        const audio = audioRef.current
        if (phase === 'opening' || !audio?.paused || audio.currentTime > 0) return
        void audio.play().catch((error) => {
          console.warn('Intro tone playback:', error.name, error.message)
        })
      }} className="namliya-intro" data-phase={phase}
      dir="rtl" aria-labelledby="namliya-intro-title"
      onCancel={(event) => {
        event.preventDefault()
        setPhase('opening')
      }}>
      <div className="namliya-intro__leaves" aria-hidden="true"><i /><i /><i /><i /></div>

      <div className="namliya-intro__content">
        <div className="namliya-intro__emblem">
          <h1 id="namliya-intro-title" aria-label="&#1606;&#1605;&#1604;&#1610;&#1577;">
            <img
              className="namliya-exact-logo"
              src={import.meta.env.BASE_URL + 'namliya-wordmark.png'}
              width={467}
              height={302}
              alt=""
            />
          </h1>
        </div>




        <div className="namliya-intro__waves" aria-hidden="true"><i /><i /><i /><i /><i /></div>

        <div className="namliya-intro__greeting" aria-live="polite">
          {(phase === 'starting' || phase === 'playing' || phase === 'opening') && (
            <>
              <p>أهلين يا ولادي، نوّرتوا البيت</p>
              <p>تفضّلوا، من مونة بيتنا لبيتكن</p>
            </>
          )}
        </div>

      </div>

      {entryKey !== seenKey && recording && (
        <audio ref={audioRef} src={recording} preload="auto"
          onPlaying={() => setPhase((current) => current === 'starting' ? 'playing' : current)}
          onError={() => setPhase((current) => current === 'playing' ? 'starting' : current)}
/>
      )}
    </dialog>
  )
}
