import { useEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'
import './IntroSplash.css'

const seenKey = 'namliya_intro_seen'
const recording = import.meta.env.BASE_URL + 'namliya-nokia-piano.ogg'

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
            <svg className="namliya-exact-logo" viewBox="0 0 340 180" aria-hidden="true">
              <g className="namliya-exact-logo__ink">
                <path pathLength="1"
                  d="M241 26 L264 29 L270 35 L279 31 L292 35 L298 29 L322 27 L322 38 Q318 43 311 40 Q312 49 319 58 L335 71 Q340 76 340 82 V159 Q340 173 320 177 H241 Q221 177 221 151 L222 80 Q222 74 226 71 L244 56 Q250 47 250 41 L244 41 Q238 39 241 26Z" />
                <path className="namliya-exact-logo__lid" pathLength="1"
                  d="M274 1 Q301 -2 312 10 Q322 18 321 25 L300 28 L294 23 L283 27 L269 23 L265 28 L242 25 Q248 2 274 1Z" />
                <path className="namliya-exact-logo__detail" pathLength="1"
                  d="M248 150 V108 A33 24 0 0 1 314 108 V150 H248 M248 110 H314 M248 128 H314 M281 110 V150 M257 150 V162 H250 V150 M305 150 V162 H311 V150" />
                <path className="namliya-exact-logo__word" pathLength="1"
                  d="M185 109 Q188 128 176 143 Q161 152 147 132 Q130 154 106 136 Q95 156 76 143 Q62 155 29 146 Q17 146 6 163 Q0 168 2 154 Q9 135 41 119 Q53 115 53 126 Q68 134 84 115 Q89 135 98 128 Q106 126 105 93 Q105 58 114 59 Q120 59 120 77 V119 Q124 127 135 123 L157 101 Q167 99 171 122Z" />
                <path className="namliya-exact-logo__dots" pathLength="1"
                  d="M174 79 Q187 83 186 97 Q175 93 174 79Z M18 93 Q34 95 35 111 Q20 109 18 93Z M0 93 Q14 94 18 110 Q2 110 0 93Z M61 161 Q77 165 77 179 Q63 177 61 161Z M79 161 Q94 164 96 177 Q86 181 79 161Z" />
              </g>
              <image className="namliya-exact-logo__color"
                href={import.meta.env.BASE_URL + 'namlia-header-logo.png'} width="340" height="180" />
            </svg>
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
