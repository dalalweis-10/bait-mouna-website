import { Link } from 'react-router-dom'
import { FaHeart, FaRegHeart } from 'react-icons/fa'

const itemsLabel = (n) => {
  if (n === 1) return 'صنف واحد'
  if (n === 2) return 'صنفان'
  if (n >= 3 && n <= 10) return `${n} أصناف`
  return `${n} صنفاً`
}

export default function ProductCard({ product, isFavorite = false, onToggleFavorite, onAddToCart }) {
  if (!product) return null
  const {
    id,
    name,
    description,
    price,
    currency = '$',
    image,
    available = true,
    itemsCount,
    grandmotherName,
  } = product

  return (
    <article className="interactive-card flex h-full flex-col overflow-hidden rounded-(--radius-lg) border border-(--color-border-soft) bg-(--color-surface-warm)">
      <div className="relative">
        <Link to={`/products/${id}`} aria-label={name} className="block">
          {image ? (
            <img src={image} alt={name} className="aspect-[4/3] w-full object-cover" />
          ) : (
            <div className="aspect-[4/3] w-full bg-(--color-secondary)/40" aria-hidden="true" />
          )}
        </Link>

        <button
          type="button"
          onClick={() => onToggleFavorite?.(product)}
          aria-pressed={isFavorite}
          aria-label={isFavorite ? 'إزالة من المفضلة' : 'إضافة إلى المفضلة'}
          className="interactive-button absolute end-(--space-3) top-(--space-3) flex size-9 items-center justify-center rounded-full bg-(--color-surface) text-(--color-accent) shadow-(--shadow-card)"
        >
          {isFavorite ? <FaHeart size={16} /> : <FaRegHeart size={16} />}
        </button>
      </div>

      <div className="flex flex-1 flex-col gap-(--space-3) p-(--space-4)">
        <div className="flex flex-wrap items-center gap-(--space-2)">
          <span className="inline-flex items-center gap-(--space-2) rounded-full bg-(--color-surface-warm-2) px-(--space-3) py-(--space-1) text-[length:var(--font-caption)]">
            <span
              className={`size-2 rounded-full ${available ? 'bg-(--color-primary)' : 'bg-(--color-text-secondary)'}`}
              aria-hidden="true"
            />
            {available ? 'متوفر' : 'غير متوفر'}
          </span>
          {itemsCount != null && (
            <span className="text-[length:var(--font-caption)] text-(--color-text-muted)">
              {itemsLabel(itemsCount)}
            </span>
          )}
        </div>

        <h3 className="text-[length:var(--font-label-1)] leading-[1.4]">
          <Link to={`/products/${id}`} className="hover:text-(--color-accent)">
            {name}
          </Link>
        </h3>

        {grandmotherName && (
          <p className="flex items-center gap-(--space-2) text-[length:var(--font-caption)] text-(--color-text-muted)">
            
            تحضير الجدة {grandmotherName}
          </p>
        )}

        <p className="flex-1 text-[length:var(--font-caption)] leading-[1.9]">{description}</p>

        <div className="mt-(--space-2) flex items-center justify-between gap-(--space-3)">
          <span className="text-[length:var(--font-label-1)] font-bold text-(--color-primary)">
            {price} {currency}
          </span>
          <button
            type="button"
            onClick={() => onAddToCart?.(product)}
            disabled={!available}
            className="interactive-button inline-flex items-center gap-(--space-2) rounded-full bg-(--color-primary) px-(--space-4) py-(--space-2) text-[length:var(--font-caption)] text-(--color-on-primary) hover:bg-(--color-primary-dark) disabled:cursor-not-allowed disabled:opacity-60"
          >
           
    أكتشف البوكس
          </button>
        </div>
      </div>
    </article>
  )
}