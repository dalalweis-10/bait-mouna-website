import { giftPackaging } from '../../../occasions-gifts/components/GiftFields/GiftFields'

export default function OrderSummary({ items, occasion, gift }) {
  const hasPrices = items.length > 0 && items.every(item =>
    item.price != null &&
    String(item.price).trim() !== '' &&
    Number.isFinite(Number(item.price)) &&
    Number(item.price) >= 0
  )

  const subtotal = hasPrices
    ? items.reduce((sum, item) => sum + Number(item.price) * item.quantity, 0)
    : null

  const formatPrice = value =>
    new Intl.NumberFormat('en-US', {
      maximumFractionDigits: 2,
    }).format(value)
  return (
    <section
      aria-labelledby="order-summary-title"
      className="rounded-(--radius-lg) border border-(--color-border) bg-(--color-surface) p-5"
    >
      <h2 id="order-summary-title" className="font-heading text-2xl">ملخّص الطلب</h2>

      <ul className="mt-4 divide-y divide-(--color-border)">
        {items.map(({ id, name, quantity, unit, contents, price }) => (
          <li key={id} className="flex items-start justify-between gap-3 py-3">
            <div className="min-w-0">
              <span>{name}</span>
              {!!contents?.length && (
                <p className="mt-1 text-sm text-(--color-text-secondary)">
                  {contents.map(item => item.name).join('، ')}
                </p>
              )}
            </div>
            <div className="grid shrink-0 gap-1 text-left">
              <span>{quantity} {unit}</span>
              {hasPrices && (
                <strong className="text-(--color-primary)">
                  {formatPrice(Number(price) * quantity)}
                </strong>
              )}
            </div>
          </li>
        ))}
      </ul>

      {hasPrices && (
        <div className="mt-4 grid gap-2 border-t border-(--color-border) pt-4">
          <div className="flex items-center justify-between gap-3 font-bold">
            <span>إجمالي المنتجات</span>
            <bdi className="text-xl text-(--color-primary)">
              {formatPrice(subtotal)}
            </bdi>
          </div>
          <p className="text-sm text-(--color-text-secondary)">
            لا يشمل أي رسوم إضافية محتملة.
          </p>
        </div>
      )}

      {gift && (
        <div className="mt-3 grid gap-2 border-t border-(--color-border) pt-3">
          <h3 className="font-bold">تفاصيل الهدية</h3>
          <p>{giftPackaging.find(option => option.value === gift.packagingType)?.label}</p>
          <p className="whitespace-pre-wrap wrap-anywhere">{gift.cardMessage}</p>
        </div>
      )}

      {occasion && (
        <dl className="mt-3 grid gap-2 border-t border-(--color-border) pt-3">
          <div className="flex justify-between gap-3">
            <dt>نوع المناسبة</dt>
            <dd>{occasion.type}</dd>
          </div>
          <div className="flex justify-between gap-3">
            <dt>تاريخ المناسبة</dt>
            <dd><time dateTime={occasion.date} dir="ltr">{occasion.date}</time></dd>
          </div>
        </dl>
      )}
    </section>
  )
}