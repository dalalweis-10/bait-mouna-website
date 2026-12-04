import { FiMinus, FiPackage, FiPlus } from 'react-icons/fi'
import { getShippingItemImage } from '../../data/shippingItems'

const stepClass =
  'grid size-11 shrink-0 place-items-center text-(--color-primary) hover:bg-(--color-background-alt) disabled:opacity-40'

export default function ShippingItemCard({ item, quantity, onChange }) {
  const image = getShippingItemImage(item.id)

  return (
    <article className="min-w-0 overflow-hidden rounded-(--radius-lg) border border-(--color-border-soft) bg-(--color-surface)">
      {image ? (
        <img src={image} alt="" loading="lazy" className="aspect-[4/3] w-full object-cover" />
      ) : (
        <div aria-hidden="true" className="grid aspect-[4/3] place-items-center bg-(--color-background-alt) text-(--color-primary)">
          <FiPackage size={28} />
        </div>
      )}

      <div className="grid gap-3 p-4">
        <div>
          <h3 className="font-heading text-xl">{item.name}</h3>
          <p className="text-sm text-(--color-text-secondary)">{item.weight} غ للقطعة</p>
        </div>

        <div className="inline-flex w-fit items-center overflow-hidden rounded-lg border border-(--color-border-soft)">
          <button type="button" className={stepClass} aria-label={`زيادة كمية ${item.name}`} onClick={() => onChange(1)}>
            <FiPlus aria-hidden="true" />
          </button>
          <span aria-live="polite" className="min-w-8 text-center tabular-nums">{quantity}</span>
          <button type="button" className={stepClass} aria-label={`تقليل كمية ${item.name}`} disabled={!quantity} onClick={() => onChange(-1)}>
            <FiMinus aria-hidden="true" />
          </button>
        </div>
      </div>
    </article>
  )
}