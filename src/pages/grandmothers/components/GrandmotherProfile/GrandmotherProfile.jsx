import { FaStar } from 'react-icons/fa'
import GrandmotherStory from '../GrandmotherStory/GrandmotherStory'

const archClass =
  'aspect-[4/5] w-[160px] shrink-0 rounded-t-[80px] rounded-b-(--radius-lg) object-cover md:w-[240px] md:rounded-t-[120px]'

export default function GrandmotherProfile({ grandmother }) {
  if (!grandmother) return null
  const { name, origin, image, rating, reviewsCount, story } = grandmother
  const filledStars = Math.round(Number(rating) || 0)

  return (
    <section className="container section">
      <article className="flex flex-col items-center gap-(--space-6) rounded-(--radius-xl) border border-(--color-border-soft) bg-(--color-surface-warm) p-(--space-4) shadow-(--shadow-card) sm:flex-row sm:items-center sm:gap-(--space-8) md:p-(--space-6)">
        {image ? (
          <img src={image} alt={name} className={archClass} />
        ) : (
          <div className={`${archClass} bg-(--color-secondary)/40`} aria-hidden="true" />
        )}

        <div className="min-w-0 flex-1 text-center sm:text-start">
          {origin && (
            <span className="inline-flex items-center gap-(--space-2) rounded-full bg-(--color-primary) px-(--space-3) py-(--space-1) text-[length:var(--font-caption)] text-(--color-on-primary)">
              <span className="size-1.5 rounded-full bg-(--color-on-primary)" aria-hidden="true" />
              {origin}
            </span>
          )}

          <h1 className="mt-(--space-3) text-[length:var(--font-h3-alt)] leading-[1.4]">{name}</h1>

          <div className="text-start">
            <GrandmotherStory story={story} />
          </div>

          {rating != null && (
            <div className="mt-(--space-4) inline-flex items-center gap-(--space-2) rounded-(--radius-md) border border-(--color-border-soft) bg-(--color-surface) px-(--space-3) py-(--space-1) text-[length:var(--font-caption)]">
              <span className="flex" aria-hidden="true">
                {[0, 1, 2, 3, 4].map((i) => (
                  <FaStar
                    key={i}
                    size={13}
                    className={i < filledStars ? 'text-(--color-accent)' : 'text-(--color-divider-warm)'}
                  />
                ))}
              </span>
              <strong>{Number(rating).toFixed(1)}</strong>
              {reviewsCount != null && (
                <span className="text-(--color-text-muted)">({reviewsCount} تقييم)</span>
              )}
            </div>
          )}
        </div>
      </article>
    </section>
  )
}