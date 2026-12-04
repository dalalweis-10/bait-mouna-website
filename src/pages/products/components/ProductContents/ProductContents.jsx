import { useState } from 'react'
import { FiChevronDown } from 'react-icons/fi'
import useItemDetails from '../../../../hooks/useItemDetails'

function RecipePreview({ itemId }) {
  const { data: item, isLoading, isError, refetch } = useItemDetails(itemId)

  if (isLoading) return <p role="status">جارٍ تحميل الوصفة…</p>

  if (isError) {
    return (
      <>
        <p role="alert">تعذّر تحميل الوصفة.</p>
        <button
          type="button"
          onClick={() => refetch()}
          className="mt-2 text-(--color-primary) underline"
        >
          إعادة المحاولة
        </button>
      </>
    )
  }

  return (
    <p className="whitespace-pre-line text-sm leading-relaxed">
      {item?.recipe?.trim() || 'الوصفة غير متاحة حاليًا.'}
    </p>
  )
}

function ContentCard({ item }) {
  const [isOpen, setIsOpen] = useState(false)
  const { id, name, description, quantityLabel, image } = item

  return (
    <details
      onToggle={(event) => setIsOpen(event.currentTarget.open)}
      className="rounded-(--radius-lg) border border-(--color-border-soft) bg-(--color-surface-warm) shadow-(--shadow-card)"
    >
      <summary className="flex cursor-pointer list-none items-center gap-(--space-3) rounded-(--radius-lg) p-(--space-3) focus-visible:outline-2 focus-visible:outline-(--color-primary) [&::-webkit-details-marker]:hidden">
        <span className="min-w-0 flex-1">
          <span className="block text-[length:var(--font-label-2)] font-semibold leading-[1.4]">
            {name}
          </span>
          {description && (
            <span className="mt-1 block text-sm text-(--color-text-muted)">
              {description}
            </span>
          )}
          {quantityLabel && (
            <span className="mt-1 block text-sm text-(--color-text-muted)">
              الكمية {quantityLabel}
            </span>
          )}
          <span className="mt-1 inline-flex items-center gap-1 text-sm text-(--color-primary)">
            {isOpen ? 'إخفاء الوصفة' : 'الوصفة وطريقة التحضير'}
            <FiChevronDown aria-hidden="true" className={isOpen ? 'rotate-180' : undefined} />
          </span>
        </span>

        {image ? (
          <img src={image} alt="" className="size-20 shrink-0 rounded-(--radius-md) object-cover" />
        ) : (
          <span className="size-20 shrink-0 rounded-(--radius-md) bg-(--color-secondary)/40" aria-hidden="true" />
        )}
      </summary>

      {isOpen && (
        <div className="border-t border-(--color-border-soft) px-(--space-3) py-(--space-4)">
          {id != null ? <RecipePreview itemId={id} /> : <p>الوصفة غير متاحة حاليًا.</p>}
        </div>
      )}
    </details>
  )
}

export default function ProductContents({ items = [], title = 'شو جوّا الصندوق؟' }) {
  if (!items.length) return null

  return (
    <section className="container pt-(--section-spacing)" aria-labelledby="product-contents-title">
      <h2 id="product-contents-title" className="text-[length:var(--font-h4)] leading-[1.4]">
        {title}
      </h2>
      <ul className="mt-(--space-5) grid grid-cols-1 items-start gap-(--space-4) md:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => (
          <li key={item.id}>
            <ContentCard item={item} />
          </li>
        ))}
      </ul>
    </section>
  )
}