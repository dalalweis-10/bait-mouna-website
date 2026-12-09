import useCart, { removeCartItem } from '../../hooks/useCart'
import { Link, useSearchParams } from 'react-router-dom'

const occasionTypes = [
  'حفل زفاف',
  'حفل تخرّج',
  'عيد ميلاد',
  'تجمّع عائلي',
  'مناسبة أخرى',
]

const fieldClass =
  'min-h-11 w-full rounded-lg border border-(--color-border) bg-(--color-surface) px-3 py-2'

export default function CartPage() {
  const items = useCart()
  const totals = new Map()

  for (const item of items) {
    totals.set(item.currency, (totals.get(item.currency) ?? 0) + item.price * item.quantity)
  }
  const [searchParams] = useSearchParams()
  const isOccasion = searchParams.get('type') === 'occasion'

  return (
    <div dir="rtl" className="bg-(--color-background) max-sm:py-4 py-8 text-(--color-text) md:py-12">
      <div className="container">
        {isOccasion && (
          <Link to="/occasions" className="text-(--color-primary) underline">
            المناسبات والهدايا
          </Link>
        )}

        <h1 className="my-5 font-heading text-3xl md:text-5xl">سلة التسوق</h1>

        <section className="rounded-(--radius-lg) border border-(--color-border) bg-(--color-surface) p-5 md:p-8">
          <h2 className="font-heading text-2xl">عناصر الطلب</h2>
          {items.length === 0 ? (
            <p className="mt-2 text-(--color-text-secondary)">السلة فاضية حاليًا.</p>
          ) : (
            <>
              <ul className="mt-4 grid gap-3">
                {items.map(item => (
                  <li key={item.id} className="flex flex-wrap items-start justify-between gap-3 rounded-lg border border-(--color-border) p-4">
                    <div>
                      <h3 className="font-bold">{item.name} × {item.quantity}</h3>
                      {!!item.contents?.length && (
                        <p className="text-sm text-(--color-text-secondary)">
                          {item.contents.map(content => `${content.name} × ${content.quantity ?? 1}`).join('، ')}
                        </p>
                      )}
                    </div>
                    <div className="flex items-center gap-4">
                      <bdi dir="ltr">
                        {(item.price * item.quantity).toLocaleString('en-US', { maximumFractionDigits: 2 })} {item.currency}
                      </bdi>
                      <button
                        type="button"
                        onClick={() => removeCartItem(item.id)}
                        aria-label={`حذف ${item.name} من السلة`}
                        className="text-(--color-accent) underline"
                      >
                        حذف
                      </button>
                    </div>
                  </li>
                ))}
              </ul>

              <p className="mt-5 flex flex-wrap items-center gap-3 font-bold">
                الإجمالي
                {Array.from(totals, ([currency, total]) => (
                  <bdi key={currency} dir="ltr">
                    {total.toLocaleString('en-US', { maximumFractionDigits: 2 })} {currency}
                  </bdi>
                ))}
              </p>

              {!isOccasion && (
                <Link
                  to="/checkout"
                  state={{ orderDraft: { items } }}
                  className="mt-4 inline-flex min-h-11 items-center rounded-full bg-(--color-primary) px-5 text-(--color-on-primary)"
                >
                  متابعة لتأكيد الطلب
                </Link>
              )}
            </>
          )}
        </section>

        {isOccasion && (
          <section aria-labelledby="occasion-heading" className="mt-5 rounded-(--radius-lg) border border-(--color-border) bg-(--color-background-alt) p-5 md:p-8">
            <h2 id="occasion-heading" className="mb-4 font-heading text-2xl">
              تفاصيل المناسبة
            </h2>

            <div className="grid gap-4 sm:grid-cols-2">
              <label className="grid gap-2">
                نوع المناسبة
                <select className={fieldClass} defaultValue="">
                  <option value="" disabled>اختاروا نوع المناسبة</option>
                  {occasionTypes.map((type) => (
                    <option key={type} value={type}>{type}</option>
                  ))}
                </select>
              </label>

              <label className="grid gap-2">
                تاريخ المناسبة
                <input type="date" className={fieldClass} />
              </label>
            </div>
          </section>
        )}
      </div>
    </div>
  )
}