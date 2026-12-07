import { Link } from 'react-router-dom'
import { FiEdit2 } from 'react-icons/fi'

const itemsLabel = (n) => {
  if (n === 1) return 'صنف واحد'
  if (n === 2) return 'صنفان'
  if (n >= 3 && n <= 10) return `${n} أصناف`
  return `${n} صنفاً`
}

function RelatedCard({ product }) {
  const { id, name, description, price, currency = 'SYP', image, itemsCount, grandmotherName } = product
  return (
    <article className="interactive-card flex h-full flex-col overflow-hidden rounded-(--radius-lg) border border-(--color-border-soft) bg-(--color-surface-warm)">
      <Link to={`/products/${id}`} aria-label={name} className="block">
        {image ? (
          <img src={image} alt={name} className="aspect-[4/3] w-full object-cover" />
        ) : (
          <div className="aspect-[4/3] w-full bg-(--color-secondary)/40" aria-hidden="true" />
        )}
      </Link>

      <div className="flex flex-1 flex-col gap-(--space-2) p-(--space-4)">
        <div className="flex flex-wrap items-center justify-between gap-(--space-2) text-[length:var(--font-caption)] text-(--color-text-muted)">
          {grandmotherName && (
            <span className="flex items-center gap-(--space-1)">
              <FiEdit2 size={12} aria-hidden="true" />
              تحضير الجدة {grandmotherName}
            </span>
          )}
          {itemsCount != null && (
            <span className="rounded-full bg-(--color-surface-warm-2) px-(--space-2) py-0.5">
              {itemsLabel(itemsCount)}
            </span>
          )}
        </div>

        <h3 className="text-[length:var(--font-label-1)] leading-[1.4]">{name}</h3>
        <p className="flex-1 text-[length:var(--font-caption)] leading-[1.9]">{description}</p>

        <div className="mt-(--space-3) flex items-end justify-between gap-(--space-3)">
          <div>
            <span className="block text-[length:var(--font-caption)] text-(--color-text-muted)">السعر</span>
            <span className="text-[length:var(--font-label-1)] font-bold text-(--color-primary)">
              {price} {currency}
            </span>
          </div>
          <Link
            to={`/products/${id}`}
            className="interactive-button rounded-(--radius-md) bg-(--color-primary) px-(--space-4) py-(--space-2) text-[length:var(--font-caption)] text-(--color-on-primary) hover:bg-(--color-primary-dark)"
          >
            اكتشف الصندوق
          </Link>
        </div>
      </div>
    </article>
  )
}

export default function RelatedProducts({ title, products = [] }) {
  if (!products.length) return null

  return (
    <section className="container py-(--section-spacing)" aria-labelledby="related-products-title">
      <h2 id="related-products-title" className="text-[length:var(--font-h4)] leading-[1.4]">
        {title}
      </h2>
      <ul className="mt-(--space-5) grid grid-cols-1 gap-(--space-6) sm:grid-cols-2 lg:grid-cols-3">
        {products.map((product) => (
          <li key={product.id}>
            <RelatedCard product={product} />
          </li>
        ))}
      </ul>
    </section>
  )
}