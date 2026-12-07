import { FaStar } from 'react-icons/fa'

export default function ProductReviews({ rating, reviewsCount, reviews = [], title = 'شو قالوا عن الصندوق؟' }) {
  if (!reviews.length) return null

  return (
    <section className="container pt-(--section-spacing)" aria-labelledby="product-reviews-title">
      <header className="flex flex-wrap items-end justify-between gap-(--space-2)">
        <h2 id="product-reviews-title" className="text-[length:var(--font-h4)] leading-[1.4]">
          {title}
        </h2>
        {rating != null && (
          <p className="text-[length:var(--font-caption)] text-(--color-text-muted)">
            تقييم عام {Number(rating).toFixed(1)} من 5
            {reviewsCount != null && ` (${reviewsCount} تقييماً)`}
          </p>
        )}
      </header>

      <ul className="mt-(--space-5) grid grid-cols-1 gap-(--space-4) md:grid-cols-3">
        {reviews.map((review) => {
          const stars = Math.round(Number(review.rating) || 5)
          return (
            <li key={review.id}>
              <article className="flex h-full flex-col gap-(--space-3) rounded-(--radius-lg) border border-(--color-border-soft) bg-(--color-surface-warm) p-(--space-4) shadow-(--shadow-card)">
                <span className="flex" role="img" aria-label={`${stars} من 5`}>
                  {[0, 1, 2, 3, 4].map((i) => (
                    <FaStar
                      key={i}
                      size={13}
                      className={i < stars ? 'text-(--color-accent)' : 'text-(--color-divider-warm)'}
                      aria-hidden="true"
                    />
                  ))}
                </span>
                <blockquote className="flex-1 text-[length:var(--font-caption)] leading-[1.9] text-(--color-text-secondary)">
                  «{review.text}»
                </blockquote>
                <footer className="border-t border-(--color-divider-warm) pt-(--space-2) text-[length:var(--font-caption)] text-(--color-text-muted)">
                  {review.author}
                </footer>
              </article>
            </li>
          )
        })}
      </ul>
    </section>
  )
}