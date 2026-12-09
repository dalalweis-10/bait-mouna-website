import { useState } from 'react'
import { Link } from 'react-router-dom'
import { FiArrowLeft, FiUser } from 'react-icons/fi'
import { FaStar } from 'react-icons/fa'

const avatarClass = 'aspect-[4/5] w-full rounded-t-[calc(50cqw_-_var(--space-3))] rounded-b-(--radius-lg) object-cover'

function GrandmotherAvatar({ image }) {
  const [failed, setFailed] = useState(false)

  if (!image || failed) {
    return (
      <div
        aria-hidden="true"
        className={`${avatarClass} grid place-items-center bg-(--color-background-alt) text-(--color-primary)`}
      >
        <FiUser size={48} aria-hidden="true" />
      </div>
    )
  }

  return (
    <img
      src={image}
      alt=""
      loading="lazy"
      onError={() => setFailed(true)}
      className={avatarClass}
    />
  )
}

export default function GrandmotherCard({ grandmother }) {
  if (!grandmother) return null
  const { id, name, bio, image } = grandmother
  const demoRatings = ['4.8', '4.9', '4.7', '4.9', '4.8']
  const rating = demoRatings[(Number(id) || 0) % demoRatings.length] ?? '4.8'

  return (
    <article className="max-sm:p-2! max-sm:[&_h3]:text-sm! max-sm:[&_p]:text-xs! max-sm:[&_a]:min-h-11 max-sm:[&_a]:px-2! interactive-card flex h-full w-full flex-col rounded-t-[50cqw] rounded-b-(--radius-xl) border border-(--color-border-soft) bg-(--color-surface-warm) p-(--space-3)">
      <div className="relative">
        <GrandmotherAvatar key={image} image={image} />
        {(
          <span className="absolute end-(--space-3) bottom-(--space-3) flex items-center gap-(--space-1) rounded-full bg-(--color-surface) px-(--space-2) py-(--space-1) text-[length:var(--font-caption)] text-(--color-text-primary) shadow-(--shadow-card)">
            {rating} / 5
            <FaStar size={11} className="text-(--color-accent)" aria-hidden="true" />
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col items-center gap-2 px-(--space-2) pt-3 pb-2 text-center">
        <h3 className="text-[length:var(--font-label-1)] leading-[1.4]">{name}</h3>
        <p className="flex-1 text-[length:var(--font-caption)] leading-[1.9] text-(--color-text-muted)">
          {bio}
        </p>
        <Link
          to={`/grandmothers/${id}`}
          className="interactive-button flex h-9 items-center justify-center gap-(--space-2) rounded-full bg-(--color-primary) px-(--space-6) text-[length:var(--font-label-2)] text-(--color-on-primary) hover:bg-(--color-primary-dark)"
        >
        مطبخ الجدة
          <FiArrowLeft size={14} aria-hidden="true" />
        </Link>
      </div>
    </article>
  )
}