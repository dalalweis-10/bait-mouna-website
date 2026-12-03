
import { Link } from 'react-router-dom'

export default function ProductCard({ product }) {
  if (!product) return null

  const {
    id,
    name,
    description,
    price,
    currency = '$',
    image,
    available = true,
  } = product

  return (
    <article className="flex h-full flex-col overflow-hidden rounded-(--radius-lg) border border-(--color-border-soft) bg-(--color-surface-warm)">

      {/* صورة البوكس */}
      <Link
        to={`/products/${id}`}
        aria-label={`اكتشف ${name}`}
        className="block overflow-hidden"
      >
        {image ? (
          <img
            src={image}
            alt={name}
            className="aspect-[4/3] w-full object-cover transition-transform duration-300 hover:scale-105"
          />
        ) : (
          <div
            className="aspect-[4/3] w-full bg-(--color-secondary)/40"
            aria-hidden="true"
          />
        )}
      </Link>

      {/* معلومات البوكس */}
      <div className="flex flex-1 flex-col gap-(--space-2) p-(--space-4)">

        <div className="flex items-center justify-between gap-2">
          <h3 className="text-[length:var(--font-label-1)] leading-[1.5]">
            <Link
              to={`/products/${id}`}
              className="transition-colors hover:text-(--color-primary)"
            >
              {name}
            </Link>
          </h3>

          {/* حالة التوفر */}
          <span
            className={`shrink-0 rounded-full px-3 py-1 text-[length:var(--font-caption)] ${
              available
                ? 'bg-(--color-primary)/10 text-(--color-primary)'
                : 'bg-(--color-secondary)/40 text-(--color-text-muted)'
            }`}
          >
            {available ? 'متوفر' : 'غير متوفر'}
          </span>
        </div>

        <p className="flex-1 text-[length:var(--font-caption)] leading-[1.9] text-(--color-text-secondary)">
          {description}
        </p>

        {/* السعر وزر الاكتشاف */}
        <div className="mt-(--space-3) flex items-end justify-between gap-2">
          <Link
            to={`/products/${id}`}
            className="interactive-button rounded-full bg-(--color-primary) px-(--space-4) py-(--space-2) text-[length:var(--font-caption)] text-(--color-on-primary) transition-colors hover:bg-(--color-primary-dark)"
          >
            اكتشف الصناديق
          </Link>

          <div className="text-end">
            <span className="block text-[length:var(--font-caption)] text-(--color-text-muted)">
              السعر
            </span>
            <span className="text-[length:var(--font-label-1)] font-bold text-(--color-primary)">
              {price} {currency}
            </span>
          </div>
        </div>

      </div>
    </article>
  )
}
