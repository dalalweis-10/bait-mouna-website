import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { FiArrowLeft, FiChevronLeft, FiClock, FiPause, FiPlay } from 'react-icons/fi'
import { FaStar } from 'react-icons/fa'

// TODO (أنت): ضع مسارات صور الجدات الصحيحة
import aminaImage from '../../../../assets/Container.png'
import fatimaImage from '../../../../assets/Container (1).png'
import widadImage from '../../../../assets/Background+Border.png'

const DEFAULT_GRANDMOTHERS = [
  {
    id: 'amina',
    name: 'الجدة أمينة',
    rating: 4.9,
    reviewsCount: 128,
    yearsExperience: 35,
    bio: 'خبرة 35 سنة في تحضير المونة والمكدوس البلدي بزيت الزيتون البكر ووصفات الأجداد الأصيلة.',
    image: aminaImage,
    audioSrc: '', // TODO (API لاحقاً)
    durationLabel: '0:42',
  },
  {
    id: 'fatima',
    name: 'الجدة فاطمة',
    rating: 4.8,
    reviewsCount: 96,
    yearsExperience: 28,
    bio: 'خبرة 28 سنة في إعداد الأكلات الشامية التقليدية بنفس دافئ ولمتها تذكر بلمة العائلة.',
    image: fatimaImage,
    audioSrc: '',
    durationLabel: '0:38',
  },
  {
    id: 'widad',
    name: 'الجدة وداد',
    rating: 5.0,
    reviewsCount: 142,
    yearsExperience: 40,
    bio: 'خبرة 40 سنة في تحضير العربيات الموسمية الفاخرة والأكلات البيتية بخطوات متوارثة.',
    image: widadImage,
    audioSrc: '',
    durationLabel: '0:46',
  },
]

function StoryButton({ audioSrc, durationLabel }) {
  const audioRef = useRef(null)
  const [playing, setPlaying] = useState(false)
  const hasAudio = Boolean(audioSrc)

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return
    const onEnd = () => setPlaying(false)
    audio.addEventListener('ended', onEnd)
    return () => audio.removeEventListener('ended', onEnd)
  }, [audioSrc])

  const toggle = () => {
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
    <>
      <button
        type="button"
        onClick={toggle}
        disabled={!hasAudio}
        aria-pressed={playing}
        className="interactive-button flex h-10 w-full items-center justify-between rounded-(--radius-md) border border-(--color-audio-border)bg-(--color-surface-warm-2) px-(--space-3) text-[length:var(--font-caption)] text-(--color-text-primary) disabled:cursor-not-allowed disabled:opacity-80"
      >
        <span className="flex items-center gap-(--space-2)">
          {playing ? <FiPause size={14} /> : <FiPlay size={14} />}
          اسمع حكايتها
        </span>
        <span>{durationLabel}</span>
      </button>
      {hasAudio && <audio ref={audioRef} src={audioSrc} preload="none" />}
    </>
  )
}

export default function GrandmasSection({ grandmothers = DEFAULT_GRANDMOTHERS }) {
  if (!grandmothers.length) return null

  return (
    <section className="container section">
      <div className="rounded-(--radius-xl) bg-(--color-surface-warm) p-(--space-4) shadow-(--shadow-card) md:p-(--space-6)">
        <header className="mb-(--space-6) flex flex-wrap items-center justify-between gap-(--space-3) border-b border-(--color-border) pb-(--space-4)">
          <h2 className="text-[length:var(--font-h4)] leading-[1.4]">جداتنا الأكثر شهرة</h2>
          <Link
            to="/grandmothers"
            className="flex items-center gap-(--space-1) text-[length:var(--font-label-2)] text-(--color-accent) hover:underline"
          >
            تصفّح جميع الجدات
            <FiChevronLeft size={18} />
          </Link>
        </header>

        <ul className="grid grid-cols-1 gap-(--space-6) md:grid-cols-2 lg:grid-cols-3">
          {grandmothers.map((g) => (
            <li key={g.id}>
              <article className="interactive-card flex h-full flex-col gap-(--space-3) rounded-(--radius-lg) border border-(--color-border) bg-(--color-surface) p-(--space-3)">
                <img
                  src={g.image}
                  alt={g.name}
                  className="aspect-[4/3] w-full rounded-(--radius-md) object-cover"
                />
                <h3 className="text-[length:var(--font-label-1)] leading-[1.4]">{g.name}</h3>

                <div className="flex flex-wrap items-center gap-(--space-3) text-[length:var(--font-caption)]">
                  <span className="flex items-center gap-(--space-1) rounded-full bg-(--color-background-surface-warm) border border-(--color-divider-warm) px-(--space-3) py-(--space-1)">
                    <FiClock size={13} />
                    {g.yearsExperience} سنة خبرة
                  </span>
                  <span className="flex items-center gap-(--space-1) text-(--color-text-secondary)">
                    <FaStar size={13} className="text-(--color-accent)" />
                    <strong className="text-(--color-text-primary)">{g.rating.toFixed(1)}</strong>
                    ({g.reviewsCount} تقييم)
                  </span>
                </div>

                <p className="flex-1 text-[length:var(--font-caption)] leading-[1.9]">{g.bio}</p>

                <StoryButton audioSrc={g.audioSrc} durationLabel={g.durationLabel} />

                <Link
                  to={`/grandmothers/${g.id}`}
                  className="interactive-button flex h-11 items-center justify-center gap-(--space-2) rounded-(--radius-md) bg-(--color-primary) text-[length:var(--font-label-2)] text-(--color-on-primary) hover:bg-(--color-primary-dark)"
                >
                  تصفّح أكلاتها
                  <FiArrowLeft size={16} />
                </Link>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}