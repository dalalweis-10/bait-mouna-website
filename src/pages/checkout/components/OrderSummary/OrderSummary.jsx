import { giftPackaging } from '../../../occasions-gifts/components/GiftFields/GiftFields'

export default function OrderSummary({ items, occasion, gift }) {
  return (
    <section
      aria-labelledby="order-summary-title"
      className="rounded-(--radius-lg) border border-(--color-border) bg-(--color-surface) p-5"
    >
      <h2 id="order-summary-title" className="font-heading text-2xl">ملخّص الطلب</h2>

      <ul className="mt-4 divide-y divide-(--color-border)">
        {items.map(({ id, name, quantity, unit, contents }) => (
          <li key={id} className="flex items-start justify-between gap-3 py-3">
            <div className="min-w-0">
              <span>{name}</span>
              {!!contents?.length && (
                <p className="mt-1 text-sm text-(--color-text-secondary)">
                  {contents.map(item => item.name).join('، ')}
                </p>
              )}
            </div>
            <span className="shrink-0">{quantity} {unit}</span>
          </li>
        ))}
      </ul>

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