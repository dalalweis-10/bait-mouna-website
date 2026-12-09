import { Link } from 'react-router-dom'
import { useEffect, useRef, useState } from 'react'
import { FiArrowLeft, FiPause, FiPlay } from 'react-icons/fi'

const formatTime = (seconds) => {
  const s = Math.max(0, Math.floor(seconds))
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`
}

export default function FeaturedGrandma({ grandmother }) {
  const { id, name, bio, image, audioSrc } = grandmother
  const audioRef = useRef(null)
  const [playing, setPlaying] = useState(false)
  const [time, setTime] = useState(0)

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return
    const onTime = () => setTime(audio.currentTime)
    const onEnd = () => {
      setPlaying(false)
      setTime(0)
    }
    audio.addEventListener('timeupdate', onTime)
    audio.addEventListener('ended', onEnd)
    return () => {
      audio.removeEventListener('timeupdate', onTime)
      audio.removeEventListener('ended', onEnd)
    }
  }, [audioSrc])

  const hasAudio = Boolean(audioSrc)

  const togglePlay = () => {
    const audio = audioRef.current
    if (!audio || !hasAudio) return
    if (playing) {
      audio.pause()
      setPlaying(false)
    } else {
      audio.play().then(() => setPlaying(true)).catch(() => setPlaying(false))
    }
  }

  return (
    <section className="container section">
      <div className="rounded-(--radius-xl) border border-(--color-border) bg-(--color-background) p-(--space-4) md:p-(--space-6)">
        <h2 className="mb-(--space-4) text-[length:var(--font-h4)] leading-[1.4]">
          جدة الشهر
        </h2>

        <article className="flex flex-col gap-3 sm:gap-(--space-6) rounded-(--radius-xl) bg-(--color-surface) p-(--space-3) shadow-(--shadow-card) md:flex-row md:items-center md:gap-(--space-10) md:p-(--space-4)">
          {image && (
            <img src={image} alt={name} className="aspect-[4/3] w-full max-sm:max-h-48 sm:aspect-square rounded-(--radius-lg) object-cover md:w-[300px] md:shrink-0 lg:w-[340px]" />
          )}

          <div className="flex-1 md:pe-(--space-6)">
            <h3 className="text-[length:var(--font-h4)] leading-[1.4]">{name}</h3>
            <hr className="my-2 sm:my-(--space-4) border-(--color-border)" />
            <p className="text-[length:var(--font-body-small)] leading-[2] text-(--color-text-secondary)">
              {bio}
            </p>

            <Link to={'/grandmothers/' + id} className="mt-5 mr-auto flex min-h-11 w-fit items-center gap-2 rounded-xl bg-(--color-primary) px-4 py-2 text-sm font-semibold text-(--color-on-primary) transition-colors hover:bg-(--color-primary-dark) focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--color-primary)">
              عرض صفحة الجدة
              <FiArrowLeft size={16} aria-hidden="true" />
            </Link>
            {hasAudio && <button
              type="button"
              onClick={togglePlay}
              disabled={!hasAudio}
              aria-pressed={playing}
              aria-label={playing ? 'إيقاف حكاية الجدة' : 'اسمع حكاية الجدة'}
              className="interactive-button mt-(--space-6) flex h-12 w-full items-center justify-between rounded-(--radius-md) bg-(--color-primary) px-(--space-4) text-[length:var(--font-label-2)] text-(--color-on-primary) hover:bg-(--color-primary-dark) disabled:cursor-not-allowed disabled:opacity-80"
            >
              <span className="flex items-center gap-(--space-2)">
                {playing ? <FiPause size={18} /> : <FiPlay size={18} />}
                اسمع حكاية الجدة
              </span>
              <span className="rounded-full bg-white/25 px-(--space-3) text-[length:var(--font-caption)]">
                {formatTime(time)}
              </span>
            </button>}

            {hasAudio && <audio ref={audioRef} src={audioSrc} preload="none" />}
          </div>
        </article>
      </div>
    </section>
  )
}