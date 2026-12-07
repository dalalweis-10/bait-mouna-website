import { useState } from 'react'
import { FaStar } from 'react-icons/fa'
import { FiEdit2, FiMinus, FiPlus, FiShoppingBag } from 'react-icons/fi'

const MAX_QUANTITY = 99

export default function ProductOverview({ product, onAddToCart }) {
  const [quantity, setQuantity] = useState(1)
  if (!product) return null

  const {
    name,
    description,
    price,
    currency = 'SYP',
    image,
    available = true,
    rating,
    reviewsCount,
    grandmotherName,
    shippingNote,
  } = product

  const total = price * quantity
  const stepButton =
    'flex size-9 items-center justify-center text-(--color-text-primary) hover:text-(--color-accent) disabled:opacity-40'

  return (
    <section className="container pt-(--space-6) md:pt-(--space-8)" aria-labelledby="product-title">
      <div className="grid gap-(--space-6) lg:grid-cols-[1.25fr_1fr]">
        <div className="relative aspect-[4/3] overflow-hidden rounded-(--radius-xl) border border-(--color-border-soft) bg-(--color-secondary)/40 shadow-(--shadow-card) lg:aspect-auto lg:min-h-[360px]">
          {image && <img src={image} alt={name} className="absolute inset-0 h-full w-full object-cover" />}
        </div>

        <div className="flex flex-col gap-(--space-4) rounded-(--radius-xl) border border-(--color-border-soft) bg-(--color-surface-warm) p-(--space-6) shadow-(--shadow-card)">
          <h1 id="product-title" className="text-[length:var(--font-h4)] leading-[1.4]">
            {name}
          </h1>

          <div className="flex flex-wrap items-center gap-x-(--space-4) gap-y-(--space-1) text-[length:var(--font-caption)] text-(--color-text-muted)">
            {rating != null && (
              <span className="flex items-center gap-(--space-1)">
                <FaStar size={13} className="text-(--color-accent)" aria-hidden="true" />
                <strong className="text-(--color-text-primary)">{Number(rating).toFixed(1)}</strong>
                {reviewsCount != null && <span>({reviewsCount} تقييم)</span>}
              </span>
            )}
            {grandmotherName && (
              <span className="flex items-center gap-(--space-1)">
                <FiEdit2 size={13} aria-hidden="true" />
                تحضير الجدة {grandmotherName}
              </span>
            )}
          </div>

          {product.voiceMessage?.audioUrl && (
            <div className="grid gap-2 rounded-(--radius-md) border border-(--color-border-soft) bg-(--color-surface-warm-2) p-3">
              <p className="font-semibold text-(--color-primary-dark)">
                {product.voiceMessage.title || 'رسالة صوتية من الجدّة'}
              </p>
              <audio className="w-full" controls preload="metadata" src={product.voiceMessage.audioUrl}
                aria-label={product.voiceMessage.title || 'رسالة صوتية من الجدّة'}>
                متصفحك لا يدعم تشغيل الصوت.
              </audio>
            </div>
          )}

          <p className="text-[length:var(--font-label-2)] leading-[2] text-(--color-text-secondary)">
            {description}
          </p>

          {shippingNote && (
            <span className="self-start rounded-full bg-(--color-accent) px-(--space-4) py-(--space-1) text-[length:var(--font-caption)] text-(--color-on-accent)">
              {shippingNote}
            </span>
          )}

          <div className="mt-auto flex items-center justify-between border-t border-(--color-divider-warm) pt-(--space-4)">
            <span className="text-[length:var(--font-label-2)]">السعر الإجمالي</span>
            <span className="text-[length:var(--font-h4)] font-bold text-(--color-primary)">
              {total} {currency}
            </span>
          </div>

          <div className="flex items-center gap-(--space-3)">
            <div className="flex items-center rounded-(--radius-md) border border-(--color-divider-warm) bg-(--color-input-bg)">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                disabled={quantity <= 1}
                aria-label="إنقاص الكمية"
                className={stepButton}
              >
                <FiMinus size={14} />
              </button>
              <span className="min-w-8 text-center text-[length:var(--font-label-2)]" aria-live="polite">
                {quantity}
              </span>
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.min(MAX_QUANTITY, q + 1))}
                disabled={quantity >= MAX_QUANTITY}
                aria-label="زيادة الكمية"
                className={stepButton}
              >
                <FiPlus size={14} />
              </button>
            </div>

            <button
              type="button"
              onClick={() => onAddToCart?.(product, quantity)}
              disabled={!available || !onAddToCart}
              className="interactive-button flex h-11 flex-1 items-center justify-center gap-(--space-2) rounded-(--radius-md) bg-(--color-primary) text-[length:var(--font-label-2)] text-(--color-on-primary) hover:bg-(--color-primary-dark) disabled:cursor-not-allowed disabled:opacity-60"
            >
              <FiShoppingBag size={16} aria-hidden="true" />
              {available ? 'أضف للسلة' : 'غير متوفر حالياً'}
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}