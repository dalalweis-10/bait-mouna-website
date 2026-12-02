import { FaStar } from 'react-icons/fa'
import SectionHeading from '../sectionHeading/SectionHeading'

export default function GrandmotherReviews({ title = 'شو قالوا عن اكلات ام العبد؟', reviews = [] }) {
  if (!reviews.length) return null

  return (
    <section className="container pb-(--section-spacing)" aria-labelledby="reviews-title">
      <SectionHeading id="reviews-title" title={title} />

      <ul className="mt-(--space-6) grid grid-cols-1 gap-(--space-6) md:grid-cols-3">
        {reviews.map((review) => {
          const stars = Math.round(Number(review.rating) || 5)
          return (
            <li key={review.id}>
              <article className="flex h-full flex-col gap-(--space-3) rounded-(--radius-lg) border border-(--color-border-soft) bg-(--color-surface-warm) p-(--space-4) shadow-(--shadow-card)">
                <span className="flex" aria-label={`${stars} من 5`}>
                  {[0, 1, 2, 3, 4].map((i) => (
                    <FaStar
                      key={i}
                      size={13}
                      className={i < stars ? 'text-(--color-accent)' : 'text-(--color-divider-warm)'}
                      aria-hidden="true"
                    />
                  ))}
                </span>
                <p className="flex-1 text-[length:var(--font-caption)] leading-[1.9] text-(--color-text-secondary)">
                  {review.text}
                </p>
                <footer className="border-t border-(--color-divider-warm) pt-(--space-3) text-[length:var(--font-label-2)] text-(--color-text-secondary)">
                  {review.author}
                  {review.city ? ` — ${review.city}` : ''}
                </footer>
              </article>
            </li>
          )
        })}
      </ul>
    </section>
  )
}