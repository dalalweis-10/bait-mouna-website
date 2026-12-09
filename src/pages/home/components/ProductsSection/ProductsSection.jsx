import { Link } from 'react-router-dom'
import { FiChevronLeft, FiEdit2, FiPackage } from 'react-icons/fi'

const priceFormatter = new Intl.NumberFormat('ar-SY', { numberingSystem: 'latn', maximumFractionDigits: 2 })

function BoxCard({ box }) {
  return (
    <article className="interactive-card flex h-full flex-col overflow-hidden rounded-(--radius-lg) border border-(--color-border-soft) bg-(--color-surface) shadow-(--shadow-card)">
      {box.image ? (
        <img src={box.image} alt="" loading="lazy" className="aspect-[4/3] w-full object-cover" />
      ) : (
        <div className="grid aspect-[4/3] place-items-center bg-(--color-surface-warm-2)" aria-hidden="true">
          <FiPackage size={32} />
        </div>
      )}

      <div className="flex flex-1 flex-col gap-2 p-2 sm:p-4">
        {box.grandmaName && (
          <p className="flex items-center gap-2 text-sm text-(--color-text-secondary)">
            <FiEdit2 size={14} aria-hidden="true" />
            من إعداد {box.grandmaName}
          </p>
        )}
        <h3 className="text-sm sm:text-xl">{box.name}</h3>
        <p className="text-xs leading-relaxed sm:text-sm sm:leading-loose">{box.description}</p>

        <div className="mt-auto flex flex-wrap items-end justify-between gap-2 pt-2 sm:gap-3 sm:pt-4">
          <Link
            to={`/products/${box.id}`}
            className="interactive-button inline-flex min-h-11 items-center rounded-full bg-(--color-primary) px-2 py-(--space-2) sm:px-(--space-4) text-[length:var(--font-caption)] text-(--color-on-primary) transition-colors hover:bg-(--color-primary-dark)"
          >
            اكتشف الصندوق
          </Link>
          {box.price != null && (
            <div className="text-end">
              <span className="block text-base font-semibold text-(--color-text-secondary)">السعر</span>
              <bdi dir="ltr" className="text-lg font-bold text-(--color-primary)">{priceFormatter.format(Number(box.price))} SYP</bdi>
            </div>
          )}
        </div>
      </div>
    </article>
  )
}

export default function ProductsSection({ products }) {
  if (!products.length) return null

  return (
    <section className="container section">
      <div className="rounded-(--radius-xl) bg-(--color-surface-warm) p-4 shadow-(--shadow-card) md:p-6">
        <header className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-(--color-border-soft) pb-4">
          <h2 className="text-[length:var(--font-h4)]">الصناديق الأكثر طلبًا من مطبخ الجدات</h2>
          <Link to="/products" className="inline-flex items-center gap-1 text-(--color-accent) hover:underline">
            جميع الصناديق
            <FiChevronLeft size={18} aria-hidden="true" />
          </Link>
        </header>

        <ul className="grid grid-cols-2 gap-2 sm:gap-6 lg:grid-cols-3">
          {products.map((box) => (
            <li key={box.id} className="w-full max-w-[18rem]"><BoxCard box={box} /></li>
          ))}
        </ul>
      </div>
    </section>
  )
}
