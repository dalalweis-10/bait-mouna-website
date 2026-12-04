import { Link } from 'react-router-dom'

function ContentCard({ item }) {
  const { name, description, quantityLabel, image } = item
  return (
    <article className="flex h-full items-center gap-(--space-3) rounded-(--radius-lg) border border-(--color-border-soft) bg-(--color-surface-warm) p-(--space-3) shadow-(--shadow-card)">
      <div className="min-w-0 flex-1">
        <h3 className="text-[length:var(--font-label-2)] font-semibold leading-[1.4]">
          {item.to ? (
            <Link to={item.to} className="hover:underline">{name}</Link>
          ) : name}
        </h3>
        <p className="mt-(--space-1) text-[length:var(--font-caption)] leading-[1.8] text-(--color-text-muted)">
          {description}
        </p>
        {quantityLabel && (
          <p className="mt-(--space-1) text-[length:var(--font-caption)] text-(--color-primary)">
            الكمية: {quantityLabel}
          </p>
        )}
      </div>
      {image ? (
        <img src={image} alt={name} className="size-20 shrink-0 rounded-(--radius-md) object-cover" />
      ) : (
        <div className="size-20 shrink-0 rounded-(--radius-md) bg-(--color-secondary)/40" aria-hidden="true" />
      )}
    </article>
  )
}

export default function ProductContents({ items = [], title = 'شو جوّا الصندوق؟' }) {
  if (!items.length) return null

  return (
    <section className="container pt-(--section-spacing)" aria-labelledby="product-contents-title">
      <h2 id="product-contents-title" className="text-[length:var(--font-h4)] leading-[1.4]">
        {title}
      </h2>
      <ul className="mt-(--space-5) grid grid-cols-1 gap-(--space-4) md:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => (
          <li key={item.id}>
            <ContentCard item={item} />
          </li>
        ))}
      </ul>
    </section>
  )
}